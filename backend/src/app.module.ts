import { Module } from '@nestjs/common';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { CheckinsModule } from './modules/checkins/checkins.module';
import { CheckinApprovalModule } from './modules/checkin-approval/checkin-approval.module';
import { AlarmsModule } from './modules/alarms/alarms.module';
import { NotificationsModule } from './modules/notifications/notifications.module';
import { PetsModule } from './modules/pets/pets.module';
import { ChatModule } from './modules/chat/chat.module';
import { AuditModule } from './modules/audit/audit.module';
import { HealthModule } from './modules/health/health.module';

@Module({
  imports: [
    AuthModule,
    UsersModule,
    CheckinsModule,
    CheckinApprovalModule,
    AlarmsModule,
    NotificationsModule,
    PetsModule,
    ChatModule,
    AuditModule,
    HealthModule,
  ],
})
export class AppModule {}
