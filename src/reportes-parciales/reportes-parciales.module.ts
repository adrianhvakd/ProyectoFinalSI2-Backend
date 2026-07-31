import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReportesParcialesService } from './reportes-parciales.service';
import { ReportesParcialesController } from './reportes-parciales.controller';
import { ReportesParciales } from './entities/reportes-parciales.entity';
import { Cultivo } from '../cultivo/entities/cultivo.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ReportesParciales, Cultivo])],
  controllers: [ReportesParcialesController],
  providers: [ReportesParcialesService],
})
export class ReportesParcialesModule {}