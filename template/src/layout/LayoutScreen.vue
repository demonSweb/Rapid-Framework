<template>
  <div class="layout-screen">
    <div class="header"></div>
    <div class="content">
      <router-view></router-view>
    </div>
    <div class="footer"></div>
  </div>
</template>
<style scoped lang="scss">
layout-screen {
  height: 100%;
  display: flex;
  flex-direction: column;
  .header {
    height: $screen-header-height;
    width: 100%;
    background-color: $base-color-primary;
  }
  .content {
    flex: 1;
  }
  .footer {
    height: 60px;
    background-color: $base-color-primary;
  }
}
</style>
