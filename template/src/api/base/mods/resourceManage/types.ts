import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
 * @description 资源类型
 **权限码:** `@ums:manage:resource`
 *
 * ResponseDto: defs.base.RestResponse<Array<defs.base.ResourceType>>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *       label: string - 名称
 *       value: string - 编码
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const types = async (options?: RequestConfig) => {
  return await http.request<
    defs.base.RestResponse<Array<defs.base.ResourceType>>
  >('get', `/demo/magina/manage/resource/enum/type`, {}, options)
}
