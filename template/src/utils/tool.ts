/*
 * @Author: SHH
 * @email: 3045755645@qq.com
 * @LastEditors: SHH
 * @LastEditTime: 2026-01-14 16:32:59
 * @Description:工具类函数
 * @FilePath: /rapid-framework/src/utils/tool.ts
 */
/**
 * @description 使用递归扁平化菜单，方便添加动态路由
 * @param {Array} menuList 菜单列表
 * @returns {Array}
 */
export function getFlatMenuList(menuList: Menu.MenuOptions[]): Menu.MenuOptions[] {
  const newMenuList: Menu.MenuOptions[] = JSON.parse(JSON.stringify(menuList))
  return newMenuList.flatMap((item) => [item, ...(item.children ? getFlatMenuList(item.children) : [])])
}
