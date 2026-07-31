import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { getConfigDB } from './config/configDatabase';

import { RolModule } from './rol/rol.module';
import { UsuarioModule } from './usuario/usuario.module';
import { DoctorModule } from './doctor/doctor.module';
import { AseguradoraModule } from './aseguradora/aseguradora.module';
import { SeguroModule } from './seguro/seguro.module';
import { ClienteModule } from './cliente/cliente.module';
import { ExamenModule } from './examen/examen.module';
import { CitaModule } from './cita/cita.module';
import { PagoModule } from './pago/pago.module';
import { DetalleCitaExamenModule } from './detalle-cita-examen/detalle-cita-examen.module';
import { ReportesParcialesModule } from './reportes-parciales/reportes-parciales.module';
import { CultivoModule } from './cultivo/cultivo.module';
import { DetalleDoctorAseguradoraModule } from './detalle-doctor-aseguradora/detalle-doctor-aseguradora.module';
import { HorarioModule } from './horario/horario.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({ useFactory: () => getConfigDB() }),
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET || 'secretKeyLaboratorio',
      signOptions: { expiresIn: '1h' },
    }),
    RolModule,
    UsuarioModule,
    DoctorModule,
    AseguradoraModule,
    SeguroModule,
    ClienteModule,
    ExamenModule,
    CitaModule,
    PagoModule,
    DetalleCitaExamenModule,
    ReportesParcialesModule,
    CultivoModule,
    DetalleDoctorAseguradoraModule,
    HorarioModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}