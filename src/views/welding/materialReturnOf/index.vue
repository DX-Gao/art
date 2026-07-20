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
                <div
                  style="display: flex; align-items: center; margin-left: 8px"
                >
                  <el-button
                    type="primary"
                    class="preset-shift-btn"
                    @click="swipeCard"
                    >刷卡退料</el-button
                  >
                  <div style="margin-right: 16px; min-width: 70px">
                    当前: {{ wipeCardUser }}
                  </div>
                  <el-button
                    type="primary"
                    class="preset-shift-btn"
                    @click="exitCurrent"
                    >退出</el-button
                  >
                </div>
              </template>
            </PageHeader>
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
              :columns="tableColumns"
              :loading="loading"
              :height="tableHeight"
              :showSelection="false"
              :showTotalCount="true"
              :contextMenuType="'operate'"
              :inputType="'number'"
              @load-more="loadMoreData"
              @column-change="handleColumnChange"
              @cell-update="handleCellUpdate"
              @sort-change="handleSortChange"
              @right-click-operation="handleRightClickOperation"
              @row-click="(row, event) => handlePlanRowClick(row, event)"
            >
              <!-- 自定义操作列 -->
              <template #action="{ row }">
                <el-button
                  type="primary"
                  class="el-icon-info"
                  :disabled="row.canOut == '1'"
                  @click="returnOf(row)"
                  >退料</el-button
                >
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

      <!-- 进度条 -->
      <ProgressBar ref="progressBar" />
    </div>
    <el-dialog
      v-model="dialogVisible"
      width="400px"
      :before-close="handleClose"
      append-to-body
      style="background-color: #1d1e1f"
    >
      <div>
        <div class="dialog-des">请员工刷卡进入</div>
        <el-input v-model="userName"></el-input>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="closeDialog" class="dialog-btn cancel-btn"
            >取 消</el-button
          >
          <el-button
            type="primary"
            @click="submitUser"
            class="dialog-btn confirm-btn"
            >确 定</el-button
          >
        </div>
      </template>
    </el-dialog>
    <el-dialog
      title="退还信息"
      append-to-body
      v-model="rejectInfoDialog"
      @close="closeRejectInfoDialog"
      width="1000px"
      style="background-color: #1d1e1f"
    >
      <div>
        <div style="height: 200px">
          <el-table height="100%" :data="rejectInfoTableData">
            <el-table-column label="物料编号" prop="matnr"> </el-table-column>
            <el-table-column label="物料描述" prop="maktx"> </el-table-column>
            <el-table-column label="批次号" prop="charg"> </el-table-column>
            <el-table-column label="货位" prop="materialLocation">
            </el-table-column>
            <el-table-column label="领出数量" prop="quantity">
            </el-table-column>
            <el-table-column label="预留行号" prop="rsPos"> </el-table-column>
          </el-table>
        </div>
        <div>
          <el-form
            :model="rejectInfoForm"
            ref="rejectInfoFormRef"
            label-width="100px"
            style="
              display: flex;
              justify-content: space-between;
              flex-wrap: wrap;
            "
          >
            <el-row>
              <el-col :span="12">
                <el-form-item label="退还数量:" prop="returnCount">
                  <!-- <el-input
                v-model="rejectInfoForm.returnCount"
                type="number"
                style="width: 300px"
              ></el-input> -->
                  <el-input-number
                    v-model="rejectInfoForm.returnCount"
                    :precision="2"
                    :step="0.1"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="退还根数:">
                  <!-- <el-input
                v-model="rejectInfoForm.returnRootsCount"
                @input="checkPositiveInteger('returnRootsCount')"
                type="number"
                style="width: 300px"
              ></el-input> -->
                  <el-input-number
                    v-model="rejectInfoForm.returnRootsCount"
                    :precision="2"
                    :step="0.1"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="退还焊条头:" style="margin-top: 10px">
                  <!-- <el-input
                v-model="rejectInfoForm.returnElectrode"
                @input="checkPositiveInteger('returnElectrode')"
                type="number"
                style="width: 300px"
              ></el-input> -->
                  <el-input-number
                    v-model="rejectInfoForm.returnElectrode"
                    :precision="2"
                    :step="0.1"
                    style="width: 300px"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="退还备注:" style="margin-top: 10px">
                  <textarea
                    v-model="rejectInfoForm.returnRemark"
                    style="width: 100%"
                    :rows="3"
                  ></textarea>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
          <div style="width: 100%; text-align: center; margin-top: 20px">
            <el-button
              @click="confirmReturn"
              style="
                background-color: #f67c2a;
                border: 1px solid #f67c2a;
                color: #fff;
              "
              >确定退还</el-button
            >
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import PageHeader from "@/components/PageHeader/index.vue";
import CustomTable from "/src/views/productionplan/teamhomeworkplan/CustomTableN.vue";
import ProgressBar from "@/components/ProgressBar/index.vue";
import GridLayout from "@/components/GridLayout/index.vue";
import {
  delPLAN,
  addPLAN,
  updatePLAN,
  updatestatus,
  updateNote,
  updateSortOrder,
} from "@/api/workshop/PLAN";

import { login } from "/src/api/taskExecution/reportingWorkInspection.js";
import { ElMessage } from "element-plus";
import { getLists, outConfirm } from "@/api/welding/returnRecord";
import { useRouter } from "vue-router";
import { toRaw } from "vue";

// 路由
const router = useRouter();
const { proxy } = getCurrentInstance();

const dialogVisible = ref(true);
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

// 刷卡人姓名
const wipeCardUser = ref("");
// 刷卡人id
const workerId = ref("");
const userName = ref("");

// 退还弹框
const rejectInfoDialog = ref(false);
const rejectInfoTableData = ref([]);
const rejectInfoForm = ref({
  returnCount: null,
  returnRootsCount: 0,
  returnElectrode: 0,
  returnRemark: "",
});

// 标签页配置
const activeTab = ref("0");
const tabList = ref([
  { name: "一栏", value: "0" },
  { name: "混合", value: "1" },
]);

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

// 表单数据
const editForm = ref({
  billNumber: null,
  orderNumber: null,
  partName: null,
  tonnage: null,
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
  {
    prop: "action",
    label: "操作",
    width: 120,
    slot: "action",
  },
  {
    prop: "billNumber",
    label: "清单号",
    width: 180,
    sortable: true,
    filterable: true,
  },
  {
    prop: "orderNumber",
    label: "令号",
    width: 140,
    sortable: true,
    filterable: true,
  },
  {
    prop: "matnr",
    label: "物料编号",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    prop: "maktx",
    label: "物料描述",
    width: 350,
    sortable: true,
    filterable: true,
  },
  {
    prop: "charg",
    label: "批次号",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    prop: "charg",
    label: "检验编码",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    prop: "operationType",
    label: "类型",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    prop: "quantity",
    label: "领料数量",
    width: 100,
    sortable: true,
    filterable: true,
  },
  {
    prop: "erfme",
    label: "单位",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    prop: "materialLocation",
    label: "货位",
    width: 120,
    sortable: true,
    filterable: true,
  },
  // {
  //   prop: "createUserName",
  //   label: "领退人",
  //   width: 120,
  //   sortable: true,
  //   filterable: true,
  // },
  {
    prop: "adminUserName",
    label: "库管员",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    prop: "outQuantity",
    label: "领出根数",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    prop: "outRemarks",
    label: "领出备注",
    width: 120,
    sortable: true,
    filterable: true,
  },

  {
    prop: "teamTaskNumber",
    label: "班组任务编号",
    width: 120,
    sortable: true,
    filterable: true,
  },
  // {
  //   prop: "outsourceNo",
  //   label: "外协记录编号",
  //   width: 120,
  //   sortable: true,
  //   filterable: true,
  // },
  // {
  //   prop: "otherNo",
  //   label: "其他编号",
  //   width: 120,
  //   sortable: true,
  //   filterable: true,
  // },
  {
    prop: "prOrderNum",
    label: "生产订单号",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    prop: "rsNum",
    label: "预留号",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    prop: "rsPos",
    label: "预留行号",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    prop: "isPosted",
    label: "是否过账",
    width: 120,
    sortable: true,
    filterable: true,
    formatter: (row, column, cellValue, rowwIndex) => {
      if (row.isPosted == 1) {
        return "是";
      } else if (row.isPosted == 0) {
        return "否";
      }
    },
  },
  {
    prop: "postDate",
    label: "发生日期时间",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    prop: "latestPostingDatetime",
    label: "最新过账日期时间",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    prop: "operationDataType",
    label: "操作类型",
    width: 120,
    sortable: true,
    filterable: true,
    formatter: (row) => {
      if (row.operationDataType == 1) {
        return "作业任务";
      } else if (row.operationDataType == 2) {
        return "外协发出";
      } else if (row.operationDataType == 3) {
        return "其他";
      }
    },
  },
  {
    prop: "operationWeldHead",
    label: "领退焊条头",
    width: 120,
    sortable: true,
    filterable: true,
  },
]);

// 分页参数
const pagination = ref({
  pageNum: 1,
  pageSize: 20,
  total: 0,
});

// 查询参数
const queryParams = ref({
  operationType: "1",
  searchValue: "",
  pageNum: 1,
  pageSize: 20,
});

const showContextOperate = ref(false);
const contextMenuPosition = ref({ x: 0, y: 0 });
const contextMenuRow = ref(null);
const contextMenuRowIndex = ref(null);

// 当前搜索文本
const currentSearchText = ref("");

// 生命周期钩子
onMounted(() => {
  getList();
});

// 关闭弹框
const closeDialog = () => {
  dialogVisible.value = false;
  userName.value = "";
};

// 刷卡领料弹框
const swipeCard = () => {
  dialogVisible.value = true;
};

const closeRejectInfoDialog = () => {
  rejectInfoDialog.value = false;
  rejectInfoTableData.value = [];
  rejectInfoForm.value = {
    returnCount: 0,
    returnRootsCount: 0,
    returnElectrode: 0,
    returnRemark: "",
  };
};

// 确认领出
const confirmReturn = async () => {
  const row = rejectInfoTableData.value[0];
  const data = {
    matnr: row.matnr, // 物料编码
    maktx: row.maktx, // 物料描述
    backNum: rejectInfoForm.value.returnCount, // 退还数量
    rsPos: row.rsPos, // 预留行号
    workerId: workerId.value, // 刷卡登录人
    charg: row.charg, // 批次
    backRsNum: rejectInfoForm.value.returnRootsCount, // 退还根数
    backWeldHead: rejectInfoForm.value.returnElectrode, // 退还焊条头
    remark: rejectInfoForm.value.returnRemark, // 退还备注
    id: row.id,

    billNumber: row.billNumber, //领料单号
    orderNumber: row.orderNumber, //订单号
    materialDesc: row.materialDesc, //物料描述
    teamTaskNumber: row.teamTaskNumber, //班组任务编号

    inOutId: row.inoutId, // 出入库id
    rsnum: row.rsNum, // 预留号
    aufnr: row.prOrderNum, // 生产订单号
    meins: row.erfme, // 单位
    bwart: "262", // “领退类型” 发：261  退：262
    lgort: "H600", // 库存地点
    sortf: row.sortf, // 领料车间  “06” 或者  ‘08’
    usnam: "ABAP05", // 库管员 SAP账号
    zhcno: "ZTEST0003", // 领料单号
  };
  const res = await outConfirm(data);
  if (res.code == 200) {
    ElMessage.success("退料成功");
    closeRejectInfoDialog();
    getList();
  }
};

// 确认
// 确认
const submitUser = async () => {
  // 如果卡号为空，提示，返回
  if (!userName.value) {
    ElMessageBox.alert("卡号不能为空!", "提示", {
      confirmButtonText: "确定",
    });
    return;
  }

  // 如果卡号不为空，调用后端接口获取用户名
  const params = {
    workerId: userName.value,
    searchValue: queryParams.value.searchValue,
  };
  const res = await login(params);
  if (res.code === 200) {
    wipeCardUser.value = res.data.workerName;
    workerId.value = res.data.workerId;
    // 根据登录用户名获取登录用户的所有任务
    queryParams.value.workerId = workerId.value;
    await getList();
    // 确保 DOM 更新完成
    await nextTick();
    closeDialog();
  } else {
    ElMessage.error("登录失败！失败原因：", res.msg);
    return;
  }
};

const exitCurrent = () => {
  wipeCardUser.value = "";
  workerId.value = "";
  queryParams.value.workerId = workerId.value;
  changeTab.value = false;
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
const returnOf = (row) => {
  if (wipeCardUser.value) {
    rejectInfoDialog.value = true;
    rejectInfoTableData.value = [row];
  } else {
    swipeCard();
  }

  console.log(row, "1111");
};

// 获取VD_LOGISTICS_PLAN列表
const getList = async () => {
  try {
    // PLANList.value = [];
    progressBar.value?.start();
    const res = await getLists(queryParams.value);
    if (res.code === 200) {
      PLANList.value = res.rows;
      // originalTableData.value = PLANList.value;
      pagination.value.total = res.total;
      closeRow.value = PLANList.value[0];
      setTimeout(() => {
        // 初始化时加载第一条数据作为默认详情数据
        firstRowHighLight();
      }, 200);
    }
  } catch (error) {
    console.error("获取列表失败:", error);
  } finally {
    progressBar.value?.complete();
    loading.value = false;
  }
  // firstRowHighLight();
};

// 处理搜索
const handleSearch = (value) => {
  currentSearchText.value = value || "";
  queryParams.value.searchValue = currentSearchText.value;
  queryParams.value.pageNum = 1;
  hasMoreData.value = true;
  PLANList.value = [];
  getList();
};

// 处理清空
const handleClear = () => {
  currentSearchText.value = "";
  queryParams.value.searchValue = currentSearchText.value;
  pageHeaderRef.value.clearSearchInput();
  queryParams.value.pageNum = 1;
  hasMoreData.value = true;
  PLANList.value = [];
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
    tonnage: null,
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
    searchValue: null,
    operationType: "2",
    pageNum: 1,
    pageSize: 20,
  };

  hasMoreData.value = true;
  currentRowIndex.value = -1;
  currentPLANId.value = null;
  PLANDetail.value = null;
  PLANList.value = [];

  if (customTableRef.value) {
    customTableRef.value.clearSelection();
  }

  if (showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }

  isAddMode.value = false;
  getList();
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
const handlePlanRowClick = (row, column) => {
  console.log(column, "column");
  if (column === 9) {
    returnOf(row);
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

// 加载更多数据
const loadMoreData = () => {
  // 检查是否已加载所有数据
  if (PLANList.value.length >= pagination.value.total) {
    ElMessage.info("已加载所有数据");
    return;
  }

  loading.value = true;
  //   currentPage.value++;
  queryParams.value.pageNum++;
  getList();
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
.dialog-des {
  font-size: 16px;
  //   background-color: #3f444d;
  border-color: transparent;
  color: #ffffff;
  margin: 0 0 8px 0; // 保留或根据需要调整
  border-radius: 8px;
  //   box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
  //     -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
  //     2px 2px 4px 0px rgba(0, 0, 0, 0.75);
  padding: 9px 5px;
  text-align: center;
  height: 36px;
}
:deep(.el-table thead tr th:not(:last-child)) {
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
  :deep(.el-table__header)th {
    overflow: hidden;
    box-shadow: 1px 16px 9px -9px rgba(255, 255, 255, 0.25) inset,
      1px -6px 13px -7px rgba(0, 0, 0, 0.25) inset,
      -4px 8px 10px 0px rgba(59, 68, 81, 0.5);
    // 6px 6px 10px 0px rgba(0, 0, 0, 0.5);
  }
  :deep(.el-table__body-header .cell) {
    color: #fff;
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
    .el-table__row {
      .cell {
        font-size: 14px !important;
        color: #333 !important;
      }
    }
    .el-table__placeholder {
      display: none;
    }
  }
  :deep(.el-table__row .el-table__cell) .cell {
    color: #333 !important;
  }
  :deep(.el-table__cell) {
    padding: 0 !important;
    color: #ffffff !important;
  }
  // :deep(.el-table__expand-icon) {
  //   display: none !important;
  // }
  // :deep(.el-table__expand-icon .cell) {
  //   display: none !important;
  // }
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
  .progress {
    display: flex;
    align-items: center;
    width: 100%; /* 外层容器宽度 */
    // height: 40px; /* 设置高度 */
    position: relative;
  }
}
</style>
