// 职责：会话列表、消息发送与已读状态同步DTO 定义。
// 输入：接口字段约束与类型规则。
// 输出：编译期可复用的数据结构类型。
// 依赖接口：GET /chat/rooms | GET /chat/messages/:roomId | POST /chat/messages。
export type SendMessageDto = {
  roomId: string;
  toUserId: number;
  contentType: 'text' | 'image' | 'file';
  content?: string;
  fileUrl?: string;
};






