import { IsString, IsNotEmpty, IsOptional, IsNumber, IsBoolean } from 'class-validator';

export class CreateHorarioDto {
  @IsString()
  @IsNotEmpty()
  hora: string;

  @IsOptional()
  @IsNumber()
  cupos_maximos?: number;

  @IsOptional()
  @IsBoolean()
  activo?: boolean;
}