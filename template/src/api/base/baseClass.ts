export class CaptchaControllerPair0imageCaptcha {
  /** 验证码令牌 */
  first?: string = undefined

  /** 图片base64码 */
  second?: string = undefined
}

export class CaptchaControllerPair2checkBehaviorCaptcha {
  /** 验证码二次验证令牌 */
  first?: string = undefined

  /** 是否需要刷新验证码 */
  second?: boolean = undefined
}

export class CaptchaControllerTrio0behaviorCaptcha {
  /** 验证码令牌 */
  first?: string = undefined

  /** 图片base64 */
  second?: string = undefined

  /** 拼图图块base64/提示文字 */
  third?: string = undefined
}

export class DataGrid<T0> {
  /** 记录页列表 */
  rows?: Array<T0> = undefined

  /** 总记录数 */
  total?: number = undefined
}

export class DepartmentAddDto {
  /** 编码 */
  code: string = ''

  /** 名称 */
  name: string = ''

  /** 父id */
  parentId?: number = undefined

  /** 排序号 */
  sort: number = 0
}

export class DepartmentManageTreeVoResponse {
  /** 子部门 */
  children?: Array<defs.base.DepartmentManageTreeVoResponse> = undefined

  /** 编码 */
  code?: string = undefined

  /** id */
  id?: number = undefined

  /** 启停状态 */
  isEnable?: boolean = undefined

  /** 名称 */
  name?: string = undefined

  /** 父id */
  parentId?: number = undefined

  /** 排序号 */
  sort?: number = undefined
}

export class DepartmentTreeVoResponse {
  /** 子部门 */
  children?: Array<defs.base.DepartmentTreeVoResponse> = undefined

  /** 编码 */
  code?: string = undefined

  /** id */
  id?: number = undefined

  /** 名称 */
  name?: string = undefined

  /** 父id */
  parentId?: number = undefined
}

export class DepartmentUpdateDto {
  /** 编码 */
  code: string = ''

  /** id */
  id: number = 0

  /** 名称 */
  name: string = ''

  /** 父id */
  parentId?: number = undefined

  /** 排序号 */
  sort: number = 0
}

export class Dict {
  /** 字典码 */
  code: string = ''

  /** 描述 */
  description: string = ''

  /** id */
  id: number = 0

  /** 是否系统内置 */
  isBuildIn?: boolean = undefined
}

export class DictItem {
  /** 描述 */
  description?: string = undefined

  /** 字典id */
  dictId: number = 0

  /** id */
  id: number = 0

  /** 是否可用 */
  isEnable?: boolean = undefined

  /** 名称 */
  label: string = ''

  /** 父id */
  parentId?: number = undefined

  /** 排序号 */
  sort: number = 0

  /** 编码 */
  value: string = ''
}

export class DictItemTreeVo {
  /** 子项 */
  children?: Array<defs.base.DictItemTreeVo> = undefined

  /** 标签文本 */
  label?: string = undefined

  /** 编码值 */
  value?: string = undefined
}

export class DictItemVo {
  /** 标签文本 */
  label?: string = undefined

  /** 编码值 */
  value?: string = undefined
}

export class Job {
  /** 任务bean名称 */
  bean: string = ''

  /** 创建时间 */
  createdAt?: string = undefined

  /** cron表达式 */
  cron: string = ''

  /** 任务描述 */
  description: string = ''

  /** 过期策略 */
  expireStrategy: defs.base.JobExpireStrategy =
    new defs.base.JobExpireStrategy()

  /** id */
  id: number = 0

  /** 是否启动 */
  isEnable?: boolean = undefined

  /** 任务方法名称 */
  method: string = ''

  /** 下次执行时间 */
  next?: string = undefined

  /** 上次执行时间 */
  previous?: string = undefined

  /** 任务重试次数 */
  retry: number = 0

  /** 任务执行超时时间 */
  timeout?: number = undefined

  /** 任务类型 */
  type?: defs.base.JobType = undefined

  /** 上次更新时间 */
  updatedAt?: string = undefined
}

export class JobExpireStrategy {
  /** 名称 */
  label?: string = undefined

  /** 编码 */
  value?: string = undefined
}

export class JobLogVo {
  /** 耗时ms */
  elapse?: number = undefined

  /** 结束时间 */
  finishedAt?: string = undefined

  /** id */
  id?: number = undefined

  /** 任务id */
  jobId?: number = undefined

  /** 执行错误信息 */
  message?: string = undefined

  /** 已重试次数 */
  retried?: number = undefined

  /** 可重试次数 */
  retry?: number = undefined

  /** 计划时间 */
  scheduledAt?: string = undefined

  /** 开始时间 */
  startedAt?: string = undefined

  /** 执行状态 */
  state?: defs.base.JobState = undefined

  /** 超时时间 */
  timeout?: number = undefined

  /** 触发用户姓名 */
  triggerName?: string = undefined

  /** 触发方式 */
  triggerType?: defs.base.TriggerType = undefined

  /** 触发时间 */
  triggeredAt?: string = undefined

  /** 触发用户 */
  triggeredBy?: number = undefined
}

export class JobParam {
  /** 任务bean名称 */
  bean?: string = undefined

  /** cron表达式 */
  cron?: string = undefined

  /** 任务描述 */
  description?: string = undefined

  /** 过期策略 */
  expireStrategy?: 'discard' | 'execute_once' = undefined

  /** id */
  id?: number = undefined

  /** 是否启动 */
  isEnable?: boolean = undefined

  /** 任务方法名称 */
  method?: string = undefined

  /** 任务重试次数 */
  retry?: number = undefined

  /** 任务执行超时时间 */
  timeout?: number = undefined
}

export class JobState {
  /** 名称 */
  label?: string = undefined

  /** 编码 */
  value?: string = undefined
}

export class JobType {
  /** 名称 */
  label?: string = undefined

  /** 编码 */
  value?: string = undefined
}

export class KeyControllerPair0key {
  /** 密钥令牌 */
  first?: string = undefined

  /** 公钥 */
  second?: string = undefined
}

export class LinkedDepartmentVoResponse {
  /** 编码 */
  code?: string = undefined

  /** id */
  id?: number = undefined

  /** 名称 */
  name?: string = undefined

  /** 父部门 */
  parent?: defs.base.LinkedDepartmentVoResponse = undefined

  /** 父id */
  parentId?: number = undefined
}

export class LoggedUserVo {
  /** 帐号 */
  code?: string = undefined

  /** 头像base64 */
  headImage?: string = undefined

  /** 用户id */
  id?: number = undefined

  /** 名字 */
  name?: string = undefined
}

export class LoginDto {
  /** 验证码 */
  captcha?: string = undefined

  /** 验证码令牌 */
  captchaToken?: string = undefined

  /** 用户名 */
  code: string = ''

  /** 密码 */
  password: string = ''

  /** 密码令牌 */
  passwordToken: string = ''
}

export class LoginLog {
  /** id */
  id?: number = undefined

  /** 请求ip地址 */
  ip?: string = undefined

  /** 是否登录成功 */
  isOk?: boolean = undefined

  /** 登录方式 */
  loginType?: defs.base.LoginType = undefined

  /** 操作日志id */
  operationLogId?: number = undefined

  /** ip所属地区 */
  region?: string = undefined

  /** 请求时间 */
  requestedAt?: string = undefined

  /** 终端类型 */
  terminal?: defs.base.UserTerminal = undefined

  /** 浏览器用户代理 */
  userAgent?: string = undefined

  /** 用户id */
  userId?: number = undefined
}

export class LoginLogVo {
  /** id */
  id?: number = undefined

  /** 请求ip地址 */
  ip?: string = undefined

  /** 是否登录成功 */
  isOk?: boolean = undefined

  /** 登录方式 */
  loginType?: defs.base.LoginType = undefined

  /** 操作日志id */
  operationLogId?: number = undefined

  /** ip所属地区 */
  region?: string = undefined

  /** 请求时间 */
  requestedAt?: string = undefined

  /** 终端类型 */
  terminal?: defs.base.UserTerminal = undefined

  /** 浏览器用户代理 */
  userAgent?: string = undefined

  /** 用户帐号 */
  userCode?: string = undefined

  /** 用户id */
  userId?: number = undefined

  /** 用户名字 */
  userName?: string = undefined
}

export class LoginType {
  /** 名称 */
  label?: string = undefined

  /** 编码 */
  value?: string = undefined
}

export class MockLoginDto {
  /** 用户名 */
  code: string = ''

  /** 密码 */
  password: string = ''
}

export class MockSystemControllerRestResponse2login {
  /** 业务数据 */
  data?: defs.base.MockSystemControllerTrio2login = undefined
}

export class MockSystemControllerTrio2login {
  /** 会话令牌 */
  first?: string = undefined

  /** 登录用户信息 */
  second?: defs.base.LoggedUserVo = undefined

  /** 是否需要修改密码 */
  third?: boolean = undefined
}

export class OperationEntry {
  /** 名称 */
  label?: string = undefined

  /** 编码 */
  value?: string = undefined
}

export class OperationLogVo {
  /** 请求方法描述 */
  description?: string = undefined

  /** 请求耗时ms */
  elapse?: number = undefined

  /** id */
  id?: number = undefined

  /** 请求ip地址 */
  ip?: string = undefined

  /** ok */
  ok?: boolean = undefined

  /** 请求方法、路径 */
  requestLine?: string = undefined

  /** 请求时间 */
  requestedAt?: string = undefined

  /** 响应码 */
  responseCode?: number = undefined

  /** 开发者消息 */
  responseDeveloperMessage?: string = undefined

  /** 响应消息 */
  responseMessage?: string = undefined

  /** 会话令牌 */
  token?: string = undefined

  /** 日志跟踪id */
  traceId?: string = undefined

  /** 日志类型 */
  type?: defs.base.Type = undefined

  /** 用户帐号 */
  userCode?: string = undefined

  /** 用户id */
  userId?: number = undefined

  /** 用户名字 */
  username?: string = undefined
}

export class Pair<T0, T1> {
  /** 第一个实体 */
  first?: T0 = undefined

  /** 第二个实体 */
  second?: T1 = undefined
}

export class Property {
  /** 编码 */
  code: string = ''

  /** 描述 */
  description?: string = undefined

  /** id */
  id: number = 0

  /** 是否系统内置 */
  isBuildIn?: boolean = undefined

  /** 值 */
  value: string = ''
}

export class ResourceParam {
  /** 目录/菜单图标 */
  icon?: string = undefined

  /** id */
  id?: number = undefined

  /** 是否可用 */
  isEnable?: boolean = undefined

  /** 目录/菜单/权限名称 */
  label?: string = undefined

  /** 父节点id */
  parentId?: number = undefined

  /** 菜单/目录/按钮权限码 */
  permit?: string = undefined

  /** 排序号 */
  sort?: number = undefined

  /** 终端类型 */
  terminal?: string = undefined

  /** 类型 */
  type?: 'button' | 'directory' | 'menu' = undefined

  /** 菜单/目录路由 */
  value?: string = undefined
}

export class ResourceTreeVo {
  /** 子节点数据 */
  children?: Array<defs.base.ResourceTreeVo> = undefined

  /** 目录/菜单图标 */
  icon?: string = undefined

  /** 是否系统内置 */
  isBuildIn?: boolean = undefined

  /** 是否可用 */
  isEnable?: boolean = undefined

  /** 目录/菜单/权限名称 */
  label: string = ''

  /** 菜单/目录/按钮权限码 */
  permit?: string = undefined

  /** 排序号 */
  sort: number = 0

  /** 类型 */
  type: defs.base.ResourceType = new defs.base.ResourceType()

  /** 菜单/目录路由 */
  value?: string = undefined
}

export class ResourceType {
  /** 名称 */
  label?: string = undefined

  /** 编码 */
  value?: string = undefined
}

export class RestResponse<T0> {
  /** 响应码 */
  code?: number = undefined

  /** 业务数据 */
  data?: T0 = undefined

  /** 开发调试消息 */
  developerMessage?: string = undefined

  /** 业务消息 */
  message?: string = undefined
}

export class Role {
  /** 编码 */
  code: string = ''

  /** id */
  id: number = 0

  /** 是否可用 */
  isEnable?: boolean = undefined

  /** 名称 */
  name: string = ''
}

export class RoleManageVo {
  /** 编码 */
  code: string = ''

  /** 创建时间 */
  createdAt?: string = undefined

  /** 创建人 */
  createdBy?: number = undefined

  /** id */
  id: number = 0

  /** 是否系统内置 */
  isBuildIn?: boolean = undefined

  /** 是否可用 */
  isEnable?: boolean = undefined

  /** 成员数量 */
  members?: number = undefined

  /** 名称 */
  name: string = ''
}

export class RoleVo {
  /** 编码 */
  code?: string = undefined

  /** id */
  id?: number = undefined

  /** 名称 */
  name?: string = undefined
}

export class SystemControllerRestResponse2login {
  /** 业务数据 */
  data?: defs.base.SystemControllerTrio2login = undefined
}

export class SystemControllerTrio2login {
  /** 会话令牌 */
  first?: string = undefined

  /** 登录用户信息 */
  second?: defs.base.LoggedUserVo = undefined

  /** 是否需要修改密码 */
  third?: boolean = undefined
}

export class SystemResourceTreeVo {
  /** 子节点数据 */
  children?: Array<defs.base.SystemResourceTreeVo> = undefined

  /** 目录/菜单图标 */
  icon?: string = undefined

  /** 是否系统内置 */
  isBuildIn?: boolean = undefined

  /** 目录/菜单/权限名称 */
  label: string = ''

  /** 菜单/目录/按钮权限码 */
  permit?: string = undefined

  /** 类型 */
  type: defs.base.ResourceType = new defs.base.ResourceType()

  /** 菜单/目录路由 */
  value?: string = undefined
}

export class TriggerType {
  /** 名称 */
  label?: string = undefined

  /** 编码 */
  value?: string = undefined
}

export class Type {
  /** 名称 */
  label?: string = undefined

  /** 编码 */
  value?: string = undefined
}

export class UserAddDtoParam {
  /** 账户失效日期 */
  accountExpireAt?: string = undefined

  /** 加密令牌 */
  cipherToken: string = ''

  /** 帐号 */
  code?: string = undefined

  /** 邮箱密文 */
  email?: string = undefined

  /** 身份证号码密文 */
  identityCardNumber?: string = undefined

  /** 电话号码密文 */
  mobileNumber?: string = undefined

  /** 名字 */
  name?: string = undefined

  /** 密码密文 */
  password?: string = undefined

  /** 性别 */
  sex?: 'female' | 'male' | 'unknown' = undefined

  /** 用户类型 */
  type?: 'permanent' | 'temporary' = undefined
}

export class UserAddV2DtoParam {
  /** 账户失效日期 */
  accountExpireAt?: string = undefined

  /** 加密令牌 */
  cipherToken: string = ''

  /** 帐号 */
  code?: string = undefined

  /** 部门id */
  departmentIds?: Array<number> = undefined

  /** 邮箱密文 */
  email?: string = undefined

  /** 身份证号码密文 */
  identityCardNumber?: string = undefined

  /** 电话号码密文 */
  mobileNumber?: string = undefined

  /** 名字 */
  name?: string = undefined

  /** 密码密文 */
  password?: string = undefined

  /** 角色id */
  roleIds?: Array<number> = undefined

  /** 性别 */
  sex?: 'female' | 'male' | 'unknown' = undefined

  /** 用户类型 */
  type?: 'permanent' | 'temporary' = undefined
}

export class UserApiVoResponse {
  /** 帐号 */
  code?: string = undefined

  /** 部门 */
  departments?: Array<defs.base.LinkedDepartmentVoResponse> = undefined

  /** 邮箱 */
  email?: string = undefined

  /** 头像 */
  headImage?: string = undefined

  /** 用户id */
  id?: number = undefined

  /** 身份证号码 */
  identityCardNumber?: string = undefined

  /** 手机号 */
  mobileNumber?: string = undefined

  /** 姓名 */
  name?: string = undefined
}

export class UserChangePasswordDto {
  /** 加密令牌 */
  cipherToken: string = ''

  /** 新密码密文 */
  newPassword: string = ''

  /** 原密码密文 */
  originPassword: string = ''
}

export class UserForceChangePasswordDto {
  /** 加密令牌 */
  cipherToken: string = ''

  /** 新密码密文 */
  newPassword: string = ''
}

export class UserManageControllerPair0tempUserRange {
  /** 开始日期 */
  first?: string = undefined

  /** 结束日期 */
  second?: string = undefined
}

export class UserManageVoResponse {
  /** 账户失效日期 */
  accountExpireAt?: string = undefined

  /** 帐号 */
  code?: string = undefined

  /** 邮箱 */
  email?: string = undefined

  /** 头像 */
  headImage?: string = undefined

  /** 用户id */
  id?: number = undefined

  /** 身份证号码 */
  identityCardNumber?: string = undefined

  /** 是否内置帐号 */
  isBuildIn?: boolean = undefined

  /** 用户禁启用状态 */
  isEnable?: boolean = undefined

  /** 手机号 */
  mobileNumber?: string = undefined

  /** 姓名 */
  name?: string = undefined

  /** 扩展属性 */
  props?: object = undefined

  /** 性别 */
  sex?: defs.base.UserSex = undefined

  /** 用户状态 */
  state?: defs.base.UserState = undefined

  /** 用户类型 */
  type?: defs.base.UserType = undefined
}

export class UserPersonalUpdateDtoParam {
  /** 加密令牌 */
  cipherToken: string = ''

  /** 邮箱密文 */
  email?: string = undefined

  /** 头像base64 */
  headImage?: string = undefined

  /** 身份证号码密文 */
  identityCardNumber?: string = undefined

  /** 电话号码密文 */
  mobileNumber?: string = undefined

  /** 姓名 */
  name?: string = undefined

  /** 性别 */
  sex?: 'female' | 'male' | 'unknown' = undefined
}

export class UserPersonalVoResponse {
  /** 帐号 */
  code?: string = undefined

  /** 邮箱 */
  email?: string = undefined

  /** 头像base64 */
  headImage?: string = undefined

  /** 身份证号码 */
  identityCardNumber?: string = undefined

  /** 手机号 */
  mobileNumber?: string = undefined

  /** 姓名 */
  name?: string = undefined

  /** 性别 */
  sex?: defs.base.UserSex = undefined
}

export class UserResetPasswordDto {
  /** 加密令牌 */
  cipherToken: string = ''

  /** 用户id */
  id: number = 0

  /** 新密码密文 */
  newPassword: string = ''
}

export class UserSex {
  /** 名称 */
  label?: string = undefined

  /** 编码 */
  value?: string = undefined
}

export class UserState {
  /** 名称 */
  label?: string = undefined

  /** 编码 */
  value?: string = undefined
}

export class UserTerminal {
  /** 终端名称 */
  label?: string = undefined

  /** 终端编码 */
  value?: string = undefined
}

export class UserType {
  /** 名称 */
  label?: string = undefined

  /** 编码 */
  value?: string = undefined
}

export class UserUpdateDtoParam {
  /** 账户失效日期 */
  accountExpireAt?: string = undefined

  /** 加密令牌 */
  cipherToken: string = ''

  /** 邮箱密文 */
  email?: string = undefined

  /** 身份证号码密文 */
  identityCardNumber?: string = undefined

  /** 电话号码密文 */
  mobileNumber?: string = undefined

  /** 名字 */
  name?: string = undefined

  /** 性别 */
  sex?: 'female' | 'male' | 'unknown' = undefined

  /** 用户类型 */
  type?: 'permanent' | 'temporary' = undefined
}

export class UserUpdateV2DtoParam {
  /** 账户失效日期 */
  accountExpireAt?: string = undefined

  /** 加密令牌 */
  cipherToken: string = ''

  /** 部门id */
  departmentIds?: Array<number> = undefined

  /** 邮箱密文 */
  email?: string = undefined

  /** 身份证号码密文 */
  identityCardNumber?: string = undefined

  /** 电话号码密文 */
  mobileNumber?: string = undefined

  /** 名字 */
  name?: string = undefined

  /** 角色id */
  roleIds?: Array<number> = undefined

  /** 性别 */
  sex?: 'female' | 'male' | 'unknown' = undefined

  /** 用户类型 */
  type?: 'permanent' | 'temporary' = undefined
}

export class UserValidatePasswordDto {
  /** 加密令牌 */
  cipherToken: string = ''

  /** 密码密文 */
  password: string = ''
}

export class UserVoResponse {
  /** 帐号 */
  code?: string = undefined

  /** 邮箱 */
  email?: string = undefined

  /** 头像 */
  headImage?: string = undefined

  /** 用户id */
  id?: number = undefined

  /** 身份证号码 */
  identityCardNumber?: string = undefined

  /** 手机号 */
  mobileNumber?: string = undefined

  /** 姓名 */
  name?: string = undefined
}
