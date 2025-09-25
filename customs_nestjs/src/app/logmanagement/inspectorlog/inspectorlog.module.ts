 
import { Module } from '@nestjs/common';
import { InspectorlogService } from './inspectorlog.service';
import { InspectorlogController } from './inspectorlog.controller';
import { ProvidersModule } from 'src/app/common/providers/providers.module';
@Module({
  imports: [ProvidersModule],
  controllers: [InspectorlogController],
  providers: [InspectorlogService],
})
export class InspectorlogModule {}
