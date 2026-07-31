import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Seguro } from '../../seguro/entities/seguro.entity';
import { Cita } from '../../cita/entities/cita.entity';

@Entity()
export class Cliente {
  @PrimaryGeneratedColumn()
  id_cliente: number;

  @Column({ length: 150, unique: true })
  correo: string;

  @Column({ length: 100 })
  nombres: string;

  @Column({ length: 100 })
  apellidos: string;

  @Column({ length: 20 })
  ci: string;

  @Column({ length: 20 })
  celular: string;

  @Column({ type: 'date' })
  fecha_nacimiento: string;

  @Column({ nullable: true })
  id_seguro: number;

  @ManyToOne(() => Seguro, (s) => s.clientes)
  @JoinColumn({ name: 'id_seguro' })
  seguro: Seguro;

  @OneToMany(() => Cita, (c) => c.cliente)
  citas: Cita[];
}