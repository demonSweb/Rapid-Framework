import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

export interface IPutOssMultipartByKeyByTaskIdUploadByPartNumberParamsDto {
  /** 文件(form body) */
  file: File
}

/**
 * @description 上传文件分片
 *
 * ResponseDto: defs.file.RestResponse<defs.file.PartTag>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *     etag: string
 *     partNumber: number
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const putOssMultipartByKeyByTaskIdUploadByPartNumber = async (
  key: string,
  taskId: string,
  partNumber: number,
  data: IPutOssMultipartByKeyByTaskIdUploadByPartNumberParamsDto,
  options?: RequestConfig,
) => {
  return await http.request<defs.file.RestResponse<defs.file.PartTag>>(
    'put',
    `/demo/magina/api/oss/multipart/${key}/${taskId}/upload/${partNumber}`,
    {
      params: data,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    },
    options,
  )
}
