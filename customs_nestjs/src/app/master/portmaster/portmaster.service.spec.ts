import { Test, TestingModule } from '@nestjs/testing';
import { PortmasterService } from './portmaster.service';

describe('PortmasterService', () => {
  let service: PortmasterService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PortmasterService],
    }).compile();

    service = module.get<PortmasterService>(PortmasterService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
