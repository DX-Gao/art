<template>
  <div class="app-container">
    <div class="PLAN-container" style="height: calc(100vh - 127px)">
      <div class="page-header" ref="pageHeaderRef">
        <!--页面头部Toolbar-->
        <div class="select-container">
          <el-button
            type="primary"
            class="search-btn"
            style="margin-right: 10px"
            @click="handleRefresh"
            >刷新</el-button
          >

          <el-input
            placeholder="请输入搜索条件"
            class="search-input"
            clearable
            v-model="queryParams.searchValue"
          />

          <el-button
            type="primary"
            class="search-btn"
            style="margin-left: 10px"
            @click="handleSearch"
            >搜索</el-button
          >
          <el-button
            type="primary"
            class="search-btn"
            style="margin-left: 10px"
            @click=""
            >同步</el-button
          >
          <div style="display: flex; align-items: center">
            <el-radio-group
              @change="changeVideo"
              class="status-radio-group"
              v-model="queryParams.taskType"
            >
              <el-radio :label="0">全部任务</el-radio>
              <el-radio :label="1">未检任务</el-radio>
              <el-radio :label="2">已检任务</el-radio>
            </el-radio-group>
          </div>
        </div>
      </div>
      <!-- 使用栅栏布局组件 -->
      <div class="main-content">
        <GridLayout
          ref="gridLayoutRef"
          v-model:showRightPanel="showRightPanel"
          :showGridIcon="showGridIcon"
          :defaultRightPanelWidth="33"
          @panel-toggle="handlePanelToggle"
        >
          <!-- 左侧面板内容 -->
          <template #left-panel>
            <!-- 自定义表格 -->
            <div
              class="table-container"
              ref="tableContainerRef"
              @scroll="handleTableScroll"
            >
              <CustomTable
                ref="customTableRef"
                :data="PLANList"
                :columns="tableColumns"
                :loading="loading"
                :height="tableHeight"
                :showSelection="false"
                :showTotalCount="true"
                :contextMenuType="'operate'"
                :inputType="'number'"
                @column-change="handleColumnChange"
                @cell-update="handleCellUpdate"
                @sort-change="handleSortChange"
                @row-click="(row, event) => handlePlanRowClick(row, event)"
              >
                <!-- 自定义操作列 -->
                <!-- 自定义列 -->
                <template #projectPart="{ row }">
                  <div style="text-align: center; width: 100%">
                    {{ row.orderNumber }}{{ row.projectName }}<br />
                    {{ row.billNumber }}{{ row.componentName }}
                  </div>
                </template>
                <template #part="{ row }">
                  <div style="text-align: center; width: 100%">
                    {{ row.partNumber }},{{ row.drawingNumber }}<br />
                    {{ row.partName }}
                  </div>
                </template>
                <template #checkResult="{ row }">
                  <div style="text-align: center; width: 100%">
                    <el-button-group>
                      <el-button
                        :class="{ isGreen: row.checkResult == 'OK' }"
                        @click="toggleOk(row)"
                      >
                        OK
                      </el-button>
                      <el-button
                        :class="{ isRed: row.checkResult == 'NG' }"
                        @click="toggleNG(row)"
                      >
                        NG
                      </el-button>
                    </el-button-group>
                  </div>
                </template>
                <!-- 自定义操作列 -->
                <template #updateLog="{ row }">
                  <el-popover class="box-item" width="320">
                    <template #reference>
                      <el-icon><InfoFilled /></el-icon>
                    </template>
                    <template #default>
                      <!-- <span v-html="row.updateLog"></span> -->
                      <pre>{{ row.updateLog }}</pre>
                    </template>
                  </el-popover>
                </template>
              </CustomTable>
              <!-- 底部加载中状态 -->
              <div class="loading-more" v-show="isLoading">
                <span class="loading-icon"></span>
                <span>加载中...</span>
              </div>
            </div>
          </template>
        </GridLayout>
      </div>
      <!-- 进度条 -->
      <ProgressBar ref="progressBar" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import CustomTable from "/src/views/productionplan/teamhomeworkplan/CustomTableN.vue";
import ProgressBar from "@/components/ProgressBar/index.vue";
import GridLayout from "@/components/GridLayout/index.vue";
import { updateNote, updateSortOrder } from "@/api/workshop/PLAN";
import { getLists, report } from "@/api/quality/lossless.js";
import { ElMessage } from "element-plus";
import { useRouter } from "vue-router";
import { ElMessageBox } from "element-plus";

// 路由
const router = useRouter();
const { proxy } = getCurrentInstance();

// 表格高度，动态计算
const tableHeight = computed(() => {
  return window.innerHeight - 300 + "px";
});

// 组件引用
const pageHeaderRef = ref(null);
const progressBar = ref(null);
const customTableRef = ref(null);
const gridLayoutRef = ref(null);

// 数据状态
const PLANList = ref([]);
const loading = ref(false);
const isAddMode = ref(false);
const showRightPanel = ref(false);
const showGridIcon = ref(false);
const PLANDetail = ref(null);
const currentPLANId = ref(null);
const currentRowIndex = ref(-1);
const isLoading = ref(false);
const hasMoreData = ref(true);
const checkRow = ref({});

// 表格列配置
const tableColumns = ref([
  {
    prop: "index",
    label: "序",
    width: "60",
    formatter: (row, column, cellValue, rowwIndex) => rowwIndex + 1,
  },
  {
    slot: "projectPart",
    label: "部件",
    width: "300",
  },
  {
    slot: "part",
    label: "零组件名称",
    width: "300",
  },
  {
    prop: "taskName",
    label: "任务描述",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "weldNumber",
    label: "接头",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "checkItem",
    label: "检测项",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "qualityCheckBy",
    label: "无损检测员",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "checkResult",
    label: "检验结果",
    slot: "checkResult",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "ngRemark",
    label: "NG备注",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "checkTime",
    label: "检测时间",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "updateLog",
    label: "日志",
    sortable: true,
    filterable: true,
    slot: "updateLog",
    width: "150",
  },
  {
    prop: "teamTaskNumber",
    label: "班组任务编号",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "syncRemark",
    label: "同步备注",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "status",
    label: "检验状态",
    sortable: true,
    filterable: true,
    width: "150",
  },
]);

// 查询参数
const queryParams = ref({
  pageNum: 1,
  pageSize: 2000,
  searchValue: "",
  taskType: 1,
});

const changeVideo = () => {
  getList();
};

// 生命周期钩子
onMounted(() => {
  getList();
});

// 获取列表
const getList = async () => {
  try {
    PLANList.value = [];
    progressBar.value?.start();

    const res = await getLists(queryParams.value);

    if (res.code === 200) {
      PLANList.value = res.data;
      // originalTableData.value = res.rows;
      // pagination.value.total = res.total;
      setTimeout(() => {
        // 初始化时加载第一条数据作为默认详情数据
        firstRowHighLight();
      }, 200);
    }
  } catch (error) {
    console.error("获取列表失败:", error);
  } finally {
    progressBar.value?.complete();
  }
};

const toggleOk = (item) => {
  if (item.checkResult == "OK") {
    item.checkResult = "";
  } else {
    item.checkResult = "OK";
  }
  changeStatus(item);
};

// 点击NG按钮
const toggleNG = (item) => {
  if (item.checkResult == "NG") {
    item.checkResult = "";
  } else {
    item.checkResult = "NG";
    ElMessageBox.prompt("请输入NG原因：", "提示", {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
    })
    .then(async ({ value }) => {
      item.ngRemark = value;
      changeStatus(item);
    })
    .catch(() => {
      item.ngRemark = "";
      item.checkResult = "OK";
    });
  }
};

const changeStatus = async (item) => {
  const data = {
    teamTaskIid: item.teamTaskIid,
    rxNdtIid: item.rxNdtIid,
    checkResult: item.checkResult,
    ngRemark: item.ngRemark,
  };
  const res = await report(data);
  if (res.code == 200) {
    ElMessage({
      type: "success",
      message: "无损判定记录完成！",
    });
  } else {
    ElMessage({
      type: "error",
      message: res.message,
    });
  }
  getList();
};

// 处理搜索
const handleSearch = () => {
  getList();
};

// 刷新
const handleRefresh = () => {
  getList();
};

// 处理面板切换事件
const handlePanelToggle = (isOpen) => {
  showRightPanel.value = isOpen;

  if (!isOpen) {
    isAddMode.value = false;
  }

  if (isOpen && !isAddMode.value) {
    if (currentPLANId.value) {
      if (PLANDetail.value) {
        editForm.value = {
          ...JSON.parse(JSON.stringify(PLANDetail.value)),
        };
      }
    } else if (PLANList.value.length > 0) {
      const firstRow = PLANList.value[0];
      if (firstRow && firstRow.billNumber) {
        currentRowIndex.value = 0;
        currentPLANId.value = firstRow.billNumber;
        PLANDetail.value = JSON.parse(JSON.stringify(firstRow));
        editForm.value = {
          ...JSON.parse(JSON.stringify(firstRow)),
        };
      }
    }
  }
};

// 处理表格列顺序变化
const handleColumnChange = (newColumns) => {
  tableColumns.value = newColumns;
};

// 处理排序变化
const originalTableData = ref();
const handleSortChange = (sortInfo) => {
  const { prop, order } = sortInfo;
  if (!originalTableData.value.length) {
    return;
  }

  if (!prop || !order) {
    // 如果没有排序列或排序方向，恢复原始数据顺序
    PLANList.value = [...originalTableData.value];
    return;
  }

  // 创建数据副本进行排序
  const sortedData = [...originalTableData.value];

  // 根据属性和顺序排序数据
  sortedData.sort((a, b) => {
    let valueA = a[prop];
    let valueB = b[prop];

    // 处理可能的空值
    valueA = valueA === null || valueA === undefined ? "" : valueA;
    valueB = valueB === null || valueB === undefined ? "" : valueB;

    // 字符串类型的比较
    if (typeof valueA === "string" && typeof valueB === "string") {
      if (order === "ascending") {
        return valueA.localeCompare(valueB);
      }
      return valueB.localeCompare(valueA);
    }
    // 数字类型的比较
    else if (typeof valueA === "number" && typeof valueB === "number") {
      if (order === "ascending") {
        return valueA - valueB;
      }
      return valueB - valueA;
    }
    // 日期类型的比较
    else if (prop.includes("Time") || prop.includes("Date")) {
      const dateA = valueA ? new Date(valueA).getTime() : 0;
      const dateB = valueB ? new Date(valueB).getTime() : 0;

      if (order === "ascending") {
        return dateA - dateB;
      }
      return dateB - dateA;
    }
    // 默认比较
    else {
      if (order === "ascending") {
        return valueA > valueB ? 1 : -1;
      }
      return valueA < valueB ? 1 : -1;
    }
  });

  // 更新排序后的数据
  console.log("排序后的数据", sortedData);
  PLANList.value = sortedData;
};

// 处理表格滚动
const handleTableScroll = (event) => {
  const { scrollTop, scrollHeight, clientHeight } = event.target;

  if (scrollTop + clientHeight >= scrollHeight - 30) {
    if (hasMoreData.value && !isLoading.value) {
      console.log("加载更多数据...");
    }
  }
};

// 处理行点击
const handlePlanRowClick = (row) => {
  // 选中当前点击行
  checkRow.value = row;
};

// 处理单元格编辑更新
const handleCellUpdate = async (updateData) => {
  const { row, prop, newValue } = updateData;
  row[prop] = newValue;
  closeRow.value = row;
  try {
    progressBar.value?.start();

    const updateData = {
      planId: row.planId,
      [prop]: newValue,
    };

    const res =
      prop == "planNotes"
        ? await updateNote(updateData)
        : await updateSortOrder(updateData);

    if (res.code === 200) {
      ElMessage.success("更新成功");

      if (currentPLANId.value === row.planId) {
        editForm.value[prop] = newValue;
      }

      if (showRightPanel.value && gridLayoutRef.value) {
        gridLayoutRef.value.toggleRightPanel();
      }
      getList();
    }
  } catch (error) {
    console.error("表格编辑更新失败:", error);
    ElMessage.error("更新失败，请重试");
  } finally {
    progressBar.value?.complete();
  }
};

// 第一行高亮
const firstRowHighLight = () => {
  if (customTableRef.value && PLANList.value.length > 0) {
    if (checkRow.value?.teamTaskIid) {
      const check = PLANList.value.findIndex(
        (ele) => ele.teamTaskIid == checkRow.value.teamTaskIid
      );
      if (check != -1) {
        checkRow.value = PLANList.value[check];
        customTableRef.value.setCurrentRow(PLANList.value[check]);
      } else {
        checkRow.value = PLANList.value[0];
        customTableRef.value.setCurrentRow(PLANList.value[0]);
      }
    } else {
      checkRow.value = PLANList.value[0];
      customTableRef.value.setCurrentRow(PLANList.value[0]);
    }
  }
};
</script>

<style lang="scss" scoped>
// @import "@/styles/panel-form.scss";

.app-container {
  margin: 0px 10px 10px 10px;
  padding: 10px;
  border-radius: 8px;
  background-color: #272f38;
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.custom-header {
  flex: 1;

  :deep(.right-icons) {
    display: none !important;
  }
}
.PLAN-container {
  position: relative;
}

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

  .more-dropdown {
    margin-left: 6px;
  }

  .select-container {
    display: flex;
    align-items: center;
    gap: 6px;
    .search-btn {
      background-color: #3f444d;
      border-color: transparent;
      color: #ffffff;
      //   margin-right: 8px;
      border-radius: 8px;
      box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
        -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
        2px 2px 4px 0px rgba(0, 0, 0, 0.75);
      padding: 9px 20px;
      height: 36px;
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

    // 新增：选中状态样式
    .search-btn.active,
    .search-btn.active:hover {
      background-color: #febf3b !important;
      color: white !important;
      font-weight: bold;
      box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.15) inset,
        -1px -1px 4px 0px rgba(59, 68, 81, 0.5),
        1px 1px 2px 0px rgba(0, 0, 0, 0.5);
    }

    /**深度穿透控制*/
    :deep(.el-select),
    :deep(.el-input) {
      height: 32px !important;
    }

    :deep(.el-select) {
      width: 120px !important;
      flex-shrink: 0;
    }

    :deep(.el-input) {
      width: 120px !important;
      flex-shrink: 0;
    }

    :deep(.search-input) {
      width: 200px !important;
      flex-shrink: 0;
    }

    .item-Icon {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 32px;
      height: 32px;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.3s ease;
      color: #ffffff;

      .el-icon {
        font-size: 18px;
        svg {
          stroke-width: 2.5px !important;
        }
      }

      &:hover {
        background-color: rgba(255, 255, 255, 0.1);
      }

      &.active {
        background-color: rgba(248, 182, 45, 0.2);
        box-shadow: -1px -1px 4px 0px rgba(225, 246, 255, 0.3) inset,
          1px 1px 4px 0px rgba(0, 18, 45, 0.8) inset;
      }

      &.active .el-icon {
        color: #febf3b;
      }

      &.disabled {
        opacity: 0.5;
        cursor: not-allowed;

        &:hover {
          background-color: transparent;
        }
      }
    }

    .check-item {
      display: inline-flex;
      align-items: center;
      color: #ffffff;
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
            border-color: #febf3b !important;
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

:deep(.el-form-item .el-form-item__label) {
  line-height: 32px !important;
}

.hide-scrollbar {
  overflow: auto;
  scrollbar-width: none; /* Firefox */
}

.hide-scrollbar::-webkit-scrollbar {
  display: none !important;
  width: 0 !important;
  height: 0 !important;
}

.overflow-hidden {
  height: 100%;
  &::-webkit-scrollbar {
    display: none !important;
  }
  :deep(.el-scrollbar__wrap) {
    padding: 10px;
    box-sizing: border-box; /* 确保内边距不影响高度计算 */
    &::-webkit-scrollbar {
      display: none !important;
    }
  }
}
.main-content {
  display: flex;
  height: calc(100% - 50px);
  width: 100%;
  max-width: 100%;
  gap: 10px; /* 可选：区域间距 */
  padding: 0; /* 可选：内边距 */
}
:deep(.el-input__inner) {
  //   text-align: center;
  color: #000; // 确保文字颜色可见
}

:deep(.el-input__wrapper) {
  background-color: #fff !important;
}
:deep(.el-date-editor .el-range-input) {
  color: #000;
}

:deep(.el-button-group .el-button) {
  background-color: #fff;
  color: #333;
  border: 1px solid #f3f3f3;
}
.isGreen {
  background-color: #67c23a !important;
}
.isRed {
  background-color: #f56c6c !important;
}
</style>
