import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
 * @description 给定用户所拥有的的角色列表
 *
 * ResponseDto: defs.base.RestResponse<Array<defs.base.RoleVo>>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *       code: string - 编码
 *       id: number - id
 *       name: string - 名称
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const roles = async (userId: number, options?: RequestConfig) => {
  return await http.request<defs.base.RestResponse<Array<defs.base.RoleVo>>>(
    'get',
    `/demo/magina/api/user/${userId}/role`,
    {},
    options,
  )
}
