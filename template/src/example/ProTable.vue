<!--
 * @Author: SHH
 * @email: 3045755645@qq.com
 * @LastEditors: SHH
 * @LastEditTime: 2026-02-28 10:22:07
 * @Description: 
 * @FilePath: /rapid-framework/src/pages/example/pro-dialog.vue
-->
<!-- :tableDataMth="page" -->
<template>
  <ProTable
    ref="proTableRef"
    :table-data="tableData"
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
    <template #addressSlot="scope">
      <span style="margin-left: 10px">66667697697697</span>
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
    <!-- <template #dialogFooter>
      <el-button>自定义关闭</el-button>
      <el-button type="primary">自定义确定</el-button>
    </template> -->
  </ProTable>
</template>

<script lang="ts" setup>
import { handleError, ref } from 'vue'

import { page } from '@/api/base/mods/roleApi/page'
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
  pageSize: 1,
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
    label: '角色名称', // 组件标签文本
    dataKey: 'name', // 表单字段名，对应 form 对象的属性
    isSearch: true, // 是否为搜索组件
    isForm: true, // 是否为表单组件
    isTable: true, // 是否为表格组件
    formType: 'input', // 组件类型，对应 FormWidget 下的组件文件名

    events: {
      // 组件事件监听器
      change: (value: any) => {},
    },
    rules: [
      {
        required: true,
        message: '请输入',
        trigger: 'change',
      },
    ],
  },
  {
    label: 'code', // 组件标签文本
    dataKey: 'code', // 表单字段名，对应 form 对象的属性
    isSearch: true, // 是否为搜索组件
    isTable: true, // 是否为表格组件
    isForm: true, // 是否为表单组件
    formType: 'input', // 组件类型，对应 FormWidget 下的组件文件名
    events: {
      // 组件事件监听器
      change: (value: any) => {},
    },
    rules: [
      {
        required: true,
        message: '请输入',
        trigger: 'change',
      },
    ],
  },
  {
    label: '选择框', // 组件标签文本
    isSearch: true, // 是否为搜索组件
    isForm: true, // 是否为表单组件
    formType: 'select', // 组件类型，对应 FormWidget 下的组件文件名
    dataKey: 'select', // 表单字段名，对应 form 对象的属性
    multiple: true, // 是否为多选框
    // isCheckAll: false, // 是否显示全选框
    clearable: true, // 是否可清除选择
    // 静态下拉选项（优先级低于 optionMth）
    options: [
      { label: '选项1', value: '1' },
      { label: '选项2', value: '2' },
      { label: '选项3', value: '3' },
    ],
    // 动态获取下拉选项的接口方法
    // optionMth: list,
    // 接口返回数据的字段映射，label 对应显示文本字段，value 对应选中值字段
    // optionKey: {
    //   label: 'name',
    //   value: 'id',
    // },
    events: {
      change: (value: any, option: any) => {},
    },
    rules: [
      {
        required: true,
        message: '请选择',
        trigger: 'change',
      },
    ],
  },
  {
    label: '日期选择器', // 组件标签文本
    isSearch: true, // 是否为搜索组件
    isForm: true, // 是否为表单组件
    isTable: true, // 是否为表格组件
    formType: 'datePicker', // 组件类型，对应 FormWidget 下的组件文件名
    dataKey: 'datePicker', // 表单字段名，对应 form 对象的属性
    pickerType: 'date',
    format: 'YYYY-MM-DD',
    valueFormat: 'YYYY-MM-DD',
    events: {
      // 组件事件监听器

      change: (value: any) => {},
    },
  },
])
//表格数据 支持从外部传入；建议直接使用tableDataMth传入请求接口
const tableData = ref([
  {
    name: 'Tom',
    code: '123456',
  },
  {
    name: 'Tom',
    code: '123456',
  },
  {
    name: 'Tom',
    code: '123456',
  },
  {
    name: 'Tom',
    code: '123456',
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
