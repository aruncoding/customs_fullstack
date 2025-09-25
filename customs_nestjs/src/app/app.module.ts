
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MasterModule } from './master/master.module';
import { UserModule } from './user/user.module';
import { CommonModule } from './common/common.module';
import { LogmanagementModule } from './logmanagement/logmanagement.module';
import { WarehousemanagementModule } from './warehousemanagement/warehousemanagement.module';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // ✅ .env values now available in all services
    }),
    MasterModule,
    UserModule,
    CommonModule,
    LogmanagementModule,
    WarehousemanagementModule
  ]
})
export class AppModule { }
