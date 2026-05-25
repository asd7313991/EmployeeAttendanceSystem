// 职责：会话与消息页面的数据契约。
// 输入：页面表单数据、筛选条件与前端状态参数。
// 输出：接口映射配置与类型约束定义。
// 依赖接口：GET /chat/rooms | GET /chat/messages/:roomId | POST /chat/messages。
export const chatFeature = {
  module: 'chat',
  endpoints: ['GET /chat/rooms', 'GET /chat/messages/:roomId', 'POST /chat/messages'],
} as const;




