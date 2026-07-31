import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Cultivo } from '../../cultivo/entities/cultivo.entity';

@Entity()
export class ReportesParciales {
  @PrimaryGeneratedColumn()
  id_reportes_parciales: number;

  @Column({ type: 'date' })
  fecha: string;

  @Column({ type: 'text' })
  observacion: string;

  @Column()
  id_cultivo: number;

  @ManyToOne(() => Cultivo, (c) => c.reportesParciales, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_cultivo' })
  cultivo: Cultivo;
}