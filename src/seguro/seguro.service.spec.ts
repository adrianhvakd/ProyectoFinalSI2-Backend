import { Test, TestingModule } from '@nestjs/testing';
import { SeguroService } from './seguro.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Seguro } from './entities/seguro.entity';

describe('SeguroService', () => {
  let service: SeguroService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SeguroService,
        {
          provide: getRepositoryToken(Seguro),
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

    service = module.get<SeguroService>(SeguroService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});