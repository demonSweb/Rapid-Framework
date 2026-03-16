<!--
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-04-01 16:07:15
 * @LastEditors: shanhaihong 3045755645@qq.com
 * @LastEditTime: 2025-04-01 16:39:16
 * @FilePath: /speed-admin-new/src/layout/components/header/components/collapseIcon.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <el-icon class="collapse-icon" @click="changeCollapse">
    <component :is="props.showCollapseIcon ? 'expand' : 'fold'"></component>
  </el-icon>
</template>

<script setup lang="ts">
import { useGlobalStore } from '@/stores/global'
const props = defineProps({
  showCollapseIcon: {
    type: Boolean,
    default: true,
  },
})
const globalStore = useGlobalStore()
const changeCollapse = () => globalStore.changeCollapse(!globalStore.isCollapse)
</script>

<style scoped lang="scss">
.collapse-icon {
  margin-right: 20px;
  font-size: 22px;
  color: var(--el-header-text-color);
  cursor: pointer;
}
</style>
