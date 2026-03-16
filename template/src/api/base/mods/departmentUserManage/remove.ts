import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
 * @description 部门成员单个删除
 **权限码:** `@ums:manage:department-user:delete`
 *
 * ResponseDto: defs.base.RestResponse<void>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const remove = async (
  departmentId: number,
  userId: number,
  options?: RequestConfig,
) => {
  return await http.request<defs.base.RestResponse<void>>(
    'delete',
    `/demo/magina/manage/department-user/${departmentId}/${userId}`,
    {},
    options,
  )
}
