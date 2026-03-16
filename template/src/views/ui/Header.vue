<template>
  <div class="ex-box">
    <ul class="list">
      <li v-for="item in componentCount" :key="item" class="item">
        <div></div>
        <component :is="components[item - 1]" :name="'标题标题标题 Title' + item"></component>
        <div @click="viewSourceCode(item)">查看源码</div>
      </li>
    </ul>

    <!-- 源码展示模态框 -->
    <div v-if="showSourceModal" class="modal-overlay" @click="closeModal">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <span>组件源码 - {{ currentFileName }}</span>
          <button class="copy-btn" @click="copySourceCode">复制代码</button>
          <button class="close-btn" @click="closeModal">关闭</button>
        </div>
        <div class="editor-container">
          <textarea ref="codeEditorRef" v-model="currentSourceCode" readonly class="code-editor"></textarea>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'

// 动态导入 components/ui/header 目录下的所有 Vue 文件
const modules = import.meta.glob('@/components/ui/header/*.vue', { as: 'raw', eager: false })

// 提取组件名并构建组件数组
const componentEntries = Object.entries(modules)
const components = componentEntries.map(([path, module]) => {
  // 从路径中提取组件名，例如 '@/components/ui/header/index1.vue' -> 'Tit1'
  const componentName = path.split('/').pop().replace('.vue', '')
  // 将文件名转换为 Tit+数字 的格式
  const titComponentName = componentName.replace(/^index/, 'Tit')
  // 使用 defineAsyncComponent 并设置组件名称
  return defineAsyncComponent({
    loader: () => import(`@/components/ui/header/${componentName}.vue`),
    // 设置组件名称，确保与模板中的引用一致
    name: titComponentName,
  })
})

// 获取源代码映射
const sourceCodeMap = {}
componentEntries.forEach(([path, module]) => {
  const componentName = path.split('/').pop().replace('.vue', '')
  // 导入源代码
  sourceCodeMap[componentName] = module
})

// 组件数量
const componentCount = components.length

// 响应式数据
const showChart = ref(false)
const showSourceModal = ref(false)
const currentFileName = ref('')
const currentSourceCode = ref('')
const codeEditorRef = ref(null)

// 查看源码函数
const viewSourceCode = async (itemIndex) => {
  const fileName = `index${itemIndex}`
  try {
    // 获取源代码
    const sourceCode = await sourceCodeMap[fileName]()
    currentSourceCode.value = sourceCode
    currentFileName.value = fileName
    showSourceModal.value = true

    // 在下一个 tick 后初始化编辑器高亮（如果使用了高亮库）
    await nextTick()
  } catch (error) {
    console.error(`获取组件 ${fileName} 源代码失败:`, error)
  }
}

// 复制源码到剪贴板
const copySourceCode = async () => {
  try {
    await navigator.clipboard.writeText(currentSourceCode.value)
    alert('源码已复制到剪贴板！')
  } catch (err) {
    console.error('复制失败:', err)
    // 降级处理：使用旧版 API
    try {
      const textArea = document.createElement('textarea')
      textArea.value = currentSourceCode.value
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)
      alert('源码已复制到剪贴板！')
    } catch (fallbackErr) {
      console.error('降级复制也失败:', fallbackErr)
      alert('复制失败，请手动选择并复制代码')
    }
  }
}

// 关闭模态框
const closeModal = () => {
  showSourceModal.value = false
  currentSourceCode.value = ''
  currentFileName.value = ''
}

// 生命周期钩子
onMounted(() => {
  // 控制左右面板显隐的方法
  // eventBus.$emit("changeLeftMask",'open')
  // eventBus.$emit("changeRightMask",'close')
})
</script>

<style lang="scss" scoped>
.ex-box {
  width: 100%;
}

.list {
  margin: 0;
  padding: 0;

  .item {
    list-style: none;
    width: 100%;
    margin: 0.5%;
    padding: 0;
    height: 80px;
    color: #fff;
    background: rgb(30, 31, 34);
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  width: 80%;
  max-width: 900px;
  max-height: 80vh;
  background: white;
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  background-color: #f5f5f5;
  border-bottom: 1px solid #ddd;
}

.copy-btn,
.close-btn {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.copy-btn {
  background-color: #007bff;
  color: white;
}

.copy-btn:hover {
  background-color: #0056b3;
}

.close-btn {
  background-color: #dc3545;
  color: white;
  margin-left: 10px;
}

.close-btn:hover {
  background-color: #c82333;
}

.editor-container {
  flex: 1;
  overflow: hidden;
  position: relative;
}

.code-editor {
  width: 100%;
  height: 500rem;
  padding: 20px;
  font-family: 'Courier New', Consolas, Monaco, monospace;
  font-size: 14px;
  line-height: 1.5;
  border: none;
  outline: none;
  resize: none;
  background-color: #f8f9fa;
  tab-size: 2;
  white-space: pre;
  overflow: auto;
  box-sizing: border-box;
}
</style>
