import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
 * @description 终端可用资源树查询
 **权限码:** `@ums:manage:role-resource`
 *
 * ResponseDto: defs.base.RestResponse<Array<defs.base.Pair<defs.base.UserTerminal, Array<defs.base.ResourceTreeVo>>>>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const availableTree = async (options?: RequestConfig) => {
  return await http.request<
    defs.base.RestResponse<
      Array<
        defs.base.Pair<defs.base.UserTerminal, Array<defs.base.ResourceTreeVo>>
      >
    >
  >('get', `/demo/magina/manage/role-resource/tree`, {}, options)
}
