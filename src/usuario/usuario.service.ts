import { Injectable, NotFoundException, UnauthorizedException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from './entities/usuario.entity';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';

@Injectable()
export class UsuarioService implements OnModuleInit {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
  ) {}

  async onModuleInit() {
    const count = await this.usuarioRepository.count();
    if (count === 0) {
      await this.usuarioRepository.save([
        {
          username: 'recepcion1',
          contrasena: 'password123',
          correo: 'recepcion@laboratorio.com',
          nombres: 'Adrian',
          apellidos: 'Huanca',
          id_rol: 1,
        },
        {
          username: 'bioquimico1',
          contrasena: 'password123',
          correo: 'bioquimico@laboratorio.com',
          nombres: 'Lucía',
          apellidos: 'Fernández',
          id_rol: 2,
        },
        {
          username: 'admin',
          contrasena: 'password123',
          correo: 'admin@laboratorio.com',
          nombres: 'Administrador',
          apellidos: 'General',
          id_rol: 3,
        },
      ]);
    }
  }

  async create(createUsuarioDto: CreateUsuarioDto): Promise<Usuario> {
    const usuario = this.usuarioRepository.create(createUsuarioDto);
    return await this.usuarioRepository.save(usuario);
  }

  async findAll(): Promise<Usuario[]> {
    return await this.usuarioRepository.find({ relations: { rol: true } });
  }

  async findOne(id: number): Promise<Usuario> {
    const usuario = await this.usuarioRepository.findOne({
      where: { id_usuario: id },
      relations: { rol: true },
    });
    if (!usuario) throw new NotFoundException(`Usuario ${id} no encontrado`);
    return usuario;
  }

  async update(
    id: number,
    updateUsuarioDto: UpdateUsuarioDto,
  ): Promise<Usuario> {
    const usuario = await this.findOne(id);
    Object.assign(usuario, updateUsuarioDto);
    return await this.usuarioRepository.save(usuario);
  }

  async login(username: string, contrasena: string): Promise<Usuario> {
    const usuario = await this.usuarioRepository.findOne({
      where: { username },
      relations: { rol: true },
    });
    if (!usuario || usuario.contrasena !== contrasena) {
      throw new UnauthorizedException('Credenciales incorrectas (usuario o contraseña).');
    }
    return usuario;
  }

  async remove(id: number): Promise<void> {
    const usuario = await this.findOne(id);
    await this.usuarioRepository.remove(usuario);
  }
}