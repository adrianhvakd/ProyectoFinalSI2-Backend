import { Injectable, OnModuleInit, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Horario } from './entities/horario.entity';
import { CreateHorarioDto } from './dto/create-horario.dto';

const DEFAULT_HORARIOS = [
  '08:00', '08:30', '09:00', '09:30',
  '10:00', '10:30', '11:00', '11:30',
  '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30'
];

@Injectable()
export class HorarioService implements OnModuleInit {
  constructor(
    @InjectRepository(Horario)
    private readonly horarioRepository: Repository<Horario>,
  ) {}

  async onModuleInit() {
    await this.seedDefaultHorarios();
  }

  async seedDefaultHorarios() {
    const count = await this.horarioRepository.count();
    if (count === 0) {
      for (const h of DEFAULT_HORARIOS) {
        await this.horarioRepository.save(
          this.horarioRepository.create({ hora: h, cupos_maximos: 1, activo: true })
        );
      }
    }
  }

  async findAll(): Promise<Horario[]> {
    return this.horarioRepository.find({ order: { hora: 'ASC' } });
  }

  async findActive(): Promise<Horario[]> {
    return this.horarioRepository.find({ where: { activo: true }, order: { hora: 'ASC' } });
  }

  async create(dto: any): Promise<Horario> {
    const horaRaw = dto?.hora || dto?.hora_inicio || dto?.time;
    if (!horaRaw) {
      throw new BadRequestException('La hora del horario es requerida');
    }
    const horaClean = String(horaRaw).trim().substring(0, 5);
    const existing = await this.horarioRepository.findOne({ where: { hora: horaClean } });
    if (existing) {
      existing.activo = dto.activo !== undefined ? Boolean(dto.activo) : true;
      if (dto.cupos_maximos !== undefined) {
        existing.cupos_maximos = Number(dto.cupos_maximos) || 1;
      }
      return this.horarioRepository.save(existing);
    }
    const nuevo = this.horarioRepository.create({
      hora: horaClean,
      cupos_maximos: Number(dto.cupos_maximos) || 1,
      activo: dto.activo !== undefined ? Boolean(dto.activo) : true,
    });
    return this.horarioRepository.save(nuevo);
  }

  async update(id: number, dto: Partial<CreateHorarioDto>): Promise<Horario> {
    const item = await this.horarioRepository.findOne({ where: { id_horario: id } });
    if (!item) {
      throw new NotFoundException(`Horario con ID ${id} no encontrado`);
    }
    Object.assign(item, dto);
    return this.horarioRepository.save(item);
  }

  async remove(id: number): Promise<void> {
    const item = await this.horarioRepository.findOne({ where: { id_horario: id } });
    if (!item) {
      throw new NotFoundException(`Horario con ID ${id} no encontrado`);
    }
    await this.horarioRepository.remove(item);
  }
}