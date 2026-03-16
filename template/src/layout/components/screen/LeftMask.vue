<template>
  <div>
    <!-- 左侧遮罩层 -->
    <div :class="leftMaskShow ? 'left-mask enter' : 'left-mask leave'">
      <img src="@/assets/images/screen/left-mask.png" />
      <div :class="leftMaskShow ? 'left-content-box enter' : 'left-content-box leave'">
        <div id="boxZoomLeft" class="model">
          <slot />
        </div>
      </div>
    </div>
    <!-- 左侧遮罩开关 -->
    <div
      v-show="btnShow"
      :class="leftMaskShow ? 'colse-left enter left-open' : 'colse-left leave left-close'"
      @click="changeShow"
    ></div>
    <!--左侧切换按钮组 -->
    <div v-show="leftMaskShow" :class="leftMaskShow ? 'btn-group enter' : 'btn-group leave'">
      <ul>
        <li
          v-for="(item, index) in btnList"
          :key="index"
          :class="newBtnActive === index + 1 ? 'active' : ''"
          @click="btnGroupChange(item, index)"
        >
          {{ item }}
        </li>
      </ul>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'

const props = defineProps({
  btnShow: {
    type: Boolean,
    default: true,
  },
  btnList: {
    type: Array,
    default: () => [],
  },
  show: {
    type: Boolean,
    default: true,
  },
  btnActive: {
    type: Number,
    default: 0,
  },
})

const emit = defineEmits(['butFn', 'leftShow'])

const leftMaskShow = ref(true)
// const btnChange = ref(true)
const newBtnActive = ref(0)

watch(
  () => props.show,
  (val) => {
    leftMaskShow.value = val
  },
  { deep: true, immediate: true }
)

watch(
  () => props.btnActive,
  (val) => {
    newBtnActive.value = val
  },
  { deep: true, immediate: true }
)

// const changeLeftMask = (type: string) => {
//   if (type === 'open') {
//     leftMaskShow.value = true
//   } else {
//     leftMaskShow.value = false
//   }
// }

const btnGroupChange = (val: any, ind: number) => {
  newBtnActive.value = ind + 1
  emit('butFn', val, ind + 1)
}

const changeShow = () => {
  leftMaskShow.value = !leftMaskShow.value
  emit('leftShow', leftMaskShow.value)

  // eventBus.$emit('leftShow', leftMaskShow.value)
}

onMounted(() => {
  // eventBus.$on('changeLeftMask', (data) => {
  //   changeLeftMask(data)
  // })
  // // eslint-disable-next-line
  // eventBus.$on('changeMenu', (data) => {
  //   newBtnActive.value = 0
  // })
})
</script>
<style lang="scss" scoped>
.left-mask {
  z-index: 2;
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  pointer-events: none;
  overflow: hidden;
  // top: calc($top-header-height);
  // bottom: 55rem;

  img {
    width: 100%;
    height: 100%;
  }

  &.enter {
    width: $screen-left-mask;
    animation: leftopen 0.5s ease-in;
  }

  &.leave {
    width: 0;
    animation: leftclose 0.5s ease-in;
  }

  .left-content-box {
    position: absolute;
    top: calc($top-header-height + 0rem);
    left: 0;
    overflow: hidden;
    bottom: $bottom-box-height;
    pointer-events: auto;
    width: $left-box-width;
    // background: url('@/assets/images/screen/left_bg.png') no-repeat;
    background-size: 100% 100%;

    &.enter {
      padding: 0 10rem;
      border-image: ease-in-gradient(0deg, #477daa, #467ca8) 10 10;

      animation: leftopencontent 0.5s ease-in;
    }

    &.leave {
      padding: 0;
      border: none;
      // width: 0;
      animation: leftclosecontent 0.5s ease-in;
    }

    .model {
      width: 100%;
      height: 100%;
      animation: leftopenmodel 0.5s ease-in;
      overflow: hidden;
      cursor: default;
    }
  }
}

.colse-left {
  width: 15rem;
  height: 45rem;
  position: fixed;
  top: calc(50%);
  // border-radius: 50%;
  cursor: pointer;
  pointer-events: auto;
  z-index: 3;

  &.enter {
    left: calc($left-box-width);
    animation: btnleftopen 0.5s ease-in;
  }

  &.leave {
    left: 0;
    animation: btnleftclose 0.5s ease-in;
  }
}

.left-close {
  background: url(./images/right-btn3.png) no-repeat;
  background-size: 100% 100%;
}

.left-open {
  background: url(./images/left-btn3.png) no-repeat;
  background-size: 100% 100%;
}

.btn-group {
  width: 40rem;
  position: fixed;
  top: calc($top-header-height + 10rem);
  cursor: pointer;
  z-index: 3;
  pointer-events: auto;

  ul {
    padding: 0;
    margin: 0;

    li {
      writing-mode: vertical-rl;
      list-style: none;
      color: #fff;
      min-height: 65rem;
      padding: 20rem 8rem;
      background: url(./images/box.png) no-repeat;
      background-size: 100% 100%;
      margin-bottom: 5rem;

      &.active {
        background: url(./images/box-1.png) no-repeat;
        background-size: 100% 100%;
      }
    }
  }

  &.enter {
    left: calc($left-box-width + 15rem);
    animation: btnleftopen 0.5s ease-in;
  }

  &.leave {
    left: 0;
    animation: btnleftclose 0.5s ease-in;
  }
}

@keyframes btnleftopen {
  from {
    left: 0;
  }

  to {
    left: calc($left-box-width + 10rem);
  }
}

@keyframes btnleftclose {
  from {
    left: calc($left-box-width + 10rem);
  }

  to {
    left: 0;
  }
}

@keyframes leftopen {
  from {
    width: 0;
  }

  to {
    width: $screen-left-mask;
  }
}

@keyframes leftclose {
  from {
    width: $screen-left-mask;
  }

  to {
    width: 0;
  }
}

@keyframes leftopencontent {
  from {
    // width: 0;
    transform: translateX(-100%);
  }

  to {
    // width: $left-box-width;
    transform: translateX(0%);
  }
}

@keyframes leftclosecontent {
  from {
    // width: $left-box-width;
    transform: translateX(0%);
  }

  to {
    // width: 0;
    transform: translateX(-100%);
  }
}

@keyframes leftopenmodel {
  0% {
    opacity: 0;
  }

  90% {
    opacity: 0;
  }

  100% {
    opacity: 1;
  }
}
</style>
