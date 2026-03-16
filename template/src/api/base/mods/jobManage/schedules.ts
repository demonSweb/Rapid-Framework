import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

export interface ISchedulesParamsDto {
  /** 迭代次数 */
  generations?: number
}

/**
 * @description 查看任务将来执行计划
 **权限码:** `@task:manage:job:schedule`
 *
 * ResponseDto: defs.base.RestResponse<Array<string>>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const schedules = async (
  id: number,
  data: ISchedulesParamsDto,
  options?: RequestConfig,
) => {
  return await http.request<defs.base.RestResponse<Array<string>>>(
    'get',
    `/demo/magina/task/job/schedule/${id}`,
    { params: data },
    options,
  )
}
