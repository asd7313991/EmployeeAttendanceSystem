// 职责：用户管理与下属查看页面的数据契约。
// 输入：页面表单数据、筛选条件与前端状态参数。
// 输出：接口映射配置与类型约束定义。
// 依赖接口：POST /users | GET /users/subordinates。
export const usersFeature = {
  module: 'users',
  endpoints: ['POST /users', 'GET /users/subordinates'],
} as const;




