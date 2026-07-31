import { PartialType } from '@nestjs/mapped-types';
import { CreateDetalleCitaExamanDto } from './create-detalle-cita-examan.dto';

export class UpdateDetalleCitaExamanDto extends PartialType(
  CreateDetalleCitaExamanDto,
) {}