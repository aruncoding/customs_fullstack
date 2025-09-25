import { Module } from '@nestjs/common';
import { MenumasterService } from './menumaster.service';
import { MenumasterController } from './menumaster.controller';
import { ProvidersModule } from 'src/app/common/providers/providers.module';
@Module({
  imports: [ProvidersModule],
  controllers: [MenumasterController],
  providers: [MenumasterService],
})
export class MenumasterModule {}
