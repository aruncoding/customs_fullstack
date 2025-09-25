import { Module } from '@nestjs/common';
import { WarehousemasterService } from './warehousemaster.service';
import { WarehousemasterController } from './warehousemaster.controller';
import { ProvidersModule } from 'src/app/common/providers/providers.module';
@Module({
  imports:[ProvidersModule],
  controllers: [WarehousemasterController],
  providers: [WarehousemasterService],
})
export class WarehousemasterModule {}
