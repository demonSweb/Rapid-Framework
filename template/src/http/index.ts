/*
 * @Author: shanhaihong
 * @LastEditors: SHH
 * @LastEditTime: 2026-03-12 11:00:19
 * @FilePath: /rapid-framework/src/http/index.ts
 * @Description:HTTP 请求封装类，基于 Axios 实现了一个完整的请求管理解决方案，集成了请求/响应拦截、错误处理、Token 管理等功能。
 * 1、单例模式: 通过 new Http() 创建单个实例
 * 2、TypeScript 支持: 完整的类型定义
 * 3、状态管理集成: 与 Pinia 用户存储集成
 * 4、路由控制: 自动处理登录跳转
 * 5、灵活配置: 支持自定义请求配置参数
 */
/**
 * 1. AxiosInstance
 * 表示axios请求的配置选项，包括URL、方法、头部、参数等。
 * 2. AxiosRequestConfig
 * 表示一个axios实例的类型，可以用于创建自定义配置的axios实例。
 * 3. AxiosResponse
 * 表示axios响应的数据结构，包括状态码、响应头和响应数据。
 * 4. AxiosError
 * 表示axios请求发生错误时的错误对象，包括错误消息、请求配置和响应信息（如果有）。
 * 注意：如果没有跟类型，ts也会自动推到成相应类型。可以不写，但不能错写。
 */
// import { useEventBus } from "@/hooks/use-event-bus";
import Axios, { AxiosError, AxiosInstance, AxiosRequestConfig, CustomParamsSerializer } from 'axios'
import { ElMessage, ElMessageBox } from 'element-plus'
import { stringify } from 'qs'

import {
  CANCEL_REPEAT,
  RE_LOGIN,
  HAS_LOADING,
  LOGIN_URL,
  MESSAGE_DURATION,
  OVERDUE_CODE,
  SUCCESS_CODE,
  TIME_OUT,
  TOKEN_NAME,
} from '@/config'
// import { useEnv } from '@/hooks/useEnv'
import router from '@/router'
import { useUserStore } from '@/stores/userStore.'
import { hideFullScreenLoading, showFullScreenLoading } from '@/components/loading/fullScreen.js'

import { AxiosCanceler } from './axiosCancel'
import { checkStatus } from './checkStatus'
import { ResultData } from './interface'
import { PureHttpResponse, RequestConfig, RequestMethods } from './types'
console.log((window as any).__APP_CONFIG__?.API_BASE_URL)
let isReloginShow = false

const axiosCanceler = new AxiosCanceler()

const defaultConfig: AxiosRequestConfig = {
  // 请求超时时间
  timeout: Number(TIME_OUT) || 3000,
  // 默认地址请求地址，可在 .env.** 文件中修改
  baseURL: (window as any).__APP_CONFIG__?.API_BASE_URL || './',
  headers: {},
  // 跨域时候允许携带凭证
  withCredentials: true,
  paramsSerializer: {
    serialize: stringify as unknown as CustomParamsSerializer,
  },
}

class Http {
  constructor() {
    //请求拦截
    this.httpInterceptorsRequest()
    //响应拦截
    this.httpInterceptorsResponse()
  }

  /** 初始化配置对象 */
  private static initConfig: RequestConfig = {}

  /** 保存当前Axios实例对象 */
  private static axiosInstance: AxiosInstance = Axios.create(defaultConfig)

  /** 请求拦截
   * 1、Token 注入: 自动添加认证 Token
   * 2、加载动画: 控制全屏加载状态显示
   * 3、重复请求取消: 防止重复提交（通过 AxiosCanceler）
   **/
  private httpInterceptorsRequest(): void {
    Http.axiosInstance.interceptors.request.use(
      async (config: any) => {
        // // 如果有 bypassInterceptors 标识，直接跳过拦截器处理
        // if (config.bypassInterceptors) {
        //   return config;
        // }
        const userStore = useUserStore()
        // if (typeof config.beforeRequestCallback === 'function') {
        //   config.beforeRequestCallback(config)
        //   return config
        // }
        // if (Http.initConfig.beforeRequestCallback) {
        //   Http.initConfig.beforeRequestCallback(config)
        //   return config
        // }
        // return new Promise((resolve) => {
        //   if (userStore.token) {
        //     if (config.headers) {
        //       config.headers[TOKEN_NAME] = userStore.token
        //     } else {
        //       config.headers = {
        //         [TOKEN_NAME]: userStore.token
        //       }
        //     }
        //   }
        //   resolve(config)
        // })

        // 默认当前请求需要显示loading，在 api 服务中通过指定的第三个参数: { noLoading: false } 来控制
        config.loading ??= HAS_LOADING
        if (config.loading) {
          showFullScreenLoading()
        }
        // 默认当前请求取消重复请求，在 api 服务中通过指定的第四个的参数: { cancel: false } 来控制不取消
        config.cancel ??= CANCEL_REPEAT
        if (config.cancel) {
          axiosCanceler.addPending(config)
        }

        if (config.headers && typeof config.headers.set === 'function') {
          config.headers.set(TOKEN_NAME, userStore.token)
        }

        return config
      },
      (error) => {
        return Promise.reject(error)
      }
    )
  }

  /** 响应拦截
   * 1、成功处理: 检查响应状态码，成功时返回数据
   * 2、错误处理:
   *    会话过期（401）处理：弹窗提示重新登录
   *    其他错误码：调用 checkStatus 处理
   * 3、清理工作: 移除待处理请求、隐藏加载动画
   **/
  private httpInterceptorsResponse(): void {
    const instance = Http.axiosInstance
    instance.interceptors.response.use(
      async (response: PureHttpResponse) => {
        const { data, config } = response
        const userStore = useUserStore()
        axiosCanceler.removePending(config)
        if (config.loading) {
          hideFullScreenLoading()
        }
        // 如果有 bypassInterceptors 标识，直接返回响应，不经过拦截器处理
        if (response.config.bypassInterceptors) {
          return response
        }
        if (SUCCESS_CODE === data.code) {
          // const eventBus = useEventBus();
          // eventBus.emit("router:replace", LOGIN_URL);
          return Promise.resolve(data)
        }
        if (data.code && data.code !== SUCCESS_CODE && !config.disabledMessage) {
          if (data.code === OVERDUE_CODE) {
            //401会话过期
            if (RE_LOGIN) {
              if (!isReloginShow) {
                isReloginShow = true
                ElMessageBox.confirm('登录状态已过期，您可以继续留在该页面，或者重新登录', '系统提示', {
                  confirmButtonText: '重新登录',
                  cancelButtonText: '取消',
                  type: 'warning',
                })
                  .then(async () => {
                    isReloginShow = false
                    await userStore.logout().then(() => {
                      router.replace(LOGIN_URL)

                      ElMessage.success('退出登录成功！')
                    })
                  })
                  .catch(() => {
                    isReloginShow = false
                  })
              }
            } else {
              ElMessage({
                type: 'error',
                grouping: true, //合并内容相同的消息
                message: data.msg || '登录状态已过期',
                duration: MESSAGE_DURATION, //显示时间，单位为毫秒。 设为 0 则不会自动关闭
              })
              await userStore.logout().then(() => {
                router.replace(LOGIN_URL)
              })
            }
            return Promise.reject(data)
          } else {
            checkStatus(data.code, data.message)
          }

          // switch (data.code) {
          //   case BAD_REQUEST_CODE: //400请求参数错误
          //   case NOT_ACCEPTABLE_CODE: // 未被接受
          //   case METHOD_ALLOWED_CODE: //405请求方法不支持
          //   case ERROR_CODE: //500系统错误
          //   case BAD_GATEWAY_CODE: //502网关错误
          //   case SERVICE_UN_CODE: //503服务不可用
          //     ElMessage({
          //       type: "error",
          //       message: data.message,
          //       grouping: true,
          //       duration: MESSAGE_DURATION,
          //     });

          //     return Promise.reject(data);
          //   case OVERDUE_CODE: //401会话过期
          //     if (RE_LOGIN) {
          //       if (!isReloginShow) {
          //         isReloginShow = true;
          //         ElMessageBox.confirm(
          //           "登录状态已过期，您可以继续留在该页面，或者重新登录",
          //           "系统提示",
          //           {
          //             confirmButtonText: "重新登录",
          //             cancelButtonText: "取消",
          //             type: "warning",
          //           },
          //         )
          //           .then(async () => {
          //             isReloginShow = false;
          //             await userStore.logout().then(() => {
          //               router.replace(LOGIN_URL);

          //               ElMessage.success("退出登录成功！");
          //             });
          //           })
          //           .catch(() => {
          //             isReloginShow = false;
          //           });
          //       }
          //     } else {
          //       ElMessage({
          //         type: "error",
          //         grouping: true, //合并内容相同的消息
          //         message: data.msg || "登录状态已过期",
          //         duration: MESSAGE_DURATION, //显示时间，单位为毫秒。 设为 0 则不会自动关闭
          //       });
          //       await userStore.logout().then(() => {
          //         router.replace(LOGIN_URL);
          //       });
          //     }
          //     return Promise.reject(data);
          //   case NO_PERMISSION_CODE: //403无接口权限
          //     ElMessage({
          //       type: "warning",
          //       message: data.message,
          //       grouping: true,
          //       duration: MESSAGE_DURATION,
          //     });
          //     router.replace("/401Page");
          //     return Promise.reject(data);
          //   case NO_CODE: //404找不到接口
          //     ElMessage({
          //       message: "找不到该接口",
          //       type: "error",
          //       grouping: true,
          //       duration: MESSAGE_DURATION,
          //     });
          //     return Promise.reject(data);
          //   default:
          //     ElMessage({
          //       message: "系统未知错误，请反馈给管理员",
          //       type: "warning",
          //       grouping: true,
          //       duration: MESSAGE_DURATION,
          //     });
          //     return Promise.reject(data);
          // }
        }

        // const $config = response.config
        // if (typeof $config.beforeResponseCallback === 'function') {
        //   $config.beforeResponseCallback(response)
        //   return response.data
        // }
        // if (Http.initConfig.beforeResponseCallback) {
        //   Http.initConfig.beforeResponseCallback(response)
        //   return response.data
        // }
      },
      (error: AxiosError) => {
        // 如果有 bypassInterceptors 标识，直接返回错误，不经过拦截器处理
        if (error.config && (error.config as any).bypassInterceptors) {
          return Promise.reject(error)
        }
        const { response } = error
        hideFullScreenLoading()

        // 请求超时 && 网络错误单独判断，没有 response
        if (error.message.indexOf('timeout') !== -1)
          ElMessage({
            type: 'error',
            message: '请求超时！请您稍后重试',
            grouping: true, //合并内容相同的消息
            repeatNum: 2, //消息重复次数
            duration: MESSAGE_DURATION, //显示时间，单位为毫秒。 设为 0 则不会自动关闭
          })
        if (error.message.indexOf('canceled') !== -1)
          ElMessage({
            type: 'error',
            message: '请求已取消！请您稍后重试',
            grouping: true, //合并内容相同的消息
            repeatNum: 2, //消息重复次数
            duration: MESSAGE_DURATION, //显示时间，单位为毫秒。 设为 0 则不会自动关闭
          })
        if (error.message.indexOf('Network Error') !== -1)
          ElMessage({
            type: 'error',
            message: '网络错误！请您稍后重试',
            grouping: true, //合并内容相同的消息
            repeatNum: 2, //消息重复次数
            duration: MESSAGE_DURATION, //显示时间，单位为毫秒。 设为 0 则不会自动关闭
          })
        // if (error.message.indexOf("404") !== -1)
        //   ElMessage({
        //     type: "error",
        //     message: "找不到该接口！",
        //     grouping: true, //合并内容相同的消息
        //     repeatNum: 2, //消息重复次数
        //     duration: MESSAGE_DURATION, //显示时间，单位为毫秒。 设为 0 则不会自动关闭
        //   });
        // if (error.message.indexOf("Request failed with status code") !== -1)
        //   ElMessage({
        //     type: "error",
        //     message:
        //       "系统接口" +
        //       error.message.substr(error.message.length - 3) +
        //       "异常",
        //     grouping: true, //合并内容相同的消息
        //     repeatNum: 2, //消息重复次数
        //     duration: MESSAGE_DURATION, //显示时间，单位为毫秒。 设为 0 则不会自动关闭
        //   });
        // 根据服务器响应的错误状态码，做不同的处理
        if (response) checkStatus(response.status)
        // 服务器结果都没有返回(可能服务器错误可能客户端断网)，断网处理:可以跳转到断网页面
        if (!window.navigator.onLine) router.replace('/500')
        // error.config && removePending(JSON.stringify(response.config));
        // isLoading && closeLoading() // 关闭loading
        return Promise.reject(error)
      }
    )
  }

  /** 通用请求函数 */
  public request<T>(
    method: RequestMethods,
    url: string,
    param?: AxiosRequestConfig,
    axiosConfig?: RequestConfig
  ): Promise<T> {
    const config = {
      method,
      url,
      ...param,
      ...axiosConfig,
      timeout: axiosConfig?.timeout || Number(TIME_OUT),
    } as RequestConfig
    // 单独处理自定义请求/响应回掉
    return Http.axiosInstance.request(config)
  }
  /** 常用请求方法 */
  // GET 请求
  get<T>(url: string, params?: object, _object: RequestConfig = {}): Promise<ResultData<T>> {
    return Http.axiosInstance.get(url, { params, timeout: _object.timeout || Number(TIME_OUT), ..._object })
  }
  // POST 请求
  post<T>(url: string, params?: object | string, _object: RequestConfig = {}): Promise<ResultData<T>> {
    return Http.axiosInstance.post(url, params, {
      ..._object,
      timeout: _object.timeout ?? Number(TIME_OUT),
    })
  }
  //PUT 请求
  put<T>(url: string, params?: object, _object: RequestConfig = {}): Promise<ResultData<T>> {
    return Http.axiosInstance.put(url, params, {
      ..._object,
      timeout: _object.timeout ?? Number(TIME_OUT),
    })
  }
  // DELETE 请求
  delete<T>(url: string, params?: any, _object: RequestConfig = {}): Promise<ResultData<T>> {
    return Http.axiosInstance.delete(url, { params, ..._object })
  }
  //文件下载方法
  download(
    url: string,
    params?: object,
    _object: RequestConfig = {},
    responseType: 'blob' | 'arraybuffer' = 'arraybuffer'
  ): Promise<Blob> {
    return new Promise((resolve, reject) => {
      Http.axiosInstance
        .get(url, {
          params,
          ..._object,
          responseType, //blob arraybuffer
          timeout: _object.timeout ?? Number(TIME_OUT),
          // 添加特殊标识，用于在拦截器中识别并跳过处理
          bypassInterceptors: true,
        })
        .then((response) => {
          // 直接返回 response.data（Blob对象），不经过拦截器的处理
          resolve(response.data)
        })
        .catch((error) => {
          reject(error)
        })
    })
  }
}

export const http = new Http()
export const download = http.download
