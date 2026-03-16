<!--
 * @Author: SHH
 * @email: 3045755645@qq.com
 * @LastEditors: SHH
 * @LastEditTime: 2026-02-28 11:30:29
 * @Description: 
 * @FilePath: /rapid-framework/src/pages/example/pro-dialog/drawer.vue
-->
<template>
  <ProDrawer
    v-model="dialogVisible"
    title="示例抽屉"
    width="600px"
    draggable
    @confirm="onConfirm"
    @cancel="onCancel"
    @open="onOpen"
    @opened="onOpened"
    @close="onClose"
    @closed="onClosed"
    @open-auto-focus="onOpenAutoFocus"
    @close-auto-focus="onCloseAutoFocus"
  >
    <p>这是抽屉内容</p>
    <template #footer>
      <el-button @click="dialogVisible = false">自定义关闭</el-button>
      <el-button type="primary" @click="onCustomConfirm">自定义确定</el-button>
    </template>
  </ProDrawer>

  <el-button @click="dialogVisible = true">打开抽屉</el-button>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

import ProDrawer from '@/components/ProDrawer.vue' // 导入组件

const dialogVisible = ref(false)
const onOpen = () => {
  console.log('打开')
}
const onOpened = () => {
  console.log('打开动画结束')
}
const onClose = () => {
  console.log('关闭')
}
const onClosed = () => {
  console.log('关闭动画结束')
}
const onOpenAutoFocus = () => {
  console.log('自动聚焦开启')
}
const onCloseAutoFocus = () => {
  console.log('自动聚焦关闭')
}
const onCustomConfirm = () => {
  console.log('确定')
}
const onCancel = () => {
  console.log('取消')
}
const onConfirm = () => {
  console.log('点击确定')
}
</script>
