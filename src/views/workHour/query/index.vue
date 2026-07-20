<template>
  <div class="app-container">
    <div class="PLAN-container" style="height: calc(100vh - 127px)">
      <div class="page-header" ref="pageHeaderRef">
        <!--页面头部Toolbar-->
        <div class="select-container">
          <el-select
            v-model="queryParams.team"
            placeholder="请选择班组"
            clearable
            style="width: 200px !important"
          >
            <el-option
              v-for="item in teamList"
              :key="item.teamId"
              :label="item.teamName"
              :value="item.teamName"
            ></el-option>
          </el-select>

          <el-input
            placeholder="请输入搜索条件"
            class="search-input"
            clearable
            v-model="queryParams.searchValue"
          />
          <!-- <el-input
            placeholder="请输入清单号"
            class="search-input"
            clearable
            v-model="queryParams.listNo"
          /> -->
          <el-date-picker
            v-model="dateValue"
            value-format="YYYY-MM-DD HH:mm:ss"
            format="YYYY-MM-DD HH:mm:ss"
            type="datetimerange"
            range-separator="-"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
            @change="changeDateTime"
            style="width: 300px"
          ></el-date-picker>
          <el-button type="primary" class="search-btn" @click="handleSearch"
            >搜索</el-button
          >
          <el-button type="primary" class="search-btn" @click="resetSearch"
            >重置</el-button
          >
          <el-button type="primary" class="search-btn" @click="handleRefresh"
            >刷新</el-button
          >
          <el-button type="primary" class="search-btn" @click=""
            >导出</el-button
          >
        </div>
      </div>
      <!-- 使用栅栏布局组件 -->
      <div class="main-content">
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
                @right-click-operation="handleRightClickOperation"
                @row-click="(row, event) => handlePlanRowClick(row, event)"
              >
                <!-- 自定义操作列 -->
                <template #action="{ row }">
                  <el-popover
                    class="box-item"
                    :content="row.updateLog"
                    placement="top-start"
                  >
                    <template #reference>
                      <el-icon><InfoFilled /></el-icon>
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
            <!-- 數據統計-->
            <div class="data-statistics">
              <div class="statistics-item">
                <span class="statistics-label">分配工时汇总:</span>
                <span class="statistics-value"
                  >{{ statisticsData.taskWorker }}
                </span>
              </div>
              <!-- <div class="statistics-item">
                <span class="statistics-label">入账工时汇总:</span>
                <span class="statistics-value"
                  >{{ statisticsData.actualHour }}
                </span>
              </div>
              <div class="statistics-item">
                <span class="statistics-label"> 未入账工时汇总:</span>
                <span class="statistics-value"
                  >{{ statisticsData.nonPreHour }}
                </span>
              </div> -->
              <!-- <div class="statistics-item">
                <span class="statistics-label">非预支工时汇总:</span>
                <span class="statistics-value"
                  >{{ statisticsData.unAdvanceHourTotal }}
                </span>
              </div> -->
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
import { queryWorkHourList, querySummary } from "@/api/workHour/allocation";
import { getTeamInfo } from "@/api/productionplan/teamhomeworkplan.js";
import { queryList } from "/src/api/taskExecution/foremanConfirm.js";
import { ElMessage } from "element-plus";
import { useRouter } from "vue-router";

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
const editFormRef = ref(null);
const gridLayoutRef = ref(null);
const advanceDialog = ref(false);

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
const activeTab = ref("0");
const componentStatus = ref(0);

// 表单数据
const editForm = ref({
  billNumber: null,
  orderNumber: null,
  componentName: null,
  tonnage: null,
  planCategory: null,
  deliveryDate: null,
  planType: null,
  sortOrder: null,
  planStatus: null,
  planNotes: null,
  SAPOrderNum: null,
  updateLog: null,
});

// 表单验证规则
const formRules = {};

// 表格列配置
const tableColumns = ref([
  {
    prop: "orderNumber",
    label: "令号",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "billNumber",
    label: "清单号",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "componentName",
    label: "部件名",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "partNumber",
    label: "件号",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "partName",
    label: "零组件名称",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "taskContent",
    label: "任务内容",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "weldSeam",
    label: "接头",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "firstDispatchShift",
    label: "首次派工班制",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "completionTime",
    label: "完工时间",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "completionTeam",
    label: "完工汇报班组",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "participants",
    label: "参与人",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "totalTaskHours",
    label: "任务总工时",
    sortable: true,
    filterable: true,
    width: "150",
  },

  {
    prop: "quotaTaskHours",
    label: "任务定额工时",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "employees",
    label: "员工",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "personalHours",
    label: "个人工时",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "deductHours",
    label: "扣减工时",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "reportedHours",
    label: "已上报工时",
    sortable: true,
    filterable: true,
    width: "150",
  },

  {
    prop: "taskDifficulty",
    label: "任务难度",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "lastSubmitter",
    label: "最后提交人",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "lastSubmitTime",
    label: "最后提交时间",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "taskStatus",
    label: "任务状态",
    sortable: true,
    filterable: true,
    width: "150",
    formatter: (row) => {
      // 0生成，1执行中，2完成  5关闭
      if (row.taskStatus == "0") {
        return "生成";
      } else if (row.taskStatus == "1") {
        return "执行中";
      } else if (row.taskStatus == "2") {
        return "完成";
      } else if (row.taskStatus == "5") {
        return "关闭";
      }
    },
  },
  {
    prop: "calculatedHours",
    label: "计填工时",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "agreedHours",
    label: "商定工时",
    sortable: true,
    filterable: true,
    width: "150",
  },
]);

const closeRow = ref([]);

// 分页参数
const pagination = ref({
  pageNum: 1,
  pageSize: 2000,
  total: 0,
});

// 查询参数
const queryParams = ref({
  pageNum: 1,
  pageSize: 2000,
  endTime: "",
  listNo: "",
  orderNo: "",
  startTime: "",
});

const dateValue = ref([]);
const changeDateTime = () => {
  // console.log("changeDateTime", dateValue.value);
  if (dateValue.value && dateValue.value.length > 0) {
    queryParams.value.startTime = dateValue.value[0];
    queryParams.value.endTime = dateValue.value[1];
  } else {
    queryParams.value.startTime = "";
    queryParams.value.endTime = "";
  }
};

// 当前搜索文本
const currentSearchText = ref("");

const statisticsData = ref({
  taskWorker: "0",
  actualHour: "0",
  nonPreHour: "0",
});

const changeActiveTab = (tab) => {
  activeTab.value = tab;
  //   queryParams.value.groupTag = tab;
  queryParams.value.pageNum = 1;
  //   hasMoreData.value = true;
  //   customTableRef.value?.clearAll();
  //   getList();
  //   getStatisticsData();
};
// 查询班组信息列表
const teamList = ref([]);
const getBzList = async () => {
  try {
    const queryParams = ref({
      teamName: "", // 班组名称
      teamCode: "", // 班组代号
      teamDesc: "", // 班组描述
    });
    const res = await queryList(queryParams);
    if (res.code === 200) {
      teamList.value = res.data;
    }
    // 获取第一个班组
    // if (teamList.value.length > 0) {
    //   selectedWorkTeam.value = teamList.value[0].teamName;
    // }
  } catch (error) {
    console.log(error);
  }
};

// 生命周期钩子
onMounted(() => {
  getList();
  getStatisticsData();
  getBzList();
  // handleClickOutsideContextMenu1();
});

// 获取VD_LOGISTICS_PLAN列表
const getList = async () => {
  try {
    PLANList.value = [];
    progressBar.value?.start();

    const res = await queryWorkHourList(queryParams.value);

    if (res.code === 200) {
      PLANList.value = res.rows;
      originalTableData.value = res.rows;
      pagination.value.total = res.total;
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

const getStatisticsData = async () => {
  const res = await querySummary();
  if (res.code === 200) {
    statisticsData.value = res.data;
  }
};

// 处理搜索
const handleSearch = (value) => {
  //   currentSearchText.value = value || "";
  //   queryParams.value.searchValue = currentSearchText.value;
  //   queryParams.value.pageNum = 1;
  //   hasMoreData.value = true;
  //   customTableRef.value?.clearAll();
  getList();
  //   getStatisticsData();
};

const resetSearch = () => {
  queryParams.value.searchValue = "";
  queryParams.value.team = "";
  dateValue.value = [];
  queryParams.value.startTime = "";
  queryParams.value.endTime = "";
  getList();
};

// 处理清空
const handleClear = () => {
  currentSearchText.value = "";
  queryParams.value.searchValue = currentSearchText.value;
  queryParams.value.pageNum = 1;
  hasMoreData.value = true;
  getList();
};

// 刷新
const handleRefresh = () => {
  // currentSearchText.value = "";
  dateValue.value = [];
  queryParams.value = {
    searchValue: "",
    team: "",
    // groupTag: activeTab.value,
    pageNum: 1,
    pageSize: 2000,
    endTime: "",
    startTime: "",
  };

  hasMoreData.value = true;
  currentRowIndex.value = -1;
  currentPLANId.value = null;
  PLANDetail.value = null;

  if (customTableRef.value) {
    customTableRef.value.clearSelection();
    customTableRef.value?.clearAll();
  }

  if (showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }

  isAddMode.value = false;
  getList();
  getStatisticsData();
};

// 处理行点击
const handleRowClick = (row, rowIndex) => {
  isAddMode.value = false;
  currentRowIndex.value = rowIndex;
  currentPLANId.value = row.planId;

  PLANDetail.value = JSON.parse(JSON.stringify(row));
  editForm.value = {
    ...JSON.parse(JSON.stringify(row)),
  };

  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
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

// 处理需求计划行点击
const handlePlanRowClick = (row) => {
  // 点击清单号时切换到建账登记区域并显示对应数据
  // if (event.target.classList.contains("list-number-link")) {
  //   this.selectedPlan = row;
  //   this.activeTab = "registration";
  //   this.loadRegistrationData(row.listNumber);
  // }
  if (event.target.classList.contains("sort-number-link")) {
    // 排序码循环变化
    row.sortOrder = row.sortOrder == 1 ? 3 : row.sortOrder - 1;
    // row.sortOrder = "3";
    updateSort(row);
  }
};
const updateSort = async (row) => {
  // console.log(row, prop, newValue, "1111111111111111");
  closeRow.value = row;
  try {
    progressBar.value?.start();
    const updateData = {
      planId: row.planId,
      sortOrder: row.sortOrder,
    };
    const res = await updateSortOrder(updateData);
    if (res.code === 200) {
      ElMessage.success("更新成功");
      // getList();
    }
  } catch (error) {
    console.error("表格编辑更新失败:", error);
    ElMessage.error("更新失败，请重试");
  } finally {
    progressBar.value?.complete();
  }
};

// 处理单元格编辑更新
const handleCellUpdate = async (updateData) => {
  const { row, prop, newValue } = updateData;
  row[prop] = newValue;
  // console.log(row, prop, newValue, "1111111111111111");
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
    if (closeRow.value?.id) {
      const check = PLANList.value.findIndex(
        (ele) => ele.id == closeRow.value.id
      );
      if (check != -1) {
        customTableRef.value.setCurrentRow(PLANList.value[check]);
      } else {
        customTableRef.value.setCurrentRow(PLANList.value[0]);
      }
    } else {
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
</style>
