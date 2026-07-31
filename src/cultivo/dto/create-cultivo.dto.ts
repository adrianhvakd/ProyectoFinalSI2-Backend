import { IsOptional, IsDateString, IsInt, IsNotEmpty } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';

export class CreateCultivoDto {
  @IsDateString()
  @IsNotEmpty()
  fecha_inicio: string;

  @IsDateString()
  @IsOptional()
  fecha_fin?: string;

  @IsInt()
  @IsNotEmpty()
  id_examen: number;
}

export class UpdateCultivoDto extends PartialType(CreateCultivoDto) {}