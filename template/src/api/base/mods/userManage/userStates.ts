import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
 * @description 用户状态
 **权限码:** `@ums:manage:user`
 *
 * ResponseDto: defs.base.RestResponse<Array<defs.base.UserState>>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *       label: string - 名称
 *       value: string - 编码
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const userStates = async (options?: RequestConfig) => {
  return await http.request<defs.base.RestResponse<Array<defs.base.UserState>>>(
    'get',
    `/demo/magina/manage/user/enum/state`,
    {},
    options,
  )
}
