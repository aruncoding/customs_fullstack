import { Test, TestingModule } from '@nestjs/testing';
import { RolemasterService } from './rolemaster.service';

describe('RolemasterService', () => {
  let service: RolemasterService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RolemasterService],
    }).compile();

    service = module.get<RolemasterService>(RolemasterService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
