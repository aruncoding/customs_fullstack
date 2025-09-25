import { Module } from '@nestjs/common';
import { ProvidersModule } from '../common/providers/providers.module';
import { WarehousemasterModule } from './warehousemaster/warehousemaster.module';
@Module({
  imports:[ProvidersModule, WarehousemasterModule],
})
export class WarehousemanagementModule {}
