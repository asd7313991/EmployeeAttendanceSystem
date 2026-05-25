// 职责：统一导出后端业务模块，供 AppModule 组装。
// 输入：模块导出声明。
// 输出：可被应用根模块引用的模块集合。
// 依赖接口：AppModule imports。
export * from './auth/auth.module';
export * from './users/users.module';
export * from './checkins/checkins.module';
export * from './checkin-approval/checkin-approval.module';
export * from './alarms/alarms.module';
export * from './notifications/notifications.module';
export * from './pets/pets.module';
export * from './chat/chat.module';
export * from './audit/audit.module';
export * from './health/health.module';



