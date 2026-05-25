// 职责：管理端待审批查询、审批动作与审批日志模块装配。
// 输入：控制器、服务、依赖注入配置。
// 输出：可注册到 Nest 容器的业务模块。
// 依赖接口：GET /checkin-approvals/pending | POST /checkin-approvals/:checkinId/approve | POST /checkin-approvals/:checkinId/reject | POST /checkin-approvals/:checkinId/abnormal | GET /checkin-approvals/logs。
import { Module } from '@nestjs/common';
import { CheckinApprovalController } from './checkin-approval.controller';
import { CheckinApprovalService } from './checkin-approval.service';

@Module({
  controllers: [CheckinApprovalController],
  providers: [CheckinApprovalService],
  exports: [CheckinApprovalService],
})
export class CheckinApprovalModule {}






