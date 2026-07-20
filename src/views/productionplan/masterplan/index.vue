<template>
  <div class="app-container">
    <div class="PLAN-container" style="height: calc(100vh - 127px)">
      <!-- 使用栅栏布局组件 -->
      <GridLayout
        ref="gridLayoutRef"
        v-model:showRightPanel="showRightPanel"
        :showGridIcon="showGridIcon"
        :defaultRightPanelWidth="33"
        :storageKey="PLANRightPanelWidth"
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
                  <el-button
                    type="primary"
                    v-if="isOpen === false"
                    class="preset-shift-btn"
                    @click="openTable"
                    >展开</el-button
                  >
                  <el-button
                    type="primary"
                    v-if="isOpen === true"
                    class="preset-shift-btn"
                    @click="closeTable"
                    >关闭</el-button
                  >
                </div>
              </template>
            </PageHeader>
          </div>

          <!--tab切换-->
          <div style="display: flex; align-items: center; margin-bottom: 4px">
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
              ref="customTableRef"
              v-if="activeTab === '0'"
              :data="tableData"
              style="width: 100%"
              row-key="planId"
              :expand-row-keys="expandedRows"
              :row-style="{ height: '54px' }"
              :header-row-style="{ height: '50px' }"
              :header-cell-style="{ textAlign: 'center' }"
              :key="tableKey"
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
              class="table-with-header-shadow"
            >
              <el-table-column
                type="expand"
                width="5"
                class-name="hidden-expand-column"
              >
                <template #default="{ row, $index }">
                  <div v-if="row.bkzJsonList" class="expand-container">
                    <div
                      class="expand-content"
                      :style="{ width: expandWidth + 100 + 'px' }"
                    >
                      <div style="min-width: 100%; background-color: #fff">
                        <div class="table-scroll">
                          <div
                            v-for="(item, index1) of row.bkzJsonList"
                            :key="index1"
                            style="display: inline-block; padding-right: 10px"
                            class="child-table"
                          >
                            <div
                              class="headless-table"
                              :class="
                                item.partIid == zujian?.partIid
                                  ? 'custom-table'
                                  : ''
                              "
                            >
                              <div
                                v-for="(row, rowIndex) in item.columns"
                                :key="rowIndex"
                                class="table-cell"
                              >
                                <div class="table-row">
                                  {{ row.partDesc }}
                                </div>
                                <div class="table-row">
                                  <span v-if="row.currentNode">{{
                                    row.currentNode
                                  }}</span>
                                  <span v-else>/</span>
                                </div>
                                <div class="table-row">
                                  <span v-if="row.currentProd">{{
                                    row.currentProd
                                  }}</span>
                                  <span v-else>/</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </template>
              </el-table-column>
              <el-table-column type="index" label="序" width="50">
                <template #header="scope">
                  <div class="header-with-hint" style="cursor: move">
                    {{ scope.column.label }}
                  </div>
                  <div class="drag-hint-icon"></div> </template
              ></el-table-column>
              <el-table-column
                v-for="(column, index) in tableColumns"
                :key="index"
                :prop="column.prop"
                :class="{ 'auto-width-column': column.autoWidth }"
                :width="column.autoWidth ? undefined : column.width"
                :min-width="column.minWidth"
              >
                <template #header="scope">
                  <div class="header-with-hint" style="cursor: move">
                    {{ column.label }}
                  </div>
                  <div class="drag-hint-icon"></div>
                </template>
                <template #default="{ row, $index }">
                  <div
                    v-if="column.prop === 'planStatus'"
                    style="width: 100%"
                    class="progress"
                  >
                    <div
                      v-for="(item, indexs) in row.coreProgressList"
                      :key="indexs"
                      class="progress-list"
                      @click="checkButton(item)"
                    >
                      <div
                        class="progress-list-item"
                        :style="{
                          width: item.width ? item.width : 'auto',
                          minWidth: '80px',
                        }"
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
                        {{ item.completedProcessses }}/{{
                          item.totalProcessses
                        }}
                      </div>
                    </div>
                  </div>
                  <div v-if="column.prop === 'priority'">
                    <div
                      class="sort-number-link"
                      style="border-radius: 3px"
                      @click="handlePlanRowClick(row)"
                    >
                      {{ row.priority }}
                    </div>
                  </div>
                  <div
                    v-if="column.prop === 'billNumber'"
                    @dblclick="dbButton(row)"
                    class="progress-cell"
                    :style="{
                      '--progress': row.partProgressValue
                        ? row.partProgressValue + '%'
                        : '0',
                    }"
                  >
                    {{ row.orderNumber }} / {{ row.billNumber }} <br />

                    {{ row.projectName }}
                  </div>

                  <div v-if="column.editable">
                    <div>
                      <div
                        v-if="
                          currentEdit.position === $index &&
                          column.prop == currentEdit.prop
                        "
                      >
                        <el-input
                          v-model="row[column.prop]"
                          size="small"
                          clearable
                          @blur="handleInputBlur(row, $index, column.prop)"
                          @keyup.esc="cancelEdit"
                        />
                      </div>
                      <div
                        v-else
                        style="
                          display: flex;
                          align-items: center;
                          justify-content: space-between;
                        "
                      >
                        <span
                          style="
                            width: 130px;
                            white-space: nowrap;
                            overflow: hidden;
                            text-overflow: ellipsis;
                            cursor: pointer;
                          "
                          :title="row[column.prop]"
                          >{{ row[column.prop] }}</span
                        >
                        <!-- <i class="el-icon-edit"></i> -->
                        <el-icon
                          @click="handleCellClick($index, column.prop, row)"
                          style="cursor: pointer"
                          :size="20"
                          ><Edit
                        /></el-icon>
                      </div>
                    </div>
                  </div>
                </template>
              </el-table-column>
            </el-table>
            <!-- 甘特图 -->
            <div
              v-else
              style="
                display: flex;
                justify-content: space-between;
                height: calc(100vh - 240px);
              "
              class="gantt-container"
            >
              <div style="width: 10%; height: 100%; overflow-y: auto">
                <div
                  v-for="(item, index) of tableData"
                  :key="index"
                  class="normal-item"
                  :class="item.planId == checkRow.planId ? 'check-item' : ''"
                  @click="checkItem(item)"
                  ref="itemDivs"
                >
                  <div>
                    {{ item.orderNumber }}
                  </div>
                  <div>
                    {{ item.billNumber }}
                  </div>
                  <div>
                    {{ item.projectName }}
                  </div>
                </div>
              </div>
              <div style="width: 89.5%; height: 100%">
                <Gantt :checkRow="checkRow"></Gantt>
              </div>
            </div>

            <!-- 底部加载中状态 -->
            <div class="loading-more" v-show="isLoading">
              <span class="loading-icon"></span>
              <span>加载中...</span>
            </div>
          </div>
          <!-- </div> -->
        </template>
      </GridLayout>

      <!-- 进度条 -->
      <ProgressBar ref="progressBar" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import PageHeader from "@/components/PageHeader/index.vue";
import CustomTable from "@/components/CustomTable/index.vue";
import ProgressBar from "@/components/ProgressBar/index.vue";
import GridLayout from "@/components/GridLayout/index.vue";
import Gantt from "./gantt1.vue";
import {
  listPLAN,
  getPLAN,
  delPLAN,
  addPLAN,
  updatePLAN,
} from "@/api/workshop/PLAN";
import { getLists, updateMainplan } from "@/api/plan/masterplan";
import { checkboxGroupEmits, ElMessage, ElMessageBox } from "element-plus";
import { useRouter } from "vue-router";
import { toRaw } from "vue";
const { proxy } = getCurrentInstance();

// 路由
const router = useRouter();

// 组件引用
const pageHeaderRef = ref(null);
const progressBar = ref(null);
const customTableRef = ref(null);
const editFormRef = ref(null);
const gridLayoutRef = ref(null);

// 数据状态
const PLANList = ref([]);
const loading = ref(false);
const isAddMode = ref(false);
const showRightPanel = ref(false);
const showGridIcon = ref(false);
const PLANDetail = ref(null);
const PLANDetailLoading = ref(false);
const currentPLANId = ref(null);
const selectedRows = ref([]);
const currentRowIndex = ref(-1);
const isLoading = ref(false);
const hasMoreData = ref(true);
const isShowTable = ref(true);
const tableRef = ref(null);
const tableKey = ref(0);
const currentRowId = ref(null);

// 表单数据
const editForm = ref({
  billNumber: null,
  orderNumber: null,
  partName: null,
  TONNAGE: null,
  planCategory: null,
  deliveryDate: null,
  planType: null,
  sortOrder: null,
  planStatus: null,
  planNotes: null,
  updateLog: null,
});

// 表单验证规则
const formRules = {};

// 表格列配置
const tableColumns = ref([
  // { prop: "index", label: "序" },
  {
    prop: "priority",
    label: "优先级",
    width: 120,
    filterable: true,
  },
  { prop: "billNumber", label: "项目信息", width: 260, filterable: true },
  {
    prop: "planStatus",
    label: "核心组件进度",
    autoWidth: true,
    minWidth: 350,
    className: "core-component-column",
  },
  { prop: "componentName", label: "部件名称", width: 250, filterable: true },
  { prop: "tonnage", label: "吨位", width: 150, filterable: true },
  {
    prop: "deliveryDate",
    label: "SAP交期",
    width: 180,
    filterable: true,
  },
  {
    prop: "mplanDue",
    label: "主计划交期",
    filterable: true,
    width: 180,
    editable: true,
  },
  {
    prop: "prodRemarks",
    label: "备注",
    width: 150,
    filterable: true,
    editable: true,
  },
]);

const currentEdit = ref({
  position: -1, // 当前编辑的行索引
  prop: "", // 当前编辑的属性名
});
const originalValue = ref(""); // 保存原始值用于取消编辑时恢复
const editingValue = ref(""); // 修改的值
const editingCell = ref("");

// 分页参数
const pagination = ref({
  pageNum: 1,
  pageSize: 20,
  total: 0,
});
const total = ref(0);
const activeTab = ref("0");
// 查询参数
const queryParams = ref({
  billNumber: null,
  orderNumber: null,
  partName: null,
  TONNAGE: null,
  planCategory: null,
  deliveryDate: null,
  // planType: '2',
  sortOrder: null,
  // planStatus: '1',
  planNotes: null,
  updateBy: null,
  updateTime: null,
  updateLog: null,
  pageNum: 1,
  pageSize: 20,
});

const showContextOperate = ref(false);
const contextMenuPosition = ref({ x: 0, y: 0 });
const contextMenuRow = ref(null);
const contextMenuRowIndex = ref(null);
const scrollContainer = ref(null); // 滚动容器引用
// 添加监听器引用
const scrollListenerRef = ref(null);

// 当前搜索文本
const currentSearchText = ref("");

const tabList = ref([
  {
    name: "部件总览",
    value: "0",
  },
  {
    name: "部件节点计划",
    value: "1",
  },
]);

// 颜色数组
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

const handleRowClick = (row) => {
  currentRow.value = row;
};

const tableRowStyle = ({ row }) => {
  console.log(row === checkRow.value, "row === checkRow.value");
  return row === checkRow.value
    ? { backgroundColor: "#469CD5", color: "#272F38" }
    : {};
};

// 切换左侧选中
const itemDivs = ref([]);
const checkRow = ref({}); //
const checkItem = (item) => {
  checkRow.value = item;
  // 等待 DOM 更新后找到对应元素并滚动
  nextTick(() => {
    const index = tableData.value.findIndex((i) => i.planId === item.planId);
    if (index !== -1 && itemDivs.value[index]) {
      itemDivs.value[index].scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
};

// 高亮显示展开小图标
const zujian = ref();
const checkButton = (item) => {
  zujian.value = item;
};

const dbButton = (row, item) => {
  checkRow.value = row;
  // checkItem(row);
  activeTab.value = "1";
  // 等待 DOM 更新后找到对应元素并滚动
  nextTick(() => {
    const index = tableData.value.findIndex((i) => i.planId === row.planId);
    if (index !== -1 && itemDivs.value[index]) {
      itemDivs.value[index].scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
};

// 排序点击
const handlePlanRowClick = (row) => {
  // 点击清单号时切换到建账登记区域并显示对应数据
  if (event.target.classList.contains("sort-number-link")) {
    // 排序码循环变化
    row.priority = row.priority == 1 ? 3 : row.priority - 1;
    const updateData = {
      planId: row.planId,
      priority: row.priority,
    };
    updateMain(updateData);
  }
};
const updateMain = async (updateData) => {
  // closeRow.value = row;
  const res = await updateMainplan(updateData);
  if (res.code === 200) {
    ElMessage.success("更新成功");
    getList();
  }
};

const handleCellClick = (index, prop, row) => {
  currentEdit.value = {
    position: index,
    prop,
  };
  originalValue.value = tableData.value[index][prop];
  editingValue.value = row[prop];
  editingCell.value = tableData.value[index][prop];
};

const isValidMMDDWithLeapYear = (dateStr) => {
  const regex = /^(0[1-9]|1[0-2])(0[1-9]|[12][0-9]|3[01])$/;
  if (!regex.test(dateStr)) return false;

  const month = parseInt(dateStr.substring(0, 2), 10);
  const day = parseInt(dateStr.substring(2), 10);

  // 处理2月
  if (month === 2) {
    const year = new Date().getFullYear(); // 使用当前年份
    const isLeapYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    return day <= (isLeapYear ? 29 : 28);
  }

  // 处理30天的月份
  if ([4, 6, 9, 11].includes(month)) {
    return day <= 30;
  }

  return true; // 31天的月份
};

// 输入框失回车
const handleInputBlur = async (row, rowIndex, prop) => {
  // 这里可以添加验证逻辑
  if (row[prop] && originalValue.value !== row[prop]) {
    // 姓名不能为空
    if (prop == "prodRemarks" && row[prop].length > 200) {
      return ElMessage.error("备注字符不可超过200字符长度！");
    }
    // if (prop == "mplanDue" && !isValidMMDDWithLeapYear(row[prop])) {
    //   // 主计划交期校验
    //   return ElMessage.error("格式不正确！请重新输入日期数字ＭＭＤＤ！");
    // }
    tableData.value[rowIndex][prop] = row[prop];
  } else {
    // if (prop == "mplanDue" && !row[prop]) {
    //   ElMessage.error("格式不正确！请重新输入日期数字ＭＭＤＤ！");
    // }
    tableData.value[rowIndex][prop] = originalValue.value;
  }
  const updateData = {
    planId: row.planId,
  };
  if (prop == "prodRemarks") {
    updateData.prodRemarks = row[prop];
  } else if (prop == "mplanDue") {
    ///const res = processDate(row[prop]);
    updateData.mplanDue = row[prop];
  }

  if (prop == "mplanDue") {
    const result = await ElMessageBox.confirm("是否更改后续节点计划?", "提示", {
      confirmButtonText: "是",
      cancelButtonText: "否",
      type: "warning",
    })
      .then(() => {
        // 用户点击确定
        updateData.isChangeNextNodePlan = 1;
        updateMain(updateData);
        // 退出编辑状态
        cancelEdit();
      })
      .catch(() => {
        updateData.isChangeNextNodePlan = 0;
        updateMain(updateData);
        // 退出编辑状态
        cancelEdit();
      });
  } else {
    updateMain(updateData);
    // 退出编辑状态
    cancelEdit();
  }
};

const processDate = (mplanDue) => {
  const resultDate = ref("");
  const month = parseInt(mplanDue.substring(0, 2));
  const day = parseInt(mplanDue.substring(2));

  // 获取当前日期
  const now = new Date();
  const currentYear = now.getFullYear();

  // 创建输入日期的Date对象（先假设是今年）
  const inputDate = new Date(currentYear, month - 1, day);

  // 比较日期
  if (inputDate >= now) {
    // 如果输入日期大于当前日期，使用今年
    resultDate.value =
      `${currentYear}` +
      `${month.toString().padStart(2, "0")}` +
      `${day.toString().padStart(2, "0")}`;
  } else {
    // 如果输入日期小于当前日期，使用明年
    resultDate.value =
      `${currentYear + 1}` +
      `${month.toString().padStart(2, "0")}` +
      `${day.toString().padStart(2, "0")}`;
  }
  return resultDate.value;
};

// 取消编辑
const cancelEdit = () => {
  currentEdit.value = {
    position: -1,
    prop: "",
  };
  editingValue.value = "";
  originalValue.value = "";
};

const isOpen = ref(false);
const expandedRows = ref([]);
const tableHeight = ref();
// const tableHeight = ref(400);
const tableHeight1 = computed(() => {
  return window.innerHeight - 300;
});
const openTable = () => {
  isOpen.value = true;
  expandedRows.value = tableData.value.map((item) => {
    if (item.bkzJsonList && item.bkzJsonList.length > 0) {
      return item.planId;
    }
  });
  // adjustTableHeight();
};

const closeTable = () => {
  isOpen.value = false;
  expandedRows.value = [];
  // adjustTableHeight();
};

const adjustTableHeight = () => {
  nextTick(() => {
    // 添加事件监听（使用捕获阶段）
    let expandHeight = 0;
    const expandElements = tableRef.value.$el.querySelectorAll(
      ".el-table__expanded-cell"
    );

    expandElements?.forEach((el) => {
      expandHeight += el.clientHeight;
    });
    tableHeight.value = tableHeight1.value + expandHeight;
    // console.log(tableHeight.value, "tableHeight");
    tableRef.value.doLayout();
  });
};

const changeActiveTab = (tab) => {
  activeTab.value = tab;
  queryParams.value.pageNum = 1;
  hasMoreData.value = true;
  // if (activeTab.value == 0) {
  //   checkRow.value = tableData.value[0];
  // }
  // getList();
};

const expandWidth = ref("");
const calculateExpandWidth = () => {
  // 获取表格宽度作为展开区域宽度
  if (tableRef.value) {
    expandWidth.value = tableRef.value.$el.clientWidth;
  }
};

// 生命周期钩子
onMounted(() => {
  tableHeight.value = tableHeight1;
  getList();
  calculateExpandWidth();
  nextTick(() => {
    bindScrollEvent();
  });
});

// 获取VD_LOGISTICS_PLAN列表
const getList = async (more) => {
  if (isLoading.value || !hasMoreData.value) return;
  isLoading.value = true;
  try {
    progressBar.value?.start();
    const res = await getLists(queryParams.value);
    if (res.code === 200) {
      total.value = res.total;
      if (more == "more") {
        tableData.value = [...tableData.value, ...res.rows];
      } else {
        tableData.value = res.rows;
        if (
          checkRow.value == {} &&
          tableData.value &&
          tableData.value.length > 0
        ) {
          checkRow.value = tableData.value[0];
          // currentRowId.value = checkRow.value.planId;
        }
        setTimeout(() => {
          // 初始化时加载第一条数据作为默认详情数据
          firstRowHighLight();
        }, 200);
      }
      // if (tableData.value && tableData.value.length > 0) {
      //   tableData.value.forEach((ele) => {
      //     if (ele.mplanDue && ele.mplanDue.length == 8) {
      //       ele.mplanDue = ele.mplanDue.substring(4, 8);
      //     }
      //   });
      // }
      hasMoreData.value = tableData.value.length < total.value;
    }
  } catch (error) {
    console.error("获取列表失败:", error);
  } finally {
    progressBar.value?.complete();
    isLoading.value = false;
  }
  // checkRow.value = tableData.value[0];
};
// 第一行高亮
const firstRowHighLight = () => {
  if (customTableRef.value && tableData.value.length > 0) {
    if (checkRow.value?.planId) {
      const check = PLANList.value.findIndex(
        (ele) => ele.planId == checkRow.value.planId
      );
      if (check != -1) {
        customTableRef.value.setCurrentRow(tableData.value[check]);
      } else {
        customTableRef.value.setCurrentRow(tableData.value[0]);
        checkRow.value = tableData.value[0];
      }
    } else {
      customTableRef.value.setCurrentRow(tableData.value[0]);
      checkRow.value = tableData.value[0];
    }
  }
};

// 处理搜索
const handleSearch = (value) => {
  currentSearchText.value = value;
  queryParams.value.searchValue = currentSearchText.value;
  queryParams.value.pageNum = 1;
  hasMoreData.value = true;
  getList();
};

// 处理清空
const handleClear = () => {
  currentSearchText.value = "";
  queryParams.value.pageNum = 1;
  hasMoreData.value = true;
  getList();
};

// 处理图标点击
const handleIconClick = (icon) => {
  if (icon === "add") {
    handleAdd();
  } else if (icon === "delete") {
    handleDelete();
  } else if (icon === "refresh") {
    handleRefresh();
  } else if (icon === "file") {
    savePLAN();
  }
};

// 新增VD_LOGISTICS_PLAN
const handleAdd = () => {
  isAddMode.value = true;

  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }

  editForm.value = {
    billNumber: null,
    orderNumber: null,
    partName: null,
    TONNAGE: null,
    planCategory: null,
    deliveryDate: null,
    planType: null,
    sortOrder: null,
    planStatus: null,
    planNotes: null,
    updateLog: null,
  };

  PLANDetail.value = {};
  currentRowIndex.value = -1;
  currentPLANId.value = null;

  if (customTableRef.value) {
    customTableRef.value.clearSelection();
  }
};

// 删除VD_LOGISTICS_PLAN
const handleDelete = async () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning("请先勾选要删除的");
    return;
  }

  const billNumbers = selectedRows.value.map((row) => row.billNumber);

  try {
    progressBar.value?.start();
    const res = await delPLAN({ billNumbers: billNumbers });

    if (res && res.code === 200) {
      ElMessage.success("删除成功");
      selectedRows.value = [];
      currentRowIndex.value = -1;
      currentPLANId.value = null;
      PLANDetail.value = null;

      if (customTableRef.value) {
        customTableRef.value.clearSelection();
      }

      showRightPanel.value = false;
      getList();
    } else {
      ElMessage.error(res?.msg || "删除失败");
    }
  } catch (error) {
    console.error("删除异常:", error);
  } finally {
    progressBar.value?.complete();
  }
};

// 刷新
const handleRefresh = () => {
  currentSearchText.value = "";
  queryParams.value = {
    billNumber: null,
    orderNumber: null,
    partName: null,
    TONNAGE: null,
    planCategory: null,
    deliveryDate: null,
    planType: "2",
    sortOrder: null,
    planStatus: "1",
    planNotes: null,
    updateBy: null,
    updateTime: null,
    updateLog: null,
    pageNum: 1,
    pageSize: 20,
  };

  hasMoreData.value = true;
  currentRowIndex.value = -1;
  currentPLANId.value = null;
  PLANDetail.value = null;

  if (customTableRef.value) {
    customTableRef.value.clearSelection();
  }

  if (showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }

  isAddMode.value = false;
  getList();
};

// 导出接口
const exportFile = async () => {
  try {
    progressBar.value?.start();
    proxy.download(
      "/workshop/mainplan/export",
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

// 保存VD_LOGISTICS_PLAN
const savePLAN = async () => {
  try {
    if (!editFormRef.value) {
      throw new Error("表单引用未初始化");
    }

    await editFormRef.value.validate();

    progressBar.value?.start();

    let res;
    if (isAddMode.value) {
      res = await addPLAN(editForm.value);
    } else {
      res = await updatePLAN(editForm.value);
    }

    if (res.code === 200) {
      ElMessage.success("保存成功");
      getList();

      if (showRightPanel.value && gridLayoutRef.value) {
        gridLayoutRef.value.toggleRightPanel();
      }

      isAddMode.value = false;
      currentRowIndex.value = -1;
      currentPLANId.value = null;
      PLANDetail.value = null;

      if (customTableRef.value) {
        customTableRef.value.clearSelection();
      }
    }
  } catch (error) {
    console.error("保存失败:", error);
  } finally {
    progressBar.value?.complete();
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
};

// 绑定滚动事件的方法
const bindScrollEvent = () => {
  // 确保当前是表格标签页
  if (customTableRef.value && activeTab.value === "0") {
    // 获取新的滚动容器
    scrollContainer.value = customTableRef.value.$el.querySelector(
      ".el-scrollbar__wrap"
    );
    // console.log(scrollContainer.value, "scrollContainer.value");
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
  // if (newVal === "0") {
  //   nextTick(() => {
  //     bindScrollEvent();
  //     // 设置表格选中行并滚动到位置
  //     scrollToSelectedRow(singleRow.value[0]);
  //   });
  // }
});

const handleScroll = (event) => {
  const target = event.target;
  // 计算滚动位置，判断是否到达底部
  const isBottom =
    target.scrollHeight - target.scrollTop - target.clientHeight <= 10;
  if (isBottom && !isLoading.value && hasMoreData.value) {
    console.log("已滚动到底部，加载更多数据");
    queryParams.value.pageNum++;
    getList("more");
  }
};

// 点击外部区域关闭右键菜单
const handleClickOutsideContextMenu = () => {
  showContextOperate.value = false;
  document.removeEventListener("click", handleClickOutsideContextMenu);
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

// 处理单元格编辑更新
const handleCellUpdate = async (updateData) => {
  const { row, prop, newValue } = updateData;
  row[prop] = newValue;

  try {
    progressBar.value?.start();

    const updateData = {
      billNumber: row.billNumber,
      [prop]: newValue,
    };

    const res = await updatePLAN(updateData);

    if (res.code === 200) {
      ElMessage.success("更新成功");

      if (currentPLANId.value === row.billNumber) {
        editForm.value[prop] = newValue;
      }

      if (showRightPanel.value && gridLayoutRef.value) {
        gridLayoutRef.value.toggleRightPanel();
      }
    }
  } catch (error) {
    console.error("表格编辑更新失败:", error);
    ElMessage.error("更新失败，请重试");
  } finally {
    progressBar.value?.complete();
  }
};

// 处理分配
const handleAssign = (row) => {
  console.log("分配操作:", row);
};

const rowClick = (row) => {
  // console.log(row, column, event);
  // isShowTable.value = false;
  checkRow.value = row;
  console.log(checkRow.value, "checkRow.value");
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

  :deep(.el-table thead tr th:not(:last-child)) {
    border-right: none !important;
  }

  :deep(.el-table--border .el-table__cell) {
    border-right: none !important;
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
  .el-table {
    :deep(th.is-resizing) {
      border-right: none !important;
    }
  }
  :deep(.el-table th.is-resizing::after) {
    display: none !important;
  }

  /* 可以自定义高亮样式 */
  :deep(.el-table__body tr.current-row > td) {
    background-color: #469cd5 !important;
  }

  // :deep(td.el-table__cell) {
  //   background-color: #fff;
  // }

  :deep(th.el-table__cell) {
    &:first-child {
      border-top-left-radius: 10px;

      // border-bottom-left-radius: 0px !important;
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
    // .cell {
    //   font-size: 14px !important;
    // }
    .cell {
      font-size: 14px !important;
      display: flex;
      cursor: move;
    }
  }
  // :deep(.el-table__row) {

  // }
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
      font-size: 14px !important;
      color: #333;
    }
    .el-table__placeholder {
      display: none;
    }
  }
  :deep(.el-table__cell) {
    padding: 0 !important;
  }
  :deep(.el-table__expand-icon) {
    display: none !important;
  }
  :deep(.el-table__expand-icon .cell) {
    display: none !important;
  }
  /* 设置鼠标悬停时的行背景色 */
  :deep(.el-table__body tr:hover > td) {
    background-color: #98c9eb !important;
  }
  :deep(td) {
    text-align: center;
    vertical-align: middle;
  }
  // 表格阴影
  :deep(.el-table__row) {
    border-radius: 10px;
    background-color: #fff;
    box-shadow: 0px -2px 11px 0px rgba(0, 0, 0, 0.5) inset,
      0px 3px 30px 0px rgba(255, 255, 255, 0.5) inset,
      0px 3px 6px -1px rgba(0, 0, 0, 0.2);
  }

  /* 核心组件列样式 */
  :deep(.el-table .core-component-column) {
    .cell {
      white-space: nowrap; /* 禁止内容换行 */
      overflow: visible; /* 允许内容溢出 */
      display: inline-block; /* 确保宽度由内容决定 */
      min-width: 350px !important; /* 最小宽度填充单元格 */
    }
  }

  .progress {
    display: flex;
    align-items: center;
    width: 100%; /* 外层容器宽度 */
    // height: 40px; /* 设置高度 */
    position: relative;
  }
}
// 表格样式
// .el-table {
//   :deep(.el-scrollbar__wrap) {
//     border-radius: 12px !important;
//   }
//   :deep(.el-table__body-header) th {
//     overflow: hidden;
//     box-shadow: 1px 16px 9px -9px rgba(255, 255, 255, 0.25) inset,
//       1px -6px 13px -7px rgba(0, 0, 0, 0.25) inset,
//       -4px 8px 10px 0px rgba(59, 68, 81, 0.5);
//     // 6px 6px 10px 0px rgba(0, 0, 0, 0.5);
//   }
//   :deep(th.el-table__cell) {
//     &:first-child {
//       border-top-left-radius: 10px;
//     }
//     &:last-child {
//       border-top-right-radius: 10px;
//     }
//     &:nth-child(even) {
//       background-color: #3f444d !important;
//     }
//     &:nth-child(odd) {
//       background-color: #3f444d !important;
//     }
//     .cell {
//       font-size: 16px !important;
//       display: flex;
//       // cursor: move;
//     }
//   }
//   :deep(.el-table__row) {
//     background-color: #fff;
//   }
//   :deep(td.el-table__cell) {
//     &:first-child {
//       border-top-left-radius: 8px;
//       border-bottom-left-radius: 8px;
//     }
//     &:last-child {
//       border-top-right-radius: 8px;
//       border-bottom-right-radius: 8px;
//     }
//     .cell {
//       font-size: 16px !important;
//       color: #333;
//     }
//   }
//   /* 设置鼠标悬停时的行背景色 */
//   :deep(.el-table__body tr:hover > td) {
//     background-color: #98c9eb !important;
//   }
//   :deep(td) {
//     text-align: center;
//     vertical-align: middle;
//   }
//   // 进度
//   .progress {
//     display: flex;
//     align-items: center;
//     width: 100%; /* 外层容器宽度 */
//     position: relative;
//   }
//   .part-name {
//     span {
//       color: #4242f8;
//       cursor: pointer;
//     }
//   }
//   // 表格阴影
//   :deep(.el-table__row) {
//     border-radius: 10px;
//     box-shadow: 0px -2px 11px 0px rgba(0, 0, 0, 0.5) inset,
//       0px 3px 30px 0px rgba(255, 255, 255, 0.5) inset,
//       0px 3px 6px -1px rgba(0, 0, 0, 0.2);
//   }
// }

/* 其他列防压缩 */
// :deep(.el-table__header th:not(.core-component-column)),
// :deep(.el-table__body td:not(.core-component-column)) {
//   min-width: 50px !important; /* 设置最小宽度防止压缩 */
// }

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
  margin-right: 3px;
  box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
    -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
    2px 2px 4px 0px rgba(0, 0, 0, 0.75);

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

.normal-item {
  background-color: #3f444d;
  color: #ffffff;
  margin-bottom: 5px;
  padding: 5px;
  border-radius: 8px;
  font-size: 12px;
  box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
    -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
    2px 2px 4px 0px rgba(0, 0, 0, 0.75);
}
.check-item {
  background-color: #469cd5;
  color: #272f38;
  box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
    -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
    2px 2px 4px 0px rgba(0, 0, 0, 0.75);
}
// .child-table {
//   :deep(.el-table__header) th {
//     box-shadow: none;
//   }
//   :deep(th.el-table__cell) {
//     border-radius: 0;
//     &:first-child {
//       border-top-left-radius: 0px;
//       border-bottom-left-radius: 0px !important;
//     }
//     &:last-child {
//       border-top-right-radius: 0px;
//       border-bottom-right-radius: 0px;
//     }
//     &:nth-child(even) {
//       background-color: #3f444d !important;
//     }
//     &:nth-child(odd) {
//       background-color: #3f444d !important;
//     }
//     .cell {
//       font-size: 14px !important;
//     }
//   }
//   :deep(.el-table__row) {
//     border-radius: 10px;
//     background-color: #fff;
//     box-shadow: none;
//   }
// }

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
  min-width: max-content;
  width: max-content;
  box-sizing: content-box;
  margin-right: 10px;
  height: 40px;
  font-size: 14px;
}

.progress-bar {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  // background-color: #ff4d4d;
  border-radius: 12px 0 0 12px;
  // line-height: 40px;
  z-index: 1;
}
.progress-label {
  line-height: 10px;
  color: #333;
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
  left: 3px;
  top: 0px;
  z-index: 999;
  width: 100px;
  height: 14px;
  line-height: 14px;
  // background-color: #fff;
  // border: 1px solid #8989af;
  text-align: left;
}
.progress-cell {
  position: relative;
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
  font-size: 16px;
  line-height: 20px;
}
/* 关键样式 - 展开行容器 */
.expand-container {
  overflow-x: hidden;
  // padding: 10px;
  background: #f5f7fa;
  border-radius: 10px;
}

.expand-content {
  min-width: 100%;
  white-space: nowrap;
  scroll-behavior: smooth;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
    width: 0;
    height: 0;
  }
}
.table-scroll {
  min-width: 100%;
  color: #333;
  white-space: nowrap;
  overflow-x: auto;
  text-align: left;
  // scrollbar-width: none; // Firefox 隐藏滚动条
  -ms-overflow-style: none; // IE/Edge 隐藏滚动条
  // -ms-overflow-style: none; /* IE和Edge */
  // scrollbar-width: none;
  box-shadow: 0px -2px 11px 0px rgba(0, 0, 0, 0.5) inset,
    0px 3px 30px 0px rgba(255, 255, 255, 0.5) inset,
    0px 3px 6px -1px rgba(0, 0, 0, 0.2);
  &::-webkit-scrollbar {
    width: 6px;
    height: 6px;
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: #888;
    border-radius: 4px;
  }

  &::-webkit-scrollbar-track {
    background: #fff;
  }

  /* 鼠标悬停时的滑块 */
  ::-webkit-scrollbar-thumb:hover {
    background: #555; /* 悬停颜色 */
  }
}

// .el-table {
//   :deep(th.is-resizing) {
//     border-right: none !important;
//   }
// }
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

.drag-hint-icon {
  position: absolute;
  right: 0;
  height: 22px;
  width: 3px;
  background: #8c8f94;
}

// .el-table :deep(.cell) {
//   overflow: unset;
// }
// :deep(.el-table .el-table__body tr.current-row > td) {
//   background-color: #c7e2f4 !important; /* 浅绿色背景 */
// }

/* 移除Element Plus默认内边距 */
// :deep(.el-table__expanded-cell) {
//   padding: 0 !important;
// }
// ::-webkit-scrollbar {
//   --scrollbar-thumb: rgba(144, 147, 153, 0.6);
//   --scrollbar-track: rgba(37, 37, 37, 0.8);
//   width: 2px;
// }

// ::-webkit-scrollbar-thumb {
//   background-color: #a3a6ad;
//   border-radius: 6px;
// }

// ::-webkit-scrollbar-track {
//   background-color: rgba(37, 37, 37, 0.8);
// }
.sort-number-link {
  // color: #ff4500;
  // cursor: pointer;
  // text-decoration: underline;
  // display: flex;
  width: 24px;
  height: 24px;
  text-align: center;
  line-height: 24px;
  background-color: grey;
  cursor: pointer;
}
// .priority-button {
//   width: 32px;
//   height: 32px;
//   line-height: 32px;
//   text-align: center;
//   background-color: #469cd5;
//   color: #ffffff;
//   border-radius: 4px;
//   margin: 0 auto;
//   cursor: pointer;
//   font-weight: bold;
//   border: none;
//   box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
//     -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
//   transition: all 0.2s ease;

//   &:hover {
//     background-color: #3a8ac0;
//     color: #ffffff;
//   }

//   &:active {
//     background-color: #2a7ab0;
//     transform: scale(0.95);
//     box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
//       -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
//   }
// }
.gantt-container {
  -ms-overflow-style: none; /* IE和Edge */
  scrollbar-width: none; /* Firefox */
  ::-webkit-scrollbar {
    display: none;
  }
}
.tableData {
  display: flex;
  // border-collapse: collapse;
}

.custom-table {
  background-color: #469cd5;
}

.headless-table {
  display: flex;
  border: 1px solid #ddd;
  margin: 5px;
  border-radius: 5px;
  .table-row {
    // display: flex;
    padding: 3px 8px;
    border-bottom: 1px solid #ddd;
  }

  .table-row:last-child {
    border-bottom: none;
  }

  .table-cell {
    // flex: 1;
    // padding: 2px 2px;
    border-right: 1px solid #ddd;
    text-align: center;
  }

  .table-cell:last-child {
    border-right: none;
  }
}
.table-container {
  height: calc(100vh - 200px); /* 根据页面布局调整 */
  width: 100%;
  overflow-y: hidden;
}

/* 添加针对项目信息列的特殊样式 */
:deep(.el-table .el-table__header th:nth-child(4)),
:deep(.el-table .el-table__body td:nth-child(4)) {
  min-width: 300px !important; /* 保证最小宽度 */
  width: 300px !important; /* 固定宽度 */
}

// :deep(.el-table .el-table__header th:nth-child(6)),
// :deep(.el-table .el-table__body td:nth-child(6)) {
//   min-width: 200px !important; /* 保证最小宽度 */
//   width: 200px !important; /* 固定宽度 */
// }

/* 防止其他列被压缩 */
// :deep(
//     .el-table__header
//       th:not(:nth-child(3)):not(:nth-child(1)):not(:nth-child(2)):not(
//         :nth-child(6)
//       ):not(.core-component-column)
//   ),
// :deep(
//     .el-table__body
//       td:not(:nth-child(3)):not(:nth-child(1)):not(:nth-child(2)):not(
//         :nth-child(6)
//       ):not(.core-component-column)
//   ) {
//   min-width: 100px !important;
// }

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
