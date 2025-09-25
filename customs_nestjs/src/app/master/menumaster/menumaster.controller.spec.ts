import { Test, TestingModule } from '@nestjs/testing';
import { MenumasterController } from './menumaster.controller';
import { MenumasterService } from './menumaster.service';

describe('MenumasterController', () => {
  let controller: MenumasterController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MenumasterController],
      providers: [MenumasterService],
    }).compile();

    controller = module.get<MenumasterController>(MenumasterController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
