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
              :searchInputValue="currentSearchText"
              @search="handleSearch"
              @icon-click="handleIconClick"
              @clear="handleClear"
              class="custom-header"
            >
              <template #after-search-button>
                &nbsp;&nbsp;
                <div
                  style="display: flex; align-items: center; margin-left: 8px"
                >
                  <el-button
                    type="primary"
                    class="preset-shift-btn"
                    @click="importDatas"
                    >同步SAP</el-button
                  >
                  <el-button
                    type="primary"
                    class="preset-shift-btn"
                    @click="exportFile"
                    >导出</el-button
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
          <div
            class="table-container"
            ref="tableContainerRef"
            @scroll="handleTableScroll"
          >
            <CustomTable
              ref="customTableRef"
              :data="PLANList"
              :columns="activeTab == '2' ? tableColumnsHistory : tableColumns"
              :loading="loading"
              :height="tableHeight"
              :row-draggable="true"
              @column-change="handleColumnChange"
              @cell-update="handleCellUpdate"
              @sort-change="handleSortChange"
              @row-contextmenu="handleRightClickOperation"
              @cell-contextmenu="handleRightClickOperation"
              class="overflow-hidden"
            >
              <!-- 自定义操作列 -->
              <template #action="{ row }">
                <el-popover class="box-item" placement="left" width="320">
                  <template #reference>
                    <el-icon><InfoFilled /></el-icon>
                  </template>
                  <template #default>
                    <pre>{{ row.updateLog }}</pre>
                  </template>
                </el-popover>
              </template>
              <template #index="{ row, $index }">
                {{ $index + 1 }}
              </template>
              <template #planStatus="{ row }">
                <span
                  style="
                    background-color: white;
                    padding: 4px;
                    border-radius: 4px;
                  "
                  v-if="row.planStatus == 0"
                  >未投</span
                >
                <span
                  style="
                    background-color: deepskyblue;
                    padding: 4px;
                    border-radius: 4px;
                  "
                  v-if="row.planStatus == 1"
                  >已投</span
                >
                <span
                  style="
                    background-color: deepskyblue;
                    padding: 4px;
                    border-radius: 4px;
                  "
                  v-if="row.planStatus == 2"
                  >已投</span
                >
                <span
                  style="
                    background-color: yellow;
                    padding: 4px;
                    border-radius: 4px;
                  "
                  v-if="row.planStatus == 3"
                  >暂停</span
                >
                <span
                  style="
                    background-color: lightgreen;
                    padding: 4px;
                    border-radius: 4px;
                  "
                  v-if="row.planStatus == 4"
                  >完成</span
                >
                <span
                  style="
                    background-color: darkgreen;
                    padding: 4px;
                    border-radius: 4px;
                  "
                  v-if="row.planStatus == 5"
                  >关闭</span
                >
              </template>
              <template #sortOrder="{ row }">
                <div
                  class="sort-number-link"
                  style="border-radius: 3px"
                  @click="handlePlanRowClick(row)"
                >
                  {{ row.sortOrder }}
                </div>
              </template>
              <template #planNotes="{ row, $index }">
                <div>
                  <div v-if="postionIndex === $index">
                    <el-input
                      v-model="originalValue"
                      size="small"
                      clearable
                      @blur="handleInputBlur(row, $index)"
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
                      :title="row.planNotes"
                      >{{ row.planNotes }}</span
                    >
                    <!-- <i class="el-icon-edit"></i> -->
                    <el-icon
                      @click="handleCellClick($index, row)"
                      style="cursor: pointer"
                      :size="20"
                      ><Edit
                    /></el-icon>
                  </div>
                </div>
              </template>
              <template #orderNumber="{ row, $index }">
                <span v-if="row.modifyAddFlag == 2">*</span>
                <span v-if="row.modifyAddFlag == 1">+</span>
                {{ row.orderNumber }}
              </template>
            </CustomTable>
            <!-- 底部加载中状态 -->
            <div class="loading-more" v-show="isLoading">
              <span class="loading-icon"></span>
              <span>加载中...</span>
            </div>
          </div>

          <!-- 右键菜单操作 -->
          <div
            v-show="showContextOperate"
            class="context-menu"
            id="context-menu"
            :style="{
              top: contextMenuPosition.y + 'px',
              left: contextMenuPosition.x + 'px',
            }"
          >
            <div
              v-if="contextMenuRow?.planStatus == 0"
              class="context-menu-item"
              @click="changePlanStatus(contextMenuRow, '1')"
            >
              投产
            </div>
            <div
              v-if="contextMenuRow?.planStatus == 1"
              class="context-menu-item"
              @click="changePlanStatus(contextMenuRow, '0')"
            >
              撤销投产
            </div>
            <div
              v-if="
                contextMenuRow?.planStatus == 1 ||
                contextMenuRow?.planStatus == 2
              "
              class="context-menu-item"
              @click="changePlanStatus(contextMenuRow, '3')"
            >
              暂停
            </div>
            <div
              v-if="contextMenuRow?.planStatus == 3"
              class="context-menu-item"
              @click="changePlanStatus(contextMenuRow, 'below')"
            >
              撤销暂停
            </div>
            <div
              v-if="contextMenuRow?.planStatus < 4"
              class="context-menu-item"
              @click="changePlanStatus(contextMenuRow, '4')"
            >
              确认完成
            </div>
            <div
              v-if="contextMenuRow?.planStatus == 4"
              class="context-menu-item"
              @click="changePlanStatus(contextMenuRow, 'below')"
            >
              撤销完成
            </div>
            <!--强制关闭需弹框确认-->
            <div
              v-if="contextMenuRow?.planStatus < 4"
              class="context-menu-item"
              @click="changePlanStatus(contextMenuRow, '5')"
            >
              强制关闭
            </div>
            <div
              v-if="contextMenuRow?.planStatus == 5"
              class="context-menu-item"
              @click="changePlanStatus(contextMenuRow, 'below')"
            >
              撤销强制关闭
            </div>
          </div>

          <!-- 數據統計-->
          <div class="data-statistics">
            <div class="statistics-item">
              <span class="statistics-label">本月应出产/已完成计划部件数:</span>
              <span class="statistics-value"
                >{{ statisticsData?.planPartsCount }} /
                <span style="color: darkgreen">{{
                  statisticsData?.cmPartsCount
                }}</span></span
              >
            </div>
            <div class="statistics-item">
              <span class="statistics-label">本月应出产/已完成总吨位数:</span>
              <span class="statistics-value"
                >{{ statisticsData?.planTonnage }} /
                <span style="color: darkgreen">{{
                  statisticsData?.completedTonnage
                }}</span></span
              >
            </div>
          </div>
        </template>
      </GridLayout>

      <!-- 进度条 -->
      <ProgressBar ref="progressBar" />

      <el-dialog
        v-model="dialogVisible"
        width="30%"
        top="30%"
        :before-close="handleClose"
        style="background-color: aliceblue"
      >
        <el-input
          v-model="dialogInput"
          style="margin: 10px 0"
          placeholder="请输入强制关闭原因"
        ></el-input>

        <span slot="footer" class="dialog-footer">
          <el-button @click="handleClose">取 消</el-button>
          <el-button type="primary" @click="submitChangeStatus"
            >确 定</el-button
          >
        </span>
      </el-dialog>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import PageHeader from "@/components/PageHeader/index.vue";
// import CustomTable from "@/views/productionplan/teamhomeworkplan/CustomTableN.vue";
import CustomTable from "@/views/taskExecution/reportingWorkInspection/CustomTable.vue";
import ProgressBar from "@/components/ProgressBar/index.vue";
import GridLayout from "@/components/GridLayout/index.vue";
import {
  listPLAN,
  getPLAN,
  delPLAN,
  addPLAN,
  updatePLAN,
  getStatistics,
  updatestatus,
  updateNote,
  updateSortOrder,
  statusCancel,
  importData,
} from "@/api/workshop/PLAN";
import { ElMessage } from "element-plus";
import { useRouter } from "vue-router";
import { toRaw } from "vue";

// 路由
const router = useRouter();
const { proxy } = getCurrentInstance();

const dialogVisible = ref(false);
const dialogInput = ref("");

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

const filterState = (cellValue) => {
  if (cellValue == 0) {
    return '<span style="background-color: white;padding: 4px;border-radius: 4px">未投</span>';
  } else if (cellValue == 1) {
    return '<span style="background-color: deepskyblue;padding: 4px;border-radius: 4px">已投</span>';
  } else if (cellValue == 2) {
    return '<span style="background-color: deepskyblue;padding: 4px;border-radius: 4px">已投</span>';
  } else if (cellValue == 3) {
    return '<span style="background-color: yellow;padding: 4px;border-radius: 4px">暂停</span>';
  } else if (cellValue == 4) {
    return '<span style="background-color: lightgreen;padding: 4px;border-radius: 4px">完成</span>';
  } else if (cellValue == 5) {
    return '<span style="background-color: darkgreen;padding: 4px;border-radius: 4px">关闭</span>';
  } else {
    return "";
  }
};
const filterOrderNumber = (row) => {
  if (row.modifyAddFlag == 1) {
    return "+" + row.orderNumber;
  } else if (row.modifyAddFlag == 2) {
    return "*" + row.orderNumber;
  } else {
    return row.orderNumber;
  }
};

// 表格列配置
const tableColumns = ref([
  {
    prop: "index",
    slot: "index",
    label: "序",
    width: 50,
    fixed: "left",
  },
  {
    prop: "sortOrder",
    label: "排序",
    width: 150,
    sortable: true,
    filterable: true,
    slot: "sortOrder",
    fixed: "left",
  },
  {
    prop: "orderNumber",
    label: "令号",
    width: 150,
    sortable: true,
    filterable: true,
    fixed: "left",
    slot: "orderNumber",
    formatter: (row, column, cellValue) => filterOrderNumber(row),
  },
  {
    prop: "billNumber",
    label: "清单号",
    width: 200,
    sortable: true,
    fixed: "left",
    filterable: true,
  },
  {
    prop: "planStatus",
    label: "状态",
    width: 120,
    fixed: "left",
    slot: "planStatus",
    sortable: true,
    filterable: true,
  },
  {
    prop: "planNotes",
    label: "计划员备注",
    slot: "planNotes",
    width: 250,
    editable: true,
    sortable: true,
    filterable: true,
  },
  {
    prop: "projectName",
    label: "项目名称",
    width: 220,
    sortable: true,
    filterable: true,
  },
  {
    prop: "componentName",
    label: "部件名称",
    width: 220,
    sortable: true,
    filterable: true,
  },
  {
    prop: "tonnage",
    label: "吨位",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    prop: "planCategory",
    label: "主/辅",
    width: 200,
    sortable: true,
    filterable: true,
  },
  {
    prop: "deliveryDate",
    label: "SAP交期",
    width: 200,
    sortable: true,
    filterable: true,
  },
  {
    prop: "planType",
    label: "计划类型",
    width: 200,
    sortable: true,
    filterable: true,
  },

  {
    prop: "saporderNum",
    label: "SAP生产订单号",
    width: 250,
    sortable: true,
    filterable: true,
  },
  // { type: "action", prop: "action", label: "日志", width: 120 },
  { prop: "action", label: "日志", width: 120, slot: "action" },
]);

// 表格列配置
const tableColumnsHistory = ref([
  {
    prop: "index",
    slot: "index",
    label: "序",
    width: 50,
    fixed: "left",
  },
  {
    prop: "sortOrder",
    label: "排序",
    width: 150,
    sortable: true,
    filterable: true,
    slot: "sortOrder",
    fixed: "left",
  },
  {
    prop: "orderNumber",
    label: "令号",
    width: 150,
    sortable: true,
    filterable: true,
    fixed: "left",
    slot: "orderNumber",
    formatter: (row, column, cellValue) => filterOrderNumber(row),
  },
  {
    prop: "billNumber",
    label: "清单号",
    width: 200,
    sortable: true,
    fixed: "left",
    filterable: true,
  },
  {
    prop: "planStatus",
    label: "状态",
    width: 150,
    fixed: "left",
    slot: "planStatus",
    sortable: true,
    filterable: true,
  },
  {
    prop: "projectName",
    label: "项目名称",
    width: 220,
    sortable: true,
    filterable: true,
  },
  {
    prop: "componentName",
    label: "部件名称",
    width: 220,
    sortable: true,
    filterable: true,
  },
  {
    prop: "tonnage",
    label: "吨位",
    width: 150,
    sortable: true,
    filterable: true,
  },
  {
    prop: "planCategory",
    label: "主/辅",
    width: 200,
    sortable: true,
    filterable: true,
  },
  {
    prop: "deliveryDate",
    label: "SAP交期",
    width: 250,
    sortable: true,
    filterable: true,
  },
  {
    prop: "planType",
    label: "计划类型",
    width: 220,
    sortable: true,
    filterable: true,
  },
  {
    prop: "planNotes",
    label: "计划员备注",
    width: 220,
    sortable: true,
    filterable: true,
  },
  {
    prop: "SAPOrderNum",
    label: "SAP生产订单号",
    width: 250,
    sortable: true,
    filterable: true,
  },

  { prop: "action", label: "日志", width: 80, slot: "action" },
]);

// 分页参数
const pagination = ref({
  pageNum: 1,
  pageSize: 2000,
  total: 0,
});

// 查询参数
const queryParams = ref({
  billNumber: null,
  orderNumber: null,
  componentName: null,
  tonnage: null,
  planCategory: null,
  deliveryDate: null,
  // planType: '2',
  sortOrder: null,
  // planStatus: '1',
  planNotes: null,
  SAPOrderNum: null,
  updateBy: null,
  updateTime: null,
  updateLog: null,
  groupTag: activeTab.value,
  pageNum: 1,
  pageSize: 2000,
});

const showContextOperate = ref(false);
const contextMenuPosition = ref({ x: 0, y: 0 });
const contextMenuRow = ref(null);
const contextMenuRowIndex = ref(null);

// 当前搜索文本
const currentSearchText = ref("");

const tabList = ref([
  {
    name: "当前计划",
    value: "0",
  },
  {
    name: "协作计划",
    value: "1",
  },
  {
    name: "历史计划",
    value: "2",
  },
]);

const changeActiveTab = (tab) => {
  activeTab.value = tab;
  queryParams.value.groupTag = tab;
  queryParams.value.pageNum = 1;
  hasMoreData.value = true;
  // customTableRef.value?.clearAll();
  getList();
  getStatisticsData();
};

// 生命周期钩子
onMounted(() => {
  getList();
  getStatisticsData();
  // handleClickOutsideContextMenu1();
});

const exportFile = async () => {
  try {
    progressBar.value?.start();
    proxy.download(
      "/workshop/PLAN/export",
      {
        ...queryParams.value,
      },
      `planF_${new Date().getTime()}.xlsx`
    );
    // const res = await listPLAN(queryParams.value);
  } catch (error) {
    console.error("导出接口:", error);
  } finally {
    progressBar.value?.complete();
  }
};

// 同步计划
const importDatas = async () => {
  try {
    progressBar.value?.start();
    const res = await importData();
    if (res.code == 200) {
      ElMessage.success("同步成功");
      getList();
    }
  } catch (error) {
    console.error("导出接口:", error);
  } finally {
    progressBar.value?.complete();
  }
};

// 修改计划状态
const changePlanStatus = async (row, state) => {
  closeRow.value = row;
  if (state == "5") {
    // 强制关闭
    dialogVisible.value = true;
  } else if (state == "below") {
    // 撤销接口
    const res = await statusCancel({
      planId: row.planId,
      planStatus: row.planStatus,
      isRevoke: "1",
    });
    if (res.code == 200) {
      getList();
    }
  } else {
    // 状态更新接口
    const res = await updatestatus({
      planId: row.planId,
      planStatus: state,
      planStatusA: row.planStatus,
    });
    if (res.code == 200) {
      getList();
    }
  }
};

// 关闭弹框
const handleClose = () => {
  dialogVisible.value = false;
  dialogInput.value = "";
  // closeRow.value = null;
};

// 提交强制关闭的原因 contextMenuRow
const closeRow = ref();
const submitChangeStatus = async () => {
  if (dialogInput.value) {
    // forceClose
    const res = await updatestatus({
      planId: closeRow.value.planId,
      planStatus: "5",
      forceClose: dialogInput.value,
      planStatusA: closeRow.value.planStatus,
    });
    if (res.code == 200) {
      getList();
      handleClose();
    }
  } else {
    return ElMessage.warning("请输入关闭原因");
  }
  // dialogVisible.value = false;
};

// 获取  getStatistics,
const statisticsData = ref();
const getStatisticsData = async () => {
  try {
    const res = await getStatistics();
    if (res.code == 200) {
      statisticsData.value = res.data;
    }
  } catch (error) {
    console.error("获取数据失败:", error);
  }
};

// 获取VD_LOGISTICS_PLAN列表
const getList = async () => {
  try {
    // PLANList.value = [];
    progressBar.value?.start();

    const res = await listPLAN(queryParams.value);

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

// 处理搜索
const handleSearch = (value) => {
  currentSearchText.value = value || "";
  queryParams.value.searchValue = currentSearchText.value;
  queryParams.value.pageNum = 1;
  hasMoreData.value = true;
  // customTableRef.value?.clearAll();
  getList();
  getStatisticsData();
};

// 处理清空
const handleClear = () => {
  currentSearchText.value = "";
  queryParams.value.searchValue = currentSearchText.value;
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
  // currentSearchText.value = "";
  queryParams.value = {
    billNumber: null,
    orderNumber: null,
    componentName: null,
    tonnage: null,
    planCategory: null,
    deliveryDate: null,
    // planType: '2',
    sortOrder: null,
    // planStatus: '1',
    planNotes: null,
    SAPOrderNum: null,
    updateBy: null,
    updateTime: null,
    updateLog: null,
    searchValue: currentSearchText.value,
    groupTag: activeTab.value,
    pageNum: 1,
    pageSize: 2000,
  };

  hasMoreData.value = true;
  currentRowIndex.value = -1;
  currentPLANId.value = null;
  PLANDetail.value = null;

  if (customTableRef.value) {
    customTableRef.value.clearSelection();
    // customTableRef.value?.clearAll();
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

const postionIndex = ref(null); // 修改的第几行
const originalValue = ref(); // 更改的值
const editingValue = ref();
const handleCellClick = (index, row) => {
  postionIndex.value = index;
  originalValue.value = row.planNotes;
  editingValue.value = row.planNotes;
};

const cancelEdit = () => {
  postionIndex.value = null;
};

// 输入框失回车
const handleInputBlur = async (row, rowIndex, prop) => {
  // 这里可以添加验证逻辑
  if (originalValue.value !== row.planNotes) {
    row.planNotes = originalValue.value;
  }
  // const updateData = {
  //   planId: row.planId,
  // };

  const updateData = {
    planId: row.planId,
    planNotes: originalValue.value,
  };

  const res = await updateNote(updateData);
  if (res.code == 200) {
    ElMessage.success("修改成功");
    // 退出编辑状态
    cancelEdit();
  }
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

// const handleFilterChange = (data) => {
//   console.log(data, "111111111111");
// };

// 处理列表右键点击操作
const handleRightClickOperation = (row, rowIndex, position, event) => {
  // debugger
  // 设置右键菜单位置
  contextMenuPosition.value = toRaw(position);
  // 记录当前右键点击的行
  contextMenuRow.value = toRaw(row);
  contextMenuRowIndex.value = rowIndex;
  // 显示右键菜单
  showContextOperate.value = true;
  // 使用 nextTick 确保 DOM 更新完成后再添加监听
  nextTick(() => {
    // 添加事件监听（使用捕获阶段）
    document.addEventListener("click", handleClickOutsideContextMenu1, true);
  });
};

// 点击外部区域关闭右键菜单
const handleClickOutsideContextMenu1 = (event) => {
  showContextOperate.value = false;
  document.removeEventListener("click", handleClickOutsideContextMenu1, true);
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

const handlePlanCellClick = (row, column, event) => {
  console.log("单元格点击事件 11111111111", { row, column, event });
  if (
    event &&
    event.target &&
    event.target.classList.contains("priority-button")
  ) {
    row.sortOrder = row.sortOrder == 1 ? 3 : row.sortOrder - 1;
    updateSort(row);
    return;
  }
};

const handleSortCode = async (row) => {
  row.sortOrder = row.sortOrder == 1 ? 3 : row.sortOrder - 1;
  updateSort(row);
};
// 处理单元格编辑更新
const handleCellUpdate = async (updateData) => {
  const { row, prop, newValue } = updateData;
  row[prop] = newValue;
  // console.log(row, prop, newValue, "1111111111111111");
  console.log("点击了排序按钮2222222222222");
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
    if (closeRow.value?.planId) {
      const check = PLANList.value.findIndex(
        (ele) => ele.planId == closeRow.value.planId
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

// 处理分配
const handleAssign = (row) => {
  console.log("分配操作:", row);
};
</script>

<style lang="scss" scoped>
@import "@/styles/panel-form.scss";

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
//.table-container{
//  position: relative;
//  box-sizing: border-box;
//  margin-bottom: 80px;
//}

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
  z-index: 4;
  .statistics-item {
    margin-right: 40px;
  }
}
// 右键菜单样式
.context-menu {
  position: fixed;
  min-width: 150px;
  background: white;
  border-radius: 4px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  overflow: hidden;
  z-index: 3000;

  .context-menu-item {
    padding: 10px 15px;
    cursor: pointer;
    color: #272f38;
    transition: background-color 0.2s;

    &:hover {
      background-color: #f5f5f5;
      color: #00558d;
    }
  }
}

.priority-button {
  width: 32px;
  height: 32px;
  line-height: 32px;
  text-align: center;
  background-color: #469cd5;
  color: #ffffff;
  border-radius: 4px;
  margin: 0 auto;
  cursor: pointer;
  font-weight: bold;
  border: none;
  box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
    -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
  transition: all 0.2s ease;

  &:hover {
    background-color: #3a8ac0;
    color: #ffffff;
  }

  &:active {
    background-color: #2a7ab0;
    transform: scale(0.95);
    box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
      -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
  }
}
// :deep(.header-cell .fixed-right) {
//   background: inherit;
//   box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
//     4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
//     -4px -4px 10px 0px rgba(59, 68, 81, 0.5),
//     6px 6px 10px 0px rgba(0, 0, 0, 0.5);
// }
// :deep(.table-cell .fixed-right) {
//   background: inherit;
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
</style>
