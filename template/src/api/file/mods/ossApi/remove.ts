import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
 * @description 文件删除
 *
 * ResponseDto: defs.file.RestResponse<void>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const remove = async (filePath: string, options?: RequestConfig) => {
  return await http.request<defs.file.RestResponse<void>>(
    'delete',
    `/demo/magina/api/oss/${filePath}`,
    {},
    options,
  )
}
