/*
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-05-09 13:39:59
 * @LastEditors: SHH
 * @LastEditTime: 2026-03-11 18:48:05
 * @FilePath: /rapid-framework/.prettierrc.cjs
 * @Description: 统一 Prettier 配置文件
 */

module.exports = {
  // 通用格式化规则
  semi: false, // 不使用分号
  singleQuote: true, // 使用单引号
  trailingComma: 'es5', // ES5 风格尾随逗号 'all'
  arrowParens: 'always', // 箭头函数总是带括号
  printWidth: 120, // 提高每行最大字符数，提高可读性
  tabWidth: 2, // 缩进宽度为 2 个空格
  useTabs: false, // 使用空格缩进
  endOfLine: 'auto', // 自动检测平台换行符
  // HTML/Vue 相关配置
  htmlWhitespaceSensitivity: 'ignore', // 忽略 HTML 模板中的空格敏感
  vueIndentScriptAndStyle: false, // Vue 文件中 script/style 不缩进
  embeddedLanguageFormatting: 'auto', // 自动格式化嵌入语言（如模板中的表达式）
  // JSON/YAML 等配置文件
  proseWrap: 'preserve', // 保留原始段落换行
  // JSX 控制（若不需要可关闭）
  jsxSingleQuote: false, // JSX 使用双引号
  // SCSS/Element Plus 样式格式化
  bracketSpacing: true,
}
