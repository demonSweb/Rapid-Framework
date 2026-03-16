<!--
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-01-03 14:10:45
 * @LastEditors: SHH
 * @LastEditTime: 2026-01-15 14:20:29
 * @FilePath: /rapid-framework/src/pages/login/index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="login-container flx-center">
    <div class="login-box">
      <div class="login-form">
        <div class="login-logo">
          <h2 class="logo-title">{{ SYSTEM_NAME }}</h2>
          <span class="logo-dec">欢迎回来！请输入您的账号密码</span>
        </div>
        <div class="login-cont">
          <!-- <LoginForm /> -->
          <!-- 纯账号密码登录 -->
          <LoginPassword v-if="LOGIN_VER_TYPE === 'password'" ref="loginRef" />
          <!-- 图形验证码登录 -->
          <LoginCaptcha v-if="LOGIN_VER_TYPE === 'captcha'" ref="loginRef" />
          <!-- 行为验证登录 -->
          <LoginBehavior v-if="LOGIN_VER_TYPE === 'behavior'" ref="loginRef" />
          <!-- 手机短信验证码登录 -->
          <LoginSms v-if="LOGIN_VER_TYPE === 'sms'" ref="loginRef" />
          <!-- 双重验证登录 -->
          <Login2Fa v-if="LOGIN_VER_TYPE === '2fa'" ref="loginRef" />

          <div class="form-options">
            <el-checkbox v-model="remember">记住我</el-checkbox>
            <el-link type="primary" underline="never">忘记密码？</el-link>
          </div>
          <div class="login-btn">
            <el-button :icon="RefreshRight" round size="large" @click="resetForm()">重置</el-button>

            <el-button :icon="CircleCheck" round size="large" type="primary" :loading="loading" @click="doLogin()">
              登录
            </el-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts" name="login">
import { RefreshRight, CircleCheck } from '@element-plus/icons-vue'

import { LOGIN_VER_TYPE } from '@/config'
import { useEnv } from '@/composables/useEnv'

import Login2Fa from './components/Login2fa.vue'
import LoginBehavior from './components/LoginBehavior.vue'
import LoginCaptcha from './components/LoginCaptcha.vue'
import LoginPassword from './components/LoginPassword.vue'
import LoginSms from './components/LoginSms.vue'
console.log('login')
const remember = ref(false)
const loading = ref(false)
const loginRef = ref(null as any)
const SYSTEM_NAME = useEnv('VITE_SYSTEM_NAME')
const handleEnterPress = (e: KeyboardEvent) => {
  if (loading.value) return
  if (e.code === 'Enter' || e.code === 'NumpadEnter') {
    doLogin()
  }
}

onMounted(async () => {
  document.addEventListener('keydown', handleEnterPress)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleEnterPress)
})
const resetForm = () => {
  loginRef.value?.resetForm()
}
const doLogin = async () => {
  try {
    loading.value = true
    // 调用子组件的 doLogin 方法获取登录数据
    loginRef.value?.doLogin()
  } catch (error) {
    console.error('登录出错:', error)
  } finally {
    loading.value = false
  }
}
</script>
<style scoped lang="scss">
@use './index.scss' as *;
</style>
