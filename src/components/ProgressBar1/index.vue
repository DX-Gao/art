<template>
  <div class="progress-container" :style="{ height: `${height}px` }">
    <div
      class="progress-bar"
      :style="{
        width: `${currentProgress}%`,
        transition: `width ${transitionDuration}ms linear`,
        background: 'linear-gradient(to right, #FEBF3B, #39CBDF)',
      }"
    ></div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onUnmounted } from "vue";

const props = defineProps({
  progress: {
    type: Number,
    default: 0,
  },
  height: {
    type: Number,
    default: 24,
  },
  duration: {
    type: Number,
    default: 3000,
  },
  resetDelay: {
    type: Number,
    default: 500,
  },
  completeTransitionDuration: {
    type: Number,
    default: 300,
  },
});

const emit = defineEmits(["complete"]);
const currentProgress = ref(props.progress);
const isAnimating = ref(false);
const transitionDuration = ref(0);
const timer = ref(null);
const resetTimer = ref(null);
const completeTimer = ref(null);

// 监听props.progress变化
watch(
  () => props.progress,
  (newVal) => {
    currentProgress.value = newVal;
    if (newVal >= 100) {
      isAnimating.value = false;
      emit("complete");

      // 延迟重置进度条
      if (resetTimer.value) clearTimeout(resetTimer.value);
      resetTimer.value = setTimeout(() => {
        reset();
      }, props.resetDelay);
    }
  }
);

// 开始进度动画
const start = () => {
  reset();
  isAnimating.value = true;
  // 设置过渡时间
  transitionDuration.value = props.duration;

  // 使用setTimeout模拟进度增加
  timer.value = setInterval(() => {
    if (currentProgress.value < 98) {
      // 进度增加速度随时间减缓
      const increment = Math.max(1, 10 * (1 - currentProgress.value / 100));
      currentProgress.value = Math.min(98, currentProgress.value + increment);
    } else {
      clearInterval(timer.value);
    }
  }, props.duration / 50);
};

// 重置进度
const reset = () => {
  isAnimating.value = false;
  transitionDuration.value = 0;
  currentProgress.value = 0;
  if (timer.value) {
    clearInterval(timer.value);
  }
  if (completeTimer.value) {
    clearTimeout(completeTimer.value);
  }
};

// 完成进度
const complete = () => {
  // 清除之前的计时器
  if (timer.value) {
    clearInterval(timer.value);
  }

  // 记录当前进度值
  const currentValue = currentProgress.value;

  // 如果当前进度已接近100%，直接设为100%
  if (currentValue >= 98) {
    currentProgress.value = 100;
    onCompletionFinished();
    return;
  }

  // 计算从当前进度到100%需要的时间（按比例缩放）
  const remainingPercentage = 100 - currentValue;
  const duration = Math.max(
    300,
    (remainingPercentage / 100) * props.completeTransitionDuration
  );

  // 设置过渡时间
  transitionDuration.value = duration;

  // 设置进度为100%
  currentProgress.value = 100;

  // 在过渡完成后触发完成事件
  completeTimer.value = setTimeout(() => {
    onCompletionFinished();
  }, duration);
};

// 完成动画后的处理
const onCompletionFinished = () => {
  isAnimating.value = false;
  emit("complete");

  // 延迟重置进度条
  if (resetTimer.value) clearTimeout(resetTimer.value);
  resetTimer.value = setTimeout(() => {
    reset();
  }, props.resetDelay);
};

// 在组件卸载时清除定时器
onUnmounted(() => {
  if (timer.value) {
    clearInterval(timer.value);
  }
  if (resetTimer.value) {
    clearTimeout(resetTimer.value);
  }
  if (completeTimer.value) {
    clearTimeout(completeTimer.value);
  }
});

// 对外暴露方法
defineExpose({
  start,
  reset,
  complete,
});
</script>

<style lang="scss" scoped>
.progress-container {
  width: 1060px;
  border-radius: 12px;
  background: #0a0d14;
  box-shadow: 0 3px 3px 0 rgba(0, 0, 0, 0.25) inset;
  //   position: fixed;
  //   bottom: 0;
  //   left: 0;
  z-index: 9999;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  //   background: linear-gradient(to right, #febf3b, #39cbdf);
}
</style>
