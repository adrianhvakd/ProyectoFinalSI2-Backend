import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToOne,
  OneToMany,
} from 'typeorm';
import { Usuario } from '../../usuario/entities/usuario.entity';
import { Cliente } from '../../cliente/entities/cliente.entity';
import { Pago } from '../../pago/entities/pago.entity';
import { DetalleCitaExamen } from '../../detalle-cita-examen/entities/detalle-cita-examen.entity';

import { Doctor } from '../../doctor/entities/doctor.entity';

@Entity()
export class Cita {
  @PrimaryGeneratedColumn()
  id_cita: number;

  @Column({ length: 50, default: 'pendiente' })
  estado: string;

  @Column({ type: 'float', default: 0 })
  copago: number;

  @Column({ type: 'float', default: 0 })
  total: number;

  @Column()
  id_recepcionista: number;

  @Column()
  id_cliente: number;

  @Column({ nullable: true })
  id_doctor?: number;

  @Column({ type: 'date' })
  fecha: string;

  @Column({ type: 'time', nullable: true })
  hora: string;

  @Column({ type: 'int', default: 1 })
  cupo: number;

  @ManyToOne(() => Usuario, (u) => u.citas)
  @JoinColumn({ name: 'id_recepcionista' })
  recepcionista: Usuario;

  @ManyToOne(() => Cliente, (c) => c.citas)
  @JoinColumn({ name: 'id_cliente' })
  cliente: Cliente;

  @ManyToOne(() => Doctor, { nullable: true })
  @JoinColumn({ name: 'id_doctor' })
  doctor?: Doctor;

  @OneToOne(() => Pago, (p) => p.cita)
  pago: Pago;

  @OneToMany(() => DetalleCitaExamen, (d) => d.cita)
  detallesExamen: DetalleCitaExamen[];
}