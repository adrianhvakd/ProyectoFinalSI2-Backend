import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Doctor } from '../../doctor/entities/doctor.entity';
import { Aseguradora } from '../../aseguradora/entities/aseguradora.entity';

@Entity()
export class DetalleDoctorAseguradora {
  @PrimaryGeneratedColumn()
  id_detalle: number;

  @Column()
  id_doctor: number;

  @Column()
  id_aseguradora: number;

  @ManyToOne(() => Doctor, (d) => d.detallesAseguradora)
  @JoinColumn({ name: 'id_doctor' })
  doctor: Doctor;

  @ManyToOne(() => Aseguradora, (a) => a.detallesDoctor)
  @JoinColumn({ name: 'id_aseguradora' })
  aseguradora: Aseguradora;
}