<!--
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-01-03 14:10:45
 * @LastEditors: shanhaihong 3045755645@qq.com
 * @LastEditTime: 2025-04-01 16:38:56
 * @FilePath: /speed-admin2/src/layout/components/Header/components/ThemeSetting.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="theme-setting">
    <i class="toolBar-icon iconfont el-icon-circle-plus" @click="openDrawer"></i>
  </div>
</template>

<script setup lang="ts">
import { useEventStore } from '@/stores/eventStore'
const eventStore = useEventStore()
const openDrawer = () => eventStore.emit('openThemeDrawer', undefined)
</script>
