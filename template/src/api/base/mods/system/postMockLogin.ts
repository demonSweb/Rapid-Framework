import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
   * @description 用户登录模拟
仅dev环境生效
   * 
 * ResponseDto: defs.base.MockSystemControllerRestResponse2login
   */
export const postMockLogin = async (
  data: defs.base.MockLoginDto,
  options?: RequestConfig,
) => {
  return await http.request<defs.base.MockSystemControllerRestResponse2login>(
    'post',
    `/demo/magina/system/mock-login`,
    {
      data,
      headers: {
        'Content-Type': 'application/json',
      },
    },
    options,
  )
}
