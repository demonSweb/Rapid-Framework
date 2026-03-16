<!--
 * @Author: shanhaihong
 * @LastEditors: shanhaihong 3045755645@qq.com
 * @LastEditTime: 2025-12-19 15:04:44
 * @Description: 
 * @FilePath: /speed-admin/src/components/ErrorMessage/403.vue
-->
<template>
  <div class="not-container">
    <img src="@/assets/images/error/403.png" class="not-img" alt="403" />
    <div class="not-detail">
      <h2>403</h2>
      <h4>抱歉，您无权访问该页面~</h4>
      <el-button type="primary" @click="router.back">返回上一页</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<style scoped lang="scss">
@use './index.scss' as *;
</style>
