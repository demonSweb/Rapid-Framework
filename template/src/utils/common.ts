/*
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-07-08 16:04:06
 * @LastEditors: SHH
 * @LastEditTime: 2026-01-19 15:38:09
 * @FilePath: /rapid-framework/src/utils/common.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
// import Clipboard from 'clipboard'

// 如果项目中有定义 Menu 命名空间类型，请确保已正确引入
// 或者添加临时类型定义解决报错
// declare global {
//     namespace Menu {
//         interface MenuOptions {
//             children?: MenuOptions[];
//             [key: string]: any;
//         }
//     }
// }

export function copyToClipboard(
  content: string,
  clickEvent: MouseEvent,
  $message: {
    success(msg: string): void
    error(msg: string): void
  },
  successMsg: string,
  errorMsg: string
): void {
  // const clipboard = new Clipboard(clickEvent.target as Element, {
  //   text: () => content,
  // })
  // clipboard.on('success', () => {
  //   $message.success(successMsg)
  //   clipboard.destroy()
  // })
  // clipboard.on('error', () => {
  //   $message.error(errorMsg)
  //   clipboard.destroy()
  // })
}
export const generateId = function (): number {
  return Math.floor(Math.random() * 100000 + Math.random() * 20000 + Math.random() * 5000)
}
export const isNull = function (value: any) {
  return value === null || value === undefined
}
export const evalFn = function (fn: any, DSV = null, VFR = null) {
  const f = new Function('DSV', 'VFR', 'return ' + fn)
  return f(DSV, VFR)
}

export const isNotNull = function (value: any) {
  return value !== null && value !== undefined
}

export const isEmptyStr = function (str: any) {
  //return (str === undefined) || (!str) || (!/[^\s]/.test(str));
  return str === undefined || (!str && str !== 0 && str !== '0') || !/[^\s]/.test(str)
}

export const deepClone = function <T>(origin: T): T {
  if (origin === undefined) {
    return undefined as unknown as T
  }
  return JSON.parse(JSON.stringify(origin))
}

export const addWindowResizeHandler = function (handler: () => void): void {
  const oldHandler = window.onresize
  if (typeof window.onresize !== 'function') {
    window.onresize = handler
  } else {
    window.onresize = function (event: Event) {
      // if (oldHandler) {
      //     oldHandler(event);
      // }
      handler()
    }
  }
}
