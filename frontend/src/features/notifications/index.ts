// 职责：通知列表与已读回执页面的数据契约。
// 输入：页面表单数据、筛选条件与前端状态参数。
// 输出：接口映射配置与类型约束定义。
// 依赖接口：GET /notifications | POST /notifications/:id/read。
export const notificationsFeature = {
  module: 'notifications',
  endpoints: ['GET /notifications', 'POST /notifications/:id/read'],
} as const;




