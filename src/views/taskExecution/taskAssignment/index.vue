<template>
  <div class="dict-container" ref="mainRef">
    <!-- 页面头部 -->
    <div class="header-container">
      <!--页面头部ToolBar-->
      <div class="page-header" ref="pageHeaderRef">
        <el-button
          type="primary"
          class="search-btn"
          :class="{ active: selectedShiftName === shiftOne }"
          @click="handleChangeShift(shiftOne)"
        >
          {{ shiftOne }}
        </el-button>
        <el-button
          type="primary"
          class="search-btn"
          :class="{ active: selectedShiftName === shiftTwo }"
          @click="handleChangeShift(shiftTwo)"
        >
          {{ shiftTwo }}
        </el-button>
        <el-select
          v-model="queryParams.taskTeam"
          placeholder="请选择班组"
          clearable
          @change="handleTeamChange"
        >
          <el-option
            v-for="item in teamList"
            :key="item.teamId"
            :label="item.teamName"
            :value="item.teamName"
          />
        </el-select>
        <el-button class="search-btn" @click="handleRefresh">刷新</el-button>
        <el-input
          placeholder="搜索条件"
          class="search-input"
          v-model="queryParams.searchValue"
        ></el-input>
        <el-button type="primary" class="search-btn" @click="handleSearch"
          >搜索</el-button
        >
        <el-button type="primary" class="search-btn" @click="handleExport"
          >导出</el-button
        >
        <!--全选，未派工，已派工按钮-->
        <el-radio-group
          v-model="queryParams.taskStatus"
          class="status-radio-group"
          @change="handleStatusChange"
        >
          <el-radio :value="workStatus.ALL"> 全部 </el-radio>
          <el-radio :value="workStatus.UNASSIGNED"> 未派工 </el-radio>
          <el-radio :value="workStatus.ASSIGNED"> 已派工 </el-radio>
        </el-radio-group>
      </div>
    </div>
    <!-- 使用栅栏布局组件 -->
    <GridLayout
      ref="gridLayoutRef"
      v-model:showRightPanel="showRightPanel"
      :showGridIcon="showGridIcon"
      :defaultShowRightPanel="true"
      :defaultRightPanelWidth="33"
      class="hide-scrollbar"
      @panel-toggle="handlePanelToggle"
    >
      <!-- 页面左侧内容 -->
      <template #left-panel>
        <div
          class="left-content-wrapper"
          style="height: 100%; display: flex; flex-direction: column"
        >
          <!-- B区：轮班任务区域 -->
          <div
            class="area-b"
            :style="{
              flex: isDExpanded ? '60%' : '100%',
              minHeight: isDExpanded ? '60%' : 'calc(100% - 40px)',
            }"
          >
            <CustomTable
              ref="customTableRef"
              :data="tableData"
              :columns="tableColumns"
              height="100%"
              style="width: 100%; overflow: auto"
              @row-dblclick="handleRowDblClick"
              @row-click="handleRowClick"
              :row-draggable="true"
              :row-class-name="tableRowClassName"
              class="overflow-hidden"
            >
              <template #lhqdh="{ row }">
                <div class="lhqdh-container">
                  <div class="text-line">{{ row.orderNumber || "" }}</div>
                  <div class="text-line">{{ row.billNumber || "" }}</div>
                </div>
              </template>
              <template #jhmc="{ row }">
                <div class="text-group">
                  <div class="text-line">{{ row.partNumber || "" }}</div>
                  <div class="text-line">{{ row.partName || "" }}</div>
                </div>
              </template>
              <template #drawNo="{ row }">
                <el-button
                  link
                  type="primary"
                  style="text-decoration: underline"
                  @click="handleGetDrawPdf(row)"
                >
                  {{ row.partDrawNum }}
                </el-button>
              </template>
              <template #taskChange="{ row }">
                <el-button
                  link
                  type="primary"
                  v-show="row.change !== '0' && row.change"
                  style="text-decoration: underline"
                  size="large"
                  @click="handleLoadChange(row)"
                >
                  ({{ row.change }})
                </el-button>
              </template>
              <template #remark="{ row }">
                <div class="text-group">
                  <div class="text-line" v-if="row.taskPlannerExp">
                    {{ row.taskPlannerExp }}
                  </div>
                  <div class="text-line" v-if="row.teamLeaderNotes">
                    {{ row.teamLeaderNotes }}
                  </div>
                </div>
              </template>
            </CustomTable>
          </div>

          <!-- D区控制按钮 -->
          <div class="d-toggle-wrapper">
            <div class="toggle-btn" @click="toggleD">
              <el-icon>
                <!-- 根据状态显示不同图标 -->
                <CaretBottom v-if="isDExpanded" />
                <CaretTop v-else />
              </el-icon>
            </div>
          </div>

          <!-- D区：派工记录区 -->
          <div
            class="area-d-wrapper"
            :style="{
              flex: isDExpanded ? '40%' : '0',
              minHeight: isDExpanded ? '40%' : '0',
            }"
          >
            <div
              class="area-d"
              :style="{
                display: isDExpanded ? 'flex' : 'none',
                flexDirection: 'column',
              }"
            >
              <!-- D区内容 -->
              <div class="d-content">
                <CustomTableNew
                  ref="diapatchRecordRef"
                  :data="dispatchRecordList"
                  :columns="dispatchRecordColumns"
                  :row-draggable="false"
                  height="100%"
                  style="width: 100%; overflow: auto"
                  class="fixed-header-table"
                >
                  <template #action="{ row }">
                    <el-button
                      link
                      type="primary"
                      style="text-decoration: underline"
                      size="large"
                      @click="handleCancelAssign(row)"
                    >
                      取消派工
                    </el-button>
                  </template>
                </CustomTableNew>
              </div>
            </div>
          </div>
        </div>
      </template>
      <!--页面右侧内容-->
      <template #right-panel ref="rightPanel">
        <div class="area-c">
          <el-tabs
            v-model="activeTab"
            class="panel-tabs"
            tab-position="top"
            style="height: 100%"
          >
            <el-tab-pane label="班组人员" name="workTeamMembers">
              <!--班组人员区域-->
              <div class="tab-content" ref="tabContentRef">
                <div class="right-content" style="overflow-y: auto">
                  <div class="team-button-container">
                    <el-button
                      v-for="(item, index) in filteredTeamList"
                      :key="item.teamId"
                      type="primary"
                      class="search-btn"
                      :class="{ active: selectedTeam === item.teamName }"
                      @click="handleChangeTeam(item)"
                    >
                      {{ item.teamName }}
                    </el-button>
                  </div>
                  <div style="margin-top: 16px" v-for="item in teamMembers">
                    <h3>—— {{ item.workerName }} ——</h3>
                    <!-- {{ item }} -->
                    <div class="personnel-list" v-if="item.children">
                      <div
                        v-for="member in item.children"
                        :key="member.id"
                        class="personnel-item"
                        @dragover.prevent
                        @dragenter="handleDragEnter($event, member)"
                        @dragleave="handleDragLeave($event, member)"
                        @drop="
                          handleDrop($event, member, queryParams.selectedShift)
                        "
                      >
                        <!--@click="handleClick(member)"-->
                        <div
                          class="personnel-circle"
                          :class="
                            ({ active: member.checked },
                            { 'drag-highlight': member.isDraggingOver })
                          "
                        >
                          <span>{{ member.workerName }}</span>
                          <!-- 任务完成数量 -->
                          <div class="task-count-in-circle">
                            {{ member.completeTaskCount }}/{{
                              member.dispatchTaskCount
                            }}
                          </div>
                          <!-- 复选框 -->
                          <el-checkbox
                            v-model="member.checked"
                            class="personnel-checkbox"
                            @change="updateSelectedMembers(member)"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </el-tab-pane>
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
                    <div>预测周期班数：{{ taskDetails.taskPredictCycle }}</div>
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
                    <div>强制关闭原因：{{ taskDetails.forceCloseReason }}</div>
                  </el-col>
                </el-row>

                <el-row :gutter="16">
                  <el-col :span="24">
                    <div>合并任务：</div>
                    <div style="margin-top: 10px; height: 200px">
                      <CustomTableNew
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
                      style="margin-top: 10px; height: 280px; overflow: hidden"
                    >
                      <CustomTableNew
                        ref="processContextTableRef"
                        :data="taskDetails.processContexts"
                        :columns="processContextTableColumns"
                        height="280px"
                        highlight-current-row
                        style="max-height: 100%; overflow-y: auto"
                        class="process-context-table"
                      >
                      </CustomTableNew>
                    </div>
                  </el-col>
                </el-row>
                <el-row :gutter="16">
                  <el-col :span="24">
                    <div>相关物料：</div>
                    <div
                      style="margin-top: 10px; height: 200px; overflow: hidden"
                    >
                      <CustomTableNew
                        ref="relatedMaterialTableRef"
                        :data="taskDetails.relatedMaterials"
                        :columns="relatedMaterialTableColumns"
                        height="200px"
                        style="max-height: 100%; overflow-y: auto"
                      >
                      </CustomTableNew>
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
                  <CustomTableNew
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
                  <CustomTableNew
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
                  <CustomTableNew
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
                  <CustomTableNew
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

  <!--变更查看弹窗-->
  <el-dialog
    v-model="viewChangeDialog"
    :style="{
      backgroundColor: '#fff',
      color: '#000',
      'border-radius': '8px',
      boxShadow:
        '-2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset, -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75), 2px 2px 4px 0px rgba(0, 0, 0, 0.75)',
    }"
    :draggable="true"
    :modal="false"
    align-center
    style="height: 650px; width: 950px; border-radius: 8px"
    title="变更查看"
  >
    <template #header>
      <h2>变更查看</h2>
    </template>
    <div class="changeContent">
      <div style="font-size: 16px; color: #333; height: 30px">
        清单号： {{ changeBillNumber }}
      </div>
      <div style="height: 600px">
        <CustomTableNew
          ref="changeRecordRef"
          :data="changeRecordList"
          :columns="changeRecordColumn"
          style="height: 550px; width: 100%"
        >
          <template #action="{ row }">
            <el-button
              link
              type="primary"
              v-if="row.changeImg"
              style="text-decoration: underline"
              size="large"
            >
              查看
            </el-button>
          </template>
        </CustomTableNew>
      </div>
    </div>
  </el-dialog>

  <!-- 进度条组件 -->
  <progress-bar ref="progressBar" @complete="onProgressComplete" />
</template>

<script setup>
import GridLayout from "@/components/GridLayout/index.vue";
//import CustomTable from "@/components/CustomTable/index.vue";
import CustomTable from "/src/views/taskExecution/taskAssignment/CustomTable.vue";
import CustomTableNew from "/src/views/taskExecution/reportingWorkInspection/CustomTable.vue";
import ProgressBar from "@/components/ProgressBar/index.vue";
import { ref, onMounted, watch } from "vue";
import { CaretTop, CaretBottom } from "@element-plus/icons-vue";
import { computed } from "vue";
import {
  getShiftTask,
  getTodayShiftType,
  getChangeTask,
  taskExport,
  getTaskToWorkerRecord,
  getTeamInfo,
  getTeamMember,
  dispatchTask,
  getTeamTaskById,
  cancelDispatch,
} from "../../../api/taskExecution/taskAssignment";
import { ElMessage } from "element-plus";
import PdfViewer from "./PdfViewer.vue";
import dayjs from "dayjs";
import useUserStore from "@/store/modules/user";
import useAppStore from "@/store/modules/app";
import {
  getTaskDetailById,
  getTaskExecuteRecordAndFeedback,
} from "/src/api/taskExecution/reportingWorkInspection.js";

// 用于记录右侧面板的百分比
const rightPanelWidthPercent = ref(26);
const appStore = useAppStore();
// 任务详情数据源
const taskDetails = ref({});
const mainRef = ref(null);
const processContextTableRef = ref(null);
// el-tab-pane的默认显示索引
const activeTab = ref("workTeamMembers");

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

onMounted(async () => {
  showRightPanel.value = true;
  // 载入班制
  await getDayShift();
  // 载入班组
  await getTeamList();
  // 载入轮班计划列表B区
  await getTurnListBArea();

  // 载入C区班制班组人员
  await getTeamUserList(selectedTeam.value);

  // 在组件挂载后确保表格行可拖拽
  nextTick(() => {
    const tableRows = document.querySelectorAll(".el-table__row");
    tableRows.forEach((row) => {
      row.setAttribute("draggable", "true");
    });
  });

  // 延迟观察确保DOM稳定
  setTimeout(setupTextOverflowDetection, 300);
});

// 计算右侧面板显示宽度
// 监听 appStore.sidebar.opened 的变化
watch(
  () => appStore.sidebar.opened,
  (newValue) => {
    if (newValue) {
      rightPanelWidthPercent.value = 26;
    } else {
      rightPanelWidthPercent.value = 24;
    }
  },
  { immediate: true } // 立即执行一次，初始化时也会根据当前值设置宽度
);

onBeforeUnmount(() => {
  if (resizeObserver.value) {
    resizeObserver.value.disconnect();
  }
});

const handleTableDataUpdate = () => {
  // 确保每次数据更新后重新检测
  nextTick(() => {
    const containers = document.querySelectorAll(".task-text-container");
    containers.forEach((container, index) => {
      const textSpan = container.querySelector(".task-text");
      const row = tableData.value[index];

      if (textSpan && row) {
        row.isTaskAliasOverflow = textSpan.scrollWidth > container.clientWidth;
      }
    });
  });
};

// 初始化组件
const gridLayoutRef = ref(null);
const pageHeaderRef = ref(null);
const customTableRef = ref(null);
const diapatchRecordRef = ref(null);
const progressBar = ref(null);
const changeRecordRef = ref(null);
const taskTextContainer = ref(null);
const pdfRef = ref(null);
const scale = ref(1);
// 栅栏布局状态
const showRightPanel = ref(true);
const showGridIcon = ref(true);
// 当天白班
const shiftOne = ref("");
// 当天晚班
const shiftTwo = ref("");
// 班制列表
const shiftList = ref([]);
// 选中的班次名称
const selectedShiftName = ref(null);
// 选中的班次的id
const selecterShiftNumber = ref(null);
// 班组列表
const teamList = ref([]);
// D区展开状态
const isDExpanded = ref(false);
// C区选中的班组
const selectedTeam = ref(null);
// 查看图纸弹窗
const viewDrawingDialog = ref(false);
// B区轮班计划选中的行
const selectRowDetail = ref(null);
// 图纸查看搜索框
const filterText = ref("");
// 显示变更对话框
const viewChangeDialog = ref(false);
// 变更查看界面的清单号
const changeBillNumber = ref(null);
// 显示变更查看界面的令号
const changeOrderNumber = ref(null);
// 图纸查看界面，当前选中的图号
const currenFile = ref(null);
// 初始化图纸url路径
const fileUrl = ref(null);
// 默认是pdf
const isPdf = ref(true);
// 选中的teamTaskIid
const selectTeamTaskIid = ref(null);
// 工作状态
const workStatus = {
  ALL: "all",
  UNASSIGNED: "unassigned",
  ASSIGNED: "assigned",
};
// 班组长1姓名
const teamLeaderNameOne = ref(null);
// 班组长2姓名
const teamLeaderNameTwo = ref(null);

// 添加 isTaskAliasOverflow 字段到 tableData
const initTableData = () => {
  tableData.value = tableData.value.map((item) => ({
    ...item,
    isTaskAliasOverflow: false,
  }));
};

// 观察任务内容列的宽度变化
const taskTextContainers = ref([]);
const resizeObserver = ref(null);

const setupTextOverflowDetection = () => {
  if (resizeObserver.value) {
    resizeObserver.value.disconnect();
  }

  resizeObserver.value = new ResizeObserver((entries) => {
    entries.forEach((entry) => {
      const container = entry.target;
      const textSpan = container.querySelector(".task-text");
      const rowId = container.getAttribute("data-row-id"); // 改为使用 ID

      if (textSpan && rowId) {
        let row = tableData.value.find((item) => item.id === rowId);
        if (row) {
          const isOverflow = textSpan.scrollWidth > container.clientWidth + 1;
          // 确保响应式更新
          row.isTaskAliasOverflow = isOverflow;
          row = { ...row }; // 创建新对象触发响应式更新
        }
      }
    });
  });

  nextTick(() => {
    const containers = document.querySelectorAll(".task-text-container");
    containers.forEach((container) => {
      const rowId = container.getAttribute("data-row-id");
      if (rowId) {
        resizeObserver.value.observe(container);
      }
    });
  });
};

// 页面ToolBar查询参数
const queryParams = ref({
  selectedShift: "" /*选中的班制*/,
  taskTeam: "" /*班组名称*/,
  searchValue: "" /**检索值 */,
  taskStatus: workStatus.ALL /**派工状态 */,
});

// 初始化轮班计划数据
const tableData = ref([]);

// 轮班计划列
const tableColumns = ref([
  {
    label: "序",
    prop: "id",
    width: 55,
  },
  {
    prop: "",
    label: "部件",
    slot: "lhqdh",
    width: 170,
  },
  {
    prop: "",
    label: "零部件",
    slot: "jhmc",
    width: 170,
  },
  {
    prop: "",
    label: "图号",
    slot: "drawNo",
    width: 120,
  },
  {
    label: "任务内容",
    prop: "taskContent",
    width: 260,
    showOverflowTooltip: true,
  },
  {
    label: "数量",
    prop: "quantity",
    width: 75,
  },
  {
    label: "工时",
    prop: "taskHour",
    width: 80,
  },
  {
    label: "接头",
    prop: "weldSeamNum",
    width: 150,
  },
  {
    label: "当班派工",
    prop: "dispatchTeam",
    width: 160,
  },
  {
    label: "历史派工",
    prop: "historyDispatchTeam",
    width: 190,
  },
  {
    label: "班组",
    prop: "teamName",
    width: 100,
  },
  {
    prop: "",
    label: "变更",
    slot: "taskChange",
    align: "center",
    width: 150,
  },
  {
    prop: "",
    label: "备注",
    slot: "remark",
    width: 200,
  },
]);

const partDataColumn = ref([
  {
    label: "图号",
    prop: "partDrawNum",
  },
]);

// 初始化派工记录列表
const dispatchRecordList = ref([]);

// 派工记录列
const dispatchRecordColumns = ref([
  {
    label: "序",
    prop: "id",
    width: 60,
  },
  {
    label: "班制",
    prop: "dispatchToShift",
    width: 100,
  },
  {
    label: "班组",
    prop: "dispatchToTeam",
  },
  {
    label: "员工",
    prop: "dispatchToMembers",
  },
  {
    label: "派工时间",
    prop: "dispatchTime",
  },
  {
    prop: "",
    label: "操作",
    slot: "action",
    align: "center",
  },
]);

// 初始化变更列表
const changeRecordList = ref([]);

// 变更列
const changeRecordColumn = ref([
  {
    label: "日期",
    prop: "changeDate",
  },
  {
    label: "变更人",
    prop: "changeBy",
  },
  {
    label: "变更描述",
    prop: "changeDesc",
  },
  {
    label: "类型",
    prop: "type",
  },
  {
    prop: "",
    label: "操作",
    slot: "action",
    align: "center",
  },
]);

const teamMembers = ref([]);

const nextTeamMembers = ref([]);

// 进度条完成回调
const onProgressComplete = () => {
  console.log("进度条加载完成");
};

// 处理面板切换事件
const handlePanelToggle = (isOpen) => {
  showRightPanel.value = isOpen;
};

// 获取当天班制
const getDayShift = async () => {
  const res = await getTodayShiftType();
  if (res.code === 200) {
    shiftList.value = res.data;
    shiftList.value.forEach((item) => {
      item.value =
        item.shiftMonth + "-" + item.shiftDay + " " + item.shiftTypeName + "班";
    });
  }
  console.log(shiftList.value);
  shiftOne.value = shiftList.value[0].value;
  shiftTwo.value = shiftList.value[1].value;
  selectedShiftName.value = shiftOne.value;
  selecterShiftNumber.value = shiftList.value[0].shiftNumber;
  queryParams.value.selectedShift = shiftList.value[0].shiftNumber;
};

// 根据清单号获取件号、图号列表
const partDataList = ref([
  {
    partNum: "1/1",
    partDesc: "零件名称1",
    partDrawNum: "F0022020014650",
    fileUrl: "/src/assets/images/login-background.jpg",
  },
  {
    partNum: "1/2",
    partDesc: "零件名称1",
    partDrawNum: "F0022020024650",
    fileUrl: "/src/assets/images/login-background.jpg",
  },
  {
    partNum: "1/3",
    partDesc: "零件名称1",
    partDrawNum: "F0022020024650",
    fileUrl: "/src/assets/images/login-background.jpg",
  },
  {
    partNum: "1/4",
    partDesc: "零件名称1",
    partDrawNum: "F0022020034650",
    fileUrl: "/src/assets/images/login-background.jpg",
  },
]);

// 获取班组信息列表
const getTeamList = async () => {
  try {
    const res = await getTeamInfo();
    if (res.code === 200) {
      teamList.value = [{ teamId: "all", teamName: "全部" }, ...res.data];
      // 默认选中第一个班组
      if (teamList.value.length > 0) {
        queryParams.value.taskTeam = teamList.value[0].teamName;
      }

      if (teamList.value.length > 1) {
        selectedTeam.value = teamList.value[1].teamName;
      }
    }
  } catch (error) {
    console.log(error);
  }
};

// 添加一个计算属性来动态设置B区高度
const bAreaHeight = computed(() => {
  return isDExpanded.value ? "calc(60% - 10px)" : "calc(100% - 40px)";
});

// 添加一个计算属性来设置D区高度
const dAreaHeight = computed(() => {
  return isDExpanded.value ? "calc(40% - 10px)" : "0";
});

// 切换D区状态
const toggleD = () => {
  isDExpanded.value = !isDExpanded.value;

  // 添加延迟确保DOM更新完成
  setTimeout(() => {
    if (customTableRef.value && customTableRef.value.doLayout) {
      customTableRef.value.doLayout();
    }
    if (diapatchRecordRef.value && diapatchRecordRef.value.doLayout) {
      diapatchRecordRef.value.doLayout();
    }
  }, 50);
};

// 载入轮班计划B区
const getTurnListBArea = async () => {
  try {
    // 开启进度条
    progressBar.value?.start();
    // 确保初始化 overflow 状态
    tableData.value = tableData.value.map((item) => ({
      ...item,
      isTaskAliasOverflow: false,
    }));
    let params = {
      shiftNumber: queryParams.value.selectedShift,
      taskTeam: null,
      searchValue: queryParams.value.searchValue,
      taskStatus: null,
    };
    if (queryParams.value.taskTeam !== "全部") {
      params.taskTeam = queryParams.value.taskTeam;
    }
    if (queryParams.value.taskStatus === "all") {
      params.taskStatus = "0";
    } else if (queryParams.value.taskStatus === "assigned") {
      params.taskStatus = "1";
    } else if (queryParams.value.taskStatus === "unassigned") {
      params.taskStatus = "2";
    }
    // 这里接入后端接口
    const res = await getShiftTask(params);
    if (res.code === 200) {
      // 添加序号列
      tableData.value = res.data.map((item, index) => ({
        ...item,
        id: index + 1, // 添加从1开始的序号
      }));
    }
    if (tableData.value) {
      // 选中第一行的teamTaskIid
      selectTeamTaskIid.value = tableData.value[0].teamTaskIid;
      // 首行选中
      customTableRef.value.setCurrentRow(tableData.value[0]);
      // 载入D区数据
      await getAssignedListDArea(
        tableData.value[0].teamTaskIid,
        tableData.value[0]
      );
    }
    // 数据加载完成后
    nextTick(() => {
      setupTextOverflowDetection();
      handleTableDataUpdate();
    });
  } catch (error) {
    console.error("载入轮班作业计划失败", error);
  } finally {
    progressBar.value?.complete();
  }
};

// 载入派工记录D区
const getAssignedListDArea = async (value, row) => {
  try {
    progressBar.value?.start();
    let params = {
      teamTaskIid: value,
      shiftNumber: queryParams.value.selectedShift,
      taskTeam: null,
    };
    if (queryParams.value.taskTeam !== "全部") {
      params.taskTeam = queryParams.value.taskTeam;
    }
    const res = await getTaskToWorkerRecord(params);
    if (res.code === 200) {
      dispatchRecordList.value = res.data.map((item, index) => ({
        ...item,
        id: index + 1,
        dispatchTime: dayjs(item.dispatchTime).format("YYYY-MM-DD HH:mm:ss"),
      }));
    }

    if (row) {
      console.log("row", row);
      // 获取任务详情
      await getTaskDetail(row.taskIid, row.teamTaskNumber);
      // 获取执行记录与反馈
      await getTaskExecuteRecord(row.teamTaskNumber);
    }
  } catch (error) {
    console.error("载入派工记录D区失败", error);
  } finally {
    progressBar.value?.complete();
  }

  // 首行选中
  diapatchRecordRef.value.setCurrentRow(dispatchRecordList.value[0]);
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
      if (Array.isArray(taskDetails.value.processContexts)) {
        const currentRow = taskDetails.value.processContexts.find(
          (item) => item.node === "当前"
        );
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
    console.log("!!!!", params);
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

// 点击C区班组按钮
const handleChangeTeam = (item) => {
  selectedTeam.value = item.teamName;
  // 载入C区班制班组人员
  getTeamUserList(selectedTeam.value);
};

// 点击B区图号按钮
const handleGetDrawPdf = async (row) => {
  if (!row) return;

  // 拼接url查看图纸
  await getTokenAndOpenViewer(row.partDrawNum);
};

async function getTokenAndOpenViewer(str) {
  try {
    // 获取token
    const tokenResponse = await fetch("/drawApi/Token/getToken");
    if (!tokenResponse.ok) {
      throw new Error(`HTTP error! status: ${tokenResponse.status}`);
    }
    const token = await tokenResponse.text();
    console.log("获取的token:", token);

    // 生成URL
    const now = dayjs().format("YY-MM-DD HH:mm");
    const url = `http://172.16.224.16:12345/drawingviewer/index?token=${token}&code=${str}&watermark=${
      useUserStore().name
    }      ${now}`;

    // 打开URL (浏览器环境)
    window.open(url, "_blank");

    // 如果是Node.js环境，可以使用:
    // require('open')(url);
  } catch (error) {
    console.error("Error:", error);
  }
}

//#region ===========拖拽相关开始===========
// 拖拽功能
const handleDragOver = (e) => {
  e.preventDefault();
};

const handleDragEnter = (e, member) => {
  e.preventDefault();
  // 设置当前成员的isDraggingOver属性为true，触发高亮样式
  member.isDraggingOver = true;
};

const handleDragLeave = (e, member) => {
  e.preventDefault();
  // 设置当前成员的isDraggingOver属性为false，取消高亮样式
  member.isDraggingOver = false;
};

// 在父组件中添加拖放处理逻辑
const handleDrop = (e, member, shiftvalue) => {
  e.preventDefault();
  console.log("handleDrop:", shiftvalue);
  // 重置拖拽高亮状态
  teamMembers.value.forEach((m) => (m.isDraggingOver = false));
  nextTeamMembers.value.forEach((m) => (m.isDraggingOver = false));

  try {
    // 获取拖拽数据并解析
    const data = e.dataTransfer.getData("application/json");
    console.log("接收到的拖拽数据:", data); // 调试日志

    if (!data) {
      return;
    }

    const rowData = JSON.parse(data);

    // 在表格数据中查找对应行
    const targetRow = tableData.value.find((item) => item.id === rowData.id);
    console.log("解析后的数据:", targetRow); // 调试日志
    if (!targetRow) {
      console.error("未找到对应的行数据");
      return;
    }

    // 获取已选人员
    const selectedMembers = [];
    teamMembers.value.forEach((item) => {
      if (item.children) {
        item.children.forEach((child) => {
          if (child.checked) {
            selectedMembers.push(child);
          }
        });
      }
    });

    // 根据业务需求处理派工逻辑
    if (selectedMembers.length > 0) {
      handleTaskAssign(
        targetRow,
        queryParams.value.selectedShift,
        2,
        selectedMembers
      );
    } else {
      handleTaskAssign(
        targetRow,
        queryParams.value.selectedShift,
        1,
        member.workerIid
      );
    }
  } catch (error) {
    console.error("解析拖拽数据失败:", error);
  }
};

//#endregion ===========拖拽相关结束===========

// 点击A区班制按钮响应的事件
const handleChangeShift = (value) => {
  selectedShiftName.value = value;

  const res = shiftList.value.find((item) => item.value === value);
  selecterShiftNumber.value = res.shiftNumber;
  queryParams.value.selectedShift = res.shiftNumber;
  getTurnListBArea();
};

// 当当班派工列有数据时候
// 行样式处理函数
const tableRowClassName = ({ row, rowIndex }) => {
  // 根据行数据条件设置不同样式
  if (row.dispatchTeam) {
    if (row.dispatchTeam.length > 0) {
      return "completed-row";
    }
  }
  return "";
};

// 点击A区刷新按钮
const handleRefresh = async () => {
  await getTurnListBArea();
};

// 点击A区搜索按钮
const handleSearch = () => {
  // 载入轮班计划列表B区
  getTurnListBArea();
};

// 任务派工
const handleTaskAssign = async (data, shiftvalue, value, objectValue) => {
  let params = {
    teamTaskIid: "",
    taskDispatchList: [],
  };
  let personnelValue = {
    shiftNumber: "",
    taskTeam: "",
    worker: "",
  };
  params.teamTaskIid = data.teamTaskIid;
  // 如果value为1，默认是派工给一个人
  if (value === 1) {
    // 设置班制
    personnelValue.shiftNumber = shiftvalue;
    // 设置班组
    personnelValue.taskTeam = selectedTeam.value;
    // 设置被派工人员
    personnelValue.worker = objectValue;
    params.taskDispatchList.push(personnelValue);
  } else {
    // 派工给多个人员
    // 班制1
    // const shift1 = shiftList.value[0].shiftNumber;
    objectValue.forEach((member) => {
      params.taskDispatchList.push({
        shiftNumber: shiftvalue,
        taskTeam: selectedTeam.value,
        worker: member.workerIid,
      });
    });
  }

  console.log("派工", params);
  try {
    // 开启进度条
    progressBar.value?.start();
    // 调用接口，派工
    const res = await dispatchTask(params);
    if (res.code === 200) {
      ElMessage.success("派工完成！");
    } else {
      const errorValue = "派工失败！失败原因" + res.msg;
      ElMessage.error(errorValue);
    }
    teamMembers.value.forEach((item) => {
      if (item.children) {
        item.children.forEach((child) => {
          child.isDraggingOver = false;
          child.checked = false;
        });
      }
    });
  } catch (error) {
    console.error(error);
  } finally {
    // 调用接口，更新D区派工数据
    await getAssignedListDArea(data.teamTaskIid, data);
    // console.log("data.teamTaskIid", data.teamTaskIid);
    // 调用方法，根据teamTaskIid更新数据
    await updateByTeamTaskIid(data.teamTaskIid);
    // 更新班组人员表，获取最新派工和完成数量等信息
    await getTeamUserList(selectedTeam.value);
    // 当前班制人员和下一班制人员选中全部取消
    teamMembers.value.forEach((item) => {
      if (item.children) {
        item.children.forEach((child) => {
          child.isDraggingOver = false;
          child.checked = false;
        });
      }
    });
    progressBar.value?.complete();
  }
};

// 双击事件
const handleRowDblClick = (row, rowIndex) => {
  // 获取当前班制和下一班制已选人员
  const selectedMembers = [];
  teamMembers.value.forEach((item) => {
    if (item.children) {
      item.children.forEach((child) => {
        if (child.checked) {
          selectedMembers.push(child);
        }
      });
    }
  });
  selectTeamTaskIid.value = row.teamTaskIid;
  if (selectedMembers.length === 0) {
    ElMessage.error("请选择被派工人员");
    return;
  }
  handleTaskAssign(row, queryParams.value.selectedShift, 2, selectedMembers);
};

// 取消派工
const handleCancelAssign = async (row) => {
  if (row.guidCode) {
    // 调用接口,取消派工
    const params = {
      guidCode: row.guidCode,
    };
    const res = await cancelDispatch(params);
    if (res.code === 200) {
      ElMessage.success("取消派工成功！");
      /// 根据teamTaskIid更新B区
      updateByTeamTaskIid(selectTeamTaskIid.value);
      /// 根据teamTaskIid更新D区
      getAssignedListDArea(selectTeamTaskIid.value, row);
      // 更新C区
      getTeamUserList(selectedTeam.value);
    }
  } else {
    ElMessage.error("请选中行后，取消派工！");
    return;
  }
};

// 按钮组改变响应的事件
const handleStatusChange = (value) => {
  queryParams.value.taskStatus = value;

  getTurnListBArea();
};

// 点击变更按钮
const handleLoadChange = async (row) => {
  // 清单号
  changeBillNumber.value = row.billNumber;
  // 令号
  changeOrderNumber.value = row.orderNumber;
  // 调用接口获取变更数据
  const params = {
    billNumber: row.billNumber,
    orderNumber: row.orderNumber,
  };
  const res = await getChangeTask(params);
  if (res.code === 200) {
    changeRecordList.value = res.data.map((item) => ({
      ...item,
      changeDate: dayjs(item.changeDate).format("YYYY-MM-DD"), // 只保留年月日
    }));
  }
  viewChangeDialog.value = true;
};

// 点击查看图纸的图号行
const handleDrawNoClick = (row, event, column) => {
  currenFile.value = row.partDrawNum;
  //const textUrl = URL('/src/assets/images/login-background.jpg')
  const url = row.fileUrl;
  if (!url) {
    ElMessage.error("文件路径不存在");
    return;
  }
  // 判断文件类型（例如根据后缀）
  // const fileExtension = url ? url.split('.').pop().toLowerCase() : '';
  // isPdf.value = fileExtension === 'pdf';
  // // 设置文件的url
  // fileUrl.value = url;
};

// 点击导出按钮
const handleExport = async () => {
  try {
    // 开启进度条
    progressBar.value?.start();
    console.log(queryParams.value);
    let params = {
      shiftNumber: queryParams.value.selectedShift,
      taskTeam: [],
      searchValue: null,
      taskStatus: null,
    };
    if (queryParams.value.taskTeam !== "全部") {
      params.taskTeam.push(queryParams.value.taskTeam);
    } else if (queryParams.value.taskTeam === "全部") {
      params.taskTeam = [];
    }
    if (queryParams.value.taskStatus === "all") {
      params.taskStatus = "0";
    } else if (queryParams.value.taskStatus === "assigned") {
      params.taskStatus = "1";
    } else if (queryParams.value.taskStatus === "unassigned") {
      params.taskStatus = "2";
    }
    console.log(params);
    const res = await taskExport(params);
    // 创建blob对象
    const blob = new Blob([res], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    // 获取文件名（如果后端返回了 Content-Disposition）
    let filename = "轮班作业计划列表.xlsx";
    const disposition = res.headers?.["content-disposition"];
    if (disposition) {
      const fileNameRegex = /filename[*]?=([^;]+)/i;
      const matches = fileNameRegex.exec(disposition);

      if (matches && matches[1]) {
        // 处理带编码的文件名（UTF-8 编码）
        const utf8FilenameRegex = /UTF-8''([\w%\-\.]+)/i;
        const defaultFilenameRegex = /filename="?([^"]+)"?/;

        let utf8Matches = disposition.match(utf8FilenameRegex);
        if (utf8Matches && utf8Matches[1]) {
          filename = decodeURIComponent(utf8Matches[1]);
        } else if (
          (utf8Matches = disposition.match(defaultFilenameRegex)) &&
          utf8Matches[1]
        ) {
          filename = utf8Matches[1];
        }
      }
    }
    // 创建下载链接并触发浏览器下载
    const downloadUrl = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(downloadUrl);
  } catch (error) {
    console.log(error);
    ElMessage.error("文件导出失败");
  } finally {
    // 关闭进度条
    progressBar.value?.complete();
  }
};

// 过滤全部后的班组
const filteredTeamList = computed(() => {
  return teamList.value.filter((item) => item.teamName !== "全部");
});

// 根据班制班组获取班组成员
const getTeamUserList = async (taskTeam) => {
  try {
    progressBar.value?.start();
    const params = {
      taskTeam: taskTeam,
    };
    const res = await getTeamMember(params);
    if (res.code === 200) {
      teamMembers.value = res.data.teamList.map((item) => ({
        ...item,
        checked: false,
        isDraggingOver: false,
      }));
      teamMembers.value.forEach((item, index) => {
        if (item.children && item.children.length > 0) {
          item.children = item.children.map((item) => ({
            ...item,
            checked: false,
            isDraggingOver: false,
          }));
        }
      });

      // 首先清空默认班组长的数据
      teamLeaderNameOne.value = null;
      teamLeaderNameTwo.value = null;
      // 判断是不是班组长
      if (teamMembers.value) {
        teamMembers.value.forEach((item) => {
          if (item.leaderFlag) {
            teamLeaderNameOne.value = item.workerName;
          }
        });
      }
      // 判断是不是班组长
      if (nextTeamMembers.value) {
        nextTeamMembers.value.forEach((item) => {
          if (item.leaderFlag) {
            teamLeaderNameTwo.value = item.workerName;
          }
        });
      }
    }
  } catch (error) {
    console.error("获取班组人员信息列表失败:" + error);
  } finally {
    progressBar.value?.complete();
  }
};

// 根据班组作业计划id更新状态
const updateByTeamTaskIid = async (value) => {
  if (!value) {
    ElMessage.error("轮班作业计划id不可为空！");
    return;
  }
  try {
    const params = {
      teamTaskIid: value,
    };
    console.log("params", params);
    const res = await getTeamTaskById(params);
    if (res.code === 200) {
      console.log(res.data);
      const index = tableData.value.findIndex(
        (item) => item.teamTaskIid === value
      );
      if (index !== -1) {
        Object.assign(tableData.value[index], res.data);
        // 获取任务详情
        await getTaskDetail(res.data.taskIid, res.data.teamTaskNumber);
        // 获取执行记录与反馈
        await getTaskExecuteRecord(res.data.teamTaskNumber);
      }
    }
  } catch (error) {
    ElMessage.error("更新轮班作业计划失败！错误原因：" + error);
  }
};

// 选中行，获取D区
const handleRowClick = (row) => {
  selectTeamTaskIid.value = row.teamTaskIid;
  getAssignedListDArea(row.teamTaskIid, row);
  showRightPanel.value = true;
};

// 班组选择改变响应的事件
const handleTeamChange = (value) => {
  // 刷新轮班作业计划列表
  getTurnListBArea();
};

// 点击人员按钮响应的事件
const handleClick = (member) => {
  member.checked = !member.checked;
  if (member.checked) {
    member.isDraggingOver = true;
  } else {
    member.isDraggingOver = false;
  }
};

// 选中人员响应的事件
const updateSelectedMembers = (member) => {
  console.log("member", member);
  if (member.checked) {
    member.isDraggingOver = true;
  } else {
    member.isDraggingOver = false;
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

  /* 添加以确保内容区域充满容器 */
  :deep(.grid-layout-container) {
    width: 100%;
    height: 100%;
  }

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
    margin-left: 12px;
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

  /* 左侧面板内部样式*/
  :deep(.left-panel) {
    height: 100%;
    display: flex;
    flex-direction: column;
    overflow: hidden;

    .left-content-wrapper {
      display: flex;
      flex-direction: column;
      height: 100%;
      gap: 8px;
    }

    /* B区样式 */
    .area-b {
      display: flex;
      flex-direction: column;
      background: #3f444d;
      border-radius: 8px;
      padding: 15px;
      overflow: hidden;
      height: v-bind(bAreaHeight); /* 使用动态计算的高度 */
      transition: height 0.3s ease;

      .text-groups {
        width: 100%;
        display: block;
      }

      :deep(.el-table__body-wrapper) {
        overflow-x: auto !important; /* 确保水平滚动可用 */
      }

      .task-text-container {
        display: block;
        width: 100%;
        overflow: hidden;

        .task-text {
          display: block;
          width: 100%;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
      }
    }

    /* D区控制按钮包装器 */
    .d-toggle-wrapper {
      position: relative;
      height: 10px; // 减少按钮区域高度
      margin: 0; // 减少上下边距
    }

    /* 切换按钮 */
    .toggle-btn {
      position: absolute;
      top: -15px; // 微调按钮位置，使其更居中
      left: 50%;
      transform: translateX(-50%);
      width: 30px; // 减小按钮大小
      height: 30px;
      background: #272f38;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      z-index: 10;
      box-shadow: -2px 2px 4px rgba(0, 0, 0, 0.2),
        2px -2px 4px rgba(255, 255, 255, 0.1);
      transition: all 0.3s ease;

      .el-icon {
        color: #febf3b;
        font-size: 18px; // 减小图标大小
        transition: transform 0.3s ease;
      }

      &:hover {
        background: #2d3540;
        transform: translateX(-50%) scale(1.05);
      }
    }

    /* D区样式 */
    .area-d-wrapper {
      overflow: hidden;
      height: v-bind(dAreaHeight); /* 使用动态计算的高度 */
      transition: height 0.3s ease;
    }

    .area-d {
      display: flex;
      flex-direction: column;
      height: 100%;
      background: #3f444d;
      border-radius: 8px;
      overflow: hidden;
      .d-content {
        flex: 1;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        padding: 15px;
      }
    }

    .fixed-header-table {
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow: hidden !important;

      :deep(.el-table) {
        flex: 1;
        display: flex;
        flex-direction: column;
        height: 100%;

        .el-table__header-wrapper {
          position: sticky;
          top: 0;
          z-index: 10;
          background: #3f444d; // 匹配你的背景色
        }

        .el-table__body-wrapper {
          flex: 1;
          overflow: auto;
        }
      }
    }
  }

  /* 右侧面板内部样式*/
  :deep(.right-panel) {
    .area-c {
      height: 100% !important;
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
          background-color: #3f444d !important;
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
    }

    .team-button-container {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
    }

    .personnel-list {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      padding: 10px;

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
}

/* 弹窗相关样式 */
.dialog-header {
  width: 100%;
  text-align: center;
  margin: 0 auto;
  h2 {
    color: #333;
    font-size: 24px;
    margin: 0px;
  }
}

/* 图纸查看弹窗内容样式 */
.drawing-main-container {
  display: flex;
  gap: 20px;
  padding: 15px;
  height: 100%;

  .drawing-container {
    padding: 10px;
    color: white;
    width: 250px;
    height: 600px;

    :deep(.el-input) {
      width: 160px !important;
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
          color: rgba(255, 255, 255, 0.6);
        }
      }
    }
  }

  .drawing-pdf {
    flex: 1;
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  .preview-container {
    flex: 1;
    overflow: auto;
    position: relative;
    border: 1px solid #444;
    background-color: #f5f5f5;
  }

  .pdf-viewer {
    width: 100%;
    height: 100%;
  }

  .image-viewer {
    max-width: 100%;
    max-height: 100%;
    display: block;
    margin: auto;
    transform-origin: center center;
    transition: transform 0.25s ease;
  }
}

.changeContent {
  height: 100%;
  overflow: hidden;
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

// 自定义行样式
:deep(.el-table .completed-row) {
  background-color: #7bbd7b !important; // 浅绿色 - 已完成
}

/**el-tab的样式*/
:deep(.el-tabs) {
  // 确保使用flex布局且方向正确
  display: flex;
  flex-direction: column;
  height: 100%;

  .el-tabs__header {
    background-color: #3f444d !important;
    border-radius: 6px;
    margin: 0;
    padding: 0 10px;
    order: 0;
    margin-bottom: 10px;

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

  .el-tabs__content {
    flex: 1;
    height: 100%;
    overflow: hidden;

    .el-tab-pane {
      height: 100%;

      .tab-content {
        height: 100%;

        .right-content {
          height: calc(100% - 10px); // 减去标签页标题高度
          overflow-y: auto;
          scrollbar-width: none;
        }

        .right-content::-webkit-scrollbar {
          display: none;
          width: 0 !important;
          height: 0 !important;
        }
      }
    }
  }

  // 隐藏选中项下面的橙色条
  .el-tabs__active-bar {
    display: none !important;
  }
}

.custom-textarea :deep(.el-textarea__inner) {
  background-color: #ffffff; /* 与tab-content背景色一致 */
  color: black; /* 与正文文字颜色一致 */
  border: 1px solid #5a5f67; /* 添加边框 */
  font-size: 16px;
}
</style>
