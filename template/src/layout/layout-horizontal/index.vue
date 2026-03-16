<!--
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-01-03 14:10:45
 * @LastEditors: shanhaihong 3045755645@qq.com
 * @LastEditTime: 2025-07-15 10:39:19
 * @FilePath: /speed-admin2/src/layout/LayoutHorizontal/index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <el-container class="layout">
    <!-- 侧边栏 -->
    <el-aside>
      <div :class="globalStore.isCollapse ? 'aside-box' : 'collapse-box'">
        <!-- logo -->
        <div class="logo flx-center">
          <img class="logo-img" src="/logo.png" alt="" />
          <span v-if="!globalStore.isCollapse" class="logo-text">
            {{ shortName }}
          </span>
        </div>
        <!-- 导航栏 -->
        <el-scrollbar>
          <el-menu
            :router="false"
            :default-active="activeMenu"
            :collapse="globalStore.isCollapse"
            :unique-opened="false"
            :collapse-transition="false"
            @select="handleMenuClick"
          >
            <SubMenu :menu-list="menuList" />
          </el-menu>
        </el-scrollbar>
      </div>
    </el-aside>
    <!-- 内容体 -->
    <el-container>
      <el-header>
        <ToolBarLeft :show-collapse-icon="true" />
        <ToolBarRight />
      </el-header>
      <Main />
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'

// import { baseDefs } from '@/api'
import { useEnv } from '@/composables/useEnv'
import ToolBarLeft from '@/layout/components/header/ToolBarLeft.vue'
import ToolBarRight from '@/layout/components/header/ToolBarRight.vue'
import Main from '@/layout/components/main/index.vue'
import SubMenu from '@/layout/components/menu/SubMenu.vue'
import { useGlobalStore } from '@/stores/global'

const shortName = useEnv('VITE_SYSTEM_SHORT_NAME')
const route = useRoute()
const router = useRouter()
console.log(router)
const globalStore = useGlobalStore()
// defineProps<{ menuList: baseDefs.SystemResourceTreeVo[] }>()
defineProps<{ menuList: any[] }>()
const activeMenu = computed(() => (route.meta.activeMenu ? route.meta.activeMenu : route.path) as string)

const handleMenuClick = (path: string) => {
  console.log(path)
  router.push(path)
}
</script>

<style scoped lang="scss">
@use './index.scss' as *;
</style>
