<!--
 * @Author: SHH 3045755645@qq.com
 * @Date: 2025-01-03 14:10:45
 * @LastEditors: SHH
 * @LastEditTime: 2026-03-12 11:45:38
 * @FilePath: /rapid-framework/src/layout/components/header/components/avatar.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <el-dropdown trigger="click">
    <div class="avatar-box">
      <div class="avatar">
        <el-icon>
          <UserFilled />
        </el-icon>
      </div>
      <!-- <span class="username">{{ username }}</span> -->
    </div>
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item @click="openDialog('infoRef')">
          <el-icon>
            <User />
          </el-icon>
          个人信息
        </el-dropdown-item>
        <el-dropdown-item @click="openDialog('passwordRef')">
          <el-icon>
            <Edit />
          </el-icon>
          修改密码
        </el-dropdown-item>
        <el-dropdown-item divided @click="logout">
          <el-icon>
            <SwitchButton />
          </el-icon>
          退出登录
        </el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>

  <!-- 个人信息框 -->
  <InfoDialog ref="infoRef"></InfoDialog>
  <!-- 修改密码框 -->
  <PasswordDialog ref="passwordRef"></PasswordDialog>
</template>

<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'

import { useRouter } from 'vue-router'

import { LOGIN_URL } from '@/config'
import { useUserStore } from '@/stores/userStore.'

import PasswordDialog from './PasswordDialog.vue'
import InfoDialog from './UserInfoDialog.vue'

const userStore = useUserStore()

// const username = computed(() => userStore.userInfo?.name)

const router = useRouter()

// 退出登录
const logout = () => {
  ElMessageBox.confirm('您是否确认退出登录?', '温馨提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(async () => {
    // 执行退出登录接口
    await userStore.logout().then(() => {
      router.replace(LOGIN_URL)
      ElMessage.success('退出登录成功！')
    })
  })
}

// 打开修改密码和个人信息弹窗
const infoRef = ref<InstanceType<typeof InfoDialog> | null>(null)
const passwordRef = ref<InstanceType<typeof PasswordDialog> | null>(null)
const openDialog = (ref: string) => {
  if (ref == 'infoRef') infoRef.value?.openDialog()
  if (ref == 'passwordRef') passwordRef.value?.openDialog()
}
</script>

<style scoped lang="scss">
.avatar-box {
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  font-size: 22rem;
  cursor: pointer;
  background: #dddddd;
  border-radius: 50%;

  img {
    width: 100%;
    height: 100%;
  }
}

.username {
  margin-left: 10px;
  font-size: 15px;
  color: var(--el-header-text-color);
}
</style>
