// 职责：员工打卡提交、历史查询与详情查看模块装配。
// 输入：控制器、服务、依赖注入配置。
// 输出：可注册到 Nest 容器的业务模块。
// 依赖接口：POST /checkins | GET /checkins/history | GET /checkins/:id。
import { Module } from '@nestjs/common';
import { CheckinsController } from './checkins.controller';
import { CheckinsService } from './checkins.service';

@Module({
  controllers: [CheckinsController],
  providers: [CheckinsService],
  exports: [CheckinsService],
})
export class CheckinsModule {}






