import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Examen } from '../../examen/entities/examen.entity';
import { ReportesParciales } from '../../reportes-parciales/entities/reportes-parciales.entity';
import { DetalleCitaExamen } from '../../detalle-cita-examen/entities/detalle-cita-examen.entity';

@Entity()
export class Cultivo {
  @PrimaryGeneratedColumn()
  id_cultivo: number;

  @Column({ type: 'date' })
  fecha_inicio: string;

  @Column({ type: 'date', nullable: true })
  fecha_fin: string;

  @Column()
  id_examen: number;

  @Column({ nullable: true })
  id_detalle?: number;

  @ManyToOne(() => Examen, (e) => e.cultivos)
  @JoinColumn({ name: 'id_examen' })
  examen: Examen;

  @OneToOne(() => DetalleCitaExamen, (d) => d.cultivo, { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_detalle' })
  detalleCitaExamen?: DetalleCitaExamen;

  @OneToMany(() => ReportesParciales, (r) => r.cultivo)
  reportesParciales: ReportesParciales[];
}