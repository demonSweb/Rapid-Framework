<!--
 * @Author: SHH
 * @email: 3045755645@qq.com
 * @LastEditors: SHH
 * @LastEditTime: 2026-03-02 18:31:22
 * @Description: 选择器组件
 * @FilePath: /rapid-framework/src/components/FormWidget/select.vue
-->

<template>
  <el-cascader
    :options="optionsList"
    :model-value="localValue"
    :props="objProps"
    @change="handleChange"
    @blur="handleBlur"
    @focus="handleFocus"
  />
</template>

<script lang="ts" setup>
import { ref, watch, computed, onMounted } from 'vue'

import type { CheckboxValueType } from 'element-plus'

/**
 * 选择器组件
 * @description 基于 Element Plus 的选择器组件，支持动态加载选项和本地状态管理
 */

// 定义选项类型
type Option = Record<string, any> & {
  label?: string
  value?: string | number
}

// 定义选项方法返回类型
interface OptionResponse {
  data: Option[]
}

// 接收父组件传入的属性
interface Props {
  /** 选择器的标签 */
  label?: string
  /** 选择器的占位符 */
  placeholder?: string
  /** 选择器的值 */
  value?: string | number | (string | number)[]
  /** 选择器的选项列表 */
  options?: Option[]
  /** 加载选项的方法 */
  optionMth?: (options?: any) => Promise<OptionResponse>
  /** 选项的键值配置 */
  optionKey?: {
    label: string
    value: string | number
  }
  /** 是否为多选框 */
  multiple?: boolean
  /** 是否显示全选框 */
  isCheckAll?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  value: '',
  placeholder: undefined,
  options: () => [],
  optionMth: undefined,
  optionKey: () => ({ label: 'label', value: 'value' }),
  multiple: false,
  isCheckAll: true,
})
const objProps = {
  expandTrigger: 'hover' as const,
  value: String(props.optionKey.value),
  label: props.optionKey.label,
}
// 定义事件
const emit = defineEmits<{
  (e: 'update:value', value: string | number | (string | number)[]): void
  (e: 'change', value: string, item: Option | undefined): void
  (e: 'blur', value: string | number | (string | number)[], event: any): void
  (e: 'focus', value: string | number | (string | number)[], event: any): void
  (e: 'error', error: Error): void
}>()

/**
 * 本地值，用于处理数据格式化等操作
 */
const localValue = ref(props.value)
const checkAll = ref(false)
const indeterminate = ref(false)
/**
 * 监听 props.value 变化，同步到本地值
 */
watch(
  () => props.value,
  (newValue) => {
    localValue.value = newValue
    if (!Array.isArray(newValue)) {
      return
    }
    if (newValue.length === 0) {
      checkAll.value = false
      indeterminate.value = false
    } else if (newValue.length === optionsList.value.length) {
      checkAll.value = true
      indeterminate.value = false
    } else {
      indeterminate.value = true
    }
  }
)

/**
 * 监听本地值变化，触发 update:value 事件
 */
watch(localValue, (newValue) => {
  emit('update:value', newValue)
})

const handleCheckAll = (val: CheckboxValueType) => {
  indeterminate.value = false
  if (val) {
    localValue.value = optionsList.value.map((_) => getOptionValue(_))
  } else {
    localValue.value = []
  }
}
// 加载状态
const loading = ref(false)
// 选项列表
const optionsList = ref<Option[]>(props.options)

/**
 * 动态计算占位符
 * @returns 占位符文本
 */
const placeholder = computed(() => props.placeholder ?? `请选择${props.label || ''}`)

/**
 * 加载选项
 */
const loadOptions = async () => {
  if (props.optionMth) {
    loading.value = true
    try {
      const res = await props.optionMth()
      if (res && Array.isArray(res.data)) {
        optionsList.value = res.data
      } else {
        console.error('Invalid options response format:', res)
      }
    } catch (error) {
      console.error('Failed to load options:', error)
    } finally {
      loading.value = false
    }
  } else {
    optionsList.value = Array.isArray(props.options) ? props.options : []
  }
}

// 组件挂载时加载选项
onMounted(() => {
  loadOptions()
})

// 监听 optionMth 变化
watch(() => props.optionMth, loadOptions)

// 监听 options 变化
watch(
  () => props.options,
  (newOptions) => {
    if (!props.optionMth) {
      optionsList.value = newOptions
    }
  }
)

/**
 * 获取选项的标签
 * @param item 选项对象
 * @returns 选项标签
 */
const getOptionLabel = (item: Option) => {
  const labelKey = props.optionKey.label
  return item[labelKey] ?? ''
}

/**
 * 获取选项的值
 * @param item 选项对象
 * @returns 选项值
 */
const getOptionValue = (item: Option) => {
  const valueKey = props.optionKey.value
  return item[valueKey] ?? ''
}

/**
 * 处理选择变化
 * @param value 选择的值
 */
const handleChange = (value: any) => {
  // 更新本地值
  localValue.value = value
  // 找到对应的整个对象
  const selectedItem = optionsList.value.find((item) => getOptionValue(item) === value)
  // 触发 change 事件，传递 value 和整个对象
  emit('change', value, selectedItem)
}

/**
 * 处理失焦事件
 * @param event 事件对象
 */
const handleBlur = (event: any) => {
  emit('blur', localValue.value, event)
}

/**
 * 处理聚焦事件
 * @param event 事件对象
 */
const handleFocus = (event: any) => {
  emit('focus', localValue.value, event)
}

// 定义组件名称
defineOptions({
  name: 'CascaderWidget',
})
</script>
