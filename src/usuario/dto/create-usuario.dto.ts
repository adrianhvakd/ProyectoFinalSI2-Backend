import { IsString, IsNotEmpty, IsEmail, IsNumber, IsOptional } from 'class-validator';

export class CreateUsuarioDto {
  @IsString()
  @IsNotEmpty()
  username: string;

  @IsString()
  @IsNotEmpty()
  contrasena: string;

  @IsString()
  @IsOptional()
  correo?: string;

  @IsString()
  @IsNotEmpty()
  nombres: string;

  @IsString()
  @IsOptional()
  apellidos?: string;

  @IsNumber()
  @IsNotEmpty()
  id_rol: number;
}