import {
  Injectable,
  NotFoundException,
  ConflictException,
  OnModuleInit,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Cita } from './entities/cita.entity';
import { Cliente } from '../cliente/entities/cliente.entity';
import { Examen } from '../examen/entities/examen.entity';
import { DetalleCitaExamen } from '../detalle-cita-examen/entities/detalle-cita-examen.entity';
import { Pago } from '../pago/entities/pago.entity';
import { CreateCitaOrdenDto } from './dto/create-cita-orden.dto';

const MAX_CUPOS_POR_HORARIO = 1;
const HORARIOS_DISPONIBLES = [
  '08:00',
  '08:30',
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
  '16:30',
];

import { Cultivo } from '../cultivo/entities/cultivo.entity';

import { Horario } from '../horario/entities/horario.entity';

@Injectable()
export class CitaService implements OnModuleInit {
  constructor(
    @InjectRepository(Cita)
    private readonly citaRepository: Repository<Cita>,
    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,
    @InjectRepository(Examen)
    private readonly examenRepository: Repository<Examen>,
    @InjectRepository(DetalleCitaExamen)
    private readonly detalleCitaExamenRepository: Repository<DetalleCitaExamen>,
    @InjectRepository(Pago)
    private readonly pagoRepository: Repository<Pago>,
    @InjectRepository(Cultivo)
    private readonly cultivoRepository: Repository<Cultivo>,
    @InjectRepository(Horario)
    private readonly horarioRepository: Repository<Horario>,
  ) {}

  async onModuleInit() {
    const count = await this.citaRepository.count();
    if (count === 0) {
      const cliente = await this.clienteRepository.findOne({
        where: { id_cliente: 1 },
      });
      const examen = await this.examenRepository.findOne({
        where: { id_examen: 2 },
      });
      if (cliente && examen) {
        const cita = this.citaRepository.create({
          estado: 'agendada',
          copago: 50,
          total: 50,
          id_recepcionista: 1,
          id_cliente: cliente.id_cliente,
          fecha: new Date().toISOString().split('T')[0],
          hora: '08:30:00',
          cupo: 1,
        });
        const savedCita = await this.citaRepository.save(cita);

        await this.detalleCitaExamenRepository.save({
          id_cita: savedCita.id_cita,
          id_examen: examen.id_examen,
          estado_examen: 'pendiente',
          precio_aplicado: 50,
        });

        await this.pagoRepository.save({
          monto: 50,
          nit: '0',
          metodo_pago: 'Efectivo',
          fecha: new Date().toISOString().split('T')[0],
          id_cita: savedCita.id_cita,
          nombres: cliente.nombres,
          apellidos: cliente.apellidos,
        });
      }
    }
  }

  async getHorariosDisponibles(fecha: string) {
    let horariosDB = await this.horarioRepository.find({
      where: { activo: true },
      order: { hora: 'ASC' },
    });

    if (horariosDB.length === 0) {
      horariosDB = [
        '08:00', '08:30', '09:00', '09:30',
        '10:00', '10:30', '11:00', '11:30',
        '14:00', '14:30', '15:00', '15:30',
        '16:00', '16:30'
      ].map((h) => ({ id_horario: 0, hora: h, cupos_maximos: 1, activo: true }));
    }

    const citasEnFecha = await this.citaRepository.find({ where: { fecha } });

    const ocupacion: { [hora: string]: number } = {};
    citasEnFecha.forEach((c) => {
      const estadoLower = (c.estado || '').toLowerCase();
      if (c.hora && estadoLower !== 'cancelado' && estadoLower !== 'anulado') {
        const horaFormatted = c.hora.substring(0, 5);
        ocupacion[horaFormatted] = (ocupacion[horaFormatted] || 0) + 1;
      }
    });

    return horariosDB.map((slot) => {
      const hora = slot.hora;
      const cuposMax = slot.cupos_maximos || 1;
      const reservados = ocupacion[hora] || 0;
      const disponibles = Math.max(0, cuposMax - reservados);
      return {
        hora,
        disponibles,
        cupoMaximo: cuposMax,
        saturado: disponibles === 0,
      };
    });
  }

  async createOrdenConCita(dto: CreateCitaOrdenDto) {
    const cliente = await this.clienteRepository.findOne({
      where: { id_cliente: dto.id_cliente },
      relations: { seguro: { aseguradora: true } },
    });
    if (!cliente) {
      throw new NotFoundException(
        `Cliente con ID ${dto.id_cliente} no encontrado`,
      );
    }

    const disponibilidad = await this.getHorariosDisponibles(dto.fecha);
    const slotActual = disponibilidad.find((s) => s.hora === dto.hora);

    if (slotActual && slotActual.saturado) {
      const sugeridos = disponibilidad
        .filter((s) => !s.saturado)
        .slice(0, 3)
        .map((s) => s.hora);

      throw new ConflictException({
        statusCode: 409,
        message: `Horario no disponible para las ${dto.hora}. El cupo ya está reservado.`,
        error: 'Bloque de citas saturado',
        horariosSugeridos: sugeridos,
      });
    }

    const examenes = await this.examenRepository.findBy({
      id_examen: In(dto.examenesIds),
    });
    if (examenes.length === 0) {
      throw new NotFoundException('Debe seleccionar al menos un examen válido');
    }

    let total = 0;
    const preparacionesRequeridas: {
      examen: string;
      preparacion: string;
      instrucciones: string;
    }[] = [];

    examenes.forEach((e) => {
      total += Number(e.precio_base);
      if (
        e.preparacion &&
        e.preparacion.trim() !== '' &&
        e.preparacion.toLowerCase() !== 'ninguna'
      ) {
        preparacionesRequeridas.push({
          examen: e.nombre,
          preparacion: e.preparacion,
          instrucciones: e.instrucciones_preparacion || e.preparacion,
        });
      }
    });

    let porcentajeCobertura = 0;
    if (cliente.seguro && cliente.seguro.porcentaje) {
      porcentajeCobertura = Number(cliente.seguro.porcentaje);
    }

    const descuento = total * (porcentajeCobertura / 100);
    const copago = Math.max(0, total - descuento);

    const nuevaCita = this.citaRepository.create({
      estado: 'agendada',
      total,
      copago,
      id_recepcionista: dto.id_recepcionista || 1,
      id_cliente: cliente.id_cliente,
      id_doctor: dto.id_doctor || undefined,
      fecha: dto.fecha,
      hora: dto.hora.length === 5 ? `${dto.hora}:00` : dto.hora,
      cupo: 1,
    });
    const citaGuardada = await this.citaRepository.save(nuevaCita);

    const detalles = examenes.map((e) => {
      const precioExamenAplicado =
        Number(e.precio_base) * (1 - porcentajeCobertura / 100);
      const esCultivo = Array.isArray(dto.cultivoExamenesIds) && dto.cultivoExamenesIds.includes(e.id_examen);
      return this.detalleCitaExamenRepository.create({
        id_cita: citaGuardada.id_cita,
        id_examen: e.id_examen,
        es_cultivo: esCultivo,
        estado_examen: 'pendiente',
        precio_aplicado: precioExamenAplicado,
      });
    });
    const detallesGuardados = await this.detalleCitaExamenRepository.save(detalles);

    for (const det of detallesGuardados) {
      if (det.es_cultivo) {
        await this.cultivoRepository.save({
          fecha_inicio: dto.fecha,
          id_examen: det.id_examen,
          id_detalle: det.id_detalle,
        });
      }
    }

    const nuevoPago = this.pagoRepository.create({
      monto: copago,
      nit: dto.nit || cliente.ci,
      metodo_pago: dto.metodo_pago,
      fecha: dto.fecha,
      id_cita: citaGuardada.id_cita,
      nombres: dto.nombres_factura || cliente.nombres,
      apellidos: dto.apellidos_factura || cliente.apellidos,
    });
    const pagoGuardado = await this.pagoRepository.save(nuevoPago);

    return {
      cita: citaGuardada,
      cliente,
      descuentoAplicado: descuento,
      porcentajeCobertura,
      total,
      copago,
      pago: pagoGuardado,
      preparacionesRequeridas,
      mensaje: 'Orden de examen y cita agendada exitosamente',
    };
  }

  async findAll(): Promise<Cita[]> {
    return await this.citaRepository.find({
      relations: {
        cliente: { seguro: true },
        doctor: true,
        detallesExamen: { examen: true, cultivo: { reportesParciales: true } },
        pago: true,
      },
      order: { id_cita: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Cita> {
    const cita = await this.citaRepository.findOne({
      where: { id_cita: id },
      relations: {
        cliente: { seguro: true },
        doctor: true,
        detallesExamen: { examen: true, cultivo: { reportesParciales: true } },
        pago: true,
      },
    });
    if (!cita) {
      throw new NotFoundException(`Cita con ID ${id} no encontrada`);
    }
    return cita;
  }

  async updateEstado(id: number, estado: string): Promise<Cita> {
    const cita = await this.findOne(id);
    cita.estado = estado.toLowerCase();
    return await this.citaRepository.save(cita);
  }

  async remove(id: number): Promise<void> {
    const cita = await this.findOne(id);
    await this.citaRepository.remove(cita);
  }
}