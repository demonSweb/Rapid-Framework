import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

export interface IPageParamsDto {
  /** 请求开始时间 */
  beginDate?: string
  /** 是否倒叙排序 true:倒叙(DESC) false:升序(ASC) */
  desc?: boolean
  /** 日志描述(操作类型的精确查找) */
  description?: string
  /** 请求截止时间 */
  endDate?: string
  /** 排序字段名称 */
  orderBy?: string
  /** 页码 */
  pageNumber: number
  /** 页大小 */
  pageSize: number
  /** 日志类型 */
  type?: 'api' | 'business' | 'login-logout' | 'others' | 'system'
  /** 用户名字 */
  userName?: string
}

/**
 * @description 操作日志分页查询
 **权限码:** `@behavior:manage:operation-log`
 *
 * ResponseDto: defs.base.RestResponse<defs.base.DataGrid<defs.base.OperationLogVo>>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *     类型: DataGrid
 *     rows: Array<T0> - 记录页列表
 *         description: string - 请求方法描述
 *         elapse: number - 请求耗时ms
 *         id: number - id
 *         ip: string - 请求ip地址
 *         ok: boolean
 *         requestLine: string - 请求方法、路径
 *         requestedAt: string - 请求时间
 *         responseCode: number - 响应码
 *         responseDeveloperMessage: string - 开发者消息
 *         responseMessage: string - 响应消息
 *         token: string - 会话令牌
 *         traceId: string - 日志跟踪id
 *         type: defs.Type - 日志类型
 *           label: string - 名称
 *           value: string - 编码
 *         userCode: string - 用户帐号
 *         userId: number - 用户id
 *         username: string - 用户名字
 *     total: number - 总记录数
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const page = async (data: IPageParamsDto, options?: RequestConfig) => {
  return await http.request<
    defs.base.RestResponse<defs.base.DataGrid<defs.base.OperationLogVo>>
  >('get', `/demo/magina/behavior/operation-log`, { params: data }, options)
}
