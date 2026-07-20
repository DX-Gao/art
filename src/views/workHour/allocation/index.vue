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
            placeholder="搜索条件"
            class="search-input"
            clearable
            v-model="queryParams.searchValue"
          />
          <el-button type="primary" class="search-btn" @click="handleSearch"
            >搜索</el-button
          >
          <div style="display: flex; align-items: center">
            <el-radio-group
              @change="changeVideo"
              class="status-radio-group"
              v-model="componentStatus"
            >
              <el-radio :label="0">全部</el-radio>
              <el-radio :label="1">未提交</el-radio>
              <el-radio :label="2">已提交</el-radio>
            </el-radio-group>
          </div>
          <!-- <el-button class="circle-btn" size="small" @click="handleRefresh">
            <el-icon><Refresh /></el-icon>
          </el-button>
          <el-button class="circle-btn" size="small" @click="handleTaskAdd">
            <el-icon><CirclePlus /></el-icon>
          </el-button> -->
        </div>
      </div>
      <!-- 使用栅栏布局组件 -->
      <div class="main-content">
        <GridLayout
          ref="gridLayoutRef"
          :defaultShowRightPanel="true"
          v-model:showRightPanel="showRightPanel"
          :showGridIcon="showGridIcon"
          :defaultRightPanelWidth="33"
          :storageKey="PLANRightPanelWidth"
          @panel-toggle="handlePanelToggle"
        >
          <!-- 左侧面板内容 -->
          <template #left-panel>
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
          </template>
          <template #right-panel>
            <!--tab切换-->
            <div class="area-c">
              <el-tabs
                v-model="activeRightTab"
                class="panel-tabs"
                tabPosition="top"
                style="height: 100%"
              >
                <el-tab-pane label="工时分配" name="WorkReporting">
                  <!--区域X 工时分配-->
                  <div class="tab-content">
                    <!-- <h4 style="text-align: center; margin-top: 10px">
                      工时分配详情
                    </h4> -->
                    <!--工时分配-->
                    <div>
                      <el-form label-width="110px">
                        <el-row :gutter="16" class="form-row">
                          <el-col :span="24" style="height: 32px">
                            <el-form-item label="令号/清单号：">
                              {{ taskDetails.orderNum }}/
                              {{ taskDetails.billNum }}
                            </el-form-item>
                          </el-col>
                        </el-row>

                        <el-row :gutter="16" class="form-row">
                          <el-col :span="12">
                            <!-- <div>项目名：{{ taskDetails.taskCompName }}</div> -->
                            <el-form-item label="项目名：">
                              {{ taskDetails?.taskCompName }}
                            </el-form-item>
                          </el-col>
                          <el-col :span="12">
                            <!-- <div>部件名：{{ taskDetails.partCompName }}</div> -->
                            <el-form-item label="部件名：">
                              {{ taskDetails.partCompName }}
                            </el-form-item>
                          </el-col>
                        </el-row>

                        <el-row :gutter="16" class="form-row">
                          <el-col :span="12">
                            <!-- <div>件号：{{ taskDetails.partNum }}</div> -->
                            <el-form-item label="件号：">
                              {{ taskDetails.partNum }}
                            </el-form-item>
                          </el-col>
                          <el-col :span="12">
                            <!-- <div>图号：{{ taskDetails.partDrawNum }}</div> -->
                            <el-form-item label="图号：">
                              {{ taskDetails.partDrawNum }}
                            </el-form-item>
                          </el-col>
                        </el-row>

                        <el-row :gutter="16" class="form-row">
                          <el-col :span="24">
                            <!-- <div>件名：{{ taskDetails.partName }}</div> -->
                            <el-form-item label="件名：">
                              {{ taskDetails.partName }}
                            </el-form-item>
                          </el-col>
                        </el-row>

                        <el-row :gutter="16" class="form-row">
                          <el-col :span="24">
                            <el-form-item label="任务内容:">
                              {{ taskForm?.taskContent }}
                            </el-form-item>
                          </el-col>
                          <!-- <el-col :span="12" style="height: 32px">
                            <el-form-item label="任务编号:">
                              {{ taskForm?.teamTaskNo }}
                            </el-form-item>
                          </el-col> -->
                          <el-col :span="12">
                            <el-form-item label="任务数量:">
                              {{ taskForm?.taskQuantity }}
                            </el-form-item>
                          </el-col>
                          <el-col :span="12">
                            <el-form-item label="定额工时:">
                              {{ taskForm?.quotaHour }}
                            </el-form-item>
                          </el-col>
                          <el-col :span="12">
                            <el-form-item label="实派工时:">
                              <!-- <el-input
                                style="width: 90%"
                                v-model="taskForm.actualHour"
                              /> -->
                              <el-input-number
                                v-model="taskForm.actualHour"
                                :precision="2"
                                :step="0.1"
                                :min="0"
                              />
                            </el-form-item>
                          </el-col>
                          <el-col :span="12">
                            <el-form-item label="任务难度:">
                              <el-select
                                style="width: 90% !important"
                                v-model="taskForm.taskDifficulty"
                              >
                                <el-option key="1" label="普通" value="普通"
                                  >普通</el-option
                                >
                                <el-option key="2" label="探伤" value="探伤"
                                  >探伤</el-option
                                >
                                <el-option key="3" label="高难" value="高难"
                                  >高难</el-option
                                >
                              </el-select>
                            </el-form-item>
                          </el-col>
                        </el-row>
                      </el-form>
                    </div>
                    <div style="margin-top: 15px">
                      <CustomTableN
                        ref="allocationTableRef"
                        :data="allocationData"
                        :columns="allocationColumns"
                        height="170"
                        style="max-height: 100%; overflow: auto; width: 100%"
                      >
                        <template #disHour="{ row }">
                          <!-- <el-input
                            v-model="row.nonPreHour"
                            placeholder="请输入工时"
                            type="number"
                            :min="0"
                          ></el-input> -->
                          <el-input-number
                            v-model="row.nonPreHour"
                            :precision="2"
                            :step="0.1"
                            :min="0"
                          />
                        </template>
                        <!-- <template #preHour="{ row }">

                          <el-input
                            v-model="row.preHour"
                            placeholder="请输入预支工时"
                          ></el-input>
                        </template> -->
                      </CustomTableN>
                    </div>

                    <div style="text-align: center; margin-top: 5px">
                      <el-button type="primary" @click="submitWork"
                        >提交</el-button
                      >
                    </div>

                    <!-- 关联任务 -->
                    <div style="margin-top: 10px">
                      <el-row>
                        <el-col style="height: 32px" :span="12">
                          <el-form-item
                            label-width="110px"
                            label="不良任务名:"
                            >{{ taskForm.badTeamTaskName }}</el-form-item
                          >
                        </el-col>
                        <!-- <el-col style="height: 32px" :span="12">
                          <el-form-item label-width="110px" label="任务编号:">{{
                            item.teamTaskNo
                          }}</el-form-item>
                        </el-col> -->
                      </el-row>
                      <CustomTableN
                        ref="deductionTableRef"
                        :data="deductList"
                        :columns="deductionColums"
                        height="170"
                        style="max-height: 100%; overflow: auto; width: 100%"
                      >
                        <template #deductHour="{ row }">
                          <!-- <el-input
                            v-model="row.deductHour"
                            placeholder="请输入扣减工时"
                            type="number"
                            :min="0"
                          ></el-input> -->
                          <el-input-number
                            v-model="row.deductHour"
                            :precision="2"
                            :step="0.1"
                            :min="0"
                          />
                        </template>
                      </CustomTableN>

                      <div
                        v-if="deductList.length > 0"
                        style="text-align: center; margin: 5px 0"
                      >
                        <el-button type="primary" @click="confirmDeducte"
                          >扣减</el-button
                        >
                      </div>
                    </div>
                    <div style="margin-top: 10px">
                      <el-row>
                        <el-col style="height: 32px" :span="12">
                          <el-form-item
                            label-width="110px"
                            label="部件总工时:"
                            >{{ taskForm.partTotalHour }}</el-form-item
                          >
                        </el-col>
                        <el-col style="height: 32px" :span="12">
                          <el-form-item
                            label-width="110px"
                            label="已实派工时:"
                            >{{ taskForm.taskDispatchedHour }}</el-form-item
                          >
                        </el-col>
                        <el-col style="height: 32px" :span="12">
                          <el-form-item
                            label-width="110px"
                            label="已实派百分比:"
                            >{{ taskForm.taskDispatchedPercent }}</el-form-item
                          >
                        </el-col>
                      </el-row>
                    </div>
                    <div style="margin-top: 10px">
                      <CustomTableN
                        ref="workingTableRef"
                        :data="workingData"
                        :columns="workingColumns"
                        height="170"
                        style="max-height: 100%; width: 100%"
                      >
                      </CustomTableN>
                    </div>
                  </div>
                </el-tab-pane>
                <el-tab-pane label="任务详情" name="TaskDetails">
                  <div class="tab-content" ref="tabContentRef">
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
                      <el-col :span="14">
                        <div>任务ID：{{ taskDetails.taskIid }}</div>
                      </el-col>
                      <el-col :span="10">
                        <div>
                          班组任务编号： {{ taskDetails.teamTaskNumber }}
                        </div>
                      </el-col>
                    </el-row>

                    <el-row :gutter="16">
                      <el-col :span="24">
                        <div
                          style="
                            display: flex;
                            align-items: baseline;
                            gap: 30px;
                          "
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
                          <CustomTableN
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
                        <div>
                          强制关闭时间：{{ taskDetails.forceCloseTime }}
                        </div>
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
                          <CustomTableN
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
                          <CustomTableN
                            ref="processContextTableRef"
                            :data="taskDetails.processContexts"
                            :columns="processContextTableColumns"
                            height="280px"
                            highlight-current-row
                            style="max-height: 100%; overflow-y: auto"
                            class="process-context-table"
                          >
                          </CustomTableN>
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
                          <CustomTableN
                            ref="relatedMaterialTableRef"
                            :data="taskDetails.relatedMaterials"
                            :columns="relatedMaterialTableColumns"
                            height="200px"
                            style="max-height: 100%; overflow-y: auto"
                          >
                          </CustomTableN>
                        </div>
                      </el-col>
                    </el-row>
                  </div>
                </el-tab-pane>
                <el-tab-pane label="执行记录与反馈" name="OperationRecords">
                  <div class="tab-content">
                    <div style="margin-top: 10px">
                      <h4 style="font-weight: bold">执行记录</h4>
                    </div>

                    <div style="height: 240px; margin-top: 10px; width: 100%">
                      <CustomTableN
                        ref="executeRecordTableRef"
                        :data="executeRecordTable"
                        :columns="executeRecordColumns"
                        height="240"
                        style="max-height: 100%; overflow: auto"
                      />
                    </div>

                    <div style="margin-top: 10px">
                      <h4 style="font-weight: bold">检验进度</h4>
                    </div>
                    <div style="height: 240px; margin-top: 10px; width: 100%">
                      <CustomTableN
                        ref="inspectProgressRef"
                        :data="inspectProgressTable"
                        :columns="inspectProgressColumns"
                        height="240"
                        style="
                          max-height: 100%;
                          overflow-y: auto;
                          overflow-x: auto;
                        "
                      />
                    </div>
                    <div style="margin-top: 10px">
                      <h4 style="font-weight: bold">无损检测结果</h4>
                    </div>
                    <div style="height: 240px; margin-top: 10px">
                      <CustomTableN
                        ref="ndtResultRef"
                        :data="ndtResultTable"
                        :columns="ndtResultColumns"
                        height="240"
                        style="max-height: 100%; overflow-y: auto"
                      />
                    </div>
                    <div style="margin-top: 10px">
                      <h4 style="font-weight: bold">派工记录</h4>
                    </div>
                    <div style="height: 240px; margin-top: 10px">
                      <CustomTableN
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
      <!-- 二级弹窗 -->
      <el-dialog
        class="advanceDialog"
        title="预支工时"
        v-model="advanceDialog"
        style="background-color: #3f444d"
        append-to-body
        @close="closeAdvanceDialog"
      >
        <div style="display: flex">
          <div style="margin-left: 10px"><span>当月预支工时：</span></div>
          <!--              <el-input v-model="advanceHour" @input="(v)=>(advanceHour=v.replace(/[^\d.]/g,''))" style="width:150px;margin-left: 10px;margin-top:-5px;"></el-input>-->
          <!--              <el-button type="primary" style="margin-left: 20px;margin-top:-5px;" @click="submitAdvanceHour()"> 预支提交</el-button>-->
          <el-input
            v-model="advanceHour"
            style="width: 150px; margin-left: 10px; margin-top: -5px"
          ></el-input>
          <el-button
            type="primary"
            style="margin-left: 20px; margin-top: -5px"
            @click="submitAdvanceHour()"
          >
            预支提交
          </el-button>
        </div>
        <CustomTableN
          ref="advanceRef"
          :data="advanceData"
          :columns="advanceColumns"
          height="240"
          style="max-height: 100%; overflow-y: auto; margin-top: 10px"
        />
      </el-dialog>

      <!-- 进度条 -->
      <ProgressBar ref="progressBar" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import PageHeader from "@/components/PageHeader/index.vue";
// import CustomTable from "@/components/CustomTable/index.vue";
import CustomTable from "@/views/productionplan/teamhomeworkplan/CustomTableN.vue";
import ProgressBar from "@/components/ProgressBar/index.vue";
import GridLayout from "@/components/GridLayout/index.vue";
import {
  getAllocationList,
  getWorkHourAllocationByTeamTaskNumber,
  saveWorkHourAllocation,
  deductWorkHour,
} from "@/api/workHour/allocation";
import { queryList } from "/src/api/taskExecution/foremanConfirm.js";
import { ElMessage } from "element-plus";
import { useRouter } from "vue-router";
import CustomTableN from "/src/views/taskExecution/reportingWorkInspection/CustomTable.vue";
import {
  getTaskDetailById,
  getTaskExecuteRecordAndFeedback,
} from "/src/api/taskExecution/reportingWorkInspection.js";
import dayjs from "dayjs";

// 路由
const router = useRouter();
const { proxy } = getCurrentInstance();

const dialogVisible = ref(false);
const dialogInput = ref("");

// 表格高度，动态计算
const tableHeight = computed(() => {
  return window.innerHeight - 200 + "px";
});

// 组件引用
const pageHeaderRef = ref(null);
const progressBar = ref(null);
const customTableRef = ref(null);
const editFormRef = ref(null);
const gridLayoutRef = ref(null);
const advanceDialog = ref(false);

// 数据状态
const PLANList = ref([
  {
    uuid: null,
    workTaskId: null,
    priority: 3,
    actionUserName: null,
    distUserName: null,
    userNames: null,
    distDate: null,
    shiftName: null,
    teamName: null,
    orderNo: "HBC-210418-2",
    productName: "湖南雪天 气化炉壳体",
    taskName: "焊接锥体压板",
    wpRequire: null,
    wpName: null,
    wpCategory: null,
    partQuantity: null,
    completeNum: null,
    reportNum: null,
    weldDesc: null,
    teamTaskNo: "20250701晚ZDH04",
    executeStatusName: null,
    partNo: null,
    drawNo: null,
    wpWlType: null,
    workEquipment: null,
    wpStandardNo: null,
    wpType: null,
    workClothes: null,
    remark: null,
    wpsNo: null,
    executeStatus: "1",
    taskNo: null,
    workNo: null,
    partListNo: "F0227240016611",
    wlRequire: null,
    distNum: 1,
    needQuantity: null,
    listNo: null,
    reportSpeed: null,
    partName: null,
    componentPartName: null,
    planNum: 2,
    residueNum: null,
    status: null,
    wsWeldDesc: null,
    month: null,
    deliveryDate: null,
    earlyTenDay: null,
    midTenDay: null,
    lateTenDay: null,
    workHour: null,
    productUuid: null,
    productVersionUuid: null,
    partUuid: null,
    teamId: null,
    bindUuid: "94def4be-54ff-48bd-b998-899043caa493",
    projectId: null,
    taskUuid: null,
    image: "https://imgb15.photophoto.cn/20201227/qichetupian-40293702_3.jpg",
    shiftId: null,
    enactDate: null,
    prOrderNo: null,
    totalHours: 4,
    residueHours: null,
    workHoursDefinition: null,
    taskUserUuid: null,
    wpUuid: null,
    workId: null,
    beginDate: null,
    wsResidueNum: 0,
    wsUuid: null,
    createDatetime: null,
    createUserId: null,
    shiftDate: null,
    singleWorkingHour: null,
    distRemark: null,
    isShow: null,
    rowNum: null,
    wpSort: null,
    taskSpeed: null,
    finishRate: null,
    myTaskSpeed: null,
    kgCount: null,
    bgNum: null,
    projectName: null,
    workGroup: null,
    userId: null,
    checkreference: null,
    checkReferenceNew: null,
    hfMethod: null,
    specs: null,
    material: null,
    isSnapshot: null,
    wsId: null,
    workHourStatus: null,
    reworkDone: "0",
    taskTeamUuids: null,
    taskStatus: "报完",
    taskUserId: null,
    shiftSetting: null,
    shiftForecast: null,
    shiftForecastUuid: null,
    settingDate: null,
    colourStatus: null,
    wpTypeWorkGroup: null,
    forecastTask: null,
    reportTotalNum: 0,
    taskTotalNum: 0,
    equId: null,
    equName: null,
    taskAllNum: null,
    ngNum: null,
    teamAssign: null,
    reworkStatus: null,
    isNowShift: null,
    checkMoment: null,
    taskSpecifiedProcess: null,
    handSetStatus: null,
    isDistWorkHour: null,
    technicsNo: null,
    gyNo: null,
    hallmark: null,
    planContent: null,
    plan: null,
    userRole: null,
    foremanName: null,
    operatorName: null,
    workerNumber: null,
    isReportFinish: "1",
    taskType: null,
    isAllStartWork: null,
    remarkOfBzz: null,
    remarks: null,
    teamTaskNum: null,
    checkOkNum: null,
    canFinishWorkCount: 0,
    canCommitCheckCount: 0,
    finishWorkCount: 0,
    noConfirmCount: 0,
    rowIndex: null,
    weldNos: null,
    isManual: "1",
    isReportWork: null,
    isSubmit: null,
    okNum: null,
    okNumber: null,
    ngNumber: null,
    reportNumber: null,
    confirmNumber: null,
    currentStatus: null,
    techVerPartNodes: null,
    taskNameAlias: null,
    closeFlag: null,
    closeTime: null,
    closeOperatorId: null,
    closeReason: null,
  },
  {
    uuid: null,
    workTaskId: null,
    priority: 3,
    actionUserName: null,
    distUserName: null,
    userNames: null,
    distDate: null,
    shiftName: null,
    teamName: null,
    orderNo: "HBC-210423-6",
    productName: "内蒙古卓正石化 粉煤锁斗",
    taskName: "1/装焊封头环缝/装焊球形封头和锥体环缝/焊妥/(1/2)/SAW",
    wpRequire: "焊妥环缝",
    wpName: null,
    wpCategory: "焊",
    partQuantity: null,
    completeNum: null,
    reportNum: null,
    weldDesc: "B1-6",
    teamTaskNo: "20250706白ZDH01",
    executeStatusName: null,
    partNo: "1,1/4,1/5,1/8",
    drawNo: "13-02-01,13-02-06,13-02-07,13-02-09",
    wpWlType: null,
    workEquipment: null,
    wpStandardNo: "XB2355",
    wpType: null,
    workClothes: null,
    remark: null,
    wpsNo: null,
    executeStatus: "1",
    taskNo: null,
    workNo: null,
    partListNo: "F0227740016681",
    wlRequire: null,
    distNum: 1,
    needQuantity: null,
    listNo: null,
    reportSpeed: null,
    partName: null,
    componentPartName: null,
    planNum: 1,
    residueNum: null,
    status: null,
    wsWeldDesc: null,
    month: null,
    deliveryDate: null,
    earlyTenDay: null,
    midTenDay: null,
    lateTenDay: null,
    workHour: null,
    productUuid: null,
    productVersionUuid: null,
    partUuid: null,
    teamId: null,
    bindUuid: "b92dd8d8-f545-44b2-9d47-8d5199361d4f",
    projectId: null,
    taskUuid: null,
    image: "https://imgb15.photophoto.cn/20201227/qichetupian-40293702_3.jpg",
    shiftId: null,
    enactDate: null,
    prOrderNo: null,
    totalHours: 32,
    residueHours: null,
    workHoursDefinition: null,
    taskUserUuid: null,
    wpUuid: null,
    workId: null,
    beginDate: null,
    wsResidueNum: 0,
    wsUuid: null,
    createDatetime: null,
    createUserId: null,
    shiftDate: null,
    singleWorkingHour: null,
    distRemark: null,
    isShow: null,
    rowNum: null,
    wpSort: null,
    taskSpeed: null,
    finishRate: null,
    myTaskSpeed: null,
    kgCount: null,
    bgNum: null,
    projectName: null,
    workGroup: null,
    userId: null,
    checkreference: null,
    checkReferenceNew: null,
    hfMethod: null,
    specs: null,
    material: null,
    isSnapshot: null,
    wsId: null,
    workHourStatus: null,
    reworkDone: "0",
    taskTeamUuids: null,
    taskStatus: "报完",
    taskUserId: null,
    shiftSetting: null,
    shiftForecast: null,
    shiftForecastUuid: null,
    settingDate: null,
    colourStatus: null,
    wpTypeWorkGroup: null,
    forecastTask: null,
    reportTotalNum: 0,
    taskTotalNum: 0,
    equId: null,
    equName: null,
    taskAllNum: null,
    ngNum: null,
    teamAssign: null,
    reworkStatus: null,
    isNowShift: null,
    checkMoment: null,
    taskSpecifiedProcess: null,
    handSetStatus: null,
    isDistWorkHour: null,
    technicsNo: null,
    gyNo: null,
    hallmark: null,
    planContent: null,
    plan: null,
    userRole: null,
    foremanName: null,
    operatorName: null,
    workerNumber: null,
    isReportFinish: "1",
    taskType: null,
    isAllStartWork: null,
    remarkOfBzz: null,
    remarks: null,
    teamTaskNum: null,
    checkOkNum: null,
    canFinishWorkCount: 0,
    canCommitCheckCount: 0,
    finishWorkCount: 0,
    noConfirmCount: 0,
    rowIndex: null,
    weldNos: null,
    isManual: "0",
    isReportWork: null,
    isSubmit: null,
    okNum: null,
    okNumber: null,
    ngNumber: null,
    reportNumber: null,
    confirmNumber: null,
    currentStatus: null,
    techVerPartNodes: null,
    taskNameAlias: null,
    closeFlag: null,
    closeTime: null,
    closeOperatorId: null,
    closeReason: null,
  },
  {
    uuid: null,
    workTaskId: null,
    priority: 3,
    actionUserName: null,
    distUserName: null,
    userNames: null,
    distDate: null,
    shiftName: null,
    teamName: null,
    orderNo: "HBC-119080",
    productName: "中煤鄂州#1 1000MW超超临界",
    taskName: "焊接封头环缝",
    wpRequire: null,
    wpName: null,
    wpCategory: null,
    partQuantity: null,
    completeNum: null,
    reportNum: null,
    weldDesc: null,
    teamTaskNo: "20250703白ZDH01",
    executeStatusName: null,
    partNo: null,
    drawNo: null,
    wpWlType: null,
    workEquipment: null,
    wpStandardNo: null,
    wpType: null,
    workClothes: null,
    remark: null,
    wpsNo: null,
    executeStatus: "1",
    taskNo: null,
    workNo: null,
    partListNo: "F022BKA001A351",
    wlRequire: null,
    distNum: 1,
    needQuantity: null,
    listNo: null,
    reportSpeed: null,
    partName: null,
    componentPartName: null,
    planNum: 8,
    residueNum: null,
    status: null,
    wsWeldDesc: null,
    month: null,
    deliveryDate: null,
    earlyTenDay: null,
    midTenDay: null,
    lateTenDay: null,
    workHour: null,
    productUuid: null,
    productVersionUuid: null,
    partUuid: null,
    teamId: null,
    bindUuid: "57eb48b8-ee8e-4502-8748-4c633b3dcdf7",
    projectId: null,
    taskUuid: null,
    image: "https://imgb15.photophoto.cn/20201227/qichetupian-40293702_3.jpg",
    shiftId: null,
    enactDate: null,
    prOrderNo: null,
    totalHours: 32,
    residueHours: null,
    workHoursDefinition: null,
    taskUserUuid: null,
    wpUuid: null,
    workId: null,
    beginDate: null,
    wsResidueNum: 0,
    wsUuid: null,
    createDatetime: null,
    createUserId: null,
    shiftDate: null,
    singleWorkingHour: null,
    distRemark: null,
    isShow: null,
    rowNum: null,
    wpSort: null,
    taskSpeed: null,
    finishRate: null,
    myTaskSpeed: null,
    kgCount: null,
    bgNum: null,
    projectName: null,
    workGroup: null,
    userId: null,
    checkreference: null,
    checkReferenceNew: null,
    hfMethod: null,
    specs: null,
    material: null,
    isSnapshot: null,
    wsId: null,
    workHourStatus: null,
    reworkDone: "0",
    taskTeamUuids: null,
    taskStatus: "报完",
    taskUserId: null,
    shiftSetting: null,
    shiftForecast: null,
    shiftForecastUuid: null,
    settingDate: null,
    colourStatus: null,
    wpTypeWorkGroup: null,
    forecastTask: null,
    reportTotalNum: 0,
    taskTotalNum: 0,
    equId: null,
    equName: null,
    taskAllNum: null,
    ngNum: null,
    teamAssign: null,
    reworkStatus: null,
    isNowShift: null,
    checkMoment: null,
    taskSpecifiedProcess: null,
    handSetStatus: null,
    isDistWorkHour: null,
    technicsNo: null,
    gyNo: null,
    hallmark: null,
    planContent: null,
    plan: null,
    userRole: null,
    foremanName: null,
    operatorName: null,
    workerNumber: null,
    isReportFinish: "1",
    taskType: null,
    isAllStartWork: null,
    remarkOfBzz: null,
    remarks: null,
    teamTaskNum: null,
    checkOkNum: null,
    canFinishWorkCount: 0,
    canCommitCheckCount: 0,
    finishWorkCount: 0,
    noConfirmCount: 0,
    rowIndex: null,
    weldNos: null,
    isManual: "1",
    isReportWork: null,
    isSubmit: null,
    okNum: null,
    okNumber: null,
    ngNumber: null,
    reportNumber: null,
    confirmNumber: null,
    currentStatus: null,
    techVerPartNodes: null,
    taskNameAlias: null,
    closeFlag: null,
    closeTime: null,
    closeOperatorId: null,
    closeReason: null,
  },
]);
const loading = ref(false);
const isAddMode = ref(false);
const showRightPanel = ref(false);
const showGridIcon = ref(true);
const PLANDetail = ref(null);
const PLANDetailLoading = ref(false);
const currentPLANId = ref(null);
const selectedRows = ref([]);
const currentRowIndex = ref(-1);
const isLoading = ref(false);
const hasMoreData = ref(true);
const activeTab = ref("0");
const componentStatus = ref(0);
const closeRow = ref({});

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
  //   {
  //     prop: "index",
  //     label: "序",
  //     width: 50,
  //     formatter: (row, column, cellValue, rowwIndex) => rowwIndex + 1,
  //   },
  {
    prop: "orderNumber",
    label: "令号",
    sortable: true,
    filterable: true,
    width: 150,
  },
  {
    prop: "billNumber",
    label: "清单号",
    sortable: true,
    filterable: true,
    width: 200,
  },

  {
    prop: "componentName",
    label: "部件名称",
    sortable: true,
    filterable: true,
    width: 150,
  },
  {
    prop: "partNumber",
    label: "件号",
    sortable: true,
    filterable: true,
    width: 150,
  },
  {
    prop: "partName",
    label: "零组件名称",
    sortable: true,
    filterable: true,
    width: 200,
  },
  {
    prop: "taskName",
    label: "任务内容",
    sortable: true,
    filterable: true,
    width: 300,
  },
  {
    prop: "weldNum",
    label: "接头",
    sortable: true,
    filterable: true,
    width: 150,
  },
  {
    prop: "taskStatus",
    label: "任务状态",
    sortable: true,
    filterable: true,
    width: 150,
  },
  {
    prop: "submitStatus",
    label: "提交状态",
    sortable: true,
    filterable: true,
    width: 150,
  },
  {
    prop: "completionTime",
    label: "完工时间",
    sortable: true,
    filterable: true,
    width: 150,
  },
  {
    prop: "team",
    label: "班组",
    sortable: true,
    filterable: true,
    width: 150,
  },
  {
    prop: "shiftType",
    label: "班制号",
    sortable: true,
    filterable: true,
    width: 150,
  },
  {
    prop: "taskWorker",
    label: "任务参与员工",
    sortable: true,
    filterable: true,
    width: 200,
  },
]);

// 工时分配表单
const taskForm = ref({
  taskName: "",
  teamTaskNo: "",
  distNum: "",
  totalTaskWork: "",
  taskDifficulty: "",
});
// 工时分配 任务列表
const allocationData = ref([]);

// 扣减工时列表
const deductList = ref([]);

// 关联任务
const deductionData = ref([
  {
    taskName: "测试任务",
    teamTaskNo: "测试编号",
    pdWorkWpTaskTeamWorkHourVOList: [
      {
        id: "1",
        userName: "测试用户",
        finalHour: "2",
        deductHour: "2",
      },
      {
        id: "2",
        userName: "测试用户",
        finalHour: "2",
        deductHour: "2",
      },
    ],
  },
]);

const deductionColums = ref([
  { prop: "user", label: "人员" },
  { prop: "assignedHour", label: "已分配工时", width: 120 },
  { prop: "deductHour", label: "扣减工时", slot: "deductHour", width: 200 },
  { prop: "deductedHour", label: "已扣减工时" },
]);
const allocationColumns = ref([
  {
    prop: "worker",
    label: "参与员工",
    width: "150",
  },
  {
    prop: "proportion",
    label: "商定工时",
    width: "150",
  },
  {
    prop: "nonPreHour",
    label: "分配工时",
    slot: "disHour",
    // width: "100",
  },
  // {
  //   prop: "preHour",
  //   label: "预支工时",
  //   slot: "preHour",
  //   width: "120",
  // },
]);
const roleReady = ref();
const PLANRightPanelWidth = ref();

//工序种类
const workingData = ref([]);
// 工序列
const workingColumns = ref([
  {
    prop: "processType",
    label: "工序种类",
    width: "120",
  },
  {
    prop: "quotaHour",
    label: "定额工时",
    // width: "120",
  },
  {
    prop: "taskDispatchedHour",
    label: "已实派工时",
  },
  {
    prop: "totalHourPercent",
    label: "总工时占比",
  },
]);

const combinedPartTableColumns = ref([
  {
    label: "合并件",
    prop: "partName",
    width: 150,
  },
  {
    label: "任务名称",
    prop: "taskName",
  },
]);

// 执行记录列表
// const executeRecordTable = ref([
//   {
//     recordTime: "20250618 14:24:00",
//     operator: "操作工1",
//     recordType: "测试",
//     recordNumber: "3",
//     weldRemark: "这是一条比较长的备注",
//     shiftNumber: "6",
//     workTeam: "班组一",
//   },
//   {
//     recordTime: "20250618 14:24:00",
//     operator: "操作工1",
//     recordType: "测试",
//     recordNumber: "3",
//     weldRemark: "这是一条比较长的备注",
//     shiftNumber: "6",
//     workTeam: "班组一",
//   },
//   {
//     recordTime: "20250618 14:24:00",
//     operator: "操作工1",
//     recordType: "测试",
//     recordNumber: "3",
//     weldRemark: "这是一条比较长的备注",
//     shiftNumber: "6",
//     workTeam: "班组一",
//   },
//   {
//     recordTime: "20250618 14:24:00",
//     operator: "操作工1",
//     recordType: "测试",
//     recordNumber: "3",
//     weldRemark: "这是一条比较长的备注",
//     shiftNumber: "6",
//     workTeam: "班组一",
//   },
//   {
//     recordTime: "20250618 14:24:00",
//     operator: "操作工1",
//     recordType: "测试",
//     recordNumber: "3",
//     weldRemark: "这是一条比较长的备注",
//     shiftNumber: "6",
//     workTeam: "班组一",
//   },
//   {
//     recordTime: "20250618 14:24:00",
//     operator: "操作工1",
//     recordType: "测试",
//     recordNumber: "3",
//     weldRemark: "这是一条比较长的备注",
//     shiftNumber: "6",
//     workTeam: "班组一",
//   },
// ]);

// 执行记录列
// const executeRecordColumns = ref([
//   { label: "记录时间", prop: "recordTime", width: "150" },
//   { label: "操作人", prop: "operator", width: "150" },
//   { label: "记录类型", prop: "recordType", width: "150" },
//   { label: "记录数量", prop: "recordNumber", width: "150" },
//   { label: "接头备注", prop: "weldRemark", width: "150" },
//   { label: "班次号", prop: "shiftNumber", width: "150" },
//   { label: "班组", prop: "workTeam", width: "100" },
// ]);

// 检验进度记录表
// const inspectProgressTable = ref([
//   {
//     shiftValue: "06-18 白班",
//     workTeam: "班组一",
//     inspector: "张三",
//     inspectNumber: "4",
//     passNumber: "4",
//     Checker: "李四",
//     inspectTime: "20250619 10:00:00",
//     remarks: "这是一个备注",
//   },
//   {
//     shiftValue: "06-18 晚班",
//     workTeam: "班组一",
//     inspector: "张三",
//     inspectNumber: "4",
//     passNumber: "",
//     Checker: "李四",
//     inspectTime: "20250619 10:00:00",
//     remarks: "这是一个备注",
//   },
//   {
//     shiftValue: "06-19 白班",
//     workTeam: "班组一",
//     inspector: "张三",
//     inspectNumber: "4",
//     passNumber: "4",
//     Checker: "李四",
//     inspectTime: "20250619 10:00:00",
//     remarks: "这是一个备注",
//   },
//   {
//     shiftValue: "06-19 晚班",
//     workTeam: "班组一",
//     inspector: "张三",
//     inspectNumber: "4",
//     passNumber: "1",
//     Checker: "李四",
//     inspectTime: "20250619 10:00:00",
//     remarks: "这是一个备注",
//   },
//   {
//     shiftValue: "06-20 白班",
//     workTeam: "班组一",
//     inspector: "张三",
//     inspectNumber: "4",
//     passNumber: "3",
//     Checker: "李四",
//     inspectTime: "20250619 10:00:00",
//     remarks: "这是一个备注",
//   },
//   {
//     shiftValue: "06-20 晚班",
//     workTeam: "班组一",
//     inspector: "张三",
//     inspectNumber: "4",
//     passNumber: "0",
//     Checker: "李四",
//     inspectTime: "20250619 10:00:00",
//     remarks: "这是一个备注",
//   },
//   {
//     shiftValue: "06-21 白班",
//     workTeam: "班组一",
//     inspector: "张三",
//     inspectNumber: "4",
//     passNumber: "0",
//     Checker: "李四",
//     inspectTime: "20250619 10:00:00",
//     remarks: "这是一个备注",
//   },
// ]);

// 检验进度列
// const inspectProgressColumns = ref([
//   { label: "班制", prop: "shiftValue", width: 110 },
//   { label: "班组", prop: "workTeam", width: 100 },
//   { label: "报检人", prop: "inspector", width: 100 },
//   { label: "报检数", prop: "inspectNumber", width: 100 },
//   { label: "合格数", prop: "passNumber", width: 100 },
//   { label: "检验员", prop: "Checker", width: 100 },
//   { label: "检验时间", prop: "inspectTime", width: 150 },
//   { label: "备注", prop: "remarks", width: 100 },
// ]);

// 无损检测结果列表
// const ndtResultTable = ref([
//   {
//     weld: "A1",
//     ndtItem: "焊中 100%UT",
//     ndtResult: "合格",
//     inspector: "张三",
//     inspectTime: "20250618 15:10:00",
//     remarks: "这是一条备注",
//   },
//   {
//     weld: "A1",
//     ndtItem: "焊中 100%UT",
//     ndtResult: "合格",
//     inspector: "张三",
//     inspectTime: "20250618 15:10:00",
//     remarks: "这是一条备注",
//   },
//   {
//     weld: "A1",
//     ndtItem: "焊中 100%UT",
//     ndtResult: "合格",
//     inspector: "张三",
//     inspectTime: "20250618 15:10:00",
//     remarks: "这是一条备注",
//   },
//   {
//     weld: "A1",
//     ndtItem: "焊中 100%UT",
//     ndtResult: "合格",
//     inspector: "张三",
//     inspectTime: "20250618 15:10:00",
//     remarks: "这是一条备注",
//   },
//   {
//     weld: "A1",
//     ndtItem: "焊中 100%UT",
//     ndtResult: "合格",
//     inspector: "张三",
//     inspectTime: "20250618 15:10:00",
//     remarks: "这是一条备注",
//   },
// ]);

// 无损检测列
// const ndtResultColumns = ref([
//   { label: "接头", prop: "weld" },
//   { label: "无损检测项", prop: "ndtItem" },
//   { label: "结果", prop: "ndtResult" },
//   { label: "检测员", prop: "inspector" },
//   { label: "检测时间", prop: "inspectTime" },
//   { label: "备注", prop: "remarks" },
// ]);

// 派工记录列表
// const dispathRecord = ref([]);

// 派工记录列
// const dispatchColumns = ref([
//   { label: "班制", prop: "shiftValue" },
//   { label: "班组", prop: "workTeam" },
//   { label: "班组长", prop: "teamLeader" },
//   { label: "操作工", prop: "operator" },
//   { label: "派工时间", prop: "dispatchTime", width: 120 },
// ]);

// 任务详情绑定数据
const taskDetails = ref({
  // 基本信息
  orderNumber: "", // 令号
  billNumber: "", // 清单号
  projectName: "", // 项目名称
  drawingNumber: "", // 图号
  partNumber: "", // 件号
  partName: "", // 零部件名称
  taskContent: "", // 任务内容
  weldSeamInfo: "", // 接头信息

  // 相关件信息
  seamCodeList: [], // 接头编号列表
  partInfoList: [], // 合并件列表

  // 参考文件
  refDrawingNumber: "", // 参考图纸编号
  refPartName: "", // 参考零件名称
  refProcessCard: "", // 工艺卡名称
  refProcessCardLink: "", // 工艺卡链接
  refWeldSeam: "", // 焊细名称
  refWeldSeamLink: "", // 焊细链接

  // 进度信息
  taskQty: 0, // 任务数量
  completeQty: 0, // 已报工数量
  qualifiedQty: 0, // 已合格数量
  totalProgress: 0, // 总进度百分比
  state: "", // 任务状态

  // 任务分配
  dutyAssign: "", // 当班分配

  // 备注信息
  remarkList: [], // 备注列表
  weldSeams: [],
  mergedTasks: [],
  processContexts: [],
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
  { label: "检验工号", prop: "inspectionWorkCard", width: 120 },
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

const relatedHfTableColumns = ref([
  { label: "接头号", prop: "weldSeamNum" },
  { label: "WPS号", prop: "WPSNumber" },
]);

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
  team: "",
  searchValue: "",
});

// 当前搜索文本
const currentSearchText = ref("");

const tabList = ref([
  // {
  //   name: "待分配",
  //   value: "0",
  // },
  // {
  //   name: "历史记录",
  //   value: "1",
  // },
]);

// 混合tab切换
const activeRightTab = ref("WorkReporting");

const changeActiveTab = (tab) => {
  activeTab.value = tab;
  //   queryParams.value.groupTag = tab;
  queryParams.value.pageNum = 1;
  //   hasMoreData.value = true;
  //   customTableRef.value?.clearAll();
  //   getList();
  //   getStatisticsData();
};
const advanceHour = ref("");
const advanceData = ref([]);
const advanceColumns = ref([
  {
    label: "年月",
    prop: "createYearMonth",
  },
  {
    label: "预支工时",
    prop: "submittedHours",
  },
  {
    label: "提交时间（日时分秒）",
    prop: "createDayTime",
    width: 200,
  },
]);
const closeAdvanceDialog = () => {
  advanceDialog.value = false;
};
const showAdvanceDialog = (row) => {
  advanceDialog.value = true;
};

const submitAdvanceHour = () => {};

const changeActiveRightTab = (tab) => {
  activeRightTab.value = tab;
};

const submitWork = async () => {
  let totalTime = 0;
  if (allocationData.value && allocationData.value.length > 0) {
    allocationData.value.forEach((ele) => {
      totalTime = totalTime + Number(ele.nonPreHour);
    });
  }
  // console.log(totalTime, "totalTime111111111111");
  if (totalTime != taskForm.value.actualHour) {
    return ElMessage.error("分配工时之和不等于实派工时");
  }
  const data = {
    actualHour: taskForm.value.actualHour,
    taskDifficulty: taskForm.value.taskDifficulty,
    taskWorkers: allocationData.value,
    teamTaskNumber: taskForm.value.teamTaskNumber,
  };
  const res = await saveWorkHourAllocation(data);
  if (res.code == 200) {
    // console.log("工时保存成功");
    ElMessage.success("工时保存成功");
    getList();
  }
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
  //   getStatisticsData();
  getBzList();
  // handleClickOutsideContextMenu1();
});

// 根据点击的选项卡获取任务详情
const getTaskDetail = async (taskIid, teamTaskNumber) => {
  try {
    progressBar.value?.start();
    const params = {
      taskIid: taskIid,
      teamTaskNumber: teamTaskNumber,
    };
    const res = await getTaskDetailById(params);
    if (res.code === 200) {
      taskDetails.value = res.data;

      // 处理工序上下文相关数据
      // 节点当前定位到当前行并高亮显示
      // if (taskDetails.value.processContexts.length > 0) {
      //   let currentRow;
      //   taskDetails.value.processContexts.forEach((item) => {
      //     if (item.node === "当前") {
      //       currentRow = item;
      //     }
      //   });
      //   if (currentRow) {
      //     processContextTableRef.value.setCurrentRow(currentRow);
      //     scrollToCurrentRow(currentRow);
      //   }
      // }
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

// 根据选中的任务获取工时详情
const getWorkHourAllocation = async (value) => {
  try {
    progressBar.value?.start();
    const params = {
      teamTaskNumber: value,
    };
    const res = await getWorkHourAllocationByTeamTaskNumber(params);
    if (res.code === 200) {
      taskForm.value = res.data;
      allocationData.value = res.data.taskWorkers;
      workingData.value = res.data.referenceInfos;
      deductList.value = res.data.deductList;
      // // 执行记录列表
      // executeRecordTable.value = res.data.vdTeamTaskExeRecordDtos.map(
      //   (item) => ({
      //     ...item,
      //     recordTime: dayjs(item.recordTime).format("YYMMDD HH:mm:ss"),
      //   })
      // );
      // // 检验进度列表
      // inspectProgressTable.value = res.data.vdInspectionProgressDtos.map(
      //   (item) => ({
      //     ...item,
      //     inspectionTime: dayjs(item.inspectionTime).format("YYMMDD HH:mm:ss"),
      //   })
      // );
      // // 无损检测列表
      // ndtResultTable.value = res.data.vdQcNdtRecordDtos.map((item) => ({
      //   ...item,
      //   inspectionTime: dayjs(item.inspectionTime).format("YYMMDD HH:mm:ss"),
      // }));
      // // 派工记录
      // dispathRecord.value = res.data.vdTeamTaskToWorkerRecordDtos.map(
      //   (item) => ({
      //     ...item,
      //     dispatchTime: dayjs(item.dispatchTime).format("YYMMDD HH:mm:ss"),
      //   })
      // );
    }
  } catch (error) {
    ElMessage.error("获取工时详情！失败原因：" + error.message);
    console.log(error);
  } finally {
    progressBar.value?.complete();
  }
};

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

// 获取VD_LOGISTICS_PLAN列表
const getList = async () => {
  try {
    PLANList.value = [];
    progressBar.value?.start();
    const res = await getAllocationList(queryParams.value);

    if (res.code === 200) {
      PLANList.value = res.rows;
      originalTableData.value = res.rows;
      pagination.value.total = res.total;
      // closeRow.value =  PLANList.value[0]
      if (PLANList.value.length > 0) {
        if (!closeRow.value.id) {
          closeRow.value = PLANList.value[0];
        }
        await getTaskDetail(
          closeRow.value.taskIid,
          closeRow.value.teamTaskNumber
        );
        await getTaskExecuteRecord(closeRow.value.teamTaskNumber);
        await getWorkHourAllocation(closeRow.value.teamTaskNumber);
      }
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
  //   currentSearchText.value = value || "";
  //   queryParams.value.searchValue = currentSearchText.value;
  //   queryParams.value.pageNum = 1;
  //   hasMoreData.value = true;
  //   customTableRef.value?.clearAll();
  getList();
  //   getStatisticsData();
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
    searchValue: currentSearchText.value,
    // groupTag: activeTab.value,
    pageNum: 1,
    pageSize: 2000,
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

// 单选变化
const changeVideo = () => {
  queryParams.value.taskHourStatus = componentStatus.value;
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
const handlePlanRowClick = async (row) => {
  // 点击清单号时切换到建账登记区域并显示对应数据
  // if (event.target.classList.contains("list-number-link")) {
  //   this.selectedPlan = row;
  //   this.activeTab = "registration";
  //   this.loadRegistrationData(row.listNumber);
  // }
  // if (event.target.classList.contains("sort-number-link")) {
  //   // 排序码循环变化
  //   row.sortOrder = row.sortOrder == 1 ? 3 : row.sortOrder - 1;
  //   // row.sortOrder = "3";
  //   updateSort(row);
  // }
  closeRow.value = row;
  console.log(row, "row 1111111111111");
  await getTaskDetail(row.taskIid, row.teamTaskNumber);
  await getTaskExecuteRecord(row.teamTaskNumber);
  await getWorkHourAllocation(row.teamTaskNumber);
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

// 处理分配
const handleAssign = (row) => {
  console.log("分配操作:", row);
};

const confirmDeducte = async () => {
  let flag = false;
  if (deductList.value && deductList.value.length > 0) {
    deductList.value.forEach((ele) => {
      if (ele.deductHour > ele.assignedHour) {
        flag = true;
      }
    });
  }
  if (flag) {
    return ElMessage.error("扣减工时不得多于分配工时");
  }
  const data = {
    badTeamTaskIid: taskForm.value.badTeamTaskIid,
    deductList: deductList.value,
  };
  const res = await deductWorkHour(data);
  if (res.code == 200) {
    ElMessage.success("扣减保存成功");
    getList();
    // console.log("扣减保存成功");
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

    // :deep(.el-select) {
    //   width: 120px !important;
    //   flex-shrink: 0;
    // }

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
  font-weight: 700 !important;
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
        // background-color: #3f444d;
        border-radius: 6px;
        margin: 0;
        // padding: 0 10px;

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

      // 为表单行添加统一样式
      .form-row {
        height: auto;
        min-height: 26px;
        line-height: 1;

        .el-form-item {
          margin-bottom: 0;

          &__label {
            line-height: 1;
          }

          &__content {
            line-height: 1;
          }
        }
      }
    }

    .custom-textarea :deep(.el-textarea__inner) {
      background-color: #ffffff; /* 与tab-content背景色一致 */
      color: black; /* 与正文文字颜色一致 */
      border: 1px solid #5a5f67; /* 添加边框 */
      font-size: 16px;
    }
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
            height: 35px;
            padding: 0 16px !important;
            transition: all 0.3s ease;
            color: inherit;
            border-radius: 8px;
            background-color: #3f444d;
            border-color: transparent;
            transition: all 0.3s ease;
            margin-right: 8px;
            box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
              -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
              2px 2px 4px 0px rgba(0, 0, 0, 0.75);

            &:hover:not(.is-active) {
              background-color: rgba(70, 156, 213, 0.8);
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
:deep(.el-input__inner) {
  //   text-align: center;
  color: #000; // 确保文字颜色可见
}

:deep(.el-input__wrapper) {
  background-color: #fff !important;
}
:deep(.el-row .el-col) {
  line-height: 32px;
}
</style>
