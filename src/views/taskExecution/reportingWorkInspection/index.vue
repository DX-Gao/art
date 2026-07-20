<template>
  <div class="dict-container">
    <!-- 页面头部 -->
    <div class="header-container">
      <!--页面头部ToolBar-->
      <div
        style="display: flex; width: 100%; justify-content: space-between"
        class="page-header"
      >
        <div style="display: flex; align-items: center; gap: 16px">
          <el-button class="search-btn" @click="handleRefresh">刷新</el-button>
          <el-input
            v-model="searchValue"
            placeholder="请输入模糊查询内容"
            style="width: 200px"
          />
          <el-button class="search-btn" @click="handleFind">查询</el-button>
        </div>
        <div style="display: flex; align-items: center">
          <div v-if="userName" style="margin-right: 16px">
            当前：{{ userName }}
          </div>
          <el-button v-if="cardNumber" class="search-btn" @click="handleLogout"
            >退出</el-button
          >
          <el-button v-else class="search-btn" @click="handleLogin"
            >登录</el-button
          >
        </div>
      </div>
    </div>
    <!--主要内容区域-->
    <div class="main-content" ref="gridLayoutRef">
      <GridLayout
        :defaultShowRightPanel="true"
        :defaultRightPanelWidth="36"
        :minRightPanelWidth="30"
        :maxRightPanelWidth="60"
        :showGridIcon="true"
        storageKey="dictRightPanelWidth"
        style="width: 100%"
      >
        <template #left-panel>
          <div class="area-b" ref="leftPanelRef">
            <div class="areaB" :style="{ flex: isDExpanded ? '50%' : '100%' }">
              <!--B区 任务区-->
              <el-scrollbar class="scrollbar-container">
                <div class="card-container">
                  <el-card
                    v-for="(item, index) in currentTasks"
                    :key="index"
                    class="card-item"
                    shadow="always"
                    @click="handleCardClick(item, index, 'currentTasks')"
                    :class="{ 'selected-card': activeCardIndex === index }"
                  >
                    <template #header>
                      <div class="card-header">
                        <div class="status-flags">
                          <!--工作状态-->
                          <span
                            class="status-flag"
                            :class="getStatus1Class(item.workStatus)"
                          >
                            {{ item.workStatus }}
                          </span>
                          <!--检验状态-->
                          <span
                            class="status-flag"
                            :class="getStatus2Class(item.checkStatus)"
                          >
                            {{ item.checkStatus }}
                          </span>
                        </div>
                        <div class="detail-content">
                          <div style="font-size: small">
                            {{ item.teamTaskNumber }}
                          </div>
                          <div style="font-size: 16px">
                            {{ item.orderNumber }}
                          </div>
                          <div style="font-size: 14px">
                            {{ item.billNumber }}
                          </div>
                          <div style="font-size: 14px">
                            {{ item.componentName }}
                          </div>
                        </div>
                      </div>
                    </template>
                    <div class="card-body">
                      <div class="part-info">
                        <span>{{ item.partNumber }}</span>
                        <span>{{ item.partDesc }}</span>
                      </div>
                      <span style="margin-top: 7px">{{ item.procAbbrev }}</span>
                      <div style="margin-top: 7px">
                        优先级：{{ getPriority(item.taskPriority) }}
                        <span style="margin-left: 12px"
                          >班制号：{{ item.dispatchToShift }}</span
                        >
                      </div>
                      <div style="margin-top: 7px">
                        <div style="font-size: 15px">
                          {{ item.procDesc }}
                        </div>
                      </div>
                    </div>
                    <template #footer>
                      <div class="card-footer">
                        <div class="part-info">
                          <span
                            style="
                              font-size: 15px;
                              margin-top: 7px;
                              margin-left: 10px;
                            "
                            >任务数量：{{ item.teamTaskQuantity }}</span
                          >
                          <span
                            style="
                              font-size: 15px;
                              margin-top: 7px;
                              margin-left: 30px;
                            "
                            >完成数量：{{ item.completeQty }}</span
                          >
                        </div>
                        <div class="part-info">
                          <span
                            style="
                              font-size: 15px;
                              margin-top: 7px;
                              margin-left: 10px;
                            "
                            >{{ item.dispatchBy }}</span
                          >
                        </div>
                      </div>
                    </template>
                  </el-card>
                </div>
                <!-- 添加分割条 -->
                <div class="divider-container">
                  <div class="divider-line"></div>
                  <div class="divider-text">历史待补报任务</div>
                  <div class="divider-line"></div>
                </div>
                <div class="card-container">
                  <el-card
                    v-for="(item, index) in historyRepairTasks"
                    :key="index"
                    class="card-item-red"
                    shadow="always"
                    @click="handleCardClick(item, index, 'historyRepairTasks')"
                    :class="{
                      'selected-card': activeRepairCardIndex === index,
                    }"
                  >
                    <template #header>
                      <div class="card-header">
                        <div class="status-flags">
                          <!--工作状态-->
                          <span
                            class="status-flag"
                            :class="getStatus1Class(item.workStatus)"
                          >
                            {{ item.workStatus }}
                          </span>
                          <!--检验状态-->
                          <span
                            class="status-flag"
                            :class="getStatus2Class(item.checkStatus)"
                          >
                            {{ item.checkStatus }}
                          </span>
                        </div>
                        <div class="detail-content">
                          <div style="font-size: small">
                            {{ item.teamTaskNumber }}
                          </div>
                          <div style="font-size: 16px">
                            {{ item.orderNumber }}
                          </div>
                          <div style="font-size: 14px">
                            {{ item.billNumber }}
                          </div>
                          <div style="font-size: 14px">
                            {{ item.componentName }}
                          </div>
                        </div>
                      </div>
                    </template>
                    <div class="card-body">
                      <div class="part-info">
                        <span>{{ item.partNumber }}</span>
                        <span>{{ item.partDesc }}</span>
                        <span>{{ item.procAbbrev }}</span>
                      </div>
                      <div style="margin-top: 7px">
                        优先级：{{ getPriority(item.taskPriority) }}
                        <span style="margin-left: 12px"
                          >班制号：{{ item.dispatchToShift }}</span
                        >
                      </div>
                      <div style="margin-top: 7px">
                        <div style="font-size: 16px">
                          {{ item.procDesc }}
                        </div>
                      </div>
                    </div>
                    <template #footer>
                      <div class="card-footer">
                        <div class="part-info">
                          <span
                            style="
                              font-size: 15px;
                              margin-top: 7px;
                              margin-left: 10px;
                            "
                            >任务数量：{{ item.teamTaskQuantity }}</span
                          >
                          <span
                            style="
                              font-size: 15px;
                              margin-top: 7px;
                              margin-left: 30px;
                            "
                            >完成数量：{{ item.completeQty }}</span
                          >
                        </div>
                        <div class="part-info">
                          <span
                            style="
                              font-size: 15px;
                              margin-top: 10px;
                              margin-left: 10px;
                            "
                            >{{ item.dispatchBy }}</span
                          >
                        </div>
                      </div>
                    </template>
                  </el-card>
                </div>
              </el-scrollbar>
            </div>

            <!--分割条-->
            <div class="split-bar-wrapper">
              <div class="split-bar" @click="toggleD">
                <div class="split-handle">
                  <el-icon :size="16">
                    <CaretBottom v-if="isDExpanded" />
                    <CaretTop v-else />
                  </el-icon>
                </div>
              </div>
            </div>

            <!--D区 当班未报工/报检区-->
            <div
              class="area-d-wrapper"
              :style="{ height: isDExpanded ? '50%' : '0' }"
            >
              <el-scrollbar class="scrollbar-container">
                <div class="card-container">
                  <el-card
                    v-for="(item, index) in historyCheckTasks"
                    :key="index"
                    class="card-item-yellow"
                    shadow="always"
                    @click="handleCardClick(item, index, 'historyCheckTasks')"
                    :class="{
                      'selected-card': activeCheckCardIndex === index,
                    }"
                  >
                    <template #header>
                      <div class="card-header">
                        <div class="status-flags">
                          <!--工作状态-->
                          <span
                            class="status-flag"
                            :class="getStatus1Class(item.workStatus)"
                          >
                            {{ item.workStatus }}
                          </span>
                          <!--检验状态-->
                          <span
                            class="status-flag"
                            :class="getStatus2Class(item.checkStatus)"
                          >
                            {{ item.checkStatus }}
                          </span>
                        </div>
                        <div class="detail-content">
                          <div style="font-size: small">
                            {{ item.teamTaskNumber }}
                          </div>
                          <div style="font-size: 16px">
                            {{ item.orderNumber }}
                          </div>
                          <div style="font-size: 14px">
                            {{ item.billNumber }}
                          </div>
                          <div style="font-size: 14px">
                            {{ item.componentName }}
                          </div>
                        </div>
                      </div>
                    </template>
                    <div class="card-body">
                      <div class="part-info">
                        <span>{{ item.partNumber }}</span>
                        <span>{{ item.partDesc }}</span>
                        <span>{{ item.procAbbrev }}</span>
                      </div>
                      <div style="margin-top: 7px">
                        优先级：{{ getPriority(item.taskPriority) }}
                        <span style="margin-left: 12px"
                          >班制号：{{ item.dispatchToShift }}</span
                        >
                      </div>
                      <div style="margin-top: 7px">
                        <div style="font-size: 15px">
                          {{ item.procDesc }}
                        </div>
                      </div>
                    </div>
                    <template #footer>
                      <div class="card-footer">
                        <div class="part-info">
                          <span
                            style="
                              font-size: 15px;
                              margin-top: 7px;
                              margin-left: 10px;
                            "
                            >任务数量：{{ item.teamTaskQuantity }}</span
                          >
                          <span
                            style="
                              font-size: 15px;
                              margin-top: 7px;
                              margin-left: 30px;
                            "
                            >完成数量：{{ item.completeQty }}</span
                          >
                        </div>
                        <div class="part-info">
                          <span
                            style="
                              font-size: 15px;
                              margin-top: 7px;
                              margin-left: 10px;
                            "
                            >{{ item.dispatchBy }}</span
                          >
                        </div>
                      </div>
                    </template>
                  </el-card>
                </div>
              </el-scrollbar>
            </div>
          </div>
        </template>
        <template #right-panel>
          <div class="area-c">
            <el-tabs
              v-model="activeTab"
              class="panel-tabs"
              tabPosition="top"
              style="height: 100%"
            >
              <el-tab-pane label="报工报检" name="WorkReporting">
                <!--区域X 报工报检区-->
                <div class="tab-content">
                  <!--X1区 任务基本信息-->
                  <div
                    style="
                      margin-top: 7px;
                      color: #e0e0e0;
                      padding: 7px;
                      font-size: 15px;
                      display: flex;
                      flex-direction: column;
                      gap: 6px;
                    "
                  >
                    <div>
                      令号/清单号:
                      <span v-if="workReportingList.orderNumber">{{
                        workReportingList.orderNumber
                      }}</span>
                      <span
                        v-if="
                          workReportingList.orderNumber &&
                          workReportingList.billNumber
                        "
                        >、</span
                      >
                      <span v-if="workReportingList.billNumber">{{
                        workReportingList.billNumber
                      }}</span>
                    </div>
                    <div>项目名称：{{ workReportingList.projectName }}</div>
                    <div
                      style="
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                      "
                    >
                      <div style="display: flex;">
                        <div>图号：</div>
                        <el-button
                          link
                          type="primary"
                          style="text-decoration: underline;"
                          @click="handleGetDrawPdf(workReportingList.drawingNumber)"
                        >
                          {{ workReportingList.drawingNumber }}
                        </el-button>
                      </div>
                      <div>班制号：{{ workReportingList.dispatchToShift }}</div>
                    </div>
                    <div
                      style="display: flex; align-items: baseline; gap: 40px"
                    >
                      <div style="min-width: 80px">
                        件号：{{ workReportingList.partNumber }}
                      </div>
                      <div style="min-width: 100px">
                        零部件名称：{{ workReportingList.partName }}
                      </div>
                    </div>
                    <div
                      style="display: flex; align-items: baseline; gap: 30px"
                    >
                      <div style="white-space: nowrap">任务内容：</div>
                      <el-input
                        type="textarea"
                        :rows="3"
                        v-model="workReportingList.taskContent"
                        resize="none"
                        style="width: 90%"
                        :disabled="true"
                        class="custom-textarea"
                      />
                    </div>
                    <div>接头： {{ workReportingList.weldSeamInfo }}</div>
                  </div>
                  <!--X2区 任务数量信息区-->
                  <div
                    style="
                      color: #e0e0e0;
                      padding: 7px;
                      font-size: 15px;
                      display: flex;
                      flex-direction: column;
                      gap: 6px;
                    "
                  >
                    <div style="display: flex; align-items: center; gap: 30px">
                      <div>任务数量：{{ workReportingList.taskQty }}</div>
                      <div>已报工数量：{{ workReportingList.completeQty }}</div>
                      <div>
                        已合格数量：{{ workReportingList.qualifiedQty }}
                      </div>
                    </div>
                    <div style="display: flex; align-items: center; gap: 20px">
                      <div>本次报工数量：</div>
                      <!--当接头列表不为空的时候可以手动编辑-->
                      <el-input-number
                        :min="0"
                        :max="
                          Number(workReportingList.availableQty) ||
                          Number(workReportingList.inspectionQty)
                        "
                        :model-value="Number(reportQuantity)"
                        @update:model-value="
                          (val) => (reportQuantity = Number(val))
                        "
                        :step="1"
                        @change="handleChangeReportQuantity"
                      />
                      <div v-if="workReportingList.availableQty > 0">
                        (可报：{{ workReportingList.availableQty }})
                      </div>
                      <div v-if="Number(workReportingList.inspectionQty) > 0">
                        可报检数：{{ workReportingList.inspectionQty }}
                      </div>
                    </div>
                    <div style="display: flex; align-items: center; gap: 20px">
                      <div>进度：</div>
                      <!-- :percentage="workReportingList.taskProgress" -->
                      <!--@click="handleProgressClick"-->
                      <el-progress
                        :text-inside="true"
                        :stroke-width="24"
                        :percentage="Number(workReportingList.progress)"
                        status="success"
                        style="width: 50%; cursor: pointer"
                        :class="{ 'progress-disabled': isProgressDisabled }"
                        @click="handleProgressClick"
                      />
                    </div>
                  </div>
                  <!--X3区 接头报工信息区-->
                  <div
                    v-if="workReportingList.taskCategory === '1'"
                    style="
                      color: #e0e0e0;
                      padding: 7px;
                      font-size: 15px;
                      display: flex;
                      flex-direction: column;
                      gap: 6px;
                    "
                  >
                    <div style="display: flex; align-items: center; gap: 20px">
                      <div style="white-space: nowrap">接头深度：</div>
                      <el-input
                        class="weld-input"
                        style="width: 80px"
                        v-model="workReportingList.weldDeeps"
                      />
                      <div>——</div>
                      <el-input
                        class="weld-input"
                        style="width: 80px"
                        v-model="workReportingList.weldDeepE"
                      />
                    </div>
                    <div>
                      <div style="display: flex; flex-wrap: wrap; gap: 7px">
                        <div
                          v-for="(
                            weld, index
                          ) in workReportingList.seamCodeList"
                          :key="index"
                          @click="toggleWeldSelection(index)"
                          :style="{
                            position: 'relative',
                            width: '70px',
                            height: '36px',
                            backgroundColor: calWeldBackgroudColor(index),
                            borderRadius: '4px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            color: '#333',
                            border: isWeldSelected(index)
                              ? '1px solid #febf3b'
                              : '1px solid #5A5F67',
                          }"
                        >
                          {{ weld.seamCode }}
                          <div
                            v-if="isWeldSelected(index)"
                            style="
                              position: absolute;
                              top: -8px;
                              right: -8px;
                              width: 16px;
                              height: 16px;
                              background-color: #febf3b;
                              border-radius: 50%;
                              display: flex;
                              align-items: center;
                              justify-content: center;
                            "
                          >
                            <el-icon :size="12" color="#FFF"><Check /></el-icon>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    style="
                      color: #e0e0e0;
                      padding: 7px;
                      font-size: 15px;
                      display: flex;
                      flex-direction: column;
                      gap: 6px;
                    "
                  >
                    <div
                      style="display: flex; align-items: baseline; gap: 10px"
                    >
                      <div style="white-space: nowrap">报工备注：</div>
                      <el-input
                        type="textarea"
                        :rows="3"
                        v-model="workReportingList.remark"
                        resize="none"
                        style="width: 90%"
                        class="custom-textarea"
                      />
                    </div>
                  </div>
                  <!--X4区 操作按钮区-->
                  <div class="button-container">
                    <!-- 开工按钮 -->
                    <div class="actions-btn-wrapper">
                      <el-button
                        :class="[
                          'action-button',
                          {
                            active:
                              workReportingList.canStart === 'true' &&
                              !disableCanStart,
                          },
                        ]"
                        class="start-btn search-btn"
                        ref="beginBtn"
                        @click="beiginStartWork()"
                        :disabled="disableCanStart"
                      >
                        开工
                      </el-button>
                      <!--报工按钮 -->
                      <el-button
                        :class="[
                          'action-button',
                          {
                            active:
                              workReportingList.canReport === 'true' &&
                              !disabledCanReport,
                          },
                        ]"
                        class="report-btn search-btn"
                        ref="reportBtn"
                        @click="beginReportWork()"
                        :disabled="disabledCanReport"
                      >
                        报工
                      </el-button>
                      <!--报检按钮-->
                      <el-button
                        :class="[
                          'action-button',
                          {
                            active: canInspectActive,
                          },
                        ]"
                        class="inspect-btn search-btn"
                        ref="inspectBtn"
                        @click="beginReportInspection()"
                        :disabled="disabledInspect"
                      >
                        报检
                      </el-button>
                      <!--报工并报检按钮-->
                      <el-button
                        :class="[
                          'action-button',
                          {
                            active: canReportActive,
                          },
                        ]"
                        class="report-inspect-btn search-btn"
                        :style="{ width: combinedWidth + 'px' }"
                        @click="beginReportWorkAndInspection()"
                        :disabled="disabledReport"
                      >
                        报工并报检
                      </el-button>
                    </div>
                  </div>
                  <div
                    style="
                      margin-top: 7px;
                      color: #e0e0e0;
                      font-size: 15px;
                      margin-left: 16px;
                    "
                  >
                    如当班未执行，点击以下按钮
                  </div>
                  <div class="button-container" style="margin-top: 7px">
                    <el-button
                      :class="[
                        'search-btn-ignore',
                        {
                          active:
                            workReportingList.canNotExecute === 'true' ||
                            workReportingList.canNotExecute === true,
                        },
                      ]"
                      type="danger"
                      @click="beginunreported()"
                      :disabled="
                        workReportingList.canNotExecute === 'false' ||
                        !workReportingList.canNotExecute
                      "
                    >
                      当班未执行（忽略）
                    </el-button>
                  </div>
                  <!--X5区 工时分配区-->
                  <div
                    style="
                      color: #e0e0e0;
                      padding: 7px;
                      font-size: 15px;
                      display: flex;
                      flex-direction: column;
                      gap: 6px;
                    "
                  >
                    <div style="display: flex; align-items: center; gap: 20px">
                      <div style="font-size: 17px; font-weight: bold">
                        工时商定
                      </div>
                      <div style="font-size: 15px">
                        计划员给定工时：{{ workReportingList.plannerHours }}
                      </div>
                    </div>

                    <!--表格区域-->
                    <div class="custom-table">
                      <!--表头-->
                      <div class="table-header">
                        <div class="header-cell">姓名</div>
                        <div class="header-cell">班制数</div>
                        <div class="header-cell">报工数</div>
                        <div class="header-cell">计填工时</div>
                        <div class="header-cell">
                          商定工时
                          <div
                            v-if="isDiscussHoursEditable"
                            style="font-size: 12px; color: red; margin-top: 5px"
                          >
                            * 必填项
                          </div>
                        </div>
                      </div>

                      <!--表体-->
                      <div class="table-body">
                        <div
                          v-for="(
                            worker, index
                          ) in workReportingList.teamWorkerList"
                          :key="index"
                          class="table-row"
                        >
                          <div class="body-cell">{{ worker.workerName }}</div>
                          <div class="body-cell">
                            {{ worker.workerShift }}班
                          </div>
                          <div class="body-cell">
                            {{ worker.workerQty }}
                          </div>
                          <div class="body-cell">
                            <el-input-number
                              :model-value="Number(worker.planHours)"
                              @update:model-value="
                                (val) => (worker.planHours = val)
                              "
                              :min="0"
                              :max="Number(workReportingList.plannerHours)"
                              :step="1"
                              :precision="2"
                              size="small"
                              style="width: 100px"
                              :disabled="worker.workerId !== workerId"
                            />
                          </div>
                          <div class="body-cell">
                            <el-input-number
                              :model-value="Number(worker.discussHours)"
                              @update:model-value="
                                (val) => (worker.discussHours = val)
                              "
                              :min="0"
                              :max="Number(workReportingList.plannerHours)"
                              :step="1"
                              :precision="2"
                              size="small"
                              style="width: 100px"
                              :disabled="!isDiscussHoursEditable"
                              :class="{
                                'required-field': isDiscussHoursEditable,
                              }"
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
                <div class="tab-content" ref="tabContentRef">
                  <h3
                    style="
                      text-align: center;
                      margin-top: 7px;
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
                    <el-col :span="14">
                      <div>任务ID：{{ taskDetails.taskIid }}</div>
                    </el-col>
                    <el-col :span="10">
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
                    <h3 style="font-weight: bold">执行记录</h3>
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
                    <h3 style="font-weight: bold">检验进度</h3>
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
                    <h3 style="font-weight: bold">无损检测结果</h3>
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
                    <h3 style="font-weight: bold">派工记录</h3>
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

    <el-dialog
      title="提示"
      width="600px"
      v-model="logInVisible"
      align-center
      :style="{
        backgroundColor: '#fff',
        color: '#000',
        'border-radius': '8px',
        boxShadow:
          '-2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset, -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75), 2px 2px 4px 0px rgba(0, 0, 0, 0.75)',
      }"
      class="custom-dialog"
      @opened="handleDialogOpened"
    >
      <div
        style="
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 24px;
          height: 100px;
        "
      >
        请员工刷卡进入
      </div>
      <div
        style="
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 20px;
          height: 100px;
        "
      >
        <el-input
          ref="cardInputRef"
          v-model="cardNumber"
          placeholder="请刷卡"
          :style="{
            width: '350px',
            backgroundColor: '#FFFFFF',
            color: 'black',
            fontSize: '15px',
          }"
          @keyup.enter.native="handleGetPersonnel"
        />
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="handleGetPersonnel">确定</el-button>
          <el-button @click="handleCloseDialog">取消</el-button>
        </div>
      </template>
    </el-dialog>

    <!-- 进度条组件 -->
    <progress-bar ref="progressBar" @complete="onProgressComplete" />
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick, watch } from "vue";
import GridLayout from "@/components/GridLayout/index.vue";
import CustomTable from "/src/views/taskExecution/reportingWorkInspection/CustomTable.vue";
import ProgressBar from "@/components/ProgressBar/index.vue";
import { ElMessage, ElMessageBox } from "element-plus";
import {
  queryList,
  login,
  getReportWorkAndInspectionById,
  getTaskDetailById,
  getTaskExecuteRecordAndFeedback,
  startWork,
  reportWork,
  reportInspection,
  reportWorkAndInspection,
  unreported,
} from "/src/api/taskExecution/reportingWorkInspection.js";
import dayjs from "dayjs";
import { computed } from "vue";
import useUserStore from "@/store/modules/user";

// 初始化组件
const pageHeaderRef = ref(null);
const leftPanelRef = ref(null);
const gridLayoutRef = ref(null);
const beginBtn = ref(null);
const reportBtn = ref(null);
const inspectBtn = ref(null);
const combinedPartTableRef = ref(null);
const remarkTableRef = ref(null);
const executeRecordTableRef = ref(null);
const inspectProgressRef = ref(null);
const ndtResultRef = ref(null);
const dispathRecordRef = ref(null);
const progressBar = ref(null);
const relatedHfTableRef = ref(null);
const processContextTableRef = ref(null);
const relatedMaterialTable = ref(null);
const tabContentRef = ref(null);
// 初始化当班任务列表
const currentTasks = ref([]);
// 初始化历史待补报任务
const historyRepairTasks = ref([]);
// 初始化历史待报检人任务
const historyCheckTasks = ref([]);
// D区展开状态
const isDExpanded = ref(false);
// 默认左侧卡片显示3列
const columns = ref(2);
const resizeObserver = ref(null);
// 初始话默认显示为报工报检
const activeTab = ref("WorkReporting");
// 报工数量
const reportQuantity = ref(0);
// 储存报工并报检按钮宽度
const combinedWidth = ref(0);
// 用于储存登录界面是否弹出
const logInVisible = ref(false);
// 用于记录员工卡号
const cardNumber = ref(null);
// 用与记录员工名
const userName = ref(null);
// 用于记录员工编号
const workerId = ref(null);
// 跟踪选中的卡片
const activeCardIndex = ref(null);
// 历史待补报人物选中卡片
const activeRepairCardIndex = ref(null);
// 历史待报检任务选中卡片
const activeCheckCardIndex = ref(null);
// 模糊查询文本
const searchValue = ref(null);
// 用于记录点击了第几层卡片
const clickedCardType = ref("currentTasks");

// 修改后的代码
onMounted(() => {
  // 首次进入弹出登录界面
  logInVisible.value = true;

  //#region 计算卡片显示多少列
  resizeObserver.value = new ResizeObserver((entries) => {
    const leftPanel = leftPanelRef.value;
    if (!leftPanel) return;

    // 获取GridLayout的实际内容宽度（排除padding等）
    const gridContentWidth = gridLayoutRef.value.clientWidth;

    // 获取左面板的实际宽度
    const leftPanelWidth = leftPanel.clientWidth;

    // 计算当前宽度占比
    const widthPercentage = (leftPanelWidth / gridContentWidth) * 100;

    // 大于50%显示3列，否则2列
    columns.value = widthPercentage > 50 ? 3 : 2;
  });

  // 同时观察左面板和父容器
  if (leftPanelRef.value) {
    resizeObserver.value.observe(leftPanelRef.value);
    if (leftPanelRef.value.parentElement) {
      resizeObserver.value.observe(leftPanelRef.value.parentElement);
    }
  }
  //#endregion

  //#region 计算并设置组合宽度
  const calculateWidth = () => {
    if (reportBtn.value && inspectBtn.value && beginBtn.value) {
      const reportWidth = reportBtn.value.$el.offsetWidth;
      const inspectWidth = inspectBtn.value.$el.offsetWidth;

      // 报工+报检+间隙(10px)
      combinedWidth.value = reportWidth + inspectWidth + 10;
    }
  };

  calculateWidth();
  // 监听窗口变化重新计算
  window.addEventListener("resize", calculateWidth);

  onBeforeUnmount(() => {
    if (resizeObserver.value) {
      resizeObserver.value.disconnect();
    }
    window.removeEventListener("resize", calculateWidth);
  });
  //#endregion
});

// 监听el-tab绑定的ActiveTab变化时，响应的事件
watch(activeTab, (newVal, oldVal) => {
  if (newVal === 'TaskDetails') {
    scrollToCurrentRow();
  }
})

// 进度条完成回调
const onProgressComplete = () => {
  console.log("进度条加载完成");
};

const workReportingList = ref({
  // 基本信息
  orderNumber: "", // 令号/清单号
  billNumber: "", // 清单号
  projectName: "", // 项目名称
  drawingNumber: "", // 图号
  partNumber: "", // 件号
  partName: "", // 零部件名称
  taskContent: "", // 任务内容
  weldSeamInfo: "", // 接头信息
  dispatchToShift: "", // 班制信

  // 数量信息
  taskQty: 0, // 任务数量
  completeQty: 0, // 已报工数量
  qualifiedQty: 0, // 已合格数量
  availableQty: 0, // 可报数量
  inspectionQty: 0, //可报检数量
  progress: 0, // 进度百分比

  // 接头信息
  taskCategory: 0, // 任务类型，默认为普通任务，焊接任务为1
  weldDepth1: "", // 接头深度1
  weldDepth2: "", // 接头深度2
  seamCodeList: [], // 接头编号列表

  // 工时分配
  plannerHours: 0, // 计划员给定工时
  teamWorkerList: [
    // 团队成员列表
    {
      workerName: "", // 工人姓名
      shift: "", // 班次
      percentage: 0, // 工时分配百分比
      workerHours: 0, // 工人分配工时
    },
  ],

  // 其他
  reportRemark: "", // 报工备注
});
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
});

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

const selectedWelds = ref([]);

const workerList = ref([
  { name: "张三", shift: "1", percentage: 0 },
  { name: "李四", shift: "2", percentage: 0 },
  { name: "王五", shift: "3", percentage: 0 },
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
  { label: "工序简称", prop: "procAbbrev", width: 150 },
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
  { label: "WPS号", prop: "wpsnumber" },
]);

// 切换接头选中状态
const toggleWeldSelection = (index) => {
  // 首先循环接头列表
  // 判断所有的接头状态是true还是fasle
  // 当接头列表中任意一个接头状态是false的时候，报工数量一直为0
  // 当接头列表中所有得到接头状态都是true的时候，报工数量等于选中的接头数量之和
  let bgState = true; // 默认报工状态为true
  workReportingList.value.seamCodeList.forEach((item, index) => {
    // 任意一个状态为false的时候，报工状态为false
    if (item.seamStatus !== "0") {
      bgState = false;
    }
  });

  // 向选中的接头列表中添加或者删除数据
  const weld = workReportingList.value.seamCodeList[index];
  const currentIndex = selectedWelds.value.indexOf(weld.seamCode);

  if (currentIndex === -1) {
    selectedWelds.value.push(weld.seamCode);
  } else {
    selectedWelds.value.splice(currentIndex, 1);
  }

  // 计算报工数量
  // 当bgState 为true的时候，报工数量等于选中的接头数量之和
  if (bgState) {
    let count = 0;
    console.log("selectedWelds", selectedWelds.value);
    workReportingList.value.seamCodeList.forEach((item) => {
      if (selectedWelds.value.indexOf(item.seamCode) > -1) {
        count = count + Number(item.availableQty);
      }
    });
    reportQuantity.value = count;
    if (
      reportQuantity.value === Number(workReportingList.value.availableQty) ||
      reportQuantity.value === Number(workReportingList.value.inspectionQty)
    ) {
      workReportingList.value.progress = 100;
    }
  } else {
    reportQuantity.value = 0;
  }
};

// 计算接头按钮背景色信息
const calWeldBackgroudColor = (index) => {
  if (workReportingList.value.seamCodeList[index].seamStatus === "0") {
    return "#fff";
  } else if (workReportingList.value.seamCodeList[index].seamStatus === "1") {
    return "#febf3b";
  } else if (workReportingList.value.seamCodeList[index].seamStatus === "2") {
    return "rgba(103, 194, 58)";
  }
};

// 检查是否选中
const isWeldSelected = (index) => {
  return selectedWelds.value.includes(
    workReportingList.value.seamCodeList[index].seamCode
  );
};

// 计算优先级
const getPriority = (priority) => {
  switch (priority) {
    case "1":
      return "高";
    case "2":
      return "中";
    case "3":
      return "低";
    default:
      return "";
  }
};

// 计算状态1的颜色
const getStatus1Class = (status) => {
  switch (status) {
    case "未开工":
      return "status-info"; // 白色
    case "已开工":
      return "status-primary"; // 蓝色
    case "已报工":
      return "status-success"; // 绿色
    default:
      return "";
  }
};

// 计算状态2的样式类
const getStatus2Class = (status) => {
  switch (status) {
    case "未报检[当班未报检]":
      return "status-info";
    case "已报检":
      return "status-success";
    default:
      return "";
  }
};

// 点击取消按钮，清空数据，关闭界面
const handleCloseDialog = () => {
  logInVisible.value = false;
};

// 登录界面确定按钮
const handleGetPersonnel = async () => {
  // 如果卡号为空，提示，返回
  if (!cardNumber.value) {
    ElMessageBox.alert("卡号不能为空!", "提示", {
      confirmButtonText: "确定",
    });
    return;
  }

  // 如果卡号不为空，调用后端接口获取用户名
  const params = {
    workerId: cardNumber.value,
    searchValue: searchValue.value,
  };
  const res = await login(params);
  if (res.code === 200) {
    userName.value = res.data.workerName;
    workerId.value = res.data.workerId;
    // 根据登录用户名获取登录用户的所有任务
    await getTaskToWorkerRecord();
    // 确保 DOM 更新完成
    await nextTick();
    logInVisible.value = false;
  } else {
    ElMessage.error("登录失败！失败原因：", res.msg);
    return;
  }
};
const cardInputRef = ref(null);
// 点击登录按钮
const handleLogin = () => {
  logInVisible.value = true;
};

// 根据登录用户名获取登录用户的所有任务
const getTaskToWorkerRecord = async (value) => {
  try {
    progressBar.value?.start();
    // 清空接头数据
    selectedWelds.value = [];
    // 清空进度
    reportQuantity.value = 0;
    const params = {
      searchValue: searchValue.value,
      workerId: cardNumber.value,
    };
    const res = await queryList(params);
    if (res.code === 200) {
      // 当班任务
      currentTasks.value = res.data.currentTasks;
      // 历史待补报任务
      historyRepairTasks.value = res.data.historyRepairTasks;
      // 历史待报检任务
      historyCheckTasks.value = res.data.historyCheckTasks;

      // 获取当前选中的任务
      if (value) {
        let selectIndex = currentTasks.value.findIndex(
          (item) => item.teamTaskIid === value
        );
        let selectIID = value;
        // 获取当前任务列表是否有匹配的
        if (selectIndex > -1) {
          activeCardIndex.value = selectIndex;
          selectCardItem.value = currentTasks.value[selectIndex];
        } else {
          // 查找第二个列表是否有匹配的
          selectIndex = historyRepairTasks.value.findIndex(
            (item) => item.teamTaskIid === value
          );
          if (selectIndex > -1) {
            activeCardIndex.value = null;
            activeRepairCardIndex.value = selectIndex;
            selectCardItem.value = historyRepairTasks.value[selectIndex];
          } else {
            // 查找最后一个列表是否有匹配的
            selectIndex = historyCheckTasks.value.findIndex(
              (item) => item.teamTaskIid === value
            );
            if (selectIndex > -1) {
              activeCardIndex.value = null;
              activeRepairCardIndex.value = null;
              activeCheckCardIndex.value = selectIndex;
              selectCardItem.value = historyCheckTasks.value[selectIndex];
            } else {
              // 都没有这个任务的
              if (currentTasks.value.length > 0) {
                activeCardIndex.value = 0;
                selectIID = currentTasks.value[0].teamTaskIid;
                selectCardItem.value = currentTasks.value[0];
              } else if (historyRepairTasks.value.length > 0) {
                activeRepairCardIndex.value = 0;
                selectIID = historyRepairTasks.value[0].teamTaskIid;
                selectCardItem.value = historyRepairTasks.value[0];
              } else if (historyCheckTasks.value.length > 0) {
                activeCheckCardIndex.value = 0;
                selectIID = activeCheckCardIndex.value[0].teamTaskIid;
                selectCardItem.value = historyCheckTasks.value[0];
              }
            }
          }
        }
        console.log("selectIID1", selectIID);
        // 载入C区
        await getWorkAndInspection(value, selectCardItem.value.dispatchToShift);
        await getTaskDetail(
          selectCardItem.value.taskIid,
          selectCardItem.value.teamTaskNumber
        );
        await getTaskExecuteRecord(selectCardItem.value.teamTaskNumber);
      } else {
        let selectIID = null;
        if (currentTasks.value.length > 0) {
          activeCardIndex.value = 0;
          selectIID = currentTasks.value[0].teamTaskIid;
          selectCardItem.value = currentTasks.value[0];
          clickedCardType.value = "currentTasks";
        } else if (historyRepairTasks.value.length > 0) {
          activeRepairCardIndex.value = 0;
          selectIID = historyRepairTasks.value[0].teamTaskIid;
          selectCardItem.value = historyRepairTasks.value[0];
          clickedCardType.value = "historyRepairTasks";
        } else if (historyCheckTasks.value.length > 0) {
          activeCheckCardIndex.value = 0;
          selectIID = historyCheckTasks.value[0].teamTaskIid;
          selectCardItem.value = historyCheckTasks.value[0];
          clickedCardType.value = "historyCheckTasks";
        }
        if (selectIID && selectCardItem.value) {
          await getWorkAndInspection(
            selectIID,
            selectCardItem.value.dispatchToShift
          );
          await getTaskDetail(
            selectCardItem.value.taskIid,
            selectCardItem.value.teamTaskNumber
          );
          await getTaskExecuteRecord(selectCardItem.value.teamTaskNumber);
        }
      }
    } else {
      ElMessage.error("获取用户任务失败！失败原因：" + res.msg);
    }
  } catch (error) {
    ElMessage.error("获取用户任务失败！失败原因：" + error.message);
  } finally {
    progressBar.value?.complete();
  }
};

const handleDialogOpened = async () => {
  await nextTick(); // 确保 DOM 更新完成
  cardInputRef.value?.focus();
};

// 点击退出按钮
const handleLogout = () => {
  // 清空用户名及用户卡号
  userName.value = "";
  cardNumber.value = "";

  // 清空各个列表数据
  // 清空接头数据
  selectedWelds.value = [];
  // 清空进度
  reportQuantity.value = 0;
  // 清空当前任务列表
  currentTasks.value = [];
  // 清空历史待补报任务列表
  historyRepairTasks.value = [];
  // 清空历史待报检人物列表
  historyCheckTasks.value = [];

  workReportingList.value = {
    // 基本信息
    orderNumber: "", // 令号/清单号
    billNumber: "", // 清单号
    projectName: "", // 项目名称
    drawingNumber: "", // 图号
    partNumber: "", // 件号
    partName: "", // 零部件名称
    taskContent: "", // 任务内容
    weldSeamInfo: "", // 接头信息
    dispatchToShift: "", // 班制信

    // 数量信息
    taskQty: 0, // 任务数量
    completeQty: 0, // 已报工数量
    qualifiedQty: 0, // 已合格数量
    availableQty: 0, // 可报数量
    inspectionQty: 0, //可报检数量
    progress: 0, // 进度百分比

    // 接头信息
    taskCategory: 0, // 任务类型，默认为普通任务，焊接任务为1
    weldDepth1: "", // 接头深度1
    weldDepth2: "", // 接头深度2
    seamCodeList: [], // 接头编号列表

    // 工时分配
    plannerHours: 0, // 计划员给定工时
    teamWorkerList: [
      // 团队成员列表
      {
        workerName: "", // 工人姓名
        shift: "", // 班次
        percentage: 0, // 工时分配百分比
        workerHours: 0, // 工人分配工时
      },
    ],

    // 其他
    reportRemark: "", // 报工备注
  };
  taskDetails.value = {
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
  };
  executeRecordTable.value = [];
  inspectProgressTable.value = [];
  ndtResultTable.value = [];
  dispathRecord.value = [];
  // 弹出登录界面
  handleLogin();
};

// 选中的卡片内容
const selectCardItem = ref(null);

// 点击card响应的事件
const handleCardClick = async (item, index, cardType) => {
  // 清空本次报工数值
  reportQuantity.value = 0;
  if (cardType === "currentTasks") {
    activeCardIndex.value = index;
    activeRepairCardIndex.value = null;
    activeCheckCardIndex.value = null;
  } else if (cardType === "historyRepairTasks") {
    activeRepairCardIndex.value = index;
    activeCardIndex.value = null;
    activeCheckCardIndex.value = null;
  } else if (cardType === "historyCheckTasks") {
    activeCheckCardIndex.value = index;
    activeCardIndex.value = null;
    activeRepairCardIndex.value = null;
  }

  // 记录选中的卡片内容
  selectCardItem.value = item;
  // 记录选中的卡片的来源类型
  clickedCardType.value = cardType;
  // 清空接头勾选
  selectedWelds.value = [];
  // 载入C区
  // 报工报检
  await getWorkAndInspection(item.teamTaskIid, item.dispatchToShift);
  // 任务详情
  await getTaskDetail(item.taskIid, item.teamTaskNumber);
  // 执行记录与反馈
  await getTaskExecuteRecord(item.teamTaskNumber);
};

// 工时分配百分比显示的事件
const handlePercentageChange = (index) => {
  // 首先检验所有人员工时百分比的和是否是100
  let percentageSum = 0;
  workerList.value.forEach((item) => {
    percentageSum = item.percentage + percentageSum;
  });
  if (percentageSum > 100) {
    ElMessageBox.alert("工时分配百分比之和不能大于100%，请重新分配", "提示", {
      type: "warning",
    });
    workerList.value[index].percentage = 0;
    return;
  }
  // 在工时分配百分比改变时，更新工时分配数据
  workerList.value[index].gs =
    (workReportingList.value.preAllocatedHours *
      workerList.value[index].percentage) /
    100;
};

// 点击刷新按钮
const handleRefresh = () => {
  handleGetPersonnel();
};

// 点击查询按钮响应的事件
const handleFind = () => {
  handleGetPersonnel();
};

// 根据点击的选项卡查询报工报检信息
const getWorkAndInspection = async (teamTaskIid, dispatchToShift) => {
  try {
    progressBar.value?.start();
    // 准备数据
    const params = {
      teamTaskIid: teamTaskIid,
      workerId: workerId.value,
      dispatchToShift: dispatchToShift,
    };
    const res = await getReportWorkAndInspectionById(params);
    if (res.code === 200) {
      workReportingList.value = res.data;
      if (workReportingList.value.teamWorkerList) {
        workReportingList.value.teamWorkerList.forEach((item) => {
          if (!item.planHours) {
            item.planHours = 0;
          }
          if (!item.discussHours) {
            item.discussHours = 0;
          }
        });
        // 设置班制信息
        workReportingList.value.dispatchToShift = dispatchToShift;
      }
      // 从选中的卡片内容里获取部分信息
      if (selectCardItem.value) {
        workReportingList.value.taskCategory =
          selectCardItem.value.taskCategory;
      }
    } else {
      ElMessage.error("获取报工报检信息失败！失败原因：" + res.msg);
    }
  } catch (error) {
    ElMessage.error(error.message);
  } finally {
    progressBar.value?.complete();
  }
};

// 自定义表格滚动方法
const scrollToCurrentRow = () => {
  if (!processContextTableRef.value) return;

  const tableBody = document.querySelector(
    ".process-context-table .el-table__body-wrapper"
  );
  if (!tableBody) return;

  setTimeout(() => {
    const tableBody = document.querySelector(
      ".process-context-table .el-table__body-wrapper"
    );
    if (!tableBody) return;

    // 查找行的dom元素
    const rows = tableBody.querySelectorAll(".el-table__row");

    const rowIndex = taskDetails.value.processContexts.findIndex(
      (item) => item.node === '当前'
    );
    let offsetHeight = 0;
    rows.forEach((item, index) => {
      if (index < rowIndex) {
        offsetHeight = offsetHeight + item.clientHeight;
      }
    });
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
    if (res.code === 200) {
      taskDetails.value = res.data;

      // 处理工序上下文相关数据
      // 节点当前定位到当前行并高亮显示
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

// 判断开工按钮是否可用
const disableCanStart = computed(() => {
  // 如果是当前班制的任务或历史待补报任务 ，按后端返回的参数来
  if (
    clickedCardType.value === "currentTasks" ||
    clickedCardType.value === "historyRepairTasks"
  ) {
    if (workReportingList.value.canStart === "true") {
      return false;
    } else {
      return true;
    }
    // 如果是历史待报检任务，开工按钮不可用
  } else if (clickedCardType.value === "historyCheckTasks") {
    return true;
  }
});

// 开工
const beiginStartWork = async () => {
  try {
    progressBar.value?.start();
    const params = {
      teamTaskIid: selectCardItem.value.teamTaskIid,
      workerId: cardNumber.value,
      workerName: userName.value,
      dispatchToTeam: selectCardItem.value.dispatchToTeam,
      dispatchToShift: selectCardItem.value.dispatchToShift,
    };
    const res = await startWork(params);
    if (res.code === 200) {
      ElMessage.success("开工成功！");
      // 刷新B区，刷新C区
      await getTaskToWorkerRecord(selectCardItem.value.teamTaskIid);
    } else {
      ElMessage.error(res.msg || "开工失败！");
    }
  } catch (error) {
    ElMessage.error("开工失败！失败原因：" + error.message);
  } finally {
    progressBar.value?.complete();
  }
};

// 报工或报工并报验时候的数据校验
const validateReportWork = () => {
  // 获取计划员给定工时
  const plannerHours = Number(workReportingList.value.plannerHours) || 0;

  // 如果计划员工时为0或无效，直接返回true， 不进行校验
  if (plannerHours <= 0) {
    return true;
  }

  let totalPlanHours = 0; //计填工时总和
  let totalDiscussHours = 0; //商定工时综合

  for (const worker of workReportingList.value.teamWorkerList) {
    // 累计计填工时
    const planHours = Number(worker.planHours) || 0;
    totalPlanHours += planHours;

    // 累计商定工时
    const discussHours = Number(worker.discussHours) || 0;
    totalDiscussHours += discussHours;
  }

  console.log("totalPlanHours:", totalPlanHours);
  console.log("totalDiscussHours:", totalDiscussHours);

  // 检查计填工时是否为0
  if (totalPlanHours <= 0) {
    ElMessage.error("请填写计填工时！");
    return false;
  }

  // 检查计填工时总和是否超过计划员工时
  if (totalPlanHours > plannerHours) {
    ElMessage.error(
      `计填工时总和(${totalPlanHours})不能超过计划员给定工时(${plannerHours})`
    );
    return false;
  }

  // 检查商定工时是否为0
  if (totalDiscussHours <= 0) {
    ElMessage.error("请填写商定工时！");
    return false;
  }

  // 检查商定工时总和是否超过计划员工时
  if (totalDiscussHours > plannerHours) {
    ElMessage.error(
      `商定工时总和(${totalDiscussHours})不能超过计划员给定工时(${plannerHours})`
    );
    return false;
  }

  return true;
};

// 报工按钮是否可用
const disabledCanReport = computed(() => {
  // 如果是当班任务，历史待补报任务，按后端返回的参数来
  if (
    clickedCardType.value === "currentTasks" ||
    clickedCardType.value === "historyRepairTasks"
  ) {
    if (workReportingList.value.canReport === "true") {
      return false;
    } else {
      return true;
    }
  } else if (clickedCardType.value === "historyCheckTasks") {
    return true;
  }
});

// 报工
const beginReportWork = async () => {
  try {
    // 添加工时校验
    if (isDiscussHoursEditable.value) {
      if (!validateReportWork()) {
        return; // 校验失败，直接返回
      }
    }

    progressBar.value?.start();
    let params = {
      teamTaskIid: selectCardItem.value.teamTaskIid,
      workerId: workerId.value,
      workerName: userName.value,
      quantity: reportQuantity.value,
      dispatchToTeam: selectCardItem.value.dispatchToTeam,
      dispatchToShift: selectCardItem.value.dispatchToShift,
      weldDepth1: workReportingList.value.weldDeeps,
      weldDepth2: workReportingList.value.weldDeepE,
      weldList: selectedWelds.value,
      remark: workReportingList.value.remark,
      hourList: [],
      progress: workReportingList.value.progress,
    };

    if (workReportingList.value.teamWorkerList.length > 0) {
      workReportingList.value.teamWorkerList.forEach((item) => {
        params.hourList.push({
          workerName: item.workerName,
          workerShift: item.workerShift,
          workerQty: item.workerQty,
          planHours: item.planHours,
          discussHours: item.discussHours,
          workerId: item.workerId,
        });
      });
    }
    console.log("报工参数：", params);
    const res = await reportWork(params);
    if (res.code === 200) {
      ElMessage.success("报工成功！");
      // 刷新B区 C区
      await getTaskToWorkerRecord(selectCardItem.value.teamTaskIid);
    } else {
      ElMessage.error(res.msg || "报工失败！");
    }
  } catch (error) {
    ElMessage.error("报工失败！失败原因：" + error.message);
  } finally {
    progressBar.value?.complete();
  }
};

// 报检按钮是否active
const canInspectActive = computed(() => {
  if (clickedCardType.value === "currentTasks") {
    if (
      workReportingList.value.canInspect !== "false" &&
      workReportingList.value.canInspect !== undefined
    ) {
      return true;
    } else {
      return false;
    }
  } else if (clickedCardType.value === "historyRepairTasks") {
    // 除了当前的默认都是false
    return false;
  } else if (clickedCardType.value === "historyCheckTasks") {
    return true;
  }
});

// 报工报检按钮是否可用
const disabledInspect = computed(() => {
  // 当前班制任务，按后端返回的来
  if (clickedCardType.value === "currentTasks") {
    if (workReportingList.value.canInspect === "false") {
      return true;
    } else {
      return false;
    }
    // 历史待补报任务， 报检置灰
  } else if (clickedCardType.value === "historyRepairTasks") {
    // 全重置为灰
    return true;
    // 历史待报检任务， 报检按钮可用
  } else if (clickedCardType.value === "historyCheckTasks") {
    return false;
  }
});

// 报检
const beginReportInspection = async () => {
  try {
    progressBar.value?.start();
    let params = {
      teamTaskIid: selectCardItem.value.teamTaskIid,
      workerId: cardNumber.value,
      weldDepth1: workReportingList.value.weldDeeps,
      weldDepth2: workReportingList.value.weldDeepE,
      weldList: selectedWelds.value,
      remark: workReportingList.value.remark,
      progress: workReportingList.value.progress,
    };
    console.log("报检参数：", params);
    const res = await reportInspection(params);
    if (res.code === 200) {
      ElMessage.success("报检成功！");
      // 刷新B区C区
      await getTaskToWorkerRecord(selectCardItem.value.teamTaskIid);
    }
  } catch (error) {
    ElMessage.error("报检失败！失败原因：" + error.message);
  } finally {
    progressBar.value?.complete();
  }
};

const canReportActive = computed(() => {
  if (clickedCardType.value === "currentTasks") {
    if (workReportingList.value.canReport === "true") {
      return true;
    } else {
      return false;
    }
  } else {
    // 除了当前的默认都是false
    return false;
  }
});

// 报工并报检是否可用
const disabledReport = computed(() => {
  if (clickedCardType.value === "currentTasks") {
    if (workReportingList.value.canReport === "false") {
      return true;
    } else {
      return false;
    }
  } else {
    // 全重置为灰
    return true;
  }
});

// 报工并报检
const beginReportWorkAndInspection = async () => {
  try {
    // 添加工时校验
    if (isDiscussHoursEditable.value) {
      if (!validateReportWork()) {
        return; // 校验失败，直接返回
      }
    }

    progressBar.value?.start();
    let params = {
      teamTaskIid: selectCardItem.value.teamTaskIid,
      workerId: cardNumber.value,
      quantity: reportQuantity.value,
      dispatchToTeam: selectCardItem.value.dispatchToTeam,
      dispatchToShift: selectCardItem.value.dispatchToShift,
      weldDepth1: workReportingList.value.weldDeeps,
      weldDepth2: workReportingList.value.weldDeepE,
      weldList: selectedWelds.value,
      remark: workReportingList.value.remark,
      hourList: [],
      progress: workReportingList.value.progress,
    };
    if (workReportingList.value.teamWorkerList.length > 0) {
      workReportingList.value.teamWorkerList.forEach((item) => {
        params.hourList.push({
          workerName: item.workerName,
          workerShift: item.worworkerShift,
          workerQty: item.workerQty,
          planHours: item.planHours,
          discussHours: item.discussHours,
          workerId: item.workerId,
        });
      });
    }
    console.log("报检参数：", params);
    const res = await reportWorkAndInspection(params);
    if (res.code === 200) {
      ElMessage.success("报工并报检成功！");
      // 刷新B区C区
      await getTaskToWorkerRecord(selectCardItem.value.teamTaskIid);
    }
  } catch (error) {
    ElMessage.error("报工并报检失败！失败原因：" + error.message);
  } finally {
    progressBar.value?.complete();
  }
};

// 当班未执行
const beginunreported = async () => {
  try {
    progressBar.value?.start();
    let params = {
      teamTaskIid: selectCardItem.value.teamTaskIid,
      workerId: cardNumber.value,
      dispatchToShift: selectCardItem.value.dispatchToShift,
      workerName: userName.value,
    };
    const res = await unreported(params);
    if (res.code === 200) {
      ElMessage.success("当班未执行（忽略）成功!");
      await getTaskToWorkerRecord(selectCardItem.value.teamTaskIid);
    }
  } catch (error) {
    ElMessage.error("当班未执行失败！失败原因：" + error.message);
  } finally {
    progressBar.value?.complete();
  }
};

// 进度条是否可点击
const isProgressDisabled = computed(() => {
  if ((reportQuantity.value === Number(workReportingList.value.availableQty) || reportQuantity.value === Number(workReportingList.value.inspectionQty)) && Number(reportQuantity.value) > 0) {
    return true;
  } else {
    return false;
  }
  // if (
  //   workReportingList.value.seamCodeList.length > 0 &&
  //   (reportQuantity.value === Number(workReportingList.value.availableQty) ||
  //     reportQuantity.value === Number(workReportingList.value.inspectionQty))
  // ) {
  //   return true;
  // } else {
  //   return false;
  // }
});

// 点击进度条事件
const handleProgressClick = (e) => {
  const rect = e.target.getBoundingClientRect();
  const percentage = Math.round(((e.clientX - rect.left) / rect.width) * 100);
  workReportingList.value.progress = Math.min(100, Math.max(0, percentage));
};

const bAreaHeight = ref("calc(100% - 40px)"); // 初始状态对应D区折叠
const dAreaHeight = ref("0"); // 初始状态对应D区折叠

// 切换D区状态
const toggleD = () => {
  isDExpanded.value = !isDExpanded.value;

  if (!isDExpanded.value) {
    bAreaHeight.value = "calc(100% - 40px)";
    dAreaHeight.value = "40px";
  } else {
    bAreaHeight.value = "60%";
    dAreaHeight.value = "40%";
  }
};

// 本次报工数量改变响应的事件
// 修改报工数量的定义，确保是数字类型

// 在 handleChangeReportQuantity 中确保值是数字
const handleChangeReportQuantity = () => {
  // 确保 reportQuantity 是数字类型
  reportQuantity.value = Number(reportQuantity.value) || 0;

  // 如果报工数量等于可报数量，那么进度为100%
  if (
    reportQuantity.value &&
    (reportQuantity.value === workReportingList.value.availableQty ||
      reportQuantity.value === workReportingList.value.inspectionQty)
  ) {
    workReportingList.value.progress = 100;
  }
};

/**添加计算属性，来判断商定工时是否可编辑*/
const isDiscussHoursEditable = computed(() => {
  // 当报工数量等于可报工数量时，允许编辑商定工时
  return (
    reportQuantity.value > 0 &&
    reportQuantity.value === workReportingList.value.availableQty
  );
});

// 查看图纸
// 点击B区图号按钮
const handleGetDrawPdf = async (value) => {
  if (!value) return;

  // 拼接url查看图纸
  await getTokenAndOpenViewer(value);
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

      .areaB {
        min-height: 200px;
        overflow: hidden !important;
        transition: height 0.3s ease;
      }

      /* D区控制按钮包装器 */
      .d-toggle-wrapper {
        position: relative;
        height: 10px; // 减少按钮区域高度
        margin: 0; // 减少上下边距
      }

      .split-bar-wrapper {
        position: relative;
        height: 8px;
        margin: 4px 0;
        margin-top: px;
      }

      .split-bar {
        height: 2px;
        background: linear-gradient(90deg, transparent, #5a5f67, transparent);
        position: relative;
        cursor: pointer;
        transition: all 0.3s ease;

        &:hover {
          background: linear-gradient(90deg, transparent, #febf3b, transparent);

          .split-handle {
            background: #febf3b;
          }
        }
      }

      .split-handle {
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        width: 30px;
        height: 30px;
        background: #3f444d;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        transition: all 0.3s ease;
        color: #e0e0e0;

        .el-icon {
          transition: transform 0.3s ease;
        }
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
        transition: height 0.3s ease;
      }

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
        height: 365px;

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
              width: 95px;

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
              margin-bottom: 5px; // 行间距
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
          height: 80px;
          font-size: 15px;

          .part-info {
            display: flex;
            gap: 12px;
            align-items: center;
            overflow-y: auto;
          }
        }
      }

      .card-item-red {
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
          background-color: rgba(255, 138, 138, 0.3) !important;
          border-bottom: 1px solid rgba(255, 138, 138, 0.3) !important;
          padding: 0;
          flex-shrink: 0; /* 防止头部压缩 */
        }

        :deep(.el-card__body) {
          background-color: rgba(255, 138, 138, 0.3) !important;
          padding: 12px;
          flex: 1; /* 关键：占据剩余空间 */
          overflow: hidden; /* 可选：内容超出时滚动 */
        }

        :deep(.el-card__footer) {
          background-color: rgba(255, 138, 138, 0.3) !important;
          border-bottom: 1px solid rgba(255, 138, 138, 0.3) !important;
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

      .card-item-yellow {
        border-radius: 8px;
        display: flex;
        flex-direction: column;
        height: 380px;

        :deep(.el-card) {
          border-radius: 8px !important;
          box-shadow: -4px 6px 4px 0px rgba(112, 109, 109, 0.25) inset,
            4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
            -4px -4px 10px 0px rgba(59, 68, 81, 0.5),
            6px 6px 10px 0px rgba(0, 0, 0, 0.5) !important;
        }

        :deep(.el-card__header) {
          background-color: rgba(255, 193, 7, 0.3) !important;
          border-bottom: 1px solid rgba(255, 193, 7, 0.3) !important;
          padding: 0;
          flex-shrink: 0; /* 防止头部压缩 */
        }

        :deep(.el-card__body) {
          background-color: rgba(255, 193, 7, 0.3) !important;
          padding: 12px;
          flex: 1; /* 关键：占据剩余空间 */
          overflow: hidden; /* 可选：内容超出时滚动 */
        }

        :deep(.el-card__footer) {
          background-color: rgba(255, 193, 7, 0.3) !important;
          border-bottom: 1px solid rgba(255, 193, 7, 0.3) !important;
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
        border: 1px solid #febf3b !important;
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
              font-weight: 100;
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
        font-size: 15px;
        box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
          4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
          -4px -4px 10px 0px rgba(59, 68, 81, 0.5),
          6px 6px 10px 0px rgba(0, 0, 0, 0.5);
        padding: 15px;
        overflow-y: auto;
        overflow-x: hidden;

        .button-container {
          display: flex;
          width: 90% !important;
          margin: 7px auto 0 auto !important;

          .actions-btn-wrapper {
            display: flex !important;
            width: 100% !important;
            gap: 2.6% !important;
            .search-btn {
              flex: 0 0 21% !important; // 每个按钮占21%宽度
              height: auto !important;
              min-height: 60px !important;
              font-size: 16px !important;
              padding: 8px 4px !important;
              line-height: 1.3 !important; // 行高调整
              white-space: normal !important; // 允许文字换行
              text-align: center !important;
              word-break: break-word !important;
              display: flex !important;
              align-items: center !important;
              justify-content: center !important;

              // 第1个按钮左边距为0
              &:first-child {
                margin-left: 0 !important;
              }

              // 最后一个按钮右边距为0
              &:last-child {
                margin-right: 0 !important;
              }
            }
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

.search-btn-ignore {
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
  width: 100% !important;

  // 非 active 状态下的 hover 样式
  &:not(.is-active):hover {
    background-color: #4a4f58;
    border-color: transparent;
    color: #ffffff;
  }

  &.active:hover {
    background-color: rgb(196, 86, 86);
    border-color: transparent;
    color: #ffffff;
  }

  &.active {
    background-color: #f56c6c;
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
            height: 35px;
            padding: 0 16px !important;
            transition: all 0.3s ease;
            color: inherit;
            border-radius: 8px;
            background-color: transparent !important;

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
  background-color: #fff !important;
  color: #000 !important;
}

/* 深度穿透控制输入框字体颜色 */
:deep(.el-input__inner) {
  color: black !important;
}

/* 确保标题可见 */
:deep(.el-dialog__title) {
  color: #000 !important;
}

/* 自定义表格样式 */
.custom-table {
  border: 1px solid #5a5f67;
  border-radius: 4px;
  overflow: hidden;
  margin-top: 6px;
}

/* 表头样式 */
.table-header {
  display: flex;
  background-color: #3f444d;
  border-bottom: 1px solid #5a5f67;
}

.header-cell {
  flex: 1;
  padding: 8px 12px;
  text-align: center;
  font-weight: bold;
}

/* 表格行样式 */
.table-row {
  display: flex;
  border-bottom: 1px solid #5a5f67;
}

.table-row:last-child {
  border-bottom: none;
}

/* 单元格样式 */
.body-cell {
  flex: 1;
  padding: 8px 12px;
  display: flex;
  align-items: center;
  justify-content: center;

  :deep(.el-input-number) {
    // 调整整体样式
    .el-input__wrapper {
      background-color: #e0e0e0 !important;
      border-radius: 4px;
    }

    // 调整增减按钮样式
    .el-input-number__decrease,
    .el-input-number__increase {
      background-color: transparent !important; // 移除背景色
      border: none !important; // 移除边框
      color: #333 !important; // 设置按钮文字颜色
    }

    // 调整输入框内部样式
    .el-input__inner {
      text-align: center;
    }
  }
}

.divider-container {
  display: flex;
  align-items: center;
  margin: 16px 0;
  padding: 0 10px;
}

.divider-line {
  flex: 1;
  height: 1px;
  background-color: #e0e0e0;
}

.divider-text {
  padding: 0 16px;
  color: #e0e0e0;
  font-size: 15px;
}

.el-row {
  font-size: 15px;
  margin-bottom: 7px;

  // 新增：控制任务详情卡片内的el-input宽度
  :deep(.el-input) {
    width: 100% !important; // 或具体宽度如 90%
    .el-input__wrapper {
      width: 100% !important;
    }
  }
}

.action-button.active {
  background-color: #469cd5;
  color: white;
  border-color: #469cd5;
  cursor: pointer;
  box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
    -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
    2px 2px 4px 0px rgba(0, 0, 0, 0.75);
}

.progress-disabled {
  cursor: not-allowed !important;
  pointer-events: none;
}

// 普通输入框
:deep(.el-input) {
  .el-input__inner {
    font-size: 15px !important;
  }
}

// 文本域
:deep(.el-textarea) {
  .el-textarea__inner {
    font-size: 15px !important;
  }
}

// 数字输入框
:deep(.el-input-number) {
  .el-input__inner {
    font-size: 15px !important;
    text-align: center;
  }
}

// 选择框
:deep(.el-select) {
  .el-input__inner {
    font-size: 15px !important;
  }
}
</style>
