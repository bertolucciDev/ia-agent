import { WebSocketGateway, WebSocketServer, SubscribeMessage, MessageBody, ConnectedSocket } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { IAService } from '../IA/ia.service';

@WebSocketGateway({ cors: true })
export class WebsocketGateway {
  @WebSocketServer()
  server: Server;

  constructor(private readonly iaService: IAService) {}

  @SubscribeMessage('message')
  async handleMessage(
    @MessageBody() payload: string | { message: string },
    @ConnectedSocket() client: Socket
  ) {
    const message = typeof payload === 'string' ? payload : payload.message;
    console.log('Mensagem recebida do front:', message);

    try {
      const resposta = await this.iaService.generateResponse(message);

      // Envia de volta como string
      client.emit('response', { message: resposta });
      console.log('Resposta enviada ao front:', resposta);
    } catch (error) {
      console.error('Erro no WebSocket:', error);
      client.emit('error', { message: 'Falha ao processar a mensagem.' });
    }
  }
}
