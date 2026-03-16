<!--
 * @Author: SHH
 * @email: 3045755645@qq.com
 * @LastEditors: SHH
 * @LastEditTime: 2026-02-28 17:51:50
 * @Description: 
 * @FilePath: /rapid-framework/src/pages/example/pro-table/data.vue
-->
<template>
  <DataTable :table-data="tableData" :columns="columns" height="600rem"></DataTable>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

import DataTable from '@/components/DataTable.vue' // 导入组件

const columns = [
  { dataKey: 'date', label: 'Date', width: 180, isTable: true },
  { dataKey: 'name', label: 'Name', width: 180, isTable: true },
  { dataKey: 'address', label: 'Address', isTable: true },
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
