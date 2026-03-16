export class OssApiControllerPair1init {
  /** 上传任务id */
  first?: string = undefined

  /** 文件对象key */
  second?: string = undefined
}

export class OssFileEntry {
  /** 字节大小 */
  bytes?: number = undefined

  /** 创建时间 */
  createdAt?: string = undefined

  /** 名称 */
  name?: string = undefined

  /** 路径 */
  path?: string = undefined

  /** 大小描述 */
  size?: string = undefined

  /** 后缀 */
  suffix?: string = undefined
}

export class PartTag {
  /** etag */
  etag?: string = undefined

  /** partNumber */
  partNumber?: number = undefined
}

export class PartTagView {
  /** etag */
  etag?: string = undefined

  /** lastModified */
  lastModified?: string = undefined

  /** partNumber */
  partNumber?: number = undefined

  /** size */
  size?: number = undefined
}

export class RestResponse<T0> {
  /** 响应码 */
  code?: number = undefined

  /** 业务数据 */
  data?: T0 = undefined

  /** 开发调试消息 */
  developerMessage?: string = undefined

  /** 业务消息 */
  message?: string = undefined
}
