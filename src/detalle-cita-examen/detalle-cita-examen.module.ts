import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DetalleCitaExamenService } from './detalle-cita-examen.service';
import { DetalleCitaExamenController } from './detalle-cita-examen.controller';
import { DetalleCitaExamen } from './entities/detalle-cita-examen.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DetalleCitaExamen])],
  controllers: [DetalleCitaExamenController],
  providers: [DetalleCitaExamenService],
  exports: [DetalleCitaExamenService, TypeOrmModule],
})
export class DetalleCitaExamenModule {}