import { Module } from '@nestjs/common';
import { WebsocketModule } from './websocket/websocket.module';
import { IAModule } from './IA/ia.module';

@Module({
  imports: [IAModule, WebsocketModule],
})
export class AppModule {}
