import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
 * @description 登录终端类型查询
 **权限码:** `@behavior:manage:login-log`
 *
 * ResponseDto: defs.base.RestResponse<Array<defs.base.UserTerminal>>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *       label: string - 终端名称
 *       value: string - 终端编码
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const terminals = async (options?: RequestConfig) => {
  return await http.request<
    defs.base.RestResponse<Array<defs.base.UserTerminal>>
  >('get', `/demo/magina/behavior/login-log/user-terminal`, {}, options)
}
