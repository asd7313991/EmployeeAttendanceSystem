// 职责：宠物档案、积分流水、任务与奖励发放模块装配。
// 输入：控制器、服务、依赖注入配置。
// 输出：可注册到 Nest 容器的业务模块。
// 依赖接口：GET /pets/profile | GET /pets/points/ledger | GET /pets/tasks | POST /pets/tasks/:id/claim。
import { Module } from '@nestjs/common';
import { PetsController } from './pets.controller';
import { PetsService } from './pets.service';

@Module({
  controllers: [PetsController],
  providers: [PetsService],
  exports: [PetsService],
})
export class PetsModule {}






