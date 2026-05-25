const fs = require('fs');
const path = require('path');

const root = process.cwd();

const backendModuleMeta = {
  auth: {
    business: '登录、首次改密、会话刷新、登出与设备会话管理',
    deps: ['POST /auth/login', 'POST /auth/change-password-first-login', 'POST /auth/refresh', 'POST /auth/logout'],
  },
  users: {
    business: '管理员创建账号、角色管理与下属查询',
    deps: ['POST /users', 'GET /users/subordinates'],
  },
  checkins: {
    business: '员工打卡提交、历史查询与详情查看',
    deps: ['POST /checkins', 'GET /checkins/history', 'GET /checkins/:id'],
  },
  'checkin-approval': {
    business: '管理端待审批查询、审批动作与审批日志',
    deps: ['GET /checkin-approvals/pending', 'POST /checkin-approvals/:checkinId/approve', 'POST /checkin-approvals/:checkinId/reject', 'POST /checkin-approvals/:checkinId/abnormal', 'GET /checkin-approvals/logs'],
  },
  alarms: {
    business: '员工报警触发、报警状态流转与处理记录',
    deps: ['POST /alarms', 'GET /alarms', 'PUT /alarms/:id/status'],
  },
  notifications: {
    business: '系统通知分发、通知列表查询与已读回执',
    deps: ['GET /notifications', 'POST /notifications/:id/read'],
  },
  pets: {
    business: '宠物档案、积分流水、任务与奖励发放',
    deps: ['GET /pets/profile', 'GET /pets/points/ledger', 'GET /pets/tasks', 'POST /pets/tasks/:id/claim'],
  },
  chat: {
    business: '会话列表、消息发送与已读状态同步',
    deps: ['GET /chat/rooms', 'GET /chat/messages/:roomId', 'POST /chat/messages'],
  },
  audit: {
    business: '关键行为审计记录与审计查询',
    deps: ['GET /audit/logs'],
  },
  health: {
    business: '服务健康检查与基础探活',
    deps: ['GET /health'],
  },
};

const frontendFeatureMeta = {
  auth: {
    business: '登录、首次改密与会话管理页面的数据契约',
    deps: ['POST /auth/login', 'POST /auth/change-password-first-login', 'POST /auth/refresh', 'POST /auth/logout'],
  },
  users: {
    business: '用户管理与下属查看页面的数据契约',
    deps: ['POST /users', 'GET /users/subordinates'],
  },
  checkins: {
    business: '员工打卡提交、历史与详情页面的数据契约',
    deps: ['POST /checkins', 'GET /checkins/history', 'GET /checkins/:id'],
  },
  approvals: {
    business: '管理端打卡审批列表与审批操作页面的数据契约',
    deps: ['GET /checkin-approvals/pending', 'POST /checkin-approvals/:checkinId/approve', 'POST /checkin-approvals/:checkinId/reject', 'POST /checkin-approvals/:checkinId/abnormal', 'GET /checkin-approvals/logs'],
  },
  alarms: {
    business: '报警触发与报警处理页面的数据契约',
    deps: ['POST /alarms', 'GET /alarms', 'PUT /alarms/:id/status'],
  },
  notifications: {
    business: '通知列表与已读回执页面的数据契约',
    deps: ['GET /notifications', 'POST /notifications/:id/read'],
  },
  pets: {
    business: '宠物档案、积分流水与任务页面的数据契约',
    deps: ['GET /pets/profile', 'GET /pets/points/ledger', 'GET /pets/tasks', 'POST /pets/tasks/:id/claim'],
  },
  chat: {
    business: '会话与消息页面的数据契约',
    deps: ['GET /chat/rooms', 'GET /chat/messages/:roomId', 'POST /chat/messages'],
  },
};

function walkTsFiles(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walkTsFiles(full));
    else if (e.isFile() && full.endsWith('.ts')) out.push(full);
  }
  return out;
}

function stripTopComments(text) {
  const normalized = text.replace(/^\uFEFF/, '');
  const lines = normalized.split(/\r?\n/);
  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    if (line.startsWith('//')) {
      i += 1;
      continue;
    }
    if (line === '') {
      i += 1;
      continue;
    }
    break;
  }
  return lines.slice(i).join('\n');
}

function buildCommentLines({ duty, input, output, deps }) {
  const depText = deps.length ? deps.join(' | ') : '无';
  return [
    `// 职责：${duty}。`,
    `// 输入：${input}。`,
    `// 输出：${output}。`,
    `// 依赖接口：${depText}。`,
    '',
  ].join('\n');
}

function rewriteFile(filePath, commentBlock) {
  const old = fs.readFileSync(filePath, 'utf8');
  const body = stripTopComments(old).replace(/^\n+/, '');
  const next = `${commentBlock}${body}`;
  fs.writeFileSync(filePath, next, 'utf8');
}

function handleBackend() {
  const files = walkTsFiles(path.join(root, 'backend', 'src', 'modules'));
  for (const file of files) {
    const rel = path.relative(root, file).replace(/\\/g, '/');
    if (rel === 'backend/src/modules/index.ts') {
      const c = buildCommentLines({
        duty: '统一导出后端业务模块，供 AppModule 组装',
        input: '模块导出声明',
        output: '可被应用根模块引用的模块集合',
        deps: ['AppModule imports'],
      });
      rewriteFile(file, c);
      continue;
    }

    const m = rel.match(/^backend\/src\/modules\/([^/]+)\//);
    if (!m) continue;
    const moduleName = m[1];
    const meta = backendModuleMeta[moduleName];
    if (!meta) continue;
    const base = path.basename(file);

    let duty = '';
    let input = '';
    let output = '';

    if (base.endsWith('.module.ts')) {
      duty = `${meta.business}模块装配`;
      input = '控制器、服务、依赖注入配置';
      output = '可注册到 Nest 容器的业务模块';
    } else if (base.endsWith('.controller.ts')) {
      duty = `${meta.business}控制器`; 
      input = 'HTTP 请求参数、路径参数、查询参数与当前用户上下文';
      output = '统一响应结构（code/message/requestId/data）';
    } else if (base.endsWith('.service.ts')) {
      duty = `${meta.business}服务`; 
      input = '控制器传入 DTO 与领域上下文';
      output = '领域处理结果、状态变更与异常抛出';
    } else if (rel.includes('/dto/')) {
      duty = `${meta.business}DTO 定义`; 
      input = '接口字段约束与类型规则';
      output = '编译期可复用的数据结构类型';
    } else {
      continue;
    }

    const c = buildCommentLines({ duty, input, output, deps: meta.deps });
    rewriteFile(file, c);
  }
}

function handleFrontend() {
  const files = walkTsFiles(path.join(root, 'frontend', 'src', 'features'));
  for (const file of files) {
    const rel = path.relative(root, file).replace(/\\/g, '/');

    if (rel === 'frontend/src/features/index.ts') {
      const c = buildCommentLines({
        duty: '统一导出前端功能模块，供页面与路由按需引用',
        input: '各 feature 的导出语句',
        output: '集中式 feature 导出入口',
        deps: ['feature exports'],
      });
      rewriteFile(file, c);
      continue;
    }

    const m = rel.match(/^frontend\/src\/features\/([^/]+)\//);
    if (!m) continue;
    const feature = m[1];
    const meta = frontendFeatureMeta[feature];
    if (!meta) continue;

    const c = buildCommentLines({
      duty: `${meta.business}`,
      input: '页面表单数据、筛选条件与前端状态参数',
      output: '接口映射配置与类型约束定义',
      deps: meta.deps,
    });

    rewriteFile(file, c);
  }
}

handleBackend();
handleFrontend();
console.log('COMMENTS_NORMALIZED_4_LINES');
