<template>
  <div class="page-header" ref="pageHeaderRef">
    <!-- 左侧图标容器 -->
    <div class="inner-card">
      <div class="icon-container">
        <div
          v-if="!isOpen"
          class="icon-item"
          :class="{
            active: activeIcon === 'expand',
            disabled: disabledIcons.add,
          }"
          @click="handleIconClick('expand')"
        >
          <img
            v-if="activeIcon === 'expand'"
            src="@/assets/header_icons/expand_activ.svg"
            alt="Add"
            title="展开"
          />
          <img v-else src="@/assets/header_icons/expand.svg" alt="Expand" title="折叠" />
        </div>
        <div
          v-else
          class="icon-item"
          :class="{
            active: activeIcon === 'close',
            disabled: disabledIcons.add,
          }"
          @click="handleIconClick('close')"
        >
          <img
            v-if="activeIcon === 'close'"
            src="@/assets/header_icons/close_activ.svg"
            alt="Add"
            title="折叠"
          />
          <img v-else src="@/assets/header_icons/close.svg" alt="Close" title="折叠" />
        </div>
        <div class="expand-icons" :class="{ open: isOpen }">
          <div
            v-if="userPer.isAdd"
            class="icon-item"
            :class="{
              active: activeIcon === 'add',
              disabled: disabledIcons.add,
            }"
            @click="!disabledIcons.add && handleIconClick('add')"
          >
            <img
              v-if="activeIcon === 'add'"
              src="@/assets/left_icons/add_activ.svg"
              alt="Add"
              title="新增"
            />
            <img v-else src="@/assets/left_icons/add.svg" alt="Add" title="新增" />
          </div>
          <div
            v-if="userPer.isSave"
            class="icon-item"
            :class="{
              active: activeIcon === 'file',
              disabled: disabledIcons.file,
            }"
            @click="!disabledIcons.file && handleIconClick('file')"
          >
              <img
                v-if="activeIcon === 'file'"
                src="@/assets/left_icons/file_activ.svg"
                alt="File"
                title="保存"
              />
            <img v-else src="@/assets/left_icons/file.svg" alt="File" title="保存" />
          </div>
          <div
            v-if="userPer.isSubmit"
            class="icon-item"
            :class="{
              active: activeIcon === 'submit',
              disabled: disabledIcons.submit,
            }"
            @click="!disabledIcons.submit && handleIconClick('submit')"
          >
            <img
              v-if="activeIcon === 'submit'"
              src="@/assets/header_icons/submit_activ.svg"
              alt="File"
              title="提交"
            />
            <img
              v-else
              src="@/assets/header_icons/submit.svg"
              alt="Submit"
              title="提交"
            />
          </div>
          <div
            v-if="userPer.isReview"
            class="icon-item"
            :class="{
              active: activeIcon === 'review',
              disabled: disabledIcons.review,
            }"
            @click="!disabledIcons.review && handleIconClick('review')"
          >
            <img
              v-if="activeIcon === 'review'"
              src="@/assets/header_icons/review_activ.svg"
              alt="Review"
              title="审批"
            />
            <img
              v-else
              src="@/assets/header_icons/review.svg"
              alt="Review"
              title="审批"
            />
          </div>
          <div
            v-if="userPer.isApprove"
            class="icon-item"
            :class="{
              active: activeIcon === 'approve',
              disabled: disabledIcons.approve,
            }"
            @click="!disabledIcons.approve && handleIconClick('approve')"
          >
            <img
              v-if="activeIcon === 'approve'"
              src="@/assets/header_icons/approve_activ.svg"
              alt="Approve"
              title="批准下发"
            />
            <img
              v-else
              src="@/assets/header_icons/approve.svg"
              alt="Approve"
              title="批准下发"
            />
          </div>
          <div
            v-if="userPer.isDismiss"
            class="icon-item"
            :class="{
              active: activeIcon === 'reject',
              disabled: disabledIcons.reject,
            }"
            @click="!disabledIcons.reject && handleIconClick('reject')"
          >
            <img
              v-if="activeIcon === 'reject'"
              src="@/assets/header_icons/reject_activ.svg"
              alt="Reject"
              title="驳回"
            />
            <img
              v-else
              src="@/assets/header_icons/reject.svg"
              alt="Reject"
              title="驳回"
            />
          </div>
          <div
            v-if="userPer.isUpgrade"
            class="icon-item"
            :class="{
              active: activeIcon === 'update',
              disabled: disabledIcons.update,
            }"
            @click="!disabledIcons.update && handleIconClick('update')"
          >
            <img
              v-if="activeIcon === 'update'"
              src="@/assets/header_icons/update_activ.svg"
              alt="Update"
              title="升级"
            />
            <img
              v-else
              src="@/assets/header_icons/update.svg"
              alt="update"
              title="升级"
            />
          </div>
          <div
            v-if="userPer.isExport"
            class="icon-item"
            :class="{
              active: activeIcon === 'export',
              disabled: disabledIcons.export,
            }"
            @click="!disabledIcons.export && handleIconClick('export')"
          >
            <img
              v-if="activeIcon === 'export'"
              src="@/assets/header_icons/export_activ.svg"
              alt="Export"
              title="导出"
            />
            <img
              v-else
              src="@/assets/header_icons/export.svg"
              alt="Export"
              title="导出"
            />
          </div>
          <div
            v-if="userPer.isPrint"
            class="icon-item"
            :class="{
              active: activeIcon === 'print',
              disabled: disabledIcons.print,
            }"
            @click="!disabledIcons.print && handleIconClick('print')"
          >
            <img
              v-if="activeIcon === 'print'"
              src="@/assets/header_icons/print_activ.svg"
              alt="Print"
              title="打印"
            />
            <img v-else src="@/assets/header_icons/print.svg" alt="Print" title="打印" />
          </div>
          <div
            v-if="userPer.isDelete"
            class="icon-item"
            :class="{
              active: activeIcon === 'delete',
              disabled: disabledIcons.delete,
            }"
            @click="!disabledIcons.delete && handleIconClick('delete')"
          >
            <img
              v-if="activeIcon === 'delete'"
              src="@/assets/left_icons/delete_activ.svg"
              alt="Delete"
              title="删除"
            />
            <img v-else src="@/assets/left_icons/delete.svg" alt="Delete" title="删除" />
          </div>
          <div
            class="icon-item"
            :class="{
              active: activeIcon === 'refresh',
              disabled: disabledIcons.refresh,
            }"
            @click="!disabledIcons.refresh && handleIconClick('refresh')"
          >
            <img
              v-if="activeIcon === 'refresh'"
              src="@/assets/header_icons/refresh_activ.svg"
              alt="Refresh"
              title="刷新"
            />
            <img
              v-else
              src="@/assets/header_icons/refresh.svg"
              alt="Refresh"
              title="刷新"
            />
          </div>
          <div

            class="icon-item"
            :class="{
              active: activeIcon === 'addRemark',
              disabled: disabledIcons.add,
            }"
            @click="handleIconClick('addRemark')"
          >
            <img
              v-if="activeIcon === 'addRemark'"
              src="@/assets/header_icons/edit_activ.svg"
              alt="Add"
              title="添加备注"
            />
            <img v-else src="@/assets/header_icons/edit.svg" alt="Add" title="添加备注" />
          </div>



          <!-- 高级查询 -->
          <div
            v-if="showHighIcon"
            class="icon-item"
            :class="{
              active: activeIcon === 'high',
              disabled: disabledIcons.search,
            }"
            @click="!disabledIcons.search && handleIconClick('high')"
          >
            <img
              v-if="activeIcon === 'high'"
              src="@/assets/left_icons/high_activ.png"
              alt="Search"
            />
            <img v-else src="@/assets/left_icons/high.png" alt="Search" />
          </div>
          <!-- 插槽 -->
          <slot name="left-button"></slot>
        </div>
      </div>
    </div>

    <!-- 中间搜索区域 -->
    <div class="search-section" :class="{ 'compact-search': isCompactMode }">
      <!-- 插槽 -->
      <slot name="before-search-button"></slot>
      <!-- 插槽 -->
      <slot name="after-search-button"></slot>
    </div>

    <!-- 搜索框 -->
    <div class="common-search">
      <el-input
        v-model="currentSearchText"
        maxlength="200"
        class="search-input"
        placeholder="请输入查询信息"
        clearable
      >
        <template #prefix>
          <el-icon class="search-icon"><search /></el-icon>
        </template>
      </el-input>
      <div class="search-btn" @click="handleQuery">搜索</div>
    </div>
  </div>
</template>

<script setup name="NodeHeader">
import { ref, onMounted, onUnmounted, watch } from "vue"

const props = defineProps({
  // 搜索相关配置
  searchPlaceholder: {
    type: String,
    default: "请输入搜索内容",
  },
  // searchInputValue: {
  //   type: String,
  //   default: "",
  // },
  showReset: {
    type: Boolean,
    default: true,
  },
  // 功能按钮显示配置
  showAdd: {
    type: Boolean,
    default: true,
  },
  showEdit: {
    type: Boolean,
    default: true,
  },
  showDelete: {
    type: Boolean,
    default: true,
  },
  showImport: {
    type: Boolean,
    default: false,
  },
  showExport: {
    type: Boolean,
    default: false,
  },
  showPrint: {
    type: Boolean,
    default: false,
  },
  // 按钮状态控制
  hasSelected: {
    type: Boolean,
    default: false,
  },
  // 当前激活的图标
  defaultActiveIcon: {
    type: String,
    default: "",
  },
  // 控制左侧图标显示的属性
  showAddIcon: {
    type: Boolean,
    default: true,
  },
  showDeleteIcon: {
    type: Boolean,
    default: true,
  },
  showFileIcon: {
    type: Boolean,
    default: true,
  },
  showSearchIcon: {
    type: Boolean,
    default: true,
  },
  showHighIcon: {
    type: Boolean,
    default: false,
  },
  showSearchBox: {
    type: Boolean,
    default: true,
  },
  showRefreshIcon: {
    type: Boolean,
    default: true,
  },
  // 控制打印是否显示
  showPrintIcon: {
    type: Boolean,
    default: true,
  },
  showApprovalIcon: {
    type: Boolean,
    default: true,
  },
  // 禁用图标配置
  disabledIcons: {
    type: Object,
    default: () => ({
      add: false,
      delete: false,
      file: false,
      search: false,
      export: false,
      import: false,
      print: false,
      approval: false,
      refresh: false,
      searchBtn: false,
      more: false,
      high: false,
      submit: false,
      review: false,
      approve: false,
      reject: false,
      update: false,
    }),
  },
  // 节点清单：父组件控制是否折叠（折叠=只剩表格）
  collapsed: {
    type: Boolean,
    default: false,
  },
  userPer: {
    // 用户权限
    type: Object,
    default: () => ({}),
  },
})

const emits = defineEmits(["search", "reset", "clear", "action", "icon-click"])

// 展开关闭（true=显示 close 图标；false=显示 expand 图标）
// 与父组件 collapsed 状态保持一致：collapsed=false => 默认展开 => isOpen=true
const isOpen = ref(!props.collapsed)

// 搜索值
const searchValue = ref("")
const currentSearchText = defineModel("currentSearchText", { type: String, default: "" })

function handleQuery() {
  emits("search", currentSearchText.value)
}

// 当前激活的图标
const activeIcon = ref(props.defaultActiveIcon)

// 页面头部引用
const pageHeaderRef = ref(null)

// 是否处于紧凑模式（基于宽度检测）
const isCompactMode = ref(false)

// 处理宽度变化检测
const checkWidth = () => {
  if (pageHeaderRef.value) {
    const headerWidth = pageHeaderRef.value.offsetWidth
    const windowWidth = window.innerWidth
    isCompactMode.value = headerWidth <= windowWidth / 2
    console.log(
      "Header width:",
      headerWidth,
      "Window width:",
      windowWidth,
      "Compact mode:",
      isCompactMode.value,
    )
  }
}

// 延迟执行宽度检测，确保DOM已完全渲染
const delayedCheckWidth = () => {
  setTimeout(() => {
    checkWidth()
  }, 100)
}

// 处理图标点击
const handleIconClick = icon => {
  // expand/close 的开关由父组件 collapsed 状态决定，这里只做“立即视觉反馈”
  if (icon === "expand") isOpen.value = true
  if (icon === "close") isOpen.value = false
  activeIcon.value = icon
  emits("icon-click", icon)
  setTimeout(() => {
    activeIcon.value = ""
  }, 500)
}

watch(
  () => props.collapsed,
  val => {
    isOpen.value = !val
  },
  { immediate: true },
)

// 监听窗口尺寸变化
onMounted(() => {
  // 初始化时执行延迟检测
  delayedCheckWidth()

  // 添加ResizeObserver监听元素尺寸变化
  if (window.ResizeObserver) {
    const resizeObserver = new ResizeObserver(() => {
      checkWidth()
    })

    if (pageHeaderRef.value) {
      resizeObserver.observe(pageHeaderRef.value)
    }

    // 在组件卸载时清理
    onUnmounted(() => {
      resizeObserver.disconnect()
    })
  }

  // 同时监听窗口尺寸变化
  window.addEventListener("resize", checkWidth)
})

// 监听页面头部引用变化
watch(
  () => pageHeaderRef.value,
  el => {
    if (el) {
      delayedCheckWidth()
    }
  },
  { immediate: true },
)

// 监听searchInputValue prop变化，更新内部的searchValue
watch(
  () => props.searchInputValue,
  newValue => {
    searchValue.value = newValue
  },
)

// 组件卸载时移除事件监听
onUnmounted(() => {
  window.removeEventListener("resize", checkWidth)
})

// 新增的方法，供父组件调用
const clearSearchInput = () => {
  searchValue.value = ""
}

defineExpose({
  clearSearchInput,
})
</script>

<style lang="scss" scoped>
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px;
  background-color: #3f444d;
  border-radius: 8px;
  box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
    4px 4px 18px 0px rgba(0, 0, 0, 0.75);
  margin-bottom: 6px;

  .inner-card {
    background-color: #3f444d;
    height: 36px;
    border-radius: 8px;
    padding: 4px 6px 4px 6px;
    box-shadow: -2px -2px 10px 0px rgba(0, 18, 45, 0.35) inset,
      2px 2px 10px 0px rgba(0, 18, 45, 0.35) inset,
      -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
      4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset;
    width: auto;
    display: inline-flex;

    .icon-container {
      display: flex;
      gap: 6px;
      align-items: center;
      height: 100%;

      .expand-icons {
        display: flex;
        align-items: center;
        gap: 6px;
        overflow: hidden;
        max-width: 0;
        opacity: 0;
        pointer-events: none;
        transition: max-width 320ms ease, opacity 160ms ease;

        // icon-container 的 gap 会在折叠时仍然占位，这里抵消掉
        margin-left: -6px;

        &.open {
          max-width: 1200px;
          opacity: 1;
          pointer-events: auto;
          margin-left: 0;
        }
      }

      .icon-item {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 30px;
        height: 30px;
        border-radius: 6px;
        cursor: pointer;
        transition: all 0.3s ease;
        color: #ffffff;

        .el-icon {
          font-size: 18px;
        }

        img {
          width: 24px;
          height: 24px;
        }

        &:hover:not(.disabled) {
          background-color: rgba(255, 255, 255, 0.1);
        }

        &.active:not(.disabled) {
          background-color: rgba(248, 182, 45, 0.2);
          box-shadow: -1px -1px 4px 0px rgba(225, 246, 255, 0.3) inset,
            1px 1px 4px 0px rgba(0, 18, 45, 0.8) inset;
        }

        &.active:not(.disabled) .el-icon {
          color: #febf3b;
        }

        &.disabled {
          opacity: 0.5;
          cursor: not-allowed;
          pointer-events: none;

          &:hover {
            background-color: transparent;
          }
        }
      }

      .more-dropdown {
        margin-left: 6px;
        .more-text {
          color: #a1d1ff;
          font-size: 12px;
          cursor: pointer;
          display: flex;
          align-items: center;

          .el-icon--right {
            margin-left: 5px;
            font-size: 12px;
            color: #808181;
          }

          &:hover:not(.disabled) {
            opacity: 0.8;
          }

          &.disabled {
            opacity: 0.5;
            cursor: not-allowed;
            pointer-events: none;
          }
        }
      }
    }

    &.right-icons {
      width: auto;
      flex-shrink: 0;

      .icon-container {
        gap: 8px;
        justify-content: flex-end;
      }
    }
  }

  .search-section {
    flex-grow: 1;
    margin: 0 16px;
    display: flex;
    align-items: center;
    justify-content: center;

    &.compact-search {
      justify-content: flex-end;
      margin-right: 0;

      .search-btn {
        margin-right: 0;
      }
    }

    .search-input {
      width: 235px;
      margin-right: 8px;

      :deep(.el-input__wrapper) {
        background-color: #ccd4db;
        border: none;
        border-radius: 8px;
        box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
          2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset;
        padding: 0 12px;
        height: 36px;
      }

      :deep(.el-input__inner) {
        color: #333333;
        height: 36px;
        font-size: 14px;

        &::placeholder {
          color: rgba(0, 0, 0, 0.4);
        }
      }

      :deep(.search-icon) {
        color: rgba(0, 0, 0, 0.5);
      }
    }

    .search-btn {
      background-color: #3f444d;
      border-color: transparent;
      color: #ffffff;
      margin-right: 8px;
      border-radius: 8px;
      box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
        -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75), 2px 2px 4px 0px rgba(0, 0, 0, 0.75);
      padding: 9px 20px;
      height: 36px;
      font-size: 14px;

      &:hover:not(.is-disabled) {
        background-color: #4a4f58;
        border-color: transparent;
        color: #ffffff;
      }

      &:active:not(.is-disabled) {
        background-color: #333a44;
        box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.15) inset,
          -1px -1px 4px 0px rgba(59, 68, 81, 0.5), 1px 1px 2px 0px rgba(0, 0, 0, 0.5);
      }

      &.is-disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    }

    .right-icons {
      margin-left: 0;
      flex-shrink: 0;
    }
  }
}

:deep(.el-dropdown-menu__item) {
  padding: 8px 12px;

  .dropdown-item-content {
    display: flex;
    align-items: center;

    .dropdown-icon {
      width: 20px;
      height: 20px;
      margin-right: 8px;
    }

    span {
      font-size: 14px;
      color: #333;
    }
  }

  &:hover:not(.is-disabled) {
    background-color: #f5f7fa;
  }

  &.is-disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
}

@media screen and (max-width: 1100px) {
  .page-header {
    flex-wrap: wrap;

    .inner-card {
      margin-bottom: 10px;

      &.right-icons {
        margin-bottom: 0;
      }
    }

    .search-section {
      order: 3;
      width: 100%;
      margin: 10px 0 0 0;

      .search-input {
        width: calc(100% - 100px - 170px); // 减去搜索按钮和右侧图标的宽度
      }

      &.compact-search {
        .search-input {
          width: calc(100% - 100px); // 紧凑模式下只减去搜索按钮宽度
        }
      }
    }
  }
}

@media screen and (max-width: 768px) {
  .page-header {
    flex-direction: column;
    align-items: stretch;

    .inner-card {
      width: 100%;

      .icon-container {
        justify-content: space-around;
      }

      &.right-icons {
        margin-top: 10px;
        width: 100%;

        .icon-container {
          justify-content: center;
        }
      }

      .more-dropdown {
        margin-left: 0;
        margin-right: 0;
      }
    }

    .search-section {
      flex-wrap: wrap;

      .search-input {
        width: 100% !important; // 覆盖其他媒体查询
        margin-bottom: 8px;
      }

      .search-btn {
        flex: 1;
        margin-right: 0;
        margin-bottom: 8px;
      }

      .right-icons {
        width: 100%;
      }
    }
  }
}
</style>
