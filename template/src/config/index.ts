/*
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-01-02 18:29:07
 * @LastEditors: SHH 3045755645@qq.com
 * @LastEditTime: 2026-01-06 17:39:40
 * @FilePath: /speed-admin2/src/config/index.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
// interface AppConfig {
//   API_BASE_URL: string
//   // 其他配置项类型
// }

// export const appConfig: AppConfig = (window as any).__APP_CONFIG__ || {
//   API_BASE_URL: './'
// }







// =====================全局默认配置项=====================
//  全局默认配置项
export const proName: string = '水电站地质灾害综合管理平台'
// # 系统简称
export const VITE_SYSTEM_SHORT_NAME = 'Rapid Framework'
// # 系统名称
export const VITE_SYSTEM_NAME = 'Rapid Framework 快速框架'
// # 浏览器显示名
export const VITE_BROWSER_TITLE = 'Rapid Framework'
// 布局模式 (水平布局：horizontal | 垂直布局：vertical | 左右分栏：leftColumns | 上下分栏：topColumns)
export type LayoutType = 'horizontal' | 'vertical' | 'leftColumns' | 'topColumns'
// 登录验证码模式 (纯账号密码：password | 图形验证码：captcha | 行为验证码：behavior | 短信验证码：sms(未完善)) | 双重验证码：2fa(未完善))
export type LoginVerType = 'password' | 'captcha' | 'behavior' | 'sms' | '2fa'
// =====================配置项=====================
// 布局配置
export const LAYOUT_TYPE: LayoutType = 'horizontal'
// 登录验证码类型
export const LOGIN_VER_TYPE: LoginVerType = 'captcha'
// 首页地址（默认）
export const HOME_URL: string = '/home'
// 登录页地址（默认）
export const LOGIN_URL: string = '/login'
// 默认主题颜色
export const DEFAULT_PRIMARY_COLOR: string = '#156ffc'
//开启灰色模式
export const GREY_THEME: boolean = false
//暗黑模式 dark/亮白模式 light
export const THEME_MODEL: string = 'light'

// 路由白名单地址:不经过token校验的路由（本地存在的路由 staticRouter.ts 中）
export const ROUTER_WHITE_LIST: string[] = [LOGIN_URL, '/register', '/404', '/noPermission', '/500', '/403']
// token名称
export const TOKEN_NAME: string = 'X-AUTH-TOKEN'
// 提示消息框消失时间
export const MESSAGE_DURATION: number = 3000
// 接口请求超时时间
export const TIME_OUT: number = 5000
// 是否开启全局请求loading层效果
export const HAS_LOADING: boolean = true
// 是否需要取消重复请求
export const CANCEL_REPEAT: boolean = true
// 401是否显示自动重新登录框
export const RE_LOGIN: boolean = true
// # 路由模式
// # Optional: hash | history
export const VITE_ROUTER_MODE = 'history'



// ============ 请求错误码 ============
// 操作正常
export const SUCCESS_CODE: number = 200
// 会话过期
export const OVERDUE_CODE: number = 401
// 系统错误
export const ERROR_CODE: number = 500
// 请求参数错误
export const BAD_REQUEST_CODE: number = 400
// 无接口权限
export const NO_PERMISSION_CODE: number = 403
// 找不到接口
export const NO_CODE: number = 404
// 请求方法不支持
export const METHOD_ALLOWED_CODE: number = 405
// 未被接受
export const NOT_ACCEPTABLE_CODE: number = 406
// 网关错误
export const BAD_GATEWAY_CODE: number = 502
// 服务不可用
export const SERVICE_UN_CODE: number = 503
// 网关超时
export const GATEWAY_TIMEOUT_CODE: number = 504



// ============项目环境变量==================
// 自动打开浏览器
export const VITE_OPEN: boolean = true
//  公共基础路径
export const VITE_PUBLIC_PATH: string = './'
//  port 端口号
export const VITE_PORT: number = 8888
// 导出文件名
export const VITE_GLOB_CONFIG_FILE_NAME: string = '_app.config.js'
// 导出window变量名
export const VITE_GLOB_EXPORT_CONFIG_NAME: string = '__APP__CONFIG'
// 普通变量前缀
export const VITE_GLOB_ENV_PREFIX: string = 'VITE_'
// 导出变量前缀
export const VITE_GLOB_EXPORT_PREFIX: string = 'APP_'
// 代理标识
export const VITE_PROXY_PATH: string = '/demo'
// 代理地址
export const VITE_PROXY: string = 'http://192.168.137.1:15432'
// 打包路径
export const VITE_OUTPUT_DIR: string = 'dist'
// 打包删除console
export const VITE_DROP_CONSOLE: boolean = false
// 打包删除console
export const VITE_DROP_DEBUGGER: boolean = true
//   预览端口
export const VITE_PREVIEW_PORT: number = 4173
//  打包输出目录
export const VITE_BUILD_DIR: string = 'dist'

// 布局配置说明
export const LAYOUT_MAP = {
  // 经典布局：左侧菜单 + 顶部导航
  classic: {
    showAside: true,
    showHeader: true,
    showTags: true,
    fixedHeader: true,
    showLogo: true,
  },
  // 顶部左侧布局：顶部导航 + 左侧菜单
  topLeft: {
    showAside: true,
    showHeader: true,
    showTags: true,
    fixedHeader: true,
    showLogo: true,
  },
  // 顶部布局：顶部导航
  top: {
    showAside: false,
    showHeader: true,
    showTags: true,
    fixedHeader: true,
    showLogo: true,
  },
  // 切割菜单：顶部一级菜单 + 左侧子菜单
  cutMenu: {
    showAside: true,
    showHeader: true,
    showTags: true,
    fixedHeader: true,
    showLogo: true,
  },
} as const
