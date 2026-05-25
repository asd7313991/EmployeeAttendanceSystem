$moduleDesc = @{
  'auth' = '登录、首次改密、会话刷新、登出与设备会话管理';
  'users' = '管理员创建账号、角色管理与下属查询';
  'checkins' = '员工打卡提交、历史查询与详情查看';
  'checkin-approval' = '管理端待审批查询、审批动作与审批日志';
  'alarms' = '员工报警触发、报警状态流转与处理记录';
  'notifications' = '系统通知分发、通知列表查询与已读回执';
  'pets' = '宠物档案查询、积分流水与任务奖励';
  'chat' = '会话列表、消息发送与已读状态同步';
  'audit' = '关键行为审计记录与审计查询';
  'health' = '服务健康检查与基础探活';
}

function Replace-TopComment([string]$content, [string]$header) {
  if ($content -match '^\s*//.*\r?\n') {
    return [regex]::Replace($content, '^\s*//.*\r?\n', "$header`r`n", 1)
  }
  return "$header`r`n" + $content
}

$root = (Resolve-Path '.').Path

# backend modules
$backendFiles = Get-ChildItem -Path 'backend/src/modules' -Recurse -File -Filter '*.ts'
foreach ($file in $backendFiles) {
  $rel = $file.FullName.Replace($root + '\\', '')

  if ($rel -eq 'backend\\src\\modules\\index.ts') {
    $content = Get-Content -Path $file.FullName -Raw
    $content = Replace-TopComment $content '// 模块导出：统一导出后端业务模块，供 AppModule 组装使用。'
    Set-Content -Path $file.FullName -Value $content -Encoding utf8
    continue
  }

  $m = [regex]::Match($rel, 'backend\\src\\modules\\([^\\]+)\\')
  if (-not $m.Success) { continue }
  $moduleName = $m.Groups[1].Value
  $desc = $moduleDesc[$moduleName]
  if ([string]::IsNullOrWhiteSpace($desc)) { continue }

  $name = $file.Name
  $content = Get-Content -Path $file.FullName -Raw

  if ($name -like '*.module.ts') {
    $content = Replace-TopComment $content "// 模块职责：$desc。"
  }
  elseif ($name -like '*.controller.ts') {
    $content = Replace-TopComment $content "// 控制器职责：对外暴露$desc相关接口。"
    $content = [regex]::Replace($content, '//\s*待实现接口：.*', "// 待实现接口：按接口文档完成$desc相关路由与参数校验。")
  }
  elseif ($name -like '*.service.ts') {
    $content = Replace-TopComment $content "// 服务职责：封装$desc相关业务流程与规则。"
    $content = [regex]::Replace($content, '//\s*待实现逻辑：.*', "// 待实现逻辑：补充$desc相关业务处理与异常控制。")
  }
  elseif ($rel -match '\\dto\\index\.ts$') {
    $content = Replace-TopComment $content "// DTO 说明：定义$desc相关请求与响应数据结构。"
  }

  Set-Content -Path $file.FullName -Value $content -Encoding utf8
}

# frontend features
$featureDesc = @{
  'auth' = '登录、首次改密与会话管理页面';
  'users' = '用户管理与下属查看页面';
  'checkins' = '员工打卡提交、历史与详情页面';
  'approvals' = '管理端打卡审批列表与审批操作页面';
  'alarms' = '报警触发与报警处理页面';
  'notifications' = '通知列表与已读回执页面';
  'pets' = '宠物档案、积分流水与任务页面';
  'chat' = '会话与消息页面';
}

$featureFiles = Get-ChildItem -Path 'frontend/src/features' -Recurse -File -Filter '*.ts'
foreach ($file in $featureFiles) {
  $rel = $file.FullName.Replace($root + '\\', '')
  $content = Get-Content -Path $file.FullName -Raw

  if ($rel -eq 'frontend\\src\\features\\index.ts') {
    $content = Replace-TopComment $content '// 功能导出：统一导出前端功能模块，供页面与路由按需引用。'
    Set-Content -Path $file.FullName -Value $content -Encoding utf8
    continue
  }

  $m = [regex]::Match($rel, 'frontend\\src\\features\\([^\\]+)\\')
  if (-not $m.Success) { continue }
  $featureName = $m.Groups[1].Value
  $desc = $featureDesc[$featureName]
  if ([string]::IsNullOrWhiteSpace($desc)) { continue }

  $content = Replace-TopComment $content "// 功能职责：定义$desc相关接口映射与类型约束。"
  Set-Content -Path $file.FullName -Value $content -Encoding utf8
}
