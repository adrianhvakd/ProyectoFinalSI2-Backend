import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('horarios')
export class Horario {
  @PrimaryGeneratedColumn()
  id_horario: number;

  @Column({ type: 'varchar', length: 5, unique: true })
  hora: string;

  @Column({ type: 'int', default: 1 })
  cupos_maximos: number;

  @Column({ type: 'boolean', default: true })
  activo: boolean;
}