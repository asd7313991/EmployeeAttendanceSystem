// 职责：管理员创建账号、角色管理与下属查询DTO 定义。
// 输入：接口字段约束与类型规则。
// 输出：编译期可复用的数据结构类型。
// 依赖接口：POST /users | GET /users/subordinates。
export type CreateUserDto = {
  account: string;
  name: string;
  role: 'employee' | 'manager';
  initialPassword: string;
};






