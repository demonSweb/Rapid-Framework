import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
 * @description 修改个人密码
 *
 * ResponseDto: defs.base.RestResponse<void>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const changePassword = async (
  data: defs.base.UserChangePasswordDto,
  options?: RequestConfig,
) => {
  return await http.request<defs.base.RestResponse<void>>(
    'put',
    `/demo/magina/user/change-password`,
    {
      data,
      headers: {
        'Content-Type': 'application/json',
      },
    },
    options,
  )
}
