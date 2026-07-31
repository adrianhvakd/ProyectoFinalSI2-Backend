import { Test, TestingModule } from '@nestjs/testing';
import { AseguradoraService } from './aseguradora.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Aseguradora } from './entities/aseguradora.entity';

describe('AseguradoraService', () => {
  let service: AseguradoraService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AseguradoraService,
        {
          provide: getRepositoryToken(Aseguradora),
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

    service = module.get<AseguradoraService>(AseguradoraService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});