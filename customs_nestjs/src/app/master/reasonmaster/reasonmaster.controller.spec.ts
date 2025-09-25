import { Test, TestingModule } from '@nestjs/testing';
import { ReasonmasterController } from './reasonmaster.controller';
import { ReasonmasterService } from './reasonmaster.service';

describe('ReasonmasterController', () => {
  let controller: ReasonmasterController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ReasonmasterController],
      providers: [ReasonmasterService],
    }).compile();

    controller = module.get<ReasonmasterController>(ReasonmasterController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
