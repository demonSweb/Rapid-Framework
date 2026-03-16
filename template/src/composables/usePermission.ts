import { useRoute } from 'vue-router'

/**
 * 检查是否有指定权限
 * @param permission - 需要检查的权限
 * @returns 是否有权限
 */
export function useHasPermission(permission: string): boolean {
  const route = useRoute()

  // 从当前路由获取权限列表
  const permissions: string[] = []
  if (route.meta?.buttons && Array.isArray(route.meta.buttons)) {
    permissions.push(
      ...(route.meta.buttons
        .map((button: any) => (typeof button.permit === 'string' ? button.permit.split(':').pop() : ''))
        .filter(Boolean) as string[])
    )
  }

  return permissions.includes(permission)
}

/**
 * 检查是否拥有任意一个权限
 * @param permissions - 需要检查的权限列表
 * @returns 是否拥有任意一个权限
 */
export function useHasAnyPermission(permissions: string[]): boolean {
  return permissions.some((permission) => useHasPermission(permission))
}

/**
 * 检查是否拥有全部权限
 * @param permissions - 需要检查的权限列表
 * @returns 是否拥有全部权限
 */
export function useHasAllPermissions(permissions: string[]): boolean {
  return permissions.every((permission) => useHasPermission(permission))
}
