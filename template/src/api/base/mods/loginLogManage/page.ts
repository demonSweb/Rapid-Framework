import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

export interface IPageParamsDto {
  /** 请求开始时间 */
  beginDate?: string
  /** 是否倒叙排序 true:倒叙(DESC) false:升序(ASC) */
  desc?: boolean
  /** 请求截止时间 */
  endDate?: string
  /** 登录类型 */
  loginType?: 'oauth'
  /** 排序字段名称 */
  orderBy?: string
  /** 页码 */
  pageNumber: number
  /** 页大小 */
  pageSize: number
  /** 终端类型 */
  terminal?: string
  /** 用户名字 */
  userName?: string
}

/**
 * @description 登录日志分页查询
 **权限码:** `@behavior:manage:login-log`
 *
 * ResponseDto: defs.base.RestResponse<defs.base.DataGrid<defs.base.LoginLogVo>>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *     类型: DataGrid
 *     rows: Array<T0> - 记录页列表
 *         id: number - id
 *         ip: string - 请求ip地址
 *         isOk: boolean - 是否登录成功
 *         loginType: defs.LoginType - 登录方式
 *           label: string - 名称
 *           value: string - 编码
 *         operationLogId: number - 操作日志id
 *         region: string - ip所属地区
 *         requestedAt: string - 请求时间
 *         terminal: defs.UserTerminal - 终端类型
 *           label: string - 终端名称
 *           value: string - 终端编码
 *         userAgent: string - 浏览器用户代理
 *         userCode: string - 用户帐号
 *         userId: number - 用户id
 *         userName: string - 用户名字
 *     total: number - 总记录数
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const page = async (data: IPageParamsDto, options?: RequestConfig) => {
  return await http.request<
    defs.base.RestResponse<defs.base.DataGrid<defs.base.LoginLogVo>>
  >('get', `/demo/magina/behavior/login-log`, { params: data }, options)
}
