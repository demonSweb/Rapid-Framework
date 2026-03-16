<!--
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-01-07 10:43:44
 * @LastEditors: shanhaihong 3045755645@qq.com
 * @LastEditTime: 2025-07-18 14:25:12
 * @FilePath: /speed-admin/src/widgets/loading/index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="loading-box">
    <div class="loading-wrap">
      <span class="dot dot-spin">
        <i />
        <i />
        <i />
        <i />
      </span>
    </div>
  </div>
</template>

<script setup lang="ts" name="Loading"></script>

<style scoped lang="scss">
@use './index.scss' as *;
</style>
