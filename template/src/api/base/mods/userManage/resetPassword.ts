import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
 * @description 密码重置
 **权限码:** `@ums:manage:user:reset-password`
 *
 * ResponseDto: defs.base.RestResponse<void>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const resetPassword = async (
  data: defs.base.UserResetPasswordDto,
  options?: RequestConfig,
) => {
  return await http.request<defs.base.RestResponse<void>>(
    'post',
    `/demo/magina/manage/user/reset-password`,
    {
      data,
      headers: {
        'Content-Type': 'application/json',
      },
    },
    options,
  )
}
