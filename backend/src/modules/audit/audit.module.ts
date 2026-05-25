// 职责：关键行为审计记录与审计查询模块装配。
// 输入：控制器、服务、依赖注入配置。
// 输出：可注册到 Nest 容器的业务模块。
// 依赖接口：GET /audit/logs。
import { Module } from '@nestjs/common';
import { AuditController } from './audit.controller';
import { AuditService } from './audit.service';

@Module({
  controllers: [AuditController],
  providers: [AuditService],
  exports: [AuditService],
})
export class AuditModule {}






