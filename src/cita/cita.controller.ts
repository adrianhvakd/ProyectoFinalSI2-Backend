import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import { CitaService } from './cita.service';
import { CreateCitaOrdenDto } from './dto/create-cita-orden.dto';

@Controller('cita')
export class CitaController {
  constructor(private readonly citaService: CitaService) {}

  @Post('orden')
  createOrdenConCita(@Body() dto: CreateCitaOrdenDto) {
    return this.citaService.createOrdenConCita(dto);
  }

  @Get('horarios-disponibles')
  getHorariosDisponibles(@Query('fecha') fecha: string) {
    const fechaConsulta = fecha || new Date().toISOString().split('T')[0];
    return this.citaService.getHorariosDisponibles(fechaConsulta);
  }

  @Get()
  findAll() {
    return this.citaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.citaService.findOne(id);
  }

  @Patch(':id/estado')
  updateEstado(
    @Param('id', ParseIntPipe) id: number,
    @Body('estado') estado: string,
  ) {
    return this.citaService.updateEstado(id, estado);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.citaService.remove(id);
  }
}