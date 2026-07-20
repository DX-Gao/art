<template>
  <div class="grid-layout-container" ref="containerRef">
    <!-- 栅栏布局容器 -->
    <div class="grid-layout" :class="{ 'hide-right': !showRightPanel }" ref="layoutRef">
      <!-- 左侧面板 -->
      <div class="left-panel" ref="leftPanelRef">
        <slot name="left-panel"></slot>
      </div>

      <!-- 右侧面板 -->
      <div class="right-panel" ref="rightPanelRef">
        <slot name="right-panel"></slot>
      </div>
    </div>

    <!-- 栅栏控制图标 - 绝对定位 -->
    <div v-if="showGridIcon" class="grid-control-icon" ref="gridControlRef">
      <img
        :src="resizeIcon"
        alt="栅栏布局"
        @mousedown="handleResizeStart"
        @click="handleControlClick"
      />
      <div class="resize-divider" :class="{ active: isDragging }"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick, onBeforeUnmount, watch } from "vue";

// 引入图片资源
import rightPanelIcon from "@/assets/images/rightpanel.png";

const props = defineProps({
  // 外部 v-model 控制右侧面板显示状态
  showRightPanel: {
    type: Boolean,
    default: undefined,
  },
  // 是否默认显示右侧面板
  defaultShowRightPanel: {
    type: Boolean,
    default: false,
  },
  // 是否显示栅栏图标
  showGridIcon: {
    type: Boolean,
    default: true,
  },
  // 是否禁止拖拽
  draggingType: {
    type: Boolean,
    default: false,
  },
  // 默认右侧面板宽度百分比
  defaultRightPanelWidth: {
    type: Number,
    default: 33,
  },
  // 最小右侧面板宽度百分比
  minRightPanelWidth: {
    type: Number,
    default: 20,
  },
  // 最大右侧面板宽度百分比
  maxRightPanelWidth: {
    type: Number,
    default: 60,
  },
  // 本地存储键名，用于保存面板宽度
  storageKey: {
    type: String,
    default: "rightPanelWidth",
  },
  // 栅栏图标路径
  resizeIcon: {
    type: String,
    default: rightPanelIcon,
  },
});

const emit = defineEmits([
  "update:showRightPanel",
  "panel-toggle",
  "resize-end",
]);

// 栅栏控制状态
const showRightPanel = ref(
  props.showRightPanel === undefined
    ? props.defaultShowRightPanel
    : props.showRightPanel
);

// 拖拽相关状态
const isDragging = ref(false);
const startX = ref(0);
const rightPanelWidth = ref(props.defaultRightPanelWidth); // 初始宽度
const longPressTimer = ref(null); // 长按定时器
const isLongPress = ref(false); // 是否为长按
const containerRef = ref(null);
const layoutRef = ref(null);
const leftPanelRef = ref(null);
const rightPanelRef = ref(null);
const gridControlRef = ref(null); // 栅栏控制图标引用

// 监听showRightPanel变化
watch(showRightPanel, (newVal) => {
  emit("update:showRightPanel", newVal);
  emit("panel-toggle", newVal);
});

watch(
  () => props.showRightPanel,
  (newVal) => {
    if (newVal === undefined || newVal === showRightPanel.value) return;
    showRightPanel.value = newVal;
    updatePanelSizes();
  }
);

// 图标通过 v-if 重新创建后，按当前面板宽度恢复到分隔位置。
watch(
  () => props.showGridIcon,
  (visible) => {
    if (!visible) return;
    nextTick(updateGridControlPosition);
  }
);

onMounted(() => {
  // 获取保存的右侧面板宽度
  const savedWidth = localStorage.getItem(props.storageKey);
  if (savedWidth) {
    rightPanelWidth.value = normalizeRightPanelWidth(parseFloat(savedWidth));
  }

  // 初始化面板宽度和位置
  updatePanelSizes();

  // 添加窗口大小变化监听
  window.addEventListener("resize", handleWindowResize);
});

onBeforeUnmount(() => {
  // 移除窗口大小变化监听
  window.removeEventListener("resize", handleWindowResize);

  // 清除可能存在的事件监听器
  document.removeEventListener("mousemove", handleResizeMove);
  document.removeEventListener("mouseup", handleResizeEnd);
  document.removeEventListener("mouseup", handleQuickRelease);
});

// 处理窗口大小变化
const handleWindowResize = () => {
  updatePanelSizes();
};

const normalizeRightPanelWidth = (width) => {
  const nextWidth = Number(width);
  if (!Number.isFinite(nextWidth) || nextWidth <= 0) {
    return props.defaultRightPanelWidth;
  }
  return Math.min(Math.max(nextWidth, props.minRightPanelWidth), props.maxRightPanelWidth);
};

// 更新面板尺寸和位置
const updatePanelSizes = () => {
  nextTick(() => {
    const rightPanel = rightPanelRef.value;
    const leftPanel = leftPanelRef.value;
    const panelGap = 2; // 左侧面板的右边距

    if (rightPanel && leftPanel) {
      if (showRightPanel.value) {
        rightPanelWidth.value = normalizeRightPanelWidth(rightPanelWidth.value);
        layoutRef.value?.classList.remove("hide-right");
        // 右侧面板宽度设置为保存的值
        rightPanel.style.flex = `0 0 ${rightPanelWidth.value}%`;
        rightPanel.style.maxWidth = `${rightPanelWidth.value}%`;
        rightPanel.style.width = `${rightPanelWidth.value}%`;
        rightPanel.style.opacity = "1";
        rightPanel.style.pointerEvents = "auto";

        // 左侧面板宽度自适应，确保两个面板总宽度为100%
        const leftPanelWidthPercent = 100 - rightPanelWidth.value;
        leftPanel.style.flex = `1 1 ${leftPanelWidthPercent}%`;
        leftPanel.style.width = `calc(${leftPanelWidthPercent}% - ${panelGap}px)`;
        leftPanel.style.maxWidth = `calc(${leftPanelWidthPercent}% - ${panelGap}px)`;
      } else {
        // 如果右侧面板隐藏，确保左侧面板占满全宽
        layoutRef.value?.classList.add("hide-right");
        leftPanel.style.width = "100%";
        leftPanel.style.maxWidth = "100%";
        leftPanel.style.flex = "1 1 100%";
      }

      // 更新栅栏控制图标位置
      updateGridControlPosition();
    }
  });
};

// 更新栅栏控制图标位置
const updateGridControlPosition = () => {
  nextTick(() => {
    const gridIcon = gridControlRef.value;
    if (gridIcon) {
      if (showRightPanel.value) {
        // 右侧面板显示时，图标位于右侧面板左侧边缘
        gridIcon.style.right = `${rightPanelWidth.value}%`;
      } else {
        // 右侧面板隐藏时，图标位于页面最右侧
        gridIcon.style.right = "0px";
      }
    }
  });
};

// 点击控制图标
const handleControlClick = () => {
  // 如果是长按拖拽，则不触发切换面板
  if (isLongPress.value) {
    isLongPress.value = false;
    return;
  }
  toggleRightPanel();
};

// 切换右侧面板显示/隐藏
const toggleRightPanel = (row) => {
  if(row=='table'){
    setRightPanelVisible(true)
  }else{
    setRightPanelVisible(!showRightPanel.value);
  }
};

const setRightPanelVisible = (visible) => {
  if (visible) {
    rightPanelWidth.value = normalizeRightPanelWidth(rightPanelWidth.value);
    layoutRef.value?.classList.remove("hide-right");
  } else {
    layoutRef.value?.classList.add("hide-right");
  }
  showRightPanel.value = visible;
  emit("update:showRightPanel", visible);
  emit("panel-toggle", visible);
  updatePanelSizes();
  nextTick(updatePanelSizes);
  setTimeout(() => {
    updatePanelSizes();
    window.dispatchEvent(new Event("resize"));
  }, 0);
};

// 处理拖拽开始
const handleResizeStart = (event) => {
  // 阻止默认行为
  event.preventDefault();

  // 清除之前的长按定时器
  if (longPressTimer.value) {
    clearTimeout(longPressTimer.value);
  }

  // 设置初始状态
  startX.value = event.clientX;
  isLongPress.value = false;

  // 设置长按定时器 (200ms)
  longPressTimer.value = setTimeout(() => {
    // 如果右侧面板隐藏，不启动拖拽，仅显示面板
    if (!showRightPanel.value) {
      showRightPanel.value = true;
      // 不启动拖拽功能
    } else {
      // 右侧面板已显示，开始拖拽
      startDragging(event);
    }
  }, 200);

  // 添加mouseup事件监听，如果快速点击则取消长按
  document.addEventListener("mouseup", handleQuickRelease);
};

// 开始拖拽的辅助函数
const startDragging = (event) => {
  if (props.draggingType) {
    return true;
  }

  // 如果右侧面板未显示，不启动拖拽
  if (!showRightPanel.value) return;

  isDragging.value = true;
  isLongPress.value = true;

  // 确保控制图标的ref已经存在
  nextTick(() => {
    // 修改鼠标样式
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";

    // 添加鼠标移动和松开事件监听
    document.addEventListener("mousemove", handleResizeMove);
    document.addEventListener("mouseup", handleResizeEnd);
  });
};

// 处理拖拽移动
const handleResizeMove = (event) => {
  if (!isDragging.value) return;

  // 计算移动距离
  const deltaX = event.clientX - startX.value;
  startX.value = event.clientX;

  // 获取当前容器的准确宽度
  const container = containerRef.value;
  if (!container) return;

  const containerWidth = container.clientWidth;
  const panelGap = 2; // 左侧面板的右边距

  // 获取当前的右侧面板像素宽度
  const currentRightPanelWidthPx =
    containerWidth * (rightPanelWidth.value / 100);

  // 计算新的右侧面板像素宽度 (减少deltaX表示向右拖动增加左侧宽度)
  const newRightPanelWidthPx = Math.max(currentRightPanelWidthPx - deltaX, 0);

  // 转换回百分比，基于容器宽度
  let newRightPanelWidthPercent = (newRightPanelWidthPx / containerWidth) * 100;

  // 限制最小宽度和最大宽度
  let oldRightPanelWidth = rightPanelWidth.value;
  newRightPanelWidthPercent = Math.min(
    Math.max(newRightPanelWidthPercent, props.minRightPanelWidth),
    props.maxRightPanelWidth
  );

  // 只有当宽度变化超过阈值时才更新
  if (Math.abs(oldRightPanelWidth - newRightPanelWidthPercent) > 0.1) {
    // 更新右侧面板宽度
    rightPanelWidth.value = newRightPanelWidthPercent;

    // 计算左侧面板的宽度百分比
    const leftPanelWidthPercent = 100 - newRightPanelWidthPercent;

    // 更新面板样式
    updatePanelsStyle(
      newRightPanelWidthPercent,
      leftPanelWidthPercent,
      panelGap
    );
  }
};

// 更新面板样式的辅助函数
const updatePanelsStyle = (rightWidthPercent, leftWidthPercent, gap) => {
  const rightPanel = rightPanelRef.value;
  const leftPanel = leftPanelRef.value;

  if (rightPanel && leftPanel) {
    // 更新右侧面板
    rightPanel.style.flex = `0 0 ${rightWidthPercent}%`;
    rightPanel.style.maxWidth = `${rightWidthPercent}%`;
    rightPanel.style.width = `${rightWidthPercent}%`;

    // 更新左侧面板
    leftPanel.style.flex = `1 1 ${leftWidthPercent}%`;
    leftPanel.style.width = `calc(${leftWidthPercent}% - ${gap}px)`;
    leftPanel.style.maxWidth = `calc(${leftWidthPercent}% - ${gap}px)`;

    // 更新栅栏控制图标位置
    if (gridControlRef.value) {
      gridControlRef.value.style.right = `${rightWidthPercent}%`;
    }
  }
};

// 结束拖拽调整
const handleResizeEnd = () => {
  isDragging.value = false;

  // 移除事件监听
  document.removeEventListener("mousemove", handleResizeMove);
  document.removeEventListener("mouseup", handleResizeEnd);

  // 恢复鼠标样式
  document.body.style.cursor = "";
  document.body.style.userSelect = "";

  // 持久化保存用户设置的宽度比例
  localStorage.setItem(props.storageKey, rightPanelWidth.value.toString());

  // 触发resize-end事件
  emit("resize-end", {
    rightPanelWidth: rightPanelWidth.value,
    leftPanelWidth: 100 - rightPanelWidth.value,
  });
};

// 处理快速释放鼠标（非长按）
const handleQuickRelease = (event) => {
  // 如果未启动拖拽模式，清除长按定时器
  if (!isDragging.value) {
    if (longPressTimer.value) {
      clearTimeout(longPressTimer.value);
      longPressTimer.value = null;
    }

    // 移除事件监听
    document.removeEventListener("mouseup", handleQuickRelease);
  }
};

const closeRight = ()=>{
  setRightPanelVisible(false)
}

const openRight = () => {
  setRightPanelVisible(true)
}

// 暴露方法供父组件调用
defineExpose({
  toggleRightPanel,
  updatePanelSizes,
  closeRight,
  openRight
});
</script>

<style lang="scss" scoped>
.grid-layout-container {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;

  /* 栅栏控制图标 - 独立定位 */
  .grid-control-icon {
    position: absolute;
    right: 33.5%; /* 初始位置，将在JavaScript中动态调整 */
    top: 50%;
    transform: translateY(-50%);
    width: 36px;
    height: 100%;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 999; /* 提高z-index确保在顶层 */
    transition: right 0.3s ease; /* 只对right属性应用过渡效果 */

    img {
      width: 36px;
      height: 120px;
      cursor: pointer;
    }

    /* 分割线移入图标内部 */
    .resize-divider {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 100%;
      width: 2px; /* 稍微宽一些，方便点击 */
      background-color: transparent; /* 默认透明 */
      cursor: col-resize;
      transition: background-color 0.2s;

      &.active {
        background-color: #febf3b; /* 只有拖动时分割线才高亮 */
        box-shadow: 0 0 8px 2px rgba(254, 191, 59, 0.6);
      }
    }
  }

  /* 栅栏布局 */
  .grid-layout {
    display: flex;
    flex: 1;
    min-height: 0; /* 确保flex子项可以缩小 */
    gap: 0; /* 移除间隙，让两个面板紧贴 */
    position: relative;
    transition: all 0.3s ease;
    overflow: hidden;
    width: 100%; /* 确保占据全宽 */
    height: 100%; /* 确保占据全高 */

    /* 隐藏右侧面板时的样式 */
    &.hide-right {
      .right-panel {
        max-width: 0 !important;
        width: 0 !important;
        flex: 0 0 0 !important;
        padding: 0;
        margin: 0;
        opacity: 0;
        overflow: hidden;
        pointer-events: none; /* 禁用鼠标事件 */
        border: none;
      }

      .left-panel {
        flex: 1 1 100% !important;
        width: 100% !important;
        max-width: 100% !important;
        padding-right: 10px; /* 移除可能的右侧padding */
        margin-right: 0; /* 收起时移除右侧间距 */
      }
    }

    /* 左侧面板 */
    .left-panel {
      flex: 1 1 auto;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      transition: all 0.3s ease;
      min-height: 0; /* 确保flex子项可以缩小 */
      margin-right: 10px; /* 添加右侧间距 */
      box-sizing: border-box; /* 确保边框和内边距计入宽度 */
      min-width: 0; /* 允许压缩 */
      height: 100%; /* 确保占据全高 */
    }

    /* 右侧面板 */
    .right-panel {
      flex: 0 0 33%; /* 初始占比，显示时的宽度 */
      max-width: 33%;
      width: 33%;
      transition: all 0.3s ease;
      min-height: 0; /* 确保flex子项可以缩小 */
      height: 100%; /* 确保占据全高 */
      display: flex;
      flex-direction: column;
      position: relative; /* 添加相对定位 */
      box-sizing: border-box; /* 确保边框和内边距计入宽度 */
      min-width: 0; /* 允许压缩 */
    }
  }
}
</style>
