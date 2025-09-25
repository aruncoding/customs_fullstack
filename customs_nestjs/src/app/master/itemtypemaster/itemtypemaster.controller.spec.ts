import { Test, TestingModule } from '@nestjs/testing';
import { ItemtypemasterController } from './itemtypemaster.controller';
import { ItemtypemasterService } from './itemtypemaster.service';

describe('ItemtypemasterController', () => {
  let controller: ItemtypemasterController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ItemtypemasterController],
      providers: [ItemtypemasterService],
    }).compile();

    controller = module.get<ItemtypemasterController>(ItemtypemasterController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
