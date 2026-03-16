import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

export interface IGetByDepartmentIdListParamsDto {
  /** 是否包含私密信息 */
  includePrivacy?: boolean
}

/**
   * @description 指定部门id部门用户列表查询
最多返回200条记录 超过请使用分页查询
   * 
 * ResponseDto: defs.base.RestResponse<Array<defs.base.UserVoResponse>>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *       code: string - 帐号
 *       email: string - 邮箱
 *       headImage: string - 头像
 *       id: number - 用户id
 *       identityCardNumber: string - 身份证号码
 *       mobileNumber: string - 手机号
 *       name: string - 姓名
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
   */
export const getByDepartmentIdList = async (
  departmentId: number,
  data: IGetByDepartmentIdListParamsDto,
  options?: RequestConfig,
) => {
  return await http.request<
    defs.base.RestResponse<Array<defs.base.UserVoResponse>>
  >(
    'get',
    `/demo/magina/api/department-user/${departmentId}/list`,
    { params: data },
    options,
  )
}
