<!--
 * @Author: shanhaihong
 * @LastEditors: shanhaihong 3045755645@qq.com
 * @LastEditTime: 2025-03-25 17:54:19
 * @Description: 导航菜单
 * @FilePath:  /src/layout/components/menu/sub-menu.vue
-->

<template>
  <template v-for="(menu, index) in menuList" :key="index">
    <template v-if="!menu.meta.isHide && menu.meta.type?.value === 'menu'">
      <el-menu-item :index="menu.path">
        <el-icon v-if="menu.meta.icon">
          <component :is="menu.meta.icon" />
        </el-icon>
        <span>{{ menu.meta.title }}</span>
      </el-menu-item>
    </template>
    <el-sub-menu
      v-if="!menu.meta.isHide && menu.meta.type?.value === 'directory' && menu.children?.length !== 0"
      :index="menu.path"
    >
      <template #title>
        <el-icon v-if="menu.meta.icon">
          <component :is="menu.meta.icon" />
        </el-icon>
        <span>{{ menu.meta.title }}</span>
      </template>
      <SubMenu :menu-list="menu.children || []" />
    </el-sub-menu>
  </template>
</template>

<script setup lang="ts">
// import { baseDefs } from '@/api'
// defineProps<{ menuList: baseDefs.SystemResourceTreeVo[] }>()

defineProps<{ menuList: any[] }>()
</script>

<style lang="scss">
.el-sub-menu .el-sub-menu__title:hover {
  color: var(--el-menu-hover-text-color) !important;
  background-color: transparent !important;
}
.el-menu--collapse {
  .is-active {
    .el-sub-menu__title {
      color: #ffffff !important;
      background-color: var(--el-color-primary) !important;
    }
  }
}
.el-menu-item {
  &:hover {
    color: var(--el-menu-hover-text-color);
  }
  &.is-active {
    color: var(--el-menu-active-color) !important;
    background-color: var(--el-menu-active-bg-color) !important;
  }
}
.vertical,
.classic,
.transverse {
  .el-menu-item {
    &.is-active {
      &::before {
        left: 0;
      }
    }
  }
}
.columns {
  .el-menu-item {
    &.is-active {
      &::before {
        right: 0;
      }
    }
  }
}
</style>
