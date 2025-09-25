import { Test, TestingModule } from '@nestjs/testing';
import { VendormasterService } from './vendormaster.service';

describe('VendormasterService', () => {
  let service: VendormasterService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [VendormasterService],
    }).compile();

    service = module.get<VendormasterService>(VendormasterService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
