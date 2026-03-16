/*
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-04-02 15:42:51
 * @LastEditors: SHH
 * @LastEditTime: 2026-01-19 14:08:22
 * @FilePath: /speed-admin/src/stores/eventStore.ts
 * @Description: 基于 Pinia 的事件总线状态管理文件，用于实现应用内的全局事件通信机制。


 */
// src/stores/eventStore.ts
import { defineStore } from 'pinia'
//定义了事件类型的映射接口，支持任意字符串键名对应任意类型值
export interface Events {
  [key: string]: any
}

export const useEventStore = defineStore('eventStore', {
  state: () => ({
    subscriptions: new Map<keyof Events, Set<(payload: any) => void>>(),
  }),
  actions: {
    /**订阅事件
添加事件监听器
检查事件是否存在，不存在则创建新的 Set 集合
将回调函数添加到对应事件的回调集合中 
*/
    on<T extends keyof Events>(event: T, callback: (payload: Events[T]) => void) {
      if (!this.subscriptions.has(event)) {
        this.subscriptions.set(event, new Set())
      }
      this.subscriptions.get(event)!.add(callback)
    },
    /**取消订阅事件
删除事件监听器
从事件的回调集合中删除指定回调函数
如果集合为空则删除整个事件条目 */
    off<T extends keyof Events>(event: T, callback: (payload: Events[T]) => void) {
      if (this.subscriptions.has(event)) {
        this.subscriptions.get(event)!.delete(callback)
        if (this.subscriptions.get(event)!.size === 0) {
          this.subscriptions.delete(event)
        }
      }
    },
    /**触发事件
发送事件通知
遍历指定事件的所有回调函数并执行
支持传递负载数据 */
    emit<T extends keyof Events>(event: T, payload?: Events[T]) {
      if (this.subscriptions.has(event)) {
        this.subscriptions.get(event)!.forEach((callback) => {
          callback(payload)
        })
      }
    },
    /**清空所有事件
清空所有事件订阅关系 */
    clear() {
      this.subscriptions.clear()
    },
  },
})
