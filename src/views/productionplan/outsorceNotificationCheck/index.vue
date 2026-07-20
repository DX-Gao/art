<template>
  <div class="dict-container">
    <!-- 页面头部 -->
    <div class="header-container">
      <!--页面头部ToolBar-->
      <div class="page-header" ref="pageHeaderRef">
        <el-button type="primary" class="search-btn" @click="handleRefresh"
          >刷新</el-button
        >
        <el-input
          v-model="searchValue"
          placeholder="搜索条件"
          class="search-input"
          clearable
        />
        <el-button type="primary" class="search-btn" @click="handleSearch"
          >搜索</el-button
        >
        <el-button type="primary" class="search-btn">导出</el-button>
      </div>
    </div>
    <!--列表区域-->
    <div class="table-container" ref="tableContainerRef">
      <CustomTable
        ref="dataListRef"
        :data="dataList"
        :columns="tableColumns"
        height="100%"
        style="width: 100%; height: 100%"
        fit
        table-layout="auto"
        @row-contextmenu="handleRowContextMenu"
      >
        <template #status="{ row }">
          <div v-if="row.status === 0">通知</div>
          <div v-if="row.status === 1">委外中</div>
          <div v-if="row.status === 2">关闭</div>
        </template>
      </CustomTable>
    </div>
    <!-- 自定义右键菜单 -->
    <div
      v-show="contextMenuVisible"
      class="context-menu"
      :style="contextMenuStyle"
    >
      <div class="context-menu-item" @click.stop="handleRevoke(contextMenuRow)">
        撤销委外通知
      </div>
    </div>
    <!-- 进度条组件 -->
    <progress-bar ref="progressBar" @complete="onProgressComplete" />
  </div>
</template>

<script setup>
import { ref } from "vue";
import CustomTable from "/src/views/taskExecution/reportingWorkInspection/CustomTable.vue";
import ProgressBar from "@/components/ProgressBar/index.vue";
import {
  getList,
  cancelOut,
} from "/src/api/productionplan/outsorceNotificationCheck.js";

// 新增：右键菜单状态
const contextMenuVisible = ref(false);
const contextMenuRow = ref(null);
const contextMenuStyle = ref({
  left: "0px",
  top: "0px",
});

// 进度条组件
const progressBar = ref(null);
// 表格组件
const dataListRef = ref(null);
// 表格数据源
const dataList = ref([]);
// 搜索框绑定的数据
const searchValue = ref(null);
// 表格列信息
const tableColumns = ref([
  {
    label: "清单号",
    prop: "billNumber",
    width: 160,
    fixed: "left",
  },
  {
    label: "令号",
    prop: "orderNumber",
    width: 150,
    fixed: "left",
  },
  {
    label: "件号",
    prop: "partNumber",
    width: 100,
    fixed: "left",
  },
  {
    label: "件描述",
    prop: "partDesc",
    fixed: "left",
    width: 150,
  },
  {
    label: "路线",
    prop: "route",
    width: 120,
  },
  {
    label: "流转内容",
    prop: "allProcAbbrev",
    width: 150,
  },
  {
    label: "前工序IID",
    prop: "fontProcIid",
    visible: false,
  },
  {
    label: "前工序简称",
    prop: "fontProcAbbrev",
    width: 160,
  },
  {
    label: "后工序IId",
    prop: "afterProcIid",
    visible: false,
  },
  {
    label: "后工序简称",
    prop: "afterProcAbbrev",
    width: 190,
  },
  {
    label: "后工序描述",
    prop: "afterProcDesc",
    width: 250,
  },
  {
    label: "接头描述",
    prop: "weldDesc",
    width: 180,
  },
  {
    label: "委外通知人",
    prop: "outNoticeP",
    width: 130,
  },
  {
    label: "委外通知时间",
    prop: "outNoticeTime",
    width: 150,
  },
  {
    label: "状态",
    prop: "status",
    slot: "status",
    width: 100,
  },
  {
    label: "主键ID",
    prop: "id",
    visible: false,
  },
  {
    label: "委外通知IID",
    prop: "nocticeIid",
    visible: false,
  },
  {
    label: "部件名称",
    prop: "componentName",
    visible: false,
  },
  {
    label: "件IID",
    prop: "partIid",
    visible: false,
  },
  {
    label: "委外首工序IID",
    prop: "outFirstProcIid",
    visible: false,
  },
  {
    label: "委外首工序描述",
    prop: "outFirstProcDesc",
    visible: false,
  },
  {
    label: "委外末工序IID",
    prop: "outEndProcIid",
    visible: false,
  },
  {
    label: "委外末工序简称",
    prop: "outEndProcAbbrev",
    visible: false,
  },
  {
    label: "委外末工序描述",
    prop: "outEndProcDesc",
    visible: false,
  },
  {
    label: "所有委外工序 IID",
    prop: "allProcIid",
    visible: false,
  },
  {
    label: "委外车间",
    prop: "outWs",
    visible: false,
  },
  {
    label: "通知关闭时间",
    prop: "closeTime",
    visible: false,
  },
  {
    label: "强制关闭原因",
    prop: "closeReason",
    visible: false,
  },
]);

// 在组件挂载后执行
onMounted(() => {
  getOutList();

  window.addEventListener("click", () => {
    contextMenuVisible.value = false;
  });
});

// 进度条完成回调
const onProgressComplete = () => {
  console.log("进度条加载完成");
};

// 获取委外通知列表
const getOutList = async () => {
  try {
    progressBar.value?.start();
    const params = {
      searchValue: searchValue.value,
    };
    const res = await getList(params);
    if (res.code === 200) {
      dataList.value = res.rows;
      // 第一行设置为焦点行
      if (dataList.value.length > 0) {
        dataListRef.value.setCurrentRow(dataList.value[0]);
      }
    }
  } catch (error) {
    console.error("获取委外通知列表失败!", error);
  } finally {
    progressBar.value?.complete();
  }
};

// 点击刷新按钮响应的事件
const handleRefresh = () => {
  getOutList();
};

// 点击搜索按钮响应的事件
const handleSearch = () => {
  getOutList();
};

// 右键菜单
const handleRowContextMenu = (row, column, event) => {
  event.preventDefault(); // 阻止默认右键行为
  contextMenuRow.value = row;
  dataListRef.value.setCurrentRow(row);

  // 设置菜单位置
  contextMenuStyle.value = {
    left: `${event.clientX}px`,
    top: `${event.clientY}px`,
  };
  console.log("位置", contextMenuStyle.value);
  contextMenuVisible.value = true;
};

// 撤销委外报工的处理
const handleRevoke = async (row) => {
  try {
    progressBar.value?.start();
    const res = await cancelOut(row);
  } catch (error) {
    console.error("撤销委外报工失败!+错误原因" + error);
  } finally {
    progressBar.value?.complete();
  }
};
</script>

<style lang="scss" scoped>
.dict-container {
  padding: 10px;
  background-color: #272f38;
  border-radius: 8px;
  height: calc(100vh - 123px); /* 调整为视口高度减去外部padding */
  box-sizing: border-box;
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin: 0;

  /* 页眉容器，用于放置PageHeader和栅栏图标 */
  .header-container {
    position: relative;
    display: flex;
    align-items: center;
    width: 100%;
    flex-shrink: 0; /* 防止头部被压缩 */

    .page-header {
      display: flex;
      align-items: center;
      padding: 8px;
      width: 100%;
      background-color: #3f444d;
      border-radius: 8px;
      box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
        4px 4px 18px 0px rgba(0, 0, 0, 0.75);
      margin-bottom: 6px;
      gap: 16px;

      /**深度穿透控制*/
      :deep(.el-select),
      :deep(.el-input) {
        height: 32px !important;
      }

      :deep(.el-select) {
        width: 200px !important;
        flex-shrink: 0;

        /* 标签样式 */
        .el-tag {
          background-color: #f0f2f5 !important;
          border-color: #dcdfe6 !important;
          color: #606266 !important;
          font-size: 12px !important;

          .el-tag__close {
            color: #909399 !important;
            &:hover {
              background-color: #e4e7ed !important;
              color: #606266 !important;
            }
          }
        }
      }

      :deep(.el-input) {
        width: 200px !important;
        height: 32px !important;
        flex-shrink: 0;

        .el-input__wrapper {
          height: 32px;
          padding: 0 10px;
          border-radius: 8px;
          background-color: #fcfefd !important;
          box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
            -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
            2px 2px 4px 0px rgba(0, 0, 0, 0.75);
          border: none;

          &:hover {
            background-color: #fcfefd !important;
          }

          &.is-focus {
            background-color: #fcfefd !important;
            box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.15) inset,
              -1px -1px 4px 0px rgba(59, 68, 81, 0.5),
              1px 1px 2px 0px rgba(0, 0, 0, 0.5);
          }
        }

        .el-input__inner {
          color: #272f38;
          font-size: 14px;
          height: 100%;
          background-color: transparent !important; // 确保不覆盖wrapper的背景色
          &::placeholder {
            color: rgba(39, 47, 56, 0.6) !important; // 深色半透明 placeholder
          }
        }
      }

      .status-radio-group {
        display: flex;
        gap: 16px;
        margin-left: 16px; // 与左侧元素保持间距

        :deep(.el-radio) {
          margin: 0;
          color: #ffffff;

          // 单选框按钮样式
          .el-radio__input {
            .el-radio__inner {
              width: 16px;
              height: 16px;
              background-color: #3f444d;
              border-color: rgba(255, 255, 255, 0.3);
              box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
                -2px -2px 4px 0px rgba(59, 68, 81, 0.75),
                2px 2px 4px 0px rgba(0, 0, 0, 0.75);

              &::after {
                background-color: #febf3b;
                width: 8px;
                height: 8px;
              }
            }

            // 选中状态
            &.is-checked {
              .el-radio__inner {
                background-color: #3f444d;
                border-color: #febf3b;
              }
            }
          }

          // 文字样式
          .el-radio__label {
            color: #ffffff;
            font-size: 14px;
            padding-left: 6px;
          }

          // 选中状态文字
          &.is-checked .el-radio__label {
            color: #febf3b;
            font-weight: bold;
          }
        }
      }
    }
  }

  /**按钮样式 */
  .search-btn {
    background-color: #3f444d;
    border-color: transparent;
    color: #ffffff;
    border-radius: 8px;
    box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
      -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
      2px 2px 4px 0px rgba(0, 0, 0, 0.75);
    padding: 0 16px;
    height: 32px;
    font-size: 14px;

    &:hover {
      background-color: #4a4f58;
      border-color: transparent;
      color: #ffffff;
    }

    &:active {
      color: #febf3b;
      box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.15) inset,
        -1px -1px 4px 0px rgba(59, 68, 81, 0.5),
        1px 1px 2px 0px rgba(0, 0, 0, 0.5);
    }
  }

  .search-btn.active,
  .search-btn.active:hover {
    background-color: #febf3b !important;
    color: white !important;
    font-weight: bold;
    box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.15) inset,
      -1px -1px 4px 0px rgba(59, 68, 81, 0.5),
      1px 1px 2px 0px rgba(0, 0, 0, 0.5);
  }

  .table-container {
    height: calc(100vh - 200px);
    width: 100%;
    overflow: hidden !important; /* 隐藏容器滚动条 */
    position: relative; /* 为绝对定位的表格提供上下文 */

    // 确保容器内元素不溢出
    > * {
      height: 100%;
      width: 100%;
    }
  }
  /* 优化后的右键菜单样式 */
  .context-menu {
    position: fixed;
    z-index: 9999;
    background: white;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
    overflow: hidden;
    box-sizing: border-box;
    width: auto; /* 改为自适应宽度 */
    min-width: 150px; /* 设置最小宽度 */
    padding: 0; /* 移除内边距 */
  }

  .context-menu-item {
    display: flex;
    align-items: center;
    height: 48px; /* 减小高度 */
    line-height: 28px; /* 减小行高 */
    padding: 0 12px; /* 减小内边距 */
    cursor: pointer;
    color: #272f38;
    transition: background-color 0.2s;
    white-space: nowrap;
    font-size: 16px; /* 减小字体大小 */
  }

  .context-menu-item:hover {
    background-color: #f5f5f5;
    color: #febf3b;
  }
}
</style>
