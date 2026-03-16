<!--
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-01-03 18:16:01
 * @LastEditors: SHH 3045755645@qq.com
 * @LastEditTime: 2026-01-06 17:42:15
 * @FilePath: /speed-admin2/src/views/login/components/LoginForm.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <el-form ref="loginFormRef" :model="loginForm" :rules="loginRules" size="large">
    <el-form-item prop="code">
      <el-input v-model="loginForm.code" placeholder="账号">
        <template #prefix>
          <img alt="" class="tips" src="@/assets/images/login/user.png" />
        </template>
      </el-input>
    </el-form-item>
    <el-form-item prop="password">
      <el-input
        v-model="loginForm.password"
        type="password"
        placeholder="密码"
        show-password
        autocomplete="new-password"
      >
        <template #prefix>
          <img alt="" class="tips" src="@/assets/images/login/pwd.png" />
        </template>
      </el-input>
    </el-form-item>
    <!-- 图形验证码 -->
    <el-form-item prop="captcha">
      <el-input
        ref="password"
        v-model="loginForm.captcha"
        auto-complete="on"
        class="code-input"
        name="captcha"
        placeholder="验证码"
        tabindex="3"
        type="text"
      >
        <template #prefix>
          <img alt="" class="tips" src="@/assets/images/login/code.png" />
        </template>
      </el-input>

      <div class="codema">
        <img alt="" :src="captchaImg" @click="referImageCaptcha" />
      </div>
    </el-form-item>
  </el-form>
</template>

<script setup lang="ts">
import type { FormInstance, FormRules } from 'element-plus'
import { ElMessage, ElNotification } from 'element-plus'
// import { useRouter } from "vue-router";

import { defs, mods } from '@/api/base'
import { HOME_URL } from '@/config'
import { useEnv } from '@/composables/useEnv'
import { useUserStore } from '@/stores/userStore.'
import { passwordEncryption } from '@/utils'

interface LoginResult {
  first?: string
  second?: string
}
const SYSTEM_NAME = useEnv('VITE_SYSTEM_NAME')
const router = useRouter()
const userStore = useUserStore()
const captchaImg = ref<string>('')
// type FormInstance = InstanceType<typeof ElForm>;
const loginFormRef = ref<FormInstance>()
const loginRules = reactive<FormRules<defs.LoginDto>>({
  code: [
    { required: true, message: '请输入账号', trigger: 'blur' },
    { min: 2, message: '账号长度不能小于2位', trigger: 'blur' },
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 8, max: 20, message: '密码长度应在8-20个字符之间', trigger: 'blur' },
    {
      pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[^]{8,20}$/,
      message: '密码必须包含大小写字母和数字',
      trigger: 'blur',
    },
  ],
  captcha: [{ required: true, message: '请完成验证', trigger: 'blur' }],
})

const loading = ref(false)
const loginForm = reactive<defs.LoginDto>({
  captcha: '',
  captchaToken: '',
  code: '',
  password: '',
  passwordToken: '',
})

onMounted(async () => {
  // 初始化加载验证码

  referImageCaptcha()
})

// 触发登陆
const login = async () => {
  loading.value = true
  try {
    loading.value = true
    // 1. 获取加密key
    const keyRes = await mods.key.key()
    if (keyRes.data?.first) {
      loginForm.passwordToken = keyRes.data.first
    }

    const key = keyRes.data?.second
    // 2. 加密处理
    const loginParams = {
      ...loginForm,
      password: loginForm.password ? passwordEncryption(loginForm.password, key ?? '') : '',
      captcha: loginForm.captcha ? loginForm.captcha : '',
    }
    // 3. 执行登录
    const loginResult: any = await userStore.login(loginParams)
    console.log(loginResult)
    if (loginResult.code == 200) {
      // 4. 登录成功处理
      router.push(HOME_URL)
      ElNotification({
        title: SYSTEM_NAME,
        message: '欢迎登录本系统',
        type: 'success',
        duration: 3000,
      })
    } else {
      referImageCaptcha()
    }
  } catch (error) {
    console.error('登录失败:', error)
    ElMessage.error('登录失败,请重试')
  } finally {
    loading.value = false
  }
}

//刷新验证码
const referImageCaptcha = async () => {
  const captcha = await mods.captcha.imageCaptcha()
  console.log(captcha)
  captchaImg.value = captcha?.data?.second || ''
  loginForm.captchaToken = captcha?.data?.first
}

// 重置表单
const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.resetFields()
}
//验证登陆
const doLogin = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.validate(async (valid) => {
    if (!valid) return
    login()
  })
}
// 暴露方法
defineExpose({
  doLogin: () => doLogin(loginFormRef.value),
  resetForm: () => resetForm(loginFormRef.value),
})
</script>
<style lang="scss">
@use '../index.scss' as *;
</style>
