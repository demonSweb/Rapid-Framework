/*
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-01-03 14:10:45
 * @LastEditors: SHH
 * @LastEditTime: 2026-03-12 10:40:07
 * @FilePath: /rapid-framework/src/router/index.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import type { RouteRecordRaw } from 'vue-router'
import { createRouter, createWebHashHistory, createWebHistory } from 'vue-router'

import { errorRouter, staticRouter } from '@/router/staticRouter'

import { setupRouterGuard } from './guardRouter'
import { useEnv } from '@/composables/useEnv'
// import { routes } from './routes'

const mode = useEnv('VITE_ROUTER_MODE') as 'hash' | 'history' || 'history'
// console.log(routes)
const routerMode = {
  hash: () => createWebHashHistory(),
  history: () => createWebHistory(),
}
const router = createRouter({
  history: routerMode[mode](),
  routes: [...(staticRouter as unknown as RouteRecordRaw[]), ...(errorRouter as unknown as RouteRecordRaw[])],
})

// 注册路由守卫
setupRouterGuard(router)

export default router
