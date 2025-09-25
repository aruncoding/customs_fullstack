import { Module } from '@nestjs/common';
import { PortmasterService } from './portmaster.service';
import { PortmasterController } from './portmaster.controller';
import { ProvidersModule } from 'src/app/common/providers/providers.module';
@Module({
  imports: [ProvidersModule],
  controllers: [PortmasterController],
  providers: [PortmasterService],
})
export class PortmasterModule {}
