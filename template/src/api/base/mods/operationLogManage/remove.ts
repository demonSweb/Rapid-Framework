import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
 * @description 删除日志
 **权限码:** `@behavior:manage:operation-log:delete`
 *
 * ResponseDto: defs.base.RestResponse<void>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const remove = async (id: number, options?: RequestConfig) => {
  return await http.request<defs.base.RestResponse<void>>(
    'delete',
    `/demo/magina/behavior/operation-log/${id}`,
    {},
    options,
  )
}
