import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
 * @description 可用终端列表
 **权限码:** `@ums:manage:role-resource`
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
  >('get', `/demo/magina/manage/role-resource/v2/terminals`, {}, options)
}
