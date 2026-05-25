// 职责：管理端打卡审批列表与审批操作页面的数据契约。
// 输入：页面表单数据、筛选条件与前端状态参数。
// 输出：接口映射配置与类型约束定义。
// 依赖接口：GET /checkin-approvals/pending | POST /checkin-approvals/:checkinId/approve | POST /checkin-approvals/:checkinId/reject | POST /checkin-approvals/:checkinId/abnormal | GET /checkin-approvals/logs。
export const approvalsFeature = {
  module: 'checkin-approvals',
  endpoints: [
    'GET /checkin-approvals/pending',
    'POST /checkin-approvals/:checkinId/approve',
    'POST /checkin-approvals/:checkinId/reject',
    'POST /checkin-approvals/:checkinId/abnormal',
    'GET /checkin-approvals/logs',
  ],
} as const;




