import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
 * @description 临时用户有效期范围
 **权限码:** `@ums:manage:user`
 *
 * ResponseDto: defs.base.RestResponse<defs.base.UserManageControllerPair0tempUserRange>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *     first: string - 开始日期
 *     second: string - 结束日期
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const tempUserRange = async (options?: RequestConfig) => {
  return await http.request<
    defs.base.RestResponse<defs.base.UserManageControllerPair0tempUserRange>
  >('get', `/demo/magina/manage/user/temporary-user/range`, {}, options)
}
