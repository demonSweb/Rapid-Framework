/*
 * @Author: SHH
 * @email: 3045755645@qq.com
 * @LastEditors: SHH
 * @LastEditTime: 2026-01-14 15:45:47
 * @Description: 获取环境变量的Hook，用于统一管理和获取应用的环境变量配置，整合了 Vite 的内置环境变量和自定义导出的环境变量。
 * @FilePath: /rapid-framework/src/hooks/useEnv/index.ts
 */

import * as systemConfig from '@/config/index'

/**
 * @description: 获取环境变量
 * @param  泛型约束: <K extends keyof typeof systemConfig> 确保键名存在于配置中
 * 1、无参数时返回完整配置对象
 * 2、有参数时返回指定键的值
 * 3、不存在时返回 null
 */
export const useEnv = <K extends keyof typeof systemConfig>(
  key?: K
): typeof systemConfig | (typeof systemConfig)[K] | null => {
  if (!key) return systemConfig
  return systemConfig[key] || null
}
