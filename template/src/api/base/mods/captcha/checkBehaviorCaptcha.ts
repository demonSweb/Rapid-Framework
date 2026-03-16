import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
   * @description 行为验证码验证
点位格式[[x, y], [x1, y1]]，拼图只有x坐标则为[[x]]
   * 
 * ResponseDto: defs.base.RestResponse<defs.base.CaptchaControllerPair2checkBehaviorCaptcha>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *     first: string - 验证码二次验证令牌
 *     second: boolean - 是否需要刷新验证码
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
   */
export const checkBehaviorCaptcha = async (
  token: string,
  data: Array<Array<number>>,
  options?: RequestConfig,
) => {
  return await http.request<
    defs.base.RestResponse<defs.base.CaptchaControllerPair2checkBehaviorCaptcha>
  >(
    'post',
    `/demo/magina/anno/captcha/behavior/${token}`,
    {
      data,
      headers: {
        'Content-Type': 'application/json',
      },
    },
    options,
  )
}
