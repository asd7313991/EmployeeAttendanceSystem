// 职责：系统通知分发、通知列表查询与已读回执DTO 定义。
// 输入：接口字段约束与类型规则。
// 输出：编译期可复用的数据结构类型。
// 依赖接口：GET /notifications | POST /notifications/:id/read。
export type SendNotificationDto = {
  userId: number;
  channel: 'push' | 'sms' | 'email';
  title: string;
  content: string;
};






