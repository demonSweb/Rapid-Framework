import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

export interface IPageParamsDto {
  /** 是否倒叙排序 true:倒叙(DESC) false:升序(ASC) */
  desc?: boolean
  /** 排序字段名称 */
  orderBy?: string
  /** 页码 */
  pageNumber: number
  /** 页大小 */
  pageSize: number
  /** 执行状态 */
  state?: 'fail' | 'pending' | 'running' | 'success' | 'timeout'
  /** 触发方式 */
  type?: 'manual' | 'scheduled'
}

/**
 * @description 任务执行记录分页查询
 **权限码:** `@task:manage:job-log`
 *
 * ResponseDto: defs.base.RestResponse<defs.base.DataGrid<defs.base.JobLogVo>>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *     类型: DataGrid
 *     rows: Array<T0> - 记录页列表
 *         elapse: number - 耗时ms
 *         finishedAt: string - 结束时间
 *         id: number - id
 *         jobId: number - 任务id
 *         message: string - 执行错误信息
 *         retried: number - 已重试次数
 *         retry: number - 可重试次数
 *         scheduledAt: string - 计划时间
 *         startedAt: string - 开始时间
 *         state: defs.JobState - 执行状态
 *           label: string - 名称
 *           value: string - 编码
 *         timeout: number - 超时时间
 *         triggerName: string - 触发用户姓名
 *         triggerType: defs.TriggerType - 触发方式
 *           label: string - 名称
 *           value: string - 编码
 *         triggeredAt: string - 触发时间
 *         triggeredBy: number - 触发用户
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
    defs.base.RestResponse<defs.base.DataGrid<defs.base.JobLogVo>>
  >('get', `/demo/magina/task/job-log/${id}`, { params: data }, options)
}
