import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Aseguradora } from './entities/aseguradora.entity';

@Injectable()
export class AseguradoraService implements OnModuleInit {
  constructor(
    @InjectRepository(Aseguradora)
    private readonly aseguradoraRepository: Repository<Aseguradora>,
  ) {}

  async onModuleInit() {
    const count = await this.aseguradoraRepository.count();
    if (count === 0) {
      await this.aseguradoraRepository.save([
        {
          razon_social: 'BISA Seguros S.A.',
          nit: '1020304050',
          estado: 'activo',
        },
        {
          razon_social: 'Alianza Compañía de Seguros',
          nit: '2030405060',
          estado: 'activo',
        },
        {
          razon_social: 'Nacional Vida Seguros',
          nit: '3040506070',
          estado: 'activo',
        },
      ]);
    }
  }

  async findAll(): Promise<Aseguradora[]> {
    return await this.aseguradoraRepository.find({
      relations: { seguros: true },
    });
  }

  async findOne(id: number): Promise<Aseguradora> {
    const item = await this.aseguradoraRepository.findOne({
      where: { id_aseguradora: id },
      relations: { seguros: true },
    });
    if (!item) throw new NotFoundException(`Aseguradora ${id} no encontrada`);
    return item;
  }

  async create(data: Partial<Aseguradora>): Promise<Aseguradora> {
    const entity = this.aseguradoraRepository.create(data);
    return await this.aseguradoraRepository.save(entity);
  }

  async update(id: number, data: Partial<Aseguradora>): Promise<Aseguradora> {
    const entity = await this.findOne(id);
    Object.assign(entity, data);
    return await this.aseguradoraRepository.save(entity);
  }

  async remove(id: number): Promise<void> {
    const entity = await this.findOne(id);
    await this.aseguradoraRepository.remove(entity);
  }
}