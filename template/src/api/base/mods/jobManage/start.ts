import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
 * @description 立即执行
 **权限码:** `@task:manage:job:start`
 *
 * ResponseDto: defs.base.RestResponse<void>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const start = async (id: number, options?: RequestConfig) => {
  return await http.request<defs.base.RestResponse<void>>(
    'post',
    `/demo/magina/task/job/start/${id}`,
    {
      headers: {
        'Content-Type': 'application/json',
      },
    },
    options,
  )
}
