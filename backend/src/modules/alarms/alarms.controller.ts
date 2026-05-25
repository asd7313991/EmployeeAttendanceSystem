// 职责：员工报警触发、报警状态流转与处理记录控制器。
// 输入：HTTP 请求参数、路径参数、查询参数与当前用户上下文。
// 输出：统一响应结构（code/message/requestId/data）。
// 依赖接口：POST /alarms | GET /alarms | PUT /alarms/:id/status。
import { Controller } from '@nestjs/common';

@Controller('alarms')
export class AlarmsController {
  // 待实现接口：按接口文档完成员工报警触发、报警状态流转与处理记录相关路由与参数校验。
}






