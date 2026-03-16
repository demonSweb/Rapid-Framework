# ProDialog 组件使用说明

## 1. 组件介绍

ProDialog 是基于 Element Plus 的 ElDialog 组件封装的增强版对话框组件，提供了更便捷的配置选项和事件处理。

### 1.1 特性
- 支持所有 Element Plus ElDialog 的属性
- 内置默认页脚按钮，支持自定义文字
- 提供丰富的事件回调
- 支持自定义页脚插槽
- 支持加载状态管理

## 2. 安装与导入

### 2.1 导入组件

```vue
<script lang="ts" setup>
import ProDialog from '@/components/ProDialog/index.vue'
</script>
```

## 3. 基本使用

### 3.1 基础示例

```vue
<template>
  <ProDialog
    v-model="dialogVisible"
    title="示例弹框"
    width="600px"
    draggable
    @confirm="onConfirm"
    @cancel="onCancel"
  >
    <p>这是弹框内容</p>
  </ProDialog>

  <el-button @click="dialogVisible = true">打开弹框</el-button>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import ProDialog from '@/components/ProDialog/index.vue'

const dialogVisible = ref(false)

const onConfirm = () => {
  console.log('点击确定')
  dialogVisible.value = false
}

const onCancel = () => {
  console.log('取消')
}
</script>
```

### 3.2 自定义页脚

```vue
<template>
  <ProDialog
    v-model="dialogVisible"
    title="示例弹框"
    width="600px"
  >
    <p>这是弹框内容</p>
    <template #footer>
      <el-button @click="dialogVisible = false">自定义关闭</el-button>
      <el-button type="primary" @click="onCustomConfirm">自定义确定</el-button>
    </template>
  </ProDialog>
</template>
```

## 4. API 文档

### 4.1 属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| modelValue | boolean | false | 控制对话框显示隐藏（v-model） |
| showDefaultFooter | boolean | true | 是否显示默认底部按钮 |
| cancelText | string | '取消' | 取消按钮文字 |
| confirmText | string | '确认' | 确认按钮文字 |
| 其他属性 | - | - | 支持所有 Element Plus ElDialog 的属性 |

### 4.2 事件

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 更新 v-model 值 | value: boolean |
| open | 打开时触发 | 无 |
| opened | 打开动画结束时触发 | 无 |
| close | 关闭时触发 | 无 |
| closed | 关闭动画结束时触发 | 无 |
| open-auto-focus | 自动聚焦开启时触发 | 无 |
| close-auto-focus | 自动聚焦关闭时触发 | 无 |
| cancel | 点击取消按钮时触发 | 无 |
| confirm | 点击确认按钮时触发 | 无 |

### 4.3 插槽

| 插槽名 | 说明 |
|--------|------|
| 默认插槽 | 弹框内容 |
| footer | 自定义页脚 |

## 5. 完整示例

```vue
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
    <p>这是弹框内容</p>
    <template #footer>
      <el-button @click="dialogVisible = false">自定义关闭</el-button>
      <el-button type="primary" @click="onCustomConfirm">自定义确定</el-button>
    </template>
  </ProDialog>

  <el-button @click="dialogVisible = true">打开弹框</el-button>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import ProDialog from '@/components/ProDialog/index.vue'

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
  console.log('自定义确定')
  dialogVisible.value = false
}

const onCancel = () => {
  console.log('取消')
}

const onConfirm = () => {
  console.log('点击确定')
  dialogVisible.value = false
}
</script>
```

## 6. 注意事项

1. ProDialog 支持所有 Element Plus ElDialog 的属性，可参考 Element Plus 官方文档
2. 当使用自定义页脚时，默认页脚将不会显示
3. 确认按钮内置了加载状态管理，可在确认回调中处理异步操作
4. 所有事件回调都可以根据实际需求选择性使用

## 7. 相关资源

- [Element Plus Dialog 组件文档](https://element-plus.org/zh-CN/component/dialog.html)
- [Vue 3 官方文档](https://v3.vuejs.org/)
