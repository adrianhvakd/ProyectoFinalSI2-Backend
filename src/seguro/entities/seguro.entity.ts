import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Aseguradora } from '../../aseguradora/entities/aseguradora.entity';
import { Cliente } from '../../cliente/entities/cliente.entity';

@Entity()
export class Seguro {
  @PrimaryGeneratedColumn()
  id_seguro: number;

  @Column({ length: 100 })
  nombre: string;

  @Column({ type: 'float' })
  porcentaje: number;

  @Column({ length: 50, default: 'activo' })
  estado: string;

  @Column()
  id_aseguradora: number;

  @ManyToOne(() => Aseguradora, (a) => a.seguros)
  @JoinColumn({ name: 'id_aseguradora' })
  aseguradora: Aseguradora;

  @OneToMany(() => Cliente, (c) => c.seguro)
  clientes: Cliente[];
}