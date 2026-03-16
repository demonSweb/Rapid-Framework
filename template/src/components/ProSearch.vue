<template>
  <div>
    <el-form :model="props.searchData" :inline="true" class="demo-form-inline" v-bind="$attrs">
      <el-form-item
        v-for="(item, index) in searchColumns"
        :key="index"
        :label="item.label"
        :label-width="labelWidth || item.labelWidth || '90rem'"
      >
        <component
          :is="getComponent(item.formType)"
          :value="props.searchData[item.dataKey]"
          v-bind="item"
          :style="{ width: itemWidth || item.itemWidth || '240rem' }"
          @update:value="(val: any) => handleUpdateValue(item.dataKey, val)"
          v-on="item.events || {}"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" size="small" @click="onSearch">检索</el-button>
        <el-button type="info" icon="RefreshRight" size="small" @click="onRefresh">重置</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script lang="ts" setup>
import { markRaw, computed } from 'vue'
import type { Component } from 'vue'

// 定义 props
interface Props {
  searchData: Record<string, any>
  itemWidth?: string
  labelWidth?: string
  columns: Array<{
    label: string
    formType: string
    dataKey: string
    placeholder?: string
    itemWidth?: string
    labelWidth?: string
    options?: any[]
    optionMth?: (options?: any) => Promise<any>
    optionKey?: {
      label: string
      value: string
    }
    multiple?: boolean
    isCheckAll?: boolean
    isSearch?: boolean
    events?: Record<string, any>
    [key: string]: any
  }>
}

const props = defineProps<Props>()

// 过滤出 isSearch 为 true 的列
const searchColumns = computed(() => {
  return props.columns.filter((item) => item.isSearch === true)
})

// 定义事件
const emit = defineEmits<{
  (e: 'search', searchData: Record<string, any>): void
  (e: 'refresh', searchData: Record<string, any>): void
  (e: 'update:searchData', searchData: Record<string, any>): void
}>()

const onSearch = () => {
  emit('search', props.searchData)
}
const onRefresh = () => {
  // 重置表单数据
  const newSearchData = Object.keys(props.searchData).reduce(
    (acc, key) => {
      acc[key] = null
      return acc
    },
    {} as Record<string, any>
  )
  emit('update:searchData', newSearchData)
  emit('refresh', newSearchData)
}
/**
 * 处理值更新的函数
 * @param dataKey - 表单字段名
 * @param val - 新值
 */
const handleUpdateValue = (dataKey: string, val: any) => {
  const newSearchData = { ...props.searchData, [dataKey]: val }
  emit('update:searchData', newSearchData)
}

//动态加载组件
const modules = import.meta.glob('@/components/form-widget/*.vue', { eager: true })
const dynamicComponents: Record<string, Component> = {}
Object.entries(modules).forEach(([path, module]) => {
  const componentName = path.split('/').pop()?.replace('.vue', '') ?? ''
  const formattedName = componentName + 'Widget'
  dynamicComponents[formattedName] = markRaw((module as { default?: Component }).default || (module as Component))
})

/**
 * 根据类型获取对应的动态组件
 * @param type - 组件类型字符串
 * @returns 对应的 Vue 组件实例
 */
const getComponent = (type: string): Component => {
  const capitalizedType = type.charAt(0).toUpperCase() + type.slice(1)
  return dynamicComponents[capitalizedType + 'Widget'] as Component
}
</script>
