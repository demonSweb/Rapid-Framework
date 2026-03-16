<!--
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-01-03 14:10:45
 * @LastEditors: shanhaihong 3045755645@qq.com
 * @LastEditTime: 2025-07-15 10:36:06
 * @FilePath: /speed-admin2/src/layout/components/Header/tool-bar-right.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="tool-bar-ri">
    <div class="header-icon">
      <ThemeSetting id="themeSetting" />
      <!-- <AssemblySize id="assemblySize" />
      <Language id="language" />
      <SearchMenu id="searchMenu" />
      
      <Message id="message" />
      <Fullscreen id="fullscreen" /> -->
    </div>

    <Avatar />
  </div>
</template>

<script setup lang="ts">
// import { useUserStore } from '@/stores/user'

// import Message from "./components/Message.vue";
// import Fullscreen from "./components/Fullscreen.vue";
import Avatar from './components/avatar.vue'
// import AssemblySize from "./components/AssemblySize.vue";
// import Language from "./components/Language.vue";
// import SearchMenu from "./components/SearchMenu.vue";
import ThemeSetting from './components/ThemeSetting.vue'
</script>

<style scoped lang="scss">
.tool-bar-ri {
  display: flex;
  align-items: center;
  justify-content: center;
  padding-right: 10px;

  .header-icon {
    display: flex;
    align-items: center;

    & > * {
      margin-left: 21px;
      color: var(--el-header-text-color);
    }
  }
}
</style>
