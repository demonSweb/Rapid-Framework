/*
 * @Author: shanhaihong
 * @LastEditors: SHH
 * @LastEditTime: 2026-03-12 15:09:18
 * @Description:
 * @FilePath: /rapid-framework/src/router/dynamicRouter.ts
 */
import { ElNotification } from 'element-plus'

import { RouteRecordRaw } from 'vue-router'

// import { treeToArray } from "@/utils/index";
import { LOGIN_URL } from '@/config'
import router from '@/router/index'
// import { useMenuStore } from '@/stores/menu';
import { useMenuStore } from '@/stores/menuStore'
import { useUserStore } from '@/stores/userStore.'

// 引入 pages 文件夹下所有 vue 文件
const modules = import.meta.glob('@/views/**/*.vue')
/**
 * @description 初始化动态路由
 */
export const initDynamicRouter = async () => {
  const userStore = useUserStore()
  const menuStore = useMenuStore()

  try {
    // 1.获取菜单列表 && 按钮权限列表
    await menuStore.getResources()

    // 2.判断当前用户有没有菜单权限
    // if (!menuStore.menuList.length) {
    //   console.log("无权限访问")
    //   router.replace('/noPermission');
    //   return Promise.reject("No permission");
    // }
    console.log(menuStore.menuList)
    // 3.添加动态路由
    const processMenuItem = (item: any) => {
      if (item.children) {
        item.children.forEach((child: any) => processMenuItem(child))
      }
      if (item.path && typeof item.path == 'string') {
        item.component = modules['/src/views' + item.path + '.vue']
      }
    }

    menuStore.menuList.forEach((item) => {
      processMenuItem(item)

      if (item.meta?.isFull) {
        router.addRoute('Screen', item as unknown as RouteRecordRaw)
      } else {
        // 将动态路由添加到静态路由path为'/'的children中

        const layoutRoute = router.getRoutes().find((route) => route.path === '/')
        if (layoutRoute) {
          layoutRoute.children?.push(item as unknown as RouteRecordRaw)
        }
        router.addRoute('Layout', item as unknown as RouteRecordRaw)
      }
    })
    setTimeout(() => {
      console.log('动态路由添加成功', router.options)
    }, 3000)
  } catch (error) {
    console.log('菜单请求出错')
    ElNotification({
      title: '菜单请求出错',
      message: '菜单请求出错时，重定向到登陆页',
      type: 'warning',
      duration: 3000,
    })
    // // 当按钮 || 菜单请求出错时，重定向到登陆页
    userStore.clearToken()
    router.replace(LOGIN_URL)
    return Promise.reject(error)
  }
}
