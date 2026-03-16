<!--
 * @Author: SHH
 * @email: 3045755645@qq.com
 * @LastEditors: SHH
 * @LastEditTime: 2026-03-03 18:31:22
 * @Description: 自动完成输入框组件
 * @FilePath: /rapid-framework/src/components/FormWidget/autocomplete.vue
-->

<template>
  <el-autocomplete
    :model-value="localValue"
    :fetch-suggestions="querySearch"
    clearable
    style="width: 100%"
    :placeholder="placeholder"
    :loading="loading"
    v-bind="$attrs"
    @input="handleInput"
    @blur="handleBlur"
    @focus="handleFocus"
    @select="handleSelect"
  >
    <template #default="{ item }">
      {{ item.label }}
      <!-- <span>({{ item.value }})</span> -->
    </template>
  </el-autocomplete>
</template>

<script lang="ts" setup>
import { ref, computed, watch, onMounted } from 'vue'

import type { Option, OptionProps } from './types'
import { getOptionLabel, getOptionValue, getPlaceholder } from './utils'

// 定义搜索参数类型
interface SearchParams {
  query?: string
}

/**
 * 自动完成输入框组件
 * @description 基于 Element Plus 的自动完成组件，支持动态加载选项和本地状态管理
 */

// 接收父组件传入的属性
interface Props extends OptionProps {
  /** 输入框的值 */
  value?: string
  /** 加载选项的方法 */
  optionMth?: (options?: SearchParams) => Promise<{ data: Option[] }>
}

const props = withDefaults(defineProps<Props>(), {
  value: '',
  placeholder: undefined,
  options: () => [],
  optionMth: undefined,
  optionKey: () => ({ label: 'label', value: 'value' }),
})

// 定义事件
const emit = defineEmits<{
  (e: 'update:value', value: string): void
  (e: 'change', value: string, item: Option | undefined): void
  (e: 'blur', value: string, event: any): void
  (e: 'focus', value: string, event: any): void
  (e: 'error', error: Error): void
}>()

/**
 * 本地值，用于处理数据格式化等操作
 */
const localValue = ref<string>(props.value)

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
})

/**
 * 处理输入事件，可在此添加数据格式化逻辑
 * @param value 输入值
 */
const handleInput = (value: string | number) => {
  // 这里可以添加数据格式化逻辑
  localValue.value = String(value)
}

/**
 * 动态计算占位符
 * @returns 占位符文本
 */
const placeholder = computed(() => getPlaceholder(props.placeholder, props.label, 'input'))

// 加载状态
const loading = ref(false)
// 选项列表
const optionsList = ref<Option[]>(props.options)
// 是否已加载数据
const dataLoaded = ref(false)

/**
 * 加载选项
 */
const loadOptions = async (query?: string) => {
  // 只有当数据未加载且有加载方法时才请求接口
  if (props.optionMth && !dataLoaded.value) {
    loading.value = true
    try {
      const res = await props.optionMth({ query })
      if (res && Array.isArray(res.data)) {
        optionsList.value = res.data.filter((item) => item && typeof item === 'object')
        dataLoaded.value = true // 标记数据已加载
      } else {
        console.error('Invalid options response format:', res)
      }
    } catch (error) {
      console.error('Failed to load options:', error)
      emit('error', error as Error)
    } finally {
      loading.value = false
    }
  } else if (!props.optionMth) {
    optionsList.value = Array.isArray(props.options)
      ? props.options.filter((item) => item && typeof item === 'object')
      : []
    dataLoaded.value = true // 本地数据也标记为已加载
  }
}

/**
 * 搜索查询
 * @param queryString 查询字符串
 * @param cb 回调函数
 */
const querySearch = (queryString: string, cb: (data: any[]) => void) => {
  // 确保数据已加载
  loadOptions().then(() => {
    // 过滤结果
    const results = queryString
      ? optionsList.value.filter((item) => {
          const label = getOptionLabel(item, props.optionKey.label)
          return label.toLowerCase().indexOf(queryString.toLowerCase()) !== -1
        })
      : optionsList.value
    // 转换为autocomplete需要的格式
    // 注意：Element Plus的el-autocomplete组件要求选项对象必须有value和label属性
    // value用于实际值，label用于显示文本
    const formattedResults = results.map((item) => ({
      value: getOptionValue(item, props.optionKey.value),
      label: getOptionLabel(item, props.optionKey.label),
      // 保留原始数据
      ...item,
    }))
    // 调用回调函数返回建议
    cb(formattedResults)
  })
}

/**
 * 处理选择事件
 * @param item 选中的项目
 */
const handleSelect = (item: any) => {
  // 选择后显示label，而不是value
  localValue.value = item.label
  emit('change', String(item.value), item as Option)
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

// 组件挂载时加载选项
onMounted(() => {
  loadOptions()
})

// 监听 optionMth 变化
watch(
  () => props.optionMth,
  () => {
    dataLoaded.value = false
    loadOptions()
  }
)

// 监听 options 变化
watch(
  () => props.options,
  (newOptions) => {
    if (!props.optionMth) {
      optionsList.value = newOptions.filter((item) => item && typeof item === 'object')
    }
  }
)

// 定义组件名称
defineOptions({
  name: 'AutocompleteWidget',
})
</script>
