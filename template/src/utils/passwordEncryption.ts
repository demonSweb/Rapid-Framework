/*
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-01-06 11:20:06
 * @LastEditors: SHH
 * @LastEditTime: 2026-01-14 16:25:10
 * @FilePath: /speed-admin/src/utils/password-encryption.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: 密码加密工具类
 */
import * as gm from 'sm-crypto'
// 专门用于处理前端密码和验证码的国密算法加密，国密算法：采用中国国家标准的加密算法，符合国内安全合规要求
const SM2 = gm.sm2
const SM3 = gm.sm3
export function passwordEncryption(data: string, key: string) {
  // 偏方：在所有加密前的内容加字符“0”，用以解决无法加密空字符的问题
  data = SM2.doEncrypt(data ? '0' + data : '0', key)
  return data
}

export function captchaEncryption(data: string) {
  // 偏方：在所有加密前的内容加字符“0”，用以解决无法加密空字符的问题
  data = SM3(data)
  return data
}
