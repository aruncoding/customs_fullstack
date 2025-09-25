import { Module } from '@nestjs/common';
import { VendormasterService } from './vendormaster.service';
import { VendormasterController } from './vendormaster.controller';
import { ProvidersModule } from 'src/app/common/providers/providers.module';
@Module({
  imports:[ProvidersModule],
  controllers: [VendormasterController],
  providers: [VendormasterService],
})
export class VendormasterModule {}
