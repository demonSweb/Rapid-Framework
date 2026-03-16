import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
   * @description 图片验证码生成
图片文字类型由服务端验证码类型决定
   * 
 * ResponseDto: defs.base.RestResponse<defs.base.CaptchaControllerPair0imageCaptcha>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *     first: string - 验证码令牌
 *     second: string - 图片base64码
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
   */
export const imageCaptcha = async (options?: RequestConfig) => {
  return await http.request<
    defs.base.RestResponse<defs.base.CaptchaControllerPair0imageCaptcha>
  >(
    'post',
    `/demo/magina/anno/captcha`,
    {
      headers: {
        'Content-Type': 'application/json',
      },
    },
    options,
  )
}
