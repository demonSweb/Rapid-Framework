<!--
 * @Author: SHH
 * @email: 3045755645@qq.com
 * @LastEditors: SHH
 * @LastEditTime: 2026-02-28 18:31:22
 * @Description: 
 * @FilePath: /rapid-framework/src/components/FormWidget/input.vue
-->

<template>
  <el-date-picker
    :model-value="localValue"
    :type="type"
    :placeholder="placeholder"
    :value-format="valueFormat"
    :format="format"
    v-bind="$attrs"
    style="width: 100%"
    @update:model-value="handleInput"
    @blur="handleBlur"
    @focus="handleFocus"
  />
</template>

<script lang="ts" setup>
import { ref, computed, watch } from 'vue'

import type { DateTimeProps } from './types'
import { getPlaceholder } from './utils'

/**
 * 日期时间选择器组件
 * @description 基于 Element Plus 的日期时间选择器组件，支持动态占位符和数据格式化
 */

// 接收父组件传入的属性
interface Props extends DateTimeProps {
  /** 日期时间选择器的值 */
  value?: string | Date
}

const props = withDefaults(defineProps<Props>(), {
  value: '',
  placeholder: undefined,
  type: 'datetime',
  format: undefined,
  valueFormat: 'yyyy-MM-dd HH:mm:ss',
})

// 定义事件
const emit = defineEmits<{
  (e: 'update:value', value: string | Date): void
  (e: 'change', value: string | Date): void
  (e: 'blur', value: string | Date, event: any): void
  (e: 'focus', value: string | Date, event: any): void
}>()

/**
 * 本地值，用于处理数据格式化等操作
 */
const localValue = ref<string | Date>(props.value)

/**
 * 监听 props.value 变化，同步到本地值
 */
watch(
  () => props.value,
  (newValue) => {
    localValue.value = newValue ?? ''
  }
)

/**
 * 监听本地值变化，触发 update:value 事件
 */
watch(localValue, (newValue) => {
  emit('update:value', newValue)
  emit('change', newValue)
})

/**
 * 处理输入事件，可在此添加数据格式化逻辑
 * @param value 输入值
 */
const handleInput = (value: string | Date) => {
  // 这里可以添加数据格式化逻辑
  localValue.value = value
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

/**
 * 动态计算占位符
 * @returns 占位符文本
 */
const placeholder = computed(() => getPlaceholder(props.placeholder, props.label, 'select'))

// 定义组件名称
defineOptions({
  name: 'DateTimePickerWidget',
})
</script>
