<template>
  <div class="app-container">
    <div class="header-container">
      <div class="page-header" ref="pageHeaderRef">
        <!--页面头部Toolbar-->
        <div class="select-container">
          <el-select
            v-model="queryTaskParams.taskTeam"
            placeholder="请选择班组"
            clearable
          >
            <el-option
              v-for="item in teamList"
              :key="item.teamId"
              :label="item.teamName"
              :value="item.teamName"
            ></el-option>
          </el-select>
          <el-select v-model="userName" placeholder="请选择计划员" clearable>
            <el-option
              v-for="item in plannerList"
              :key="item.userId"
              :label="item.workerName"
              :value="item.workerNo"
            ></el-option>
          </el-select>
          <el-input
            placeholder="请输入令号"
            v-model="queryTaskParams.orderNum"
          />
          <el-input
            placeholder="请输入清单号"
            v-model="queryTaskParams.billNum"
          />
          <el-input
            placeholder="搜索条件"
            class="search-input"
            v-model="queryTaskParams.searchValue"
          />
          <el-button type="primary" class="search-btn" @click="handleSearch"
            >搜索</el-button
          >
          <el-button class="circle-btn" size="small" @click="handleRefresh">
            <el-icon><Refresh /></el-icon>
          </el-button>
          <el-button class="circle-btn" size="small" @click="handleTaskAdd">
            <el-icon><CirclePlus /></el-icon>
          </el-button>
          <span class="check-item">
            <div>派完可见</div>
            <el-checkbox
              style="margin-left: 6px"
              v-model="queryTaskParams.showDispatched"
              @change="handleShowDispatchedChange"
            />
          </span>
          <el-button type="primary" class="search-btn" @click="handleExport"
            >导出</el-button
          >
        </div>
      </div>
      <!--使用栅栏布局组件-->
      <div class="main-content">
        <GridLayout
          ref="gridLayoutRef"
          v-model:showRightPanel="showRightPanel"
          :showGridIcon="showGridIcon"
          :defaultRightPanelWidth="33"
        >
          <!--左侧面板内容-->
          <template #left-panel>
            <div
              class="header-container"
              :class="{ 'full-width': !showRightPanel }"
            >
              <!--容器包裹上方任务池表格+工具栏+下方轮班作业计划表格-->
              <div class="panel-wrapper" ref="panelWrapper">
                <div
                  class="tablecontainer"
                  ref="tableContainerRef"
                  :class="{
                    maximized: panelMode === 'turnHidden',
                    hidden: panelMode === 'taskHidden',
                  }"
                >
                  <CustomTable
                    ref="customTableRef"
                    :columns="tableColumns"
                    :data="taskList"
                    style="height: 100%; width: 100%"
                    @row-contextmenu="handleRightClickOperation"
                    @cell-contextmenu="handleRightClickOperation"
                    @row-click="handleTaskRowClick"
                    @row-dblclick="handleRowDblClick"
                  >
                    <template #lhqdh="{ row }">
                      <div class="lhqdh-container">
                        <el-button
                          v-if="row.chairmanTaskIid?.trim()"
                          type="primary"
                          size="small"
                          class="inline-middle-btn"
                        >
                          {{
                            row.chairmanTaskIid === row.taskIid ? "主" : "合"
                          }}
                        </el-button>
                        <div class="text-group">
                          <div class="text-line">
                            {{ row.orderNumber || "" }}
                          </div>
                          <div class="text-line">
                            {{ row.billNumber || "" }}
                          </div>
                        </div>
                      </div>
                    </template>
                    <template #xmbj="{ row }">
                      <div class="text-group">
                        <div class="text-line">
                          {{ row.projectName || "" }}
                        </div>
                        <div class="text-line">
                          {{ row.partName || "" }}
                        </div>
                      </div>
                    </template>
                    <template #jhmc="{ row }">
                      <div class="text-group">
                        <div class="text-line">{{ row.partNum || "" }}</div>
                        <div class="text-line">
                          {{ row.partDesc || "" }}
                        </div>
                      </div>
                    </template>
                    <template #rwmc="{ row }">
                      <div
                        style="
                          display: flex;
                          align-items: center;
                          height: 100%;
                          justify-content: space-between;
                          width: 100%;
                        "
                      >
                        <div style="width: 90%">
                          <div v-if="row.taskAlias">
                            {{ row.taskAlias }}
                          </div>
                          <div v-if="!row.taskAlias">
                            {{ row.taskName }}
                          </div>
                        </div>
                        <el-button
                          :icon="MoreFilled"
                          style="border: none; background-color: transparent"
                          @click="handleRwmcEdit(row)"
                        />
                      </div>
                    </template>
                    <template #quant="{ row }">
                      <div
                        style="display: flex; align-items: center; height: 100%"
                      >
                        <el-input
                          v-model="row.taskQuantity"
                          :suffix-icon="MoreFilled"
                          style="width: 60%; height: 32px"
                          @blur="handletaskQuantity(row)"
                        />
                        <div style="margin-left: 5px">/</div>
                        <div style="margin-left: 5px">
                          {{ row.taskDispatchedQty }}
                        </div>
                      </div>
                    </template>
                    <template #quanty="{ row }">
                      <div v-if="row.procType === '0'">普通</div>
                      <div v-if="row.procType === '1'">焊接</div>
                      <div v-if="row.procType === '2'">无损</div>
                      <div v-if="row.procType === '3'">焊临</div>
                    </template>
                    <template #state="{ row }">
                      <div v-if="row.taskStatus === 0">生成</div>
                      <div v-if="row.taskStatus === 1">执行中</div>
                      <div v-if="row.taskStatus === 2">完成</div>
                      <div v-if="row.taskStatus === 5">关闭</div>
                    </template>
                    <template #teamSelect="{ row }">
                      <div
                        style="
                          display: flex;
                          align-items: center;
                          width: 100%;
                          height: 100%;
                        "
                      >
                        <el-select
                          placeholder="请选择班组"
                          style="width: 100%; height: 32px; padding: 4px 4px"
                          v-model="row.taskTeam"
                          @change="handleChangeTeam(row)"
                          clearable
                        >
                          <el-option
                            v-for="item in row.teamList"
                            :key="item.teamId"
                            :label="item.teamName"
                            :value="item.teamName"
                          ></el-option>
                        </el-select>
                      </div>
                    </template>
                    <template #roundSelect="{ row }">
                      <div
                        style="
                          display: flex;
                          align-items: center;
                          width: 100%;
                          height: 100%;
                        "
                      >
                        <el-select
                          v-model="row.taskShiftType"
                          placeholder="请选择轮制"
                          style="width: 100%; height: 32px; padding: 4px 4px"
                          @change="handleTaskRound(row)"
                          clearable
                        >
                          <el-option value="自然" label="自然"></el-option>
                          <el-option value="白白" label="白白"></el-option>
                          <el-option value="夜夜" label="夜夜"></el-option>
                        </el-select>
                      </div>
                    </template>
                    <template #yuce="{ row }">
                      <el-input
                        v-model="row.taskPredictCycle"
                        :suffix-icon="MoreFilled"
                        style="width: 100%; height: 32px"
                        @blur="handleChangeBlur(row)"
                      />
                    </template>
                    <template #prioritySelect="{ row }">
                      <div
                        style="
                          display: flex;
                          justify-content: center;
                          align-items: center;
                          width: 100%;
                          height: 100%;
                        "
                      >
                        <el-button
                          type="primary"
                          @click="handlePriority(row, row.taskPriority)"
                          >{{ row.taskPriority }}</el-button
                        >
                      </div>
                    </template>
                    <template #fanxiu="{ row }">
                      <div v-if="['1', '是', 'Y'].includes(row.procRepairFlag)">
                        是
                      </div>
                    </template>
                    <template #lsx="{ row }">
                      <div v-if="['1', '是', 'Y'].includes(row.procCustomFlag)">
                        是
                      </div>
                    </template>
                    <template #laiyuan="{ row }">
                      <div v-if="row.taskSourcelessFlag == '0'"></div>
                      <div v-if="row.taskSourcelessFlag == '1'">自定义</div>
                    </template>
                    <template #jhysm="{ row }">
                      <div
                        style="
                          display: flex;
                          align-items: center;
                          width: 100%;
                          justify-content: space-between;
                        "
                      >
                        <div style="flex-grow: 1; width: 90%">
                          {{ row.taskPlannerExp || "" }}
                        </div>
                        <el-button
                          :icon="MoreFilled"
                          style="border: none; background-color: transparent"
                          @click="handleTaskPlannerExp(row)"
                        />
                      </div>
                    </template>
                  </CustomTable>
                </div>

                <!--区域E版次班组切换区-->
                <div
                  class="toolbar"
                  ref="toolbarRef"
                  :class="{
                    'show-at-bottom': !isBottomPanelOpen || isDownloadClicked,
                  }"
                >
                  <div class="button-group">
                    <div class="left-container">
                      <!--班制调节按钮-->
                      <div
                        style="
                          display: flex;
                          align-items: center;
                          flex-wrap: nowrap;
                        "
                      >
                        <el-button
                          class="circle-btn"
                          size="small"
                          :disabled="isFirstShift"
                          @click="handlePrevShift"
                        >
                          <el-icon><ArrowLeftBold /></el-icon>
                        </el-button>
                        <el-button
                          type="primary"
                          class="search-btn"
                          :class="{ active: selectedShiftName === shiftOne }"
                          @click="handleShiftButtonClick('shiftOne')"
                        >
                          {{ shiftOne }}
                        </el-button>
                        <el-button
                          type="primary"
                          class="search-btn"
                          :class="{ active: selectedShiftName === shiftTwo }"
                          @click="handleShiftButtonClick('shiftTwo')"
                        >
                          {{ shiftTwo }}
                        </el-button>
                        <el-button
                          class="circle-btn"
                          size="small"
                          :disabled="isLastShift"
                          @click="handleNextShift"
                        >
                          <el-icon><ArrowRightBold /></el-icon>
                        </el-button>
                      </div>
                      <!--班组调节按钮-->
                      <div class="team-buttons-container">
                        <div class="team-buttons">
                          <el-button
                            v-for="team in allTeamList"
                            :key="team.teamId"
                            type="primary"
                            class="search-btn"
                            :class="{
                              active: selectedWorkTeam === team.teamName,
                            }"
                            @click="handleTeamClick(team.teamName, team)"
                          >
                            {{ `${team.teamName}` }}
                          </el-button>
                        </div>
                      </div>
                    </div>
                    <!--功能按钮-->
                    <div style="display: flex; flex-wrap: nowrap">
                      <el-button
                        class="circle-btn"
                        size="small"
                        :disabled="uploadState"
                        @click="handleUpload"
                      >
                        <el-icon><Upload /></el-icon>
                      </el-button>
                      <el-button
                        class="circle-btn"
                        size="small"
                        @click="handleRefreshTurnTask"
                      >
                        <el-icon><Refresh /></el-icon>
                      </el-button>
                      <el-button
                        class="circle-btn"
                        size="small"
                        :disabled="downLoadState"
                        @click="handleDownload"
                      >
                        <el-icon><Download /></el-icon>
                      </el-button>
                    </div>
                  </div>
                </div>

                <!--轮班作业计划表格-->
                <div
                  v-show="panelMode !== 'turnHidden'"
                  class="bottom-panel"
                  ref="bottomPanel"
                  :class="{
                    collapsed: panelMode === 'turnHidden',
                    maximized: panelMode === 'taskHidden',
                  }"
                >
                  <CustomTable
                    ref="turnTableRef"
                    :columns="turnTableColumns"
                    :data="turnTableData"
                    style="width: 100%; height: 100%"
                    @row-contextmenu="handleRightClickTurnOperation"
                    @cell-contextmenu="handleRightClickTurnOperation"
                    @row-click="handleTurnRowClick"
                  >
                    <template #lhqdh="{ row }">
                      <div class="lhqdh-container">
                        <el-button
                          v-if="row.chairmanTaskIid"
                          type="primary"
                          size="small"
                          class="inline-middle-btn"
                        >
                          {{
                            row.chairmanTaskIid === row.taskIid ? "主" : "合"
                          }}
                        </el-button>
                        <div class="text-group">
                          <div class="text-line">
                            {{ row.orderNumber || "" }}
                          </div>
                          <div class="text-line">
                            {{ row.billNumber || "" }}
                          </div>
                        </div>
                      </div>
                    </template>
                    <template #xmbj="{ row }">
                      <div class="text-group">
                        <div class="text-line">
                          {{ row.projectName || "" }}
                        </div>
                        <div class="text-line">
                          {{ row.partName || "" }}
                        </div>
                      </div>
                    </template>
                    <template #jhmc="{ row }">
                      <div class="text-group">
                        <div class="text-line">
                          {{ row.partNumber || "" }}
                        </div>
                        <div class="text-line">
                          {{ row.partDesc || "" }}
                        </div>
                      </div>
                    </template>
                    <template #rwmc="{ row }">
                      <!-- <div
                        style="display: flex; align-items: center; height: 100%"
                      >
                        <div v-if="row.taskAlias">{{ row.taskAlias }}</div>
                        <div v-if="!row.taskAlias">{{ row.taskName }}</div>
                      </div> -->
                      <div
                        style="
                          display: flex;
                          align-items: center;
                          height: 100%;
                          justify-content: space-between;
                          width: 100%;
                        "
                      >
                        <div style="width: 90%">
                          <div v-if="row.taskAlias">
                            {{ row.taskAlias }}
                          </div>
                          <div v-if="!row.taskAlias">
                            {{ row.taskName }}
                          </div>
                        </div>
                        <el-button
                          :icon="MoreFilled"
                          style="border: none; background-color: transparent"
                          @click="handleTurnRwmcEdit(row)"
                        />
                      </div>
                    </template>
                    <template #quant="{ row }">
                      <div
                        style="display: flex; align-items: center; height: 100%"
                      >
                        <el-input
                          v-model="row.taskQuantity"
                          :disabled="areaCEdit"
                          :suffix-icon="MoreFilled"
                          style="width: 60%; height: 32px"
                          @blur="handleTurnQuantity(row)"
                        />
                        <div style="margin-left: 5px">/</div>
                        <div style="margin-left: 5px">
                          {{ row.completedQuantity }}
                        </div>
                      </div>
                    </template>
                    <template #quanty="{ row }">
                      <div v-if="row.taskCategory === '0'">普通</div>
                      <div v-if="row.taskCategory === '1'">焊接</div>
                      <div v-if="row.taskCategory === '2'">无损</div>
                      <div v-if="row.taskCategory === '3'">焊临</div>
                    </template>
                    <template #gs="{ row }">
                      <el-input-number
                        v-model="row.preAllocatedHours"
                        :style="{
                          width: '100%',
                          height: '32px',
                          minWidth: '100px',
                        }"
                        :precision="2"
                        :step="0.01"
                        controls-position="right"
                        :disabled="areaCEdit"
                        :min="0"
                        @change="handleTurnGs(row)"
                      />
                    </template>
                    <template #state="{ row }">
                      <div v-if="row.taskStatus === '0'">生成</div>
                      <div v-if="row.taskStatus === '1'">执行</div>
                      <div v-if="row.taskStatus === '2'">完成</div>
                      <div v-if="row.taskStatus === '5'">关闭</div>
                    </template>
                    <template #dbzt="{ row }">
                      <div
                        class="status-cell"
                        :style="{
                          backgroundColor: getStatusBackgroundColor(
                            row.teamStatus
                          ),
                          padding: '6px 6px',
                          borderRadius: '4px',
                        }"
                      >
                        {{ row.teamStatus }}
                      </div>
                    </template>
                    <template #taskProgress="{ row }">
                      <div class="progress-cell">
                        <div class="progress-text">
                          {{ row.taskProgress || 0 }}%
                        </div>
                        <div class="progress-bar">
                          <div
                            class="progress-fill"
                            :style="{
                              width: (Number(row.taskProgress) || 0) + '%',
                            }"
                          ></div>
                        </div>
                      </div>
                    </template>
                    <template #roundSelect="{ row }">
                      <div
                        style="
                          display: flex;
                          justify-content: center;
                          align-items: center;
                          width: 100%;
                          height: 100%;
                        "
                      >
                        <el-select
                          v-model="row.shiftType"
                          placeholder="请选择轮制"
                          :disabled="areaCEdit"
                          style="width: 100%; height: 32px; padding: 4px 4px"
                          @change="handleTurnRound(row)"
                          clearable
                        >
                          <el-option value="自然" label="自然"></el-option>
                          <el-option value="白白" label="白白"></el-option>
                          <el-option value="夜夜" label="夜夜"></el-option>
                        </el-select>
                      </div>
                    </template>
                    <template #ycbs="{ row }">
                      <div style="display: flex; align-items: center">
                        <el-input
                          v-model="row.predictedCycles"
                          style="width: 65px; font-size: 16px; height: 32px"
                          :disabled="areaCEdit"
                          :suffix-icon="MoreFilled"
                          @blur="handleYcbs(row)"
                        />
                        <div style="margin-left: 2px">/</div>
                        <div style="margin-left: 2px">
                          {{ row.passedCycles }}
                        </div>
                        <div style="margin-left: 2px">/</div>
                        <div style="margin-left: 2px">
                          {{ row.remainingCycles }}
                        </div>
                      </div>
                    </template>
                    <template #prioritySelect="{ row }">
                      <div
                        style="
                          display: flex;
                          justify-content: center;
                          align-items: center;
                          width: 100%;
                          height: 100%;
                        "
                      >
                        <el-button
                          type="primary"
                          :disabled="areaCEdit"
                          @click="handleTurnPriority(row, row.taskPriority)"
                          >{{ row.taskPriority }}</el-button
                        >
                      </div>
                    </template>
                    <template #edit="{ row }">
                      <div
                        style="
                          display: flex;
                          justify-content: center;
                          align-items: center;
                          width: 100%;
                          height: 100%;
                        "
                      >
                        <el-button
                          type="danger"
                          :disabled="areaCEdit"
                          @click="handleDeleteTurnTask(row)"
                          >删除</el-button
                        >
                      </div>
                    </template>
                    <!--计划员备注-->
                    <template #taskPlannerExp="{ row }">
                      <el-input
                        placeholder="请输入计划员备注"
                        v-model="row.taskPlannerExp"
                        @blur="handleUpdatePlannerExp(row)"
                      />
                    </template>
                    <!--强制关闭-->
                    <template #forcePause="{ row }">
                      <div v-if="row.forcePauseFlag === 1">暂停</div>
                      <div v-if="row.forcePauseFlag === 0">正常</div>
                    </template>
                  </CustomTable>
                </div>
              </div>
            </div>
          </template>

          <!--右侧面板内容-->
          <template #right-panel>
            <div class="area-c">
              <el-tabs
                v-model="activeTab"
                tabPosition="top"
                class="right-panel-tabs"
              >
                <el-tab-pane label="任务详情" name="B001" v-if="showB001">
                  <!-- 选项卡B001的内容 -->
                  <div class="tab-content">
                    <h5
                      style="
                        display: flex;
                        justify-content: center;
                        font-size: 18px;
                      "
                    >
                      任务详情
                    </h5>
                    <div class="detail-row">
                      <div class="label">令号/清单号：</div>
                      <div class="content">
                        {{
                          [B001Data?.orderNumber, B001Data?.billNumber]
                            .filter(Boolean)
                            .join("、")
                        }}
                      </div>
                    </div>
                    <div class="detail-row">
                      <div class="label">项目/部件：</div>
                      <div class="content">
                        {{
                          [B001Data?.projectName, B001Data?.partName]
                            .filter(Boolean)
                            .join("、")
                        }}
                      </div>
                    </div>
                    <div class="detail-row">
                      <div class="label">件号/名称：</div>
                      <div class="content">
                        {{
                          [B001Data?.partNum, B001Data?.partDesc]
                            .filter(Boolean)
                            .join("、")
                        }}
                      </div>
                    </div>
                    <div class="detail-row">
                      <div class="label">任务内容：</div>
                      <el-input
                        :rows="2"
                        type="textarea"
                        placeholder="请输入任务内容"
                        resize="none"
                        v-model="displayedTaskName"
                      />
                    </div>
                    <div class="detail-row">
                      <div class="label">接头：</div>
                      <div class="content">{{ B001Data?.taskWeldSysDesc }}</div>
                    </div>
                    <div class="detail-row">
                      <div class="label">相关件：</div>
                      <!-- <div>
                        <div class="content">1/1/1给水进口接环</div>
                        <div class="multi-content">1/1/1/2焊接衬环</div>
                      </div> -->
                    </div>
                    <div class="detail-row">
                      <div class="label">参考文件：</div>
                      <!-- <div>
                        <div class="link-content">
                          <div class="label">图纸：</div>
                          <div class="link-text">
                            <el-link type="primary">1/1/1给水进口接环</el-link>
                          </div>
                        </div>
                        <div class="multi-link-content">
                          <div class="label">工艺卡：</div>
                          <div class="link-text">
                            <el-link type="primary">1/1/1/2焊接衬环</el-link>
                          </div>
                        </div>
                      </div> -->
                    </div>
                    <el-row :gutter="16">
                      <!-- 第一行 -->
                      <el-col :span="8">
                        <div class="detail-item">
                          <div class="label">任务数量：</div>
                          <div class="content">
                            {{ B001Data?.taskQuantity }}
                          </div>
                        </div>
                      </el-col>
                      <el-col :span="8">
                        <div class="detail-item">
                          <div class="label">任务类型：</div>
                          <div
                            v-if="B001Data?.procType === '0'"
                            class="content"
                          >
                            普通
                          </div>
                          <div
                            v-if="B001Data?.procType === '1'"
                            class="content"
                          >
                            焊接
                          </div>
                          <div
                            v-if="B001Data?.procType === '2'"
                            class="content"
                          >
                            无损
                          </div>
                          <div
                            v-if="B001Data?.procType === '3'"
                            class="content"
                          >
                            焊临
                          </div>
                        </div>
                      </el-col>
                      <el-col :span="8">
                        <div class="detail-item">
                          <div class="label">任务状态：</div>
                          <div
                            v-if="B001Data?.taskStatus === 0"
                            class="content"
                          >
                            生成
                          </div>
                          <div
                            v-if="B001Data?.taskStatus === 1"
                            class="content"
                          >
                            执行、完成
                          </div>
                        </div>
                      </el-col>

                      <!-- 第二行 -->
                      <el-col :span="8">
                        <div class="detail-item">
                          <div class="label">班组：</div>
                          <div class="content">{{ B001Data?.taskTeam }}</div>
                        </div>
                      </el-col>
                      <el-col :span="8">
                        <div class="detail-item">
                          <div class="label">工种：</div>
                          <div class="content">{{ B001Data?.procTrade }}</div>
                        </div>
                      </el-col>
                      <el-col :span="8"></el-col>

                      <!-- 第三行 -->
                      <el-col :span="8">
                        <div class="detail-item">
                          <div class="label">轮制：</div>
                          <div class="content">
                            {{ B001Data?.taskShiftType }}
                          </div>
                        </div>
                      </el-col>
                      <el-col :span="8">
                        <div class="detail-item">
                          <div class="label">预测：</div>
                          <div class="content">
                            <el-input
                              size="small"
                              v-model="predictValue"
                            ></el-input>
                          </div>
                        </div>
                      </el-col>
                      <el-col :span="8">
                        <div class="detail-item">
                          <div class="label">优先级：</div>
                          <div class="content">
                            {{ B001Data?.taskPriority }}
                          </div>
                        </div>
                      </el-col>

                      <!--第四行-->
                      <el-col :span="8">
                        <div class="detail-item">
                          <div class="label">返修：</div>
                          <div
                            v-if="
                              ['1', '是', 'Y'].includes(
                                B001Data?.procRepairFlag
                              )
                            "
                            class="content"
                          >
                            是
                          </div>
                        </div>
                      </el-col>
                      <el-col :span="8">
                        <div class="detail-item">
                          <div class="label">临时序：</div>
                          <div
                            v-if="
                              ['1', '是', 'Y'].includes(
                                B001Data?.procCustomFlag
                              )
                            "
                            class="content"
                          >
                            是
                          </div>
                        </div>
                      </el-col>
                      <el-col :span="8">
                        <div class="detail-item">
                          <div class="label">来源：</div>
                          <div v-if="B001Data?.taskSourcelessFlag == '0'"></div>
                          <div v-if="B001Data?.taskSourcelessFlag == '1'">
                            自定义
                          </div>
                        </div>
                      </el-col>

                      <!--第五行-->
                      <el-col :span="24">
                        <div class="detail-item">
                          <div class="label">指定设备：</div>
                          <div class="content">{{ B001Data?.taskEquip }}</div>
                        </div>
                      </el-col>
                    </el-row>
                    <div class="detail-row">
                      <div class="label">计划员说明：</div>
                      <el-input
                        :rows="2"
                        type="textarea"
                        placeholder="请输入计划员说明"
                        resize="none"
                        v-model="taskJhysm"
                      ></el-input>
                    </div>
                    <el-row :gutter="16">
                      <el-col :span="24">
                        <div>派发任务：</div>
                        <div
                          style="
                            margin-top: 10px;
                            height: 200px;
                            overflow: hidden;
                          "
                        >
                          <CustomTableNew
                            ref="dispatchTaskTableRef"
                            :data="B001Data?.distributionRecordList"
                            :columns="dispatchTaskTableColumns"
                            height="200px"
                            style="max-height: 100%; overflow-y: auto"
                          >
                          </CustomTableNew>
                        </div>
                      </el-col>
                    </el-row>
                    <div
                      style="
                        display: flex;
                        justify-content: flex-end;
                        margin-top: 8px;
                      "
                    >
                      <el-button type="primary" @click="handleB001Submit"
                        >提交</el-button
                      >
                    </div>
                  </div>
                </el-tab-pane>
                <el-tab-pane label="任务详情" name="C002" v-if="showC002">
                  <!-- 选项卡C002的内容 -->
                  <div class="tab-content" ref="tabContentRef">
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
                          <CustomTableNew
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
                          style="
                            margin-top: 10px;
                            height: 280px;
                            overflow: hidden;
                          "
                        >
                          <CustomTableNew
                            ref="processContextTableRef"
                            :data="taskDetails.processContexts"
                            :columns="processContextTableColumns"
                            height="280px"
                            highlight-current-row
                            style="max-height: 100%; overflow-y: auto"
                            row-key="procNum"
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
                          style="
                            margin-top: 10px;
                            height: 200px;
                            overflow: hidden;
                          "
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
                <el-tab-pane label="任务执行记录" name="C003" v-if="showC003">
                  <!-- 选项卡C003的内容 -->
                  <div class="tab-content">
                    <!--执行记录区-->
                    <div style="margin-top: 10px">
                      <h3 style="font-weight: bold">执行记录</h3>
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
                      <h3 style="font-weight: bold">检验进度</h3>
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
                      <h3 style="font-weight: bold">无损检测结果</h3>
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
                      <h3 style="font-weight: bold">派工记录</h3>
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
    </div>

    <!-- 编辑计划员说明的弹窗 -->
    <el-dialog
      v-model="showEditJhysmDialog"
      title="编辑计划员说明"
      width="400px"
      :modal="false"
      :style="{ backgroundColor: '#272F38' }"
      :draggable="true"
      align-center
    >
      <el-input
        v-model="currentJhysm"
        type="textarea"
        :rows="3"
        placeholder="请输入计划员说明"
      />
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="showEditJhysmDialog = false">取 消</el-button>
          <el-button type="primary" @click="handleSaveJhysm">确 定</el-button>
        </div>
      </template>
    </el-dialog>

    <!-- 编辑任务别名的弹窗 -->
    <el-dialog
      v-model="showEditRwbmDialog"
      title="编辑任务别名"
      width="400px"
      :modal="false"
      :draggable="true"
      align-center
    >
      <el-input
        v-model="currentRwbm"
        type="textarea"
        :rows="3"
        placeholder="请输入任务别名"
      />
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="showEditRwbmDialog = false">取 消</el-button>
          <el-button type="primary" @click="handleSaveRwbm">确 定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>

  <!--任务合并弹窗-->
  <el-dialog
    v-model="mergeTaskDialog"
    title="任务合并"
    width="1000px"
    :modal="false"
    :style="{
      'background-color': '#fff',
      color: '#333',
      'border-radius': '8px',
    }"
    :draggable="true"
    :before-close="handleClose"
    align-center
    @close="handleCancelMerge"
    @drag="handleDialogDrag"
  >
    <template #header>
      <div class="header-row">
        <h2 class="title">任务合并</h2>
      </div>
    </template>
    <div class="dialog-Item">
      <CustomTableNew
        ref="waitMergeTaskRef"
        :data="waitMergeTask"
        :columns="waitMergeTaskColumn"
      >
        <template #lhqdh="{ row }">
          <div class="lhqdh-container">
            <div class="text-group">
              <div class="text-line">{{ row.orderNumber || "" }}</div>
              <div class="text-line">{{ row.billNumber || "" }}</div>
            </div>
          </div>
        </template>
        <template #xmbj="{ row }">
          <div class="text-group">
            <div class="text-line">{{ row.projectName || "" }}</div>
            <div class="text-line">{{ row.partName || "" }}</div>
          </div>
        </template>
        <template #jhmc="{ row }">
          <div class="text-group">
            <div class="text-line">{{ row.partNum || "" }}</div>
            <div class="text-line">{{ row.partDesc || "" }}</div>
          </div>
        </template>
        <template #rwmc="{ row }">
          <div style="display: flex; align-items: center; height: 100%">
            <div v-if="row.taskAlias">{{ row.taskAlias }}</div>
            <div v-if="!row.taskAlias">{{ row.taskName }}</div>
          </div>
        </template>
      </CustomTableNew>

      <div class="header-row">
        <h2 class="title" style="color: #333">请选择待合并任务</h2>
        <div class="search-controls">
          <el-input
            placeholder="请输入模糊搜索条件"
            class="search-input"
            v-model="mergeSearchValue"
          />
          <el-button
            type="primary"
            class="search-btn"
            @click="handleMergeSearch"
            >检索</el-button
          >
        </div>
      </div>
      <div style="margin-top: 8px; height: 230px">
        <CustomTableNew
          ref="checkMergeTaskRef"
          :data="checkMergeTask"
          :columns="checkMergeTaskColumn"
          style="height: 230px"
        >
          <template #lhqdh="{ row }">
            <div class="lhqdh-container">
              <div class="text-group">
                <div class="text-line">{{ row.orderNumber || "" }}</div>
                <div class="text-line">{{ row.billNumber || "" }}</div>
              </div>
            </div>
          </template>
          <template #xmbj="{ row }">
            <div class="text-group">
              <div class="text-line">{{ row.projectName || "" }}</div>
              <div class="text-line">{{ row.partName || "" }}</div>
            </div>
          </template>
          <template #jhmc="{ row }">
            <div class="text-group">
              <div class="text-line">{{ row.partNum || "" }}</div>
              <div class="text-line">{{ row.partDesc || "" }}</div>
            </div>
          </template>
          <template #rwmc="{ row }">
            <div style="display: flex; align-items: center; height: 100%">
              <div v-if="row.taskAlias">{{ row.taskAlias }}</div>
              <div v-if="!row.taskAlias">{{ row.taskName }}</div>
            </div>
          </template>
          <template #action="{ row }">
            <div
              style="
                display: flex;
                justify-content: center;
                align-items: center;
                height: 100%;
              "
            >
              <el-button
                v-if="row.checked"
                link
                type="primary"
                @click="handleCheckMerge(row)"
              >
                取消选择
              </el-button>
              <el-button
                v-if="!row.checked"
                link
                type="primary"
                @click="handleCheckMerge(row)"
              >
                选择
              </el-button>
            </div>
          </template>
        </CustomTableNew>
      </div>
      <h2 class="title" style="color: #333; margin-top: 8px">合并结果</h2>
      <div style="margin-top: 8px; height: 170px; overflow: visible">
        <CustomTableNew
          ref="mergeResultTaskRef"
          :data="mergeResultTask"
          :columns="mergeResultTaskColumn"
          style="min-height: 170px; height: 170px"
        >
          <template #mergeTask="{ row }">
            <el-input
              v-model="row.taskAlias"
              type="textarea"
              :autosize="{ minRows: 2, maxRows: 10 }"
              placeholder="请输入合并任务别名"
              @wheel.stop
            />
          </template>
        </CustomTableNew>
      </div>
    </div>

    <!-- 可选：添加 footer 插槽 -->
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="handleCancelMerge">取 消</el-button>
        <el-button type="primary" @click="handleConfirmMerge">确 定</el-button>
      </div>
    </template>
  </el-dialog>

  <!--新增任务弹窗-->
  <el-dialog
    v-model="addTaskDialog"
    title="任务新增"
    width="1150px"
    :style="{
      'background-color': '#fff',
      color: '#333',
      'border-radius': '8px',
      height: '90vh',
    }"
    :draggable="true"
    :modal="false"
    align-center
    @close="handleCloseAddNewTask"
    @drag="handleDialogDrag"
  >
    <!-- 自定义 header 内容 -->
    <template #header>
      <div class="header-row">
        <h2 class="title">任务新增</h2>
        <div class="search-controls">
          <el-input
            placeholder="请输入模糊搜索条件"
            class="search-input"
            v-model="searchQdhLh"
          />
          <el-button
            type="primary"
            class="search-btn"
            style="margin-left: 8px"
            @click="handleGetQdhLh"
            >检索</el-button
          >
        </div>
      </div>
    </template>
    <div class="dialog-Item">
      <!-- 查询已投产令号清单号表格 -->
      <div style="margin-top: 12px; height: 200px">
        <CustomTable
          ref="partListTableRef"
          :data="partListList"
          :columns="partListColumns"
          style="max-height: 100%; overflow-y: auto"
          @row-click="handleRowGetJh"
        />
      </div>

      <el-form
        ref="fromRef"
        :model="formData"
        :rules="formRules"
        label-position="left"
        style="margin-top: 10px; color: #333"
        class="black-label-form"
      >
        <!-- 第一行 -->
        <el-row :gutter="20" style="margin-bottom: 20px">
          <el-col :span="8">
            <el-form-item label="件号：" label-width="110px" prop="partNum">
              <el-select
                v-model="formData.partNum"
                placeholder="请选择件号"
                style="width: 100%"
                @change="handlePartNoChange"
              >
                <el-option
                  v-for="item in partDataList"
                  v-if="partDataList && partDataList.length > 0"
                  :key="item.partNumber"
                  :label="item.partNumber"
                  :value="item.partNumber"
                />
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item
              label="零件名称："
              label-width="110px"
              prop="partDesc"
            >
              <span class="form-text">{{ formData.partDesc }}</span>
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="图号：" label-width="110px" prop="partDrawNum">
              <span class="form-text">{{ formData.partDrawNum }}</span>
            </el-form-item>
          </el-col>
        </el-row>

        <!-- 任务名称行 -->
        <el-row :gutter="20" style="margin-bottom: 20px">
          <el-col :span="24">
            <el-form-item
              label="任务名称："
              label-width="110px"
              prop="taskName"
            >
              <el-input
                type="textarea"
                :rows="2"
                v-model="formData.taskName"
                placeholder="请输入任务名称"
                resize="none"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <!-- 第四行 -->
        <el-row :gutter="20" style="margin-bottom: 20px">
          <el-col :span="12">
            <el-form-item
              label="任务类型："
              label-width="110px"
              prop="taskCategory"
            >
              <el-select
                v-model="formData.taskCategory"
                placeholder="请选择任务类型"
                style="width: 100%"
              >
                <el-option
                  v-for="item in taskTypeList"
                  :key="item.id"
                  :label="item.value"
                  :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item
              label="默认班组："
              label-width="110px"
              prop="taskTeam"
            >
              <el-select
                v-model="formData.taskTeam"
                placeholder="请选择班组"
                style="width: 100%"
              >
                <el-option
                  v-for="item in teamList"
                  :key="item.teamId"
                  :label="item.teamName"
                  :value="item.teamName"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <!-- 第五行 -->
        <el-row :gutter="20" style="margin-bottom: 20px">
          <el-col :span="6">
            <el-form-item
              label="计划数量："
              label-width="110px"
              prop="taskQuantity"
            >
              <el-input
                v-model="formData.taskQuantity"
                placeholder="请输入数量"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item label="任务工时：" label-width="110px" prop="rwgs">
              <el-input
                v-model="formData.preAllocatedHours"
                placeholder="请输入工时"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item
              label="轮班制度："
              label-width="110px"
              prop="taskShiftType"
            >
              <el-select
                v-model="formData.taskShiftType"
                placeholder="请选择班制"
                style="width: 100%"
              >
                <el-option value="自然" label="自然" />
                <el-option value="白白" label="白白" />
                <el-option value="夜夜" label="夜夜" />
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item
              label="预测班数："
              label-width="110px"
              prop="taskPredictCycle"
            >
              <el-input
                v-model="formData.taskPredictCycle"
                placeholder="请输入班数"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <!-- 第六行 -->
        <el-row :gutter="20" style="margin-bottom: 20px">
          <el-col :span="12">
            <el-form-item
              label="接头："
              label-width="110px"
              prop="taskWeldSysNum"
            >
              <el-input
                v-model="formData.taskWeldSysNum"
                placeholder="请选择接头"
                disabled
                style="width: 110px; display: inline-block"
              />
              <el-button
                style="height: 32px; margin-left: 8px"
                type="primary"
                @click="handleAddHf()"
                >选择</el-button
              >
            </el-form-item>
          </el-col>

          <!-- <el-col :span="12">
            <el-form-item
              label="焊材选择："
              label-width="110px"
              prop="weldingMaterial"
            >
              <el-button style="height: 32px; margin-left: 8px" type="primary"
                >+</el-button
              >
              <div style="display: inline-block; margin-left: 8px">
                {{ formData.weldingMaterial }}
              </div>
            </el-form-item>
          </el-col> -->
        </el-row>

        <!-- 第七行 -->
        <el-row :gutter="20" style="margin-bottom: 20px">
          <el-col :span="12">
            <el-form-item
              label="返修任务："
              label-width="110px"
              prop="procRepairFlag"
            >
              <label>否</label>
              <el-switch
                v-model="formData.procRepair"
                style="margin-left: 5px"
                @change="handleSwitchChange"
              />
              <label style="margin-left: 5px">是</label>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item
              label="关联不良任务编号："
              label-width="160px"
              prop="blrwbh"
            >
              <el-input
                v-model="formData.relatedDefectTaskNum"
                placeholder="请输入编号"
                style="width: 130px"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <!-- 第八行 -->
        <el-row :gutter="20" style="margin-bottom: 20px">
          <el-col :span="24">
            <el-form-item
              label="计划员备注："
              label-width="110px"
              prop="taskPlannerExp"
            >
              <el-input
                v-model="formData.taskPlannerExp"
                placeholder="请输入计划员备注"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>

    <!-- footer 插槽 -->
    <template #footer>
      <div class="dialog-footer">
        <el-button style="color: #000" @click="handleCloseAddNewTask"
          >取 消</el-button
        >
        <el-button type="primary" @click="handleAddNewTask"
          >创建临时任务</el-button
        >
      </div>
    </template>
  </el-dialog>

  <!--新增接头弹窗-->
  <el-dialog
    width="800px"
    v-model="bindHfbh"
    :style="{
      'background-color': '#fff',
      color: '#333',
      'border-radius': '8px',
    }"
    :modal="false"
    @drag="handleDialogDrag"
  >
    <!-- 自定义 header 内容 -->
    <template #header>
      <div class="header-row">
        <h4 class="title">接头选择</h4>
      </div>
    </template>
    <div class="dialog-Item">
      <div style="color: #333">
        <el-form>
          <el-row>
            <el-col :span="12">
              <el-form-item label="令号：">
                {{ selectRow.orderNumber }}
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="清单号:">
                {{ selectRow.billNumber }}
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="项目名件:">
                {{ selectRow.projectName }}
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="件号:">
                {{ selectRow.partNum }}
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="件名称:">
                {{ selectRow.partName }}
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="件描述:">
                {{ selectRow.partDesc }}
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="节点-工序:">
                {{ selectRow.nodeAbbrev }}-{{ selectRow.procAbbrev }}
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="WPS:">
                {{ selectRow.taskWeldWpsNum }}
              </el-form-item>
            </el-col>
            <!-- taskWeldWpsNum -->
          </el-row>
        </el-form>
      </div>
      <CustomTableNew
        v-if="selectRow.procType === '1' || selectRow.procType === '3'"
        :data="hfListTable"
        :columns="hfListColumns"
        style="height: 500px"
        ref="hfListTableRef"
      >
        <template #WPS="{ row }">
          <div>
            <div v-for="item in row.weldNumList" style="margin-right: 5px">
              <span
                :class="{
                  checkButton: item.checked == 1,
                  defalutButton: item.checked == 0,
                  disabledButton: item.weldStatus == 1,
                }"
                @click="checkWeld(item)"
                :disabled="item.weldStatus == 1"
                style="color: #333; padding: 5px; border-radius: 4px"
                >{{ item.weldNum }}</span
              >
              <el-input-number
                v-if="item.weldStatus == 0 && item.weldQty > 0"
                style="margin-left: 5px"
                v-model="item.dispatchQty"
                :min="0"
                :max="item.weldQty"
                size="small"
              />
            </div>
          </div>
        </template>
        <template #weldMaterialList="{ row }">
          <div v-for="item in row.weldMaterialList">
            {{ item }}
          </div>
        </template>
        <!-- <template #action="{ row }">
          <el-button
            v-if="row.isRowSelected"
            link
            type="primary"
            @click="handleDeselectRow(row)"
          >
            取消选择
          </el-button>
          <el-button v-else link type="primary" @click="handleSelectRow(row)">
            选择
          </el-button>
        </template> -->
      </CustomTableNew>
      <CustomTableNew
        v-if="selectRow.procType === '2'"
        :data="wsListTable"
        :columns="wsListColumns"
        style="height: 500px"
        ref="wsListTableRef"
      >
        <template #WPS="{ row }">
          <div style="display: flex">
            <div v-for="item in row.weldNumList" style="margin-right: 5px">
              <span
                :class="{
                  checkButton: item.checked == 1,
                  defalutButton: item.checked == 0,
                  disabledButton: item.weldStatus == 1,
                }"
                @click="checkWeld(item)"
                :disabled="item.weldStatus == 1"
                style="color: #333; padding: 5px; border-radius: 4px"
                >{{ item.weldNum }}</span
              >
              <el-input-number
                v-if="item.weldStatus == 0 && item.weldQty > 0"
                style="margin-left: 5px"
                v-model="item.dispatchQty"
                :min="0"
                :max="item.weldQty"
                size="small"
              />
            </div>
          </div>
        </template>
      </CustomTableNew>

      <!--
      <div
        style="margin-top: 16px; display: flex; align-items: center; gap: 8px"
      >
        <span style="white-space: nowrap; font-size: 16px; color: #000"
          >焊接方法：</span
        >
        <el-select placeholder="请选择焊接方法" style="width: 200px">
          <el-option
            v-for="method in weldingMethods"
            :key="method.wpsNum"
            :label="method.wpsMethod"
            :value="method.wpsMethod"
          />
        </el-select>
      </div> -->
    </div>
    <!-- footer 插槽 -->
    <template #footer>
      <div class="dialog-footer">
        <el-button
          style="color: #000"
          @click="
            bindHfbh = false;
            hfSelectRow.value = [];
          "
          >取 消</el-button
        >
        <el-button type="primary" @click="handleSelecHf()">确认</el-button>
      </div>
    </template>
  </el-dialog>

  <!-- 无工序任务添加接头弹出界面 -->
  <el-dialog
    v-model="addHfDialogVisible"
    width="800px"
    align-center
    :before-close="closeHf"
    :style="{
      'background-color': '#fff',
      color: '#333',
      'border-radius': '8px',
    }"
    :modal="false"
    @drag="handleDialogDrag"
  >
    <!-- 自定义 header 内容 -->
    <template #header>
      <div class="header-row">
        <h2 class="title">添加接头</h2>
        <el-button type="primary" @click="syncWelding"
          >同步最新接头工艺</el-button
        >
        <div class="search-controls">
          <el-input
            placeholder="检索接头编号"
            v-model="setHfbh"
            class="search-input"
          />
          <el-button
            type="primary"
            class="search-btn"
            style="margin-left: 8px"
            @click="handleSearch"
          >
            检索
          </el-button>
        </div>
      </div>
    </template>
    <div class="node-table">
      <el-table
        :data="hfList"
        style="width: 100%; margin-bottom: 20px"
        row-key="id"
        :header-row-style="{ height: '50px' }"
        :header-cell-style="{ textAlign: 'center' }"
        class="table-selected mt20"
        :cell-style="{ borderColor: 'transparent', textAlign: 'left' }"
        max-height="270"
      >
        <el-table-column
          v-for="column in visibleColumns"
          :key="column.prop"
          :prop="column.prop"
          :label="column.label"
          :width="column.width"
          resizable
        >
          <template #default="{ scope, $index }">
            <!--如果是序号列-->
            <div v-if="column.prop === 'id'" style="padding-left: 10px">
              {{ $index + 1 }}
            </div>
          </template>
        </el-table-column>

        <el-table-column label="操作" width="100px">
          <template #default="{ row, $index }">
            <el-button
              v-if="!row.isCheck"
              link
              type="primary"
              @click="handleSelectHf(row, $index)"
            >
              选择
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <h2 style="color: black; margin-top: 16px">已选接头</h2>
      <div style="height: 230px">
        <el-table
          :data="selectHfList"
          style="width: 100%; margin-bottom: 20px"
          row-key="id"
          :header-row-style="{ height: '50px' }"
          :header-cell-style="{ textAlign: 'center' }"
          class="table-selected mt20"
          :cell-style="{ borderColor: 'transparent', textAlign: 'left' }"
          max-height="210"
        >
          <el-table-column
            v-for="column in visibleColumns"
            :key="column.prop"
            :prop="column.prop"
            :label="column.label"
            :width="column.width"
            resizable
          >
            <template #default="{ row, $index }">
              <!--如果是序号列-->
              <div v-if="column.prop === 'id'" style="padding-left: 10px">
                {{ $index + 1 }}
              </div>
              <!--焊接工艺卡编号 -->
              <div
                v-if="column.prop === 'weldWPSNum'"
                style="padding-left: 10px"
              >
                <el-select
                  :disabled="!row.isCancel"
                  v-model="row.weldWPSNumCheck"
                >
                  <el-option
                    v-for="item in row.weldWPSNums"
                    :key="item"
                    :label="item"
                    :value="item"
                  ></el-option>
                </el-select>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="120px">
            <template #default="{ row, $index }">
              <el-button
                link
                v-if="row.isCheck && row.isCancel"
                type="primary"
                @click="handleCancelHf(row, $index)"
              >
                取消选择
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
    <template #footer>
      <div class="dialog-footer" style="text-align: center">
        <el-button @click="closeHf" style="color: #333; margin-right: 16px"
          >取消
        </el-button>
        <el-button type="primary" @click="handleConfirmHf">确认</el-button>
      </div>
    </template>
  </el-dialog>

  <!-- 进度条组件 -->
  <progress-bar ref="progressBar" @complete="onProgressComplete" />

  <!--任务池表格右键菜单-->
  <!-- 右键菜单 -->
  <div
    v-show="showTaskMenu"
    class="context-menu"
    :style="{
      top: contextMenuPosition.y + 'px',
      left: contextMenuPosition.x + 'px',
    }"
  >
    <div
      v-if="showDeleteTask"
      class="context-menu-item"
      @click="handleDeleteTask(contextMenuRow)"
    >
      删除任务池任务
    </div>
    <div
      v-if="showMergeTask"
      class="context-menu-item"
      @click="handleMergeTask(contextMenuRow)"
    >
      合并任务池任务
    </div>
    <div
      v-if="showSplitMergeTask"
      class="context-menu-item"
      @click="handleSplitMergeTask(contextMenuRow)"
    >
      撤销合并任务池任务
    </div>
    <div
      v-if="showCloseTask"
      class="context-menu-item"
      @click="handleCloseTask(contextMenuRow)"
    >
      关闭任务池任务
    </div>
  </div>

  <!--轮班作业计划表格右键菜单-->
  <!--右键菜单-->
  <div
    v-if="showTurnTaskMenu"
    class="context-menu"
    :style="{
      top: contextMenuPosition.y + 'px',
      left: contextMenuPosition.x + 'px',
    }"
  >
    <div
      v-if="showDeleteTurnTask"
      class="context-menu-item"
      @click="handleDeleteTurnTask(contextMenuRow)"
    >
      删除班组任务
    </div>
    <!-- <div
      v-if="showPauseTurnTask"
      class="context-menu-item"
      @click="handlePauseTurnTask(contextMenuRow)"
    >
      暂停班组任务
    </div>
    <div
      v-if="showRevokeTurnTask"
      class="context-menu-item"
      @click="handleRevokeTurnTask(contextMenuRow)"
    >
      撤销暂停班组任务
    </div> -->
    <div
      v-if="showCloseTurnTask"
      class="context-menu-item"
      @click="handleCloseTurnTask(contextMenuRow)"
    >
      强制关闭班组任务
    </div>
  </div>
</template>

<script setup>
import GridLayout from "@/components/GridLayout/index.vue";
import { ref, onMounted } from "vue";
import ProgressBar from "@/components/ProgressBar/index.vue";
//import CustomTable from "/src/views/productionplan/teamhomeworkplan/CustomTableN.vue";
import CustomTable from "/src/views/taskExecution/reportingWorkInspection/CustomTable.vue";
import CustomTableNew from "/src/views/taskExecution/reportingWorkInspection/CustomTable.vue";
import { MoreFilled } from "@element-plus/icons-vue";
import { computed, watch } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import {
  getTaskList,
  getProductionList,
  getTurnList,
  getPartList,
  getShiftList,
  getTeamInfo,
  exportTask,
  mergeTaskList,
  createNewTask,
  updateTaskList,
  closeTurnTask,
  deleteTasks,
  getPlannerList,
  getTaskById,
  editTurnTask,
  deleteTurnTask,
  addScheduleAdd,
  getTurnTaskByIid,
  getWeldSeamList,
  getWeldingSewingListQC,
} from "@/api/productionplan/teamhomeworkplan.js";
import {
  getTaskDetailById,
  getTaskExecuteRecordAndFeedback,
} from "/src/api/taskExecution/reportingWorkInspection.js";
import {
  getWeldingList,
  getWeldingSewingDetail,
} from "@/api/productionplan/taskGeneration";
import { getInfo } from "../../../api/login";
import dayjs from "dayjs";
// 初始化组件
const gridLayoutRef = ref(null);
const pageHeaderRef = ref(null);
const tableContainerRef = ref(null);
const customTableRef = ref(null);
const turnTableRef = ref(null);
const partListTableRef = ref(null);
const waitMergeTaskRef = ref(null);
const checkMergeTaskRef = ref(null);
const mergeResultTaskRef = ref(null);
const progressBar = ref(null);
const toolbarRef = ref(null);
const fromRef = ref(null);
const hfListTableRef = ref(null);
// 数据状态
const showRightPanel = ref(false);
const showGridIcon = ref(true);
const activeTab = ref("B001");
const isBottomPanelOpen = ref(true); // 是否展开下方轮班作业计划面板
const shiftOne = ref(""); //班制按钮1文字
const shiftTwo = ref(""); //班制按钮2文字
const addTaskDialog = ref(false); // 新增任务池任务是否弹出
const mergeTaskDialog = ref(false); // 合并任务池任务界面是否弹出
const isFirstShift = ref(false); // 用于判断是否为第一班，向前按钮是否可用
const isLastShift = ref(false); // 用于判断是否是最后一班，向后按钮是否可用
const currentShiftIndex = ref(-1); // 当前班次索引
const focusShiftIndex = ref(-1); // 焦点班次索引
const showDeleteTask = ref(true); // 默认显示删除任务池任务
const showMergeTask = ref(true); // 默认显示合并任务池任务
const showSplitMergeTask = ref(true); // 默认显示撤销合并任务池任务
const showCloseTask = ref(true); // 默认显示关闭任务池任务
const showDeleteTurnTask = ref(true); //默认显示删除班组任务
const showPauseTurnTask = ref(true); // 默认显示暂停班组任务
const showRevokeTurnTask = ref(true); // 默认显示撤销暂停班组任务
const showCloseTurnTask = ref(true); // 默认显示强制关闭班组任务
const isDownloadClicked = ref(false);
const selectRow = ref(null); //选中的行数数据
const selectedHfRows = ref([]);
const allTeamList = ref([]); //所有班组的数据
// 新增：右键菜单状态
const showTaskMenu = ref(false); // 默认不显示任务池任务右键菜单
const showTurnTaskMenu = ref(false); // 默认不显示轮班作业计划右键菜单
const contextMenuPosition = ref({ x: 0, y: 0 });
const contextMenuRow = ref(null);
const contextMenuRowIndex = ref(null);
// 全局变量，Last选行所在区
const lastSelectArea = ref("B");
// 选项卡是否显示变量
const showB001 = ref(true);
const showC002 = ref(true);
const showC003 = ref(true);
// 任务池表格选中行
const currentTaskRowIndex = ref(-1);
// 轮班作业计划表格选中行
const currentTurnRowIndex = ref(-1);
// 用于储存任务详情B001的数据
const B001Data = ref(null);
// 用于储存任务详情C002的数据
const C002Data = ref(null);
// 用于判断计划员说明弹窗是否弹出
const showEditJhysmDialog = ref(false);
// 用于存储编辑的计划员说明
const currentJhysm = ref(false);
// 用于存储当前修改的行
const currentRowEdit = ref(null);
// 默认选中第一个显示的班次
const selectedShift = ref("shiftOne");
// 选中的班次的名称
const selectedShiftName = ref(null);
// 双击显示接头界面
const bindHfbh = ref(false);
// 当前任务别名
const currentRwbm = ref(null);
// 编辑任务别名弹窗
const showEditRwbmDialog = ref(false);
// C区内容是否可编辑
const areaCEdit = ref(false);
// 新增任务界面检索文本框
const searchQdhLh = ref("");
// 用于储存选中清单的零件列表
const partDataList = ref([]);
// 任务合并界面检索框文字
const mergeSearchValue = ref(null);
// 任务合并界面选择了的合并任务
const mergeSelectedTask = ref([]);
// 用户名
const userName = ref(null);
// 更新数据状态
const operationStatus = ref(false);
// 任务类型列表
const taskTypeList = ref([
  { id: "0", value: "普通" },
  { id: "1", value: "焊接" },
  { id: "2", value: "无损" },
  { id: "3", value: "焊临" },
]);
//班组列表
const teamList = ref([]);

const executeRecordTableRef = ref(null);
const inspectProgressRef = ref(null);
const ndtResultRef = ref(null);
const tabContentRef = ref(null);
// 执行记录列表
const executeRecordTable = ref([]);

// 执行记录列
const executeRecordColumns = ref([
  { label: "记录时间", prop: "recordTime", width: 150 },
  { label: "操作人", prop: "recordBy", width: 120 },
  { label: "记录类型", prop: "recordType", width: 120 },
  { label: "记录数量", prop: "recordQuantity", width: 120 },
  { label: "接头备注", prop: "weldNumber", width: 150 },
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
  { label: "检验员", prop: "inspectionWorker", width: 100 },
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
const dispathRecordRef = ref(null);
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

// 相关接头列表
const relatedHfTableRef = ref(null);
// 相关接头
const relatedHfTableColumns = ref([
  { label: "接头号", prop: "weldSeamNum" },
  { label: "WPS号", prop: "wpsnumber" },
]);

//合并任务列表
const combinedPartTableRef = ref(null);
//合并任务列
const combinedPartTableColumns = ref([
  {
    label: "合并件",
    prop: "partName",
  },
  {
    label: "任务名称",
    prop: "taskName",
  },
]);

// 工序上下文列表
const processContextTableRef = ref(null);
// 工序上下文列
const processContextTableColumns = ref([
  { label: "节点", prop: "node", width: 120 },
  { label: "工序编号", prop: "procNum", width: 105 },
  { label: "工序简称", prop: "procAbbrev", width: 120 },
  { label: "工序内容", prop: "procName" },
]);

// 相关物料列表
const relatedMaterialTableRef = ref(null);
// 相关物料列
const relatedMaterialTableColumns = ref([
  { label: "件号", prop: "partNum", width: 120 },
  { label: "件名", prop: "partName", width: 220 },
  { label: "物料号", prop: "schedulingNum", width: 200 },
  { label: "物料类型", prop: "schedulingType", width: 120 },
  { label: "物料状态", prop: "schedulingStatus", width: 120 },
]);

// 新增任务界面el-form绑定值
const formData = ref({
  billNum: "",
  orderNum: "",
  projectName: "",
  taskCompName: "", //部件名称
  partNum: "", // 件号
  partIid: "",
  partDesc: "", // 零件名称
  partDrawNum: "", // 图号
  taskName: "", // 任务名称
  taskCategory: "", // 任务类型
  taskTeam: "", // 默认班组
  taskQuantity: "", // 计划数量
  taskShiftType: "", // 轮班制度
  taskPredictCycle: "", // 预测班数
  taskWeldSysDesc: "", // 接头描述
  procRepair: false, // 返修任务
  procRepairFlag: 0, // 返修任务标志
  relatedDefectTaskNum: "", // 关联不良任务编号
  taskPlannerExp: "", // 计划员备注
  partIid: "",
});

// 新增任务界面el-form的校验
const formRules = {
  partNum: [{ required: true, message: "件号不能为空", trigger: "change" }],
  taskName: [{ required: true, message: "任务名称不能为空", trigger: "blur" }],
  taskCategory: [
    { required: true, message: "请选择任务类型", trigger: "change" },
  ],
  taskTeam: [{ required: true, message: "请选择默认班组", trigger: "change" }],
  taskQuantity: [
    { required: true, message: "计划数量不能为空", trigger: "blur" },
    { pattern: /^[0-9]+$/, message: "只能输入数字", trigger: "blur" },
  ],
  taskPredictCycle: [
    { required: true, message: "预测班数不能为空", trigger: "blur" },
  ],
};

const plannerList = ref([]);
// 默认E区班组选中第一个班组
const selectedWorkTeam = ref(teamList.value[0]?.value);
// 选中的班组数据
const selectedWorkTeamData = ref({});
watch(selectedWorkTeam, (newVal, oldVal) => {
  if (newVal) {
    console.log("newVal", newVal);
    selectedWorkTeamData.value = allTeamList.value.find(
      (item) => item.teamName === newVal
    );
  }
});

// 班次列表
const shiftList = ref([]);
// 接头列表
const hfListTable = ref([]);
// 无损列表
const wsListTable = ref([]);
// 接头列表列
const hfListColumns = ref([
  { prop: "weldMethod", label: "焊接方法", width: 120 },
  { prop: "weldNumList", label: "接头编号", slot: "WPS", width: 150 },
  { prop: "weldMaterialList", label: "焊材", slot: "weldMaterialList" },
]);
// 无损列表列
const wsListColumns = ref([
  { prop: "checkMethod", label: "无损检测项" },
  { prop: "weldNumList", label: "接头编号", slot: "WPS" },
]);
// 任务派工列表
const dispatchTaskTableRef = ref(null);
// 任务派工列
const dispatchTaskTableColumns = ref([
  {
    label: "班组任务编号",
    prop: "taskNumber",
  },
  {
    label: "任务池派至班制",
    prop: "taskPoolShift",
  },
  {
    label: "任务池派至班组",
    prop: "taskPoolTeam",
  },
  {
    label: "创建人",
    prop: "createBy",
  },
  {
    label: "记录时间",
    prop: "createTime",
  },
  {
    label: "撤销标记",
    prop: "cancelFlag",
  },
  {
    label: "撤销人",
    prop: "cancelBy",
  },
  {
    label: "撤销时间",
    prop: "cancelTime",
  },
  {
    label: "撤销备注",
    prop: "cancelRemark",
  },
]);

// 添加接头列
const hfColumns = ref([
  { prop: "id", label: "行号", width: 100, hidden: false },
  { prop: "weldSeamNum", label: "接头编号", width: 120, hidden: false },
  { prop: "quantity", label: "数量", width: 100, hidden: false },
  { prop: "weldMethod", label: "焊接方法", width: 120, hidden: false },
  { prop: "weldWPSNum", label: "焊接工艺卡编号", hidden: false },
  { prop: "relationNum", label: "焊接关系号", hidden: true } /**此列隐藏 */,
]);

// 在 setup 中
const visibleColumns = computed(() =>
  hfColumns.value.filter((col) => col && !col.hidden)
);

const addHfDialogVisible = ref(false); //是否弹出接头描述界面

// 接头列表
const hfList = ref([]);

// 已选接头列表
const selectHfList = ref([]);
const hfSelectRow = ref([]);
// 选择的接头id
const hfListId = ref([]);
const tableContainerHeightPx = ref(null);

// 然后在 onMounted 中使用它
onMounted(async () => {
  // document.addEventListener('mousemove', handleMouseMove);
  // document.addEventListener('mouseup', handleMouseUp);
  await getUserName();
  // 获取当前班制和下一班班制
  await getAssignedShift();
  // 获取班组
  await getBzList();
  // 获取计划员
  await getPlannerExp();
  // 载入任务池任务
  await getTaskListDetail();
  // 载入轮班作业计划列表
  await getTurnListDetail();

  //tableContainerHeight();
});

watch(
  // 检测last选中的区域的全局变量是否改变
  () => lastSelectArea.value,
  (newVal) => {
    if (newVal === "B") {
      activeTab.value = "B001";
      showB001.value = true;
      showC002.value = false;
      showC003.value = false;
    } else if (newVal === "C") {
      activeTab.value = "C002";
      showB001.value = false;
      showC002.value = true;
      showC003.value = true;
    }
  },
  { immediate: true } // 初始化时立即执行一次
);

// 监控选择的计划员改变
watch(userName, (newVal, oldVal) => {
  if (newVal) {
    if (newVal.length === 6) {
      queryTaskParams.value.createBy = newVal;
      handleSearch();
    }
  } else {
    queryTaskParams.value.createBy = "";
  }
});

// 点击接头描述的+按钮
const handleAddHf = async () => {
  try {
    // 首先获取已选接头列表
    if (hfSelectRow.value.length == 0) {
      return ElMessage.error("请选择列表");
    }
    if (formData.value.taskCategory == "") {
      return ElMessage.error("请选择任务类型");
    }

    console.log(hfSelectRow.value, "hfSelectRow.value");
    await getHfList(formData.value.taskWeldSysNum);
    selectHfList.value = hfListId.value;
    const params = {
      billNumber: hfSelectRow.value.billNumber,
      orderNumber: hfSelectRow.value.orderNumber,
      procType: formData.value.taskCategory,
    };
    const res = await getWeldingList(params);
    if (res.code === 200) {
      hfList.value = res.rows.map((item, index) => ({
        ...item,
        id: index + 1, // 添加自增ID列，从1开始
      }));
    }

    if (selectHfList.value && selectHfList.value.length > 0) {
      const selectedIds = new Set(
        selectHfList.value.map((item) => item.weldSeamNum)
      );
      const filteredArray = hfList.value.filter(
        (item) => !selectedIds.has(item.weldSeamNum)
      );
      hfList.value = filteredArray;
      // 列表排序，已经选中的放在前面
      // hfList.value = [...hfList.value].sort((a, b) => {
      //   return (b.isCheck ? 1 : 0) - (a.isCheck ? 1 : 0);
      // });
    }
  } catch (error) {
    console.log(error);
  }
  addHfDialogVisible.value = true;
};

// 取消接头弹框
const closeHf = () => {
  hfList.value = [];
  selectHfList.value = [];
  // hfSelectRow.value = [];
  addHfDialogVisible.value = false;
};

// 保存接头信息
const handleConfirmHf = async () => {
  if (!hfSelectRow.value) {
    ElMessage.error("未获取到工序ID，无法绑定！");
    return;
  }
  if (!selectHfList.value || selectHfList.value.length === 0) {
    ElMessage.error("已选接头别表为空！");
    return;
  }
  let flag = false;
  let List = [];
  let listId = [];
  selectHfList.value.forEach((ele) => {
    if (ele.weldWPSNumCheck == "" || ele.weldWPSNumCheck == null) {
      flag = true;
    }
    if (ele.weldWPSNumCheck) {
      List.push(ele.weldSeamNum);
      listId.push(ele.weldWPSNumCheck);
    }
  });
  if (flag) {
    ElMessage.error("工艺卡编号为空！");
    return;
  }
  formData.value.taskWeldSysNum = List.join(",");
  hfListId.value = selectHfList.value;
  closeHf();

  // try {
  //   // 提取 weldSeamNum 字段到 weldDetailList
  //   // const weldDetailList = selectHfList.value.map((item) => item.weldSeamNum);

  //   const params = {
  //     procType: hfSelectRow.value.procType,
  //     procIid: hfSelectRow.value.procIid,
  //     procAbbrev: hfSelectRow.value.procAbbrev,
  //     billNumber: hfSelectRow.value.billNumber,
  //     orderNumber: hfSelectRow.value.orderNumber,
  //     selectedWeldList: selectHfList.value,
  //   };

  //   const res = await addWeldingSewing(params);
  //   console.log(res);
  //   if (res.code === 200) {
  //     // 根据procIid更新工序内容
  //     await updateByProcIid(hfSelectRow.value.procIid);
  //     // selectHfList.value = [];
  //     // addHfDialogVisible.value = false;

  //   } else {
  //     const errorMsg = res.code + "保存接头信息失败！错误原因：" + res.code;
  //     ElMessage.error(errorMsg);
  //   }
  // } catch (error) {
  //   console.error(error);
  // }
};

// 根据taskWeldSysDes查询已有接头列表
const getHfList = async (value) => {
  if (!value) {
    return;
  }

  try {
    const params = { weldSysNum: value };
    const res = await getWeldingSewingDetail(params);
    if (res.code === 200) {
      selectHfList.value = res.data.map((item, index) => ({
        ...item,
        id: index + 1,
        isCheck: true,
      }));
    }
  } catch (error) {
    console.log(error);
  }
};

// 接头描述点击选择或者取消选择
const handleSelectHf = async (row, index) => {
  row.isCheck = true;
  // 将数据填充到下方已选接头列表中 并在列表中删除当前条
  if (row.weldWPSNums && row.weldWPSNums.length == 1) {
    row.weldWPSNumCheck = row.weldWPSNums[0];
  }
  selectHfList.value.push(row);
  hfList.value.splice(index, 1);

  // 列表排序，已经选中的放在前面
  // hfList.value = [...hfList.value].sort((a, b) => {
  //   return (b.isCheck ? 1 : 0) - (a.isCheck ? 1 : 0);
  // });
};

const handleCancelHf = async (row, index) => {
  // 点击取消选择，首先查询数据库，是否可以取消
  // 点击取消选择，从选择的数组中取消这个id的接头
  row.isCheck = false;
  selectHfList.value = selectHfList.value.filter(
    (item) => item.weldSeamNum !== row.weldSeamNum
  );
  row.weldWPSNumCheck = "";
  hfList.value.push(row);
  // let hfArray = [];
  // hfArray.push(row.weldSeamNum);
  // const params = {
  //   procType: hfSelectRow.value.procType,
  //   procIid: hfSelectRow.value.procIid,
  //   procAbbrev: hfSelectRow.value.procAbbrev,
  //   billNumber: hfSelectRow.value.billNumber,
  //   orderNumber: hfSelectRow.value.orderNumber,
  //   weldDetailList: hfArray,
  // };

  // const res = await checkWeldingSewing(params);
  // if (res.code === 200) {
  //   // 点击取消选择，从选择的数组中取消这个id的接头
  //   row.isCheck = false;
  //   selectHfList.value = selectHfList.value.filter(
  //     (item) => item.weldSeamNum !== row.weldSeamNum
  //   );
  //   row.weldWPSNumCheck = "";
  //   hfList.value.push(row);
  // } else if (res.code === 500) {
  //   const errorMsg = "接头" + row.weldSeamNum + "不允许取消！原因：" + res.msg;
  //   ElMessage.error(errorMsg);
  // }
};

// 进度条完成回调
const onProgressComplete = () => {
  console.log("进度条加载完成");
};

// 获取计划员列表
const getPlannerExp = async () => {
  try {
    const res = await getPlannerList();
    if (res.code === 200) {
      plannerList.value = res.data;
    }
  } catch (error) {
    console.error(error);
  }
};

const tableColumns = ref([
  {
    prop: "id",
    label: "序",
    width: 60,
    visible: true,
    fixed: "left",
  },
  {
    label: "令号/清单号",
    prop: "billNumber",
    slot: "lhqdh",
    width: 180,
    sortable: true,
    filterable: true,
    visible: true,
    fixed: "left",
  },
  {
    label: "项目/部件",
    width: 180,
    prop: "partName",
    slot: "xmbj",
    sortable: true,
    filterable: true,
    visible: true,
    fixed: "left",
  },
  {
    label: "件号/名称",
    prop: "partDesc",
    slot: "jhmc",
    width: 170,
    sortable: true,
    filterable: true,
    visible: true,
    fixed: "left",
  },
  {
    label: "任务名称",
    prop: "taskName",
    slot: "rwmc",
    width: 220,
    filterable: true,
    visible: true,
    fixed: "left",
  },
  {
    label: "接头描述",
    prop: "taskWeldSysDesc",
    minWidth: 170,
    filterable: true,
    visible: true,
  },
  {
    label: "数量",
    prop: "partQuantity",
    slot: "quant",
    width: 130,
    visible: true,
  },
  {
    label: "类型",
    prop: "procType",
    slot: "quanty",
    width: 95,
    sortable: true,
    visible: true,
  },
  {
    label: "状态",
    prop: "taskStatus",
    slot: "state",
    width: 95,
    sortable: true,
    visible: true,
  },
  {
    label: "班组",
    prop: "taskTeam",
    slot: "teamSelect",
    width: 150,
    sortable: true,
    visible: true,
  },
  {
    label: "工种",
    prop: "procTrade",
    visible: true,
  },
  {
    label: "轮制",
    prop: "taskShiftType",
    slot: "roundSelect",
    sortable: true,
    visible: true,
  },
  {
    label: "预测",
    prop: "taskPredictCycle",
    slot: "yuce",
    width: 130,
    visible: true,
  },
  {
    label: "优先级",
    prop: "taskPriority",
    slot: "prioritySelect",
    visible: true,
  },
  {
    label: "返修",
    prop: "procRepairFlag",
    width: 130,
    slot: "fanxiu",
    sortable: true,
    visible: true,
  },
  {
    label: "临时序",
    prop: "procCustomFlag",
    width: 140,
    slot: "lsx",
    sortable: true,
    visible: true,
  },
  {
    label: "任务创建人",
    prop: "createName",
    width: 160,
  },
  {
    label: "任务创建时间",
    prop: "createTime",
    width: 160,
  },
  {
    label: "来源",
    prop: "taskSourcelessFlag",
    slot: "laiyuan",
    sortable: true,
    filterable: true,
    visible: true,
  },
  {
    label: "指定设备",
    prop: "taskEquip",
    sortable: true,
    filterable: true,
    visible: true,
  },
  {
    label: "计划员说明",
    slot: "jhysm",
    prop: "taskPlannerExp",
    filterable: true,
    visible: true,
  },
  {
    label: "任务创建人",
    prop: "createBy",
    sortable: true,
    filterable: true,
    visible: false,
  },
  {
    label: "任务创建时间",
    prop: "createTime",
    sortable: true,
    filterable: true,
    visible: false,
  },
  {
    label: "任务池任务IID",
    prop: "taskIid",
    sortable: true,
    filterable: true,
    visible: false,
  },
  {
    label: "任务池任务编号",
    prop: "taskNumber",
    sortable: true,
    filterable: true,
    visible: false,
  },
  {
    label: "焊接接头关系统筹号",
    prop: "taskWeldSysNum",
    sortable: true,
    filterable: true,
    visible: false,
  },
  {
    label: "未派数量",
    prop: "taskUndispatchedQty",
    sortable: true,
    filterable: true,
    visible: false,
  },
  {
    label: "状态",
    prop: "taskStatus",
    sortable: true,
    filterable: true,
    visible: false,
  },
  {
    label: "主席IID",
    prop: "chairmanTaskIid",
    sortable: true,
    filterable: true,
    visible: false,
  },
]);

// 计算任务详情B001的任务内容
const displayedTaskName = computed({
  get() {
    return B001Data.value?.taskAlias || B001Data.value?.taskName || "";
  },
  set(value) {
    if (!B001Data.value) {
      B001Data.value = { taskAlias: "", taskName: "" };
    }
    B001Data.value.taskAlias = value;
  },
});

// 任务池任务列表
const taskList = ref([]);
const taskListOld = ref([]);
// 任务池任务
// 查询参数
const queryTaskParams = ref({
  searchValue: "" /**模糊搜索 */,
  taskTeam: "" /**班组筛选 */,
  createBy: "" /**计划员筛选 */,
  orderNum: "" /**令号查询 */,
  billNum: "" /**清单号查询 */,
  showDispatched: false /**默认派完不可见 */,
});

const turnTableData = ref([]);

const turnTableColumns = ref([
  {
    label: "序",
    prop: "id",
    width: 60,
    visible: true,
    fixed: "left",
  },
  {
    prop: "billNumber",
    label: "令号/清单号",
    slot: "lhqdh",
    width: 180,
    sortable: true,
    filterable: true,
    visible: true,
    fixed: "left",
  },
  {
    prop: "partName",
    label: "项目/部件",
    slot: "xmbj",
    width: 180,
    sortable: true,
    filterable: true,
    visible: true,
    fixed: "left",
  },
  {
    prop: "partDesc",
    label: "件号/名称",
    slot: "jhmc",
    width: 170,
    sortable: true,
    filterable: true,
    visible: true,
    fixed: "left",
  },
  {
    prop: "taskAlias",
    label: "任务名称",
    slot: "rwmc",
    width: 220,
    filterable: true,
    visible: true,
    fixed: "left",
  },
  {
    label: "接头描述",
    prop: "teamWeldDescription",
    minWidth: 170,
    sortable: true,
    filterable: true,
    visible: true,
  },
  {
    label: "数量",
    prop: "taskQuantity",
    slot: "quant",
    width: 130,
    visible: true,
  },
  {
    label: "类型",
    prop: "procType",
    slot: "quanty",
    sortable: true,
    visible: true,
  },
  {
    label: "工时",
    prop: "preAllocatedHours",
    width: "120",
    slot: "gs",
    sortable: true,
    visible: true,
  },
  {
    label: "状态",
    prop: "taskStatus",
    slot: "state",
    sortable: true,
    visible: true,
  },
  {
    label: "当班状态",
    prop: "teamStatus",
    slot: "dbzt",
    sortable: true,
    visible: true,
  },
  {
    prop: "wgjd",
    label: "进度",
    width: 130,
    slot: "taskProgress",
    visible: true,
  },
  {
    label: "轮制",
    prop: "shiftType",
    slot: "roundSelect",
    sortable: true,
    filterable: true,
    visible: true,
  },
  {
    label: "预测班数",
    prop: "predictedCycles",
    slot: "ycbs",
    visible: true,
  },
  {
    label: "优先级",
    prop: "taskPriority",
    slot: "prioritySelect",
    visible: true,
  },
  {
    label: "班组任务编号",
    prop: "teamTaskNumber",
    sortable: true,
    filterable: true,
    visible: true,
  },
  {
    label: "操作",
    prop: "action",
    slot: "edit",
    visible: true,
  },
  {
    label: "计划员说明",
    prop: "taskPlannerExp",
    slot: "taskPlannerExp",
    filterable: true,
    visible: true,
  },
  {
    label: "强制暂停标记",
    prop: "forcePauseFlag",
    slot: "forcePause",
    sortable: true,
    visible: true,
  },
  {
    label: "强制关闭人",
    prop: "forceClosedBy",
    sortable: true,
    filterable: true,
    visible: true,
  },
  {
    label: "强制关闭原因",
    prop: "forceCloseReason",
    sortable: true,
    filterable: true,
    visible: true,
  },
  {
    label: "强制关闭时间",
    prop: "forceCloseTime",
    sortable: true,
    filterable: true,
    visible: true,
  },
  {
    label: "班组任务IID",
    prop: "teamTaskIid",
    sortable: true,
    filterable: true,
    visible: false,
  },
  {
    label: "所属任务池任务IID",
    prop: "taskIid",
    sortable: true,
    filterable: true,
    visible: false,
  },
  {
    label: "焊接接头关系统筹号",
    prop: "taskWeldSysNum",
    sortable: true,
    filterable: true,
    visible: false,
  },
]);

// 执行记录列表
const workRecordList = ref([]);
// 执行记录列
const workRecordColumns = [
  { label: "执行时间", prop: "recordTime" },
  { label: "操作人", prop: " inspectionAssignee" },
  { label: "操作内容", prop: "executionDesc" },
];

// 派工记录列表
const dispatchRecordList = ref([]);

// 派工记录列
const dispatchRecordColumns = [
  { label: "班制", prop: "dispatchToShift" },
  { label: "班组", prop: "dispatchToMembers" },
  { label: "班组长", prop: "dispatchBy" },
  { label: "操作工", prop: "dispatchToMembers" },
  { label: "派工时间", prop: "dispatchTime" },
];

// 任务池任务新增令号清单号表格
const partListList = ref([]);

// 任务池任务令号清单号表格列
const partListColumns = [
  { label: "令号", prop: "orderNumber" },
  { label: "清单号", prop: "billNumber" },
  { label: "生产订单", prop: "sapOrderNum" },
  { label: "项目名称", prop: "projectName" },
  { label: "部件名称", prop: "partName" },
];

// 任务合并界面，任务池中选中的操作目标行表格
const waitMergeTask = ref([]);

// 任务合并界面，任务池中选中的操作目标行表格列
const waitMergeTaskColumn = [
  { label: "令号/清单号", slot: "lhqdh" },
  { label: "项目/部件", slot: "xmbj" },
  { label: "件号/名称", slot: "jhmc" },
  { label: "任务名称", slot: "rwmc" },
];

// 任务池合并界面，选择待合并任务
const checkMergeTask = ref([]);

// 任务池合并界面，选择待合并任务表格列
const checkMergeTaskColumn = [
  { label: "令号/清单号", slot: "lhqdh" },
  { label: "项目/部件", slot: "xmbj" },
  { label: "件号/名称", slot: "jhmc" },
  { label: "任务名称", slot: "rwmc" },
  { label: "操作", slot: "action", align: "center" },
];

// 任务池合并界面，合并结果
const mergeResultTask = ref([]);

// 任务池合并界面，合并结果表格列
const mergeResultTaskColumn = [
  { label: "合并令号/清单号", prop: "qdhlh", contentMode: "wrap", width: 260 },
  { label: "合并项目/部件", prop: "xmbj", contentMode: "wrap", width: 260 },
  { label: "合并件号/名称", prop: "bjmc", contentMode: "wrap", width: 260 },
  { label: "合并任务名称", prop: "taskAlias", slot: "mergeTask" },
];

// 点击搜索按钮
// 点击搜索按钮
const handleSearch = () => {
  getTaskListDetail();
};

// 点击刷新按钮
const handleRefresh = () => {
  // 刷新B区
  getTaskListDetail();
};

// 点击添加按钮
const handleTaskAdd = async () => {
  addTaskDialog.value = true; //弹出任务新增界面
};

const checkWeld = (item) => {
  console.log(item, "222222222");
  if (item.checked == 0) {
    item.checked = 1;
  } else if (item.checked == 1) {
    item.checked = 0;
  }
};

// B区点击合并按钮响应的事件
const handleMergeTask = (row) => {
  // 首先记录当先行的序号
  const rowIndex = row.rowIndex;
  waitMergeTask.value = [];
  waitMergeTask.value.push(row);
  mergeSelectedTask.value.push(row);
  console.log(waitMergeTask.value);

  mergeTaskDialog.value = true; //弹出合并界面
};

// 获取E区班制列表
const getAssignedShift = async () => {
  try {
    const res = await getShiftList();
    if (res.code === 200) {
      let shiftData = res.data.teamShiftTypeList;
      console.log(shiftData);
      for (const item of shiftData) {
        const date = item.shiftMonth + "-" + item.shiftDay;
        const shift = item.shiftTypeName;
        const isCurrent = item.shiftStatus;
        const shiftNumber = item.shiftNumber;
        const value = date + " " + shift;
        shiftList.value.push({
          date: date,
          shift: shift,
          isCurrent: isCurrent,
          shiftNumber: shiftNumber,
          value: value,
        });
      }
      allTeamList.value = res.data.vdTeamInfo;
      console.log(res.data.vdTeamInfo);
    }
  } catch (error) {
    console.error("获取班制列表失败:", error);
  }

  // 首先获取到当前班制
  currentShiftIndex.value = shiftList.value.findIndex(
    (item) => item.isCurrent === "1"
  );
  focusShiftIndex.value = currentShiftIndex.value;
  if (currentShiftIndex.value !== -1) {
    const currentRow = shiftList.value[currentShiftIndex.value];
    const nextRow = shiftList.value[currentShiftIndex.value + 1];
    shiftOne.value = currentRow.date + " " + currentRow.shift;
    shiftTwo.value = nextRow.date + " " + nextRow.shift;
    selectedShiftName.value = shiftOne.value;
  } else {
    const mid = Math.floor((shiftList.value.length - 1) / 2);
    const middleItems = [shiftList.value[mid], shiftList.value[mid + 1]];
    shiftOne.value = `${middleItems[0].date} ${middleItems[0].shift}`;
    shiftTwo.value = `${middleItems[1].date} ${middleItems[1].shift}`;
    selectedShiftName.value = shiftOne.value;
  }
};

// 点击E区"<"按钮，班制左移
const handlePrevShift = () => {
  // 首先解锁">"按钮
  isLastShift.value = false;
  // 判断当前第一个按钮的值在数组中的顺序是否大于1
  const parts = shiftOne.value.split(" ");
  const datePart = parts[0];
  const shiftPart = parts[1];
  const localValue = shiftList.value.findIndex(
    (item) => item.date == datePart && item.shift == shiftPart
  );
  if (localValue > 0) {
    // 若大于1的话可以前移
    const currentRow = shiftList.value[localValue - 1];
    const nextRow = shiftList.value[localValue];
    shiftOne.value = currentRow.date + " " + currentRow.shift;
    shiftTwo.value = nextRow.date + " " + nextRow.shift;
    // 若前移后，是第0项了，按钮锁定
    if (localValue - 1 === 0) {
      isFirstShift.value = true;
    } else {
      isFirstShift.value = false;
    }
  }
};

// 点击E区">"按钮，班制右移
const handleNextShift = () => {
  // 首先解锁"<"按钮
  isFirstShift.value = false;
  // 判断当前第二个按钮的值在数组中的顺序是否小于班制列表的数量
  const parts = shiftTwo.value.split(" ");
  const datePart = parts[0];
  const shiftPart = parts[1];
  const localValue = shiftList.value.findIndex(
    (item) => item.date == datePart && item.shift == shiftPart
  );
  if (localValue < shiftList.value.length - 1) {
    // 若小于的话可以后移
    const currentRow = shiftList.value[localValue];
    const nextRow = shiftList.value[localValue + 1];
    shiftOne.value = currentRow.date + " " + currentRow.shift;
    shiftTwo.value = nextRow.date + " " + nextRow.shift;
    // 若前移后，是最后一项了，按钮锁定
    if (localValue + 1 === shiftList.value.length - 1) {
      isLastShift.value = true;
    } else {
      isLastShift.value = false;
    }
  }
};

// 查询任务池任务列表
const getTaskListDetail = async (value) => {
  try {
    // 开启进度条
    progressBar.value?.start();
    console.log("用户名：", queryTaskParams.value);
    // 调用接口获取数据
    const res = await getTaskList(queryTaskParams.value);
    let index = 1;
    if (res.code === 200) {
      taskList.value = res.rows.map((item) => ({
        ...item,
        id: index++,
        createTime: item.createTime
          ? dayjs(item.createTime).format("YYYY-MM-DD HH:mm")
          : "",
      }));
      taskListOld.value = JSON.parse(JSON.stringify(taskList.value));
    }
    // 首行选中
    if (taskList.value.length > 0) {
      if (value) {
        const focusRow = taskList.value[value];
        customTableRef.value.setCurrentRow(focusRow);
        getTaskDataDetail(focusRow.taskIid);
      } else {
        const firstRow = taskList.value[0];
        customTableRef.value.setCurrentRow(firstRow);
        getTaskDataDetail(firstRow.taskIid);
      }
    }
  } catch (error) {
    console.error("获取任务池列表:" + error);
  } finally {
    // 关闭进度条
    progressBar.value?.complete();
  }
};

// 查询轮班作业计划列表
const getTurnListDetail = async () => {
  try {
    // 开启进度条
    progressBar.value?.start();
    // 准备搜索数据
    const getShiftNum = shiftList.value.find(
      ({ value }) => value === selectedShiftName.value
    );
    const params = {
      shiftNumber: getShiftNum.shiftNumber,
      teamName: selectedWorkTeam.value,
    };
    // 调用接口获取数据
    const res = await getTurnList(params);
    if (res.code === 200) {
      let datatable = [];
      let idCounter = 1;
      datatable = res.rows.map((item) => ({
        ...item,
        id: idCounter++,
        forceCloseTime: item.forceCloseTime
          ? dayjs(item.forceCloseTime).format("YYYY-MM-DD HH:mm:ss")
          : "",
      }));
      turnTableData.value = datatable;
    }
    // 首行选中
    if (turnTableData.value.length > 0) {
      const firstRow = turnTableData.value[0];
      turnTableRef.value.setCurrentRow(firstRow);
      C002Data.value = JSON.parse(JSON.stringify(firstRow));
    }
  } catch (error) {
    console.error("获取轮班作业信息列表失败:" + error);
  } finally {
    // 关闭进度条
    progressBar.value?.complete();
  }
};

// 在任务池表格点击右键按钮
const handleRightClickOperation = (row, rowIndex, position, event) => {
  // 隐藏轮班作业计划的右键菜单
  showTurnTaskMenu.value = false;
  // 设置右键菜单位置
  contextMenuPosition.value = toRaw(position);
  // 记录当前右键点击的行
  contextMenuRow.value = toRaw(row);
  contextMenuRowIndex.value = rowIndex;
  console.log("右键点击操作111", contextMenuPosition.value.y);

  // 菜单项1：菜单名：“删除任务池任务”
  // 当鼠标右击对应打开选中的行 状态 字段值为“生成”时，菜单项显示并可操作
  if (row.taskStatus === 0) {
    showDeleteTask.value = true;
  } else {
    showDeleteTask.value = false;
  }
  // 菜单2项：菜单名：“合并任务池任务”
  // 当鼠标右击对应打开选中的行 状态 字段值为“生成” 且  行中 主席任务IID（隐）字段值为空时，此菜单项2显示并可操作
  if (row.taskStatus === 0 && !row.chairmanTaskIid) {
    showMergeTask.value = true;
  } else {
    showMergeTask.value = false;
  }
  // 菜单3项：菜单名：“撤销合并任务池任务”；
  //当鼠标右击对应打开选中的行 状态 字段值为“生成”且 行中 主席任务IID（隐）字段值不为空时，此菜单项3显示并可操作
  if (row.taskStatus === 0 && row.chairmanTaskIid) {
    showSplitMergeTask.value = true;
  } else {
    showSplitMergeTask.value = false;
  }
  // 菜单4项：菜单名“关闭任务池任务”
  // 当鼠标右击对应打开选中的行 状态 字段值不为“关闭”时，此菜单项3显示并可操作
  if (row.taskStatus === 0 || row.taskStatus === 1) {
    showCloseTask.value = true;
  } else {
    showCloseTask.value = false;
  }
  // 显示右键
  showTaskMenu.value = true;
  // 添加全局点击监听，用于关闭右键菜单
  nextTick(() => {
    document.addEventListener("click", handleclickoutsidecontextMenu1, true);
  });
};

// 点击外部区域关闭右键菜单
const handleclickoutsidecontextMenu1 = (event) => {
  showTaskMenu.value = false;
  showTurnTaskMenu.value = false;
  document.removeEventListener("click", handleclickoutsidecontextMenu1, true);
};

// 在轮班作业计划表格点击右键按钮
const handleRightClickTurnOperation = (row, rowIndex, position, event) => {
  // 隐藏任务池的右键菜单
  showTaskMenu.value = false;
  // 判断当前选中班制是否是历史班制
  const currentIndex = shiftList.value.find(
    (item) => item.value === selectedShiftName.value
  );
  console.log(selectedShift.value);
  // 如果是历史班次,不允许右键
  if (currentIndex.isCurrent === 0) {
    return;
  }
  // 如果当前班组不是计划员负责的班组，不允许右键
  if (selectedWorkTeamData.value.isLoginPlanner === "0") {
    if (userName.value) {
      if (userName.value.indexOf("管理") === -1) {
        return;
      }
    }
  }

  // 设置右键菜单位置，右键菜单y值向上提升60px，以确保菜单全部显示
  contextMenuPosition.value = {
    x: position.clientX,
    y: position.clientY - 60, // 在这里进行计算，而不是修改 event.y
  };

  // 记录当前右键点击的行
  contextMenuRow.value = toRaw(row);
  contextMenuRowIndex.value = rowIndex;

  // 菜单项1：菜单名“删除班组任务”；
  // 当鼠标右击对应打开选中的行 状态 字段值为“生成”时,此菜单项1显示
  if (row.taskStatus === "0") {
    showDeleteTurnTask.value = true;
  } else {
    showDeleteTurnTask.value = false;
  }
  // 菜单项2：菜单名 “暂停班组任务”；
  // 当鼠标右击对应打开选中的行 状态 字段值为“执行”，且 强制暂停标记 为“正常” 时,此菜单项2显示
  if (row.taskStatus === "1" && row.forcePauseFlag === 0) {
    showPauseTurnTask.value = true;
  } else {
    showPauseTurnTask.value = false;
  }
  // 菜单项3：菜单名 “撤销暂停班组任务
  // 当鼠标右击对应打开选中的行 状态 字段值不为“关闭”且 强制暂停标记 为“暂停”时,此菜单项3显示
  if (row.taskStatus !== "2" && row.forcePauseFlag === 1) {
    showRevokeTurnTask.value = true;
  } else {
    showRevokeTurnTask.value = false;
  }
  // 菜单项4：菜单名 “强制关闭班组任务”；
  // 当鼠标右击对应打开选中的行 状态 字段值不为“关闭”时,此菜单项4显示
  if (row.taskStatus !== "2") {
    showCloseTurnTask.value = true;
  } else {
    showCloseTurnTask.value = false;
  }

  showTurnTaskMenu.value = true;

  // 添加全局点击监听，用于关闭右键菜单
  nextTick(() => {
    document.addEventListener("click", handleclickoutsidecontextMenu1, true);
  });
};

// 解析 wgjd 字符串（例如 "4/10"）并返回百分比
const calculateProgress = (value) => {
  if (!value || !value.includes("/")) return 0;

  const [completed, total] = value.split("/").map(Number);

  if (isNaN(completed) || isNaN(total) || total <= 0) return 0;
  console.log("进度", Math.min(100, Math.max(0, (completed / total) * 100)));
  return Math.min(100, Math.max(0, (completed / total) * 100));
};

//计算任务内容
const B001DataTaskAlias = computed({
  get() {
    // 当 taskAlias 为空（null/undefined/空字符串）时返回 taskName
    return B001Data.value?.taskAlias ?? (B001Data.value?.taskName || "");
  },
  set(value) {
    if (B001Data.value) {
      // 总是设置到 taskAlias 属性
      B001Data.value.taskAlias = value;
    }
  },
});

// 计算C002的任务内容
const C002DataTaskAlias = computed({
  get() {
    // 当 taskAlias 为空（null/undefined/空字符串）时返回 taskName
    return C002Data.value?.taskAlias ?? (C002Data.value?.taskName || "");
  },
  set(value) {
    if (C002Data.value) {
      // 总是设置到 taskAlias 属性
      C002Data.value.taskAlias = value;
    }
  },
});

// 计算预测周期班数
const predictValue = computed({
  get() {
    return B001Data.value?.taskPredictCycle;
  },
  set(value) {
    if (B001Data.value) {
      B001Data.value.taskPredictCycle = value;
    }
  },
});

// 计算计划员说明
const taskJhysm = computed({
  get() {
    return B001Data.value?.taskPlannerExp;
  },
  set(value) {
    if (B001Data.value) {
      B001Data.value.taskPlannerExp = value;
    }
  },
});

// 计算C002计划员说明
const taskC002Jhysm = computed({
  get() {
    return C002Data.value?.taskPlannerExp;
  },
  set(value) {
    if (C002Data.value) {
      C002Data.value.taskPlannerExp = value;
    }
  },
});

// 点击任务池表格行
const handleTaskRowClick = (row, rowIndex) => {
  // 修改全局变量，选中行为B区
  lastSelectArea.value = "B";
  // 获取当前行的内容，传送给B001
  currentTaskRowIndex.value = rowIndex;
  // 根据taskIid获取任务详情
  getTaskDataDetail(row.taskIid);
};

// 根据taskIid获取B001和C002的任务详情
const getTaskDataDetail = async (taskIid) => {
  try {
    progressBar.value?.start();
    const res = await getTaskById(taskIid);
    if (res.code === 200 && res.data) {
      // 更新B001的数据
      if (lastSelectArea.value === "B") {
        B001Data.value = res.data;
      }
      // 更新C002的数据
      if (lastSelectArea.value === "C") {
        taskDetails.value = res.data;
      }
    }
  } catch (error) {
    ElMessage.error("获取任务详情失败！", error);
  } finally {
    // 关闭进度条
    progressBar.value?.complete();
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

// 点击轮班作业计划表格行
const handleTurnRowClick = async (row, rowIndex) => {
  // 修改全局变量，选中行为C区
  lastSelectArea.value = "C";
  // 获取当前行的内容，传送给C002
  currentTurnRowIndex.value = rowIndex;

  // 根据teamTaskIid获取执行记录，派工记录，无损检验结果
  try {
    // 开启进度条
    progressBar.value?.start();

    const params = {
      taskIid: row.taskIid,
      teamTaskNumber: row.teamTaskNumber,
    };

    const resD = await getTaskDetailById(params);

    if (resD.code === 200) {
      taskDetails.value = resD.data;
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

              if (tabContentRef.value) {
                tabContentRef.value.scrollTo({
                  top: 0,
                  behavior: "smooth",
                });
              }
            }
          }
        }
      }
    }
    await getTaskExecuteRecord(row.teamTaskNumber);
  } catch (error) {
    console.error(error);
  } finally {
    // 关闭进度条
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

const panelMode = ref("normal"); // 三种状态: 'normal', 'taskHidden', 'turnHidden'

// 计算属性简化
const uploadState = computed(() => {
  return panelMode.value === "taskHidden"; // 当轮班计划隐藏时，upload不可用
});

const downLoadState = computed(() => {
  return panelMode.value === "turnHidden"; // 当任务池隐藏时，download不可用
});

// 点击E区ToolBar向上按钮
const handleUpload = () => {
  if (panelMode.value === "normal") {
    // 正常 → 任务池隐藏，轮班作业计划最大化
    panelMode.value = "taskHidden";
    panelStates.value.isTaskAreaHidden = true;
    panelStates.value.isTaskAreaMaximized = false;
    panelStates.value.isBottomPanelOpen = true;
  } else if (panelMode.value === "taskHidden") {
    // 任务池隐藏 → 任务池最大化，轮班作业计划隐藏
    panelMode.value = "turnHidden";
    panelStates.value.isTaskAreaHidden = false;
    panelStates.value.isTaskAreaMaximized = true;
    panelStates.value.isBottomPanelOpen = false;
  } else if (panelMode.value === "turnHidden") {
    // 任务池最大化 → 恢复正常
    panelMode.value = "normal";
    panelStates.value.isTaskAreaMaximized = false;
    panelStates.value.isTaskAreaHidden = false;
    panelStates.value.isBottomPanelOpen = true;
  }
};

// 点击E区ToolBar向下按钮
const handleDownload = () => {
  if (panelMode.value === "normal") {
    // 正常 → 任务池最大化，轮班作业计划隐藏
    panelMode.value = "turnHidden";
    panelStates.value.isTaskAreaMaximized = true;
    panelStates.value.isTaskAreaHidden = false;
    panelStates.value.isBottomPanelOpen = false;
  } else if (panelMode.value === "turnHidden") {
    // 任务池最大化 → 恢复正常
    panelMode.value = "normal";
    panelStates.value.isTaskAreaMaximized = false;
    panelStates.value.isTaskAreaHidden = false;
    panelStates.value.isBottomPanelOpen = true;
  } else if (panelMode.value === "taskHidden") {
    // 任务池隐藏 → 恢复正常
    panelMode.value = "normal";
    panelStates.value.isTaskAreaHidden = false;
    panelStates.value.isTaskAreaMaximized = false;
    panelStates.value.isBottomPanelOpen = true;
  }
};

// 初始化计算
const tableContainerHeight = () => {
  const leftPanel = document.querySelector(".panel-wrapper");
  const taskTable = document.querySelector(".tablecontainer");
  const eArea = document.querySelector(".toolbar");
  if (!leftPanel || !taskTable || !eArea) {
    console.error("One or more elements are not found.");
    return;
  }

  const eAreaHeight = eArea.offsetHeight;
  const newLeftPanelHeight = leftPanel.offsetHeight - eAreaHeight * 0.4;
  const newTurnTableHeight = 0;
  const newTaskTableHeight = newLeftPanelHeight * 0.6;
  leftPanel.style.height = `${newLeftPanelHeight}px`;
  taskTable.style.height = `${newTaskTableHeight}px`;
};

// 点击优先级按钮响应的事件
const handlePriority = async (row, priority) => {
  let newPriorty = Number(priority);
  if (newPriorty == 1) {
    newPriorty = 3;
  } else if (newPriorty == 3 || newPriorty == 2) {
    newPriorty = newPriorty - 1;
  }
  // 在这里查询接口区后端数据库更新优先级
  const params = {
    taskIid: row.taskIid,
    taskPriority: newPriorty,
  };
  const result = await taskRowEdit(row, params);
  await getTaskByTaskIid(row.taskIid);
};

// 当任务名称/任务别名文本框失去焦点时响应的事件
const handleRwmcEdit = (row) => {
  currentRwbm.value = null;
  // 先设置计划员说明等于该行原本的任务别名
  if (row.taskAlias) currentRwbm.value = row.taskAlias;
  else {
    currentRwbm.value = row.taskName;
  }
  isTurnTask.value = false;
  // 存储当前选中的行
  currentRowEdit.value = row;
  // 弹窗
  showEditRwbmDialog.value = true;
};

// 用于判断是否编辑的是轮班作业计划的任务别名
const isTurnTask = ref(false);
// 当任务名称/任务别名文本框失去焦点时响应的事件
const handleTurnRwmcEdit = (row) => {
  currentRwbm.value = null;
  // 先设置弹窗的任务名称等于该行原本的任务别名
  if (row.taskAlias) currentRwbm.value = row.taskAlias;
  else {
    currentRwbm.value = row.taskName;
  }
  // 存储当前选中的行
  currentRowEdit.value = row;
  // 是修改轮班作业计划的
  isTurnTask.value = true;
  // 弹窗
  showEditRwbmDialog.value = true;
}

// 点击任务别名弹窗中的确认按钮
const handleSaveRwbm = async () => {
  if (currentRowEdit && currentRwbm) {
    // 如果是修改轮班作业计划
    if (isTurnTask.value) {
      // 调用接口保存任务别名的值
      // 准备数据
      const params = {
        teamTaskIid: currentRowEdit.value.teamTaskIid,
        taskAlias: currentRwbm.value,
      };
      // 调用方法
      const res = await editTurnTask(params);
      if (res) {
        // 调用方法根据teamTaskIid获取最新数据
        await getTurnByIid(currentRowEdit.value.teamTaskIid);
        showEditRwbmDialog.value = false;
        isTurnTask.value = false;
        return;
      }
    } else {
      // 调用接口保存任务别名的值
      const params = {
        taskIid: currentRowEdit.value.taskIid,
        taskAlias: currentRwbm.value,
      };
      //调用方法
      const result = await taskRowEdit(currentRowEdit, params);
      if (result) {
        // 调用方法根据taskIid获取最新数据
        await getTaskByTaskIid(currentRowEdit.value.taskIid);
        showEditRwbmDialog.value = false;
      }
    }
  }
};

// 当任务数量文本框失去焦点响应的事件
const handletaskQuantity = async (row) => {
  let rwsl = row.taskQuantity ?? "";
  const num = Number(rwsl);
  //进行数据校验
  if (!isNaN(num) && Number.isFinite(num) && num > 0 && Number.isInteger(num)) {
    // if (num > row.taskUndispatchedQty) {
    //     ElMessage.warning('任务数量需小于等于未派数量')
    // }
    // 如果是正整数，调用后端接口，写入数据
    const params = {
      taskIid: row.taskIid,
      taskQuantity: row.taskQuantity,
    };
    // 调用方法更新班组
    const result = await taskRowEdit(row, params);
    // 根据taskIid获取最新数据
    await getTaskByTaskIid(row.taskIid);
  } else {
    ElMessage.warning("任务数量需为正整数！");
  }
};

// 当任务池选择班组响应的事件
const handleChangeTeam = async (row) => {
  // 准备数据
  const params = {
    taskIid: row.taskIid,
    taskTeam: row.taskTeam,
  };
  //调用方法更新班组
  const result = await taskRowEdit(row, params);
  // 根据taskIid获取最新数据
  await getTaskByTaskIid(row.taskIid);
};

// 当任务池选择班制响应的事件
const handleTaskRound = async (row) => {
  console.log("轮制：", row);
  // 准备数据
  const params = {
    taskIid: row.taskIid,
    taskShiftType: row.taskShiftType,
  };
  //调用方法更新班组
  const result = await taskRowEdit(row, params);
  if (result.code === 200) {
    ElMessageBox.success("更新轮制成功！");
  }
  // 根据taskIid获取最新数据
  await getTaskByTaskIid(row.taskIid);
};

// 当任务池预测改变响应的事件
const handleChangeBlur = async (row) => {
  // 数据校验，是否是正整数
  // 内联判断是否是正整数
  const num = Number(row.taskPredictCycle);
  if (
    !row.taskPredictCycle ||
    isNaN(num) ||
    !Number.isFinite(num) ||
    num <= 0 ||
    !Number.isInteger(num)
  ) {
    ElMessage.warning("预测班数必须为正整数");
    // 恢复旧值
    const rowVA = taskListOld.value.find(
      (item) => item.taskIid === row.taskIid
    );
    row.taskPredictCycle = rowVA.taskPredictCycle;
  }
  // 准备数据
  const params = {
    taskIid: row.taskIid,
    taskPredictCycle: row.taskPredictCycle,
  };
  // 调用方法更新班组
  const result = await taskRowEdit(row, params);
  // 根据taskIid获取最新数据
  await getTaskByTaskIid(row.taskIid);
};

// 点击计划员说明右侧三个...
const handleTaskPlannerExp = (row) => {
  currentJhysm.value = null;
  // 先设置计划员说明等于该行原本的计划员说明
  currentJhysm.value = row.taskPlannerExp;
  // 存储当前选中的行
  currentRowEdit.value = row;
  // 弹出编辑计划员说明的界面
  showEditJhysmDialog.value = true;
};

// 点击计划员说明弹窗中的确认按钮
const handleSaveJhysm = async () => {
  if (currentRowEdit && currentJhysm) {
    // 调用接口保存计划员说明的值
    const params = {
      taskIid: currentRowEdit.value.taskIid,
      taskPlannerExp: currentJhysm.value,
    };
    const res = await taskRowEdit(currentRowEdit, params);
    if (res) {
      ElMessage.success("更新计划员说明成功！");
      // 根据taskIid获取最新数据
      await getTaskByTaskIid(currentRowEdit.value.taskIid);
      showEditJhysmDialog.value = false;
    }
  }
};

// 点击右键菜单中删除非合并任务池任务选项
const handleDeleteTask = (row) => {
  ElMessageBox.confirm("是否确定删除？", "提醒", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  }).then(async () => {
    // 记录被删除行的序号值
    const delIndex = row.id;
    // 准备数据
    const params = {
      taskIid: row.taskIid,
    };
    // 调用接口，删除数据库数据
    const res = await deleteTasks(params);
    if (res.code === 200) {
      console.log("row.chairmanTaskIid", row.chairmanTaskIid);
      // 如果主席id不为空的，删除与之合并的任务
      if (row.chairmanTaskIid) {
        // 这里还需要对整个表格刷新重新载入
        getTaskListDetail();
        ElMessage({
          type: "success",
          message: "删除多条任务成功！",
        });
        // 刷新界面
        await getTaskListDetail();
      } else {
        taskList.value = taskList.value.filter((item) => item.id !== delIndex);
        // 重新计算序号
        taskList.value = taskList.value.map((item, index) => {
          return {
            ...item,
            id: index + 1,
          };
        });

        // 相同序号行选中
        if (taskList.value.length > 0) {
          const focusRow = taskList.value[delIndex - 1];
          customTableRef.value.setCurrentRow(focusRow);
        }

        ElMessage({
          type: "success",
          message: "删除成功！",
        });
      }
    }
  });
};

// B区点击右键菜单撤销合并任务池任务行
const handleSplitMergeTask = async (row, rowIndex) => {
  // 获取当前列序号
  const rowTaskId = row.taskIid;
  console.log(rowIndex);
  // 调用接口，清除与之合并的所有IID
  try {
    //准备数据
    const params = {
      taskIid: row.taskIid,
      vdTaskPoolJobDtos: [],
      mergeTask: false,
    };
    const res = await mergeTaskList(params);
    if (res.code === 200) {
      ElMessage.success("撤销合并任务关系成功！");
      // 刷新B区
      await getTaskListDetail("");
    }
  } catch (error) {
    ElMessage.error("撤销合并任务失败！错误：", error);
  }
};

// B区关闭任务池任务
const handleCloseTask = async (row) => {
  // 调用接口，更新数据库相应的包括合并任务相关的数据行状态字段设为“关闭”
  try {
    // 开启进度条
    progressBar.value?.start();
    // 准备数据
    const params = {
      taskIid: row.taskIid,
      taskStatus: 5,
    };
    const res = await updateTaskList(params);
    if (res.code === 200) {
      // 刷新B区
      getTaskListDetail();
    } else {
      ElMessage.error(res.msg);
    }
  } catch (error) {
    console.error(error);
  } finally {
    // 关闭进度条
    progressBar.value?.complete();
  }
};

// 点击班制按钮
const handleShiftButtonClick = (value) => {
  // 更新选中的班次
  selectedShift.value = value;
  let bc = null;
  // 获取选中的班制内容
  if (value === "shiftOne") {
    bc = shiftOne.value;
  } else {
    bc = shiftTwo.value;
  }
  selectedShiftName.value = bc;
  const bcItem = shiftList.value.find((item) => item.value === bc);
  // 如果不是当前班次，只读，不可编辑
  if (bcItem.isCurrent === "1" || bcItem.isCurrent === "2") {
    areaCEdit.value = false;
  } else {
    areaCEdit.value = true;
  }
  // 调用获取轮班作业计划方法
  getTurnListDetail();
};

// 点击E区班组按钮
const handleTeamClick = (value, team) => {
  selectedWorkTeam.value = value;

  //

  // 调用获取轮班作业计划方法
  getTurnListDetail();
};

// 双击B区表格事件
const handleRowDblClick = async (row, rowIndex) => {
  console.log("11111111111:", row);
  if (row.taskStatus === 5) {
    return ElMessage.error("该任务已关闭！");
  }
  // 首先判断一下可派数量是否大于0
  if (row.taskUndispatchedQty > 0) {
    // 判断任务类型 0普通
    if (row.procType === "0" || (row.procType === "2" && !row.taskWeldSysNum)) {
      console.log("普通任务，数量" + row.taskUndispatchedQty);
      // 任务池任务类型为普通任务，派发操作校验后，进行数据库写入，数据库班组任务表进行新增一行或多行（考虑合并任务一齐派至）班组任务，写入任务数量默认全部可派数量。
      // 准备数据
      const taskIids = [];
      taskIids.push(row.taskIid);
      // 获取当前选中的班制的shiftNumber
      try {
        // 获取选中的班制内容
        let bc = null;
        if (selectedShift.value === "shiftOne") {
          bc = shiftOne.value;
        } else {
          bc = shiftTwo.value;
        }
        const shiftRow = shiftList.value.find((item) => item.value === bc);
        let params = {};

        if (row.taskTeam) {
          params = {
            taskIids: taskIids,
            teamName: row.taskTeam,
            shiftType: row.taskShiftType,
            quantity: row.taskUndispatchedQty,
            personnel: "1",
            shiftNumber: shiftRow.shiftNumber,
          };
        } else {
          params = {
            taskIids: taskIids,
            teamName: selectedWorkTeam.value,
            shiftType: row.taskShiftType,
            quantity: row.taskUndispatchedQty,
            personnel: "1",
            shiftNumber: shiftRow.shiftNumber,
          };
        }

        const res = await addScheduleAdd(params);
        if (res.code === 200) {
          // 载入任务池任务
          await getTaskListDetail();
          // 载入轮班作业计划列表
          await getTurnListDetail();
        }
      } catch (error) {
        ElMessage.error(error);
      }
    } else if (row.procType === "1" || row.procType === "3") {
      selectRow.value = row;
      hfSelectList();
      // 1焊接或焊临
      bindHfbh.value = true;
    } else if (row.procType === "2" && row.taskWeldSysNum) {
      selectRow.value = row;
      hfSelectList();
      // 2无损且接头统筹号不为空
      bindHfbh.value = true;
    }
    //  else if (row.procType === "2" && !row.taskWeldSysNum) {
    //   // selectRow.value = row;
    //   // hfSelectList();
    //   // 2无损且接头统筹号为空
    //   // bindHfbh.value = true;
    // }
  } else {
    // 为0不可派工，提醒
    ElMessageBox({
      title: "提示",
      message: "该任务可派数为0，无法派工！",
      type: "info",
      confirmButtonText: "确定",
      closeOnClickModal: false, // 禁止点击遮罩关闭弹窗
      showClose: true, // 显示关闭按钮
    });
  }
};

// 轮班计划数量
const handleTurnQuantity = async (row) => {
  let rwsl = row.taskQuantity ?? "";
  const num = Number(rwsl);
  //进行数据校验
  if (!isNaN(num) && Number.isFinite(num) && num > 0 && Number.isInteger(num)) {
    // 如果是正整数，调用后端接口，写入数据
    // 准备数据
    const params = {
      teamTaskIid: row.teamTaskIid,
      taskQuantity: row.taskQuantity,
    };
    const res = await updateShiftPlan(row, params);
    if (res) {
      await getTurnByIid(row.teamTaskIid);
      ElMessage.success("更新轮班作业计划数量成功！");
    }
  } else {
    ElMessage.warning("任务数量需为正整数！");
  }
};

// 轮班计划工时
const handleTurnGs = async (row) => {
  // 准备数据
  const params = {
    teamTaskIid: row.teamTaskIid,
    preAllocatedHours: row.preAllocatedHours,
  };
  const res = await updateShiftPlan(row, params);
  if (res) {
    await getTurnByIid(row.teamTaskIid);
    ElMessage.success("更新工时成功！");
  }
};

// 轮班计划轮制
const handleTurnRound = async (row) => {
  // 准备数据
  const params = {
    teamTaskIid: row.teamTaskIid,
    shiftType: row.shiftType,
  };
  const res = await updateShiftPlan(row, params);
  if (res.code === 200) {
    ElMessage.success("更新轮制成功！");
  }
};

// 轮班计划预测班数
const handleYcbs = async (row) => {
  const params = {
    teamTaskIid: row.teamTaskIid,
    predictedCycles: row.predictedCycles,
  };
  const res = await updateShiftPlan(row, params);
  if (res.code === 200) {
    ElMessage.success("更新预测班数成功！");
  }
};

// 轮班计划计划员备注
const handleUpdatePlannerExp = async (row) => {
  const params = {
    teamTaskIid: row.teamTaskIid,
    taskPlannerExp: row.taskPlannerExp,
  };
  const res = await updateShiftPlan(row, params);
  if (res.code === 200) {
    ElMessage.success("更新计划员备注成功！");
  }
};

// 点击优先级按钮响应的事件
const handleTurnPriority = async (row, priority) => {
  let newPriorty = Number(priority);
  if (newPriorty == 1) {
    newPriorty = 3;
  } else if (newPriorty == 3 || newPriorty == 2) {
    newPriorty = newPriorty - 1;
  }
  // 在这里查询接口区后端数据库更新优先级
  //updateShiftPlan
  // 准备数据
  const params = {
    teamTaskIid: row.teamTaskIid,
    taskPriority: newPriorty,
  };
  const res = await updateShiftPlan(row, params);
  await getTurnByIid(row.teamTaskIid);
};

// 轮班作业计划删除行
const handleDeleteTurnTask = (row) => {
  ElMessageBox.confirm("是否确定删除？", "提醒", {
    confirmButtonText: "是",
    cancelButtonText: "否",
    type: "warning",
  }).then(async () => {
    // 记录被删除行的序号值
    const delIndex = row.id;
    // 调用接口，删除数据库数据
    //const teamTaskIids = [];
    //teamTaskIids.push(row.teamTaskIid);
    const params = {
      teamTaskIid: row.teamTaskIid,
    };
    const res = await deleteTurnTask(params);
    if (res.code === 200) {
      if (turnTableData.value.length > 0) {
        getTurnListDetail(delIndex);
      }

      ElMessage({
        type: "success",
        message: "删除成功！",
      });

      // 载入任务池任务
      await getTaskListDetail();
    }
  });
};

// 轮班计划暂停班组任务
const handlePauseTurnTask = async (row) => {
  try {
    progressBar.value?.start();
    const params = {
      teamTaskIid: row.teamTaskIid,
      forcePauseFlag: 1,
    };
    const res = await closeTurnTask(params);
    if (res.code === 200) {
      ElMessage.success("暂停任务成功！");
      await getTurnByIid(row.teamTaskIid);
    }
  } catch (error) {
    console.error(error);
  } finally {
    progressBar.value?.complete();
  }
};

// 轮班计划撤销暂停班组任务
const handleRevokeTurnTask = async (row) => {
  try {
    progressBar.value?.start();
    const params = {
      teamTaskIid: row.teamTaskIid,
      forcePauseFlag: 0,
    };
    const res = await closeTurnTask(params);
    if (res.code === 200) {
      ElMessage.success("暂停任务成功！");
      await getTurnByIid(row.teamTaskIid);
    }
  } catch (error) {
    console.error(error);
  } finally {
    progressBar.value?.complete();
  }
};

// 轮班计划强制关闭
const handleCloseTurnTask = (row) => {
  ElMessageBox.prompt("是否确定关闭该任务？请输入强制关闭原因：", "提醒", {
    confirmButtonText: "是",
    cancelButtonText: "否",
    type: "warning",
  }).then(async ({ value }) => {
    // 调用接口，更新数据库相应的包括合并任务相关的数据行状态字段设为“关闭”
    try {
      // 开启进度条
      progressBar.value?.start();
      const params = {
        teamTaskIid: row.teamTaskIid,
        forcePauseFlag: 1,
        forceCloseReason: value,
      };
      const res = await closeTurnTask(params);
      if (res.code === 200) {
        // 刷新B区
        getTaskListDetail();
        // 调用获取轮班作业计划方法
        getTurnListDetail();
      } else {
        ElMessage.error(res.msg);
      }
    } catch (error) {
      console.error(error);
    } finally {
      // 关闭进度条
      progressBar.value?.complete();
    }
  });
};

// 新增任务界面，检索按钮
const handleGetQdhLh = async () => {
  try {
    const params = {
      searchValue: searchQdhLh.value,
    };
    const res = await getProductionList(params);
    if (res.code === 200) {
      partListList.value = res.rows.map((item, index) => ({
        ...item,
        id: index + 1,
      }));

      // 首行选中
      if (partListList.value.length > 0) {
        const firstRow = partListList.value[0];
        partListTableRef.value.setCurrentRow(firstRow);
        handleRowGetJh(firstRow);
        formData.value.billNum = firstRow.billNumber;
        formData.value.orderNum = firstRow.orderNumber;
        formData.value.partName = firstRow.partName;
        formData.value.projectName = firstRow.projectName;
        formData.value.taskCompName = firstRow.partName;
        console.log(formData.value);
        ///这里还少了一个件号 firstRow.projectName
      }
    }
  } catch (error) {
    console.error(error.message);
  }
};

// 新增任务界面，点击清单号令号行
const handleRowGetJh = async (row) => {
  if (!row) {
    console.error("行数据为空");
    return;
  }
  hfSelectRow.value = row;
  try {
    const params = {
      billNumber: row.billNumber,
      orderNumber: row.orderNumber,
    };
    formData.value.billNum = row.billNumber;
    formData.value.orderNum = row.orderNumber;
    formData.value.projectName = row.projectName;
    formData.value.taskCompName = row.partName;
    const res = await getPartList(params);
    if (res.code === 200) {
      partDataList.value = res.rows.map((item) => ({
        ...item,
      }));
    }
  } catch (error) {
    console.error(error);
  }
};

// 新增任务界面选中的件号
const handlePartNoChange = (value) => {
  // 根据选中的件号查询零件名称和图号
  const selectedPart = partDataList.value.find(
    (item) => item.partNumber === value
  );
  formData.value.partIid = value;
  // 给formData中的图号和零件名称赋值
  formData.value.partDesc = selectedPart.partName;
  formData.value.partDrawNum = selectedPart.drawingNumber;
};

const handleCloseAddNewTask = () => {
  // 关闭界面
  addTaskDialog.value = false;

  // 重置表单数据和校验状态
  if (fromRef.value) {
    fromRef.value.resetFields(); // 这会同时清空数据和校验状态
  }

  // 清空搜索框数据
  searchQdhLh.value = "";

  // 清空表格数据
  partListList.value = [];
  hfListId.value = [];

  // 手动重置一些非表单绑定的数据
  formData.value = {
    billNum: "",
    orderNum: "",
    projectName: "",
    taskCompName: "",
    partNum: "",
    partIid: "",
    partDesc: "",
    partDrawNum: "",
    taskName: "",
    taskCategory: "",
    taskTeam: "",
    taskQuantity: "",
    taskShiftType: "",
    taskPredictCycle: "",
    taskWeldSysDesc: "",
    procRepair: false,
    procRepairFlag: "0",
    relatedDefectTaskNum: "",
    taskPlannerExp: "",
    partIid: "",
    weldSeamList: [],
  };
};

// 点击创建临时任务按钮
const handleAddNewTask = async () => {
  fromRef.value.validate((valid) => {
    if (valid) {
    } else {
      return false;
    }
  });

  try {
    // 开启进度条
    progressBar.value?.start();
    // 调用接口，增加任务数据
    formData.value.weldSeamList = hfListId.value;
    const res = await createNewTask(formData.value);
    if (res.code === 200) {
      ElMessage.success("创建临时任务成功！");
      // 清空表单数据
      formData.value = {
        billNum: "",
        orderNum: "",
        projectName: "",
        taskCompName: "", //部件名称
        partNum: "", // 件号
        partIid: "",
        partDesc: "", // 零件名称
        partDrawNum: "", // 图号
        taskName: "", // 任务名称
        taskCategory: "", // 任务类型
        taskTeam: "", // 默认班组
        taskQuantity: "", // 计划数量
        taskShiftType: "", // 轮班制度
        taskPredictCycle: "", // 预测班数
        taskWeldSysDesc: "", // 接头描述
        procRepair: false, // 返修任务
        procRepairFlag: 0, // 返修任务标志
        relatedDefectTaskNum: "", // 关联不良任务编号
        taskPlannerExp: "", // 计划员备注
        partIid: "",
        weldSeamList: [],
      };
      // 清空搜索框数据
      searchQdhLh.value = "";
      // 清空表格数据
      partListList.value = [];
      hfListId.value = [];
      // 刷新任务池
      await getTaskListDetail();
      // 关闭界面
      addTaskDialog.value = false;
    }
  } catch (error) {
    console.log(error);
  } finally {
    // 关闭进度条
    progressBar.value?.complete();
  }
};

// 查询班组信息列表
const getBzList = async () => {
  try {
    const queryParams = ref({
      teamName: "", // 班组名称
      teamCode: "", // 班组代号
      teamDesc: "", // 班组描述
    });
    const res = await getTeamInfo(queryParams);
    if (res.code === 200) {
      teamList.value = res.data.map((item) => ({
        ...item,
        teamId: item.teamId,
      }));
    }
    // 获取第一个班组
    if (teamList.value.length > 0) {
      selectedWorkTeam.value = teamList.value[0].teamName;
    }
  } catch (error) {
    console.log(error);
  }
};

// 在派完可见按钮勾选变化时
const handleShowDispatchedChange = () => {
  console.log(queryTaskParams.value);
  // 载入任务池任务
  getTaskListDetail();
};

// 点击导出按钮
const handleExport = async () => {
  try {
    // 开启进度条
    progressBar.value?.start();
    const res = await exportTask(queryTaskParams.value);
    // 创建 Blob 对象
    const blob = new Blob([res], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    // 获取文件名（如果后端返回了 Content-Disposition）
    let filename = "任务列表.xlsx";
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

// 点击E区刷新按钮
const handleRefreshTurnTask = () => {
  getTurnListDetail();
};

// 点击任务合并界面的检索按钮
const handleMergeSearch = async () => {
  try {
    // 获取任务池的任务
    const params = {
      searchValue: mergeSearchValue.value,
    };
    const res = await getTaskList(params);
    if (res.code === 200) {
      let index = 0;
      checkMergeTask.value = res.rows.map((item) => ({
        ...item,
        id: index++,
        checked: false,
      }));
      const targetTaskIid = waitMergeTask.value[0]?.taskIid;
      if (targetTaskIid !== undefined) {
        checkMergeTask.value = checkMergeTask.value.filter(
          (item) => item.taskIid !== targetTaskIid
        );
      }
    }
  } catch (error) {
    console.error(error);
  }
};

// 任务新增界面，是否是返修任务按钮改变事件
const handleSwitchChange = () => {
  if (formData.value.procRepair) {
    formData.value.procRepairFlag = "1";
  } else {
    formData.value.procRepairFlag = "0";
  }
};

// 任务池任务编辑
const taskRowEdit = async (row, params) => {
  if (!params) {
    return false;
  }
  if (operationStatus.value) {
    ElMessage.warning("任务更新中，请稍后...");
    return;
  }
  operationStatus.value = true;
  try {
    // 开启进度条
    progressBar.value?.start();
    // 调用方法更新数据
    const res = await updateTaskList(params);
    if (res.code === 200) {
      return true;
    } else {
      return false;
    }
  } catch (error) {
    console.error(error);
    return false;
  } finally {
    operationStatus.value = false;
    // 关闭任务条
    progressBar.value?.complete();
  }
};

// B001 任务详情点击提交按钮
const handleB001Submit = async () => {
  if (!B001Data) {
    ElMessage.error("任务详情为空，无法提交!");
    return;
  }
  // 数据校验
  const num = Number(B001Data.value.taskPredictCycle);
  if (
    !B001Data.value.taskPredictCycle ||
    isNaN(num) ||
    !Number.isFinite(num) ||
    num <= 0 ||
    !Number.isInteger(num)
  ) {
    ElMessage.warning("预测班数必须为正整数");
    return;
  }

  // 准备数据
  const params = {
    taskIid: B001Data.value.taskIid,
    taskAlias: B001Data.value.taskAlias,
    taskPredictCycle: B001Data.value.taskPredictCycle,
    taskPlannerExp: B001Data.value.taskPlannerExp,
  };

  // 调用方法提交数据
  const res = await taskRowEdit(B001Data, params);

  // 根据taskIid获取最新数据
  await getTaskByTaskIid(B001Data.value.taskIid);
};

const sortMergeSelectedTask = () => {
  mergeSelectedTask.value = [...mergeSelectedTask.value].sort((a, b) => {
    // 1. 先按 checked 排序
    if (a.checked !== b.checked) {
      return b.checked - a.checked;
    }
    // 2. 再按 orderNumber 排序
    return a.orderNumber.localeCompare(b.orderNumber);
  });
};
// 合并任务池任务，待合并任务选择按钮
const handleCheckMerge = (row) => {
  // mergeSelectedTask   选择了的任务的数组
  // 如果原来选择了任务，那么是取消
  if (row.checked) {
    row.checked = false;
    // 从选择了的数组中移除取消的这一行
    mergeSelectedTask.value = mergeSelectedTask.value.filter(
      (item) => item.taskIid !== row.taskIid
    );
  } else {
    // 如果是选择任务，那么向选择了的任务的数组添加一条数据
    row.checked = true;
    mergeSelectedTask.value.push(row);
    console.log(mergeSelectedTask.value);
  }
  sortMergeSelectedTask();
  const qdhlhList = [];
  const xmbjList = [];
  const bjmcList = [];
  let rwbm = null;
  if (waitMergeTask) {
    if (waitMergeTask.value[0].taskAlias) {
      rwbm = waitMergeTask.value[0].taskAlias;
    } else {
      rwbm = waitMergeTask.value[0].taskName;
    }
  }

  // mergeSelectedTask数据组装一下填入合并结果中
  mergeSelectedTask.value.forEach((task) => {
    qdhlhList.push(`${task.orderNumber},${task.billNumber}`);
    xmbjList.push(`${task.projectName},${task.partName}`);
    bjmcList.push(`${task.partNum},${task.partDesc}`);
  });
  const qdhlh = qdhlhList.join("\n");
  const xmbj = xmbjList.join("\n");
  const bjmc = bjmcList.join("\n");
  mergeResultTask.value = [
    {
      qdhlh: qdhlh,
      xmbj: xmbj,
      bjmc: bjmc,
      taskAlias: rwbm,
      id: qdhlh,
    },
  ];
  // 首行选中
  checkMergeTaskRef.value.setCurrentRow(mergeResultTask.value[0]);
};

// 关闭合并弹窗
const handleCancelMerge = () => {
  // 关闭弹窗
  mergeTaskDialog.value = false;
  // 清空数据
  mergeResultTask.value = [];
  checkMergeTask.value = [];
  mergeSearchValue.value = null;
};

// 点击合并弹窗确定按钮
const handleConfirmMerge = async () => {
  if (mergeSelectedTask.value.length === 1) {
    ElMessage.error("请选择待合并的任务");
    return;
  }
  const vdTaskPoolJobDtos = [];
  // 组装待合并的字符串
  for (let index = 0; index < mergeSelectedTask.value.length; index++) {
    if (index > 0) {
      console.log(mergeSelectedTask.value[index].taskIid);
      vdTaskPoolJobDtos.push(mergeSelectedTask.value[index].taskIid);
    }
  }
  const params = {
    taskIid: mergeSelectedTask.value[0].taskIid,
    vdTaskPoolJobDtos: vdTaskPoolJobDtos,
    mergeTask: true,
    taskAlias: mergeSelectedTask.value[0].taskAlias,
  };

  try {
    //启动进度条
    progressBar.value?.start();
    const res = await mergeTaskList(params);
    if (res.code === 200) {
      // 刷新B区
      getTaskListDetail();
      // 关闭界面
      mergeTaskDialog.value = false;
    }
  } catch (error) {
    console.error(error);
  } finally {
    // 关闭进度条
    progressBar.value?.complete();
  }
};

// 任务合并弹窗关闭前响应的事件
const handleClose = (done) => {
  mergeSelectedTask.value = [];
  mergeSearchValue.value = null;
  checkMergeTask.value = [];
  done();
};

// 根据taskIid获取任务详情
const getTaskByTaskIid = async (taskIid) => {
  if (!taskIid) return;
  try {
    const res = await getTaskById(taskIid);
    if (res.code === 200 && res.data) {
      let rowData = res.data;
      if (rowData) {
        // 根据taskIid更新行数据
        const index = taskList.value.findIndex(
          (item) => item.taskIid === taskIid
        );
        if (index !== -1) {
          Object.assign(taskList.value[index], res.data);
        }
      }
    }
  } catch (error) {
    console.error(error);
  }
};

// 根据teamTaskIid获取任务详情
const getTurnByIid = async (teamTaskIid) => {
  if (!teamTaskIid) {
    return;
  }
  try {
    const res = await getTurnTaskByIid(teamTaskIid);
    if (res.code === 200 && res.data) {
      let rowData = res.data;
      if (rowData) {
        // 根据taskIid更新行数据
        const index = turnTableData.value.findIndex(
          (item) => item.teamTaskIid === teamTaskIid
        );
        if (index !== -1) {
          Object.assign(turnTableData.value[index], res.data);
        }
      }
    }
  } catch (error) {
    console.log(error);
  }
};

// 根据属性名和信息，更新轮班作业计划信息
const updateShiftPlan = async (row, params) => {
  if (!params) return false;

  if (operationStatus.value) {
    ElMessage.warning("任务创建中，请稍候...");
    return;
  }
  operationStatus.value = true;
  try {
    // 开启进度条
    progressBar.value?.start();
    const res = await editTurnTask(params);
    if (res.code === 200) {
      return true;
    } else {
      return false;
    }
  } catch (error) {
    console.error(error);
    return false;
  } finally {
    operationStatus.value = false;
    // 关闭进度条
    progressBar.value?.complete();
  }
};

// 点击C002任务详情提交按钮
const handleC002Submit = async () => {
  // 首先进行数据校验
  if (!C002Data.value.taskAlias) {
    ElMessage.error("任务内容不得为空!");
    return;
  }
  // 准备数据
  const params = {
    teamTaskIid: C002Data.value.teamTaskIid,
    taskAlias: C002Data.value.taskAlias,
    taskPlannerExp: C002Data.value.taskPlannerExp,
  };

  const res = await updateShiftPlan(C002Data, params);
};

// #region  E区拖拽逻辑代码
// 在setup中定义
// const isDragging = ref(false);
// const initialMouseY = ref(0);
// const initialTopHeight = ref(0);
// const panelWrapper = ref(null);
// const topPanel = ref(null);
// const bottomPanel = ref(null);

// // 开始拖动
// const startDragging = (e) => {
//     // 如果是按钮点击则不处理拖动
//     if (e.target.closest('.el-button')) return;

//     e.preventDefault();
//     isDragging.value = true;
//     initialMouseY.value = e.clientY;
//     initialTopHeight.value = topPanel.value.offsetHeight;

//     // 设置拖动样式
//     document.body.style.cursor = 'ns-resize';
//     document.body.style.userSelect = 'none';
// };

// // 拖动中
// // 修改后的handleMouseMove
// const handleMouseMove = (e) => {
//     if (!isDragging.value) return;

//     const deltaY = e.clientY - initialMouseY.value;
//     const wrapperHeight = panelWrapper.value.offsetHeight;

//     // 调整后的最小高度计算（更小的值）
//     const minHeight = 50; // 将B区最小高度从100px减小到50px
//     const minBottomHeight = 50; // 将C区最小高度从100px减小到50px
//     const maxHeight = wrapperHeight - minBottomHeight; // 使用新的最小高度计算最大高度

//     let newTopHeight = initialTopHeight.value + deltaY;

//     // 确保新高度既不低于B区最小高度，也不超过C区保留的最小高度
//     newTopHeight = Math.max(minHeight, Math.min(maxHeight, newTopHeight));

//     // 应用新高度
//     topPanel.value.style.setProperty('height', `${newTopHeight}px`, 'important');
//     bottomPanel.value.style.flex = `0 0 ${wrapperHeight - newTopHeight - 40}px`;

//     // 强制重绘
//     window.dispatchEvent(new Event('resize'));
// };

// // 结束拖动
// const handleMouseUp = () => {
// if (!isDragging.value) return;

// isDragging.value = false;
// document.body.style.cursor = '';
// document.body.style.userSelect = '';
// };
//#endregion

// 获取缓存用户名
const getUserName = async () => {
  const lastRoleId = localStorage.getItem("lastSelectedRoleId");
  const res = await getInfo(lastRoleId);
  console.log("获取用户名:", res);
  userName.value = res.user.nickName;
  console.log("用户名:", res.user);
  queryTaskParams.value.createBy = res.user.userName;
  console.log("用户名:", queryTaskParams.value.createBy);
};

// 接头列表
const hfSelectList = async () => {
  try {
    if (selectRow.value.procType === "1" || selectRow.value.procType === "3") {
      const params = {
        weldSysNum: selectRow.value.taskWeldSysNum,
      };
      console.log("接头列表参数:", params);
      const res = await getWeldSeamList(params);
      if (res.code === 200) {
        hfListTable.value = res.data;
      }
    } else if (
      selectRow.value.procType === "2" &&
      selectRow.value.taskWeldSysNum
    ) {
      const params = {
        weldSysNum: selectRow.value.taskWeldSysNum,
      };
      console.log("无损列表参数:", params);
      const res = await getWeldingSewingListQC(params);
      if (res.code === 200) {
        wsListTable.value = res.data;
      }
    }
  } catch (error) {
    ElMessage.error("获取接头列表失败！错误原因：" + error);
  }
};

// 添加处理选择和取消选择的方法
const handleSelectRow = (row) => {
  // 设置行选中状态为 true
  row.isRowSelected = true;
};

const handleDeselectRow = (row) => {
  // 设置行选中状态为 false
  row.isRowSelected = false;
};

// 选择接头界面确定按钮点击的事件
const handleSelecHf = async () => {
  try {
    progressBar.value?.start();
    // 准备数据
    const taskIids = [];
    taskIids.push(selectRow.value.taskIid);
    // 获取当前选中的班制的shiftNumber
    // 获取选中的班制内容
    let bc = null;
    if (selectedShift.value === "shiftOne") {
      bc = shiftOne.value;
    } else {
      bc = shiftTwo.value;
    }
    const shiftRow = shiftList.value.find((item) => item.value === bc);
    let params = {
      taskIids: taskIids,
      teamName: selectRow.value.taskTeam
        ? selectRow.value.taskTeam
        : selectedWorkTeam.value,
      shiftType: selectRow.value.taskShiftType,
      quantity: selectRow.value.taskUndispatchedQty,
      // personnel: "1",
      shiftNumber: shiftRow.shiftNumber,
      // weldSeamListVo: hfListTable.value,
    };
    if (selectRow.value.procType === "1" || selectRow.value.procType === "3") {
      let flag = false;
      if (hfListTable.value && hfListTable.value.length > 0) {
        console.log("接头列表参数:", hfListTable.value); // weldNumList
        hfListTable.value.forEach((item) => {
          if (item.weldNumList && item.weldNumList.length > 0) {
            item.weldNumList.forEach((ele) => {
              if (ele.dispatchQty <= 0 && ele.checked == 1) {
                flag = true;
              }
            });
          }
        });
      }
      if (flag) {
        return ElMessage.error("接头列表中存在数量小于0的接头！");
      }
      params.weldSeamListVo = hfListTable.value;
      const res = await addScheduleAdd(params);
      if (res.code === 200) {
        // 载入任务池任务
        await getTaskListDetail();
        // 载入轮班作业计划列表
        await getTurnListDetail();
        // 关闭界面
        bindHfbh.value = false;
      }
    } else if (selectRow.value.procType === "2") {
      // 无损
      let flag = false;
      if (wsListTable.value && wsListTable.value.length > 0) {
        console.log("无损接头列表参数:", wsListTable.value); // wsListTable
        wsListTable.value.forEach((item) => {
          if (item.weldNumList && item.weldNumList.length > 0) {
            item.weldNumList.forEach((ele) => {
              if (ele.dispatchQty <= 0 && ele.checked == 1) {
                flag = true;
              }
            });
          }
        });
      }
      if (flag) {
        return ElMessage.error("无损列表中存在数量小于0的接头！");
      }
      params.weldSeamListQc = wsListTable.value; // 修改本行传参
      const res = await addScheduleAdd(params); // 修改保存方法
      if (res.code === 200) {
        // 载入任务池任务
        await getTaskListDetail();
        // 载入轮班作业计划列表
        await getTurnListDetail();
        // 关闭界面
        bindHfbh.value = false;
      }
    }

    // let hfData = hfListTable.value.filter((item) => item.isRowSelected);
    // hfData.forEach((item) => {
    //   const dt = {
    //     seamNum: item.seamNum,
    //     wpsMethodList: item.wpsMethodList,
    //     wpsNumberList: item.wpsNumberList,
    //   };
    //   params.weldSeamListVo.push(dt);
    // });
  } catch (error) {
    // ElMessage.error("派工失败！错误原因：" + error);
    console.error(error);
  } finally {
    progressBar.value?.complete();
  }
};

// 添加对话框拖拽事件处理
const handleDialogDrag = (e) => {
  const dialog = e.target.closest(".el-dialog");
  if (!dialog) return;

  // 获取当前对话框位置
  const rect = dialog.getBoundingClientRect();

  // 限制最小顶部位置为50px（防止拖到顶部）
  if (rect.top < 50) {
    dialog.style.top = "50px";
    dialog.style.transform = "translate(0, 0)";
  }
};

// 格式化强制关闭时间
const formatForceCloseTime = (time) => {
  if (time) {
    return dayjs(time).format("YYYYMMDD HHmmss");
  }
  return "";
};

// 添加一个计算状态背景色的方法
const getStatusBackgroundColor = (status) => {
  if (!status) return "";

  // 完成，关闭 - 绿色
  if (["完成", "关闭"].includes(status)) {
    return "rgba(27, 182, 78)";
  }

  // 已派，报工，报完 - 橙色
  if (["已派", "报工", "报完"].includes(status)) {
    return "rgba(254, 191, 59)";
  }

  // 默认情况
  return "";
};
</script>

<style lang="scss" scoped>
@import "/src/styles/panel-form.scss";
.dialog-Item {
  width: 98%;
  max-width: 98%;
  overflow-x: hidden;
  height: calc(90vh - 150px);

  /* 添加以下样式来隐藏滚动条但保持可滚动 */
  overflow-y: auto; /* 允许垂直滚动 */
  scrollbar-width: none; /* Firefox 隐藏滚动条 */

  &::-webkit-scrollbar {
    display: none; /* Chrome/Safari 隐藏滚动条 */
    width: 0;
    height: 0;
  }

  .header-row {
    margin-top: 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;

    .title {
      margin: 0;
      font-size: larger;
    }

    .search-controls {
      display: flex;
      align-items: center;
    }

    .search-input {
      width: 150px;
    }
  }

  :deep(.el-select) {
    width: 200px !important;
  }

  .search-input {
    width: 150px;
  }

  .form-group {
    height: 32px;
  }

  .form-item {
    display: flex;
    align-items: center;
    height: 32px; /* 固定高度 */
  }

  .form-label {
    width: 95px;
    flex-shrink: 0;
    white-space: nowrap;
    text-align: left;
  }

  .form-text {
    flex: 1;
    line-height: 32px; /* 确保文字垂直居中 */
  }

  /* 输入框和选择器样式统一 */
  .form-item .el-select,
  .form-item .el-input {
    height: 32px !important;
    line-height: 32px !important;
    border-color: #606266 !important;

    :deep(input),
    :deep(.el-input__inner) {
      height: 32px !important;
      line-height: 32px !important;
      padding: 0 8px !important;
    }

    :deep(.el-select__caret) {
      line-height: 32px !important;
    }
  }

  .black-label-form :deep(.el-form-item__label) {
    color: #333 !important;
  }

  /* 为弹窗内所有输入元素添加更清晰的边框 */
  .black-label-form :deep(.el-input__inner),
  .black-label-form :deep(.el-textarea__inner),
  .black-label-form :deep(.el-select .el-input__inner) {
    border-color: #606266 !important; /* 使用主题色蓝色 */
    border-width: 1px !important;
  }

  /* 聚焦状态加强效果 */
  .black-label-form :deep(.el-input__inner:focus),
  .black-label-form :deep(.el-textarea__inner:focus) {
    border-color: #606266 !important;
    box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2) !important;
  }

  /* 下拉选择框 */
  .black-label-form :deep(.el-select) {
    width: 100%;
  }
}
.app-container,
.header-container {
  height: 100% !important;
  display: flex;
}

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
  height: 100%;

  .header-container {
    height: 100vh;
    display: flex;
    flex-direction: column;
    min-height: 0; /* 关键：允许子容器压缩 */
  }

  .left-panel {
    width: calc(100% - 33%); /* 默认左侧面板占 67% */
    transition: width 0.3s ease;
  }

  .left-panel.full-width {
    width: 100%; /* 当右侧面板关闭时，左侧面板占满整个区域 */
  }

  /* 右侧面板内部样式 */
  :deep(.right-panel) {
    background: #272f38;
    border-radius: 8px;
    box-shadow: -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
      2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
      -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
    padding: 10px;
    height: 100%;

    .detail-row {
      display: flex;
      margin-top: 12px;
      font-size: default;

      .link-content,
      .multi-link-content {
        display: flex;
        align-items: center;

        .label {
          width: 90px; // 与其它label保持相同的宽度
          flex-shrink: 0;
          text-align: left;
          padding-right: 10px;
          font-size: default; // 与其它内容相同大小
        }

        .link-text {
          flex: 1;
          .el-link {
            font-size: default; // 链接文字大小与其它内容一致
            line-height: 1.5; // 保持合适的行高
          }
        }
      }

      .multi-link-content {
        margin-top: 12px; // 保持与原来的间距一致
      }

      .multi-content {
        margin-top: 12px;
      }

      .label {
        width: 140px; // 固定标签宽度
        flex-shrink: 0; // 防止压缩
        text-align: left; // 右对齐
        padding-right: 10px; // 标签和内容间距
      }

      .content {
        flex: 1;
      }
    }

    .detail-item {
      display: flex;
      align-items: center;
      min-height: 24px;
      height: 24px;
      font-size: default;
      margin-top: 12px;

      .label {
        width: 100px;
        text-align: left;
        padding-right: 5px;
        flex-shrink: 0;
      }

      .content {
        flex: 1;

        .el-input {
          width: 100%;
          :deep(.el-input__inner) {
            height: 20px;
            line-height: 20px;
          }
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
    }

    // 统一 Tabs 样式
    el-tabs {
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
        margin-bottom: 0 !important;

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
  }

  .circle-btn {
    background-color: #3f444d;
    border-color: transparent;
    color: #ffffff;
    margin-right: 8px;
    border-radius: 18px;
    box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
      -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
      2px 2px 4px 0px rgba(0, 0, 0, 0.75);
    width: 36px;
    height: 36px;
    font-size: 16px;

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

  .search-btn {
    background-color: #3f444d;
    border-color: transparent;
    color: #ffffff;
    margin-right: 8px;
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
      gap: 6px;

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
        width: 160px !important;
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
  }
  /* 修改表格滚动区域 */
  .top-panel :deep(.el-table__body-wrapper) {
    flex: 1;
    overflow: visible !important;
  }

  .table-container {
    display: flex;
    overflow: hidden;
    min-height: 0;
  }

  .table-wrapper {
    /* 关键修改：允许横向滚动但隐藏滚动条 */
    //flex: 1;
    //display: flex;
    overflow: auto;
    position: relative;
    height: 100%;
    min-height: 0;
  }

  /* 为CustomTable添加这些样式 */
  :deep(.el-table__body-wrapper) {
    overflow-x: auto !important;
    scrollbar-width: none !important;

    &::-webkit-scrollbar {
      display: none !important;
    }
  }

  /**令号清单号单元格样式*/
  .lhqdh-container {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  /**单元格内按钮样式*/
  .inline-middle-btn {
    height: auto;
    padding: 4px 8px;
    line-height: 1.2;
  }

  /**单元格内文字样式*/
  .text-group {
    display: flex;
    flex-direction: column;
    text-align: left;
  }
  .text-line {
    white-space: pre-line;
    margin: 0;
  }

  .panel-wrapper {
    display: flex;
    flex-direction: column;
    height: 100%;

    .tablecontainer {
      flex: 0.6; // 默认60%高度
      min-height: 200px;

      // 任务池最大化时
      &.maximized {
        flex: 1; // 任务池最大化到90%
        min-height: 300px;
      }

      // 任务池完全隐藏时
      &.hidden {
        flex: 0; // 完全隐藏
        overflow: hidden;
        opacity: 0;
        min-height: 0;
      }
    }
  }

  .toolbar {
    position: relative;
    height: 55px; /** 设置最小高度，确保至少能容纳一行按钮*/
    background-color: #3f444d;
    flex-shrink: 0; /* 防止被压缩 */
    cursor: ns-resize;
    gap: 10px;
    transition: height 0.3s ease; /* 添加高度变化的过渡效果 */
    display: flex;
    align-items: center;
    padding: 0 10px;
    border-radius: 8px;
    box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
      4px 4px 18px 0px rgba(0, 0, 0, 0.75);

    /* 按钮组样式 */
    .button-group {
      position: relative;
      z-index: 2;
      pointer-events: auto; /* 允许按钮点击 */
      height: 100%;
      display: flex;
      justify-content: space-between;
      width: 100%;
      align-items: center;
      padding: 0 10px;
      cursor: default; /* 按钮恢复默认光标 */
      min-width: 0;
    }

    /** 左侧容器（班制+班组按钮） */
    .left-container {
      display: flex;
      align-items: center;
      min-width: 0; /* 允许压缩 */
      flex: 1; /* 占据剩余空间 */
    }

    /** 班组列表样式 */
    .team-buttons-container {
      flex: 1;
      min-width: 50px;
      overflow-x: auto;
      white-space: nowrap !important;
      padding: 4px 0;
      display: flex;
      align-items: center;
      margin-right: 10px;

      scrollbar-width: none; /* Firefox */
      &::-webkit-scrollbar {
        display: none; /* Chrome/Safari */
      }

      /* 启用Shift+滚轮滚动 */
      @media (hover: hover) {
        &:hover {
          overflow-x: auto;
        }
      }
    }

    .team-buttons {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding-right: 20px; /* 确保滚动时有空间 */
    }

    /* 班组按钮样式 */
    .team-buttons .search-btn {
      flex: 0 0 auto;
    }

    /* 拖动条样式 */
    .drag-handle {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      cursor: ns-resize;
      z-index: 1;

      &:hover {
        background-color: rgba(255, 255, 255, 0.1);
      }
    }

    /* 底部定位样式 */
    &.show-at-bottom {
      position: static; /* 改为相对定位 */
      margin-top: auto; /* 靠底部 */
    }
  }

  .top-panel {
    flex: 1;
    overflow: hidden; /* 只隐藏溢出，不禁止滚动 */
    display: flex;
    min-height: 0;
    flex-direction: column;
  }

  /* 修改 el-table 样式 */
  .top-panel :deep(.el-table) {
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  .app-container,
  .header-container,
  .panel-wrapper,
  .top-panel {
    height: 100%; /* 确保高度继承链 */
  }

  .bottom-panel {
    flex: 0.4; // 默认40%高度
    min-height: 0;

    &.collapsed {
      flex: 0;
      opacity: 0;
      min-height: 0;
      overflow: hidden;
    }

    &.maximized {
      flex: 1; // 任务池最大化到90%
      min-height: 300px;
    }
  }

  .slide-enter-active,
  .slide-leave-active {
    transition: height 0.5s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.5s ease;
    overflow: hidden;
    position: relative;
  }

  .slide-enter-from,
  .slide-leave-to {
    height: 0;
    opacity: 0;
    margin-top: -10px;
  }

  .slide-enter-to,
  .slide-leave-from {
    height: auto;
    opacity: 1;
    margin-top: 0;
  }

  .round-icon-btn {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background-color: #3f444d;
    color: #ffffff;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: -2px 2px 4px 0px rgba(59, 68, 81, 0.7),
      2px -2px 4px 0px rgba(0, 0, 0, 0.5);

    .el-icon {
      font-size: 14px;
      transition: transform 0.2s ease;
    }

    &:hover {
      background-color: #4a4f58;
      transform: scale(1.05);
    }

    &:active {
      background-color: #333a44;
      transform: scale(0.95);
    }
  }
}

/**轮班作业计划进度单元格样式 */
.progress-cell {
  position: relative;
  width: 100%;
  height: 32px !important;
  display: flex;
  flex-direction: column;
  justify-content: center;
  box-sizing: border-box;
}

.progress-text {
  font-size: 13px;
  z-index: 2;
  text-align: center;
  color: #ffffff;
  position: relative;
}

.progress-bar {
  position: absolute;
  top: 50%;
  left: 0;
  transform: translateY(-50%);
  height: 32px !important;
  width: 100%;
  background-color: #3f444d;
  border-radius: 10px;
  overflow: hidden;
  z-index: 1;
}

.progress-fill {
  height: 100%;
  background-color: #67c23a; // 绿色
  transition: width 0.3s ease;
}

// 右键菜单样式
.context-menu {
  position: fixed;
  z-index: 9999; // 高于其他组件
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

.header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  margin: 0;
}

.title {
  margin: 0;
  font-size: 16px;
  font-weight: bold;
}

.search-controls {
  display: flex;
  align-items: center;
}
.search-input {
  width: 200px;
}
.search-btn {
  margin-left: 8px;
}

body {
  scrollbar-width: none !important;
  &::-webkit-scrollbar {
    display: none !important;
  }
}

:deep(.el-tabs) {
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
            width: 180px !important;
            height: 35px;
            padding: 0 16px !important;
            transition: all 0.3s ease;
            color: inherit;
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

.main-content {
  flex: 1;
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
    }

    .custom-textarea :deep(.el-textarea__inner) {
      background-color: #ffffff; /* 与tab-content背景色一致 */
      color: black; /* 与正文文字颜色一致 */
      border: 1px solid #5a5f67; /* 添加边框 */
      font-size: 16px;
    }
  }
}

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
  border-radius: 10px;
  height: 100%;
  background: #3f444d;
  box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
    4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
    -4px -4px 10px 0px rgba(59, 68, 81, 0.5),
    6px 6px 10px 0px rgba(0, 0, 0, 0.5);
  padding: 15px;
  overflow-x: hidden;
  overflow-y: auto;
}

/* 统一的对话框样式 */
:deep(.el-dialog) {
  background-color: #fff !important; /* 改为白色背景 */
  color: #333 !important; /* 文字颜色改为深色 */
  border-radius: 8px !important;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1) !important; /* 调整为浅色阴影 */
}

/* 对话框头部 */
:deep(.el-dialog__header) {
  background-color: #f5f7fa !important; /* 浅灰色背景 */
  border-bottom: 1px solid #e4e7ed !important; /* 浅色边框 */
  padding: 15px 20px !important;
  margin: 0 !important;
}

:deep(.el-dialog__title) {
  color: #303133 !important; /* 深灰色标题 */
  font-size: 18px !important;
  font-weight: 600 !important;
}

/* 对话框内容区域 */
:deep(.el-dialog__body) {
  padding: 20px !important;
  color: #606266 !important; /* 中等灰色正文 */
}

/* 对话框底部按钮区域 */
:deep(.el-dialog__footer) {
  background-color: #f5f7fa !important; /* 浅灰色背景 */
  border-top: 1px solid #e4e7ed !important; /* 浅色边框 */
  padding: 15px 20px !important;
}
:deep(.el-input-number) {
  width: 80px !important;
}
:deep(.el-form-item__label) {
  color: #333 !important;
  line-height: 36px !important;
}
.checkButton {
  background: #febf3b;
}
.defalutButton {
  background-color: #fff;
}
.disabledButton {
  background-color: #606266;
}
:deep(.el-row .el-col) {
  line-height: 32px;
}
:deep(.el-table thead tr th:not(:last-child)) {
  border-right: none !important;
}
// 表格样式
.node-table {
  /* 实际表格元素 */
  :deep(.el-table) {
    width: max-content !important;
    min-width: 100% !important;

    /* 固定表头 */
    :deep(.el-table__header-wrapper) {
      overflow-x: visible !important;
      position: sticky;
      top: 0;
      z-index: 10;
    }

    /* 确保表格滚动容器正确 */
    :deep(.el-table__body-wrapper) {
      overflow-x: auto !important;
    }
  }
  /* 确保单元格内容不会与图标重叠 */
  :deep(.el-table__cell) {
    padding-left: 24px !important; /* 根据图标宽度调整 */
    position: relative;
  }

  :deep(.no-children) {
    .el-table__cell:first-child {
      padding-left: -6px !important; // 调整为合适的间距值
    }

    .cell {
      padding-left: -6px !important; // 移除单元格内容的额外内边距
    }
  }

  /* 确保文字紧贴图标 */
  :deep(.el-table__cell .cell) {
    text-align: left !important;
  }

  :deep(th.el-table__cell) {
    .cell {
      cursor: auto !important;
    }
  }

  /**右侧表格容器 */
  .node-table-right {
    flex: 0 0 15%; /* 不伸缩，固定15%宽度 */
    border: 1px solid;
    border-radius: 12px;
    margin-left: 10px;

    .el-table {
      :deep(.cell) {
        padding: 0px !important;
      }
    }

    :deep(.el-table--default .el-table__cell) {
      padding: 0px !important;
    }
  }
}
.el-table,
.node-table,
.node-table-bottom {
  // 表格阴影
  :deep(.el-table__row) {
    border-radius: 10px;
    box-shadow: 0px -2px 11px 0px rgba(0, 0, 0, 0.5) inset,
      0px 3px 30px 0px rgba(255, 255, 255, 0.5) inset,
      0px 3px 6px -1px rgba(0, 0, 0, 0.2);
  }
  :deep(.el-table__body-header) th,
  :deep(.el-table__header) th {
    box-shadow: 1px 16px 9px -9px rgba(255, 255, 255, 0.25) inset,
      1px -6px 13px -7px rgba(0, 0, 0, 0.25) inset,
      -4px 8px 10px 0px rgba(59, 68, 81, 0.5);
    overflow: hidden;
  }
  :deep(th.el-table__cell) {
    position: relative;
    &:first-child {
      border-top-left-radius: 18px;
    }
    &:last-child {
      border-top-right-radius: 18px;
    }
    &:nth-child(even) {
      background-color: #3f444d !important;
    }
    &:nth-child(odd) {
      background-color: #3f444d !important;
    }
    .cell {
      font-size: 16px !important;
      display: flex;
    }
  }
  :deep(.el-table__row) {
    background-color: #fff;
    .cell {
      font-size: 16px !important;
      color: #333 !important;
    }
  }
  :deep(td.el-table__cell) {
    &:first-child {
      border-top-left-radius: 8px;
      border-bottom-left-radius: 8px;
    }
    &:last-child {
      border-top-right-radius: 8px;
      border-bottom-right-radius: 8px;
    }
  }
  :deep(td) {
    text-align: center;
    vertical-align: middle;
  }
  :deep(.el-table__body tr:hover > td) {
    background-color: #98c9eb !important;
  }

  // 修复节点项样式
  .node {
    width: fit-content !important;
    min-width: 100% !important;
    white-space: nowrap !important;
    overflow-x: visible !important;
    display: block !important;
  }

  .node-item {
    display: inline-flex;
    min-width: fit-content;
    white-space: nowrap;
    padding: 10px 5px;
    border-radius: 20px;
    border-top: 2px solid #94a0bb !important;
    border-bottom: 2px solid #94a0bb !important;
    border-left: 2px solid #94a0bb !important;
    border-right: 2px solid #94a0bb !important;
    height: 40px;
    font-size: 14px;
    background-clip: padding-box;
    flex-shrink: 0; // 禁止节点项缩小
    min-width: fit-content; // 宽度适应内容
    position: relative; // 确保层级
    z-index: 1; // 避免被覆盖
    box-shadow: 2px 2px 9px 0px rgba(0, 18, 45, 0.5),
      -3px -3px 9px 0px rgba(225, 246, 255, 0.5);
    /* 移除默认背景色 */
    background: none !important;
    // 添加最小宽度为6个字符的样式
    min-width: 6em;
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .node-item-block {
    display: inline-flex;
    min-width: fit-content;
    white-space: nowrap;
    padding: 10px 5px;
    border-top: 2px solid #94a0bb !important;
    border-bottom: 2px solid #94a0bb !important;
    border-left: 2px solid #94a0bb !important;
    border-right: 2px solid #94a0bb !important;
    height: 40px;
    font-size: 14px;
    background-clip: padding-box;
    flex-shrink: 0; // 禁止节点项缩小
    min-width: fit-content; // 宽度适应内容
    position: relative; // 确保层级
    z-index: 1; // 避免被覆盖
    box-shadow: 2px 2px 9px 0px rgba(0, 18, 45, 0.5),
      -3px -3px 9px 0px rgba(225, 246, 255, 0.5);
    /* 移除默认背景色 */
    background: none !important;
    // 添加最小宽度为6个字符的样式
    min-width: 6em;
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  // 进度
  .progress {
    display: flex;
    align-items: center;
    width: fit-content;
    height: 40px; /* 设置高度 */
    position: relative;
    .order-list {
      border-radius: 3px;
    }
  }
  .part-name {
    span {
      color: #4242f8;
      cursor: pointer;
    }
  }
  // 表格阴影
  :deep(.el-table__row),
  :deep(.el-scrollbar__wrap) {
    border-radius: 10px;
  }
}
:deep(.el-table--fit) {
  margin-bottom: 0px !important;
}

/* 限制对话框拖拽范围 */
:deep(.el-dialog) {
  max-height: calc(100vh - 100px) !important;
  overflow-y: auto !important;
}

:deep(.el-dialog.is-dragging) {
  position: fixed !important;
  top: 50px !important; /* 确保不会拖到顶部 */
}
</style>
