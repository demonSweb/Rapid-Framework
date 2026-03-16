import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

export interface IPageParamsDto {
  /** 是否倒叙排序 true:倒叙(DESC) false:升序(ASC) */
  desc?: boolean
  /** 邮箱模糊 */
  email?: string
  /** 邮箱精确(加密场景) */
  exactEmail?: string
  /** 身份证号码精确(加密场景) */
  exactIdentityCardNumber?: string
  /** 手机号精确(加密场景) */
  exactMobileNumber?: string
  /** 身份证 */
  identityCardNumber?: string
  /** 是否包含部门信息(默认包含) */
  includeDepartments?: boolean
  /** 是否包含角色信息(默认包含) */
  includeRoles?: boolean
  /** 姓名/帐号模糊 */
  keyword?: string
  /** 手机号 */
  mobileNumber?: string
  /** 姓名模糊 */
  name?: string
  /** 排序字段名称 */
  orderBy?: string
  /** 页码 */
  pageNumber: number
  /** 页大小 */
  pageSize: number
  /** 用户状态 */
  state?: 'locked' | 'normal' | 'suspended'
  /** 用户类型 */
  type?: 'permanent' | 'temporary'
}

/**
 * @description 用户分页查询
 **权限码:** `@ums:manage:user`
 *
 * ResponseDto: defs.base.RestResponse<defs.base.DataGrid<defs.base.UserManageVoResponse>>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *     类型: DataGrid
 *     rows: Array<T0> - 记录页列表
 *         accountExpireAt: string - 账户失效日期
 *         code: string - 帐号
 *         email: string - 邮箱
 *         headImage: string - 头像
 *         id: number - 用户id
 *         identityCardNumber: string - 身份证号码
 *         isBuildIn: boolean - 是否内置帐号
 *         isEnable: boolean - 用户禁启用状态
 *         mobileNumber: string - 手机号
 *         name: string - 姓名
 *         props: object - 扩展属性
 *         sex: defs.UserSex - 性别
 *           label: string - 名称
 *           value: string - 编码
 *         state: defs.UserState - 用户状态
 *           label: string - 名称
 *           value: string - 编码
 *         type: defs.UserType - 用户类型
 *           label: string - 名称
 *           value: string - 编码
 *     total: number - 总记录数
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const page = async (data: IPageParamsDto, options?: RequestConfig) => {
  return await http.request<
    defs.base.RestResponse<defs.base.DataGrid<defs.base.UserManageVoResponse>>
  >('get', `/demo/magina/manage/user/v2`, { params: data }, options)
}
