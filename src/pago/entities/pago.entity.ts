import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { Cita } from '../../cita/entities/cita.entity';

@Entity()
export class Pago {
  @PrimaryGeneratedColumn()
  id_pago: number;

  @Column({ type: 'float' })
  monto: number;

  @Column({ length: 50, nullable: true })
  nit: string;

  @Column({ length: 50 })
  metodo_pago: string;

  @Column({ type: 'date' })
  fecha: string;

  @Column()
  id_cita: number;

  @Column({ length: 100 })
  nombres: string;

  @Column({ length: 100 })
  apellidos: string;

  @OneToOne(() => Cita, (c) => c.pago)
  @JoinColumn({ name: 'id_cita' })
  cita: Cita;
}