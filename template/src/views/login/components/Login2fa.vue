<!--
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-01-03 18:16:01
 * @LastEditors: SHH
 * @LastEditTime: 2026-01-14 16:26:52
 * @FilePath: /rapid-framework/src/pages/login/components/login-2fa.vue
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
    <template v-if="step === 2">
      <div class="email-box-1">
        <div>验证码</div>
        <div class="code-input-group">
          <input
            :ref="(el) => (inputRefs[0] = el)"
            v-model="emailCaptcha[0]"
            type="text"
            maxlength="1"
            class="code-input"
            @input="handleInput(0, $event)"
            @keydown="handleKeydown(0, $event)"
            @paste="handlePaste(0, $event)"
          />
          <input
            :ref="(el) => (inputRefs[1] = el)"
            v-model="emailCaptcha[1]"
            type="text"
            maxlength="1"
            class="code-input"
            @input="handleInput(1, $event)"
            @keydown="handleKeydown(1, $event)"
            @paste="handlePaste(1, $event)"
          />
          <input
            :ref="(el) => (inputRefs[2] = el)"
            v-model="emailCaptcha[2]"
            type="text"
            maxlength="1"
            class="code-input"
            @input="handleInput(2, $event)"
            @keydown="handleKeydown(2, $event)"
            @paste="handlePaste(2, $event)"
          />
          <input
            :ref="(el) => (inputRefs[3] = el)"
            v-model="emailCaptcha[3]"
            type="text"
            maxlength="1"
            class="code-input"
            @input="handleInput(3, $event)"
            @keydown="handleKeydown(3, $event)"
            @paste="handlePaste(3, $event)"
          />
          <input
            :ref="(el) => (inputRefs[4] = el)"
            v-model="emailCaptcha[4]"
            type="text"
            maxlength="1"
            class="code-input"
            @input="handleInput(4, $event)"
            @keydown="handleKeydown(4, $event)"
            @paste="handlePaste(4, $event)"
          />
          <input
            :ref="(el) => (inputRefs[5] = el)"
            v-model="emailCaptcha[5]"
            type="text"
            maxlength="1"
            class="code-input"
            @input="handleInput(5, $event)"
            @keydown="handleKeydown(5, $event)"
            @paste="handlePaste(5, $event)"
          />
        </div>
      </div>
    </template>
  </el-form>
</template>
<script setup lang="ts">
import { nextTick } from 'vue' // 从 vue 中导入 nextTick

import type { FormInstance, FormRules } from 'element-plus'
import { ElMessage, ElNotification } from 'element-plus'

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
const step = ref(1)
const emailCaptcha = ref<string[]>(['', '', '', '', '', ''])
const inputRefs = ref<any[]>([])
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
})

const loginForm = reactive<defs.LoginDto>({
  code: '',
  password: '',
  passwordToken: '',
})

// 处理输入事件
const handleInput = (index: number, event: any) => {
  const value = emailCaptcha.value[index]
  if (value.length > 1) {
    emailCaptcha.value[index] = value.slice(0, 1)
  }

  // 只有当输入有效字符时才自动聚焦到下一个输入框
  if (value.length === 1 && index < 5) {
    nextTick(() => {
      const nextInput = inputRefs.value[index + 1]
      if (nextInput) {
        nextInput.focus()
      }
    })
  }
}

// 处理键盘按下事件
const handleKeydown = (index: number, event: KeyboardEvent) => {
  // 处理退格键连续删除
  if (event.key === 'Backspace') {
    // 如果当前输入框有内容，清空当前输入框
    if (emailCaptcha.value[index] !== '') {
      emailCaptcha.value[index] = ''
    } else if (index > 0) {
      // 如果当前输入框为空，聚焦到前一个输入框
      event.preventDefault()
      nextTick(() => {
        const prevInput = inputRefs.value[index - 1]
        if (prevInput) {
          prevInput.focus()
        }
      })
    }
  }

  // 处理删除键 (Delete)
  if (event.key === 'Delete') {
    emailCaptcha.value[index] = ''
  }
}

// 处理粘贴事件
const handlePaste = (index: number, event: ClipboardEvent) => {
  event.preventDefault()
  const pastedData = event.clipboardData!.getData('text').replace(/\D/g, '').substring(0, 6)

  // 将粘贴的数据填充到各个输入框
  for (let i = 0; i < 6; i++) {
    if (i < pastedData.length) {
      emailCaptcha.value[i] = pastedData[i]
    } else {
      emailCaptcha.value[i] = ''
    }
  }

  // 聚焦到最后一个有数据的输入框或最后一个输入框
  const lastFilledIndex = Math.min(pastedData.length, 6) - 1
  nextTick(() => {
    const targetInput = inputRefs.value[Math.max(0, lastFilledIndex)]
    if (targetInput) {
      targetInput.focus()
    }
  })
}

// 触发登陆
const login = async () => {
  try {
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
    }
  } catch (error) {
    console.error('登录失败:', error)
    ElMessage.error('登录失败,请重试')
  } finally {
  }
}

// 验证登陆
const doLogin = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.validate(async (valid) => {
    if (!valid) return
    if (step.value === 1) {
      step.value = 2
    } else {
      login()
    }
  })
}

// 重置表单
const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.resetFields()
  step.value = 1
  emailCaptcha.value = ['', '', '', '', '', '']
}

// 暴露方法
defineExpose({
  doLogin: () => doLogin(loginFormRef.value),
  resetForm: () => resetForm(loginFormRef.value),
})
</script>
<style lang="scss">
@use '../index.scss' as *;

.email-box-1 {
  width: 100%;

  text-align: center;

  .code-input-group {
    display: flex;
    justify-content: center;
    gap: 10rem;
    margin: 10rem 0 20rem 0;

    .code-input {
      width: 40rem;
      height: 45rem;
      border: 1rem solid #e0e0e0;
      border-radius: 4rem;
      text-align: center;
      font-size: 16rem;
      color: rgb(21 111 252) !important;
      background: #ffffff;
      outline: none;

      &:focus {
        border-color: rgb(21 111 252);
        box-shadow: 0 0 0 2rem rgba(21, 111, 252, 0.2);
      }

      &::placeholder {
        color: #cccccc;
      }
    }
  }
}
</style>
