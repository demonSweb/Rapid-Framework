import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
 * @description 字典项列表查询
 **权限码:** `@code:manage:dict-item`
 *
 * ResponseDto: defs.base.RestResponse<Array<defs.base.DictItem>>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *       description: string - 描述
 *       dictId: number - 字典id
 *       id: number - id
 *       isEnable: boolean - 是否可用
 *       label: string - 名称
 *       parentId: number - 父id
 *       sort: number - 排序号
 *       value: string - 编码
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const list = async (dictId: number, options?: RequestConfig) => {
  return await http.request<defs.base.RestResponse<Array<defs.base.DictItem>>>(
    'get',
    `/demo/magina/code/dict-item/${dictId}`,
    {},
    options,
  )
}
