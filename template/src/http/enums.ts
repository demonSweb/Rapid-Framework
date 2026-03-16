/*
 * @Author: shanhaihong
 * @LastEditors: SHH
 * @LastEditTime: 2026-01-14 10:46:46
 * @FilePath: /speed-admin/src/http/enums.ts
 * @Description:枚举类型定义文件，用于定义 HTTP 请求相关的常量枚举，提供类型安全的请求配置选项。
 * 1、类型安全: 使用 TypeScript 枚举确保编译时类型检查
 * 2、代码可读性: 通过语义化的枚举名称提高代码可读性
 * 3、维护便利: 集中管理请求配置常量，便于统一维护
 * 4、减少错误: 避免字符串拼写错误导致的问题
 */

/**
 * @description： HTTP 请求方法
 */
export enum RequestEnum {
  GET = 'GET',
  POST = 'POST',
  PATCH = 'PATCH',
  PUT = 'PUT',
  DELETE = 'DELETE',
}

/**
 * @description：常用的 contentTyp 内容类型
 */
export enum ContentTypeEnum {
  // json
  JSON = 'application/json;charset=UTF-8',
  // text
  TEXT = 'text/plain;charset=UTF-8',
  // form-data 一般配合qs
  FORM_URLENCODED = 'application/x-www-form-urlencoded;charset=UTF-8',
  // form-data 上传
  FORM_DATA = 'multipart/form-data;charset=UTF-8',
}
