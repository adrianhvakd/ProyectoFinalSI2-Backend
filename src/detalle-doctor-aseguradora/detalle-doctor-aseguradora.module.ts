import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DetalleDoctorAseguradoraService } from './detalle-doctor-aseguradora.service';
import { DetalleDoctorAseguradoraController } from './detalle-doctor-aseguradora.controller';
import { DetalleDoctorAseguradora } from './entities/detalle-doctor-aseguradora.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DetalleDoctorAseguradora])],
  controllers: [DetalleDoctorAseguradoraController],
  providers: [DetalleDoctorAseguradoraService],
  exports: [TypeOrmModule],
})
export class DetalleDoctorAseguradoraModule {}