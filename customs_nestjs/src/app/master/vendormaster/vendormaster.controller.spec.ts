import { Test, TestingModule } from '@nestjs/testing';
import { VendormasterController } from './vendormaster.controller';
import { VendormasterService } from './vendormaster.service';

describe('VendormasterController', () => {
  let controller: VendormasterController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [VendormasterController],
      providers: [VendormasterService],
    }).compile();

    controller = module.get<VendormasterController>(VendormasterController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
