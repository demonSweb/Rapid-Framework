<template>
  <el-drawer
    v-model="dialogVisible"
    v-bind="$attrs"
    @open="handleOpen"
    @opened="handleOpened"
    @close="handleClose"
    @closed="handleClosed"
    @open-auto-focus="handleOpenAutoFocus"
    @close-auto-focus="handleCloseAutoFocus"
  >
    <!-- 默认插槽用于弹框内容 -->
    <slot />
    <!-- 可选的页脚插槽 -->
    <template v-if="$slots.footer" #footer>
      <slot name="footer" />
    </template>
    <!-- 如果没有自定义页脚，则显示默认页脚 -->
    <template v-else-if="showDefaultFooter" #footer>
      <el-button @click="cancelAction">
        {{ cancelText }}
      </el-button>
      <el-button type="primary" :loading="confirmLoading" @click="confirmAction">
        {{ confirmText }}
      </el-button>
    </template>
  </el-drawer>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

import { ElDrawer } from 'element-plus'
// 组件支持el-drawer组件的所有属性

// 接收父组件传入的属性
interface Props {
  modelValue?: boolean // 控制抽屉显示隐藏
  showDefaultFooter?: boolean // 是否显示默认底部按钮
  cancelText?: string // 取消按钮文字
  confirmText?: string // 确认按钮文字
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: false,
  showDefaultFooter: true,
  cancelText: '取消',
  confirmText: '确认',
})

// 定义组件发出的事件
interface Emits {
  (e: 'update:modelValue', value: boolean): void // 更新 v-model 值
  (e: 'open'): void // 打开时触发
  (e: 'opened'): void // 打开动画结束时触发
  (e: 'close'): void // 关闭时触发
  (e: 'closed'): void // 关闭动画结束时触发
  (e: 'open-auto-focus'): void // 自动聚焦开启时触发
  (e: 'close-auto-focus'): void // 自动聚焦关闭时触发
  (e: 'cancel'): void // 点击取消按钮时触发
  (e: 'confirm'): void // 点击确认按钮时触发
}

const emit = defineEmits<Emits>()

// 使用计算属性控制弹窗显示状态
const dialogVisible = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

// 加载状态，用于确认按钮
const confirmLoading = ref(false)

// 事件处理器
const handleOpen = () => {
  emit('open')
}

const handleOpened = () => {
  emit('opened')
}

const handleClose = () => {
  emit('close')
}

const handleClosed = () => {
  emit('closed')
}

const handleOpenAutoFocus = () => {
  emit('open-auto-focus')
}

const handleCloseAutoFocus = () => {
  emit('close-auto-focus')
}

// 确认和取消操作
const cancelAction = () => {
  emit('cancel')
  dialogVisible.value = false
}

const confirmAction = async () => {
  confirmLoading.value = true
  try {
    emit('confirm')
  } finally {
    confirmLoading.value = false
  }
}
</script>
