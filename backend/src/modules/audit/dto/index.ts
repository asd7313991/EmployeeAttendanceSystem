// 职责：关键行为审计记录与审计查询DTO 定义。
// 输入：接口字段约束与类型规则。
// 输出：编译期可复用的数据结构类型。
// 依赖接口：GET /audit/logs。
export type AuditFilterDto = {
  actorUserId?: number;
  action?: string;
  startAt?: string;
  endAt?: string;
};






