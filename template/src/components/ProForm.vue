<template>
  <!-- <div class="view">
    <div class="cont-con"> -->
  <el-form ref="formRef" :model="props.form" class="demo-form-inline" :rules="formRules">
    <el-row>
      <el-col
        v-for="(item, index) in formColumns"
        :key="index"
        :span="item.formType === 'title' ? 24 : item.colSpan || props.colSpan || 24"
      >
        <template v-if="item.formType !== 'title'">
          <el-form-item
            v-if="!item.formSlot && !item.formOtherSlot"
            :label="item.label"
            :label-width="labelWidth || item.labelWidth || '90rem'"
            :prop="item.dataKey"
          >
            <component
              :is="getComponent(item.formType)"
              :value="props.form[item.dataKey]"
              v-bind="item"
              style="width: 100%"
              @update:value="(val: any) => handleUpdateValue(item.dataKey, val)"
              v-on="item.events || {}"
            />
          </el-form-item>
          <template v-if="item.formOtherSlot">
            <slot :name="item.formOtherSlot" />
          </template>
          <el-form-item
            v-if="item.formSlot"
            :label="item.label"
            :label-width="labelWidth || item.labelWidth || '90rem'"
            :prop="item.dataKey"
          >
            <slot :name="item.formSlot" />
          </el-form-item>
        </template>
        <template v-else>
          <div class="form-title">
            {{ item.label }}
          </div>
        </template>
      </el-col>
    </el-row>
  </el-form>
  <!-- </div>
    <div class="form-btn">
      <el-button type="primary" size="default" icon="CircleCheck" @click="onSubmit">
        {{ props.submitText }}
      </el-button>
      <el-button type="info" size="default" icon="RefreshRight" @click="onRefresh">
        {{ props.refreshText }}
      </el-button>
    </div> -->
  <!-- </div> -->
</template>

<script lang="ts" setup>
import { markRaw, computed, ref } from 'vue'
import type { Component } from 'vue'

const formRef = ref<any>(null)

// 定义 props
interface Props {
  form: Record<string, any>
  itemWidth?: string
  labelWidth?: string
  colSpan?: number
  columns: Array<{
    label: string
    formType: string
    dataKey: string
    placeholder?: string
    itemWidth?: string
    labelWidth?: string
    colSpan?: number
    options?: any[]
    optionMth?: (options?: any) => Promise<any>
    optionKey?: {
      label: string
      value: string
    }
    multiple?: boolean
    isCheckAll?: boolean
    isForm?: boolean
    formSlot?: string
    rules?: any[]
    events?: Record<string, any>
    [key: string]: any
  }>
}

const props = withDefaults(defineProps<Props>(), {})

// 过滤出 isForm 为 true 的列
const formColumns = computed(() => {
  return props.columns.filter((item) => item.isForm === true)
})

// 提取表单验证规则
const formRules = computed(() => {
  const rules: Record<string, any[]> = {}
  props.columns.forEach((item) => {
    if (item.isForm === true && item.rules) {
      rules[item.dataKey] = item.rules
    }
  })
  return rules
})

// 定义事件
const emit = defineEmits<{
  (e: 'update:form', formData: Record<string, any>): void
  (e: 'refresh', formData: Record<string, any>): void
}>()

/**
 * 处理值更新的函数
 * @param dataKey - 表单字段名
 * @param val - 新值
 */
const handleUpdateValue = (dataKey: string, val: any) => {
  // 创建新对象避免直接修改 props
  const newData = { ...props.form, [dataKey]: val }
  emit('update:form', newData)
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

const getFormData = () => {
  return props.form
}
const onRefresh = () => {
  // 重置表单数据 - 创建新对象避免直接修改 props
  const newData = { ...props.form }
  Object.keys(newData).forEach((key) => {
    newData[key] = null
  })
  emit('refresh', newData)
  return newData
}

// 表单验证方法
const validate = (callback?: (valid: boolean) => void) => {
  if (formRef.value && formRef.value.validate) {
    return formRef.value.validate(callback)
  }
  return true
}
defineExpose({
  getFormData,
  onRefresh,
  validate,
})
</script>
<style scoped>
.form-title {
  font-size: 24rem;
  font-weight: bold;
  margin-bottom: 20rem;
  width: 100%;
  clear: both;
}
</style>
