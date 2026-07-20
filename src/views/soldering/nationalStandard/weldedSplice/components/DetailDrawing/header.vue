<template>
    <div class="page-header" ref="pageHeaderRef">
      <!-- 左侧图标容器 -->
      <div class="inner-card">
        <div class="icon-container">
          <image-upload
          ref="headerAddRef"
              v-model="fileList"
              :fileType="['png', 'jpg', 'jpeg']"
              :isShowTip="false"
              listType="add"
              :limit="100"
              pathName="logo"
              @update:modelValue="getImg"
            >
          </image-upload>

          <!-- <div
            class="icon-item"
            :class="{ active: activeIcon === 'add', disabled: disabledIcons.add }"
            @click="handleIconClick('add')"
          >
            <img
              v-if="activeIcon === 'add'"
              src="@/assets/left_icons/add_activ.svg"
              alt="Add"
            />
            <img v-else src="@/assets/left_icons/add.svg" alt="Add" />
          </div> -->
          <div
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
            />
            <img v-else src="@/assets/left_icons/file.svg" alt="File" />
          </div>



          <div
            class="icon-item"
            :class="{
              active: activeIcon === 'export',
              disabled: disabledIcons.delete,
            }"
            @click="!disabledIcons.delete && handleIconClick('export')"
          >
            <img
              v-if="activeIcon === 'export'"
              src="@/assets/header_icons/export_activ.svg"
              alt="Delete"
            />
            <img v-else src="@/assets/header_icons/export.svg" alt="Export" />
          </div>
          <div
            class="icon-item"
            :class="{
              active: activeIcon === 'print',
              disabled: disabledIcons.delete,
            }"
            @click="!disabledIcons.delete && handleIconClick('print')"
          >
            <img
              v-if="activeIcon === 'print'"
              src="@/assets/header_icons/print_activ.svg"
              alt="Delete"
            />
            <img v-else src="@/assets/header_icons/print.svg" alt="Print" />
          </div>


          <div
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
          />
          <img v-else src="@/assets/left_icons/delete.svg" alt="Delete" />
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
            />
            <img v-else src="@/assets/header_icons/refresh.svg" alt="Refresh" />
          </div>



          <!-- 插槽 -->
          <slot name="left-button"></slot>

        </div>
      </div>




      <!-- 中间搜索区域 -->
      <div class="search-section" :class="{ 'compact-search': isCompactMode }">
        <!-- 插槽 -->
        <slot name="before-search-button"></slot>
        <!-- 插槽 -->
        <slot name="after-search-button"></slot>
      </div>
      <div class="search">
        <img
          class="rule-icon"
          src="@/assets/header_icons/rule.svg"
          alt="规则提示"
          @click="lookRule"
        />
        <el-input
          v-model="searchValue"
          maxlength="200"
          class="search-input"
          placeholder="请输入查询信息"
          clearable
        >
          <template #prefix>
            <el-icon class="search-icon"><search /></el-icon>
          </template>
        </el-input>
        <div
          class="search-btn"

          @click="handleSearch"
        >
          搜索
        </div>
      </div>
    </div>
  </template>

  <script setup>
  import { ElMessage, ElMessageBox, ElLoading } from "element-plus"
  import {
    ref,
    onMounted,
    onUnmounted,
    watch,
    defineExpose,
  } from "vue";


  const props = defineProps({
    // 搜索相关配置
    searchPlaceholder: {
      type: String,
      default: "请输入搜索内容",
    },
    searchInputValue: {
      type: String,
      default: "",
    },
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
      }),
    },
  });

  const emits = defineEmits(["search", "reset", "clear", "action", "icon-click"]);
  const headerAddRef = ref(null)
  //展开关闭
  const isOpen = ref(false);//折叠默认闭关

  // 搜索值
  const searchValue = ref("");

  // 当前激活的图标
  const activeIcon = ref(props.defaultActiveIcon);

  // 页面头部引用
  const pageHeaderRef = ref(null);

  // 是否处于紧凑模式（基于宽度检测）
  const isCompactMode = ref(false);
  const fileList = ref([])


  // 处理宽度变化检测
  const checkWidth = () => {
    if (pageHeaderRef.value) {
      const headerWidth = pageHeaderRef.value.offsetWidth;
      const windowWidth = window.innerWidth;
      isCompactMode.value = headerWidth <= windowWidth / 2;
      console.log(
        "Header width:",
        headerWidth,
        "Window width:",
        windowWidth,
        "Compact mode:",
        isCompactMode.value
      );
    }
  };

  const getImg = (row)=>{
    headerAddRef.value.deleteImg()
    handleIconClick('add',row)


  }

  // 延迟执行宽度检测，确保DOM已完全渲染
  const delayedCheckWidth = () => {
    setTimeout(() => {
      checkWidth();
    }, 100);
  };

  // 处理图标点击
  const handleIconClick = (icon,row) => {
    // if (icon === 'expand' || icon === 'close') isOpen.value = !isOpen.value
    activeIcon.value = icon;
    console.log(icon,row,'icon,row,icon,row,icon,rowicon,row')

    emits("icon-click", icon,row);
    setTimeout(() => {
      activeIcon.value = "";
      fileList.value = []
    }, 500);
  };


  // 监听窗口尺寸变化
  onMounted(() => {
    // 初始化时执行延迟检测
    delayedCheckWidth();

    // 添加ResizeObserver监听元素尺寸变化
    if (window.ResizeObserver) {
      const resizeObserver = new ResizeObserver(() => {
        checkWidth();
      });

      if (pageHeaderRef.value) {
        resizeObserver.observe(pageHeaderRef.value);
      }

      // 在组件卸载时清理
      onUnmounted(() => {
        resizeObserver.disconnect();
      });
    }

    // 同时监听窗口尺寸变化
    window.addEventListener("resize", checkWidth);
  });

  // 监听页面头部引用变化
  watch(
    () => pageHeaderRef.value,
    (el) => {
      if (el) {
        delayedCheckWidth();
      }
    },
    { immediate: true }
  );

  // 监听searchInputValue prop变化，更新内部的searchValue
  watch(
    () => props.searchInputValue,
    (newValue) => {
      searchValue.value = newValue;
    }
  );


  // 处理搜索
const handleSearch = () => {
  emits("search", searchValue.value);
};

  // 组件卸载时移除事件监听
  onUnmounted(() => {
    window.removeEventListener("resize", checkWidth);
  });

  // 新增的方法，供父组件调用
  const clearSearchInput = () => {
    searchValue.value = "";
  };

  // 赋值
  const getName = (name)=>{
    searchValue.value = name;
  }


  // 规则提示
  const lookRule = () => {
    ElMessage.warning("接头编号格式支持：J1-4、A1~A20、B1+A2、S1/D3、张三(Q1)、A1(任意备注)、接头，多个是以逗号分隔！");
  };
  defineExpose({
    clearSearchInput,
    getName
  });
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
      // flex-grow: 1;
      margin: 0 16px;
      display: flex;
      align-items: center;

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
          -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
          2px 2px 4px 0px rgba(0, 0, 0, 0.75);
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
            -1px -1px 4px 0px rgba(59, 68, 81, 0.5),
            1px 1px 2px 0px rgba(0, 0, 0, 0.5);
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

  .search {
    margin-left: 10px;
//   width: 235px;
  display: flex;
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


.btn-style {
  background-color: #3f444d;
  border-color: transparent;
  color: #ffffff;
  margin-right: 8px;
  border-radius: 8px;
  box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
    -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
    2px 2px 4px 0px rgba(0, 0, 0, 0.75);
  padding: 7px 20px;
  height: 32px;
}

:deep(.el-input) {
  .el-input__wrapper {
    // border: 1px solid #dcdfe6 !important;
    background-color: #ffffff;
    &:hover {
      border-color: #c0c4cc !important;
    }
  }

  input {
    color: #000000 !important;
    &::placeholder {
      color: #999 !important;
    }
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
          -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
          2px 2px 4px 0px rgba(0, 0, 0, 0.75);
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
            -1px -1px 4px 0px rgba(59, 68, 81, 0.5),
            1px 1px 2px 0px rgba(0, 0, 0, 0.5);
        }

        &.is-disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
      }

      :deep(.el-upload-list){
        display: none !important;
      }

      .rule-icon{
        width:25px;
        height: 30px;
        margin-right: 10px;
        cursor: pointer;
      }
  </style>
