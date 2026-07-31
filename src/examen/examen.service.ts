import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Examen } from './entities/examen.entity';
import { CreateExamenDto } from './dto/create-examen.dto';
import { UpdateExamenDto } from './dto/update-examen.dto';

@Injectable()
export class ExamenService implements OnModuleInit {
  constructor(
    @InjectRepository(Examen)
    private readonly examenRepository: Repository<Examen>,
  ) {}

  async onModuleInit() {
    const count = await this.examenRepository.count();
    if (count === 0) {
      await this.examenRepository.save([
        {
          nombre: 'Hemograma Completo',
          precio_base: 80,
          preparacion: 'Ninguna',
          instrucciones_preparacion: 'No se requiere ayuno prolongado.',
        },
        {
          nombre: 'Glucosa en Ayunas',
          precio_base: 50,
          preparacion: 'Ayuno de 8 horas',
          instrucciones_preparacion:
            'El paciente debe tener 8 horas de ayuno estricto antes de la toma de muestra.',
        },
        {
          nombre: 'Lipidograma Completo',
          precio_base: 120,
          preparacion: 'Ayuno de 12 horas',
          instrucciones_preparacion:
            'Ayuno de 12 horas y evitar comidas grasas la noche anterior.',
        },
        {
          nombre: 'Examen General de Orina (EGO)',
          precio_base: 40,
          preparacion: 'Primera orina de la mañana',
          instrucciones_preparacion:
            'Recolectar el primer chorro de la mañana en frasco estéril.',
        },
        {
          nombre: 'Coprocultivo y Parasitológico',
          precio_base: 90,
          preparacion: 'Muestra en recipiente estéril',
          instrucciones_preparacion:
            'Recolectar muestra de heces en frasco proporcionado por el laboratorio.',
        },
        {
          nombre: 'Perfil Hepático',
          precio_base: 150,
          preparacion: 'Ayuno de 8 horas',
          instrucciones_preparacion:
            'Ayuno de 8 horas. Evitar consumo de alcohol 48h antes.',
        },
      ]);
    }
  }

  async create(createExamenDto: CreateExamenDto): Promise<Examen> {
    const examen = this.examenRepository.create(createExamenDto);
    return await this.examenRepository.save(examen);
  }

  async findAll(): Promise<Examen[]> {
    return await this.examenRepository.find();
  }

  async findOne(id: number): Promise<Examen> {
    const examen = await this.examenRepository.findOne({
      where: { id_examen: id },
    });
    if (!examen) {
      throw new NotFoundException(`Examen con ID ${id} no encontrado`);
    }
    return examen;
  }

  async update(id: number, updateExamenDto: UpdateExamenDto): Promise<Examen> {
    const examen = await this.findOne(id);
    Object.assign(examen, updateExamenDto);
    return await this.examenRepository.save(examen);
  }

  async remove(id: number): Promise<void> {
    const examen = await this.findOne(id);
    await this.examenRepository.remove(examen);
  }
}