// 职责：报警触发与报警处理页面的数据契约。
// 输入：页面表单数据、筛选条件与前端状态参数。
// 输出：接口映射配置与类型约束定义。
// 依赖接口：POST /alarms | GET /alarms | PUT /alarms/:id/status。
export const alarmsFeature = {
  module: 'alarms',
  endpoints: ['POST /alarms', 'GET /alarms', 'PUT /alarms/:id/status'],
} as const;




