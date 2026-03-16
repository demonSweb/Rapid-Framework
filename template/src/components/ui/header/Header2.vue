<!--
 * @Author: SHH
 * @email: 3045755645@qq.com
 * @LastEditors: SHH
 * @LastEditTime: 2026-02-27 17:57:01
 * @Description: 
 * @FilePath: /rapid-framework/src/widgets/ui/header/index2.vue
-->
<template>
  <div class="header1">
    <div class="title" @click="clickHeader()">
      <img v-if="hasLogo" src="@/assets/images/logo.png" alt="" />
      <span>{{ proName }}</span>
    </div>
    <slot />
  </div>
</template>

<script setup>
import { ref } from 'vue'

// 定义组件名称
defineOptions({
  name: 'Tit2',
})

// 定义props
const props = defineProps({
  // 是否显示logo
  hasLogo: {
    type: Boolean,
    default: true,
  },
})

// 定义响应式数据
const proName = ref('proName')
const active = ref(false)

// 定义方法
const clickHeader = () => {
  // 点击头部事件处理
}
</script>

<style lang="scss" scoped>
.header1 {
  position: relative;
  z-index: 1;
  background: url('@/images/theme/header/header2.png') no-repeat;
  background-size: 100% 100%;
  width: 100%;
  height: 100%;

  .title {
    height: 90%;
    font-size: 40px;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;

    span {
      font-family: YouSheBiaoTiHei;
      font-weight: 400;
      color: #ffffff;
      background: linear-gradient(0deg, #6ab3f6 0%, #fff 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    img {
      width: 100rem;
      float: left;
      margin: 10px 0 10px 10px;
    }
  }
}
</style>
