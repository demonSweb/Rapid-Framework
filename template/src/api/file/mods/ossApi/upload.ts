import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

export interface IUploadParamsDto {
  /** 文件(form body) */
  file: File
}

/**
 * @description 文件上传
 *
 * ResponseDto: defs.file.RestResponse<defs.file.OssFileEntry>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *     bytes: number - 字节大小
 *     createdAt: string - 创建时间
 *     name: string - 名称
 *     path: string - 路径
 *     size: string - 大小描述
 *     suffix: string - 后缀
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const upload = async (
  data: IUploadParamsDto,
  options?: RequestConfig,
) => {
  return await http.request<defs.file.RestResponse<defs.file.OssFileEntry>>(
    'post',
    `/demo/magina/api/oss`,
    {
      params: data,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    },
    options,
  )
}
