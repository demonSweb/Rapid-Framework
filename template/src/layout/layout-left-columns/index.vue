<!-- 分栏布局 -->
<template>
  <el-container class="layout">
    <div class="aside-split">
      <div class="logo flx-center">
        <img class="logo-img" src="/logo.png" alt="" />
      </div>
      <el-scrollbar>
        <div class="split-list">
          <div
            v-for="item in menuList"
            :key="item.path"
            class="split-item"
            :class="{
              'split-active': splitActive === item.path,
            }"
            @click="changeSubMenu(item)"
          >
            <el-icon>
              <component :is="item.meta.icon"></component>
            </el-icon>
            <span class="title">{{ item.meta.title }}</span>
          </div>
        </div>
      </el-scrollbar>
    </div>
    <el-aside
      :class="{ 'not-aside': !subMenuList.length }"
      :style="{ width: globalStore.isCollapse ? '50rem' : '150rem' }"
    >
      <div class="logo flx-center">
        <span v-show="subMenuList.length" class="logo-text">
          {{ globalStore.isCollapse ? '' : shortName }}
        </span>
      </div>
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
      <el-header>
        <ToolBarLeft :show-collapse-icon="subMenuList.length > 0" />
        <ToolBarRight />
      </el-header>
      <Main />
    </el-container>
  </el-container>
</template>

<script setup lang="ts" name="layoutColumns">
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
const accordion = ref(true)
const globalStore = useGlobalStore()

// defineProps<{ menuList: baseDefs.SystemResourceTreeVo[] }>()
defineProps<{ menuList: any[] }>()
const activeMenu = computed(() => (route.meta.activeMenu ? route.meta.activeMenu : route.path) as string)

const subMenuList = ref<any[]>([])
// const subMenuList = ref<baseDefs.SystemResourceTreeVo[]>([])

const splitActive = ref()

// change SubMenu
// const changeSubMenu = (item: baseDefs.SystemResourceTreeVo) => {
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
</script>

<style scoped lang="scss">
@use './index.scss' as *;
</style>
