import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

export interface IGetDepartmentByChildIdParentsParamsDto {
  /** 是否包含当前(传入)部门 */
  includeCurrent?: boolean
}

/**
   * @description 获得给定id部门的父节点
   * 
 * ResponseDto: defs.base.RestResponse<defs.base.LinkedDepartmentVoResponse>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *     code: string - 编码
 *     id: number - id
 *     name: string - 名称
 *     parent: defs.LinkedDepartmentVoResponse - 父部门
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

 *           parentId: number - 父id
 *         parentId: number - 父id
 *       parentId: number - 父id
 *     parentId: number - 父id
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
   */
export const getDepartmentByChildIdParents = async (
  childId: number,
  data: IGetDepartmentByChildIdParentsParamsDto,
  options?: RequestConfig,
) => {
  return await http.request<
    defs.base.RestResponse<defs.base.LinkedDepartmentVoResponse>
  >(
    'get',
    `/demo/magina/api/department/${childId}/parents`,
    { params: data },
    options,
  )
}
