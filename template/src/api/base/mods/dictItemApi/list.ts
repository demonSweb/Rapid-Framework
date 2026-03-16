import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
 * @description 字典项列表查询
 *
 * ResponseDto: defs.base.RestResponse<Array<defs.base.DictItemVo>>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *       label: string - 标签文本
 *       value: string - 编码值
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const list = async (dictCode: string, options?: RequestConfig) => {
  return await http.request<
    defs.base.RestResponse<Array<defs.base.DictItemVo>>
  >('get', `/demo/magina/api/code/dict-item/${dictCode}/list`, {}, options)
}
