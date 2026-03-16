import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
 * @description 获得可用的部门树
 *
 * ResponseDto: defs.base.RestResponse<Array<defs.base.DepartmentTreeVoResponse>>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *       children: Array<defs.DepartmentTreeVoResponse> - 子部门
 *       code: string - 编码
 *       id: number - id
 *       name: string - 名称
 *       parentId: number - 父id
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const tree = async (options?: RequestConfig) => {
  return await http.request<
    defs.base.RestResponse<Array<defs.base.DepartmentTreeVoResponse>>
  >('get', `/demo/magina/api/department`, {}, options)
}
