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
            @click="refresh"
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

          <div style="display: flex; align-items: center">
            <el-radio-group
              @change="changeVideo"
              class="status-radio-group"
              v-model="queryParams.taskStatus"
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
          :defaultShowRightPanel="true"
          :showGridIcon="showGridIcon"
          :defaultRightPanelWidth="33"
          :storageKey="PLANRightPanelWidth"
          @panel-toggle="handlePanelToggle"
        >
          <!-- 左侧面板内容 -->
          <template #left-panel>
            <!--tab切换-->
            <!-- <div style="display: flex; align-items: center; margin-bottom: 4px">
              <div
                v-for="item in tabList"
                :key="item.value"
                class="tab-item"
                :class="{ active: activeTab === item.value }"
                @click="changeActiveTab(item.value)"
              >
                {{ item.name }}
              </div>
            </div> -->
            <!-- 自定义表格 -->
            <div
              class="table-container"
              ref="tableContainerRef"
              @scroll="handleTableScroll"
            >
              <CustomTableN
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
                @row-click="handlePlanRowClick"
              >
                <!-- 自定义列 -->
                <template #projectPart="{ row }">
                  <div>
                    {{ row.orderNumber }},{{ row.projectName }}<br />
                    {{ row.billNumber }},{{ row.componentName }}
                  </div>
                </template>
                <template #part="{ row }">
                  <div>
                    {{ row.partNumber }},{{ row.drawingNumber }}<br />
                    {{ row.partName }}
                  </div>
                </template>
              </CustomTableN>
              <!-- 底部加载中状态 -->
              <div class="loading-more" v-show="isLoading">
                <span class="loading-icon"></span>
                <span>加载中...</span>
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
                  :class="[
                    'context-menu-item',
                    contextMenuRow?.teamTaskStatus == 5 ||
                    contextMenuRow?.status != '已检'
                      ? 'disabled'
                      : '',
                  ]"
                  @click="cancelTest(contextMenuRow)"
                >
                  撤销检验记录
                </div>

                <div
                  :class="[
                    'context-menu-item',
                    contextMenuRow?.teamTaskStatus == 5 ||
                    contextMenuRow?.status != '未检'
                      ? 'disabled'
                      : '',
                  ]"
                  @click="changePlanStatus(contextMenuRow)"
                >
                  撤销驳回报检记录
                </div>
              </div>
            </div>
          </template>
          <!--页面右侧内容-->
          <template #right-panel>
            <h3 class="panel-title">检验结果填报</h3>
            <div class="right-content" style="overflow-y: auto">
              <div>
                <!--c1-->
                <div>
                  <div style="width: 100%; margin-bottom: 20px">
                    <span style="width: 80px">任务编号:</span>
                    {{ form.taskNumber }}
                  </div>
                  <div style="width: 100%; margin-bottom: 20px">
                    <span style="width: 80px">任务描述:</span>
                    {{ form.taskDesc }}
                  </div>
                </div>
                <!--c2-->
                <div v-if="form.taskType == '0' || form.taskType == '3'">
                  <div>
                    <div style="display: flex; margin-bottom: 20px">
                      <div style="width: 100%">
                        <span style="width: 80px">报检数:</span>
                        {{ qualityTestResult.inspectionQty }}
                      </div>
                    </div>
                    <div>
                      <span style="width: 80px">OK数：</span>
                      <el-input-number
                        :min="0"
                        :max="qualityTestResult.inspectionQty"
                        v-model="qualityTestResult.inspectionOkQty"
                        @change="changeAction(1)"
                        :disabled="
                          checkRow.status == '已检' ||
                          checkRow.teamTaskStatus == 5
                        "
                      ></el-input-number>
                    </div>
                    <div style="margin-top: 20px">
                      <span style="width: 80px">NG数：</span>
                      <el-input-number
                        :min="0"
                        :max="qualityTestResult.inspectionQty"
                        v-model="qualityTestResult.inspectionNgQty"
                        @change="changeAction(2)"
                        :disabled="
                          checkRow.status == '已检' ||
                          checkRow.teamTaskStatus == 5
                        "
                      ></el-input-number>
                    </div>
                    <div style="margin-top: 20px; display: flex">
                      <span style="width: 80px">NG说明：</span>
                      <el-input
                        style="width: 90%"
                        placeholder="请输入NG说明"
                        :rows="3"
                        type="textarea"
                        :disabled="
                          checkRow.status == '已检' ||
                          checkRow.teamTaskStatus == 5
                        "
                        v-model="qualityTestResult.inspectionNgReason"
                      >
                      </el-input>
                    </div>
                  </div>
                </div>
                <!--c3-->
                <div v-if="form.taskType == '1' && form.seamType == 'X'">
                  <div v-for="(item, index) in seamQualityTestResult">
                    <div
                      style="
                        display: flex;
                        line-height: 32px;
                        margin-bottom: 5px;
                      "
                    >
                      <div style="width: 80px">{{ item.seamCode }}:</div>
                      <div>
                        <el-button-group>
                          <el-button
                            :class="{ isGreen: item.inspectionResult == 'OK' }"
                            @click="toggleOk(item, index)"
                            :disabled="
                              checkRow.status == '已检' ||
                              checkRow.teamTaskStatus == 5
                            "
                          >
                            OK
                          </el-button>
                          <el-button
                            :class="{ isRed: item.inspectionResult == 'NG' }"
                            @click="toggleNG(item, index)"
                            :disabled="
                              checkRow.status == '已检' ||
                              checkRow.teamTaskStatus == 5
                            "
                          >
                            NG
                          </el-button>
                        </el-button-group>
                      </div>
                    </div>
                    <div
                      style="margin: 10px 0; display: flex"
                      v-if="item.inspectionResult == 'NG'"
                    >
                      <span style="width: 80px">NG说明：</span>
                      <el-input
                        style="width: 90%"
                        :rows="3"
                        type="textarea"
                        placeholder="请输入NG说明"
                        :disabled="
                          checkRow.status == '已检' ||
                          checkRow.teamTaskStatus == 5
                        "
                        v-model="item.inspectionNgReason"
                      />
                    </div>
                  </div>
                </div>

                <!--c4-->
                <div v-if="form.taskType == 1 && form.seamType == 'Y'">
                  <div>
                    <div style="display: flex; margin-bottom: 20px">
                      <div style="width: 100%">
                        <span style="width: 80px">接头编号:</span>
                        {{ multiQualityTestResult?.seamCode }}
                      </div>
                      <div style="width: 100%">
                        <span style="width: 80px">报检数:</span>
                        {{ multiQualityTestResult?.inspectionQty }}
                      </div>
                    </div>
                    <div>
                      <span style="width: 80px">OK数：</span>
                      <el-input-number
                        :min="0"
                        :max="multiQualityTestResult.inspectionQty"
                        v-model="multiQualityTestResult.inspectionOkQty"
                        :disabled="
                          checkRow.status == '已检' ||
                          checkRow.teamTaskStatus == 5
                        "
                        @change="checkActions(1)"
                      ></el-input-number>
                    </div>
                    <div style="margin-top: 20px">
                      <span style="width: 80px">NG数：</span>
                      <el-input-number
                        :min="0"
                        :max="multiQualityTestResult.inspectionQty"
                        v-model="multiQualityTestResult.inspectionNgQty"
                        :disabled="
                          checkRow.status == '已检' ||
                          checkRow.teamTaskStatus == 5
                        "
                        @change="checkActions(2)"
                      ></el-input-number>
                    </div>
                    <div style="margin-top: 20px; display: flex">
                      <span style="width: 80px">NG说明：</span>
                      <el-input
                        style="width: 90%"
                        :rows="3"
                        :disabled="
                          checkRow.status == '已检' ||
                          checkRow.teamTaskStatus == 5
                        "
                        type="textarea"
                        placeholder="请输入NG说明"
                        v-model="multiQualityTestResult.inspectionNgReason"
                      >
                      </el-input>
                    </div>
                  </div>
                </div>

                <!--c5-->
                <div
                  v-if="
                    form.taskType == '0' ||
                    form.taskType == '3' ||
                    (form.taskType == 1 && form.seamType == 'Y') ||
                    (form.taskType == 1 && form.seamType == 'X')
                  "
                  style="margin-top: 20px; text-align: center"
                >
                  <el-button
                    type="primary"
                    @click="submitForm"
                    v-if="
                      checkRow.status == '未检' && checkRow.teamTaskStatus < 5
                    "
                    class="dialog-btn confirm-btn"
                    >提交检验结果</el-button
                  >
                </div>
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
import CustomTableN from "/src/views/productionplan/teamhomeworkplan/CustomTableN.vue";
import ProgressBar from "@/components/ProgressBar/index.vue";
import GridLayout from "@/components/GridLayout/index.vue";
import {
  getLists,
  getInfo,
  execute,
  cancelExecute,
  rejectExecute,
} from "@/api/quality/testing.js";
import { ElMessage } from "element-plus";
import { useRouter } from "vue-router";

// 路由
const router = useRouter();
const { proxy } = getCurrentInstance();

// 表格高度，动态计算
const tableHeight = computed(() => {
  return window.innerHeight - 240 + "px";
});

// 组件引用
const pageHeaderRef = ref(null);
const progressBar = ref(null);
const customTableRef = ref(null);
const gridLayoutRef = ref(null);

// 右键菜单参数
const showContextOperate = ref(false);
const contextMenuPosition = ref({ x: 0, y: 0 });
const contextMenuRow = ref(null);
const contextMenuRowIndex = ref(null);

// 数据状态
const PLANList = ref([]);
const loading = ref(false);
const isAddMode = ref(false);
const showRightPanel = ref(false);
const showGridIcon = ref(true);
const PLANDetail = ref(null);
const currentPLANId = ref(null);
const currentRowIndex = ref(-1);
const isLoading = ref(false);
const hasMoreData = ref(true);
// 选中行
const checkRow = ref({});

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

// 表格列配置
const tableColumns = ref([
  {
    prop: "index",
    label: "序",
    width: "60",
    formatter: (row, column, cellValue, rowwIndex) => rowwIndex + 1,
  },
  {
    prop: "shift",
    label: "班制",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "team",
    label: "班组",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "worker",
    label: "操作工",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    slot: "projectPart",
    label: "项目部件",
    width: "300",
  },
  {
    slot: "part",
    label: "零组件",
    width: "300",
  },
  {
    prop: "taskContent",
    label: "任务描述",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "taskQty",
    label: "报检数量",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "seamCode",
    label: "接头",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "status",
    label: "状态",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "inspector",
    label: "检验员",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "reportTime",
    label: "报检时间",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "inspectionResult",
    label: "检验结果",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "inspectionTime",
    label: "检验时间",
    sortable: true,
    filterable: true,
    width: "150",
  },
  {
    prop: "remark",
    label: "备注",
    sortable: true,
    filterable: true,
    width: "150",
  },
]);

const tabList = ref([
  {
    name: "待检",
    value: "0",
  },
  {
    name: "历史记录",
    value: "1",
  },
]);
// 获取选中行详情数据
const form = ref({
  taskNumber: "",
  taskDesc: "",
  taskType: "1",
  seamType: "X",
});

const qualityTestResult = ref({
  inspectionQty: "",
  inspectionOkQty: "",
  inspectionNgQty: "",
  inspectionNgReason: "",
});

const seamQualityTestResult = ref([]);

const multiQualityTestResult = ref({
  seamCode: "",
  inspectionQty: "",
  inspectionOkQty: "",
  inspectionNgQty: "",
  inspectionNgReason: "",
});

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
  taskStatus: 1,
  searchValue: "",
});

const dateValue = ref([]);
const changeDateTime = () => {
  (queryParams.value.startDate = dateValue.value[0]),
    (queryParams.value.endDate = dateValue.value[1]);
};
const changeAction = (type) => {
  if (type === 1) {
    // OK 数变化时，自动计算 NG 数
    qualityTestResult.value.inspectionNgQty =
      qualityTestResult.value.inspectionQty -
      qualityTestResult.value.inspectionOkQty;
  } else if (type === 2) {
    // NG 数变化时，自动计算 OK 数
    qualityTestResult.value.inspectionOkQty =
      qualityTestResult.value.inspectionQty -
      qualityTestResult.value.inspectionNgQty;
  }
};

const checkActions = () => {
  if (type === 1) {
    // OK 数变化时，自动计算 NG 数
    multiQualityTestResult.value.inspectionNgQty =
      multiQualityTestResult.value.inspectionQty -
      multiQualityTestResult.value.inspectionOkQty;
  } else if (type === 2) {
    // NG 数变化时，自动计算 OK 数
    multiQualityTestResult.value.inspectionOkQty =
      multiQualityTestResult.value.inspectionQty -
      multiQualityTestResult.value.inspectionNgQty;
  }
};

const toggleOk = (item, index) => {
  if (item.inspectionResult == "OK") {
    item.inspectionResult = "";
  } else {
    item.inspectionResult = "OK";
  }
  item.inspectionNgReason = "";
};

const toggleNG = (item, index) => {
  if (item.inspectionResult == "NG") {
    item.inspectionResult = "";
  } else {
    item.inspectionResult = "NG";
  }
  item.inspectionNgReason = "";
};

// 当前搜索文本
const currentSearchText = ref("");

const statisticsData = ref({
  recordedHourTotal: "0",
  advanceHourTotal: "0",
  unRcordedHourTotal: "0",
  unAdvanceHourTotal: "0",
});

const changeVideo = () => {
  getList();
};

// 生命周期钩子
onMounted(() => {
  getList();
  //   getStatisticsData();
  //   getBzList();
  // handleClickOutsideContextMenu1();
});

// 获取列表数据
const getList = async () => {
  try {
    PLANList.value = [];
    progressBar.value?.start();
    const res = await getLists(queryParams.value);
    if (res.code === 200) {
      // debugger;
      PLANList.value = res.data;
      // originalTableData.value = res.data;
      // pagination.value.total = res.total;

      setTimeout(() => {
        // 初始化时加载第一条数据作为默认详情数据
        firstRowHighLight();
        if (PLANList.value.length > 0) {
          getDetail();
        }
      }, 200);
    }
  } catch (error) {
    console.error("获取列表失败:", error);
  } finally {
    progressBar.value?.complete();
  }
};

const getDetail = async () => {
  const res = await getInfo({ exeRecordIid: checkRow.value.exeRecordIid });
  if (res.code == 200) {
    form.value = res.data;
    qualityTestResult.value = res.data.qualityTestResult;
    seamQualityTestResult.value = res.data.seamQualityTestResult;
    multiQualityTestResult.value = res.data.multiQualityTestResult;
  }
};

const submitForm = async () => {
  // debugger;
  if (form.value.taskType == "0" || form.value.taskType == "3") {
    if (
      qualityTestResult.value.inspectionNgQty > 0 &&
      (qualityTestResult.value.inspectionNgReason == "" ||
        qualityTestResult.value.inspectionNgReason == null)
    ) {
      return ElMessage({
        type: "error",
        message: "NG数大于0 NG原因必填",
      });
    }
  }
  // multiQualityTestResult
  if (form.value.taskType == 1 && form.value.seamType == "Y") {
    if (
      multiQualityTestResult.value.inspectionNgQty > 0 &&
      (multiQualityTestResult.value.inspectionNgReason == "" ||
        multiQualityTestResult.value.inspectionNgReason == null)
    ) {
      return ElMessage({
        type: "error",
        message: "NG数大于0 NG原因必填",
      });
    }
  }
  let flag = false;
  let message = "";
  if (form.value.taskType == "1" && form.value.seamType == "X") {
    if (seamQualityTestResult.value.length > 0) {
      seamQualityTestResult.value.map((ele) => {
        if (ele.inspectionResult == "" || ele.inspectionResult == null) {
          flag = true;
          message = "请选择检验结果";
        }
        if (
          ele.inspectionResult == "NG" &&
          (ele.inspectionNgReason == "" || ele.inspectionNgReason == null)
        ) {
          // return ElMessage({
          //   type: "error",
          //   message: "NG原因必填",
          // });
          flag = true;
          message = "NG原因必填";
        }
      });
    }
  }
  if (flag) {
    return ElMessage({
      type: "error",
      message: message,
    });
  }

  const data = {
    exeRecordIid: checkRow.value.exeRecordIid,
    taskNumber: form.value.taskNumber,
    taskDesc: form.value.taskDesc,
    taskType: form.value.taskType,
    seamType: form.value.seamType,
    qualityTestResult: qualityTestResult.value,
    seamQualityTestResult: seamQualityTestResult.value,
    multiQualityTestResult: multiQualityTestResult.value,
  };
  const res = await execute(data);
  if (res.code == 200) {
    ElMessage({
      type: "success",
      message: "保存成功",
    });
    // getDetail();
    getList();
  }
};

const cancelTest = async (row) => {
  if (row?.teamTaskStatus == 5 || row?.status != "已检") {
    return;
  }
  const res = await cancelExecute({ exeRecordIid: row.exeRecordIid });
  if (res.code == 200) {
    ElMessage({
      type: "success",
      message: "撤销检验记录成功",
    });
    getList();
  }
};

const changePlanStatus = async (row) => {
  if (row?.teamTaskStatus == 5 || row?.status != "未检") {
    return;
  }
  const res = await rejectExecute({ exeRecordIid: row.exeRecordIid });
  if (res.code == 200) {
    ElMessage({
      type: "success",
      message: "撤销驳回报检记录成功",
    });
    getList();
  }
};

// 处理搜索
const handleSearch = () => {
  // currentSearchText.value = value || "";
  // queryParams.value.searchValue = currentSearchText.value;
  queryParams.value.pageNum = 1;
  hasMoreData.value = true;
  customTableRef.value?.clearAll();
  getList();
  //   getStatisticsData();
};

// 处理清空
const handleClear = () => {
  // currentSearchText.value = "";
  // queryParams.value.searchValue = currentSearchText.value;
  queryParams.value.pageNum = 1;
  hasMoreData.value = true;
  getList();
};

// 刷新
const refresh = () => {
  // currentSearchText.value = "";
  queryParams.value = {
    searchValue: "",
    taskStatus: 1,
    pageNum: 1,
    pageSize: 2000,
  };
  if (showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }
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

// 处理需求计划行点击
const handlePlanRowClick = (row) => {
  // 选中当前点击行
  checkRow.value = row;
  getDetail();
};

// 处理单元格编辑更新
const handleCellUpdate = async (updateData) => {
  const { row, prop, newValue } = updateData;
  row[prop] = newValue;
  // console.log(row, prop, newValue, "1111111111111111");
  // checkRow.value = row;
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
    if (checkRow.value?.exeRecordIid) {
      const check = PLANList.value.findIndex(
        (ele) => ele.exeRecordIid == checkRow.value.exeRecordIid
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

:deep(.el-textarea__inner) {
  background-color: #fff;
  color: #333;
}

/* 右侧面板内部样式*/
:deep(.right-panel) {
  background: #272f38;
  border-radius: 8px;
  box-shadow: -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
    2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
    -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
  padding: 10px;

  .panel-title {
    display: flex;
    width: 180px;
    height: 35px;
    padding: 10px 16px;
    justify-content: center;
    align-items: center;
    border-radius: 8px;
    background: #469cd5;
    box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
      -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
    color: #272f38;
    margin: 0 0 10px 0;
    font-size: 14px;
    list-style: 35px;
  }

  .right-content {
    scrollbar-width: none; /* Firefox */
    &::-webkit-scrollbar {
      display: none !important; /* Chrome/Safari */
      width: 0 !important; /* Chrome/Safari */
      height: 0 !important; /* Chrome/Safari */
    }

    flex: 1;
    display: flex;
    flex-direction: column;
    border-radius: 10px;
    background: #3f444d;
    box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
      4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
      -4px -4px 10px 0px rgba(59, 68, 81, 0.5),
      6px 6px 10px 0px rgba(0, 0, 0, 0.5);
    padding: 15px;
    overflow: hidden;
  }

  .team-button-container {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
  }

  .personnel-list {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    padding: 14px;

    .personnel-item {
      text-align: center;
      width: 80px;
    }

    .personnel-circle {
      position: relative;
      width: 80px;
      height: 80px;
      background-color: #3f444d;
      border-radius: 50%;
      margin: 0 auto;
      color: white;
      font-size: 14px;
      line-height: 60px;
      cursor: pointer;
      box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
        -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
        2px 2px 4px 0px rgba(0, 0, 0, 0.75);
      transition: background-color 0.3s ease;

      .task-count-in-circle {
        position: absolute;
        bottom: 0px;
        left: 50%;
        transform: translateX(-50%);
        font-size: 14px;
        color: #ffffff;
        pointer-events: none;
        z-index: 0;
      }

      span {
        display: block;
        font-size: 16px;
        z-index: 1; /* 确保文字在数量之上 */
      }

      .personnel-checkbox {
        position: absolute;
        top: 2px;
        right: 2px;
        z-index: 2;
        margin: 0 !important;

        :deep(.el-checkbox__input) {
          .el-checkbox__inner {
            background-color: #febf3b !important; /* 设置背景色为橙色 */
            border-color: #febf3b !important; /* 边框颜色也设为橙色 */

            /* 对勾颜色改为白色 */
            &:after {
              border-color: white !important;
            }
          }

          /* 选中状态保持橙色背景 */
          &.is-checked {
            .el-checkbox__inner {
              background-color: #febf3b !important;
              border-color: #febf3b !important;
            }
          }
        }

        :deep(.el-checkbox__input) {
          width: 16px;
          height: 16px;
          border-radius: 4px;
          background-color: #fff;
          border-color: #ccc;

          .el-checkbox__inner {
            width: 12px;
            height: 12px;
            background-color: transparent;
            border: 2px solid #ccc;

            &:after {
              border-color: #febf3b !important; // 保持对勾颜色为橙色
            }
          }

          // 添加选中状态样式
          &.is-checked {
            .el-checkbox__inner {
              background-color: #febf3b !important;
              border-color: #febf3b !important;
            }
          }
        }

        :deep(.el-checkbox__inner) {
          width: 12px;
          height: 12px;
          background-color: transparent;
          border: 2px solid #ccc;

          &:after {
            left: 3px;
            top: 0px;
            width: 4px;
            height: 8px;
            border: solid #febf3b;
            border-width: 0 2px 2px 0;
            transform: rotate(45deg);
            border-color: #febf3b;
          }
        }
      }
    }

    /* 选中状态样式 */
    .personnel-circle.active {
      background-color: #febf3b;
      color: #272f38;

      .task-count-in-circle {
        color: #272f38;
      }

      span {
        color: #272f38;
      }
    }

    .drag-highlight {
      background-color: #febf3b;
      color: #272f38;

      .task-count-in-circle {
        color: #272f38;
      }

      span {
        color: #272f38;
      }
    }

    .task-count {
      margin-top: 6px;
      font-size: 12px;
      color: #ffffff;
    }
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
  .disabled {
    cursor: not-allowed;
    color: #cfd0cf;
  }
}

.tri-state-switch button {
  padding: 5px 10px;
  border: 1px solid #dcdfe6;
  background: #fff;
  color: #333;
  cursor: pointer;
}

.tri-state-switch button.active {
  background: #409eff;
  color: white;
  // border-radius: 50%;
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
:deep(.el-textarea.is-disabled .el-textarea__inner) {
  background-color: #f5f7fa !important;
}
</style>
