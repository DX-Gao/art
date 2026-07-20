<template>
  <section class="app-main">
    <transition name="fade-transform" mode="out-in">
      <keep-alive :include="cachedViews">
        <component :is="Component" :key="route.fullPath || route.path" />
      </keep-alive>
    </transition>
  </section>
</template>

<script>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import useTagsViewStore from '@/store/modules/tagsView'

export default {
  name: 'AppMain',
  setup() {
    const tagsViewStore = useTagsViewStore()
    const route = useRoute()

    // 获取缓存组件列表
    const cachedViews = computed(() => {
      return tagsViewStore.cachedViews
    })

    // 获取当前组件（取最后一个有 page 组件的 matched 记录，避免空白）
    const Component = computed(() => {
      for (let i = route.matched.length - 1; i >= 0; i -= 1) {
        const matchedComponent = route.matched[i]?.components?.default
        if (matchedComponent) {
          return matchedComponent
        }
      }
      return null
    })

    return {
      cachedViews,
      Component,
      route
    }
  }
}
</script>

<style lang="scss" scoped>
.app-main {
  /* 50= navbar  50  */
  // min-height: calc(100vh - 50px);
  width: 100%;
  position: relative;
  overflow: hidden;
  padding: 0px 10px 0px 10px;
  box-sizing: border-box;
  background-color: #3F444D;
}

.fixed-header + .app-main {
  padding-top: 100px;
}

.hasTagsView {
  .app-main {
    /* 84 = navbar + tags-view = 50 + 34 */
    min-height: calc(100vh - 111px);
  }

  .fixed-header + .app-main {
    padding-top: 100px;
  }
}

/* fade-transform */
.fade-transform-leave-active,
.fade-transform-enter-active {
  transition: all 0.28s;
}

.fade-transform-enter-from {
  opacity: 0;
  transform: translateX(-10px);
}

.fade-transform-leave-to {
  opacity: 0;
  transform: translateX(10px);
}
</style>
