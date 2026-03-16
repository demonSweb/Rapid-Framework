/*
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-01-07 16:39:15
 * @LastEditors: SHH
 * @LastEditTime: 2026-01-14 16:06:26
 * @FilePath: /rapid-framework/src/stores/user.ts
 * @Description:  基于 Pinia 的用户状态管理文件，主要负责处理用户的登录、登出、令牌管理和用户信息存储等功能。
 */
// import type { defs } from "@/api/base";
import { defineStore } from 'pinia'
import { PersistenceOptions } from 'pinia-plugin-persistedstate'

import { baseMods, type baseDefs } from '@/api'

/**
 * @description: 接口定义了用户状态结构，包含 token 和 userInfo 两个属性，分别用于存储用户的登录令牌和用户信息。
 */

interface UserState {
  token: string
  userInfo: baseDefs.LoggedUserVo | null
}
// interface LoginResult {
//   first?: string;
//   second?: string;
// }
export const useUserStore = defineStore('user', {
  state: (): UserState => ({
    token: '',
    userInfo: <baseDefs.LoggedUserVo | null>null,
  }),
  getters: {},
  actions: {
    // 存储token，设置用户令牌
    setToken(newToken: string) {
      this.token = newToken
    },
    //清除令牌并清理本地存储
    clearToken() {
      this.token = ''
      localStorage.clear()
      sessionStorage.clear()
    },
    // 存储userInfo，设置用户信息
    setUserInfo(userInfo: UserState['userInfo']) {
      this.userInfo = userInfo
    },
    //清除用户信息
    clearUserInfo() {
      this.userInfo = null
    },
    //登陆
    async login(loginForm: baseDefs.LoginDto) {
      try {
        const loginRes = await baseMods.system.login(loginForm)

        this.setToken(loginRes.data?.first ?? '')
        this.setUserInfo(loginRes.data?.second ?? null)

        return loginRes
      } catch (error: any) {
        return {
          code: error.code,
          success: false,
          message: error.message || '登录失败，请稍后重试',
        }
      }
    },

    //登出
    async logout() {
      try {
        await baseMods.system.logout
        this.clearToken()
        this.clearUserInfo()
      } catch (error) {
        console.error('登出失败:', error)
        return Promise.reject(error)
      }
    },
  },
  //数据持久化
  persist: {
    key: 'user-store', // 自定义 storage 中的 key
    storage: localStorage, // 自定义存储方式
    paths: ['token', 'userInfo'], // 指定哪些状态需要被持久化
  } as PersistenceOptions<UserState>,
})
