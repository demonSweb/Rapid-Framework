<!--
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-01-03 14:10:45
 * @LastEditors: SHH
 * @LastEditTime: 2026-03-12 11:11:07
 * @FilePath: /rapid-framework/src/layout/components/main/index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <Tabs v-show="tabs" />
  <el-main>
    <div class="view1">
      <router-view v-slot="{ Component, route }">
        <!-- <transition appear name="fade-transform" mode="out-in"> -->
        <keep-alive :include="keepAliveName">
          <component :is="createComponentWrapper(Component, route)" v-if="isRouterShow" :key="route.fullPath" />
        </keep-alive>
        <!-- </transition> -->
      </router-view>
    </div>
  </el-main>
  <el-footer v-show="footer">
    <Footer />
  </el-footer>
</template>

<script setup lang="ts">
// import { useDebounceFn } from '@vueuse/core'
import { storeToRefs } from 'pinia'

import { LAYOUT_TYPE } from '@/config'
import Footer from '@/layout/components/footer/index.vue'
import Tabs from '@/layout/components/tabs/index.vue'
// import { useGlobalStore } from '@/stores/global'
import { useKeepAliveStore } from '@/stores/keepAlive'

// const globalStore = useGlobalStore()
// const { maximize, isCollapse, tabs, footer } = storeToRefs(globalStore)
const maximize = ref(false)
// const isCollapse = ref(false)
const tabs = ref(false)
const footer = ref(false)
const keepAliveStore = useKeepAliveStore()
const { keepAliveName } = storeToRefs(keepAliveStore)

// 注入刷新页面方法
const isRouterShow = ref(true)
const refreshCurrentPage = (val: boolean) => (isRouterShow.value = val)
provide('refresh', refreshCurrentPage)

// 解决详情页 keep-alive 问题
const wrapperMap = new Map()
function createComponentWrapper(component: any, route: any) {
  if (!component) return
  const wrapperName = route.fullPath
  let wrapper = wrapperMap.get(wrapperName)
  if (!wrapper) {
    wrapper = { name: wrapperName, render: () => h(component) }
    wrapperMap.set(wrapperName, wrapper)
  }
  return h(wrapper)
}

// 监听当前页面是否最大化，动态添加 class
watch(
  () => maximize.value,
  () => {
    const app = document.getElementById('app') as HTMLElement
    if (maximize.value) app.classList.add('main-maximize')
    else app.classList.remove('main-maximize')
  },
  { immediate: true }
)

// 监听布局变化，在 body 上添加相对应的 layout class
watch(
  () => LAYOUT_TYPE,
  () => {
    const body = document.body as HTMLElement
    body.setAttribute('class', LAYOUT_TYPE)
  },
  { immediate: true, deep: true }
)

// 监听窗口大小变化，折叠侧边栏
// const screenWidth = ref(0)
// const listeningWindow = useDebounceFn(() => {
//   screenWidth.value = document.body.clientWidth
// }, 100)
// window.addEventListener('resize', listeningWindow, false)
// onBeforeUnmount(() => {
//   window.removeEventListener('resize', listeningWindow)
// })
</script>

<style scoped lang="scss">
@use './index.scss' as *;
</style>
