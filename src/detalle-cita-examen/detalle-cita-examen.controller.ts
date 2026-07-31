import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { DetalleCitaExamenService } from './detalle-cita-examen.service';
import { DetalleCitaExamen } from './entities/detalle-cita-examen.entity';

@Controller('detalle-cita-examen')
export class DetalleCitaExamenController {
  constructor(
    private readonly detalleCitaExamenService: DetalleCitaExamenService,
  ) {}

  @Post()
  create(@Body() data: Partial<DetalleCitaExamen>) {
    return this.detalleCitaExamenService.create(data);
  }

  @Get()
  findAll() {
    return this.detalleCitaExamenService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.detalleCitaExamenService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: Partial<DetalleCitaExamen>,
  ) {
    return this.detalleCitaExamenService.update(id, updateDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.detalleCitaExamenService.remove(id);
  }
}