/*
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-01-07 10:46:26
 * @LastEditors: SHH
 * @LastEditTime: 2026-01-14 11:15:44
 * @FilePath: /rapid-framework/src/http/axios-cancel.ts
 * @Description: 请求取消机制，用于管理 HTTP 请求的生命周期，避免重复请求和内存泄漏。
 * 1、防止重复请求: 相同参数的请求不会同时发起
 * 2、资源管理: 自动清理未完成的请求，释放内存
 * 3、统一控制: 提供批量取消机制
 */
import { stringify } from 'qs'

import { RequestConfig } from './types'

// 声明一个 Map 用于存储每个请求的标识 和 取消函数
const pendingMap = new Map<string, AbortController>()

// 将请求配置序列化为唯一标识符，包含方法、URL、数据参数和查询参数
export const getPendingUrl = (config: RequestConfig) =>
  [config.method, config.url, stringify(config.data), stringify(config.params)].join('&')

export class AxiosCanceler {
  /**
   * @description: 添加请求
   * @param {Object} config
   * @return void
   */
  /**
   * @description: 添加新请求到待处理队列
   * @param {Object} config
   */
  addPending(config: RequestConfig) {
    // 在请求开始前，对之前的请求做检查取消操作，先移除已存在的相同请求
    this.removePending(config)
    const url = getPendingUrl(config)
    const controller = new AbortController()
    config.signal = controller.signal
    pendingMap.set(url, controller)
  }

  /**
   * @description: 移除指定请求
   * @param {Object} config
   */
  removePending(config: RequestConfig) {
    const url = getPendingUrl(config)
    //根据 URL 标识查找并执行取消操作
    // 如果在 pending 中存在当前请求标识，需要取消当前请求
    const controller = pendingMap.get(url)
    if (controller) {
      controller.abort()
    }
  }

  /**
   * @description: 空所有待处理请求
   */
  removeAllPending() {
    pendingMap.forEach((controller) => {
      if (controller) {
        controller.abort()
      }
    })
    pendingMap.clear()
  }
}
