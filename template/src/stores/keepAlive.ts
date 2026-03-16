/*
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-01-03 15:08:00
 * @LastEditors: SHH
 * @LastEditTime: 2026-03-12 14:55:25
 * @FilePath: /rapid-framework/src/stores/keepAlive.ts
 * @Description: 基于 Pinia 的状态管理文件，专门用于管理 Vue 组件的 KeepAlive 缓存机制，控制哪些路由组件需要被缓存以提高页面切换性能。
 */
import { defineStore } from 'pinia'

//定义了 KeepAlive 状态的接口
interface KeepAliveState {
  keepAliveName: string[] //字符串数组，存储需要缓存的组件名称
}

/**
 * @description: 使用 defineStore 创建 KeepAlive 状态管理
 * @param {string} id - Store 的唯一标识符，用于在应用中唯一标识该状态管理实例
 * @returns {KeepAliveState} - 返回 KeepAlive 状态的实例
 */
export const useKeepAliveStore = defineStore('geeker-keepAlive', {
  state: (): KeepAliveState => ({
    keepAliveName: [],
  }),
  actions: {
    // Add KeepAliveName 向缓存列表添加组件名称
    async addKeepAliveName(name: string) {
      addNameIfNotExists(this.keepAliveName, name)
    },
    // Remove KeepAliveName 从缓存列表移除指定组件名称
    async removeKeepAliveName(name: string) {
      this.keepAliveName = this.keepAliveName.filter((item) => item !== name)
    },
    // Set KeepAliveName 替换整个缓存列表
    async setKeepAliveName(keepAliveName: string[] = []) {
      this.keepAliveName = keepAliveName
    },
  },
})

//辅助函数，只有当名称不存在时才添加到数组中
function addNameIfNotExists(keepAliveName: string[], name: string) {
  if (!keepAliveName.includes(name)) {
    keepAliveName.push(name)
  }
}
