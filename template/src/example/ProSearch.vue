<template>
  <ProSearch
    :search-data="searchData"
    :columns="columns"
    label-width="120rem"
    @search="handleSearch"
    @refresh="handleRefresh"
  />
</template>

<script lang="ts" setup>
import { ref, reactive, onMounted } from 'vue'

import { tree } from '@/api/base/mods/departmentApi/tree'
import { list } from '@/api/base/mods/roleApi/list'
import ProSearch from '@/components/ProSearch.vue' // 导入组件

const searchData = reactive({})

// 定义组件列表
const columns = ref([
  {
    label: '输入框', // 组件标签文本
    isSearch: true, // 是否为搜索组件
    formType: 'input', // 组件类型，对应 FormWidget 下的组件文件名
    dataKey: 'input', // 表单字段名，对应 form 对象的属性
    events: {
      // 组件事件监听器

      change: (value: any) => {
        console.log('change:', value)
        console.log('Form data:', searchData)
      },
    },
  },
  {
    label: '数字框', // 组件标签文本
    isSearch: true, // 是否为搜索组件
    formType: 'inputNumber', // 组件类型，对应 FormWidget 下的组件文件名
    dataKey: 'inputNumber', // 表单字段名，对应 form 对象的属性
    events: {
      // 组件事件监听器

      change: (value: any) => {
        console.log('change:', value)
        console.log('Form data:', searchData)
      },
    },
  },
  {
    label: '标签输入框', // 组件标签文本
    isSearch: true, // 是否为搜索组件
    formType: 'inputTag', // 组件类型，对应 FormWidget 下的组件文件名
    dataKey: 'inputTag', // 表单字段名，对应 form 对象的属性
    events: {
      // 组件事件监听器

      change: (value: any) => {
        console.log('change:', value)
        console.log('Form data:', searchData)
      },
    },
  },
  {
    label: '选择框', // 组件标签文本
    isSearch: true, // 是否为搜索组件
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
      change: (value: any, option: any) => {
        console.log('change:', value, option)
        console.log('Form data:', searchData)
      },
    },
  },
  {
    label: '自动完成框', // 组件标签文本
    isSearch: true, // 是否为搜索组件
    formType: 'autocomplete', // 组件类型，对应 FormWidget 下的组件文件名
    dataKey: 'autocomplete', // 表单字段名，对应 form 对象的属性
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
      // 组件事件监听器

      change: (value: any, option: any) => {
        console.log('change:', value, option)
        console.log('Form data:', searchData)
      },
    },
  },
  {
    label: '单选框', // 组件标签文本
    isSearch: true, // 是否为搜索组件
    formType: 'radio', // 组件类型，对应 FormWidget 下的组件文件名
    dataKey: 'radio', // 表单字段名，对应 form 对象的属性
    // 静态下拉选项（优先级低于 optionMth）
    options: [
      { label: '选项1', value: '1' },
      { label: '选项2', value: '2' },
      { label: '选项3', value: '3' },
    ],
    // // 动态获取下拉选项的接口方法
    // optionMth: list,
    // // 接口返回数据的字段映射，label 对应显示文本字段，value 对应选中值字段
    // optionKey: {
    //   label: 'name',
    //   value: 'id',
    // },
    events: {
      // 组件事件监听器

      change: (value: any, option: any) => {
        console.log('change:', value, option)
        console.log('Form data:', searchData)
      },
    },
  },
  {
    label: '多选框', // 组件标签文本
    isSearch: true, // 是否为搜索组件
    formType: 'checkbox', // 组件类型，对应 FormWidget 下的组件文件名
    dataKey: 'checkbox', // 表单字段名，对应 form 对象的属性
    // 静态下拉选项（优先级低于 optionMth）
    options: [
      { label: '选项1', value: '1' },
      { label: '选项2', value: '2' },
      { label: '选项3', value: '3' },
    ],
    // // 动态获取下拉选项的接口方法
    // optionMth: list,
    // // 接口返回数据的字段映射，label 对应显示文本字段，value 对应选中值字段
    // optionKey: {
    //   label: 'name',
    //   value: 'id',
    // },
    events: {
      // 组件事件监听器

      change: (value: any, option: any) => {
        console.log('change:', value, option)
        console.log('Form data:', searchData)
      },
    },
  },
  {
    label: '级联选择', // 组件标签文本
    isSearch: true, // 是否为搜索组件
    formType: 'cascader', // 组件类型，对应 FormWidget 下的组件文件名
    dataKey: 'cascader', // 表单字段名，对应 form 对象的属性
    // 静态下拉选项（优先级低于 optionMth）
    options: [
      {
        value: 1,
        label: 'Asia',
        children: [
          {
            value: 2,
            label: 'China',
            children: [
              { value: 3, label: 'Beijing' },
              { value: 4, label: 'Shanghai' },
              { value: 5, label: 'Hangzhou' },
            ],
          },
          {
            value: 6,
            label: 'Japan',
            children: [
              { value: 7, label: 'Tokyo' },
              { value: 8, label: 'Osaka' },
              { value: 9, label: 'Kyoto' },
            ],
          },
          {
            value: 10,
            label: 'Korea',
            children: [
              { value: 11, label: 'Seoul' },
              { value: 12, label: 'Busan' },
              { value: 13, label: 'Taegu' },
            ],
          },
        ],
      },
      {
        value: 14,
        label: 'Europe',
        children: [
          {
            value: 15,
            label: 'France',
            children: [
              { value: 16, label: 'Paris' },
              { value: 17, label: 'Marseille' },
              { value: 18, label: 'Lyon' },
            ],
          },
          {
            value: 19,
            label: 'UK',
            children: [
              { value: 20, label: 'London' },
              { value: 21, label: 'Birmingham' },
              { value: 22, label: 'Manchester' },
            ],
          },
        ],
      },
      {
        value: 23,
        label: 'North America',
        children: [
          {
            value: 24,
            label: 'US',
            children: [
              { value: 25, label: 'New York' },
              { value: 26, label: 'Los Angeles' },
              { value: 27, label: 'Washington' },
            ],
          },
          {
            value: 28,
            label: 'Canada',
            children: [
              { value: 29, label: 'Toronto' },
              { value: 30, label: 'Montreal' },
              { value: 31, label: 'Ottawa' },
            ],
          },
        ],
      },
    ],
    // 动态获取下拉选项的接口方法
    // optionMth: tree,
    // 接口返回数据的字段映射，label 对应显示文本字段，value 对应选中值字段
    optionKey: {
      label: 'label',
      value: 'value',
    },
    events: {
      // 组件事件监听器

      change: (value: any, option: any) => {
        console.log('change:', value, option)
        console.log('Form data:', searchData)
      },
    },
  },
  {
    label: '树形选择', // 组件标签文本
    isSearch: true, // 是否为搜索组件
    formType: 'treeSelect', // 组件类型，对应 FormWidget 下的组件文件名
    dataKey: 'treeSelect', // 表单字段名，对应 form 对象的属性
    // 静态下拉选项（优先级低于 optionMth）
    options: [
      {
        value: 1,
        label: 'Asia',
        children: [
          {
            value: 2,
            label: 'China',
            children: [
              { value: 3, label: 'Beijing' },
              { value: 4, label: 'Shanghai' },
              { value: 5, label: 'Hangzhou' },
            ],
          },
          {
            value: 6,
            label: 'Japan',
            children: [
              { value: 7, label: 'Tokyo' },
              { value: 8, label: 'Osaka' },
              { value: 9, label: 'Kyoto' },
            ],
          },
          {
            value: 10,
            label: 'Korea',
            children: [
              { value: 11, label: 'Seoul' },
              { value: 12, label: 'Busan' },
              { value: 13, label: 'Taegu' },
            ],
          },
        ],
      },
      {
        value: 14,
        label: 'Europe',
        children: [
          {
            value: 15,
            label: 'France',
            children: [
              { value: 16, label: 'Paris' },
              { value: 17, label: 'Marseille' },
              { value: 18, label: 'Lyon' },
            ],
          },
          {
            value: 19,
            label: 'UK',
            children: [
              { value: 20, label: 'London' },
              { value: 21, label: 'Birmingham' },
              { value: 22, label: 'Manchester' },
            ],
          },
        ],
      },
      {
        value: 23,
        label: 'North America',
        children: [
          {
            value: 24,
            label: 'US',
            children: [
              { value: 25, label: 'New York' },
              { value: 26, label: 'Los Angeles' },
              { value: 27, label: 'Washington' },
            ],
          },
          {
            value: 28,
            label: 'Canada',
            children: [
              { value: 29, label: 'Toronto' },
              { value: 30, label: 'Montreal' },
              { value: 31, label: 'Ottawa' },
            ],
          },
        ],
      },
    ],
    // 动态获取下拉选项的接口方法
    // optionMth: tree,
    // 接口返回数据的字段映射，label 对应显示文本字段，value 对应选中值字段
    // optionKey: {
    //   label: 'name',
    //   value: 'id',
    // },
    events: {
      // 组件事件监听器

      change: (value: any, option: any) => {
        console.log('change:', value, option)
        console.log('Form data:', searchData)
      },
    },
  },
  {
    label: '日期选择器', // 组件标签文本
    isSearch: true, // 是否为搜索组件
    formType: 'datePicker', // 组件类型，对应 FormWidget 下的组件文件名
    dataKey: 'datePicker', // 表单字段名，对应 form 对象的属性
    pickerType: 'date',
    format: 'YYYY-MM-DD',
    valueFormat: 'YYYY-MM-DD',
    events: {
      // 组件事件监听器

      change: (value: any) => {
        console.log('change:', value)
        console.log('Form data:', searchData)
      },
    },
  },
  {
    label: '时间选择器', // 组件标签文本
    isSearch: true, // 是否为搜索组件
    formType: 'timePicker', // 组件类型，对应 FormWidget 下的组件文件名
    dataKey: 'timePicker', // 表单字段名，对应 form 对象的属性
    pickerType: 'time',
    format: 'HH:mm:ss',
    valueFormat: 'HH:mm:ss',
    events: {
      // 组件事件监听器

      change: (value: any) => {
        console.log('change:', value)
        console.log('Form data:', searchData)
      },
    },
  },
  {
    label: '日期时间选择器', // 组件标签文本
    isSearch: true, // 是否为搜索组件
    formType: 'dateTimePicker', // 组件类型，对应 FormWidget 下的组件文件名
    dataKey: 'dateTimePicker', // 表单字段名，对应 form 对象的属性
    pickerType: 'datetime',
    format: 'YYYY-MM-DD HH:mm:ss',
    valueFormat: 'YYYY-MM-DD HH:mm:ss',
    events: {
      // 组件事件监听器

      change: (value: any) => {
        console.log('change:', value)
        console.log('Form data:', searchData)
      },
    },
  },
  {
    label: '时间选择框', // 组件标签文本
    isSearch: true, // 是否为搜索组件
    formType: 'timeSelect', // 组件类型，对应 FormWidget 下的组件文件名
    dataKey: 'timeSelect', // 表单字段名，对应 form 对象的属性
    multiple: true, // 是否为多选框
    // isCheckAll: false, // 是否显示全选框
    clearable: true, // 是否可清除选择
    start: '08:30',
    step: '00:15',
    end: '12:30',
    events: {
      // 组件事件监听器

      change: (value: any) => {
        console.log('change:', value)
        console.log('Form data:', searchData)
      },
    },
  },
  {
    label: '开关选择器', // 组件标签文本
    isSearch: true, // 是否为搜索组件
    formType: 'switch', // 组件类型，对应 FormWidget 下的组件文件名
    dataKey: 'switch', // 表单字段名，对应 form 对象的属性
    events: {
      // 组件事件监听器
      change: (value: any) => {
        console.log('change:', value)
        console.log('Form data:', searchData)
      },
    },
  },
  {
    label: '颜色选择器', // 组件标签文本
    isSearch: true, // 是否为搜索组件
    formType: 'colorPicker', // 组件类型，对应 FormWidget 下的组件文件名
    dataKey: 'colorPicker', // 表单字段名，对应 form 对象的属性
    events: {
      // 组件事件监听器

      change: (value: any) => {
        console.log('change:', value)
        console.log('Form data:', searchData)
      },
    },
  },
  {
    label: '滑块选择器', // 组件标签文本
    isSearch: true, // 是否为搜索组件
    formType: 'slider', // 组件类型，对应 FormWidget 下的组件文件名
    dataKey: 'slider', // 表单字段名，对应 form 对象的属性
    events: {
      // 组件事件监听器
      change: (value: any) => {
        console.log('change:', value)
        console.log('Form data:', searchData)
      },
    },
  },
  {
    label: '评分', // 组件标签文本
    isSearch: true, // 是否为搜索组件
    formType: 'rate', // 组件类型，对应 FormWidget 下的组件文件名
    dataKey: 'rate', // 表单字段名，对应 form 对象的属性
    events: {
      // 组件事件监听器

      change: (value: any) => {
        console.log('change:', value)
        console.log('Form data:', searchData)
      },
    },
  },
])

// 处理提交事件
const handleSearch = (formData: Record<string, any>) => {
  console.log('Form submitted:', formData)
}

// 处理提交事件
const handleRefresh = (formData: Record<string, any>) => {
  console.log('Form Refresh:', formData)
}
</script>
