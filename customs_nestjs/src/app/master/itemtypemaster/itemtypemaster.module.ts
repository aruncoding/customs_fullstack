import { Module } from '@nestjs/common';
import { ItemtypemasterService } from './itemtypemaster.service';
import { ItemtypemasterController } from './itemtypemaster.controller';
import { ProvidersModule } from 'src/app/common/providers/providers.module';
@Module({
  imports:[ProvidersModule],
  controllers: [ItemtypemasterController],
  providers: [ItemtypemasterService],
})
export class ItemtypemasterModule {}
