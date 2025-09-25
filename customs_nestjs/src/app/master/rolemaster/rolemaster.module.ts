import { Module } from '@nestjs/common';
import { RolemasterController } from './rolemaster.controller';
import { RolemasterService } from './rolemaster.service';
import { ProvidersModule } from 'src/app/common/providers/providers.module';
@Module({
  imports: [ProvidersModule],
  controllers: [RolemasterController],
  providers: [RolemasterService],
})
export class RolemasterModule {}
