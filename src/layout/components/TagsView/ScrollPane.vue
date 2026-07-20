<template>
  <el-scrollbar
    ref="scrollContainer"
    :vertical="false"
    class="scroll-container"
    @wheel.prevent="handleScroll"
  >
    <slot />
  </el-scrollbar>
</template>

<script setup>
import useTagsViewStore from '@/store/modules/tagsView'

const tagAndTagSpacing = ref(4);
const { proxy } = getCurrentInstance();

const scrollWrapper = computed(() => {
  if (!proxy || !proxy.$refs || !proxy.$refs.scrollContainer) {
    return null;
  }
  return proxy.$refs.scrollContainer.$refs.wrapRef;
});

onMounted(() => {
  if (scrollWrapper.value) {
    scrollWrapper.value.addEventListener('scroll', emitScroll, true)
  } else {
    console.warn('ScrollPane: scrollWrapper not found on mount');
  }
})

onBeforeUnmount(() => {
  if (scrollWrapper.value) {
    scrollWrapper.value.removeEventListener('scroll', emitScroll)
  } else {
    console.warn('ScrollPane: scrollWrapper not found on unmount');
  }
})

function handleScroll(e) {
  try {
    const eventDelta = e.wheelDelta || -e.deltaY * 40
    const $scrollWrapper = scrollWrapper.value;
    
    // 防御性检查，确保scrollWrapper存在
    if (!$scrollWrapper) {
      console.warn('ScrollPane: scrollWrapper not found in handleScroll');
      return;
    }
    
    $scrollWrapper.scrollLeft = $scrollWrapper.scrollLeft + eventDelta / 4
  } catch (error) {
    console.error('Error in handleScroll:', error);
  }
}

const emits = defineEmits()
const emitScroll = () => {
  emits('scroll')
}

const tagsViewStore = useTagsViewStore()
const visitedViews = computed(() => tagsViewStore.visitedViews);

function moveToTarget(currentTag) {
  try {
    const $container = proxy.$refs.scrollContainer.$el
    const $containerWidth = $container.offsetWidth
    const $scrollWrapper = scrollWrapper.value;
  
    // 防御性检查 - 确保scrollWrapper存在
    if (!$scrollWrapper) {
      console.warn('scrollWrapper not found');
      return;
    }
  
    let firstTag = null
    let lastTag = null
  
    // 防御性检查 - 确保visitedViews数组有值
    if (!visitedViews.value || visitedViews.value.length === 0) {
      console.warn('No visited views available');
      return;
    }
  
    // find first tag and last tag
    firstTag = visitedViews.value[0]
    lastTag = visitedViews.value[visitedViews.value.length - 1]
  
    // 特殊情况处理
    if (firstTag === currentTag) {
      $scrollWrapper.scrollLeft = 0
      return;
    } else if (lastTag === currentTag) {
      $scrollWrapper.scrollLeft = $scrollWrapper.scrollWidth - $containerWidth
      return;
    }
  
    // 查找当前标签的索引
    const currentIndex = visitedViews.value.findIndex(item => item === currentTag)
    if (currentIndex === -1) {
      console.warn('Current tag not found in visited views');
      return;
    }
  
    // 防御性检查 - 确保有前一个和后一个标签
    const hasPrevTag = currentIndex > 0;
    const hasNextTag = currentIndex < visitedViews.value.length - 1;
  
    if (!hasPrevTag && !hasNextTag) {
      // 只有一个标签或当前标签不在数组中
      return;
    }
  
    const tagListDom = document.getElementsByClassName('tags-view-item');
    if (!tagListDom || tagListDom.length === 0) {
      console.warn('No tag DOM elements found');
      return;
    }
  
    // 使用更安全的方法查找相邻标签DOM
    let prevTag = null;
    let nextTag = null;
    let prevTagFound = false;
    let nextTagFound = false;
  
    // 采用遍历所有标签而不是依赖索引的方式
    for (let i = 0; i < tagListDom.length; i++) {
      const tagDom = tagListDom[i];
      if (!tagDom || !tagDom.dataset) continue;
      
      // 查找前一个标签
      if (hasPrevTag && tagDom.dataset.path === visitedViews.value[currentIndex - 1].path) {
        prevTag = tagDom;
        prevTagFound = true;
      }
      
      // 查找后一个标签
      if (hasNextTag && tagDom.dataset.path === visitedViews.value[currentIndex + 1].path) {
        nextTag = tagDom;
        nextTagFound = true;
      }
      
      // 如果都找到了就可以跳出循环
      if ((prevTagFound || !hasPrevTag) && (nextTagFound || !hasNextTag)) {
        break;
      }
    }
  
    // 计算滚动位置
    let targetScrollLeft = $scrollWrapper.scrollLeft;
    
    if (hasNextTag && nextTag) {
      // 确保可以看到下一个标签
      const afterNextTagOffsetLeft = nextTag.offsetLeft + nextTag.offsetWidth + tagAndTagSpacing.value
      if (afterNextTagOffsetLeft > $scrollWrapper.scrollLeft + $containerWidth) {
        targetScrollLeft = afterNextTagOffsetLeft - $containerWidth;
      }
    }
    
    if (hasPrevTag && prevTag && targetScrollLeft === $scrollWrapper.scrollLeft) {
      // 只有在不需要为下一个标签滚动时才考虑上一个标签
      const beforePrevTagOffsetLeft = prevTag.offsetLeft - tagAndTagSpacing.value
      if (beforePrevTagOffsetLeft < $scrollWrapper.scrollLeft) {
        targetScrollLeft = beforePrevTagOffsetLeft;
      }
    }
    
    // 更新滚动位置
    if (targetScrollLeft !== $scrollWrapper.scrollLeft) {
      $scrollWrapper.scrollLeft = targetScrollLeft;
    }
  } catch (error) {
    console.error('Error in moveToTarget:', error);
    // 发生错误时不影响用户体验，只记录错误
  }
}

defineExpose({
  moveToTarget,
})
</script>

<style lang='scss' scoped>
.scroll-container {
  white-space: nowrap;
  position: relative;
  overflow: hidden;
  width: 100%;
  :deep(.el-scrollbar__bar) {
    bottom: 0px;
  }
  :deep(.el-scrollbar__wrap) {
    height: 39px;
  }
}
</style>