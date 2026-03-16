<template>
  <div>
    <!--右侧遮罩层 -->
    <div :class="rightMaskShow ? 'right-mask enter' : 'right-mask leave'">
      <img src="@/assets/images/screen/right-mask.png" />
      <div :class="rightMaskShow ? 'right-content-box enter' : 'right-content-box leave'">
        <div id="boxZoomRight" class="model">
          <slot />
        </div>
      </div>
    </div>
    <!--右侧遮罩层开关 -->
    <div
      v-show="btnShow"
      :class="rightMaskShow ? 'colse-right enter right-close' : 'colse-right leave right-open'"
      @click="changeShow"
    ></div>
    <!--右侧切换按钮组 -->
    <div v-show="btnChange && rightMaskShow" :class="rightMaskShow ? 'btn-group enter' : 'btn-group leave'">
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

const emit = defineEmits(['butFn', 'rightShow'])

const rightMaskShow = ref(true)
const btnChange = ref(true)
const newBtnActive = ref(0)

watch(
  () => props.show,
  (val) => {
    rightMaskShow.value = val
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

const changeRightMask = (type: string) => {
  if (type === 'open') {
    rightMaskShow.value = true
  } else {
    rightMaskShow.value = false
  }
}

const btnGroupChange = (val: any, ind: number) => {
  newBtnActive.value = ind + 1
  emit('butFn', val, ind + 1)
}

const changeShow = () => {
  rightMaskShow.value = !rightMaskShow.value
  emit('rightShow', rightMaskShow.value)

  // eventBus.$emit('rightShow', rightMaskShow.value)
}

onMounted(() => {
  // eventBus.$on('changeRightMask', (data) => {
  //   changeRightMask(data)
  // })
  // // eslint-disable-next-line
  // eventBus.$on('changeMenu', (data) => {
  //   newBtnActive.value = 0
  // })
})
</script>
<style lang="scss" scoped>
.right-mask {
  z-index: 2;
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  pointer-events: none;
  // top: calc($screen-header-height);
  // bottom: 55rem;
  overflow: hidden;
  img {
    width: 100%;
    height: 100%;
  }

  &.enter {
    width: $screen-right-mask;
    animation: rightopen 0.5s ease-in;
  }

  &.leave {
    width: 0;
    animation: rightclose 0.5s ease-in;
  }

  .right-content-box {
    right: 0;
    position: absolute;
    top: calc($screen-header-height + 0rem);
    // padding: 10rem;
    bottom: $bottom-box-height;
    pointer-events: auto;
    // background: rgb(20, 43, 68, 0.4);
    // background: url('@/assets/images/screen/right_bg.png') no-repeat;
    background-size: 100% 100%;
    overflow: hidden;
    width: $right-box-width;
    &.enter {
      animation: rightopencontent 0.5s ease-in;
      padding: 0 10rem;
      border-image: ease-in-gradient(0deg, #477daa, #467ca8) 10 10;
    }

    &.leave {
      // width: 0;
      animation: rightclosecontent 0.5s ease-in;
      padding: 0;
      border: none;
    }

    .model {
      width: 100%;
      height: 100%;
      animation: rightopenmodel 0.5s ease-in;
      cursor: default;
    }
  }
}

.colse-right {
  width: 15rem;
  height: 45rem;
  position: fixed;
  top: calc(50%);
  // border-radius: 50%;
  cursor: pointer;
  z-index: 3;
  pointer-events: auto;

  &.enter {
    right: calc($right-box-width);
    animation: btnrightopen 0.5s ease-in;
  }

  &.leave {
    right: 0;
    animation: btnrightclose 0.5s ease-in;
  }
}

.right-close {
  background: url(./images/right-btn3.png) no-repeat;
  background-size: 100% 100%;
}

.right-open {
  background: url(./images/left-btn3.png) no-repeat;
  background-size: 100% 100%;
}

.btn-group {
  width: 40rem;
  position: fixed;
  top: calc($screen-header-height + 10rem);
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
    right: calc($right-box-width + 10rem);
    animation: btnrightopen 0.5s ease-in;
  }

  &.leave {
    right: 0;
    animation: btnrightclose 0.5s ease-in;
  }
}

@keyframes btnrightopen {
  from {
    right: 0;
  }

  to {
    right: calc($right-box-width + 10rem);
  }
}

@keyframes btnrightclose {
  from {
    right: calc($right-box-width + 10rem);
  }

  to {
    right: 0;
  }
}

@keyframes rightopen {
  from {
    width: 0;
  }

  to {
    width: $screen-right-mask;
  }
}

@keyframes rightclose {
  from {
    width: $screen-right-mask;
  }

  to {
    width: 0;
  }
}

@keyframes rightopencontent {
  from {
    // width: 0;
    transform: translateX(100%);
  }

  to {
    // width: $right-box-width;
    transform: translateX(0%);
  }
}

@keyframes rightclosecontent {
  from {
    // width: $right-box-width;
    transform: translateX(0%);
  }

  to {
    // width: 0;
    transform: translateX(100%);
  }
}

@keyframes rightopenmodel {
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
