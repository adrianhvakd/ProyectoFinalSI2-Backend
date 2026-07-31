import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { DetalleDoctorAseguradoraService } from './detalle-doctor-aseguradora.service';
import { CreateDetalleDoctorAseguradoraDto } from './dto/create-detalle-doctor-aseguradora.dto';

@Controller('detalle-doctor-aseguradora')
export class DetalleDoctorAseguradoraController {
  constructor(private readonly service: DetalleDoctorAseguradoraService) {}

  @Post()
  create(@Body() createDto: CreateDetalleDoctorAseguradoraDto) {
    return this.service.create(createDto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post('sync/:idDoctor')
  syncDoctor(
    @Param('idDoctor', ParseIntPipe) idDoctor: number,
    @Body('aseguradoraIds') aseguradoraIds: number[],
  ) {
    return this.service.syncDoctorAseguradoras(idDoctor, aseguradoraIds || []);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}