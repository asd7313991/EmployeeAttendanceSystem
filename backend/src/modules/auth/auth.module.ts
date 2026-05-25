// 职责：登录、首次改密、会话刷新、登出与设备会话管理模块装配。
// 输入：控制器、服务、依赖注入配置。
// 输出：可注册到 Nest 容器的业务模块。
// 依赖接口：POST /auth/login | POST /auth/change-password-first-login | POST /auth/refresh | POST /auth/logout。
import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

@Module({
  controllers: [AuthController],
  providers: [AuthService],
  exports: [AuthService],
})
export class AuthModule {}






