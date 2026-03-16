import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

export interface IInitParamsDto {
  /** 文件原始名称 */
  filename: string
}

/**
 * @description 初始化文件分片上传
 *
 * ResponseDto: defs.file.RestResponse<defs.file.OssApiControllerPair1init>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *     first: string - 上传任务id
 *     second: string - 文件对象key
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const init = async (data: IInitParamsDto, options?: RequestConfig) => {
  return await http.request<
    defs.file.RestResponse<defs.file.OssApiControllerPair1init>
  >(
    'post',
    `/demo/magina/api/oss/multipart/init`,
    {
      params: data,
      headers: {
        'Content-Type': 'application/json',
      },
    },
    options,
  )
}
