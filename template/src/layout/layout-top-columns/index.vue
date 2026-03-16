<!--
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-01-03 14:10:45
 * @LastEditors: shanhaihong 3045755645@qq.com
 * @LastEditTime: 2025-07-10 13:45:54
 * @FilePath: /speed-admin2/src/layout/LayoutTopColumns/index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<!-- 分栏布局 -->
<template>
  <el-container>
    <el-header>
      <div class="logo flx-center">
        <div class="logo flx-center">
          <img class="logo-img" src="/logo.png" alt="" />
        </div>
        <span class="logo-text">
          {{ shortName }}
        </span>
      </div>
      <ToolBarLeft style="margin-left: 30rem" :show-collapse-icon="false" />

      <div class="split-list">
        <div
          v-for="item in menuList"
          :key="item.path"
          class="split-item"
          :class="{
            'split-active': splitActive === item.path || `/${splitActive.split('/')[1]}` === item.path,
          }"
          @click="changeSubMenu(item)"
        >
          <el-icon>
            <component :is="item.meta.icon"></component>
          </el-icon>
          <span class="title">{{ item.meta.title }}</span>
        </div>
      </div>
      <ToolBarRight />
    </el-header>
    <el-container class="layout">
      <el-aside
        :class="{ 'not-aside': !subMenuList.length }"
        :style="{ width: globalStore.isCollapse ? '50rem' : '150rem' }"
      >
        <el-scrollbar>
          <el-menu
            :router="false"
            :default-active="activeMenu"
            :collapse="globalStore.isCollapse"
            :unique-opened="accordion"
            :collapse-transition="false"
            @select="handleMenuClick"
          >
            <SubMenu :menu-list="subMenuList" />
          </el-menu>
        </el-scrollbar>
      </el-aside>
      <el-container>
        <Main />
      </el-container>
    </el-container>
  </el-container>
</template>

<script setup lang="ts" name="layoutColumns">
import { useEnv } from '@/composables/useEnv'
import ToolBarLeft from '@/layout/components/header/ToolBarLeft.vue'
import ToolBarRight from '@/layout/components/header/ToolBarRight.vue'
import Main from '@/layout/components/main/index.vue'
import SubMenu from '@/layout/components/menu/SubMenu.vue'
import { useGlobalStore } from '@/stores/global'

const shortName = useEnv('VITE_SYSTEM_SHORT_NAME')
const globalStore = useGlobalStore()

const route = useRoute()
const router = useRouter()
const accordion = ref(true)
defineProps<{ menuList: any[] }>()
const activeMenu = computed(() => (route.meta.activeMenu ? route.meta.activeMenu : route.path) as string)
const subMenuList = ref<Menu.MenuOptions[]>([])

const changeSubMenu = (item: any) => {
  splitActive.value = item.path
  if (item.children?.length) {
    subMenuList.value = item.children
  } else {
    subMenuList.value = []
    if (item.path) {
      router.push(item.path)
    }
  }
}
const handleMenuClick = (path: string) => {
  router.push(path)
}
onMounted(() => {
  splitActive.value = route.path
})
const splitActive = ref('')
</script>

<style scoped lang="scss">
@use './index.scss' as *;
</style>
