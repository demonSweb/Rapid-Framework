<!--
 * @Author: SHH
 * @email: 3045755645@qq.com
 * @LastEditors: SHH
 * @LastEditTime: 2026-02-28 14:59:05
 * @Description: 
 * @FilePath: /rapid-framework/src/components/ProTable/index.vue
-->
<template>
  <div class="operat">
    <slot name="btn" />
  </div>
  <el-table :data="tableData" v-bind="$attrs">
    <el-table-column
      v-for="(item, index) in tableColumns"
      :key="index"
      :prop="item.dataKey"
      :label="item.label"
      :width="item.width"
    >
      <template #default="scope">
        <span v-if="!item.tableSlot">
          {{ scope.row[item.dataKey] }}
        </span>

        <slot v-else :index="scope.$index" :name="item.tableSlot" :row="scope.row" />
      </template>
    </el-table-column>
  </el-table>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
// 组件支持el-table组件的所有属性

// 接收父组件传入的属性
interface Props {
  tableData?: Array<any> // 控制对话框显示隐藏
  columns?: Array<{
    label: string
    dataKey: string
    isTable?: boolean
    width?: number | string
    tableSlot?: string
  }> // 表格列配置
}

const props = defineProps<Props>()

// 过滤出 isTable 为 true 的列
const tableColumns = computed(() => {
  return props.columns?.filter((item) => item.isTable === true) || []
})

// 定义组件发出的事件
interface Emits {
  (e: 'update:tableData', value: Array<any>): void // 更新 tableData 值
}

const emit = defineEmits<Emits>()

// 使用计算属性控制 tableData 状态
const tableData = computed({
  get: () => props.tableData,
  set: (value) => emit('update:tableData', value ?? []),
})
</script>
<style scoped>
.operat {
  padding: 10rem 0;
  text-align: right;
}
</style>
