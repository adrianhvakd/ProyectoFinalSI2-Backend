import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Rol } from '../../rol/entities/rol.entity';
import { Cita } from '../../cita/entities/cita.entity';

@Entity()
export class Usuario {
  @PrimaryGeneratedColumn()
  id_usuario: number;

  @Column({ length: 255 })
  contrasena: string;

  @Column({ length: 150, unique: true })
  correo: string;

  @Column({ length: 80, unique: true })
  username: string;

  @Column({ length: 100 })
  nombres: string;

  @Column({ length: 100 })
  apellidos: string;

  @Column()
  id_rol: number;

  @ManyToOne(() => Rol, (r) => r.usuarios)
  @JoinColumn({ name: 'id_rol' })
  rol: Rol;

  @OneToMany(() => Cita, (c) => c.recepcionista)
  citas: Cita[];
}