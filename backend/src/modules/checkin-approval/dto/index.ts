// 职责：管理端待审批查询、审批动作与审批日志DTO 定义。
// 输入：接口字段约束与类型规则。
// 输出：编译期可复用的数据结构类型。
// 依赖接口：GET /checkin-approvals/pending | POST /checkin-approvals/:checkinId/approve | POST /checkin-approvals/:checkinId/reject | POST /checkin-approvals/:checkinId/abnormal | GET /checkin-approvals/logs。
export type ApproveCheckinDto = {
  note?: string;
};

export type RejectCheckinDto = {
  note: string;
};






