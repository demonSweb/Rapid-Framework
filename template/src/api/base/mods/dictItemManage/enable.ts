import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
 * @description 字典项启停
 **权限码:** `@code:manage:dict-item:enable`
 *
 * ResponseDto: defs.base.RestResponse<void>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const enable = async (
  id: number,
  enable: boolean,
  options?: RequestConfig,
) => {
  return await http.request<defs.base.RestResponse<void>>(
    'put',
    `/demo/magina/code/dict-item/enable/${id}/${enable}`,
    {
      headers: {
        'Content-Type': 'application/json',
      },
    },
    options,
  )
}
