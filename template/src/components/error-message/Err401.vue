<!--
 * @Author: shanhaihong
 * @LastEditors: shanhaihong 3045755645@qq.com
 * @LastEditTime: 2025-01-08 15:07:23
 * @Description: 
 * @FilePath: /speed-admin/src/components/ErrorMessage/403.vue
-->
<template>
  <div class="not-container">
    <img src="@/assets/images/error/404.png" class="not-img" alt="403" />
    <div class="not-detail">
      <h4>当前账号无任何菜单权限</h4>
      <h4>请联系系统管理员</h4>
      <el-button type="primary" @click="logout">退出</el-button>
    </div>
  </div>
</template>

<script setup lang="ts" name="403">
import { ElMessage } from 'element-plus'

import { useRouter } from 'vue-router'

import { LOGIN_URL } from '@/config'
import { useUserStore } from '@/stores/userStore.'

const router = useRouter()
const userStore = useUserStore()

// 退出登录
const logout = async () => {
  // 执行退出登录接口
  await userStore.logout().then(() => {
    router.replace(LOGIN_URL)
    ElMessage.success('退出登录成功！')
  })
}
</script>

<style scoped lang="scss">
@use './index.scss' as *;
</style>
