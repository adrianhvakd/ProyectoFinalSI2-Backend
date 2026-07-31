import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Seguro } from './entities/seguro.entity';

@Injectable()
export class SeguroService implements OnModuleInit {
  constructor(
    @InjectRepository(Seguro)
    private readonly seguroRepository: Repository<Seguro>,
  ) {}

  async onModuleInit() {
    const count = await this.seguroRepository.count();
    if (count === 0) {
      await this.seguroRepository.save([
        {
          nombre: 'Plan Cobertura Total 80%',
          porcentaje: 80,
          id_aseguradora: 1,
        },
        {
          nombre: 'Plan Cobertura Media 50%',
          porcentaje: 50,
          id_aseguradora: 1,
        },
        {
          nombre: 'Plan Básico Alianza 30%',
          porcentaje: 30,
          id_aseguradora: 2,
        },
        {
          nombre: 'Plan Premium Nacional Vida 70%',
          porcentaje: 70,
          id_aseguradora: 3,
        },
      ]);
    }
  }

  async findAll(): Promise<Seguro[]> {
    return await this.seguroRepository.find({
      relations: { aseguradora: true },
    });
  }

  async findByAseguradora(idAseguradora: number): Promise<Seguro[]> {
    return await this.seguroRepository.find({
      where: { id_aseguradora: idAseguradora },
      relations: { aseguradora: true },
    });
  }

  async findOne(id: number): Promise<Seguro> {
    const item = await this.seguroRepository.findOne({
      where: { id_seguro: id },
      relations: { aseguradora: true },
    });
    if (!item) throw new NotFoundException(`Seguro ${id} no encontrado`);
    return item;
  }

  async create(data: Partial<Seguro>): Promise<Seguro> {
    const entity = this.seguroRepository.create(data);
    return await this.seguroRepository.save(entity);
  }

  async update(id: number, data: Partial<Seguro>): Promise<Seguro> {
    const entity = await this.findOne(id);
    Object.assign(entity, data);
    return await this.seguroRepository.save(entity);
  }

  async remove(id: number): Promise<void> {
    const entity = await this.findOne(id);
    await this.seguroRepository.remove(entity);
  }
}