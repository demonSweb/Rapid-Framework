import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
 * @description 登录方式查询
 **权限码:** `@behavior:manage:login-log`
 *
 * ResponseDto: defs.base.RestResponse<Array<defs.base.LoginType>>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *       label: string - 名称
 *       value: string - 编码
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const types = async (options?: RequestConfig) => {
  return await http.request<defs.base.RestResponse<Array<defs.base.LoginType>>>(
    'get',
    `/demo/magina/behavior/login-log/login-type`,
    {},
    options,
  )
}
