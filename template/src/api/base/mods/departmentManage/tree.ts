import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
 * @description 部门树查询
 **权限码:** `@ums:manage:department`
 *
 * ResponseDto: defs.base.RestResponse<Array<defs.base.DepartmentManageTreeVoResponse>>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *       children: Array<defs.DepartmentManageTreeVoResponse> - 子部门
 *       code: string - 编码
 *       id: number - id
 *       isEnable: boolean - 启停状态
 *       name: string - 名称
 *       parentId: number - 父id
 *       sort: number - 排序号
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const tree = async (options?: RequestConfig) => {
  return await http.request<
    defs.base.RestResponse<Array<defs.base.DepartmentManageTreeVoResponse>>
  >('get', `/demo/magina/manage/department`, {}, options)
}
