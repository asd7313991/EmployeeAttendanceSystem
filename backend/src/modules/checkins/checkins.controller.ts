// 职责：员工打卡提交、历史查询与详情查看控制器。
// 输入：HTTP 请求参数、路径参数、查询参数与当前用户上下文。
// 输出：统一响应结构（code/message/requestId/data）。
// 依赖接口：POST /checkins | GET /checkins/history | GET /checkins/:id。
import { Controller } from '@nestjs/common';

@Controller('checkins')
export class CheckinsController {
  // 待实现接口：按接口文档完成员工打卡提交、历史查询与详情查看相关路由与参数校验。
}






