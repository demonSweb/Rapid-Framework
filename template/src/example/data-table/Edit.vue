<!--
 * @Author: SHH
 * @email: 3045755645@qq.com
 * @LastEditors: SHH
 * @LastEditTime: 2026-02-28 17:51:50
 * @Description: 
 * @FilePath: /rapid-framework/src/pages/example/pro-table/data.vue
-->
<template>
  <DataTable :table-data="tableData" :columns="columns">
    <template #addressSlot="scope">
      <span style="margin-left: 10px">{{ scope.row.address }}</span>
    </template>
    <template #operations="scope">
      <el-button v-show="useHasPermission('add')" size="small">Add</el-button>
      <el-button v-if="useHasPermission('edit')" size="small">Edit</el-button>
      <el-button v-if="useHasPermission('delete')" size="small" type="danger">Delete</el-button>
    </template>
  </DataTable>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

import DataTable from '@/components/DataTable.vue' // 导入组件
import { useHasPermission } from '@/composables/usePermission'

const columns = [
  { dataKey: 'date', label: 'Date', width: 180, isTable: true },
  { dataKey: 'name', label: 'Name', width: 180, isTable: true },
  { dataKey: 'address', label: 'Address', tableSlot: 'addressSlot', isTable: true },
  { dataKey: 'operations', label: 'operations', tableSlot: 'operations', isTable: true },
]

const tableData = ref([
  {
    date: '2016-05-03',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-02',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-04',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-01',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
])
</script>
