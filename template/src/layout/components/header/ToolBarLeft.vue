<!--
 * @Author: shanhaihong
 * @LastEditors: shanhaihong 3045755645@qq.com
 * @LastEditTime: 2025-07-10 16:08:38
 * @Description: 
 * @FilePath: /speed-admin/src/layout/components/Header/ToolBarLeft.vue
-->
<template>
  <div class="tool-bar-lf">
    <CollapseIcon v-show="props.showCollapseIcon" id="collapseIcon" show-collapse-icon />
    <Breadcrumb v-show="props.showBreadcrumb" id="breadcrumb" show-breadcrumb />
  </div>
</template>

<script setup lang="ts">
import Breadcrumb from './components/breadcrumb.vue'
import CollapseIcon from './components/collapseIcon.vue'

const props = defineProps({
  showCollapseIcon: {
    type: Boolean,
    default: false,
  },
  showBreadcrumb: {
    type: Boolean,
    default: true,
  },
})
</script>

<style scoped lang="scss">
.tool-bar-lf {
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  white-space: nowrap;
}
</style>
