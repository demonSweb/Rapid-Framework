/*
 * @Author: your name
 * @Date: 2025-07-08 15:00:00
 * @Description: 全局类型声明
 */

// <reference path="./index.ts" />

export { }

declare global {
  namespace Menu {
    interface MenuOptions {
      path: string
      name?: string
      component: () => Promise<any>
      meta?: {
        title: string
        isHide: boolean
        icon?: string
        isLink?: string
        isFull?: boolean
        isAffix?: boolean
        isKeepAlive?: boolean

        // 添加自定义属性
        type?: {
          value: string;
          label: string;
        };
        permit?: string;
        buttons?: Array<{
          title: string;
          type: {
            value: string;
            label: string;
          };
          permit?: string;
        }>;
        [key: string]: any; // 支持其他动态属性
      }
      redirect?: string
      children?: Menu.MenuOptions[]







    }
  }
}
