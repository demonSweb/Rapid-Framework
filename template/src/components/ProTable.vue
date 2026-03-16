<template>
  <div class="pro-table">
    <ProSearch
      :search-data="searchData"
      :columns="columns"
      label-width="120rem"
      @search="handleSearch"
      @refresh="handleRefresh"
    />
    <DataTable :table-data="internalTableData" :columns="columns" height="100%">
      <template v-for="(_, name) in $slots" #[name]="slotData">
        <slot :name="name" v-bind="slotData" />
      </template>
    </DataTable>
    <el-pagination
      v-model:current-page="pageNumber"
      v-model:page-size="pageSize"
      style="margin-top: 10rem"
      :page-sizes="[100, 200, 300, 400]"
      :disabled="disabled"
      :background="background"
      layout="total, sizes, prev, pager, next, jumper"
      :total="total"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    />
    <ProDialog
      v-model="dialogVisible"
      :title="props.dialogTile"
      :width="dialogWidth"
      draggable
      @confirm="onDialogConfirm"
      @cancel="onDialogCancel"
      @open="onDialogOpen"
      @opened="onDialogOpened"
      @close="onDialogClose"
      @closed="onDialogClosed"
      @open-auto-focus="onDialogOpenAutoFocus"
      @close-auto-focus="onDialogCloseAutoFocus"
    >
      <slot name="dialogCont" />
      <slot name="dialogFooter" />
    </ProDialog>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, watch } from 'vue'

import DataTable from '@/components/DataTable.vue' // 导入组件
import ProDialog from '@/components/ProDialog.vue' // 导入组件
import ProSearch from '@/components/ProSearch.vue' // 导入组件

const dialogVisible = ref(false)

// 接收父组件传入的属性
interface Props {
  dialogTile?: string // 对话框标题
  dialogWidth?: string // 对话框宽度
  tableData?: Array<any> // 控制对话框显示隐藏
  searchData?: Record<string, any>
  itemWidth?: string
  labelWidth?: string
  columns?: Array<any> // 表格列配置
  tableDataMth?: (options?: any) => Promise<any> // 表格数据方法
  paginationData?: {
    pageSize?: number // 每页条数
    pageNumber?: number // 当前页码
    total?: number // 总条数
  } // 分页参数
}

const props = withDefaults(defineProps<Props>(), {
  tableData: () => [],
  columns: () => [],
  searchData: () => ({}),
  paginationData: () => ({
    pageSize: 10,
    pageNumber: 1,
    total: 0,
  }),
})

// 定义事件
const emit = defineEmits<{
  (e: 'dialogOpen'): void
  (e: 'dialogOpened'): void
  (e: 'dialogClose'): void
  (e: 'dialogClosed'): void
  (e: 'dialogOpen-auto-focus'): void
  (e: 'dialogClose-auto-focus'): void
  (e: 'dialogCancel'): void
  (e: 'dialogConfirm'): void
  (e: 'paginationChange', pagination: Record<string, any>): void
  (e: 'search', formData: Record<string, any>): void
}>()

// 响应式表格数据
const internalTableData = ref<any[]>([])

// 通用的表格数据请求方法
const fetchTableData = async (params?: Record<string, any>) => {
  if (props.tableDataMth) {
    try {
      // 构建请求参数，包含搜索数据、分页参数和自定义参数
      const requestParams = {
        pageNumber: pageNumber.value,
        pageSize: pageSize.value,
        ...props.searchData, // 携带搜索数据
        ...params, // 携带自定义参数
      }
      const result = await props.tableDataMth(requestParams)
      internalTableData.value = result.data?.rows || []
      // 更新总条数
      if (result.data?.total !== undefined) {
        total.value = parseInt(result.data.total)
      }
    } catch (error) {
      console.error('Failed to load table data:', error)
      internalTableData.value = []
    }
  }
}

// 加载表格数据
const loadTableData = async () => {
  if (props.tableDataMth) {
    await fetchTableData()
  } else {
    internalTableData.value = props.tableData || []
  }
}

// 组件挂载时加载数据
onMounted(() => {
  loadTableData()
})

// 监听 props.tableData 变化
watch(
  () => props.tableData,
  () => {
    if (!props.tableDataMth) {
      internalTableData.value = props.tableData || []
    }
  },
  { deep: true }
)

// 监听 props.tableDataMth 变化
watch(
  () => props.tableDataMth,
  () => {
    loadTableData()
  }
)

// 监听外部传入的分页参数变化
watch(
  () => props.paginationData,
  (newVal) => {
    if (newVal) {
      pageNumber.value = newVal.pageNumber || 1
      pageSize.value = newVal.pageSize || 10
      // 只有当外部明确设置了 total 时才更新，否则保持 API 返回的 total 值
      if (newVal.total !== undefined) {
        total.value = newVal.total
      }
    }
  },
  { deep: true }
)

const onDialogOpen = () => {
  console.log('打开')
  emit('dialogOpen')
}
const onDialogOpened = () => {
  console.log('打开动画结束')
  emit('dialogOpened')
}
const onDialogClose = () => {
  console.log('关闭')
  emit('dialogClose')
}
const onDialogClosed = () => {
  console.log('关闭动画结束')
  emit('dialogClosed')
}
const onDialogOpenAutoFocus = () => {
  console.log('自动聚焦开启')
  emit('dialogOpen-auto-focus')
}
const onDialogCloseAutoFocus = () => {
  console.log('自动聚焦关闭')
  emit('dialogClose-auto-focus')
}
const onDialogCancel = () => {
  console.log('取消')
  emit('dialogCancel')
}
const onDialogConfirm = () => {
  console.log('点击确定')
  emit('dialogConfirm')
}
const openDialog = () => {
  dialogVisible.value = true
}
// 处理提交事件
const handleSearch = async (formData: Record<string, any>) => {
  console.log('Form submitted:', formData)

  if (props.tableDataMth) {
    await fetchTableData(formData)
  } else {
    // 传递搜索数据到父组件
    emit('search', formData)
  }
}

// 处理提交事件
const handleRefresh = async (formData: Record<string, any>) => {
  if (props.tableDataMth) {
    pageNumber.value = 1
    await fetchTableData(formData)
  } else {
    // 传递搜索数据到父组件
    emit('search', formData)
  }
}

// ===============
const pageNumber = ref(props.paginationData?.pageNumber || 1)
const pageSize = ref(props.paginationData?.pageSize || 10)
const total = ref(props.paginationData?.total || 0)
const background = ref(false)
const disabled = ref(false)

const handleSizeChange = (val: number) => {
  console.log(`${val} items per page`)
  handlePaginationChange(pageNumber.value, val)
}
const handleCurrentChange = (val: number) => {
  console.log(`current page: ${val}`)
  handlePaginationChange(val, pageSize.value)
}

// 处理分页变化
const handlePaginationChange = async (newCurrentPage: number, newPageSize: number) => {
  if (props.tableDataMth) {
    // 更新分页参数
    pageNumber.value = newCurrentPage
    pageSize.value = newPageSize
    // 调用通用方法获取数据
    await fetchTableData()
  } else {
    // 对外抛出分页数据
    emit('paginationChange', {
      pageNumber: newCurrentPage,
      pageSize: newPageSize,
      ...props.searchData, // 携带搜索数据
    })
  }
}
defineExpose({
  openDialog,
})
</script>

<style scoped lang="scss">
.pro-table {
  width: 100%;
  display: flex;
  flex-direction: column;
  height: 100%;
}
</style>
