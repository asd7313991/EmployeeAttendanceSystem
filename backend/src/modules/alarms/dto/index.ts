// 职责：员工报警触发、报警状态流转与处理记录DTO 定义。
// 输入：接口字段约束与类型规则。
// 输出：编译期可复用的数据结构类型。
// 依赖接口：POST /alarms | GET /alarms | PUT /alarms/:id/status。
export type TriggerAlarmDto = {
  latitude: number;
  longitude: number;
  accuracyMeters?: number;
  address?: string;
};






