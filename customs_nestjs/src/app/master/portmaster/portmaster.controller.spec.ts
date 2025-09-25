import { Test, TestingModule } from '@nestjs/testing';
import { PortmasterController } from './portmaster.controller';
import { PortmasterService } from './portmaster.service';

describe('PortmasterController', () => {
  let controller: PortmasterController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PortmasterController],
      providers: [PortmasterService],
    }).compile();

    controller = module.get<PortmasterController>(PortmasterController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
