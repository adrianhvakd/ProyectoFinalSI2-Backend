import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { Cita } from '../../cita/entities/cita.entity';
import { Examen } from '../../examen/entities/examen.entity';
import { Cultivo } from '../../cultivo/entities/cultivo.entity';

@Entity()
export class DetalleCitaExamen {
  @PrimaryGeneratedColumn()
  id_detalle: number;

  @Column()
  id_cita: number;

  @Column()
  id_examen: number;

  @Column({ default: false })
  es_cultivo: boolean;

  @Column({ length: 50, default: 'pendiente' })
  estado_examen: string;

  @Column({ type: 'text', nullable: true })
  resultado_observacion?: string;

  @Column({ type: 'float', default: 0 })
  precio_aplicado: number;

  @ManyToOne(() => Cita, (c) => c.detallesExamen, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_cita' })
  cita: Cita;

  @ManyToOne(() => Examen, (e) => e.detallesCita)
  @JoinColumn({ name: 'id_examen' })
  examen: Examen;

  @OneToOne(() => Cultivo, (c) => c.detalleCitaExamen, { nullable: true })
  cultivo?: Cultivo;
}