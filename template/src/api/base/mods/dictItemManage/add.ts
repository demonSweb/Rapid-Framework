import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
 * @description 字典项添加
 **权限码:** `@code:manage:dict-item:add`
 *
 * ResponseDto: defs.base.RestResponse<void>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const add = async (
  data: defs.base.DictItem,
  options?: RequestConfig,
) => {
  return await http.request<defs.base.RestResponse<void>>(
    'post',
    `/demo/magina/code/dict-item`,
    {
      data,
      headers: {
        'Content-Type': 'application/json',
      },
    },
    options,
  )
}
