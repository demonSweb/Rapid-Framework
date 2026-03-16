<!--
 * @Author: SHH
 * @email: 3045755645@qq.com
 * @LastEditors: SHH
 * @LastEditTime: 2026-03-12 14:57:35
 * @Description: 
 * @FilePath: /rapid-framework/src/layout/layoutSystem.vue
-->
<template>
  <component :is="LayoutComponents[LAYOUT_TYPE]" :menu-list="menuList" />
</template>
<script setup lang="ts" name="layout">
// import { baseDefs } from '@/api'
import { useRouter } from 'vue-router'

import { LAYOUT_TYPE } from '@/config'
import { useMenuStore } from '@/stores/menuStore'

import LayoutHorizontal from './layout-horizontal/index.vue'
import LayoutLeftColumns from './layout-left-columns/index.vue'
import LayoutTopColumns from './layout-top-columns/index.vue'
import LayoutVertical from './layout-vertical/index.vue'

const menuStore = useMenuStore()
const router = useRouter()
console.log(router.options)
// let menuList = ref<baseDefs.SystemResourceTreeVo[]>([])
const menuList = ref<any[]>([])

const LayoutComponents = {
  vertical: LayoutVertical,
  horizontal: LayoutHorizontal,
  leftColumns: LayoutLeftColumns,
  topColumns: LayoutTopColumns,
}

onMounted(async () => {
  console.log('===============')
  console.log(router.options.routes)
  // 获取所有路由（包括静态和动态）
  const allRoutes = router.getRoutes()
  //找到想要展示的布局路由
  const layoutRoute: any = allRoutes.find((route) => route.path === '/')
  const exampleRoute: any = allRoutes.find((route) => route.path === '/Example')
  menuList.value = [...layoutRoute?.children, exampleRoute]
})
</script>

<style scoped lang="scss">
.layout {
  min-width: 600px;
}
</style>
