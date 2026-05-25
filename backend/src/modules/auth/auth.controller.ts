// 职责：登录、首次改密、会话刷新、登出与设备会话管理控制器。
// 输入：HTTP 请求参数、路径参数、查询参数与当前用户上下文。
// 输出：统一响应结构（code/message/requestId/data）。
// 依赖接口：POST /auth/login | POST /auth/change-password-first-login | POST /auth/refresh | POST /auth/logout。
import { Controller } from '@nestjs/common';

@Controller('auth')
export class AuthController {
  // 待实现接口：按接口文档完成登录、首次改密、会话刷新、登出与设备会话管理相关路由与参数校验。
}






