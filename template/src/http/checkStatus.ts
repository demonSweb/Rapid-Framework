/*
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-03-31 16:02:19
 * @LastEditors: SHH
 * @LastEditTime: 2026-01-14 10:42:20
 * @FilePath: /speed-admin/src/http/check-status.ts
 * @Description:HTTP 状态码校验工具，用于根据不同的响应状态码显示相应的错误提示信息。
 * 1、统一错误处理: 集中管理各种 HTTP 错误状态的用户反馈
 * 2、自定义消息支持: 支持传入特定错误信息覆盖默认提示
 * 3、Element Plus 集成: 使用标准 UI 组件展示错误信息
 * 4、可扩展性: 通过配置文件引入状态码，便于维护和修改
 */
import { ElMessage } from 'element-plus'

import {
  MESSAGE_DURATION,
  BAD_GATEWAY_CODE,
  BAD_REQUEST_CODE,
  ERROR_CODE,
  METHOD_ALLOWED_CODE,
  NO_CODE,
  NO_PERMISSION_CODE,
  NOT_ACCEPTABLE_CODE,
  OVERDUE_CODE,
  SERVICE_UN_CODE,
  GATEWAY_TIMEOUT_CODE,
} from '@/config'
/**
 * @description: 校验网络请求状态码
 * @param {Number} status
 * @return void
 */
export const checkStatus = (status: number, message?: string) => {
  console.log(message)
  switch (status) {
    case BAD_REQUEST_CODE:
      ElMessage.error({
        type: 'error',
        message: message || '请求失败！请您稍后重试',
        grouping: true,
        duration: MESSAGE_DURATION,
      })
      break
    case OVERDUE_CODE:
      //   ElMessage.error("登录失效！请您重新登录");
      break
    case NO_PERMISSION_CODE:
      ElMessage.error(message || '当前账号无权限访问！')
      break
    case NO_CODE:
      ElMessage.error(message || '你所访问的资源不存在！')
      break
    case METHOD_ALLOWED_CODE:
      ElMessage.error(message || '请求方式错误！请您稍后重试')
      break
    case NOT_ACCEPTABLE_CODE:
      ElMessage.error(message || '请求超时！请您稍后重试')
      break
    case ERROR_CODE:
      ElMessage.error(message || '服务异常！')
      break
    case BAD_GATEWAY_CODE:
      ElMessage.error(message || '网关错误！')
      break
    case SERVICE_UN_CODE:
      ElMessage.error(message || '服务不可用！')
      break
    case GATEWAY_TIMEOUT_CODE:
      ElMessage.error(message || '网关超时！')
      break
    default:
      ElMessage.error(message || '请求失败！')
  }
}
