<!--
 * @Author: SHH
 * @email: 3045755645@qq.com
 * @LastEditors: SHH
 * @LastEditTime: 2026-02-28 18:31:22
 * @Description: 
 * @FilePath: /rapid-framework/src/components/FormWidget/input.vue
-->

<template>
  <el-switch
    :model-value="localValue"
    v-bind="$attrs"
    style="width: 100%"
    @update:model-value="handleInput"
    @blur="handleBlur"
    @focus="handleFocus"
  />
</template>

<script lang="ts" setup>
import { ref, computed, watch } from 'vue'

import type { BaseProps } from './types'

/**
 * 开关组件
 * @description 基于 Element Plus 的开关组件，支持动态占位符和数据格式化
 */

// 接收父组件传入的属性
interface Props extends BaseProps {
  /** 开关的值 */
  value?: string | number | boolean
}

const props = withDefaults(defineProps<Props>(), {
  value: false,
})

// 定义事件
const emit = defineEmits<{
  (e: 'update:value', value: string | number | boolean): void
  (e: 'change', value: string | number | boolean): void
  (e: 'blur', value: string | number | boolean, event: any): void
  (e: 'focus', value: string | number | boolean, event: any): void
}>()

/**
 * 本地值，用于处理数据格式化等操作
 */
const localValue = ref<string | number | boolean>(props.value)

/**
 * 监听 props.value 变化，同步到本地值
 */
watch(
  () => props.value,
  (newValue) => {
    localValue.value = newValue ?? false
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
const handleInput = (value: string | number | boolean) => {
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

// 定义组件名称
defineOptions({
  name: 'SwitchWidget',
})
</script>
