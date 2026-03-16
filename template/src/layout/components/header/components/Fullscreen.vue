<!--
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-04-01 16:07:15
 * @LastEditors: SHH
 * @LastEditTime: 2026-03-12 11:24:02
 * @FilePath: /rapid-framework/src/layout/components/header/components/fullscreen.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="fullscreen">
    <!-- <i
      :class="['iconfont', isFullscreen ? 'icon-suoxiao' : 'icon-fangda']"
      class="toolBar-icon"
      @click="handleFullScreen"
    ></i> -->
  </div>
</template>

<script setup lang="ts">
// import screenfull from 'screenfull'

// const isFullscreen = ref(screenfull.isFullscreen)

onMounted(() => {
  // screenfull.on('change', () => {
  //   if (screenfull.isFullscreen) isFullscreen.value = true
  //   else isFullscreen.value = false
  // })
})

const handleFullScreen = () => {
  // if (!screenfull.isEnabled) ElMessage.warning('当前您的浏览器不支持全屏 ❌')
  // screenfull.toggle()
}
</script>
