import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
   * @description 文件下载
后面的`/**`是路径匹配，请求时以filePath为准
   * 
 * ResponseDto: any
   */
export const fetch = async (filePath: string, options?: RequestConfig) => {
  return await http.request<any>(
    'get',
    `/demo/magina/api/oss/${filePath}`,
    {},
    options,
  )
}
