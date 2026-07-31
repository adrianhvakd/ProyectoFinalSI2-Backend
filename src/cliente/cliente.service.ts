import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cliente } from './entities/cliente.entity';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';

@Injectable()
export class ClienteService implements OnModuleInit {
  constructor(
    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,
  ) {}

  async onModuleInit() {
    const count = await this.clienteRepository.count();
    if (count === 0) {
      await this.clienteRepository.save([
        {
          nombres: 'Carlos',
          apellidos: 'Mendoza Roca',
          ci: '8492011',
          correo: 'carlos.mendoza@example.com',
          celular: '71029384',
          fecha_nacimiento: '1988-05-14',
          id_seguro: undefined,
        },
        {
          nombres: 'María Laura',
          apellidos: 'Gutiérrez Vaca',
          ci: '6392014',
          correo: 'maria.gutierrez@example.com',
          celular: '78493021',
          fecha_nacimiento: '1995-11-20',
          id_seguro: 1,
        },
      ]);
    }
  }

  async create(createClienteDto: CreateClienteDto): Promise<Cliente> {
    const cliente = this.clienteRepository.create(createClienteDto);
    return await this.clienteRepository.save(cliente);
  }

  async findAll(): Promise<Cliente[]> {
    return await this.clienteRepository.find({
      relations: { seguro: { aseguradora: true } },
    });
  }

  async findOne(id: number): Promise<Cliente> {
    const cliente = await this.clienteRepository.findOne({
      where: { id_cliente: id },
      relations: { seguro: { aseguradora: true } },
    });
    if (!cliente) {
      throw new NotFoundException(`Cliente con ID ${id} no encontrado`);
    }
    return cliente;
  }

  async findByCi(ci: string): Promise<Cliente | null> {
    return await this.clienteRepository.findOne({
      where: { ci },
      relations: { seguro: { aseguradora: true } },
    });
  }

  async update(
    id: number,
    updateClienteDto: UpdateClienteDto,
  ): Promise<Cliente> {
    const cliente = await this.findOne(id);
    Object.assign(cliente, updateClienteDto);
    return await this.clienteRepository.save(cliente);
  }

  async remove(id: number): Promise<void> {
    const cliente = await this.findOne(id);
    await this.clienteRepository.remove(cliente);
  }
}