import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExamenService } from './examen.service';
import { ExamenController } from './examen.controller';
import { Examen } from './entities/examen.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Examen])],
  controllers: [ExamenController],
  providers: [ExamenService],
  exports: [ExamenService, TypeOrmModule],
})
export class ExamenModule {}