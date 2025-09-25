import { Module } from '@nestjs/common';
import { RoleaccessService } from './roleaccess.service';
import { RoleaccessController } from './roleaccess.controller';
import { ProvidersModule } from 'src/app/common/providers/providers.module';
@Module({
  imports: [ProvidersModule],
  controllers: [RoleaccessController],
  providers: [RoleaccessService],
})
export class RoleaccessModule {}
