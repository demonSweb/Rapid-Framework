import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

/**
 * @description 终端可用资源树查询
 **权限码:** `@ums:manage:role-resource`
 *
 * ResponseDto: defs.base.RestResponse<Array<defs.base.ResourceTreeVo>>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *       children: Array<defs.ResourceTreeVo> - 子节点数据
 *       icon: string - 目录/菜单图标
 *       isBuildIn: boolean - 是否系统内置
 *       isEnable: boolean - 是否可用
 *       label: string - 目录/菜单/权限名称
 *       permit: string - 菜单/目录/按钮权限码
 *       sort: number - 排序号
 *       type: defs.ResourceType - 类型
 *         label: string - 名称
 *         value: string - 编码
 *       value: string - 菜单/目录路由
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const availableTree = async (
  terminalCode: string,
  options?: RequestConfig,
) => {
  return await http.request<
    defs.base.RestResponse<Array<defs.base.ResourceTreeVo>>
  >(
    'get',
    `/demo/magina/manage/role-resource/v2/${terminalCode}/tree`,
    {},
    options,
  )
}
