import { Test, TestingModule } from '@nestjs/testing';
import { InspectorlogService } from './inspectorlog.service';

describe('InspectorlogService', () => {
  let service: InspectorlogService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [InspectorlogService],
    }).compile();

    service = module.get<InspectorlogService>(InspectorlogService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
