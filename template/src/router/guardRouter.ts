/*
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-01-03 18:16:01
 * @LastEditors: SHH
 * @LastEditTime: 2026-03-12 10:40:05
 * @FilePath: /rapid-framework/src/router/guardRouter.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import type { NavigationGuardNext, RouteLocationNormalized, Router } from 'vue-router'

import { LOGIN_URL, ROUTER_WHITE_LIST } from '@/config'
// import NProgress from "@/config/nprogress";
import { useEnv } from '@/composables/useEnv'
import { initDynamicRouter } from '@/router/dynamicRouter'
import { useMenuStore } from '@/stores/menuStore'
import { useUserStore } from '@/stores/userStore.'

export function setupRouterGuard(router: Router) {
  /**
   * @description 路由拦截 beforeEach
   * */
  router.beforeEach(async (to: RouteLocationNormalized, from: RouteLocationNormalized, next: NavigationGuardNext) => {
    const userStore = useUserStore()
    const menuStore = useMenuStore()
    // 1.NProgress 开始
    // NProgress.start();

    // 2.动态设置标题
    const title = useEnv('VITE_BROWSER_TITLE') || ''

    document.title = to.meta.title ? `${to.meta.title} - ${String(title)}` : String(title)
    // 3.判断是访问登陆页，有 Token 就在当前页面，没有 Token 重置路由到登陆页
    if (to.path.toLocaleLowerCase() === LOGIN_URL) {
      console.log(userStore.token)
      if (userStore.token && userStore.token !== '') {
        return next(from.fullPath)
      } else {
        return next()
      }
      // resetRouter();
    }

    // 4.判断访问页面是否在路由白名单地址(静态路由)中，如果存在直接放行
    if (ROUTER_WHITE_LIST.includes(to.path)) return next()

    // 5.判断是否有 Token，没有重定向到 login 页面
    // if (!userStore.token) return next({ path: LOGIN_URL, replace: true })
    // 6.如果没有菜单列表，就重新请求菜单列表并添加动态路由
    console.log(menuStore.menuList.length)
    if (!menuStore.menuList.length) {
      await initDynamicRouter()
      return next({ ...to, replace: true })
    }
    // 7.正常访问页面
    next()
  })

  /**
   * @description 路由跳转错误
   * */
  router.onError((error) => {
    // NProgress.done();
    console.warn('路由错误', error.message)
  })

  /**
   * @description 路由跳转结束
   * */
  router.afterEach(() => {
    // NProgress.done();
  })
}
