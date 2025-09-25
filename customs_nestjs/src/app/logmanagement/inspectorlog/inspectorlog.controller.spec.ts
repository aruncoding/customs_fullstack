import { Test, TestingModule } from '@nestjs/testing';
import { InspectorlogController } from './inspectorlog.controller';
import { InspectorlogService } from './inspectorlog.service';

describe('InspectorlogController', () => {
  let controller: InspectorlogController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [InspectorlogController],
      providers: [InspectorlogService],
    }).compile();

    controller = module.get<InspectorlogController>(InspectorlogController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
