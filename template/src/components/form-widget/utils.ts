import type { Option, OptionResponse } from './types'

/**
 * 加载选项
 * @param optionMth 加载选项的方法
 * @param options 静态选项列表
 * @returns 加载后的选项列表
 */
export const loadOptions = async (
  optionMth: ((options?: any) => Promise<OptionResponse>) | undefined,
  options: Option[]
): Promise<Option[]> => {
  if (optionMth) {
    try {
      const res = await optionMth()
      if (res && Array.isArray(res.data)) {
        // 过滤掉无效的选项，确保所有项都是有效的对象
        return res.data.filter((item) => item && typeof item === 'object')
      }
    } catch (error) {
      console.error('Failed to load options:', error)
    }
    return []
  } else {
    // 过滤掉无效的选项，确保所有项都是有效的对象
    return Array.isArray(options) ? options.filter((item) => item && typeof item === 'object') : []
  }
}

/**
 * 获取选项的标签
 * @param item 选项对象
 * @param labelKey 标签键
 * @returns 选项标签
 */
export const getOptionLabel = (item: Option, labelKey: string): string => {
  if (!item) return ''
  return item[labelKey] ?? ''
}

/**
 * 获取选项的值
 * @param item 选项对象
 * @param valueKey 值键
 * @returns 选项值
 */
export const getOptionValue = (item: Option, valueKey: string): string | number => {
  if (!item) return ''
  if (valueKey === undefined) return ''
  const value = item[valueKey]
  return value !== undefined ? value : ''
}

/**
 * 处理选项变化
 * @param value 选择的值
 * @param optionsList 选项列表
 * @param valueKey 值键
 * @param multiple 是否为多选
 * @returns 选中的选项对象或对象数组
 */
export const handleOptionChange = (value: any, optionsList: Option[], valueKey: string, multiple: boolean) => {
  if (multiple && Array.isArray(value)) {
    // 多选模式：找到所有选中的选项对象
    return optionsList.filter((item) => value.includes(getOptionValue(item, valueKey)))
  } else if (value !== undefined) {
    // 单选模式：找到对应的选项对象
    return optionsList.find((item) => getOptionValue(item, valueKey) === value)
  }
  return undefined
}

/**
 * 动态计算占位符
 * @param placeholder 自定义占位符
 * @param label 组件标签
 * @param type 组件类型
 * @returns 占位符文本
 */
export const getPlaceholder = (
  placeholder: string | undefined,
  label: string | undefined,
  type: string = 'input'
): string => {
  if (placeholder) return placeholder
  const prefix = type === 'input' ? '请输入' : '请选择'
  return `${prefix}${label || ''}`
}
