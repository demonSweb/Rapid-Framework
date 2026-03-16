<template>
  <el-input-tag
    v-model="localValue"
    v-bind="$attrs"
    :placeholder="placeholder"
    style="width: 100%"
    @blur="handleBlur"
    @focus="handleFocus"
  />
</template>

<script lang="ts" setup>
import { ref, computed, watch } from 'vue'

import type { BaseProps } from './types'
import { getPlaceholder } from './utils'

/**
 * 标签输入框组件
 * @description 基于 Element Plus 的标签输入框组件，支持动态占位符和数据格式化
 */

// 接收父组件传入的属性
interface Props extends BaseProps {
  /** 输入框的值 */
  value?: string[]
}

const props = withDefaults(defineProps<Props>(), {
  value: () => [],
  placeholder: undefined,
})

// 定义事件
const emit = defineEmits<{
  (e: 'update:value', value: string[]): void
  (e: 'change', value: string[]): void
  (e: 'blur', value: string[], event: any): void
  (e: 'focus', value: string[], event: any): void
}>()

/**
 * 本地值，用于处理数据格式化等操作
 */
const localValue = ref<string[]>(Array.isArray(props.value) ? [...props.value] : [])

/**
 * 监听 props.value 变化，同步到本地值
 * 只在外部值变化时更新，避免与v-model形成循环
 */
watch(
  () => props.value,
  (newValue) => {
    // 只有当外部值与本地值不同时才更新
    if (!Array.isArray(newValue)) {
      localValue.value = []
    } else if (JSON.stringify(newValue) !== JSON.stringify(localValue.value)) {
      localValue.value = [...newValue]
    }
  },
  { deep: true }
)

/**
 * 监听本地值变化，触发 update:value 事件
 */
watch(
  localValue,
  (newValue) => {
    emit('update:value', newValue)
    emit('change', newValue)
  },
  { deep: true }
)

/**
 * 动态计算占位符
 * @returns 占位符文本
 */
const placeholder = computed(() => getPlaceholder(props.placeholder, props.label, 'input'))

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
  name: 'InputTagWidget',
})
</script>
