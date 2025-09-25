import { Test, TestingModule } from '@nestjs/testing';
import { ItemtypemasterService } from './itemtypemaster.service';

describe('ItemtypemasterService', () => {
  let service: ItemtypemasterService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ItemtypemasterService],
    }).compile();

    service = module.get<ItemtypemasterService>(ItemtypemasterService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
