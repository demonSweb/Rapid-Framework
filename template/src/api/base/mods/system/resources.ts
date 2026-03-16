import { http } from '@/http'
import type { RequestConfig } from '@/http/types'

export interface IResourcesParamsDto {
  /** 是否需要强制刷新资源 */
  forceRefresh?: boolean
}

/**
 * @description 登录用户资源树查询
 *
 * ResponseDto: defs.base.RestResponse<Array<defs.base.SystemResourceTreeVo>>
 * 字段结构:
 *   code: number - 响应码
 *   data: T0 - 业务数据
 *       children: Array<defs.SystemResourceTreeVo> - 子节点数据
 *       icon: string - 目录/菜单图标
 *       isBuildIn: boolean - 是否系统内置
 *       label: string - 目录/菜单/权限名称
 *       permit: string - 菜单/目录/按钮权限码
 *       type: defs.ResourceType - 类型
 *         label: string - 名称
 *         value: string - 编码
 *       value: string - 菜单/目录路由
 *   developerMessage: string - 开发调试消息
 *   message: string - 业务消息
 */
export const resources = async (
  data: IResourcesParamsDto,
  options?: RequestConfig,
) => {
  return await http.request<
    defs.base.RestResponse<Array<defs.base.SystemResourceTreeVo>>
  >('get', `/demo/magina/system/resources`, { params: data }, options)
}
