import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ReportesParciales } from './entities/reportes-parciales.entity';
import { Cultivo } from '../cultivo/entities/cultivo.entity';

@Injectable()
export class ReportesParcialesService {
  constructor(
    @InjectRepository(ReportesParciales)
    private readonly repo: Repository<ReportesParciales>,
    @InjectRepository(Cultivo)
    private readonly cultivoRepo: Repository<Cultivo>,
  ) {}

  async create(data: { id_cultivo: number; observacion: string; fecha?: string }) {
    const cultivo = await this.cultivoRepo.findOneBy({ id_cultivo: data.id_cultivo });
    if (!cultivo) throw new NotFoundException(`Cultivo ${data.id_cultivo} no encontrado`);

    const reporte = this.repo.create({
      id_cultivo: data.id_cultivo,
      observacion: data.observacion,
      fecha: data.fecha || new Date().toISOString().split('T')[0],
    });
    return this.repo.save(reporte);
  }

  async findAll() {
    return this.repo.find({ relations: { cultivo: true }, order: { id_reportes_parciales: 'DESC' } });
  }

  async findByCultivo(id_cultivo: number) {
    return this.repo.find({ where: { id_cultivo }, order: { id_reportes_parciales: 'DESC' } });
  }

  async findOne(id: number) {
    const r = await this.repo.findOneBy({ id_reportes_parciales: id });
    if (!r) throw new NotFoundException(`Reporte parcial ${id} no encontrado`);
    return r;
  }

  async remove(id: number) {
    const r = await this.findOne(id);
    return this.repo.remove(r);
  }
}