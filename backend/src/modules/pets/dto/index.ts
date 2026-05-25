// 职责：宠物档案、积分流水、任务与奖励发放DTO 定义。
// 输入：接口字段约束与类型规则。
// 输出：编译期可复用的数据结构类型。
// 依赖接口：GET /pets/profile | GET /pets/points/ledger | GET /pets/tasks | POST /pets/tasks/:id/claim。
export type ClaimTaskRewardDto = {
  taskId: number;
};






