import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
 * @description 修改个人信息
 *
 * ResponseDto: defs.base.RestResponse<void>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const updatePersonal = async (
  data: defs.base.UserPersonalUpdateDtoParam,
  options?: RequestConfig,
) => {
  return await http.request<defs.base.RestResponse<void>>(
    'put',
    `/demo/magina/user/personal-info`,
    {
      data,
      headers: {
        'Content-Type': 'application/json',
      },
    },
    options,
  )
}
