# Just 后端工作清单（API + 数据库）

> 角色定位：后端负责人（NestJS + MySQL + Redis）  
> 协作对象：Y9（前端）  
> 依据文档：员工打卡系统_更新版技术开发文档.md

---

## 1. 工作边界

- 负责所有业务 API、数据库建模、权限控制、日志审计。
- 负责接口稳定性、错误码规范、联调支持。
- 不负责前端页面实现。

---

## 2. 模块任务清单

## 2.1 Auth 与会话

1. 登录接口（账号密码）。
2. 首次登录强制改密接口。
3. Refresh Token 设备绑定与长会话策略。
4. 登出、强制下线、会话失效管理。

数据表：users、refresh_tokens、user_devices

验收标准：
- 首次登录 must_change_password=true 时禁止直接访问业务接口。
- 同设备可长期续签，换设备需重新登录。

## 2.2 Users 账号管理

1. 管理端创建员工账号接口。
2. 角色与状态管理接口。
3. 下属关系查询接口。

数据表：users

验收标准：
- 员工端无注册入口，接口层拒绝自助注册。
- 仅 admin/manager 可创建员工账号。

## 2.3 Checkins 打卡提交

1. 员工打卡提交接口（GPS、距离、IP、设备号、设备类型）。
2. 打卡历史查询接口。
3. 打卡详情接口。
4. 限频与基础风控（重复提交控制）。

数据表：checkins、checkin_sites

验收标准：
- 提交后默认 pending。
- 记录必须含 requester_ip、device_no、device_type。

## 2.4 CheckinApproval 审批流

1. 待审批列表接口。
2. 审批通过/驳回/异常接口。
3. 审批日志查询接口。
4. 并发审批幂等控制。

数据表：checkin_approval_logs、checkins

验收标准：
- 任意管理员可审核。
- 审批后记录 approved_by、approved_at、approve_note。
- 同一条记录不可重复审批。

## 2.5 Pets 与积分

1. 审批通过后发积分与经验。
2. 宠物档案查询与更新。
3. 积分流水写入与查询。
4. 任务进度与奖励发放。

数据表：pet_profiles、pet_point_ledger、pet_tasks、pet_task_records、pet_assets

验收标准：
- 审批通过触发奖励一次且仅一次（幂等）。
- 积分余额不允许出现负值。

## 2.6 Alarms 与 Notifications

1. 报警触发与状态流转接口。
2. 多通道通知发送（push/sms/email）。
3. 通知送达状态与失败原因记录。

数据表：alarms、alarm_notifications、manager_settings

验收标准：
- 报警可追踪全链路状态。
- 通知失败保留错误信息便于排查。

## 2.7 Chat 与 Audit

1. 聊天会话、消息发送、已读回执接口。
2. 审计日志统一写入（登录、建号、审批、权限变更、报警处理）。

数据表：chat_messages、audit_logs

验收标准：
- 关键动作均写入 audit_logs。
- 聊天接口支持分页查询。

---

## 3. 数据库与 SQL 交付

1. 输出 01_init_schema.sql（全量建表）。
2. 输出 02_seed_admin.sql（初始化管理员）。
3. 输出 03_indexes.sql（补充索引）。
4. 输出 04_constraints.sql（补充约束/校验）。
5. 输出 migration 变更脚本模板。

---

## 4. 接口规范交付

1. 统一响应结构：code、message、data、requestId。
2. 统一错误码字典（认证、权限、参数、业务冲突）。
3. 统一分页参数（page、pageSize）与返回（total、items）。
4. 输出接口示例（请求/响应/错误示例）。

---

## 5. 联调支持计划

1. 每个模块先提供 Mock/Swagger。
2. 每日同步联调问题，24 小时内处理阻塞项。
3. 关键接口变更需提前通知 Y9，并更新接口文档。

---

## 6. 后端交付物

1. NestJS 模块代码（Auth/Users/Checkins/CheckinApproval/Alarms/Notifications/Chat/Pets/Audit）。
2. SQL 脚本与迁移脚本。
3. 接口文档（OpenAPI 或 Markdown）。
4. 错误码文档与联调说明。
5. 自测报告（单元测试 + 集成测试）。

---

## 7. 风险与注意事项

1. 审批与发奖必须同事务或幂等补偿。
2. 会话持久化需考虑 Token 泄露与强制失效机制。
3. 所有写接口需鉴权与角色校验。
4. SQL 与代码版本需同步发布，避免字段不一致。