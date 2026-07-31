import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Doctor } from './entities/doctor.entity';

@Injectable()
export class DoctorService implements OnModuleInit {
  constructor(
    @InjectRepository(Doctor)
    private readonly doctorRepository: Repository<Doctor>,
  ) {}

  async onModuleInit() {
    const count = await this.doctorRepository.count();
    if (count === 0) {
      await this.doctorRepository.save([
        {
          nombres: 'Roberto',
          apellidos: 'Suárez Justiniano',
          ci: '3948201',
          celular: '77291029',
          correo: 'dr.suarez@clinica.com',
        },
        {
          nombres: 'Elena',
          apellidos: 'Vargas Mercado',
          ci: '4820194',
          celular: '76019284',
          correo: 'dra.vargas@medicos.com',
        },
      ]);
    }
  }

  async findAll(): Promise<Doctor[]> {
    return await this.doctorRepository.find({
      relations: { detallesAseguradora: { aseguradora: true } },
    });
  }

  async findOne(id: number): Promise<Doctor> {
    const doctor = await this.doctorRepository.findOne({
      where: { id_doctor: id },
      relations: { detallesAseguradora: { aseguradora: true } },
    });
    if (!doctor) throw new NotFoundException(`Doctor ${id} no encontrado`);
    return doctor;
  }

  async create(data: Partial<Doctor>): Promise<Doctor> {
    const doctor = this.doctorRepository.create(data);
    return await this.doctorRepository.save(doctor);
  }

  async update(id: number, data: Partial<Doctor>): Promise<Doctor> {
    const doctor = await this.findOne(id);
    Object.assign(doctor, data);
    return await this.doctorRepository.save(doctor);
  }
}