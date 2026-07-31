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
import { AseguradoraService } from './aseguradora.service';
import { Aseguradora } from './entities/aseguradora.entity';

@Controller('aseguradora')
export class AseguradoraController {
  constructor(private readonly aseguradoraService: AseguradoraService) {}

  @Post()
  create(@Body() data: Partial<Aseguradora>) {
    return this.aseguradoraService.create(data);
  }

  @Get()
  findAll() {
    return this.aseguradoraService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.aseguradoraService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: Partial<Aseguradora>,
  ) {
    return this.aseguradoraService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.aseguradoraService.remove(id);
  }
}