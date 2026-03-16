import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

export interface IGetCodeByDepartmentCodePageParamsDto {
  /** 帐号 */
  code?: string
  /** 是否倒叙排序 true:倒叙(DESC) false:升序(ASC) */
  desc?: boolean
  /** 是否包含私密信息(手机、身份证、邮箱) */
  includePrivacy?: boolean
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
 * @description 指定部门编码部门用户分页查询
 *
 * ResponseDto: defs.base.RestResponse<defs.base.DataGrid<defs.base.UserVoResponse>>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *     类型: DataGrid
 *     rows: Array<T0> - 记录页列表
 *         code: string - 帐号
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
export const getCodeByDepartmentCodePage = async (
  departmentCode: string,
  data: IGetCodeByDepartmentCodePageParamsDto,
  options?: RequestConfig,
) => {
  return await http.request<
    defs.base.RestResponse<defs.base.DataGrid<defs.base.UserVoResponse>>
  >(
    'get',
    `/demo/magina/api/department-user/code/${departmentCode}/page`,
    { params: data },
    options,
  )
}
