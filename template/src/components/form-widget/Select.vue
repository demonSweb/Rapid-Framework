<!--
 * @Author: SHH
 * @email: 3045755645@qq.com
 * @LastEditors: SHH
 * @LastEditTime: 2026-03-02 18:31:22
 * @Description: 选择器组件
 * @FilePath: /rapid-framework/src/components/FormWidget/select.vue
-->

<template>
  <el-select
    :model-value="localValue"
    style="width: 100%"
    :placeholder="placeholder"
    :loading="loading"
    v-bind="$attrs"
    :multiple="props.multiple"
    @change="handleChange"
    @blur="handleBlur"
    @focus="handleFocus"
  >
    <template v-if="props.multiple && props.isCheckAll" #header>
      <el-checkbox v-model="checkAll" :indeterminate="indeterminate" @change="handleCheckAll">全选</el-checkbox>
    </template>

    <el-option
      v-for="item in optionsList"
      :key="getOptionValue(item, props.optionKey.value)"
      :label="getOptionLabel(item, props.optionKey.label)"
      :value="getOptionValue(item, props.optionKey.value)"
    />
  </el-select>
</template>

<script lang="ts" setup>
import { ref, watch, computed, onMounted } from 'vue'

import type { CheckboxValueType } from 'element-plus'

import type { Option, MultipleProps } from './types'
import { loadOptions, getOptionLabel, getOptionValue, getPlaceholder, handleOptionChange } from './utils'

/**
 * 选择器组件
 * @description 基于 Element Plus 的选择器组件，支持动态加载选项和本地状态管理
 */

// 接收父组件传入的属性
interface Props extends MultipleProps {
  /** 选择器的值 */
  value?: string | number | (string | number)[]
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

// 定义事件
const emit = defineEmits<{
  (e: 'update:value', value: string | number | (string | number)[]): void
  (e: 'change', value: any, item: Option | Option[] | undefined): void
  (e: 'blur', value: string | number | (string | number)[], event: any): void
  (e: 'focus', value: string | number | (string | number)[], event: any): void
  (e: 'error', error: Error): void
}>()

/**
 * 本地值，用于处理数据格式化等操作
 */
const localValue = ref<string | number | (string | number)[]>(props.value)
const checkAll = ref(false)
const indeterminate = ref(false)

/**
 * 监听 props.value 变化，同步到本地值
 */
watch(
  () => props.value,
  (newValue) => {
    localValue.value = newValue !== undefined ? newValue : props.multiple ? [] : ''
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
    localValue.value = optionsList.value.map((_) => getOptionValue(_, props.optionKey.value))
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
const placeholder = computed(() => getPlaceholder(props.placeholder, props.label, 'select'))

/**
 * 加载选项
 */
const loadOptionsList = async () => {
  loading.value = true
  try {
    optionsList.value = await loadOptions(props.optionMth, props.options)
  } catch (error) {
    console.error('Failed to load options:', error)
    emit('error', error as Error)
  } finally {
    loading.value = false
  }
}

// 组件挂载时加载选项
onMounted(() => {
  loadOptionsList()
})

// 监听 optionMth 变化
watch(() => props.optionMth, loadOptionsList)

// 监听 options 变化
watch(
  () => props.options,
  (newOptions) => {
    if (!props.optionMth) {
      optionsList.value = newOptions.filter((item) => item && typeof item === 'object')
    }
  }
)

/**
 * 处理选择变化
 * @param value 选择的值
 */
const handleChange = (value: any) => {
  // 更新本地值
  localValue.value = value !== undefined ? value : props.multiple ? [] : ''

  // 处理选中的对象
  const selectedItem = handleOptionChange(value, optionsList.value, props.optionKey.value, props.multiple)
  // 触发 change 事件，传递 value 和选中的对象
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
  name: 'SelectWidget',
})
</script>
