<!--
 * @Author: SHH
 * @email: 3045755645@qq.com
 * @LastEditors: SHH
 * @LastEditTime: 2026-02-28 18:31:22
 * @Description: 
 * @FilePath: /rapid-framework/src/components/FormWidget/input.vue
-->

<template>
  <el-input-number
    :model-value="localValue"
    v-bind="$attrs"
    :placeholder="placeholder"
    style="width: 100%"
    @input="handleInput"
    @blur="handleBlur"
    @focus="handleFocus"
  />
</template>
<script lang="ts" setup>
import { ref, computed, watch } from 'vue'

import type { BaseProps } from './types'
import { getPlaceholder } from './utils'

/**
 * 数字框组件
 * @description 基于 Element Plus 的数字输入框组件，支持动态占位符和数据格式化
 */

// 接收父组件传入的属性
interface Props extends BaseProps {
  /** 输入框的值 */
  value?: number | string
}

const props = withDefaults(defineProps<Props>(), {
  value: 0,
  placeholder: undefined,
})

// 定义事件
const emit = defineEmits<{
  (e: 'update:value', value: string): void
  (e: 'change', value: string): void
  (e: 'blur', value: string, event: any): void
  (e: 'focus', value: string, event: any): void
}>()

/**
 * 本地值，用于处理数据格式化等操作
 */
const localValue = ref<number>(typeof props.value === 'string' ? parseFloat(props.value) || 0 : props.value)

/**
 * 监听 props.value 变化，同步到本地值
 */
watch(
  () => props.value,
  (newValue) => {
    localValue.value = typeof newValue === 'string' ? parseFloat(newValue) || 0 : (newValue ?? 0)
  }
)

/**
 * 监听本地值变化，触发 update:value 事件
 */
watch(localValue, (newValue) => {
  const valueStr = newValue?.toString() ?? ''
  emit('update:value', valueStr)
  emit('change', valueStr)
})

/**
 * 处理输入事件，可在此添加数据格式化逻辑
 * @param value 输入值
 */
const handleInput = (value: number | null | undefined) => {
  localValue.value = value ?? 0
}

/**
 * 处理失焦事件
 * @param event 事件对象
 */
const handleBlur = (event: any) => {
  emit('blur', localValue.value.toString(), event)
}

/**
 * 处理聚焦事件
 * @param event 事件对象
 */
const handleFocus = (event: any) => {
  emit('focus', localValue.value.toString(), event)
}

/**
 * 动态计算占位符
 * @returns 占位符文本
 */
const placeholder = computed(() => getPlaceholder(props.placeholder, props.label, 'input'))

// 定义组件名称
defineOptions({
  name: 'InputNumberWidget',
})
</script>
