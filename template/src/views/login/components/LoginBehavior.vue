<!--
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-01-03 18:16:01
 * @LastEditors: SHH 3045755645@qq.com
 * @LastEditTime: 2026-01-06 17:38:29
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
  </el-form>

  <el-dialog
    v-model="dialogVisible"
    title="滑动验证"
    width="350"
    :show-close="false"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
  >
    <!-- 行为验证码-拼图 -->
    <div>
      <Behavior ref="behavior" @refer-captcha-img="referCaptchaImg" @check-behavior="checkBehavior" />
    </div>
  </el-dialog>
</template>

<script setup lang="ts">
import type { FormInstance, FormRules } from 'element-plus'
import { ElMessage, ElNotification } from 'element-plus'

import { defs, mods } from '@/api/base'
import { MESSAGE_DURATION, HOME_URL } from '@/config'
import { useEnv } from '@/composables/useEnv'
import { useUserStore } from '@/stores/userStore.'
import { captchaEncryption, passwordEncryption } from '@/utils'

import Behavior from './behavior.vue'
// 当前组件类型定义
interface BehaviorRef {
  referCaptchaImg: () => void
  handleSuccess: () => void
  handleError: () => void
}
interface LoginResult {
  first?: string
  second?: string
}
const SYSTEM_NAME = useEnv('VITE_SYSTEM_NAME')
const router = useRouter()
const userStore = useUserStore()
// const tabsStore = useTabsStore();
// const keepAliveStore = useKeepAliveStore();
// =======滑动验证
const behavior = ref<BehaviorRef>()

// ======
const dialogVisible = ref(false)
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
      captcha: loginForm.captcha ? captchaEncryption(loginForm.captcha) : '',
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
    }

    dialogVisible.value = false
  } catch (error) {
    console.error('登录失败:', error)
    dialogVisible.value = false
    ElMessage.error('登录失败,请重试')
  } finally {
    loading.value = false
  }
}

//刷新验证码
const referCaptchaImg = (data: string) => {
  loginForm.captchaToken = data
}
//检查验证码
const checkBehavior = async (offset: number) => {
  try {
    // 添加非空校验
    if (!loginForm.captchaToken) {
      ElMessage({
        type: 'error',
        message: '验证码令牌不存在，请刷新验证码',
        duration: MESSAGE_DURATION,
        grouping: true,
      })
      behavior.value?.handleError()
      await new Promise((resolve) => setTimeout(resolve, 1000))
      behavior.value?.referCaptchaImg()
      return
    }
    const checkRes = await mods.captcha.checkBehaviorCaptcha(loginForm.captchaToken, [[offset]])
    if (checkRes.data.first) {
      behavior.value?.handleSuccess()
      loginForm.captcha = checkRes.data.first
      loginForm.captchaToken = checkRes.data.first
      await login()
    } else {
      await handleVerifyError()
    }
  } catch (error) {
    console.log(error)
    await handleVerifyError()
  }
}
// 验证失败处理逻辑
const handleVerifyError = async () => {
  behavior.value?.handleError()
  ElMessage({
    type: 'error',
    message: '拼图失败，请重试',
    duration: MESSAGE_DURATION,
    grouping: true,
  })

  // 使用 Promise 处理延时
  await new Promise((resolve) => setTimeout(resolve, 1000))
  behavior.value?.referCaptchaImg()
}
//验证登陆
const doLogin = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.validate(async (valid) => {
    if (!valid) return
    // 不同验证码方式触发不同方法

    dialogVisible.value = true
    nextTick(() => {
      if (behavior.value) {
        behavior.value.referCaptchaImg()
      }
    })
  })
}
// 重置表单
const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.resetFields()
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
