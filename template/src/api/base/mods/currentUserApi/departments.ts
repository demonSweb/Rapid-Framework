import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

export interface IDepartmentsParamsDto {
  /** 是否查询父部门信息 */
  includeParent?: boolean
}

/**
   * @description 登录用户所在部门列表
   * 
 * ResponseDto: defs.base.RestResponse<Array<defs.base.LinkedDepartmentVoResponse>>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *       code: string - 编码
 *       id: number - id
 *       name: string - 名称
 *       parent: defs.LinkedDepartmentVoResponse - 父部门
 *         code: string - 编码
 *         id: number - id
 *         name: string - 名称
 *         parent: defs.LinkedDepartmentVoResponse - 父部门
 *           code: string - 编码
 *           id: number - id
 *           name: string - 名称
 *           parent: defs.LinkedDepartmentVoResponse - 父部门
 *             code: string - 编码
 *             id: number - id
 *             name: string - 名称
 *             parent: defs.LinkedDepartmentVoResponse - 父部门

 *             parentId: number - 父id
 *           parentId: number - 父id
 *         parentId: number - 父id
 *       parentId: number - 父id
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
   */
export const departments = async (
  data: IDepartmentsParamsDto,
  options?: RequestConfig,
) => {
  return await http.request<
    defs.base.RestResponse<Array<defs.base.LinkedDepartmentVoResponse>>
  >('get', `/demo/magina/api/user/department`, { params: data }, options)
}
