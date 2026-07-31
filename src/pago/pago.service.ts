import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pago } from './entities/pago.entity';

@Injectable()
export class PagoService {
  constructor(
    @InjectRepository(Pago)
    private readonly pagoRepository: Repository<Pago>,
  ) {}

  async findAll(): Promise<Pago[]> {
    return await this.pagoRepository.find({ relations: { cita: true } });
  }

  async findOne(id: number): Promise<Pago> {
    const item = await this.pagoRepository.findOne({
      where: { id_pago: id },
      relations: { cita: true },
    });
    if (!item) throw new NotFoundException(`Pago ${id} no encontrado`);
    return item;
  }

  async create(data: Partial<Pago>): Promise<Pago> {
    const entity = this.pagoRepository.create(data);
    return await this.pagoRepository.save(entity);
  }
}