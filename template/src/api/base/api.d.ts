type ObjectMap<Key extends string | number | symbol, Value> = {
  [key in Key]: Value
}

declare namespace defs {
  export namespace base {
    export class CaptchaControllerPair0imageCaptcha {
      /** 验证码令牌 */
      first?: string

      /** 图片base64码 */
      second?: string
    }

    export class CaptchaControllerPair2checkBehaviorCaptcha {
      /** 验证码二次验证令牌 */
      first?: string

      /** 是否需要刷新验证码 */
      second?: boolean
    }

    export class CaptchaControllerTrio0behaviorCaptcha {
      /** 验证码令牌 */
      first?: string

      /** 图片base64 */
      second?: string

      /** 拼图图块base64/提示文字 */
      third?: string
    }

    export class DataGrid<T0> {
      /** 记录页列表 */
      rows: Array<T0>

      /** 总记录数 */
      total?: number
    }

    export class DepartmentAddDto {
      /** 编码 */
      code: string

      /** 名称 */
      name: string

      /** 父id */
      parentId?: number

      /** 排序号 */
      sort: number
    }

    export class DepartmentManageTreeVoResponse {
      /** 子部门 */
      children?: Array<defs.base.DepartmentManageTreeVoResponse>

      /** 编码 */
      code?: string

      /** id */
      id?: number

      /** 启停状态 */
      isEnable?: boolean

      /** 名称 */
      name?: string

      /** 父id */
      parentId?: number

      /** 排序号 */
      sort?: number
    }

    export class DepartmentTreeVoResponse {
      /** 子部门 */
      children?: Array<defs.base.DepartmentTreeVoResponse>

      /** 编码 */
      code?: string

      /** id */
      id?: number

      /** 名称 */
      name?: string

      /** 父id */
      parentId?: number
    }

    export class DepartmentUpdateDto {
      /** 编码 */
      code: string

      /** id */
      id: number

      /** 名称 */
      name: string

      /** 父id */
      parentId?: number

      /** 排序号 */
      sort: number
    }

    export class Dict {
      /** 字典码 */
      code: string

      /** 描述 */
      description: string

      /** id */
      id: number

      /** 是否系统内置 */
      isBuildIn?: boolean
    }

    export class DictItem {
      /** 描述 */
      description?: string

      /** 字典id */
      dictId: number

      /** id */
      id: number

      /** 是否可用 */
      isEnable?: boolean

      /** 名称 */
      label: string

      /** 父id */
      parentId?: number

      /** 排序号 */
      sort: number

      /** 编码 */
      value: string
    }

    export class DictItemTreeVo {
      /** 子项 */
      children?: Array<defs.base.DictItemTreeVo>

      /** 标签文本 */
      label?: string

      /** 编码值 */
      value?: string
    }

    export class DictItemVo {
      /** 标签文本 */
      label?: string

      /** 编码值 */
      value?: string
    }

    export class Job {
      /** 任务bean名称 */
      bean: string

      /** 创建时间 */
      createdAt?: string

      /** cron表达式 */
      cron: string

      /** 任务描述 */
      description: string

      /** 过期策略 */
      expireStrategy: defs.base.JobExpireStrategy

      /** id */
      id: number

      /** 是否启动 */
      isEnable?: boolean

      /** 任务方法名称 */
      method: string

      /** 下次执行时间 */
      next?: string

      /** 上次执行时间 */
      previous?: string

      /** 任务重试次数 */
      retry: number

      /** 任务执行超时时间 */
      timeout?: number

      /** 任务类型 */
      type?: defs.base.JobType

      /** 上次更新时间 */
      updatedAt?: string
    }

    export class JobExpireStrategy {
      /** 名称 */
      label?: string

      /** 编码 */
      value?: string
    }

    export class JobLogVo {
      /** 耗时ms */
      elapse?: number

      /** 结束时间 */
      finishedAt?: string

      /** id */
      id?: number

      /** 任务id */
      jobId?: number

      /** 执行错误信息 */
      message?: string

      /** 已重试次数 */
      retried?: number

      /** 可重试次数 */
      retry?: number

      /** 计划时间 */
      scheduledAt?: string

      /** 开始时间 */
      startedAt?: string

      /** 执行状态 */
      state?: defs.base.JobState

      /** 超时时间 */
      timeout?: number

      /** 触发用户姓名 */
      triggerName?: string

      /** 触发方式 */
      triggerType?: defs.base.TriggerType

      /** 触发时间 */
      triggeredAt?: string

      /** 触发用户 */
      triggeredBy?: number
    }

    export class JobParam {
      /** 任务bean名称 */
      bean?: string

      /** cron表达式 */
      cron?: string

      /** 任务描述 */
      description?: string

      /** 过期策略 */
      expireStrategy?: 'discard' | 'execute_once'

      /** id */
      id?: number

      /** 是否启动 */
      isEnable?: boolean

      /** 任务方法名称 */
      method?: string

      /** 任务重试次数 */
      retry?: number

      /** 任务执行超时时间 */
      timeout?: number
    }

    export class JobState {
      /** 名称 */
      label?: string

      /** 编码 */
      value?: string
    }

    export class JobType {
      /** 名称 */
      label?: string

      /** 编码 */
      value?: string
    }

    export class KeyControllerPair0key {
      /** 密钥令牌 */
      first?: string

      /** 公钥 */
      second?: string
    }

    export class LinkedDepartmentVoResponse {
      /** 编码 */
      code?: string

      /** id */
      id?: number

      /** 名称 */
      name?: string

      /** 父部门 */
      parent?: defs.base.LinkedDepartmentVoResponse

      /** 父id */
      parentId?: number
    }

    export class LoggedUserVo {
      /** 帐号 */
      code?: string

      /** 头像base64 */
      headImage?: string

      /** 用户id */
      id?: number

      /** 名字 */
      name?: string
    }

    export class LoginDto {
      /** 验证码 */
      captcha?: string

      /** 验证码令牌 */
      captchaToken?: string

      /** 用户名 */
      code: string

      /** 密码 */
      password: string

      /** 密码令牌 */
      passwordToken: string
    }

    export class LoginLog {
      /** id */
      id?: number

      /** 请求ip地址 */
      ip?: string

      /** 是否登录成功 */
      isOk?: boolean

      /** 登录方式 */
      loginType?: defs.base.LoginType

      /** 操作日志id */
      operationLogId?: number

      /** ip所属地区 */
      region?: string

      /** 请求时间 */
      requestedAt?: string

      /** 终端类型 */
      terminal?: defs.base.UserTerminal

      /** 浏览器用户代理 */
      userAgent?: string

      /** 用户id */
      userId?: number
    }

    export class LoginLogVo {
      /** id */
      id?: number

      /** 请求ip地址 */
      ip?: string

      /** 是否登录成功 */
      isOk?: boolean

      /** 登录方式 */
      loginType?: defs.base.LoginType

      /** 操作日志id */
      operationLogId?: number

      /** ip所属地区 */
      region?: string

      /** 请求时间 */
      requestedAt?: string

      /** 终端类型 */
      terminal?: defs.base.UserTerminal

      /** 浏览器用户代理 */
      userAgent?: string

      /** 用户帐号 */
      userCode?: string

      /** 用户id */
      userId?: number

      /** 用户名字 */
      userName?: string
    }

    export class LoginType {
      /** 名称 */
      label?: string

      /** 编码 */
      value?: string
    }

    export class MockLoginDto {
      /** 用户名 */
      code: string

      /** 密码 */
      password: string
    }

    export class MockSystemControllerRestResponse2login {
      /** 业务数据 */
      data?: defs.base.MockSystemControllerTrio2login
    }

    export class MockSystemControllerTrio2login {
      /** 会话令牌 */
      first?: string

      /** 登录用户信息 */
      second?: defs.base.LoggedUserVo

      /** 是否需要修改密码 */
      third?: boolean
    }

    export class OperationEntry {
      /** 名称 */
      label?: string

      /** 编码 */
      value?: string
    }

    export class OperationLogVo {
      /** 请求方法描述 */
      description?: string

      /** 请求耗时ms */
      elapse?: number

      /** id */
      id?: number

      /** 请求ip地址 */
      ip?: string

      /** ok */
      ok?: boolean

      /** 请求方法、路径 */
      requestLine?: string

      /** 请求时间 */
      requestedAt?: string

      /** 响应码 */
      responseCode?: number

      /** 开发者消息 */
      responseDeveloperMessage?: string

      /** 响应消息 */
      responseMessage?: string

      /** 会话令牌 */
      token?: string

      /** 日志跟踪id */
      traceId?: string

      /** 日志类型 */
      type?: defs.base.Type

      /** 用户帐号 */
      userCode?: string

      /** 用户id */
      userId?: number

      /** 用户名字 */
      username?: string
    }

    export class Pair<T0, T1> {
      /** 第一个实体 */
      first: T0

      /** 第二个实体 */
      second: T1
    }

    export class Property {
      /** 编码 */
      code: string

      /** 描述 */
      description?: string

      /** id */
      id: number

      /** 是否系统内置 */
      isBuildIn?: boolean

      /** 值 */
      value: string
    }

    export class ResourceParam {
      /** 目录/菜单图标 */
      icon?: string

      /** id */
      id?: number

      /** 是否可用 */
      isEnable?: boolean

      /** 目录/菜单/权限名称 */
      label?: string

      /** 父节点id */
      parentId?: number

      /** 菜单/目录/按钮权限码 */
      permit?: string

      /** 排序号 */
      sort?: number

      /** 终端类型 */
      terminal?: string

      /** 类型 */
      type?: 'button' | 'directory' | 'menu'

      /** 菜单/目录路由 */
      value?: string
    }

    export class ResourceTreeVo {
      /** 子节点数据 */
      children?: Array<defs.base.ResourceTreeVo>

      /** 目录/菜单图标 */
      icon?: string

      /** 是否系统内置 */
      isBuildIn?: boolean

      /** 是否可用 */
      isEnable?: boolean

      /** 目录/菜单/权限名称 */
      label: string

      /** 菜单/目录/按钮权限码 */
      permit?: string

      /** 排序号 */
      sort: number

      /** 类型 */
      type: defs.base.ResourceType

      /** 菜单/目录路由 */
      value?: string
    }

    export class ResourceType {
      /** 名称 */
      label?: string

      /** 编码 */
      value?: string
    }

    export class RestResponse<T0> {
      /** 响应码 */
      code?: number

      /** 业务数据 */
      data: T0

      /** 开发调试消息 */
      developerMessage?: string

      /** 业务消息 */
      message?: string
    }

    export class Role {
      /** 编码 */
      code: string

      /** id */
      id: number

      /** 是否可用 */
      isEnable?: boolean

      /** 名称 */
      name: string
    }

    export class RoleManageVo {
      /** 编码 */
      code: string

      /** 创建时间 */
      createdAt?: string

      /** 创建人 */
      createdBy?: number

      /** id */
      id: number

      /** 是否系统内置 */
      isBuildIn?: boolean

      /** 是否可用 */
      isEnable?: boolean

      /** 成员数量 */
      members?: number

      /** 名称 */
      name: string
    }

    export class RoleVo {
      /** 编码 */
      code?: string

      /** id */
      id?: number

      /** 名称 */
      name?: string
    }

    export class SystemControllerRestResponse2login {
      /** 业务数据 */
      data?: defs.base.SystemControllerTrio2login
    }

    export class SystemControllerTrio2login {
      /** 会话令牌 */
      first?: string

      /** 登录用户信息 */
      second?: defs.base.LoggedUserVo

      /** 是否需要修改密码 */
      third?: boolean
    }

    export class SystemResourceTreeVo {
      /** 子节点数据 */
      children?: Array<defs.base.SystemResourceTreeVo>

      /** 目录/菜单图标 */
      icon?: string

      /** 是否系统内置 */
      isBuildIn?: boolean

      /** 目录/菜单/权限名称 */
      label: string

      /** 菜单/目录/按钮权限码 */
      permit?: string

      /** 类型 */
      type: defs.base.ResourceType

      /** 菜单/目录路由 */
      value?: string
    }

    export class TriggerType {
      /** 名称 */
      label?: string

      /** 编码 */
      value?: string
    }

    export class Type {
      /** 名称 */
      label?: string

      /** 编码 */
      value?: string
    }

    export class UserAddDtoParam {
      /** 账户失效日期 */
      accountExpireAt?: string

      /** 加密令牌 */
      cipherToken: string

      /** 帐号 */
      code?: string

      /** 邮箱密文 */
      email?: string

      /** 身份证号码密文 */
      identityCardNumber?: string

      /** 电话号码密文 */
      mobileNumber?: string

      /** 名字 */
      name?: string

      /** 密码密文 */
      password?: string

      /** 性别 */
      sex?: 'female' | 'male' | 'unknown'

      /** 用户类型 */
      type?: 'permanent' | 'temporary'
    }

    export class UserAddV2DtoParam {
      /** 账户失效日期 */
      accountExpireAt?: string

      /** 加密令牌 */
      cipherToken: string

      /** 帐号 */
      code?: string

      /** 部门id */
      departmentIds?: Array<number>

      /** 邮箱密文 */
      email?: string

      /** 身份证号码密文 */
      identityCardNumber?: string

      /** 电话号码密文 */
      mobileNumber?: string

      /** 名字 */
      name?: string

      /** 密码密文 */
      password?: string

      /** 角色id */
      roleIds?: Array<number>

      /** 性别 */
      sex?: 'female' | 'male' | 'unknown'

      /** 用户类型 */
      type?: 'permanent' | 'temporary'
    }

    export class UserApiVoResponse {
      /** 帐号 */
      code?: string

      /** 部门 */
      departments?: Array<defs.base.LinkedDepartmentVoResponse>

      /** 邮箱 */
      email?: string

      /** 头像 */
      headImage?: string

      /** 用户id */
      id?: number

      /** 身份证号码 */
      identityCardNumber?: string

      /** 手机号 */
      mobileNumber?: string

      /** 姓名 */
      name?: string
    }

    export class UserChangePasswordDto {
      /** 加密令牌 */
      cipherToken: string

      /** 新密码密文 */
      newPassword: string

      /** 原密码密文 */
      originPassword: string
    }

    export class UserForceChangePasswordDto {
      /** 加密令牌 */
      cipherToken: string

      /** 新密码密文 */
      newPassword: string
    }

    export class UserManageControllerPair0tempUserRange {
      /** 开始日期 */
      first?: string

      /** 结束日期 */
      second?: string
    }

    export class UserManageVoResponse {
      /** 账户失效日期 */
      accountExpireAt?: string

      /** 帐号 */
      code?: string

      /** 邮箱 */
      email?: string

      /** 头像 */
      headImage?: string

      /** 用户id */
      id?: number

      /** 身份证号码 */
      identityCardNumber?: string

      /** 是否内置帐号 */
      isBuildIn?: boolean

      /** 用户禁启用状态 */
      isEnable?: boolean

      /** 手机号 */
      mobileNumber?: string

      /** 姓名 */
      name?: string

      /** 扩展属性 */
      props?: object

      /** 性别 */
      sex?: defs.base.UserSex

      /** 用户状态 */
      state?: defs.base.UserState

      /** 用户类型 */
      type?: defs.base.UserType
    }

    export class UserPersonalUpdateDtoParam {
      /** 加密令牌 */
      cipherToken: string

      /** 邮箱密文 */
      email?: string

      /** 头像base64 */
      headImage?: string

      /** 身份证号码密文 */
      identityCardNumber?: string

      /** 电话号码密文 */
      mobileNumber?: string

      /** 姓名 */
      name?: string

      /** 性别 */
      sex?: 'female' | 'male' | 'unknown'
    }

    export class UserPersonalVoResponse {
      /** 帐号 */
      code?: string

      /** 邮箱 */
      email?: string

      /** 头像base64 */
      headImage?: string

      /** 身份证号码 */
      identityCardNumber?: string

      /** 手机号 */
      mobileNumber?: string

      /** 姓名 */
      name?: string

      /** 性别 */
      sex?: defs.base.UserSex
    }

    export class UserResetPasswordDto {
      /** 加密令牌 */
      cipherToken: string

      /** 用户id */
      id: number

      /** 新密码密文 */
      newPassword: string
    }

    export class UserSex {
      /** 名称 */
      label?: string

      /** 编码 */
      value?: string
    }

    export class UserState {
      /** 名称 */
      label?: string

      /** 编码 */
      value?: string
    }

    export class UserTerminal {
      /** 终端名称 */
      label?: string

      /** 终端编码 */
      value?: string
    }

    export class UserType {
      /** 名称 */
      label?: string

      /** 编码 */
      value?: string
    }

    export class UserUpdateDtoParam {
      /** 账户失效日期 */
      accountExpireAt?: string

      /** 加密令牌 */
      cipherToken: string

      /** 邮箱密文 */
      email?: string

      /** 身份证号码密文 */
      identityCardNumber?: string

      /** 电话号码密文 */
      mobileNumber?: string

      /** 名字 */
      name?: string

      /** 性别 */
      sex?: 'female' | 'male' | 'unknown'

      /** 用户类型 */
      type?: 'permanent' | 'temporary'
    }

    export class UserUpdateV2DtoParam {
      /** 账户失效日期 */
      accountExpireAt?: string

      /** 加密令牌 */
      cipherToken: string

      /** 部门id */
      departmentIds?: Array<number>

      /** 邮箱密文 */
      email?: string

      /** 身份证号码密文 */
      identityCardNumber?: string

      /** 电话号码密文 */
      mobileNumber?: string

      /** 名字 */
      name?: string

      /** 角色id */
      roleIds?: Array<number>

      /** 性别 */
      sex?: 'female' | 'male' | 'unknown'

      /** 用户类型 */
      type?: 'permanent' | 'temporary'
    }

    export class UserValidatePasswordDto {
      /** 加密令牌 */
      cipherToken: string

      /** 密码密文 */
      password: string
    }

    export class UserVoResponse {
      /** 帐号 */
      code?: string

      /** 邮箱 */
      email?: string

      /** 头像 */
      headImage?: string

      /** 用户id */
      id?: number

      /** 身份证号码 */
      identityCardNumber?: string

      /** 手机号 */
      mobileNumber?: string

      /** 姓名 */
      name?: string
    }
  }
}
