/*
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-03-31 16:02:19
 * @LastEditors: SHH
 * @LastEditTime: 2026-01-14 11:14:33
 * @FilePath: /speed-admin/src/http/types.d.ts
 * @Description: 类型定义文件，用于定义 HTTP 请求相关的 TypeScript 类型和扩展 Axios 类型，提供完整的类型安全支持。
 */
import { AxiosRequestConfig, AxiosResponse, Method, AxiosRequestHeaders } from 'axios'
// 扩展 AxiosRequestConfig 类型
declare module 'axios' {
  interface AxiosRequestConfig {
    bypassInterceptors?: boolean
  }
}
/**
 * @description:  从 Axios 的 Method 类型中提取常用的请求方法，只允许特定的 HTTP 方法
 */
export type RequestMethods = Extract<Method, 'get' | 'post' | 'put' | 'delete' | 'patch' | 'option' | 'head'>
/**
 * @description:
 * @extends 继承: 扩展 AxiosResponse 接口
 */
export interface PureHttpResponse extends AxiosResponse {
  config: RequestConfig & { headers: AxiosRequestHeaders }
}
/**
 * @description:  扩展 AxiosRequestConfig，增加业务相关的配置项：
 * @extends 继承: 扩展 AxiosResponse 接口
 */
export interface RequestConfig extends AxiosRequestConfig {
  // 可选属性 loading，类型为 boolean，用于指示是否显示加载状态
  loading?: boolean
  // 可选属性 timeout，类型为 number，用于设置请求超时时间
  timeout?: number
  // 可选属性 cancel，类型为 boolean，用于指示是否取消请求
  cancel?: boolean
  //这个函数在请求发送前被调用，它接受一个 RequestConfig 类型的参数，并且没有返回值。这个函数可以用于在请求发送前修改请求配置。
  beforeRequestCallback?: (request: RequestConfig) => void
  //这个函数在收到响应后被调用，它接受一个 PureHttpResponse 类型的参数，并且没有返回值。这个函数可以用于在收到响应后处理响应数据。
  beforeResponseCallback?: (response: PureHttpResponse) => void
  //是否禁用错误消息
  disabledMessage?: boolean
}
/**
 * @description: 定义 Http 类的接口规范，包含各种请求方法的类型签名。
 */
export default class Http {
  request<T>(method: RequestMethods, url: string, param?: AxiosRequestConfig, axiosConfig?: RequestConfig): Promise<T>

  post<T, P>(url: string, params?: T, config?: RequestConfig): Promise<P>

  get<T, P>(url: string, params?: T, config?: RequestConfig): Promise<P>
}
