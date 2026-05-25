// 职责：员工打卡提交、历史与详情页面的数据契约。
// 输入：页面表单数据、筛选条件与前端状态参数。
// 输出：接口映射配置与类型约束定义。
// 依赖接口：POST /checkins | GET /checkins/history | GET /checkins/:id。
export const checkinsFeature = {
  module: 'checkins',
  endpoints: ['POST /checkins', 'GET /checkins/history', 'GET /checkins/:id'],
} as const;

export type CheckinSubmitPayload = {
  siteId: number;
  latitude: number;
  longitude: number;
  accuracyMeters: number;
  distanceMeters: number;
  requesterIp: string;
  deviceNo: string;
  deviceType: 'ios' | 'android' | 'web';
};




