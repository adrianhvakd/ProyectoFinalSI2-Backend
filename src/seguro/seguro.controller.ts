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
import { SeguroService } from './seguro.service';
import { Seguro } from './entities/seguro.entity';

@Controller('seguro')
export class SeguroController {
  constructor(private readonly seguroService: SeguroService) {}

  @Post()
  create(@Body() data: Partial<Seguro>) {
    return this.seguroService.create(data);
  }

  @Get()
  findAll() {
    return this.seguroService.findAll();
  }

  @Get('by-aseguradora/:idAseguradora')
  findByAseguradora(
    @Param('idAseguradora', ParseIntPipe) idAseguradora: number,
  ) {
    return this.seguroService.findByAseguradora(idAseguradora);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.seguroService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() data: Partial<Seguro>) {
    return this.seguroService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.seguroService.remove(id);
  }
}