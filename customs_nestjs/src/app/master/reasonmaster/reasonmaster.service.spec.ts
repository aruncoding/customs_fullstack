import { Test, TestingModule } from '@nestjs/testing';
import { ReasonmasterService } from './reasonmaster.service';

describe('ReasonmasterService', () => {
  let service: ReasonmasterService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ReasonmasterService],
    }).compile();

    service = module.get<ReasonmasterService>(ReasonmasterService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
