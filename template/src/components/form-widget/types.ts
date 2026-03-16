// 定义选项类型
export type Option = Record<string, any> & {
  label?: string
  value?: string | number
}

// 定义选项方法返回类型
export interface OptionResponse {
  data: Option[]
}

// 定义基础属性接口
export interface BaseProps {
  /** 组件的标签 */
  label?: string
  /** 组件的值 */
  value?: any
  /** 组件的占位符 */
  placeholder?: string
}

// 定义带选项的属性接口
export interface OptionProps extends BaseProps {
  /** 组件的选项列表 */
  options?: Option[]
  /** 加载选项的方法 */
  optionMth?: (options?: any) => Promise<OptionResponse>
  /** 选项的键值配置 */
  optionKey?: {
    label: string
    value: string
  }
}

// 定义带多选的属性接口
export interface MultipleProps extends OptionProps {
  /** 是否为多选 */
  multiple?: boolean
  /** 是否显示全选框 */
  isCheckAll?: boolean
}

// 定义日期时间相关属性接口
export interface DateTimeProps extends BaseProps {
  /** 组件类型 */
  type?:
    | 'year'
    | 'years'
    | 'month'
    | 'months'
    | 'date'
    | 'dates'
    | 'datetime'
    | 'week'
    | 'datetimerange'
    | 'daterange'
    | 'monthrange'
    | 'yearrange'
  /** 时间格式 */
  format?: string
  /** 值格式 */
  valueFormat?: string
}
