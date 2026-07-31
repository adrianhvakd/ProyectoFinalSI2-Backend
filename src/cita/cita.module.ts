import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CitaService } from './cita.service';
import { CitaController } from './cita.controller';
import { Cita } from './entities/cita.entity';
import { Cliente } from '../cliente/entities/cliente.entity';
import { Examen } from '../examen/entities/examen.entity';
import { DetalleCitaExamen } from '../detalle-cita-examen/entities/detalle-cita-examen.entity';
import { Cultivo } from '../cultivo/entities/cultivo.entity';
import { Pago } from 'src/pago/entities/pago.entity';
import { Horario } from '../horario/entities/horario.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Cita,
      Cliente,
      Examen,
      DetalleCitaExamen,
      Pago,
      Cultivo,
      Horario,
    ]),
  ],
  controllers: [CitaController],
  providers: [CitaService],
  exports: [CitaService, TypeOrmModule],
})
export class CitaModule { }