import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  Min,
} from 'class-validator';

export class CreateExamenDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsNumber()
  @Min(0)
  precio_base: number;

  @IsString()
  @IsOptional()
  preparacion?: string;

  @IsString()
  @IsOptional()
  instrucciones_preparacion?: string;
}