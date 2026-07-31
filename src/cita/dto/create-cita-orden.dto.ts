import {
  IsNumber,
  IsNotEmpty,
  IsArray,
  IsString,
  IsOptional,
  ArrayNotEmpty,
} from 'class-validator';

export class CreateCitaOrdenDto {
  @IsNumber()
  @IsNotEmpty()
  id_cliente: number;

  @IsNumber()
  @IsOptional()
  id_recepcionista?: number;

  @IsString()
  @IsNotEmpty()
  fecha: string;

  @IsString()
  @IsNotEmpty()
  hora: string;

  @IsArray()
  @ArrayNotEmpty()
  examenesIds: number[];

  @IsArray()
  @IsOptional()
  cultivoExamenesIds?: number[];

  @IsString()
  @IsNotEmpty()
  metodo_pago: string;

  @IsString()
  @IsOptional()
  nit?: string;

  @IsNumber()
  @IsOptional()
  id_doctor?: number;

  @IsString()
  @IsOptional()
  nombres_factura?: string;

  @IsString()
  @IsOptional()
  apellidos_factura?: string;
}