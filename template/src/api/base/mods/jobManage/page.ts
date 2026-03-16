import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

export interface IPageParamsDto {
  /** bean名称 */
  bean?: string
  /** 是否倒叙排序 true:倒叙(DESC) false:升序(ASC) */
  desc?: boolean
  /** 描述 */
  description?: string
  /** 方法名称 */
  method?: string
  /** 排序字段名称 */
  orderBy?: string
  /** 页码 */
  pageNumber: number
  /** 页大小 */
  pageSize: number
  /** 任务类型 */
  type?: 'auto' | 'manual'
}

/**
 * @description 任务分页查询
 **权限码:** `@task:manage:job`
 *
 * ResponseDto: defs.base.RestResponse<defs.base.DataGrid<defs.base.Job>>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *     类型: DataGrid
 *     rows: Array<T0> - 记录页列表
 *         bean: string - 任务bean名称
 *         createdAt: string - 创建时间
 *         cron: string - cron表达式
 *         description: string - 任务描述
 *         expireStrategy: defs.JobExpireStrategy - 过期策略
 *           label: string - 名称
 *           value: string - 编码
 *         id: number - id
 *         isEnable: boolean - 是否启动
 *         method: string - 任务方法名称
 *         next: string - 下次执行时间
 *         previous: string - 上次执行时间
 *         retry: number - 任务重试次数
 *         timeout: number - 任务执行超时时间
 *         type: defs.JobType - 任务类型
 *           label: string - 名称
 *           value: string - 编码
 *         updatedAt: string - 上次更新时间
 *     total: number - 总记录数
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const page = async (data: IPageParamsDto, options?: RequestConfig) => {
  return await http.request<
    defs.base.RestResponse<defs.base.DataGrid<defs.base.Job>>
  >('get', `/demo/magina/task/job`, { params: data }, options)
}
