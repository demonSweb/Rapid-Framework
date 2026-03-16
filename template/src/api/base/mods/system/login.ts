import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
 * @description 用户登录
 *
 * ResponseDto: defs.base.SystemControllerRestResponse2login
 */
export const login = async (
  data: defs.base.LoginDto,
  options?: RequestConfig,
) => {
  return await http.request<defs.base.SystemControllerRestResponse2login>(
    'post',
    `/demo/magina/system/login`,
    {
      data,
      headers: {
        'Content-Type': 'application/json',
      },
    },
    options,
  )
}
