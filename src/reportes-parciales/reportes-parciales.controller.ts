import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { ReportesParcialesService } from './reportes-parciales.service';

@Controller('reportes-parciales')
export class ReportesParcialesController {
  constructor(
    private readonly reportesParcialesService: ReportesParcialesService,
  ) {}

  @Post()
  create(@Body() data: { id_cultivo: number; observacion: string; fecha?: string }) {
    return this.reportesParcialesService.create(data);
  }

  @Get()
  findAll() {
    return this.reportesParcialesService.findAll();
  }

  @Get('by-cultivo/:idCultivo')
  findByCultivo(@Param('idCultivo', ParseIntPipe) idCultivo: number) {
    return this.reportesParcialesService.findByCultivo(idCultivo);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.reportesParcialesService.findOne(id);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.reportesParcialesService.remove(id);
  }
}