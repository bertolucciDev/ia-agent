import { Module } from '@nestjs/common';
import { WebsocketGateway } from './websocket.gateway';
import { IAService } from '../IA/ia.service';

@Module({
  providers: [WebsocketGateway, IAService],
  exports: [WebsocketGateway],
})
export class WebsocketModule {}
