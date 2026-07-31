import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { DetalleDoctorAseguradora } from '../../detalle-doctor-aseguradora/entities/detalle-doctor-aseguradora.entity';

@Entity()
export class Doctor {
  @PrimaryGeneratedColumn()
  id_doctor: number;

  @Column({ length: 100 })
  nombres: string;

  @Column({ length: 100 })
  apellidos: string;

  @Column({ length: 20 })
  ci: string;

  @Column({ length: 20 })
  celular: string;

  @Column({ length: 150 })
  correo: string;

  @OneToMany(() => DetalleDoctorAseguradora, (d) => d.doctor)
  detallesAseguradora: DetalleDoctorAseguradora[];
}