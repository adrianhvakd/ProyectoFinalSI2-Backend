import { Test, TestingModule } from '@nestjs/testing';
import { CitaService } from './cita.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Cita } from './entities/cita.entity';
import { Cliente } from '../cliente/entities/cliente.entity';
import { Examen } from '../examen/entities/examen.entity';
import { DetalleCitaExamen } from '../detalle-cita-examen/entities/detalle-cita-examen.entity';
import { Pago } from '../pago/entities/pago.entity';
import { Cultivo } from '../cultivo/entities/cultivo.entity';
import { Horario } from '../horario/entities/horario.entity';

describe('CitaService', () => {
  let service: CitaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CitaService,
        {
          provide: getRepositoryToken(Cita),
          useValue: {
            find: jest.fn().mockResolvedValue([]),
            findOne: jest.fn().mockResolvedValue({}),
            create: jest.fn().mockReturnValue({}),
            save: jest.fn().mockResolvedValue({}),
            delete: jest.fn().mockResolvedValue({ affected: 1 }),
          },
        },
        {
          provide: getRepositoryToken(Cliente),
          useValue: {
            find: jest.fn().mockResolvedValue([]),
            findOne: jest.fn().mockResolvedValue({}),
          },
        },
        {
          provide: getRepositoryToken(Examen),
          useValue: {
            find: jest.fn().mockResolvedValue([]),
            findOne: jest.fn().mockResolvedValue({}),
          },
        },
        {
          provide: getRepositoryToken(DetalleCitaExamen),
          useValue: {
            find: jest.fn().mockResolvedValue([]),
            findOne: jest.fn().mockResolvedValue({}),
            create: jest.fn().mockReturnValue({}),
            save: jest.fn().mockResolvedValue({}),
          },
        },
        {
          provide: getRepositoryToken(Pago),
          useValue: {
            find: jest.fn().mockResolvedValue([]),
            findOne: jest.fn().mockResolvedValue({}),
            save: jest.fn().mockResolvedValue({}),
          },
        },
        {
          provide: getRepositoryToken(Cultivo),
          useValue: {
            find: jest.fn().mockResolvedValue([]),
            findOne: jest.fn().mockResolvedValue({}),
            save: jest.fn().mockResolvedValue({}),
          },
        },
        {
          provide: getRepositoryToken(Horario),
          useValue: {
            find: jest.fn().mockResolvedValue([]),
            findOne: jest.fn().mockResolvedValue({}),
            save: jest.fn().mockResolvedValue({}),
          },
        },
      ],
    }).compile();

    service = module.get<CitaService>(CitaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});