import { Module } from '@nestjs/common';
import { ReasonmasterService } from './reasonmaster.service';
import { ReasonmasterController } from './reasonmaster.controller';
import { ProvidersModule } from 'src/app/common/providers/providers.module';
@Module({
  imports:[ProvidersModule],
  controllers: [ReasonmasterController],
  providers: [ReasonmasterService],
})
export class ReasonmasterModule {}
