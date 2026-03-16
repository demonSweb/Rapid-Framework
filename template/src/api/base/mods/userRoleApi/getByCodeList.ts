import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

export interface IGetByCodeListParamsDto {
  /** 是否包含部门信息 */
  includeDepartment?: boolean
  /** 是否包含父部门信息(开启后默认启用includeDepartment) */
  includeDepartmentParent?: boolean
  /** 是否包含私密信息 */
  includePrivacy?: boolean
}

/**
   * @description 通过角色编码查询用户列表
最多返回200条记录 超过请使用分页查询
   * 
 * ResponseDto: defs.base.RestResponse<Array<defs.base.UserApiVoResponse>>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *       code: string - 帐号
 *       departments: Array<defs.LinkedDepartmentVoResponse> - 部门
 *       email: string - 邮箱
 *       headImage: string - 头像
 *       id: number - 用户id
 *       identityCardNumber: string - 身份证号码
 *       mobileNumber: string - 手机号
 *       name: string - 姓名
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
   */
export const getByCodeList = async (
  code: string,
  data: IGetByCodeListParamsDto,
  options?: RequestConfig,
) => {
  return await http.request<
    defs.base.RestResponse<Array<defs.base.UserApiVoResponse>>
  >('get', `/demo/magina/api/user-role/${code}/list`, { params: data }, options)
}
