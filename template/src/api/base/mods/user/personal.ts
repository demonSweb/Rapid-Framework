import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
 * @description 用户个人信息
 *
 * ResponseDto: defs.base.RestResponse<defs.base.UserPersonalVoResponse>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *     code: string - 帐号
 *     email: string - 邮箱
 *     headImage: string - 头像base64
 *     identityCardNumber: string - 身份证号码
 *     mobileNumber: string - 手机号
 *     name: string - 姓名
 *     sex: defs.UserSex - 性别
 *       label: string - 名称
 *       value: string - 编码
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const personal = async (options?: RequestConfig) => {
  return await http.request<
    defs.base.RestResponse<defs.base.UserPersonalVoResponse>
  >('get', `/demo/magina/user/personal-info`, {}, options)
}
