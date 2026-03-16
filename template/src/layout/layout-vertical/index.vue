<!--
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-01-03 14:10:45
 * @LastEditors: shanhaihong 3045755645@qq.com
 * @LastEditTime: 2025-07-15 10:39:26
 * @FilePath: /speed-admin2/src/layout/LayoutVertical/index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<!-- 横向布局 -->
<template>
  <el-container class="layout">
    <el-header>
      <div class="logo flx-center">
        <img class="logo-img" src="/logo.png" alt="" />
        <span class="logo-text">{{ shortName }}</span>
      </div>
      <el-menu :default-active="activeMenu" mode="horizontal" :router="false" @select="handleMenuClick">
        <SubMenu :menu-list="menuList" />
      </el-menu>
      <ToolBarRight />
    </el-header>
    <Main />
  </el-container>
</template>

<script setup lang="ts" name="layoutTransverse">
// import { useMenuStore } from '@/stores/menu';
import { useRoute, useRouter } from 'vue-router'

import { baseDefs } from '@/api'
import { useEnv } from '@/composables/useEnv'
import ToolBarRight from '@/layout/components/header/ToolBarRight.vue'
import Main from '@/layout/components/main/index.vue'
import SubMenu from '@/layout/components/menu/SubMenu.vue'

const shortName = useEnv('VITE_SYSTEM_SHORT_NAME')
const route = useRoute()
const router = useRouter()
const activeMenu = computed(() => (route.meta.activeMenu ? route.meta.activeMenu : route.path) as string)
defineProps<{ menuList: baseDefs.SystemResourceTreeVo[] }>()
const handleMenuClick = (path: string) => {
  router.push(path)
}
</script>

<style scoped lang="scss">
@use './index.scss' as *;
</style>
