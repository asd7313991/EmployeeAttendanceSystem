// 职责：登录、首次改密、会话刷新、登出与设备会话管理DTO 定义。
// 输入：接口字段约束与类型规则。
// 输出：编译期可复用的数据结构类型。
// 依赖接口：POST /auth/login | POST /auth/change-password-first-login | POST /auth/refresh | POST /auth/logout。
export type LoginDto = {
  account: string;
  password: string;
  deviceId: string;
  deviceType: 'ios' | 'android';
};






