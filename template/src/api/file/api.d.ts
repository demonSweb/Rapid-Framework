type ObjectMap<Key extends string | number | symbol, Value> = {
  [key in Key]: Value
}

declare namespace defs {
  export namespace file {
    export class OssApiControllerPair1init {
      /** 上传任务id */
      first?: string

      /** 文件对象key */
      second?: string
    }

    export class OssFileEntry {
      /** 字节大小 */
      bytes?: number

      /** 创建时间 */
      createdAt?: string

      /** 名称 */
      name?: string

      /** 路径 */
      path?: string

      /** 大小描述 */
      size?: string

      /** 后缀 */
      suffix?: string
    }

    export class PartTag {
      /** etag */
      etag?: string

      /** partNumber */
      partNumber?: number
    }

    export class PartTagView {
      /** etag */
      etag?: string

      /** lastModified */
      lastModified?: string

      /** partNumber */
      partNumber?: number

      /** size */
      size?: number
    }

    export class RestResponse<T0> {
      /** 响应码 */
      code?: number

      /** 业务数据 */
      data: T0

      /** 开发调试消息 */
      developerMessage?: string

      /** 业务消息 */
      message?: string
    }
  }
}
