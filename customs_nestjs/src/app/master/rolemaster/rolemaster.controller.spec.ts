import { Test, TestingModule } from '@nestjs/testing';
import { RolemasterController } from './rolemaster.controller';

describe('RolemasterController', () => {
  let controller: RolemasterController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RolemasterController],
    }).compile();

    controller = module.get<RolemasterController>(RolemasterController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
