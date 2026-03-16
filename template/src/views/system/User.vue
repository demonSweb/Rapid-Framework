<template>
  <ProTable
    ref="proTableRef"
    :table-data="tableData"
    :table-data-mth="page"
    :columns="columns"
    :form="form"
    :search-data="searchData"
    dialog-tile="用户表单"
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

    <template #dialogCont>
      <div style="height: 400rem">
        <ProForm
          ref="proFormRef"
          :form="form"
          :col-span="12"
          :columns="columns"
          label-width="120rem"
          @submit="handleSubmit"
        ></ProForm>
      </div>
    </template>
  </ProTable>
</template>

<script lang="ts" setup>
import { handleError, ref, reactive } from 'vue'

import { page } from '@/api/base/mods/userApi/page'
import ProForm from '@/components/ProForm.vue'
import ProTable from '@/components/ProTable.vue'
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
      } else {
        console.log('表单验证失败')
        return false
      }
    })
  }
}
const columns = ref([
  {
    label: '用户id',
    dataKey: 'id',
    isSearch: false,
    isForm: false,
    isTable: true,
    formType: 'input',
  },
  {
    label: '帐号',
    dataKey: 'code',
    isSearch: true,
    isForm: true,
    isTable: true,
    formType: 'input',
    rules: [
      {
        required: true,
        message: '请输入帐号',
        trigger: 'change',
      },
    ],
  },
  {
    label: '姓名',
    dataKey: 'name',
    isSearch: true,
    isForm: true,
    isTable: true,
    formType: 'input',
    rules: [
      {
        required: true,
        message: '请输入姓名',
        trigger: 'change',
      },
    ],
  },
  {
    label: '邮箱',
    dataKey: 'email',
    isSearch: false,
    isForm: true,
    isTable: true,
    formType: 'input',
  },
  {
    label: '手机号',
    dataKey: 'mobileNumber',
    isSearch: false,
    isForm: true,
    isTable: true,
    formType: 'input',
  },
  {
    label: '身份证号码',
    dataKey: 'identityCardNumber',
    isSearch: false,
    isForm: true,
    isTable: false,
    formType: 'input',
  },
  {
    label: '头像',
    dataKey: 'headImage',
    isSearch: false,
    isForm: true,
    isTable: false,
    formType: 'input',
  },
])
const tableData = ref([])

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
  console.log('search', formData)
}
</script>
