<template>
  <div ref="rootRef" class="lazy-wps-readonly">
    <component v-if="shouldRender" :is="component" :data="data" />
    <div v-else class="lazy-placeholder">
      <div class="lazy-placeholder-title">{{ title }}</div>
      <div class="lazy-placeholder-text">正在拼命加载</div>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue"

defineProps({
  component: {
    type: [Object, Function, String],
    required: true,
  },
  data: {
    type: Object,
    default: () => ({}),
  },
  title: {
    type: String,
    default: "WPS",
  },
})

const rootRef = ref(null)
const shouldRender = ref(false)
let observer = null

onMounted(() => {
  if (!("IntersectionObserver" in window)) {
    shouldRender.value = true
    return
  }

  observer = new IntersectionObserver(
    entries => {
      if (!entries.some(entry => entry.isIntersecting)) {
        return
      }

      shouldRender.value = true
      observer?.disconnect()
      observer = null
    },
    {
      root: null,
      rootMargin: "800px 0px",
      threshold: 0.01,
    },
  )

  if (rootRef.value) {
    observer.observe(rootRef.value)
  }
})

onBeforeUnmount(() => {
  observer?.disconnect()
  observer = null
})
</script>

<style scoped lang="scss">
.lazy-wps-readonly {
  padding: 10px;
  box-sizing: border-box;
  margin-bottom: 12px;
  background-color: #fff;
}

.lazy-placeholder {
  height: 180px;
  padding: 14px;
  color: #dbe7f3;
  background: #202832;
  border: 1px dashed rgba(255, 255, 255, 0.28);
  border-radius: 6px;
}

.lazy-placeholder-title {
  font-size: 14px;
  font-weight: 700;
}

.lazy-placeholder-text {
  margin-top: 8px;
  font-size: 12px;
  color: #96a4b2;
}
</style>
