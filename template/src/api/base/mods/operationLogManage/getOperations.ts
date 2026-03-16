import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

export interface IGetOperationsParamsDto {
  /** 操作名称模糊搜索 */
  name?: string
}

/**
 * @description 操作日志操作名称查询
 **权限码:** `@behavior:manage:operation-log`
 *
 * ResponseDto: defs.base.RestResponse<Array<defs.base.OperationEntry>>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *       label: string - 名称
 *       value: string - 编码
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const getOperations = async (
  data: IGetOperationsParamsDto,
  options?: RequestConfig,
) => {
  return await http.request<
    defs.base.RestResponse<Array<defs.base.OperationEntry>>
  >(
    'get',
    `/demo/magina/behavior/operation-log/operations`,
    { params: data },
    options,
  )
}
