/*
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-03-26 10:21:48
 * @LastEditors: SHH
 * @LastEditTime: 2026-01-14 16:19:20
 * @FilePath: /speed-admin/src/stores/index.ts
 * @Description: 创建 Pinia 实例：初始化 Vue.js 的状态管理库 Pinia,配置持久化插件：集成 pinia-plugin-persistedstate 插件实现状态持久化
 */
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

// pinia persist
const store = createPinia()
store.use(piniaPluginPersistedstate)

export default store
