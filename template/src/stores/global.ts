/*
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-01-03 17:29:18
 * @LastEditors: SHH
 * @LastEditTime: 2026-03-12 14:55:11
 * @FilePath: /rapid-framework/src/stores/global.ts
 * @Description: 基于 Pinia 的全局状态管理文件，专门用于管理应用的全局状态，当前主要负责侧边栏菜单的折叠/展开状态控制。
 */
import { defineStore } from 'pinia'
// 定义了全局状态的接口
interface GlobalState {
  isCollapse: boolean //菜单是否处于折叠状态
}
export const useGlobalStore = defineStore('global', {
  state: (): GlobalState => ({
    // 折叠菜单
    isCollapse: false,
  }),
  getters: {},
  actions: {
    // Set GlobalState
    changeCollapse(data: boolean) {
      this.isCollapse = data
    },
  },
})
