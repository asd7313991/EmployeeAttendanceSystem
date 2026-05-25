// 职责：宠物档案、积分流水与任务页面的数据契约。
// 输入：页面表单数据、筛选条件与前端状态参数。
// 输出：接口映射配置与类型约束定义。
// 依赖接口：GET /pets/profile | GET /pets/points/ledger | GET /pets/tasks | POST /pets/tasks/:id/claim。
export const petsFeature = {
  module: 'pets',
  endpoints: ['GET /pets/profile', 'GET /pets/points/ledger', 'GET /pets/tasks', 'POST /pets/tasks/:id/claim'],
} as const;




