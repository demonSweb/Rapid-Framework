// directive.ts

function addDirective(app: any) {
  /**
   * 拖拽指令使用方式：v-drag="[dragDom, dragHeader]"，如 `<div v-drag="['.drag-container .el-dialog', '.drag-container .el-dialog__header']"></div>`
   */
  app.directive('drag', {
    mounted(el: HTMLElement, binding: any) {
      if (!binding.value) return false

      binding.instance.$nextTick(() => {
        const dragDom = document.querySelector(binding.value[0] as string) as HTMLElement | null
        const dragHeader = document.querySelector(binding.value[1] as string) as HTMLElement | null

        if (!dragHeader || !dragDom) return

        dragHeader.onmouseover = () => (dragHeader.style.cursor = 'move')

        function down(e: MouseEvent | TouchEvent, type: string) {
          if (!dragHeader || !dragDom) return

          // 鼠标按下，计算当前元素距离可视区的距离
          const disX =
            type === 'pc'
              ? (e as MouseEvent).clientX - dragHeader.offsetLeft
              : (e as TouchEvent).touches[0].clientX - dragHeader.offsetLeft
          const disY =
            type === 'pc'
              ? (e as MouseEvent).clientY - dragHeader.offsetTop
              : (e as TouchEvent).touches[0].clientY - dragHeader.offsetTop

          // body当前宽度
          const screenWidth = document.body.clientWidth
          // 可见区域高度(应为body高度，可某些环境下无法获取)
          const screenHeight = document.documentElement.clientHeight

          // 对话框宽度
          const dragDomWidth = dragDom.offsetWidth
          // 对话框高度
          const dragDomheight = dragDom.offsetHeight

          const minDragDomLeft = dragDom.offsetLeft
          const maxDragDomLeft = screenWidth - dragDom.offsetLeft - dragDomWidth

          const minDragDomTop = dragDom.offsetTop
          const maxDragDomTop = screenHeight - dragDom.offsetTop - dragDomheight

          // 获取到的值带px 正则匹配替换
          let styL: number
          let styT: number

          const computedStyL = getComputedStyle(dragDom).left
          const computedStyT = getComputedStyle(dragDom).top

          // 注意在ie中 第一次获取到的值为组件自带50% 移动之后赋值为px
          if (computedStyL.includes('%')) {
            styL = +document.body.clientWidth * (+computedStyL.replace(/%/g, '') / 100)
            styT = +document.body.clientHeight * (+computedStyT.replace(/%/g, '') / 100)
          } else {
            styL = +computedStyL.replace(/px/g, '')
            styT = +computedStyT.replace(/px/g, '')
          }
          return {
            disX,
            disY,
            minDragDomLeft,
            maxDragDomLeft,
            minDragDomTop,
            maxDragDomTop,
            styL,
            styT,
          }
        }

        function move(e: MouseEvent | TouchEvent, type: string, obj: any) {
          if (!dragHeader || !dragDom) return
          const { disX, disY, minDragDomLeft, maxDragDomLeft, minDragDomTop, maxDragDomTop, styL, styT } = obj

          // 通过事件委托，计算移动的距离
          let left = type === 'pc' ? (e as MouseEvent).clientX - disX : (e as TouchEvent).touches[0].clientX - disX
          let top = type === 'pc' ? (e as MouseEvent).clientY - disY : (e as TouchEvent).touches[0].clientY - disY

          // 边界处理
          if (-left > minDragDomLeft) {
            left = -minDragDomLeft
          } else if (left > maxDragDomLeft) {
            left = maxDragDomLeft
          }

          if (-top > minDragDomTop) {
            top = -minDragDomTop
          } else if (top > maxDragDomTop) {
            top = maxDragDomTop
          }

          // 移动当前元素
          dragDom.style.cssText += `;left:${left + styL}px;top:${top + styT}px;`
        }

        /**
         * pc端
         * onmousedown 鼠标按下触发事件
         * onmousemove 鼠标按下时持续触发事件
         * onmouseup 鼠标抬起触发事件
         */
        dragHeader.onmousedown = (e: MouseEvent) => {
          const obj = down(e, 'pc')
          document.onmousemove = (e: MouseEvent) => {
            move(e, 'pc', obj)
          }
          document.onmouseup = () => {
            document.onmousemove = null
            document.onmouseup = null
          }
        }

        /**
         * 移动端
         * ontouchstart 当按下手指时，触发ontouchstart
         * ontouchmove 当移动手指时，触发ontouchmove
         * ontouchend 当移走手指时，触发ontouchend
         */
        dragHeader.ontouchstart = (e: TouchEvent) => {
          const obj = down(e, 'app')
          document.ontouchmove = (e: TouchEvent) => {
            move(e, 'app', obj)
          }
          document.ontouchend = () => {
            document.ontouchmove = null
            document.ontouchend = null
          }
        }
      })
    },
  })

  // v-dialogDragWidth: 弹窗宽度拖大 拖小
  app.directive('dialogDragWidth', {
    mounted(el: HTMLElement, binding: any) {
      binding.instance.$nextTick(() => {
        const dragDom = binding.value.$el.querySelector('.el-dialog') as HTMLElement | null
        if (!dragDom) return

        el.onmousedown = (e: MouseEvent) => {
          // 鼠标按下，计算当前元素距离可视区的距离
          const disX = e.clientX - el.offsetLeft

          document.onmousemove = function (e: MouseEvent) {
            e.preventDefault() // 移动时禁用默认事件

            // 通过事件委托，计算移动的距离
            const l = e.clientX - disX
            dragDom.style.width = `${l}px`
          }

          document.onmouseup = function () {
            document.onmousemove = null
            document.onmouseup = null
          }
        }
      })
    },
  })
}

export { addDirective }
