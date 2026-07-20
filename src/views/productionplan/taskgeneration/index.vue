<template>
  <div class="app-container">
    <div class="PLAN-container" style="height: calc(100vh - 127px)">
      <!-- 使用栅栏布局组件 -->
      <GridLayout
        ref="gridLayoutRef"
        v-model:showRightPanel="showRightPanel"
        :showGridIcon="showGridIcon"
        :defaultRightPanelWidth="33"
        @panel-toggle="handlePanelToggle"
      >
        <!-- 左侧面板内容 -->
        <template #left-panel>
          <!-- 页面头部 -->
          <div class="header-container">
            <PageHeader
              ref="pageHeaderRef"
              :searchPlaceholder="`请输入搜索内容`"
              :showSearchBox="true"
              :showAddIcon="false"
              :showDeleteIcon="false"
              :showFileIcon="false"
              :showSearchIcon="false"
              :showRefreshIcon="true"
              :showImport="false"
              :showExport="false"
              :showPrint="false"
              :defaultActiveIcon="'add'"
              @search="handleSearch"
              @icon-click="handleIconClick"
              @clear="handleClear"
              class="custom-header"
            >
              <template #after-search-button>
                <div
                  style="display: flex; align-items: center; margin-left: 8px"
                >
                  <el-button
                    type="primary"
                    class="preset-shift-btn"
                    @click="exportFile"
                    >导出</el-button
                  >
                  <el-select
                    v-model="selectValue"
                    placeholder="请选择"
                    multiple
                    style="margin-left: 10px"
                  >
                    <el-option
                      v-for="item in dropdownData"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    >
                    </el-option>
                  </el-select>
                </div>
              </template>
            </PageHeader>
          </div>

          <!--tab切换-->
          <div style="display: flex; align-items: center; margin-bottom: 5px">
            <div
              v-for="item in tabList"
              :key="item.value"
              class="tab-item"
              :class="{ active: activeTab === item.value }"
              @click="changeActiveTab(item.value)"
            >
              {{ item.name }}
            </div>
          </div>

          <!-- 自定义表格 -->
          <div class="table-container" ref="tableContainerRef">
            <el-table
              v-if="activeTab === '0'"
              ref="tableRef"
              :data="tableData"
              style="width: 100%"
              row-key="planId"
              :row-style="{ height: '54px', borderBottom: '3px solid' }"
              :header-row-style="{ height: '50px' }"
              :header-cell-style="{ textAlign: 'center' }"
              :key="tableKey"
              @cell-dblclick="handleCellDblclick"
              @row-click="handleRowClick"
              resizable
              border
              lazy
              :cell-style="{
                borderColor: 'transparent',
                borderRight: 'none',
                borderBottom: '2px solid #333',
                textAlign: 'left',
              }"
              height="100%"
              highlight-current-row
              :current-row-key="currentRowId"
              table-layout="auto"
              class="main-table auto-width-table"
            >
              <!--序号列-->
              <el-table-column
                type="index"
                :index="indexMethod"
                label="序"
                width="60"
              >
                <template #header="scope">
                  <div
                    class="header-with-hint"
                    style="cursor: move; text-align: center"
                  >
                    {{ scope.column.label }}
                  </div>
                  <div class="drag-hint-icon"></div>
                </template>
              </el-table-column>
              <!--动态列渲染-->
              <el-table-column
                v-for="column in tableColumns"
                :key="column.index"
                :prop="column.prop"
                :label="column.label"
                :class="{ 'auto-width-column': column.autoWidth }"
                :width="column.autoWidth ? undefined : column.width"
                :min-width="column.minWidth"
                resizable
              >
                <!--表头模板-->
                <template #header="scope">
                  <div class="header-with-hint" style="cursor: move">
                    {{ scope.column.label }}
                  </div>
                  <div class="drag-hint-icon"></div>
                </template>
                <!--单元个内容-->
                <template #default="scope">
                  <!--如果是核心组件进度列-->
                  <div v-if="column.prop === 'planStatus'" class="progress">
                    <div
                      v-for="(item, indexs) in scope.row.coreProgresss"
                      :key="indexs"
                      class="progress-list"
                    >
                      <div
                        class="progress-list-item"
                        :style="{ width: item.width ? item.width : 'auto' }"
                      >
                        <div
                          class="progress-bar"
                          :style="{
                            width:
                              item.partProgressValue * 100
                                ? item.partProgressValue * 100 + '%'
                                : 0,
                            background: colorList[indexs],
                            opacity: 0.5,
                          }"
                        ></div>
                        <div class="progress-text">{{ item.partDesc }}</div>
                      </div>
                      <div class="progress-desc">
                        {{ item.completedProcesses }}/{{ item.totalProcesses }}
                        <!-- {{ item.partProgressValue * 100 }} % -->
                      </div>
                    </div>
                  </div>
                  <div v-else-if="column.prop === 'partName'" class="part-name">
                    <span>查看</span>
                  </div>
                  <div
                    class="progress-cell"
                    :style="{
                      '--progress': scope.row.partProgressValue
                        ? scope.row.partProgressValue + '%'
                        : '0%',
                    }"
                    v-else-if="column.prop === 'billNumber'"
                  >
                    {{ scope.row.orderNumber }} <br />{{ scope.row.billNumber
                    }}<br />{{ scope.row.projectName }}
                  </div>
                </template>
              </el-table-column>
            </el-table>
            <Single
              :singleRow="singleRow"
              :drawerWidth="drawerWidth"
              :selectValues="selectValue"
              :progress-bar-ref="progressBar"
              ref="singleRef"
              @unfold-drawer="unfoldDrawer"
              v-else
            ></Single>
            <!-- 底部加载中状态 -->
            <div class="loading-more" v-show="isLoading">
              <span class="loading-icon"></span>
              <span>加载中...</span>
            </div>
          </div>
        </template>
        <template #right-panel>工序详情 </template>
      </GridLayout>
      <!-- 进度条 -->
      <ProgressBar ref="progressBar" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import PageHeader from "@/components/PageHeader/index.vue";
import ProgressBar from "@/components/ProgressBar/index.vue";
import GridLayout from "@/components/GridLayout/index.vue";
import Single from "./single.vue";
import { ElMessage } from "element-plus";
import { useRouter } from "vue-router";
import Sortable from "sortablejs";
import { getPartList } from "@/api/productionplan/taskGeneration";
const { proxy } = getCurrentInstance();

// 路由
const router = useRouter();

// 组件引用
const pageHeaderRef = ref(null);
const progressBar = ref(null);
const customTableRef = ref(null);
const gridLayoutRef = ref(null);
const singleRef = ref(null);

// 数据状态
const PLANList = ref([]);
const isAddMode = ref(false);
const showRightPanel = ref(false);
const showGridIcon = ref(true);
const PLANDetail = ref(null);
const currentPLANId = ref(null);
const selectedRows = ref([]);
const currentRowIndex = ref(-1);
const isLoading = ref(false);
const hasMoreData = ref(true);
const tableRef = ref(null);
const tableKey = ref(0);
const drawerWidth = ref("100%");
const indexMethod = ref((index) => index + 1);
const currentRowId = ref(null);
const scrollContainer = ref(null); // 滚动容器引用
// 添加监听器引用
const scrollListenerRef = ref(null);
// 用于储存选中的行
const selectRow = ref(null);

const colorList = [
  "#A41ACA",
  "#A1D1FF",
  "#FF5B5B",
  "#1AD0CA",
  "#1bb64e",
  "#0e86d1",
  "#7ccfff",
  "#A41ACA",
  "#A1D1FF",
  "#FF5B5B",
  "#1AD0CA",
  "#1bb64e",
  "#0e86d1",
  "#7ccfff",
];

const tableData = ref([]);

// 表格列配置
const tableColumns = ref([
  { prop: "priority", label: "优先级", width: 80, fixed: "left" },
  {
    prop: "billNumber",
    label: "项目信息",
    width: 300,
    minWidth: 300,
    fixed: "left",
  },
  {
    prop: "planStatus",
    label: "核心组件进度",
    autoWidth: true,
    minWidth: 350,
    className: "core-component-column",
  },
  { prop: "componentName", label: "部件名称", width: 200 },
  { prop: "tonnage", label: "吨位", width: 150 },
  { prop: "deliveryDate", label: "SAP交期", width: 150 },
  { prop: "mplanDue", label: "主计划交期", width: 150 },
  { prop: "prodRemarks", label: "备注", width: 200 },
]);

// 分页参数
const pagination = ref({
  pageNum: 1,
  pageSize: 50,
  total: 0,
});

const activeTab = ref("0");
// 查询参数
const queryParams = ref({
  searchValue: null,
  pageNum: 1,
  pageSize: 50,
});

// 当前搜索文本
const currentSearchText = ref("");

const tabList = ref([
  {
    name: "计划总览",
    value: "0",
  },
  {
    name: "部件作业进度",
    value: "1",
  },
]);

// 零组件数据
const singleRow = ref([]);

// 下拉数据
// const dropdownData = ref([
//   { label: "P件可见", value: "0" },
//   { label: "X件可见", value: "1" },
//   { label: "进度显示", value: "2" },
//   { label: "状态显示", value: "3" },
//   { label: "无工序件可见", value: "4" },
// ]);

const dropdownData = ref([
  { label: "采购件可见", value: "0" },
  { label: "协作件可见", value: "1" },
  { label: "进度显示", value: "2" },
  { label: "状态显示", value: "3" },
  { label: "无工序件可见", value: "4" },
]);

const selectValue = ref(['2', '3', '1']);
const changeActiveTab = (tab) => {
  activeTab.value = tab;
  queryParams.value.groupTag = tab;
  // getList()
};

// 绑定滚动事件的方法
const bindScrollEvent = () => {
  // 确保当前是表格标签页
  if (tableRef.value && activeTab.value === "0") {
    // 获取新的滚动容器
    scrollContainer.value = tableRef.value.$el.querySelector(
      ".el-scrollbar__wrap"
    );

    if (scrollContainer.value) {
      // 移除旧监听器（如果存在）
      if (scrollListenerRef.value) {
        scrollContainer.value.removeEventListener(
          "scroll",
          scrollListenerRef.value
        );
      }

      // 创建新监听器
      scrollListenerRef.value = (event) => handleScroll(event);
      scrollContainer.value.addEventListener(
        "scroll",
        scrollListenerRef.value,
        {
          passive: true,
        }
      );
    }
  }
};

// 解绑滚动事件
const unbindScrollEvent = () => {
  if (scrollContainer.value && scrollListenerRef.value) {
    scrollContainer.value.removeEventListener(
      "scroll",
      scrollListenerRef.value
    );
    scrollListenerRef.value = null;
  }
};

// 监听标签页变化
watch(activeTab, (newVal, oldVal) => {
  // 切换到其他标签页时解绑
  if (oldVal === "0") {
    unbindScrollEvent();
  }

  // 切换到表格标签页时绑定
  if (newVal === "0") {
    nextTick(() => {
      bindScrollEvent();

      // 设置表格选中行并滚动到位置
      scrollToSelectedRow(singleRow.value[0]);
    });
  }
});

// 滚动到选中行的方法（优化版）
const scrollToSelectedRow = (row) => {
  if (!tableRef.value) return;

  const rowIndex = tableData.value.findIndex(
    (item) => item.planId === row.planId
  );

  if (rowIndex === -1) {
    console.warn("未找到行索引", row.planId);
    return;
  }

  // 设置当前行
  tableRef.value.setCurrentRow(row);

  // 使用双重 nextTick 确保表格渲染完成
  nextTick(() => {
    nextTick(() => {
      // 获取表格体容器
      const tableBody = tableRef.value.$el.querySelector(
        ".el-table__body-wrapper"
      );
      if (!tableBody) return;

      // 获取滚动容器
      const container = tableBody.querySelector(".el-scrollbar__wrap");
      if (!container) return;

      // 获取所有行元素
      const rows = tableBody.querySelectorAll(".el-table__row");

      // 确保行元素存在
      if (!rows.length) {
        console.warn("未找到任何行元素");
        return;
      }

      // 获取目标行元素
      const rowEl = rows[rowIndex];
      if (!rowEl) {
        console.warn(`未找到第 ${rowIndex} 行元素`);
        return;
      }

      // 计算精确滚动位置
      const rowTop = rowEl.offsetTop;
      const headerHeight =
        tableRef.value.$el.querySelector(".el-table__header-wrapper")
          ?.offsetHeight || 0;
      const containerTop = container.offsetTop;

      // 计算需要的滚动位置
      let scrollTop = rowTop - headerHeight - containerTop;

      // 确保滚动位置在合理范围内
      const maxScroll = container.scrollHeight - container.clientHeight;
      scrollTop = Math.max(0, Math.min(scrollTop, maxScroll)) - 200;

      console.log("滚动计算:", {
        rowTop,
        headerHeight,
        containerTop,
        calculatedScroll: scrollTop,
        maxScroll,
      });

      // 添加平滑滚动效果
      container.style.scrollBehavior = "smooth";
      container.scrollTop = scrollTop;

      // 恢复默认滚动行为
      setTimeout(() => {
        container.style.scrollBehavior = "auto";
      }, 500);
    });
  });
};

const handleScroll = (event) => {
  const target = event.target;
  // 计算滚动位置，判断是否到达底部
  const isBottom =
    target.scrollHeight - target.scrollTop - target.clientHeight <= 10;

  if (isBottom && !isLoading.value && hasMoreData.value) {
    console.log("已滚动到底部，加载更多数据");
    loadMoreData();
  }
};

const loadMoreData = async () => {
  if (isLoading.value || !hasMoreData.value) return;

  isLoading.value = true;
  try {
    progressBar.value?.start();
    queryParams.value.pageNum++;
    pagination.value.pageNum = queryParams.value.pageNum;

    const res = await getPartList(queryParams.value);
    if (res.code === 200) {
      // 合并新数据到表格
      tableData.value = [...tableData.value, ...res.rows];
      // 更新总数据量
      pagination.value.total = res.total;
      // 判断是否还有更多数据
      hasMoreData.value = tableData.value.length < res.total;
    }
  } catch (error) {
    console.error(error);
    ElMessage.error("加载更多数据失败");
  } finally {
    isLoading.value = false;
    progressBar.value?.complete();
  }
};

// 生命周期钩子
onMounted(async () => {
  initSortable();
  await getList();
  nextTick(() => {
    singleRow.value = [tableData.value[0]];
    bindScrollEvent();
  });
});

// 组件卸载时移除监听器
onUnmounted(() => {
  unbindScrollEvent();
});

// 初始化拖拽
const initSortable = () => {
  const el = tableRef.value?.$el.querySelectorAll(
    ".el-table__body-header tr"
  )[0];
  if (!el) return;
  Sortable.create(el, {
    animation: 150, // 动画时长
    ghostClass: "sortable-ghost", // 拖拽时的样式
    onEnd: ({ oldIndex, newIndex }) => {
      // 列顺序发生变化时的处理
      // const currentRow = tableColumns.value[oldIndex]
      // tableColumns.value.splice(oldIndex, 1)
      // tableColumns.value.splice(newIndex, 0, currentRow)
      const adjOldIndex = oldIndex > 0 ? oldIndex - 1 : oldIndex;
      const adjNewIndex = newIndex > 0 ? newIndex - 1 : newIndex;
      const currentRow = tableColumns.value[adjOldIndex];
      tableColumns.value.splice(adjOldIndex, 1);
      tableColumns.value.splice(adjNewIndex, 0, currentRow);
    },
  });
};

// 双击单元格事件
const handleCellDblclick = (row, column, cell) => {
  console.log("双击行", [row]);
  if (column.property === "billNumber") {
    console.log("当前行ID", row.id);

    // 根据清单号令号加载
    activeTab.value = "1";
    singleRow.value = [row];
    currentRowId.value = row.id;
    return;
  }
};

// 表格行选中事件
const handleRowClick = (row) => {
  singleRow.value = [row];
};

// 获取计划总览列表
const getList = async (resetPage = false) => {
  if (resetPage) {
    // 重置页码为1
    queryParams.value.pageNum = 1;
    pagination.value.pageNum = 1;
  }
  try {
    progressBar.value?.start();
    const res = await getPartList(queryParams.value);

    if (res.code === 200) {
      // 重置表格数据
      tableData.value = res.rows;
      // 更新分页信息
      pagination.value.total = res.total;
      // 判断是否还有更多数据
      hasMoreData.value = tableData.value.length < res.total;
      // 判断一下是否有选中行
      if (
        selectRow.value &&
        tableData.value.findIndex(
          (item) => item.planId === selectRow.value.planId
        ) > -1
      ) {
        tableRef.value.setCurrentRow(selectRow.value);
        scrollToSelectedRow(selectRow.value);
      } else {
        if (tableData.value.length > 0) {
          tableRef.value.setCurrentRow(tableData.value[0]);
        } else {
          singleRow.value = [];
        }
      }
    }
  } catch (error) {
    console.error("获取列表失败:", error);
  } finally {
    progressBar.value?.complete();
  }
};

// 处理搜索
const handleSearch = (value) => {
  currentSearchText.value = value || "";
  activeTab.value = "0";
  queryParams.value.searchValue = currentSearchText.value;
  queryParams.value.pageNum = 1;
  hasMoreData.value = true;
  if (activeTab.value === '0') {
    // 搜索时重置页码
    getList(true);
  } else {
    singleRef.value.searchText = currentSearchText.value;
  }
};

// 处理清空
const handleClear = () => {
  currentSearchText.value = "";
  queryParams.value.searchValue = currentSearchText.value;
  //清空时重置页码
  getList(true);
};

// 导出接口
const exportFile = async () => {
  try {
    progressBar.value?.start();
    proxy.download(
      "/workshop/productPlan/export",
      {
        ...queryParams.value,
      },
      `${new Date().getTime()}.xlsx`
    );
  } catch (error) {
    console.error("导出接口:", error);
  } finally {
    progressBar.value?.complete();
  }
};

// 处理图标点击
const handleIconClick = (icon) => {
  if (icon === "refresh") {
    handleRefresh();
  }
};

// 刷新
const handleRefresh = async () => {
  hasMoreData.value = true;
  currentRowIndex.value = -1;
  currentPLANId.value = null;
  PLANDetail.value = null;
  if (activeTab.value === "0") {
    // 刷新时重置页码
    getList();
  } else {
    try {
      progressBar.value?.start();
      singleRef.value.searchText = currentSearchText.value;
      await singleRef.value.loadData();
    } catch (error) {
      console.error(error);
    } finally {
      progressBar.value?.complete();
    }
  }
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
  // 右侧抽屉打开后左侧的宽度
  nextTick(() => {
    const leftPanel = document.querySelector(".left-panel");
    drawerWidth.value = leftPanel.style.width;
  });
};

// 处理表格选择变化
const handleSelectionChange = (selection) => {
  selectedRows.value = selection;
};

// 处理表格列顺序变化
const handleColumnChange = (newColumns) => {
  tableColumns.value = newColumns;
};

// 处理排序变化
const handleSortChange = (sortInfo) => {
  const { prop, order } = sortInfo;

  if (!prop || !order) {
    return;
  }

  PLANList.value.sort((a, b) => {
    let valueA = a[prop];
    let valueB = b[prop];

    valueA = valueA === null || valueA === undefined ? "" : valueA;
    valueB = valueB === null || valueB === undefined ? "" : valueB;

    if (typeof valueA === "string" && typeof valueB === "string") {
      if (order === "ascending") {
        return valueA.localeCompare(valueB);
      }
      return valueB.localeCompare(valueA);
    } else if (typeof valueA === "number" && typeof valueB === "number") {
      if (order === "ascending") {
        return valueA - valueB;
      }
      return valueB - valueA;
    } else if (prop.includes("Time") || prop.includes("Date")) {
      const dateA = valueA ? new Date(valueA).getTime() : 0;
      const dateB = valueB ? new Date(valueB).getTime() : 0;

      if (order === "ascending") {
        return dateA - dateB;
      }
      return dateB - dateA;
    } else {
      if (order === "ascending") {
        return valueA > valueB ? 1 : -1;
      }
      return valueA < valueB ? 1 : -1;
    }
  });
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

const unfoldDrawer = () => {
  gridLayoutRef.value.toggleRightPanel();
};

</script>

<style lang="scss" scoped>
@import "@/styles/panel-form.scss";
.sortable-ghost {
  opacity: 0.6;
  background-color: #f0f0f0 !important;
}
:deep(.el-table thead tr th:not(:last-child)) {
  border-right: none !important;
}
// 表格样式
.el-table {
  :deep(.el-scrollbar__wrap) {
    border-radius: 12px !important;
  }
  :deep(.el-table__body-header) th {
    overflow: hidden;
    box-shadow: 1px 16px 9px -9px rgba(255, 255, 255, 0.25) inset,
      1px -6px 13px -7px rgba(0, 0, 0, 0.25) inset,
      -4px 8px 10px 0px rgba(59, 68, 81, 0.5);
    // 6px 6px 10px 0px rgba(0, 0, 0, 0.5);
  }
  :deep(th.el-table__cell) {
    &:first-child {
      border-top-left-radius: 10px;
    }
    &:last-child {
      border-top-right-radius: 10px;
    }
    &:nth-child(even) {
      background-color: #3f444d !important;
    }
    &:nth-child(odd) {
      background-color: #3f444d !important;
    }
    .cell {
      font-size: 16px !important;
      display: flex;
      // cursor: move;
    }
  }
  :deep(.el-table__row) {
    background-color: #fff;
  }
  :deep(td.el-table__cell) {
    &:first-child {
      border-top-left-radius: 8px;
      border-bottom-left-radius: 8px;
    }
    &:last-child {
      border-top-right-radius: 8px;
      border-bottom-right-radius: 8px;
    }
    .cell {
      font-size: 16px !important;
      color: #333;
    }
  }
  /* 设置鼠标悬停时的行背景色 */
  :deep(.el-table__body tr:hover > td) {
    background-color: #98c9eb !important;
  }
  :deep(td) {
    text-align: center;
    vertical-align: middle;
  }

  /* 核心组件列样式 */
  :deep(.el-table .core-component-column) {
    .cell {
      white-space: nowrap; /* 禁止内容换行 */
      overflow: visible; /* 允许内容溢出 */
      display: inline-block; /* 确保宽度由内容决定 */
      min-width: 100%; /* 最小宽度填充单元格 */
    }
  }

  // 进度
  .progress {
    display: flex;
    align-items: center;
    width: 100%; /* 外层容器宽度 */
    position: relative;
  }
  .part-name {
    span {
      color: #4242f8;
      cursor: pointer;
    }
  }
  // 表格阴影
  :deep(.el-table__row) {
    border-radius: 10px;
    box-shadow: 0px -2px 11px 0px rgba(0, 0, 0, 0.5) inset,
      0px 3px 30px 0px rgba(255, 255, 255, 0.5) inset,
      0px 3px 6px -1px rgba(0, 0, 0, 0.2);
  }
}
:deep(.el-table--default .el-table__cell) {
  padding: 5px 0 !important;
}

/* 其他列防压缩 */
:deep(.el-table__header th:not(.core-component-column)),
:deep(.el-table__body td:not(.core-component-column)) {
  min-width: 100px !important; /* 设置最小宽度防止压缩 */
}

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
.role-detail {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: auto; /* 确保可以滚动 */
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE/Edge */
  height: 100%; /* 确保有足够的高度 */
  max-height: 100%; /* 限制最大高度 */
  &::-webkit-scrollbar {
    display: none; /* Chrome/Safari/Opera */
  }
}
.loading-indicator {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.7);
}
/* 右侧面板内部样式 */
:deep(.right-panel) {
  background: #272f38;
  border-radius: 8px;
  box-shadow: -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
    2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
    -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
  padding: 10px;
}
.custom-header {
  flex: 1;

  :deep(.right-icons) {
    display: none !important;
  }
}
.action-button {
  background: none;
  border: none;
  color: #00558d;
  cursor: pointer;
  font-size: 14px;
  padding: 4px 8px;
  border-radius: 4px;
  transition: all 0.3s ease;

  &:hover {
    color: #febf3b;
    background-color: rgba(254, 191, 59, 0.1);
  }

  &.assign-button {
    display: inline-block;
    white-space: nowrap;
  }
}
.preset-shift-btn {
  background-color: #3f444d;
  border-color: transparent;
  color: #ffffff;
  margin-right: 8px; // 保留或根据需要调整
  border-radius: 8px;
  box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
    -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
    2px 2px 4px 0px rgba(0, 0, 0, 0.75);
  padding: 9px 20px;
  height: 36px;
  font-size: 14px;
  position: relative;
  transition: all 0.2s ease;

  &:hover {
    background-color: #4a4f58;
    border-color: transparent;
    color: #ffffff;
  }

  &:active {
    background-color: #333a44;
    box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.15) inset,
      -1px -1px 4px 0px rgba(59, 68, 81, 0.5),
      1px 1px 2px 0px rgba(0, 0, 0, 0.5);
  }
}
.tab-item {
  display: inline-block;
  width: 100px;
  height: 36px;
  line-height: 36px;
  text-align: center;
  cursor: pointer;
  color: #ffffff;
  font-size: 14px;
  border-radius: 8px;
  background-color: #3f444d;
  border-color: transparent;
  transition: all 0.3s ease;
  margin-right: 8px;

  &.active {
    background-color: #469cd5;
    box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
      -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
    color: #272f38;
    font-size: 14px;
    border-color: transparent;
  }
}
.PLAN-container {
  position: relative;
}
.data-statistics {
  display: flex;
  align-items: center;
  padding-left: 8px;
  border-radius: 8px;
  bottom: 0px;
  left: 0px;
  right: 10px;
  height: 48px;
  position: absolute;
  background-color: #333a44;
  width: 100%;
  box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
    -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
  .statistics-item {
    margin-right: 40px;
  }
}
:deep(.right-panel),
:deep(.grid-control-icon) {
  z-index: 9999 !important;
}
.el-table {
  :deep(th.is-resizing) {
    border-right: none !important;
  }
}
:deep(.el-table th.is-resizing::after) {
  display: none !important;
}
// 隐藏表格外层线
:deep(.el-table--border .el-table__inner-wrapper:after),
:deep(.el-table__border-left-patch),
:deep(.el-table--border:after),
:deep(.el-table--border:before),
:deep(.el-table__inner-wrapper:before) {
  height: 0px !important;
  width: 0px !important;
}
.table-container {
  height: calc(100vh - 200px); /* 根据页面布局调整 */
  width: 100%;
  overflow-y: hidden;
}
.progress-list {
  position: relative;
  cursor: pointer;
}
.progress-list-item {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: #f0f0f0;
  border-radius: 12px;
  overflow: hidden;
  white-space: nowrap;
  padding: 5px 12px;
  min-width: 85px;
  //min-width: max-content;
  width: max-content;
  box-sizing: content-box;
  margin-right: 10px;
  height: 40px;
}

.progress-bar {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  background-color: #ff4d4d;
  border-radius: 12px 0 0 12px;
  z-index: 1;
}

.progress-text {
  position: relative;
  z-index: 2;
  color: white;
  font-size: 14px;
  white-space: nowrap;
  color: #333;
}
.progress-desc {
  position: absolute;
  right: 14px;
  top: -6px;
  z-index: 999;
  width: min-content;
  min-width: 25px;
  padding: 0 2px;
  height: 14px;
  line-height: 14px;
  white-space: nowrap;
  background-color: #fff;
  border: 1px solid #8989af;
  text-align: center;
  font-size: 12px;
  box-sizing: border-box;
  font-family: monospace;
}
.el-table :deep(.cell) {
  overflow: unset;
}
:deep(.el-table .el-table__body tr.current-row > td) {
  background-color: #469cd5 !important; /* 浅绿色背景 */
}
.progress-cell {
  position: relative;
  padding: 0px 12px;
  background: linear-gradient(
    to right,
    rgba(27, 182, 78, 0.5) var(--progress),
    transparent var(--progress)
  );
  background-size: 100% 100%;
  background-repeat: no-repeat;
  border-radius: 4px;
  color: #333;
  z-index: 1;
  font-size: 12px;
  line-height: 20px;
}
.header-container {
  .el-select,
  .el-select.el-select--default {
    height: auto !important;
  }
  :deep(.el-select__wrapper),
  :deep(.el-select.el-select--default .el-select__wrapper) {
    min-width: 100px !important;
    min-height: 36px !important;
    background-color: #3f444d !important;
    border-color: transparent;
    color: #ffffff !important;
    margin-right: 8px;
    border-radius: 8px;
    box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
      -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
      2px 2px 4px 0px rgba(0, 0, 0, 0.75) !important;
  }
  :deep(.el-select__placeholder),
  :deep(.el-select .el-select__placeholder) {
    color: #fff !important;
  }
  :deep(.el-tag.el-tag--info) {
    color: #fff !important;
    background-color: #3f444ded !important;
  }
}
.drag-hint-icon {
  position: absolute;
  right: 0;
  height: 22px;
  width: 3px;
  background: #8c8f94;
}

/* 添加针对项目信息列的特殊样式 */
:deep(.el-table .el-table__header th:nth-child(3)),
:deep(.el-table .el-table__body td:nth-child(3)) {
  min-width: 300px !important; /* 保证最小宽度 */
  width: 300px !important; /* 固定宽度 */
}

/* 防止其他列被压缩 */
:deep(
    .el-table__header
      th:not(:nth-child(3)):not(:nth-child(1)):not(:nth-child(2)):not(
        :nth-child(6)
      ):not(.core-component-column)
  ),
:deep(
    .el-table__body
      td:not(:nth-child(3)):not(:nth-child(1)):not(:nth-child(2)):not(
        :nth-child(6)
      ):not(.core-component-column)
  ) {
  min-width: 200px !important;
}

/* 核心组件列保持自动宽度 */
:deep(.el-table .core-component-column) {
  min-width: 350px !important;
  width: auto !important;
}

/* 固定行高并防止内容撑开 */
:deep(.el-table__row) {
  height: 54px !important; /* 强制行高 */
  overflow: hidden; /* 隐藏溢出内容 */
}
</style>
