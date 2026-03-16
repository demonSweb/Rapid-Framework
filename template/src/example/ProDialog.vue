<!--
 * @Author: SHH
 * @email: 3045755645@qq.com
 * @LastEditors: SHH
 * @LastEditTime: 2026-02-28 10:22:07
 * @Description: 
 * @FilePath: /rapid-framework/src/pages/example/pro-dialog.vue
-->
<template>
  <ProDialog
    v-model="dialogVisible"
    title="示例弹框"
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
    <template #dialogCont>这里是弹框的内容</template>
    <template #dialogFooter>
      <el-button @click="dialogVisible = false">自定义关闭</el-button>
      <el-button type="primary" @click="onCustomConfirm">自定义确定</el-button>
    </template>
  </ProDialog>

  <el-button @click="dialogVisible = true">打开弹框</el-button>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

import ProDialog from '@/components/ProDialog.vue' // 导入组件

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
