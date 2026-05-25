// 职责：会话列表、消息发送与已读状态同步模块装配。
// 输入：控制器、服务、依赖注入配置。
// 输出：可注册到 Nest 容器的业务模块。
// 依赖接口：GET /chat/rooms | GET /chat/messages/:roomId | POST /chat/messages。
import { Module } from '@nestjs/common';
import { ChatController } from './chat.controller';
import { ChatService } from './chat.service';

@Module({
  controllers: [ChatController],
  providers: [ChatService],
  exports: [ChatService],
})
export class ChatModule {}






