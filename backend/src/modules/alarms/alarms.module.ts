// 职责：员工报警触发、报警状态流转与处理记录模块装配。
// 输入：控制器、服务、依赖注入配置。
// 输出：可注册到 Nest 容器的业务模块。
// 依赖接口：POST /alarms | GET /alarms | PUT /alarms/:id/status。
import { Module } from '@nestjs/common';
import { AlarmsController } from './alarms.controller';
import { AlarmsService } from './alarms.service';

@Module({
  controllers: [AlarmsController],
  providers: [AlarmsService],
  exports: [AlarmsService],
})
export class AlarmsModule {}






