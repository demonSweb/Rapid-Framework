import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
 * @description 终止文件分片上传
 *
 * ResponseDto: defs.file.RestResponse<void>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const terminate = async (
  key: string,
  taskId: string,
  options?: RequestConfig,
) => {
  return await http.request<defs.file.RestResponse<void>>(
    'delete',
    `/demo/magina/api/oss/multipart/${key}/${taskId}/terminate`,
    {},
    options,
  )
}
