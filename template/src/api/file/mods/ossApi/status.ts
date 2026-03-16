import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
 * @description 查询文件分片上传状态
 *
 * ResponseDto: defs.file.RestResponse<Array<defs.file.PartTagView>>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *       etag: string
 *       lastModified: string
 *       partNumber: number
 *       size: number
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const status = async (
  key: string,
  taskId: string,
  options?: RequestConfig,
) => {
  return await http.request<
    defs.file.RestResponse<Array<defs.file.PartTagView>>
  >(
    'get',
    `/demo/magina/api/oss/multipart/${key}/${taskId}/uploads`,
    {},
    options,
  )
}
