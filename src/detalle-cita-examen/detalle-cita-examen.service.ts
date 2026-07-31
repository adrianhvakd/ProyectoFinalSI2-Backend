import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DetalleCitaExamen } from './entities/detalle-cita-examen.entity';

@Injectable()
export class DetalleCitaExamenService {
  constructor(
    @InjectRepository(DetalleCitaExamen)
    private readonly repo: Repository<DetalleCitaExamen>,
  ) {}

  async create(data: Partial<DetalleCitaExamen>) {
    return this.repo.save(data);
  }

  async findAll() {
    return this.repo.find({
      relations: { examen: true, cultivo: { reportesParciales: true } },
    });
  }

  async findOne(id: number) {
    const item = await this.repo.findOne({
      where: { id_detalle: id },
      relations: { examen: true, cultivo: { reportesParciales: true } },
    });
    if (!item) throw new NotFoundException(`Detalle Examen #${id} no encontrado`);
    return item;
  }

  async update(id: number, data: Partial<DetalleCitaExamen>) {
    await this.repo.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number) {
    return this.repo.delete(id);
  }
}