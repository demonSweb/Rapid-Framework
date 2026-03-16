<!--
 * @Author: SHH
 * @email: 3045755645@qq.com
 * @LastEditors: SHH
 * @LastEditTime: 2026-03-12 14:57:33
 * @Description: 
 * @FilePath: /rapid-framework/src/layout/index.vue
-->
<template>
  <component :is="LayoutComponents[LAYOUT_TYPE]" :menu-list="menuList" />
</template>
<script setup lang="ts" name="layout">
// import { baseDefs } from '@/api'
import { LAYOUT_TYPE } from '@/config'
import { useMenuStore } from '@/stores/menuStore'

import LayoutHorizontal from './layout-horizontal/index.vue'
import LayoutLeftColumns from './layout-left-columns/index.vue'
import LayoutTopColumns from './layout-top-columns/index.vue'
import LayoutVertical from './layout-vertical/index.vue'

const menuStore = useMenuStore()

// let menuList = ref<baseDefs.SystemResourceTreeVo[]>([])
const menuList = ref<any[]>([])

const LayoutComponents = {
  vertical: LayoutVertical,
  horizontal: LayoutHorizontal,
  leftColumns: LayoutLeftColumns,
  topColumns: LayoutTopColumns,
}
onMounted(async () => {
  menuList.value = menuStore.menuList
  console.log(menuList.value)
})
</script>

<style scoped lang="scss">
.layout {
  min-width: 600px;
}
</style>
