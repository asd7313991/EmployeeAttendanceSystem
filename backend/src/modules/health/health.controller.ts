// 职责：服务健康检查与基础探活控制器。
// 输入：HTTP 请求参数、路径参数、查询参数与当前用户上下文。
// 输出：统一响应结构（code/message/requestId/data）。
// 依赖接口：GET /health。
import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get()
  ping() {
    return { status: 'ok' };
  }
}






