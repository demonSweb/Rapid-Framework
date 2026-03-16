import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
 * @description 角色终端资源关系查询
 **权限码:** `@ums:manage:role-resource`
 *
 * ResponseDto: defs.base.RestResponse<Array<number>>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const resources = async (
  roleId: number,
  terminalCode: string,
  options?: RequestConfig,
) => {
  return await http.request<defs.base.RestResponse<Array<number>>>(
    'get',
    `/demo/magina/manage/role-resource/v2/${roleId}/${terminalCode}`,
    {},
    options,
  )
}
