<template>
  <div class="dict-container">
    <!-- 页面头部 -->
    <div class="header-container">
      <!--页面头部ToolBar-->
      <div class="page-header" ref="pageHeaderRef">
        <div
          class="icon-item"
          :class="{ active: activeIcon === 'refresh' }"
          @click="handleRefreshClick"
        >
          <img
            v-if="activeIcon === 'refresh'"
            src="@/assets/header_icons/refresh_activ.svg"
            alt="Refresh"
          />
          <img v-else src="@/assets/header_icons/refresh.svg" alt="Refresh" />
        </div>
        <el-input
          placeholder="请输入查询内容"
          v-model="queryParams.searchValue"
          @keyup.enter.native="handleSearch"
        />
        <el-button class="search-btn" @click="handleSearch">查询</el-button>
        <div></div>
        <el-button class="search-btn" @click="handleReset">重置</el-button>
      </div>
    </div>
    <!--主要内容区域-->
    <div class="main-content">
      <GridLayout
        ref="gridLayoutRef"
        v-model:showRightPanel="showRightPanel"
        :defaultRightPanelWidth="33"
        :showGridIcon="true"
        style="width: 100%"
      >
        <template #left-panel>
          <!--列表区域-->
          <CustomTable
            ref="dataListRef"
            :data="dataList"
            :columns="tableColumns"
            :loading="loadingMore"
            :loadMoreData="true"
            style="width: 100%; height: 100%"
            @row-click="handleRowClick"
            @load-more="handleLoadMore"
          >
            <template #status="{ row }">
              <div v-if="row.status === '0'">生成</div>
              <div v-if="row.status === '1'">执行</div>
              <div v-if="row.status === '2'">完成</div>
              <div v-if="row.status === '5'">关闭</div>
            </template>
          </CustomTable>
        </template>
        <template #right-panel>
          <div class="area-c">
            <el-tabs
              v-model="activeTab"
              class="panel-tabs"
              tabPosition="top"
              style="height: 100%"
            >
              <el-tab-pane label="任务详情" name="TaskDetails">
                <!--区域D 任务详情-->
                <div class="tab-content">
                  <h3
                    style="
                      text-align: center;
                      margin-top: 10px;
                      font-weight: bold;
                    "
                  >
                    任务详情
                  </h3>

                  <el-row :gutter="16">
                    <el-col :span="24">
                      <div>
                        令号/清单号：{{ taskDetails.orderNum }}、
                        {{ taskDetails.billNum }}
                      </div>
                    </el-col>
                  </el-row>

                  <el-row :gutter="16">
                    <el-col :span="12">
                      <div>项目名：{{ taskDetails.taskCompName }}</div>
                    </el-col>
                    <el-col :span="12">
                      <div>部件名：{{ taskDetails.partCompName }}</div>
                    </el-col>
                  </el-row>

                  <el-row :gutter="16">
                    <el-col :span="12">
                      <div>件号：{{ taskDetails.partNum }}</div>
                    </el-col>
                    <el-col :span="12">
                      <div>图号：{{ taskDetails.partDrawNum }}</div>
                    </el-col>
                  </el-row>

                  <el-row :gutter="16">
                    <el-col :span="24">
                      <div>件名：{{ taskDetails.partName }}</div>
                    </el-col>
                  </el-row>

                  <el-row :gutter="16">
                    <el-col :span="8">
                      <div>数量：{{ taskDetails.partQuantity }}</div>
                    </el-col>
                    <el-col :span="8">
                      <div>牌号: {{ taskDetails.modelCode }}</div>
                    </el-col>
                    <el-col :span="8">
                      <div>规格：{{ taskDetails.specification }}</div>
                    </el-col>
                  </el-row>

                  <el-row :gutter="16">
                    <el-col :span="12">
                      <div>节点序号：{{ taskDetails.nodeSeq }}</div>
                    </el-col>
                    <el-col :span="12">
                      <div>节点简称：{{ taskDetails.nodeAbbrev }}</div>
                    </el-col>
                  </el-row>

                  <el-row :gutter="16">
                    <el-col :span="24">
                      <div>节点描述：{{ taskDetails.nodeDesc }}</div>
                    </el-col>
                  </el-row>

                  <el-row :gutter="16">
                    <el-col :span="8">
                      <div>工序序号：{{ taskDetails.procSeq }}</div>
                    </el-col>
                    <el-col :span="8">
                      <div>工序简称：{{ taskDetails.procAbbrev }}</div>
                    </el-col>
                    <el-col :span="8">
                      <div>工序工种：{{ taskDetails.procTrade }}</div>
                    </el-col>
                  </el-row>

                  <el-row :gutter="16">
                    <el-col :span="8">
                      <div>指定设备：{{ taskDetails.procEquip }}</div>
                    </el-col>
                    <el-col :span="8">
                      <div>所属车间：{{ taskDetails.nodeWs }}</div>
                    </el-col>
                    <el-col :span="8">
                      <div>执行标准号：{{ taskDetails.procExecStd }}</div>
                    </el-col>
                  </el-row>

                  <el-row :gutter="16">
                    <el-col :span="13">
                      <div>任务ID：{{ taskDetails.taskIid }}</div>
                    </el-col>
                    <el-col :span="11">
                      <div>班组任务编号： {{ taskDetails.teamTaskNumber }}</div>
                    </el-col>
                  </el-row>

                  <el-row :gutter="16">
                    <el-col :span="24">
                      <div
                        style="display: flex; align-items: baseline; gap: 30px"
                      >
                        <div style="white-space: nowrap">任务内容：</div>
                        <el-input
                          type="textarea"
                          :rows="3"
                          v-model="taskDetails.taskName"
                          resize="none"
                          style="width: 90%"
                          :disabled="true"
                          class="custom-textarea"
                        />
                      </div>
                    </el-col>
                  </el-row>

                  <el-row :gutter="16">
                    <el-col :span="24">
                      <div style="margin-top: 10px; margin-bottom: 10px">
                        焊相关缝：
                      </div>
                      <div style="height: 200px">
                        <CustomTable
                          ref="relatedHfTableRef"
                          :data="taskDetails.weldSeams"
                          :columns="relatedHfTableColumns"
                          height="200px"
                          style="max-height: 100%; overflow-y: auto"
                        />
                      </div>
                    </el-col>
                  </el-row>

                  <el-row :gutter="16">
                    <el-col :span="8">
                      <div>任务数量：{{ taskDetails.taskQuantity }}</div>
                    </el-col>
                    <el-col :span="8">
                      <div>轮班类型：{{ taskDetails.taskShiftType }}</div>
                    </el-col>
                    <el-col :span="8">
                      <div>
                        预测周期班数：{{ taskDetails.taskPredictCycle }}
                      </div>
                    </el-col>
                  </el-row>

                  <el-row :gutter="16">
                    <el-col :span="24">
                      <div>计划员说明：{{ taskDetails.taskPlannerExp }}</div>
                    </el-col>
                  </el-row>

                  <el-row :gutter="16">
                    <el-col :span="12">
                      <div>强制关闭人：{{ taskDetails.forceClosedBy }}</div>
                    </el-col>
                    <el-col :span="12">
                      <div>强制关闭时间：{{ taskDetails.forceCloseTime }}</div>
                    </el-col>
                  </el-row>

                  <el-row :gutter="16">
                    <el-col :span="24">
                      <div>
                        强制关闭原因：{{ taskDetails.forceCloseReason }}
                      </div>
                    </el-col>
                  </el-row>

                  <el-row :gutter="16">
                    <el-col :span="24">
                      <div>合并任务：</div>
                      <div style="margin-top: 10px; height: 200px">
                        <CustomTable
                          ref="combinedPartTableRef"
                          :data="taskDetails.mergedTasks"
                          :columns="combinedPartTableColumns"
                          height="200px"
                          style="max-height: 100%; overflow-y: auto"
                        />
                      </div>
                    </el-col>
                  </el-row>

                  <el-row :gutter="16">
                    <el-col :span="24">
                      <div>工序上下文：</div>
                      <div
                        style="
                          margin-top: 10px;
                          height: 280px;
                          overflow: hidden;
                        "
                      >
                        <CustomTable
                          ref="processContextTableRef"
                          :data="taskDetails.processContexts"
                          :columns="processContextTableColumns"
                          height="280px"
                          highlight-current-row
                          style="max-height: 100%; overflow-y: auto"
                          class="process-context-table"
                        >
                        </CustomTable>
                      </div>
                    </el-col>
                  </el-row>
                  <el-row :gutter="16">
                    <el-col :span="24">
                      <div>相关物料：</div>
                      <div
                        style="
                          margin-top: 10px;
                          height: 200px;
                          overflow: hidden;
                        "
                      >
                        <CustomTable
                          ref="relatedMaterialTableRef"
                          :data="taskDetails.relatedMaterials"
                          :columns="relatedMaterialTableColumns"
                          height="200px"
                          style="max-height: 100%; overflow-y: auto"
                        >
                        </CustomTable>
                      </div>
                    </el-col>
                  </el-row>
                </div>
              </el-tab-pane>
              <el-tab-pane label="执行记录与反馈" name="OperationRecords">
                <!--区域E 执行记录与反馈-->
                <div class="tab-content">
                  <!--执行记录区-->
                  <div style="margin-top: 10px">
                    <h4 style="font-weight: bold">执行记录</h4>
                  </div>

                  <div style="height: 240px; margin-top: 10px; width: 100%">
                    <CustomTable
                      ref="executeRecordTableRef"
                      :data="executeRecordTable"
                      :columns="executeRecordColumns"
                      height="240"
                      style="max-height: 100%; width: 100%; overflow: auto"
                    />
                  </div>

                  <!--检验进度区-->
                  <div style="margin-top: 10px">
                    <h4 style="font-weight: bold">检验进度</h4>
                  </div>
                  <div style="height: 240px; margin-top: 10px; width: 100%">
                    <CustomTable
                      ref="inspectProgressRef"
                      :data="inspectProgressTable"
                      :columns="inspectProgressColumns"
                      height="240"
                      style="
                        max-height: 100%;
                        width: 100;
                        overflow-y: auto;
                        overflow-x: auto;
                      "
                    />
                  </div>
                  <!--无损检测结果-->
                  <div style="margin-top: 10px">
                    <h4 style="font-weight: bold">无损检测结果</h4>
                  </div>
                  <div style="height: 240px; margin-top: 10px">
                    <CustomTable
                      ref="ndtResultRef"
                      :data="ndtResultTable"
                      :columns="ndtResultColumns"
                      height="240"
                      style="max-height: 100%; overflow-y: auto"
                    />
                  </div>
                  <!--派工记录-->
                  <div style="margin-top: 10px">
                    <h4 style="font-weight: bold">派工记录</h4>
                  </div>
                  <div style="height: 240px; margin-top: 10px">
                    <CustomTable
                      ref="dispathRecordRef"
                      :data="dispathRecord"
                      :columns="dispatchColumns"
                      height="240"
                      style="max-height: 100%; overflow-y: auto"
                    />
                  </div>
                </div>
              </el-tab-pane>
            </el-tabs>
          </div>
        </template>
      </GridLayout>
    </div>
    <!-- 进度条组件 -->
    <progress-bar ref="progressBar" @complete="onProgressComplete" />
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import GridLayout from "@/components/GridLayout/index.vue";
import CustomTable from "/src/views/taskExecution/reportingWorkInspection/CustomTable.vue";
import {
  getTaskDetailById,
  getTaskExecuteRecordAndFeedback,
} from "/src/api/taskExecution/reportingWorkInspection.js";
import { taskList } from "/src/api/taskExecution/taskQuery.js";
import ProgressBar from "@/components/ProgressBar/index.vue";
import { ElMessage } from "element-plus";
import dayjs from "dayjs";
// 初始化组件
const activeIcon = ref("");
const gridLayoutRef = ref(null);
const inspectProgressRef = ref(null);
const ndtResultRef = ref(null);
const dispathRecordRef = ref(null);
const dataListRef = ref(null);
const progressBar = ref(null);
// 初始话默认显示为报工报检
const activeTab = ref("TaskDetails");
// 默认不显示右边弹窗
const showRightPanel = ref(false);
// 任务详情数据源
const taskDetails = ref({});
// toolbar查询属性
const queryParams = ref({
  searchValue: "" /**检索值 */,
  pageNum: 1 /**分页参数 */,
  pageSize: 50,
});
const processContextTableRef = ref(null);
// 分页参数
const pagination = ref({
  pageNum: 1,
  pageSize: 50,
  total: 0,
});

// 分页相关变量
const loadingMore = ref(false);
const hasMore = ref(true);

// 进度条完成回调
const onProgressComplete = () => {
  console.log("进度条加载完成");
};

// 相关接头列
const relatedHfTableColumns = ref([
  { label: "接头号", prop: "weldSeamNum" },
  { label: "WPS号", prop: "wpsnumber" },
]);

// 合并件列
const combinedPartTableColumns = ref([
  {
    label: "合并件",
    prop: "partName",
    width: 130,
  },
  {
    label: "任务名称",
    prop: "taskName",
  },
]);

// 工序上下文列
const processContextTableColumns = ref([
  { label: "节点", prop: "node", width: 130 },
  { label: "工序编号", prop: "procNum", width: 105 },
  { label: "工序简称", prop: "procAbbrev", width: 120 },
  { label: "工序内容", prop: "procName" },
]);

// 相关物料列
const relatedMaterialTableColumns = ref([
  { label: "件号", prop: "partNum" },
  { label: "件名", prop: "partName" },
  { label: "物料号", prop: "schedulingNum" },
  { label: "物料类型", prop: "schedulingType" },
  { label: "物料状态", prop: "schedulingStatus" },
]);

// 列表数据源
const dataList = ref([]);
// 列表列
const tableColumns = ref([
  {
    prop: "orderNumber",
    label: "令号",
    filterable: true,
    sortable: true,
    width: 145,
  },
  {
    prop: "billNumber",
    label: "清单号",
    filterable: true,
    sortable: true,
    width: 160,
  },
  { prop: "componentName", label: "部件名称", filterable: true, width: 150 },
  { prop: "partNumber", label: "件号", filterable: true, width: 140 },
  { prop: "partName", label: "件名", filterable: true, width: 150 },
  { prop: "taskName", label: "任务名称", filterable: true, width: 300 },
  { prop: "weldNumber", label: "接头", width: 200 },
  {
    prop: "status",
    slot: "status",
    label: "状态",
    filterable: true,
    width: 120,
  },
  { prop: "planner", label: "计划员", filterable: true, width: 125 },
  { prop: "shiftType", label: "班组任务编号", filterable: true, sortable: true, width: 185 },
  { prop: "createTime", label: "生成时间", sortable: true, width: 180 },
  {
    prop: "worker",
    label: "操作工",
    sortable: true,
    filterable: true,
    width: 320,
  },
  { prop: "finishTime", label: "完工时间", sortable: true, width: 180 },
]);

onMounted(() => {
  getTaskList();
});

// 执行记录列表
const executeRecordTable = ref([]);

// 执行记录列
const executeRecordColumns = ref([
  { label: "记录时间", prop: "recordTime", width: 150 },
  { label: "操作人", prop: "recordBy", width: 100 },
  { label: "记录类型", prop: "recordType", width: 120 },
  { label: "记录数量", prop: "recordQuantity", width: 120 },
  { label: "接头备注", prop: "weldNumber", width: 160 },
  { label: "班次号", prop: "recordShift", width: 120 },
  { label: "班组", prop: "recordTeam", width: 120 },
]);

// 检验进度记录表
const inspectProgressTable = ref([]);

// 检验进度列
const inspectProgressColumns = ref([
  { label: "班制", prop: "recordShift", width: 110 },
  { label: "班组", prop: "recordTeam", width: 100 },
  { label: "报检人", prop: "inspectionAssignee", width: 100 },
  { label: "报检数", prop: "inspectionQuantity", width: 100 },
  { label: "合格数", prop: "inspectionPassQuantity", width: 100 },
  { label: "检验工号", prop: "inspectionWorkCard", width: 200 },
  { label: "检验员", prop: "inspectionWorker", width: 120 },
  { label: "检验时间", prop: "inspectionTime", width: 170 },
  { label: "备注", prop: "inspectionRemark", width: 200 },
]);

// 无损检测结果列表
const ndtResultTable = ref([]);

// 无损检测列
const ndtResultColumns = ref([
  { label: "接头", prop: "weldNumber" },
  { label: "无损检测项", prop: "inspectionItem" },
  { label: "结果", prop: "inspectionResult" },
  { label: "检测员", prop: "inspectionPerson" },
  { label: "检测时间", prop: "inspectionTime" },
  { label: "备注", prop: "inspectionRemark" },
]);

// 派工记录列表
const dispathRecord = ref([]);

// 派工记录列
const dispatchColumns = ref([
  { label: "班制", prop: "shift" },
  { label: "班组", prop: "team" },
  { label: "班组长", prop: "leader" },
  { label: "操作工", prop: "worker" },
  { label: "派工时间", prop: "dispatchTime" },
]);

const handleRefreshClick = () => {
  if (activeIcon.value) {
    activeIcon.value = "";
  } else {
    activeIcon.value = "refresh";
    // 点击刷新时重新加载数据
    getTaskList(false);
  }
};

// 列表行点击事件
const handleRowClick = async (row) => {
  // 展开右侧弹窗
  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }
  console.log(row);
  if (row.taskIid) {
    await getTaskDetail(row.taskIid, row.teamTaskNumber);
    await getTaskExecuteRecord(row.teamTaskNumber);
  }
};

// 自定义表格滚动方法
const scrollToCurrentRow = (row) => {
  if (!processContextTableRef.value || !row) return;

  setTimeout(() => {
    const tableBody = document.querySelector(
      ".process-context-table .el-table__body-wrapper"
    );
    if (!tableBody) return;

    // 查找行的dom元素
    const rows = tableBody.querySelectorAll(".el-table__row");

    const rowIndex = taskDetails.value.processContexts.findIndex(
      (item) => item.node === row.node
    );
    let offsetHeight = 0;
    rows.forEach((item, index) => {
      if (index < rowIndex) {
        offsetHeight = offsetHeight + item.clientHeight;
      }
    });
    console.log("行索引", rowIndex);
    console.log("行高", offsetHeight);
    if (offsetHeight - 54 >= 0) {
      processContextTableRef.value.scrollTo(0, offsetHeight - 54);
    } else {
      processContextTableRef.value.scrollTo(0, offsetHeight);
    }
  }, 100);
};

// 根据点击的选项卡获取任务详情
const getTaskDetail = async (taskIid, teamTaskNumber) => {
  try {
    progressBar.value?.start();
    const params = {
      taskIid: taskIid,
      teamTaskNumber: teamTaskNumber,
    };
    const res = await getTaskDetailById(params);
    console.log("任务params", params);
    if (res.code === 200) {
      taskDetails.value = res.data;
      // 处理工序上下文相关数据
      // 节点当前定位到当前行并高亮显示
      console.log(
        "taskDetails.value.processContexts",
        taskDetails.value.processContexts
      );
      if (taskDetails.value.processContexts.length > 0) {
        let currentRow;
        taskDetails.value.processContexts.forEach((item) => {
          if (item.node === "当前") {
            currentRow = item;
          }
        });
        if (currentRow) {
          processContextTableRef.value.setCurrentRow(currentRow);
          scrollToCurrentRow(currentRow);
        }
      }
    }
  } catch (error) {
    ElMessage.error("获取任务详情信息失败！失败原因：" + error.message);
  } finally {
    progressBar.value?.complete();
  }
};

// 根据点击的选项卡获取执行记录和反馈
const getTaskExecuteRecord = async (value) => {
  try {
    progressBar.value?.start();
    const params = {
      teamTaskNumber: value,
    };
    const res = await getTaskExecuteRecordAndFeedback(params);
    if (res.code === 200) {
      // 执行记录列表
      executeRecordTable.value = res.data.vdTeamTaskExeRecordDtos.map(
        (item) => ({
          ...item,
          recordTime: dayjs(item.recordTime).format("YYMMDD HH:mm:ss"),
        })
      );
      // 检验进度列表
      inspectProgressTable.value = res.data.vdInspectionProgressDtos.map(
        (item) => ({
          ...item,
          inspectionTime: dayjs(item.inspectionTime).format("YYMMDD HH:mm:ss"),
        })
      );
      // 无损检测列表
      ndtResultTable.value = res.data.vdQcNdtRecordDtos.map((item) => ({
        ...item,
        inspectionTime: dayjs(item.inspectionTime).format("YYMMDD HH:mm:ss"),
      }));
      // 派工记录
      dispathRecord.value = res.data.vdTeamTaskToWorkerRecordDtos.map(
        (item) => ({
          ...item,
          dispatchTime: dayjs(item.dispatchTime).format("YYMMDD HH:mm:ss"),
        })
      );
    }
  } catch (error) {
    ElMessage.error("获取执行记录和反馈失败！失败原因：" + error.message);
    console.log(error);
  } finally {
    progressBar.value?.complete();
  }
};

// 获取任务列表
const getTaskList = async (loadMore = false) => {
  if (loadMore) {
    if (!hasMore.value || loadingMore.value) return;
    loadingMore.value = true;
    queryParams.value.pageNum += 1;
  } else {
    // 如果不是加载更多，重置分页
    queryParams.value.pageNum = 1;
    hasMore.value = true;
  }

  try {
    progressBar.value?.start();

    const res = await taskList(queryParams.value);
    if (res.code === 200) {
      if (loadMore) {
        // 加载更多时合并数据
        dataList.value = [...dataList.value, ...res.rows];
      } else {
        // 初次加载或搜索时替换数据
        dataList.value = res.rows;
      }

      // 更新是否有更多数据
      hasMore.value = res.rows.length >= queryParams.value.pageSize;

      // dataList.value = res.rows;
      if (dataList.value.length > 0 && !loadMore) {
        // 高亮第一行
        dataListRef.value.setCurrentRow(dataList.value[0]);
        if (dataList.value[0].taskIid) {
          await getTaskDetail(
            dataList.value[0].taskIid,
            dataList.value[0].teamTaskNumber
          );
          await getTaskExecuteRecord(dataList.value[0].taskIid);
        }
      }
    }
  } catch (error) {
    ElMessage.error("获取任务列表失败！失败原因：" + error.message);
    console.error(error);
  } finally {
    progressBar.value?.complete();
  }
};

// 添加加载更多函数
const handleLoadMore = () => {
  getTaskList(true);
};

// 点击查询按钮
const handleSearch = () => {
  getTaskList(false);
};

// 点击重置按钮
const handleReset = () => {
  queryParams.value = {
    searchValue: "" /**检索值 */,
    pageNum: 1 /**分页参数 */,
    pageSize: 50,
  };
  getTaskList(false);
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
    max-width: 100%;
    flex-shrink: 0; /* 防止头部被压缩 */
    padding: 0;

    .page-header {
      display: flex;
      align-items: center;
      padding: 10px;
      width: 100%;
      background-color: #3f444d;
      border-radius: 8px;
      box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
        4px 4px 18px 0px rgba(0, 0, 0, 0.75);
      margin-bottom: 6px;
      gap: 16px;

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

      /**深度穿透控制*/
      :deep(.el-select),
      :deep(.el-input) {
        height: 32px !important;
      }

      :deep(.el-select) {
        width: 150px !important;
        flex-shrink: 0;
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

        :deep(.el-input__inner) {
          color: black !important;
          font-size: 14px;
          height: 100%;
          background-color: transparent !important; // 确保不覆盖wrapper的背景色
          &::placeholder {
            color: rgba(39, 47, 56, 0.6) !important; // 深色半透明 placeholder
          }
        }
      }
    }
  }

  /* 添加以确保内容区域充满容器 */
  :deep(.grid-layout-container) {
    width: 100%;
    height: 100%;
  }

  .main-content {
    display: flex;
    height: calc(100% - 50px);
    width: 100%;
    max-width: 100%;
    gap: 10px; /* 可选：区域间距 */
    padding: 0; /* 可选：内边距 */

    .area-b {
      height: 100%;
      border-radius: 8px;
      display: flex; // 新增
      flex-direction: column; // 新增
      overflow: hidden; /* 防止内容溢出 */

      /**滚动容器样式 */
      .scrollbar-container {
        scrollbar-width: none; /* Firefox */
        -ms-overflow-style: none; /* IE/Edge */
        flex: 1;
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

        :deep(.el-scrollbar__view) {
          display: block !important; /* 确保正确渲染 */
          min-height: 100%; /* 关键：允许内容扩展 */
        }

        :deep(.el-scrollbar) {
          .el-scrollbar__bar {
            display: none !important; // 使用!important确保覆盖
          }
          &:hover .el-scrollbar__bar {
            display: none !important; // 确保悬停时也不显示
          }
        }
        /* 确保Element Plus的滚动条也被隐藏 */
        :deep(.el-scrollbar__bar) {
          display: none !important;
          opacity: 0 !important;
          width: 0 !important;
          height: 0 !important;
        }
      }

      .card-container {
        display: grid;
        grid-template-columns: repeat(v-bind(columns), 1fr);
        gap: 18px;
        transition: grid-template-columns 0.3s ease;
      }

      .card-item {
        border-radius: 8px;
        display: flex;
        flex-direction: column;
        height: 380px;

        :deep(.el-card) {
          border-radius: 8px !important;
          box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
            4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
            -4px -4px 10px 0px rgba(59, 68, 81, 0.5),
            6px 6px 10px 0px rgba(0, 0, 0, 0.5) !important;
        }

        :deep(.el-card__header) {
          background-color: #3f444d !important;
          border-bottom: 1px solid #3f444d;
          padding: 0;
          flex-shrink: 0; /* 防止头部压缩 */
        }

        :deep(.el-card__body) {
          background-color: #3f444d !important;
          padding: 12px;
          flex: 1; /* 关键：占据剩余空间 */
          overflow: hidden; /* 可选：内容超出时滚动 */
        }

        :deep(.el-card__footer) {
          background-color: #3f444d !important;
          border-bottom: 1px solid #3f444d;
          padding: 0;
          flex-shrink: 0; /* 防止头部压缩 */
        }

        .card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: relative; // 新增
          padding: 0;
          height: 80px;

          .status-flags {
            position: absolute;
            margin-left: 0; /* 移除12px的左边距 */
            padding-left: 0; /* 确保无内边距 */
            left: 0;
            top: 50%;
            transform: translateY(-50%); // 垂直居中
            display: flex;
            flex-direction: column;
            gap: 4px;

            .status-flag {
              padding: 2px 8px;
              border-radius: 4px;
              font-size: 12px;
              font-weight: bold;
              text-align: center;
              color: white;
              width: 70px;

              &.status-info {
                background-color: white; // 白色
                color: #000; // 黑色字体
              }
              &.status-primary {
                background-color: #409eff; // 蓝色
                color: #000; // 黑色字体
              }
              &.status-success {
                background-color: #67c23a; // 绿色
                color: #000; //黑色字体
              }
              &.status-danger {
                background-color: #f56c6c; // 红色
                color: #000; // 黑色字体
              }
            }
          }

          .detail-content {
            text-align: right; // 右对齐
            margin-left: auto; // 推到右侧
            padding-right: 12px; // 与右边线对齐
            font-size: 12px;
            color: #e0e0e0;

            div {
              margin-bottom: 4px; // 行间距
              &:last-child {
                margin-bottom: 0;
              }
            }
          }
        }

        .card-body {
          font-size: 15px;
          color: #e0e0e0;
          height: 100%;
          width: 100%;
          overflow-y: auto;

          &::-webkit-scrollbar {
            display: none !important;
            width: 0 !important;
            height: 0 !important;
          }

          :deep(&::-webkit-scrollbar) {
            display: none !important;
            width: 0 !important;
            height: 0 !important;
          }

          .part-info {
            display: flex;
            gap: 12px;
            align-items: center;
          }
        }

        .card-footer {
          height: 90px;
          font-size: 15px;

          .part-info {
            display: flex;
            gap: 12px;
            align-items: center;
            overflow-y: auto;
          }
        }
      }

      .selected-card {
        border: 2px solid #febf3b !important;
        box-shadow: 0 0 10px rgba(254, 191, 59, 0.5) !important;
      }

      /**添加悬停结果*/
      .card-item:hover {
        cursor: pointer;
        transform: translateY(-2px);
        transition: transform 0.2s ease;
      }

      /* 确保滚动条正常工作 */
      .el-scrollbar {
        flex: 1; // 新增
        min-height: 0; // 关键

        :deep(.el-scrollbar__wrap) {
          padding: 10px;
          max-height: 100%; // 关键
        }

        :deep(.el-scrollbar__view) {
          min-height: 100%; // 关键
        }
      }
    }

    .area-c {
      height: 100%;
      background: #272f38;
      border-radius: 8px;
      box-shadow: -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
        2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
        -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
      padding: 10px;

      // 统一 Tabs 样式
      .el-tabs {
        height: 100%;
        display: flex;
        flex-direction: column;
        --el-tabs-header-height: 36px;
        // 选项卡头部
        :deep(.el-tabs__header) {
          background-color: #3f444d;
          border-radius: 6px;
          margin: 0;
          padding: 0 10px;

          // 选项卡项
          :deep(.el-tabs__item) {
            color: rgba(255, 255, 255, 0.7);
            font-size: default;
            padding: 0 16px;
            height: 36px;
            line-height: 36px;

            &.is-active {
              font-weight: 500;
            }

            &:hover {
              color: #febf3b;
              opacity: 0.8;
            }
          }

          // 激活指示条
          :deep(.el-tabs__active-bar) {
            background-color: #febf3b;
            height: 2px;
          }
        }

        // 选项卡内容
        :deep(.el-tabs__content) {
          order: 1;
          flex: 1;
          padding: 0;
          overflow-y: auto;
          color: #ffffff;
          background-color: #2a2f37;
          border-radius: 8px;
          margin-top: 8px;

          // 内容区域
          .el-tab-pane {
            height: 100%;
          }
        }
      }

      // 新增 tab-content 样式 (与第二页一致)
      .tab-content {
        scrollbar-width: none; /* Firefox */
        &::-webkit-scrollbar {
          display: none !important; /* Chrome/Safari */
          width: 0 !important; /* Chrome/Safari */
          height: 0 !important; /* Chrome/Safari */
        }

        flex: 1;
        display: flex;
        flex-direction: column;
        height: 100%;
        border-radius: 10px;
        background: #3f444d;
        box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
          4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
          -4px -4px 10px 0px rgba(59, 68, 81, 0.5),
          6px 6px 10px 0px rgba(0, 0, 0, 0.5);
        padding: 15px;
        overflow-y: auto;
        overflow-x: hidden;

        .button-container {
          display: flex;
          gap: 16px; /* 左右两部分间距 */
          align-items: stretch; /* 确保两侧高度一致 */
          width: 90%;
          margin: 0 auto; // 添加这行实现水平居中

          .start-btn-container {
            flex: 1;
            display: flex;
            justify-content: center;
          }

          .start-btn {
            flex: 1;
            height: auto; /**自适应高度*/
            font-size: 18px;
            padding: 20px 0; /* 增大按钮尺寸 */
          }

          .right-buttons {
            flex: 1;
            display: flex;
            flex-direction: column;
            width: 100%;
          }

          .button-row {
            display: flex;
            gap: 10px; /* 按钮间间距 */
            width: 100%;

            .report-btn,
            .inspect-btn {
              flex: 1; // 两个按钮平分宽度
              padding: 0 16px; // 使用与.search-btn相同的padding
              min-width: 0; // 允许内容溢出时自动调整
            }
          }

          .report-inspect-btn {
            flex: 1; /* 宽度自动填充 */
            min-width: calc(100% - 10px); /* 减去gap的宽度 */
          }
        }
      }

      .weld-input {
        :deep(.el-input__inner) {
          text-align: center;
          color: #000; // 确保文字颜色可见
        }

        :deep(.el-input__wrapper) {
          background-color: #fff !important;
        }
      }

      .custom-textarea :deep(.el-textarea__inner) {
        background-color: #ffffff; /* 与tab-content背景色一致 */
        color: black; /* 与正文文字颜色一致 */
        border: 1px solid #5a5f67; /* 添加边框 */
        font-size: 16px;
      }

      :deep(.el-input-number) {
        .el-input__wrapper {
          background-color: #ffffff !important; // 使用与tab-content一致的背景色
          color: #000 !important; // 使用与正文一致的字体颜色
          border-radius: 0 !important; // 移除圆角
          box-shadow: none !important; // 移除默认阴影
          border: 1px solid #5a5f67 !important; // 添加边框

          .el-input__inner {
            color: #000 !important; // 使用与正文一致的字体颜色
          }
        }

        // 增减按钮样式
        .el-input-number__decrease,
        .el-input-number__increase {
          background-color: #3f444d !important;
          color: #e0e0e0 !important;
          border-radius: 0 !important; // 移除按钮圆角
          border-color: #5a5f67 !important;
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

/**el-tab的样式*/
:deep(.el-tabs) {
  // 确保使用flex布局且方向正确
  display: flex;
  flex-direction: column;
  height: 100%;
  .el-tabs__header {
    order: 0;
    margin: 0 0 20px 0;
    border-bottom: none;

    .el-tabs__nav-wrap {
      &::after {
        display: none;
      }

      .el-tabs__nav-scroll {
        .el-tabs__nav {
          .el-tabs__item {
            width: 140px !important;
            height: 36px;
            line-height: 36px;
            padding: 0 16px !important;
            transition: all 0.3s ease;
            color: inherit;
            border-radius: 8px;
            background-color: transparent !important;

            &:hover:not(.is-active) {
              background-color: #469cd5 !important;
            }
          }

          .el-tabs__item.is-active {
            background-color: #469cd5 !important;
            color: #272f38 !important;
            box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
              -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
          }
        }
      }
    }
  }

  // 隐藏选中项下面的橙色条
  .el-tabs__active-bar {
    display: none !important;
  }
}

.dialog-footer {
  display: flex;
  justify-content: center;
  gap: 16px;
}

/* 新增的样式 */
:deep(.el-dialog) {
  position: fixed !important;
  left: 50% !important;
  top: 50% !important;
  transform: translate(-50%, -50%) !important;
  margin: 0 !important;
}

/* 确保对话框内容可见 */
:deep(.el-dialog__header),
:deep(.el-dialog__body) {
  background-color: #272f38;
  color: #ffffff;
}

/* 深度穿透控制输入框字体颜色 */
:deep(.el-input__inner) {
  color: black !important;
}

/* 确保标题可见 */
:deep(.el-dialog__title) {
  color: #ffffff !important;
}
</style>
