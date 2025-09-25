import { Test, TestingModule } from '@nestjs/testing';
import { MenumasterService } from './menumaster.service';

describe('MenumasterService', () => {
  let service: MenumasterService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MenumasterService],
    }).compile();

    service = module.get<MenumasterService>(MenumasterService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
