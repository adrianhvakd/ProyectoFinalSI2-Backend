import { IsInt, IsNotEmpty } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';

export class CreateDetalleDoctorAseguradoraDto {
  @IsInt()
  @IsNotEmpty()
  id_doctor: number;

  @IsInt()
  @IsNotEmpty()
  id_aseguradora: number;
}

export class UpdateDetalleDoctorAseguradoraDto extends PartialType(
  CreateDetalleDoctorAseguradoraDto,
) {}