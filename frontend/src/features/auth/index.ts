// 职责：登录、首次改密与会话管理页面的数据契约。
// 输入：页面表单数据、筛选条件与前端状态参数。
// 输出：接口映射配置与类型约束定义。
// 依赖接口：POST /auth/login | POST /auth/change-password-first-login | POST /auth/refresh | POST /auth/logout。
export const authFeature = {
  module: 'auth',
  endpoints: ['POST /auth/login', 'POST /auth/change-password-first-login', 'POST /auth/refresh', 'POST /auth/logout'],
} as const;

export type LoginForm = {
  account: string;
  password: string;
  deviceId: string;
  deviceType: 'ios' | 'android';
};




