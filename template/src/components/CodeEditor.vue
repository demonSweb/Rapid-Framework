<template>
  <div class="ace-container">
    <div ref="aceRef" class="ace-editor" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'

import ace from 'ace-builds'
import 'ace-builds/src-min-noconflict/theme-sqlserver' // 新设主题
import 'ace-builds/src-min-noconflict/mode-javascript' // 默认设置的语言模式
import 'ace-builds/src-min-noconflict/mode-json' //
import 'ace-builds/src-min-noconflict/mode-css' //
import 'ace-builds/src-min-noconflict/ext-language_tools'

// 定义属性
interface Props {
  modelValue?: string
  readonly?: boolean
  mode?: string
  userWorker?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  readonly: false,
  mode: 'javascript',
  userWorker: true,
})

// 定义事件
const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

// 响应式数据
const aceRef = ref<HTMLElement | null>(null)
const aceEditor = ref<any>(null)
const themePath = 'ace/theme/sqlserver'
const modePath = 'ace/mode/javascript'
const codeValue = computed(() => props.modelValue)

// 添加自动补全
const addAutoCompletion = (aceInstance: any) => {
  const acData = [
    { meta: 'VForm API', caption: 'getWidgetRef', value: 'getWidgetRef()', score: 1 },
    { meta: 'VForm API', caption: 'getFormRef', value: 'getFormRef()', score: 1 },
  ]
  const langTools = aceInstance.require('ace/ext/language_tools')
  langTools.addCompleter({
    getCompletions: function (editor: any, session: any, pos: any, prefix: any, callback: any) {
      if (prefix.length === 0) {
        return callback(null, [])
      } else {
        return callback(null, acData)
      }
    },
  })
}

// 设置JSON模式
const setJsonMode = () => {
  aceEditor.value.getSession().setMode('ace/mode/json')
}

// 设置CSS模式
const setCssMode = () => {
  aceEditor.value.getSession().setMode('ace/mode/css')
}

// 获取编辑器注解
const getEditorAnnotations = () => {
  return aceEditor.value.getSession().getAnnotations()
}

// 设置值
const setValue = (newValue: string) => {
  aceEditor.value.getSession().setValue(newValue)
}

// 挂载后初始化
onMounted(() => {
  ace.config.set('basePath', 'https://ks3-cn-beijing.ksyun.com/vform2021/ace')

  addAutoCompletion(ace)
  aceEditor.value = ace.edit(aceRef.value, {
    maxLines: 20, // 最大行数，超过会自动出现滚动条
    minLines: 5, // 最小行数，还未到最大行数时，编辑器会自动伸缩大小
    fontSize: 12, // 编辑器内字体大小
    theme: themePath, // 默认设置的主题
    mode: modePath, // 默认设置的语言模式
    tabSize: 2, // 制表符设置为2个空格大小
    readOnly: props.readonly,
    highlightActiveLine: true,
    value: codeValue.value,
  })

  aceEditor.value.setOptions({
    enableBasicAutocompletion: true,
    enableSnippets: true, // 设置代码片段提示
    enableLiveAutocompletion: true, // 设置自动提示
  })

  if (props.mode === 'json') {
    setJsonMode()
  } else if (props.mode === 'css') {
    setCssMode()
  }

  if (!props.userWorker) {
    aceEditor.value.getSession().setUseWorker(false)
  }

  //编辑时同步数据
  aceEditor.value.getSession().on('change', () => {
    emit('update:modelValue', aceEditor.value.getValue())
  })
})

// 暴露方法给父组件
defineExpose({
  getEditorAnnotations,
  setValue,
})
</script>

<style lang="scss" scoped>
.ace-editor {
  min-height: 300px;
}
</style>
