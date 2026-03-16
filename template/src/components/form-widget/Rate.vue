<!--
 * @Author: SHH
 * @email: 3045755645@qq.com
 * @LastEditors: SHH
 * @LastEditTime: 2026-02-28 18:31:22
 * @Description: 
 * @FilePath: /rapid-framework/src/components/FormWidget/input.vue
-->

<template>
  <el-rate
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
import { getPlaceholder } from './utils'

/**
 * 评分组件
 * @description 基于 Element Plus 的评分组件，支持动态占位符和数据格式化
 */

// 接收父组件传入的属性
interface Props extends BaseProps {
  /** 评分组件的值 */
  value?: number
}

const props = withDefaults(defineProps<Props>(), {
  value: 0,
  placeholder: undefined,
})

// 定义事件
const emit = defineEmits<{
  (e: 'update:value', value: number): void
  (e: 'change', value: number): void
  (e: 'blur', value: number, event: any): void
  (e: 'focus', value: number, event: any): void
}>()

/**
 * 本地值，用于处理数据格式化等操作
 */
const localValue = ref<number>(props.value)

/**
 * 监听 props.value 变化，同步到本地值
 */
watch(
  () => props.value,
  (newValue) => {
    localValue.value = newValue ?? 0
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
const handleInput = (value: number) => {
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
const placeholder = computed(() => getPlaceholder(props.placeholder, props.label, 'input'))

// 定义组件名称
defineOptions({
  name: 'RateWidget',
})
</script>
