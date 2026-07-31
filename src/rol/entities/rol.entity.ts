import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Usuario } from '../../usuario/entities/usuario.entity';

@Entity()
export class Rol {
  @PrimaryGeneratedColumn()
  id_rol: number;

  @Column({ length: 100 })
  nombre: string;

  @OneToMany(() => Usuario, (u) => u.rol)
  usuarios: Usuario[];
}