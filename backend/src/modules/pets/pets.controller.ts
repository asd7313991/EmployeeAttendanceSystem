// 职责：宠物档案、积分流水、任务与奖励发放控制器。
// 输入：HTTP 请求参数、路径参数、查询参数与当前用户上下文。
// 输出：统一响应结构（code/message/requestId/data）。
// 依赖接口：GET /pets/profile | GET /pets/points/ledger | GET /pets/tasks | POST /pets/tasks/:id/claim。
import { Controller } from '@nestjs/common';

@Controller('pets')
export class PetsController {
  // 待实现接口：按接口文档完成宠物档案查询、积分流水与任务奖励相关路由与参数校验。
}






