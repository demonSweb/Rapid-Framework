<template>
  <!-- 行为验证码-拼图 -->
  <div class="codema2 container" style="position: relative">
    <el-icon :size="20" color="#000" class="refresh" @click="referCaptchaImg">
      <RefreshRight />
    </el-icon>
    <img class="img1" :src="captchaImg" alt="" />
    <img class="img2 draggable" :src="captchaImg1" :style="{ left: marginLeft + 'px' }" alt="" />
  </div>
  <div class="image-slide-div">
    <div class="image-slide-text">
      <span class="image-slide-tips">
        {{ showTips ? '向右拖动滑块完成拼图' : '&nbsp;' }}
      </span>
    </div>
    <div :style="slideStyle" class="slide-div">
      <el-button :style="slideButtonStyle" class="slide-button" type="primary" @mousedown="handleDrag">
        <el-icon v-if="result == 'default'" :size="20" color="#ddd">
          <Right />
        </el-icon>
        <el-icon v-if="result == 'success'" :size="20" color="#ddd">
          <Check />
        </el-icon>
        <el-icon v-if="result == 'error'" :size="20" color="#ddd">
          <Close />
        </el-icon>
      </el-button>
    </div>
  </div>
</template>
<script setup lang="ts">
import { Check, Close, RefreshRight, Right } from '@element-plus/icons-vue'

import { mods } from '@/api/base'

import type {
  // CaptchaResponse,
  SlideButtonStyle,
  ValidateResult,
} from '@/types/modules/login'

const emit = defineEmits<{
  (e: 'referCaptchaImg', token: string): void
  (e: 'checkBehavior', offset: number): void
}>()

// 状态管理
const showTips = ref(true)
const marginLeft = ref(0)
const result = ref<ValidateResult>('default')
const captchaImg = ref<string>('')
const captchaImg1 = ref<string>('')

// 样式管理
const slideStyle = reactive({
  background: '',
  transition: '' as string | undefined,
  width: '',
})

const slideButtonStyle = reactive<SlideButtonStyle>({
  transition: null,
  background: '',
  color: null,
  border: null,
  marginLeft: '',
  transform: '',
})

// 刷新验证码
const referCaptchaImg = async () => {
  try {
    result.value = 'default'
    marginLeft.value = 0
    slideStyle.width = '0px'
    slideButtonStyle.marginLeft = '0px'
    slideButtonStyle.transform = 'translateX(0px)'
    slideButtonStyle.color = null
    slideButtonStyle.border = null
    slideButtonStyle.background = ''
    slideStyle.transition = 'all 0.5s ease'
    slideButtonStyle.transition = 'margin-left 0.5s ease'
    showTips.value = true

    const captchaRes = await mods.captcha.behaviorCaptcha()
    captchaImg.value = captchaRes.data?.second ?? ''
    captchaImg1.value = captchaRes.data?.third ?? ''
    emit('referCaptchaImg', captchaRes.data?.first ?? '')
  } catch (error) {
    console.error('刷新验证码失败:', error)
  }
}

// 拖动相关方法
const dragChangeSildeStyle = () => {
  slideStyle.background = 'rgba(25,145,250,0.5)'
  slideStyle.transition = undefined
  slideButtonStyle.transition = 'margin-left ease 0.5s'
  slideButtonStyle.background = '#3d81ef'
}

const handleDrag = (event: MouseEvent) => {
  const startX = event.clientX
  dragChangeSildeStyle()

  const handleMove = (e: MouseEvent) => {
    const moveX = e.clientX
    const offset = Math.min(Math.max(moveX - startX, 0), 260)
    slideStyle.width = `${offset}px`
    slideButtonStyle.transform = `translateX(${offset}px)`
    marginLeft.value = offset
  }

  const handleUp = () => {
    document.removeEventListener('mousemove', handleMove)
    document.removeEventListener('mouseup', handleUp)
    emit('checkBehavior', marginLeft.value)
  }

  document.addEventListener('mousemove', handleMove)
  document.addEventListener('mouseup', handleUp)
  requestAnimationFrame(() => handleMove(event))
}

// 验证结果处理
const handleSuccess = () => {
  result.value = 'success'
  showTips.value = false
  slideStyle.background = '#d2f4ef'
  slideButtonStyle.background = '#10b2bc'
  slideButtonStyle.color = 'white'
  slideButtonStyle.border = '1px solid #10b2bc'
}

const handleError = () => {
  result.value = 'error'
  slideStyle.background = 'rgba(245,122,122,0.5)'
  slideButtonStyle.background = '#f57a7a'
  slideButtonStyle.transition = 'margin-left ease 0.5s'
  slideButtonStyle.color = 'white'
  slideButtonStyle.border = '1px solid #f57a7a'
}

// 生命周期
onDeactivated(() => {
  document.removeEventListener('mousemove', handleDrag)
  document.removeEventListener('mouseup', handleDrag)
})

// 暴露方法
defineExpose({
  referCaptchaImg,
  handleSuccess,
  handleError,
})
</script>
