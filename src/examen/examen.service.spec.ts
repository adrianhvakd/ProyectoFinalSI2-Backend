import { Test, TestingModule } from '@nestjs/testing';
import { ExamenService } from './examen.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Examen } from './entities/examen.entity';

describe('ExamenService', () => {
  let service: ExamenService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ExamenService,
        {
          provide: getRepositoryToken(Examen),
          useValue: {
            find: jest.fn().mockResolvedValue([]),
            findOne: jest.fn().mockResolvedValue({}),
            create: jest.fn().mockReturnValue({}),
            save: jest.fn().mockResolvedValue({}),
            delete: jest.fn().mockResolvedValue({ affected: 1 }),
          },
        },
      ],
    }).compile();

    service = module.get<ExamenService>(ExamenService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});