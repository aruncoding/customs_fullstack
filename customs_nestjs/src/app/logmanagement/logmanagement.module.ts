import { Module } from '@nestjs/common';
import { InspectorlogModule } from './inspectorlog/inspectorlog.module';

@Module({
  imports: [InspectorlogModule]
})
export class LogmanagementModule {}
