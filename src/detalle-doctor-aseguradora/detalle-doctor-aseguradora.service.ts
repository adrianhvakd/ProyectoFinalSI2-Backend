import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DetalleDoctorAseguradora } from './entities/detalle-doctor-aseguradora.entity';

@Injectable()
export class DetalleDoctorAseguradoraService {
  constructor(
    @InjectRepository(DetalleDoctorAseguradora)
    private readonly repo: Repository<DetalleDoctorAseguradora>,
  ) {}

  async create(data: Partial<DetalleDoctorAseguradora>) {
    return this.repo.save(data);
  }

  async findAll() {
    return this.repo.find({ relations: { doctor: true, aseguradora: true } });
  }

  async findOne(id: number) {
    const item = await this.repo.findOne({
      where: { id_detalle: id },
      relations: { doctor: true, aseguradora: true },
    });
    if (!item)
      throw new NotFoundException(
        `DetalleDoctorAseguradora ${id} no encontrado`,
      );
    return item;
  }

  async syncDoctorAseguradoras(id_doctor: number, aseguradoraIds: number[]) {
    await this.repo.delete({ id_doctor });
    if (!aseguradoraIds || aseguradoraIds.length === 0) return [];
    const entities = aseguradoraIds.map((id_aseguradora) =>
      this.repo.create({ id_doctor, id_aseguradora }),
    );
    return await this.repo.save(entities);
  }

  async remove(id: number) {
    return this.repo.delete(id);
  }
}