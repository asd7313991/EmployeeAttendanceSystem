// 职责：员工打卡提交、历史查询与详情查看DTO 定义。
// 输入：接口字段约束与类型规则。
// 输出：编译期可复用的数据结构类型。
// 依赖接口：POST /checkins | GET /checkins/history | GET /checkins/:id。
export type SubmitCheckinDto = {
  siteId: number;
  latitude: number;
  longitude: number;
  accuracyMeters: number;
  distanceMeters: number;
  requesterIp: string;
  deviceNo: string;
  deviceType: 'ios' | 'android' | 'web';
};






