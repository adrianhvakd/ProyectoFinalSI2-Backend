import { Test, TestingModule } from '@nestjs/testing';
import { CitaController } from './cita.controller';
import { CitaService } from './cita.service';

describe('CitaController', () => {
  let controller: CitaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CitaController],
      providers: [
        {
          provide: CitaService,
          useValue: {
            findAll: jest.fn().mockResolvedValue([]),
            findOne: jest.fn().mockResolvedValue({}),
            create: jest.fn().mockResolvedValue({}),
            update: jest.fn().mockResolvedValue({}),
            remove: jest.fn().mockResolvedValue({}),
          },
        },
      ],
    }).compile();

    controller = module.get<CitaController>(CitaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});