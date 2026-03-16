<!--
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-01-07 10:43:56
 * @LastEditors: shanhaihong 3045755645@qq.com
 * @LastEditTime: 2025-01-08 15:05:49
 * @FilePath: /speed-admin2/src/components/ErrorMessage/404.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="not-found">
    <img src="@/assets/images/error/404.svg" alt="404" class="illustration" />
    <p class="desc">抱歉，您访问的页面不存在</p>
    <div class="actions">
      <el-button type="primary" @click="goHome">返回首页</el-button>
      <el-button @click="router.back">返回上一页</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const goHome = () => {
  router.push('/')
}

// const goBack = () => {
//   router.go(-1)
// }
</script>

<style scoped lang="scss">
.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  padding: 20px;
  background-color: #f8f9fa;
  .illustration {
    width: 100%;
    max-width: 400px;
    margin-bottom: 40px;
    animation: float 3s ease-in-out infinite;
  }
  .desc {
    margin-bottom: 40px;
    font-size: 20px;
    color: #666666;
    text-align: center;
  }
  .actions {
    .el-button {
      height: 44px;
      padding: 0 32px;
      font-size: 16px;
      border-radius: 8px;
      &--primary {
        background-color: var(--el-color-primary);
        border-color: var(--el-color-primary);
        &:hover {
          background-color: var(--el-color-primary-light-3);
          border-color: var(--el-color-primary-light-3);
        }
      }
      & + .ht-button {
        margin-left: 16px;
      }
    }
  }
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

// 响应式设计
@media (width <= 768px) {
  .not-found {
    .illustration {
      max-width: 280px;
      margin-bottom: 30px;
    }
    .desc {
      margin-bottom: 30px;
      font-size: 16px;
    }
  }
}
</style>
