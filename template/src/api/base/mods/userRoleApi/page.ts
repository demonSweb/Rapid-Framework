import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

export interface IPageParamsDto {
  /** 帐号 */
  code?: string
  /** 是否倒叙排序 true:倒叙(DESC) false:升序(ASC) */
  desc?: boolean
  /** 是否包含部门信息 */
  includeDepartment?: boolean
  /** 是否包含父部门信息(开启后默认启用includeDepartment) */
  includeDepartmentParent?: boolean
  /** 是否包含私密信息(手机、身份证、邮箱) */
  includePrivacy?: boolean
  /** 关键字 */
  keyword?: string
  /** 姓名 */
  name?: string
  /** 排序字段名称 */
  orderBy?: string
  /** 页码 */
  pageNumber: number
  /** 页大小 */
  pageSize: number
}

/**
 * @description 通过角色id查询用户分页
 *
 * ResponseDto: defs.base.RestResponse<defs.base.DataGrid<defs.base.UserApiVoResponse>>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *     类型: DataGrid
 *     rows: Array<T0> - 记录页列表
 *         code: string - 帐号
 *         departments: Array<defs.LinkedDepartmentVoResponse> - 部门
 *         email: string - 邮箱
 *         headImage: string - 头像
 *         id: number - 用户id
 *         identityCardNumber: string - 身份证号码
 *         mobileNumber: string - 手机号
 *         name: string - 姓名
 *     total: number - 总记录数
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const page = async (
  id: number,
  data: IPageParamsDto,
  options?: RequestConfig,
) => {
  return await http.request<
    defs.base.RestResponse<defs.base.DataGrid<defs.base.UserApiVoResponse>>
  >(
    'get',
    `/demo/magina/api/user-role/id/${id}/page`,
    { params: data },
    options,
  )
}
