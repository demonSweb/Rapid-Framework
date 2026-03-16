import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
   * @description 行为验证码生成
行为类型由服务端行为验证码类型决定
   * 
 * ResponseDto: defs.base.RestResponse<defs.base.CaptchaControllerTrio0behaviorCaptcha>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *     first: string - 验证码令牌
 *     second: string - 图片base64
 *     third: string - 拼图图块base64/提示文字
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
   */
export const behaviorCaptcha = async (options?: RequestConfig) => {
  return await http.request<
    defs.base.RestResponse<defs.base.CaptchaControllerTrio0behaviorCaptcha>
  >(
    'post',
    `/demo/magina/anno/captcha/behavior`,
    {
      headers: {
        'Content-Type': 'application/json',
      },
    },
    options,
  )
}
