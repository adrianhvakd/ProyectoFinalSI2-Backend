import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { DetalleDoctorAseguradora } from '../../detalle-doctor-aseguradora/entities/detalle-doctor-aseguradora.entity';
import { Seguro } from '../../seguro/entities/seguro.entity';

@Entity()
export class Aseguradora {
  @PrimaryGeneratedColumn()
  id_aseguradora: number;

  @Column({ length: 200 })
  razon_social: string;

  @Column({ length: 50 })
  nit: string;

  @Column({ length: 50, default: 'activo' })
  estado: string;

  @OneToMany(() => DetalleDoctorAseguradora, (d) => d.aseguradora)
  detallesDoctor: DetalleDoctorAseguradora[];

  @OneToMany(() => Seguro, (s) => s.aseguradora)
  seguros: Seguro[];
}