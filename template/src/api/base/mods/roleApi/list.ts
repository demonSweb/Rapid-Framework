import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
   * @description 角色列表查询
最多返回200条记录 超过请使用分页查询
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
export const list = async (options?: RequestConfig) => {
  return await http.request<defs.base.RestResponse<Array<defs.base.RoleVo>>>(
    'get',
    `/demo/magina/api/role/list`,
    {},
    options,
  )
}
