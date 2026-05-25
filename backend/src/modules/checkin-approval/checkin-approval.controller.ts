// 职责：管理端待审批查询、审批动作与审批日志控制器。
// 输入：HTTP 请求参数、路径参数、查询参数与当前用户上下文。
// 输出：统一响应结构（code/message/requestId/data）。
// 依赖接口：GET /checkin-approvals/pending | POST /checkin-approvals/:checkinId/approve | POST /checkin-approvals/:checkinId/reject | POST /checkin-approvals/:checkinId/abnormal | GET /checkin-approvals/logs。
import { Controller } from '@nestjs/common';

@Controller('checkin-approvals')
export class CheckinApprovalController {
  // 待实现接口：按接口文档完成管理端待审批查询、审批动作与审批日志相关路由与参数校验。
}






