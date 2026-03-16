/*
 * @Author: shanhaihong
 * @LastEditors: SHH
 * @LastEditTime: 2026-01-14 11:03:51
 * @FilePath: /speed-admin/src/http/interface.ts
 * @Description:接口类型定义文件，用于定义 HTTP 请求响应的数据结构类型，提供 TypeScript 类型安全支持。
 * 1、类型安全: 提供完整的 TypeScript 类型定义
 * 2、复用性强: 基础接口可被扩展使用
 * 3、泛型支持: 灵活适配不同类型的数据结构
 * 4、分页优化: 专门的分页数据结构设计
 */
//
/**
 * @description:  定义基础响应结构 不包含data
 * @param code: 响应状态码
 * @param msg: 响应消息
 */
export interface Result {
  code: string
  msg: string
}
/**
 * @description:  请求响应参数 包含data
 * @extends 继承：扩展 Result 接口
 * @type 泛型支持: <T> 支持任意类型的数据
 * @param data: 具体的响应数据（类型由泛型 T 指定）
 */
export interface ResultData<T = any> extends Result {
  data: T
}
/**
 * @description:  定义分页响应数据结构
 * @type 泛型支持: <T> 支持任意类型的列表项
 * @param list: 数据列表
 * @param pageNum: 当前页码
 * @param pageSize: 每页大小
 * @param total: 总记录数
 */
// 分页响应参数
export interface ResPage<T> {
  list: T[]
  pageNum: number
  pageSize: number
  total: number
}
