// 职责：会话列表、消息发送与已读状态同步控制器。
// 输入：HTTP 请求参数、路径参数、查询参数与当前用户上下文。
// 输出：统一响应结构（code/message/requestId/data）。
// 依赖接口：GET /chat/rooms | GET /chat/messages/:roomId | POST /chat/messages。
import { Controller } from '@nestjs/common';

@Controller('chat')
export class ChatController {
  // 待实现接口：按接口文档完成会话列表、消息发送与已读状态同步相关路由与参数校验。
}






