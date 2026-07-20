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
                    @click="synchronous"
                    >同步SAP</el-button
                  >

                  <el-button
                    type="primary"
                    class="preset-shift-btn"
                    @click="exportFile"
                    >导出</el-button
                  >
                  <el-button
                    type="primary"
                    class="preset-shift-btn"
                    @click="resetQuery"
                    >重置</el-button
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
                  type="text"
                  class="el-icon-info"
                  @click="handlePrint(row)"
                  >打印</el-button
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
      width="800px"
      :before-close="handleClose"
      append-to-body
      style="background-color: #fff"
    >
      <div class="hcInfoCardContainer" id="hcInfoCard">
        <!-- <div
          class="hcInfoCardTitle"
          style="
            width: 250px;
            text-align: center;
            color: #34353a;
            font-weight: 700;
          "
        >
          焊材信息标识卡
        </div> -->
        <div class="hcInfoCardHeader">
          <div style="width: 250px">
            <!--        <div class="hcInfoCardCode">-->
            <!--          <image style="width: 100px;height: 50px" src="@/assets/icons/load.png"></image>-->
            <!--        </div>-->
            <!-- <div class="logo">
                <img src="@/assets/companyLogo1.png" style="width: 100%" />
              </div> -->
            <!--          <div style="width: 100px;text-align: center">哈电集团</div>-->
            <div>焊材信息标识卡</div>
          </div>
          <div style="width: 150px; text-align: center">
            <div style="font-size: 14px; font-weight: 700">HBC-Y(供)-0733</div>
            <div style="font-size: 14px; font-weight: 700">通用库存</div>
          </div>
        </div>
        <div class="hcInfoCardContent">
          <el-form
            class="hcInfoCardForm"
            :model="printInfo"
            label-width="100px"
            ref="controlFormRule"
          >
            <div
              style="
                height: 25px !important;
                line-height: 25px !important;
                width: 100%;
                display: flex;
              "
            >
              <el-form-item label="令号" style="width: 50%">
                <el-input v-model="printInfo.orderNumber" style=""></el-input>
              </el-form-item>
              <el-form-item label="项目名称" style="width: 50%">
                <el-input v-model="printInfo.projectName" style=""></el-input>
              </el-form-item>
            </div>
            <!-- <div style="height: 25px; line-height: 25px; width: 100%">
              <el-form-item label="部件名称">
                <el-input v-model="printInfo.partName" style=""></el-input>
              </el-form-item>
            </div> -->
            <div
              style="
                height: 25px;
                line-height: 25px;
                width: 100%;
                display: flex;
              "
            >
              <el-form-item label="供应商" style="width: 50%">
                <el-input v-model="printInfo.zliName" style=""></el-input>
              </el-form-item>
              <el-form-item label="入库日期" style="width: 50%">
                <el-input v-model="printInfo.budat" style=""></el-input>
              </el-form-item>
            </div>
            <div
              style="
                height: 25px;
                line-height: 25px;
                width: 100%;
                display: flex;
              "
            >
              <el-form-item label="物料编码" style="width: 50%">
                <el-input v-model="printInfo.matnr" style=""></el-input>
              </el-form-item>
              <el-form-item label="批次号" style="width: 50%">
                <el-input v-model="printInfo.charg" style=""></el-input>
              </el-form-item>
            </div>
            <div style="height: 25px; line-height: 25px; width: 100%">
              <el-form-item label="物料描述">
                <el-input v-model="printInfo.maktx" style=""></el-input>
              </el-form-item>
            </div>
            <div style="height: 25px; line-height: 25px; width: 100%">
              <el-form-item label="供应商名称">
                <el-input v-model="printInfo.zliName" style=""></el-input>
              </el-form-item>
            </div>
            <div
              style="
                height: 25px;
                line-height: 25px;
                width: 100%;
                display: flex;
              "
            >
              <el-form-item label="检验编号" style="width: 50%">
                <el-input v-model="printInfo.zinspNo" style=""></el-input>
              </el-form-item>
              <el-form-item label="标准号" style="width: 50%">
                <el-input v-model="printInfo.standardNo" style=""></el-input>
              </el-form-item>
            </div>
            <div
              style="
                height: 25px;
                line-height: 25px;
                width: 100%;
                display: flex;
              "
            >
              <el-form-item label="炉批号" style="width: 50%">
                <el-input v-model="printInfo.zlicha" style=""></el-input>
              </el-form-item>
              <el-form-item label="炉批" style="width: 50%">
                <el-input v-model="printInfo.zlichaName" style=""></el-input>
              </el-form-item>
            </div>
            <div style="height: 25px; line-height: 25px; width: 100%">
              <el-form-item label="打印人">
                <el-input style="" v-model="userStore.name"></el-input>
              </el-form-item>
            </div>
            <div style="height: 25px; line-height: 25px; width: 100%">
              <el-form-item label="备注">
                <el-input v-model="printInfo.znotes" style=""></el-input>
              </el-form-item>
            </div>
          </el-form>
        </div>
      </div>
      <div style="width: 100%; text-align: center; margin-top: 20px">
        <el-button v-print="printObj" type="primary">打印</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import PageHeader from "@/components/PageHeader/index.vue";
import CustomTable from "@/components/CustomTable/index.vue";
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
import { getLists, getSync } from "@/api/welding/warehouse";
import { ElMessage } from "element-plus";
import { useRouter } from "vue-router";
import useUserStore from "@/store/modules/user";
import { toRaw } from "vue";

// 路由
const router = useRouter();
const { proxy } = getCurrentInstance();

const dialogVisible = ref(false);
const dialogInput = ref("");
const userStore = useUserStore();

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
  //   {
  //     prop: "index",
  //     label: "序",
  //     width: 120,
  //     formatter: (row, column, cellValue, rowwIndex) => rowwIndex + 1,
  //   },
  {
    prop: "identityColumn", // 标识列字段
    label: "",
    width: 60,
    formatter: (row) => {
      if (row.identityColumn == "1") {
        return "+";
      } else if (row.identityColumn == "2") {
        return "*";
      } else {
        return;
      }
    },
  },
  { prop: "action", label: "打印", width: 80, slot: "action" },
  {
    prop: "matnr",
    label: "物料编码",
    sortable: true,
    filterable: true,
  },
  {
    prop: "maktx",
    label: "物料描述",
    sortable: true,
    filterable: true,
  },
  {
    prop: "charg",
    label: "批次",
    sortable: true,
    filterable: true,
  },
  {
    prop: "zinspNo",
    label: "检验编号",
    sortable: true,
    filterable: true,
  },
  {
    prop: "localQuantity",
    label: "本地库存",
    sortable: true,
    filterable: true,
  },
  {
    prop: "sapQuantity",
    label: "SPA库存",
    sortable: true,
    filterable: true,
  },

  {
    prop: "checkingInventory",
    label: "在检库存",
    sortable: true,
    filterable: true,
  },

  {
    prop: "znotes",
    label: "备注",
    sortable: true,
    filterable: true,
  },
  {
    prop: "billNumber",
    label: "清单号",
    sortable: true,
    filterable: true,
  },
  {
    prop: "orderNumber",
    label: "令号",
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
  billNumber: null,
  orderNumber: null,
  partName: null,
  tonnage: null,
  planCategory: null,
  deliveryDate: null,
  // planType: '2',
  sortOrder: null,
  // planStatus: '1',
  planNotes: null,
  updateBy: null,
  updateTime: null,
  updateLog: null,
  groupTag: activeTab.value,
  pageNum: 1,
  pageSize: 20,
});

const showContextOperate = ref(false);
const contextMenuPosition = ref({ x: 0, y: 0 });
const contextMenuRow = ref(null);
const contextMenuRowIndex = ref(null);

// 当前搜索文本
const currentSearchText = ref("");

const printObj = {
  id: "hcInfoCard",
  popTitle: "&nbsp",
  extraHead: document.getElementById("print-style")?.outerHTML || "",
};
// console.log(printObj, "22222222222222222");
// 生命周期钩子
onMounted(() => {
  getList();
  // console.log(
  //   document.getElementById("print-style")?.outerHTML,
  //   "11111111111111"
  // );
});

// const printObj = {
//   id: "hcInfoCard",
//   popTitle: "&nbsp",
//   tags: ["style#print-style"],
// };

const currentUser = ref("");

// 打印区域配置对象
// const printInfoObj = {
//   id: "printInfo",
//   popTitle: "收货人信息表", // 打印页面的页眉
//   preview: false, // 是否开启预览
//   beforeOpenCallback(vue) {
//     // console.log('触发打印工具打开前回调')
//     vue.printLoading = true;
//   },
//   openCallback(vue) {
//     // console.log('触发打印工具打开的回调')
//     vue.printLoading = false;
//   },
//   closeCallback() {
//     // console.log('触发关闭打印工具回调')
//   },
//   previewBeforeOpenCallback() {
//     // console.log('触发预览前回调')
//   },
//   previewOpenCallback() {
//     // console.log('触发预览的回调')
//   },
// };

// const showPrint = ref(false);
const printInfo = ref({});
const handlePrint = (row) => {
  //   showPrint.value = true;
  dialogVisible.value = true;
  printInfo.value = row;
};

// 导出
const exportFile = async () => {
  try {
    // progressBar.value?.start();
    // proxy.download(
    //   "/workshop/PLAN/export",
    //   {
    //     ...queryParams.value,
    //   },
    //   `planF_${new Date().getTime()}.xlsx`
    // );
    // const res = await listPLAN(queryParams.value);
  } catch (error) {
    console.error("导出接口:", error);
  } finally {
    // progressBar.value?.complete();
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

// 获取VD_LOGISTICS_PLAN列表
const getList = async () => {
  try {
    // PLANList.value = [];
    progressBar.value?.start();
    const res = await getLists(queryParams.value);
    if (res.code === 200) {
      PLANList.value = res.rows;
      // originalTableData.value = PLANList.value;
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

// 重置
const resetQuery = () => {
  // 清空搜索文本
  currentSearchText.value = "";
  pageHeaderRef.value.clearSearchInput();
};

// 同步SPA接口
const synchronous = async () => {
  try {
    // PLANList.value = [];
    progressBar.value?.start();
    const res = await getSync();
    if (res.code == 200) {
      ElMessage.success("同步成功");
      getList();
    }
  } catch (error) {
    console.error("同步失败:", error);
  } finally {
    progressBar.value?.complete();
    // loading.value = false;
  }
};

// 处理清空
const handleClear = () => {
  currentSearchText.value = "";
  queryParams.value.searchValue = currentSearchText.value;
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
    billNumber: null,
    orderNumber: null,
    partName: null,
    tonnage: null,
    planCategory: null,
    deliveryDate: null,
    // planType: '2',
    sortOrder: null,
    // planStatus: '1',
    planNotes: null,
    updateBy: null,
    updateTime: null,
    updateLog: null,
    searchValue: null,
    groupTag: activeTab.value,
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
const handlePlanRowClick = (row) => {
  // 点击清单号时切换到建账登记区域并显示对应数据
  // if (event.target.classList.contains("list-number-link")) {
  //   this.selectedPlan = row;
  //   this.activeTab = "registration";
  //   this.loadRegistrationData(row.listNumber);
  // }
  if (event.target.classList.contains("sort-number-link")) {
    // 排序码循环变化
    row.sortOrder = row.sortOrder === 3 ? 2 : row.sortOrder === 2 ? 1 : 3;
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

//焊材信息卡样式
.hcInfoCardContainer {
  width: 100%;
  height: 300px;
  font-family: "宋体", SimSun, sans-serif;
  font-weight: bold;
}
.hcInfoCardHeader {
  width: 100%;
  height: 45px;
  display: flex;
  justify-content: space-between;
  padding: 0 20px;
  color: #34353a;
}
.hcInfoCardCode {
  width: 100px;
  height: 100px;
}

.hcInfoCardTitle {
  font-size: 16px;
  font-weight: 800;
  width: 100%;
}
.hcInfoCardContent {
  text-align: center;
  min-width: 500px;
  width: auto;
  height: auto;
}
.hcInfoCardForm {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  padding: 0 10px;
  color: #34353a;
  .el-form-item {
    margin-bottom: 0;
    height: 25px !important;
  }
}
:deep(.hcInfoCardForm .el-form-item) {
  margin-bottom: 0;
  height: 25px !important;
  line-height: 25px !important;
}
:deep(.hcInfoCardForm .el-form-item__label) {
  color: #34353a !important;
  font-weight: 700 !important;
}
:deep(.hcInfoCardForm .el-input__inner) {
  background: #fff !important;
  border: none;
  color: #606266 !important;
  font-size: 12px;
  border-bottom: 1px solid #000 !important;
  box-shadow: none !important;
  border-radius: 0 !important;
  -webkit-appearance: none;
  height: 25px !important;
  line-height: 25px !important;
}
:deep(.hcInfoCardForm .el-form-item__label) {
  display: inline;
  text-align-last: justify;
  font-size: 12px;
  height: 25px;
  line-height: 25px;
}
:deep(.hcInfoCardForm .el-form-item__content) {
  height: 25px;
  line-height: 25px;
  color: #34353a;
  :deep(.el-input--medium) {
    height: 25px;
    line-height: 25px;
    :deep(el-input__inner) {
      height: 25px !important;
      line-height: 25px !important;
      font-size: 12px !important;
    }
  }
}
</style>
<style lang="scss">
@media print {
  #hcInfoCard {
    width: 100%;
    height: 300px;
    font-family: "宋体", SimSun, sans-serif;
    font-weight: bold;
  }
  .hcInfoCardContainer {
    width: 100%;
    height: 300px;
    font-family: "宋体", SimSun, sans-serif;
    font-weight: bold;
  }
  .hcInfoCardHeader {
    width: 100%;
    height: 45px;
    display: flex;
    justify-content: space-between;
    padding: 0 20px;
    color: #34353a;
  }
  .hcInfoCardForm {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    padding: 0 10px;
    color: #34353a;
  }
  .el-form-item {
    margin-bottom: 0;
    height: 25px !important;
  }
  .el-form-item__label {
    color: #34353a !important;
    font-weight: 700 !important;
  }
  .el-input__inner {
    background: #fff !important;
    border: none !important;
    color: #606266 !important;
    font-size: 12px !important;
    border-bottom: 1px solid #000 !important;
    box-shadow: none !important;
    border-radius: 0 !important;
    -webkit-appearance: none !important;
    height: 25px !important;
    line-height: 25px !important;
  }
}
</style>
