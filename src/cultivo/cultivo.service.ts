import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cultivo } from './entities/cultivo.entity';

@Injectable()
export class CultivoService {
  constructor(
    @InjectRepository(Cultivo)
    private readonly repo: Repository<Cultivo>,
  ) {}

  async create(data: Partial<Cultivo>) {
    return this.repo.save(data);
  }

  async findAll() {
    return this.repo.find({
      relations: { examen: true, reportesParciales: true },
    });
  }

  async findOne(id: number) {
    const item = await this.repo.findOne({
      where: { id_cultivo: id },
      relations: { examen: true, reportesParciales: true },
    });
    if (!item) throw new NotFoundException(`Cultivo ${id} no encontrado`);
    return item;
  }

  async update(id: number, data: Partial<Cultivo>) {
    await this.repo.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number) {
    return this.repo.delete(id);
  }
}