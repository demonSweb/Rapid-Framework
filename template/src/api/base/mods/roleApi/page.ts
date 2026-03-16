import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

export interface IPageParamsDto {
  /** 编码 */
  code?: string
  /** 是否倒叙排序 true:倒叙(DESC) false:升序(ASC) */
  desc?: boolean
  /** 名称 */
  name?: string
  /** 排序字段名称 */
  orderBy?: string
  /** 页码 */
  pageNumber: number
  /** 页大小 */
  pageSize: number
}

/**
 * @description 角色分页查询
 *
 * ResponseDto: defs.base.RestResponse<defs.base.DataGrid<defs.base.RoleVo>>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *     类型: DataGrid
 *     rows: Array<T0> - 记录页列表
 *         code: string - 编码
 *         id: number - id
 *         name: string - 名称
 *     total: number - 总记录数
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const page = async (data: IPageParamsDto, options?: RequestConfig) => {
  return await http.request<
    defs.base.RestResponse<defs.base.DataGrid<defs.base.RoleVo>>
  >('get', `/demo/magina/api/role/page`, { params: data }, options)
}
