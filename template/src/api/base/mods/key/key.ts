import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
 * @description 生成加密令牌及公钥
 *
 * ResponseDto: defs.base.RestResponse<defs.base.KeyControllerPair0key>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *     first: string - 密钥令牌
 *     second: string - 公钥
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const key = async (options?: RequestConfig) => {
  return await http.request<
    defs.base.RestResponse<defs.base.KeyControllerPair0key>
  >(
    'post',
    `/demo/magina/anno/key`,
    {
      headers: {
        'Content-Type': 'application/json',
      },
    },
    options,
  )
}
