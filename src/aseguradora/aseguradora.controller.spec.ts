import { Test, TestingModule } from '@nestjs/testing';
import { AseguradoraController } from './aseguradora.controller';
import { AseguradoraService } from './aseguradora.service';

describe('AseguradoraController', () => {
  let controller: AseguradoraController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AseguradoraController],
      providers: [
        {
          provide: AseguradoraService,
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

    controller = module.get<AseguradoraController>(AseguradoraController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});