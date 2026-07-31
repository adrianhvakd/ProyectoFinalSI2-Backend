import { PartialType } from '@nestjs/mapped-types';
import { CreateReportesParcialeDto } from './create-reportes-parciale.dto';

export class UpdateReportesParcialeDto extends PartialType(
  CreateReportesParcialeDto,
) {}