<!--
 * @Author: SHH
 * @email: 3045755645@qq.com
 * @LastEditors: SHH
 * @LastEditTime: 2026-03-06 00:00:00
 * @Description: 操作日志管理
 * @FilePath: /rapid-framework/src/pages/system/log.vue
-->
<template>
  <ProTable
    ref="proTableRef"
    :table-data-mth="page"
    :columns="columns"
    :form="form"
    :search-data="searchData"
    dialog-tile="表单弹窗"
    dialog-width="1200"
    :pagination-data="paginationData"
    @search="handleSearch"
    @dialog-confirm="dialogConfirm"
    @pagination-change="handlePaginationChange"
  >
    <template #btn>
      <el-button v-if="useHasPermission('create')" type="primary" icon="Plus" @click="handleCreate">新增</el-button>
    </template>
    <template #operations="scope">
      <el-button v-if="useHasPermission('update')" size="small">编辑</el-button>
      <el-button v-if="useHasPermission('delete')" size="small" type="danger">删除</el-button>
    </template>

    <!-- 弹窗 -->
    <template #dialogCont>
      <div style="height: 400rem">
        <ProForm
          ref="proFormRef"
          :form="form"
          :col-span="12"
          :columns="columns"
          label-width="120rem"
          @submit="handleSubmit"
        >
          <template #formSlot1="scope">这里是完全自定义内容</template>
          <template #formSlot2="scope">这里是保留form的label标题，自定义表单框内容</template>
        </ProForm>
      </div>
    </template>
  </ProTable>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'

import { page, IPageParamsDto } from '@/api/base/mods/operationLogManage/page'
import ProForm from '@/components/ProForm.vue' // 导入组件
import ProTable from '@/components/ProTable.vue' // 导入组件
import { useHasPermission } from '@/composables/usePermission'

interface ProFormInstance {
  getFormData: () => Record<string, any>
  onRefresh: () => Record<string, any>
  validate: (callback?: (valid: boolean) => void) => boolean
}

const searchData = ref({})
const form = reactive({})
const proTableRef = ref<typeof ProTable>()
const proFormRef = ref<ProFormInstance | null>(null)
const paginationData = ref({
  pageSize: 10,
  pageNumber: 1,
  total: 0,
})
const dialogConfirm = () => {
  if (proFormRef.value) {
    proFormRef.value.validate((valid: boolean) => {
      if (valid) {
        const formData = proFormRef.value?.getFormData()
        console.log('Form data:', formData)
        // 这里可以添加提交表单的逻辑
      } else {
        console.log('表单验证失败')
        return false
      }
    })
  }
}
const columns = ref([
  {
    label: '请求方法描述',
    dataKey: 'description',
    isSearch: true,
    isTable: true,
    formType: 'input',
  },
  {
    label: '请求耗时(ms)',
    dataKey: 'elapse',
    isTable: true,
    formType: 'input',
  },
  {
    label: 'ID',
    dataKey: 'id',
    isTable: true,
    formType: 'input',
  },
  {
    label: '请求IP地址',
    dataKey: 'ip',
    isSearch: true,
    isTable: true,
    formType: 'input',
  },
  {
    label: '是否成功',
    dataKey: 'ok',
    isTable: true,
    formType: 'switch',
  },
  {
    label: '请求方法、路径',
    dataKey: 'requestLine',
    isTable: true,
    formType: 'input',
  },
  {
    label: '请求时间',
    dataKey: 'requestedAt',
    isSearch: true,
    isTable: true,
    formType: 'datePicker',
    pickerType: 'datetime',
    format: 'YYYY-MM-DD HH:mm:ss',
    valueFormat: 'YYYY-MM-DD HH:mm:ss',
  },
  {
    label: '响应码',
    dataKey: 'responseCode',
    isTable: true,
    formType: 'input',
  },
  {
    label: '响应消息',
    dataKey: 'responseMessage',
    isTable: true,
    formType: 'input',
  },
  {
    label: '日志类型',
    dataKey: 'type',
    isSearch: true,
    isTable: true,
    formType: 'select',
    options: [
      { label: 'API', value: 'api' },
      { label: '业务', value: 'business' },
      { label: '登录-登出', value: 'login-logout' },
      { label: '其他', value: 'others' },
      { label: '系统', value: 'system' },
    ],
  },
  {
    label: '用户帐号',
    dataKey: 'userCode',
    isSearch: true,
    isTable: true,
    formType: 'input',
  },
  {
    label: '用户ID',
    dataKey: 'userId',
    isTable: true,
    formType: 'input',
  },
  {
    label: '用户名字',
    dataKey: 'username',
    isSearch: true,
    isTable: true,
    formType: 'input',
  },
])

const handleCreate = () => {
  proTableRef.value?.openDialog()
}
const handleSubmit = (formData?: Record<string, any>) => {
  const form = proFormRef.value?.getFormData()
  console.log('Form data:', form)
}
const handlePaginationChange = (params: Record<string, any>) => {
  console.log('分页参数:', params)
}
const handleSearch = (formData: Record<string, any>) => {
  // 传递搜索数据到父组件
  console.log('search', formData)
}
</script>
