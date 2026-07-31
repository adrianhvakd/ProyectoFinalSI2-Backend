import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { DetalleCitaExamen } from '../../detalle-cita-examen/entities/detalle-cita-examen.entity';
import { Cultivo } from '../../cultivo/entities/cultivo.entity';

@Entity()
export class Examen {
  @PrimaryGeneratedColumn()
  id_examen: number;

  @Column({ length: 150 })
  nombre: string;

  @Column({ type: 'float' })
  precio_base: number;

  @Column({ length: 255, nullable: true })
  preparacion: string;

  @Column({ length: 500, nullable: true })
  instrucciones_preparacion: string;

  @OneToMany(() => DetalleCitaExamen, (d) => d.examen)
  detallesCita: DetalleCitaExamen[];

  @OneToMany(() => Cultivo, (c) => c.examen)
  cultivos: Cultivo[];
}