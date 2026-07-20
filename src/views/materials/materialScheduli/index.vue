<template>
  <div class="app-container">
    <div
      class="material-schedule-container"
      style="height: calc(100vh - 127px)"
    >
      <!-- 使用栅栏布局组件 -->
      <GridLayout
        ref="gridLayoutRef"
        v-model:showRightPanel="showRightPanel"
        :showGridIcon="showGridIcon"
        :defaultRightPanelWidth="33"
        :storageKey="materialScheduleRightPanelWidth"
        :row-class-name="getTableRowClassName"
        @panel-toggle="handlePanelToggle"
      >
        <!-- 左侧面板内容 -->
        <template #left-panel>
          <!-- 页面头部 -->
          <div class="header-container">
            <PageHeader
              ref="pageHeaderRef"
              :searchPlaceholder="`请输入模糊查询内容`"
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
                  style="display: flex; align-items: center; margin-right: 8px"
                >
                  <el-button
                    type="primary"
                    class="preset-shift-btn"
                    @click="handleSync"
                    >同步</el-button
                  >
                </div>
                <div
                  style="display: flex; align-items: center; margin-left: 8px"
                >
                  <el-button
                    type="primary"
                    class="preset-shift-btn"
                    @click="handleClear"
                    >重置</el-button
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
                    @click="getBillNumber"
                    >清单</el-button
                  >
                </div>
                <div>
                  <span class="check-item">
                    <div>历史数据</div>
                    <el-checkbox
                      style="margin-left: 6px"
                      v-model="showDispatched"
                    />
                  </span>
                </div>
                <div
                  v-show="activeTab === 'registration'"
                  style="display: flex; align-items: center; margin-left: 8px"
                >
                  <el-radio-group
                    @change="changeVideo"
                    class="status-radio-group"
                    v-model="componentStatus"
                  >
                    <el-radio :label="0">全部物料</el-radio>
                    <el-radio :label="1">已到物料</el-radio>
                    <el-radio :label="2">未到物料</el-radio>
                  </el-radio-group>
                </div>
              </template>
            </PageHeader>
          </div>

          <!--tab切换-->
          <div style="display: flex; align-items: center; margin: 4px 0">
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

          <!-- 表格区域 -->
          <div class="table-container" ref="tableContainerRef">
            <!-- 协作需求计划区域 -->
            <div
              v-show="activeTab === 'plan'"
              class="table-container"
              ref="x6TableContainer"
            >
              <div class="table-wrapper">
                <div class="custom-table-wrapper">
                  <CustomTableN
                    ref="planTableRef"
                    :data="planData"
                    :columns="planColumns"
                    :height="'calc(100vh - 240px)'"
                    :show-selection="false"
                    :cell-editable="true"
                    :contextMenuType="'operate'"
                    :border="true"
                    :stripe="true"
                    :showTotalCount="true"
                    :highlight-current-row="true"
                    @column-change="handleColumnChange"
                    @cell-update="handlePlanCellUpdate"
                    @cell-click="handlePlanCellClick"
                    @row-dblclick="handleRowDblClick"
                    @row-click="handlePlanRowClick"
                  >
                    <template #updateLogOperation="{ row }">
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
                          size="small"
                          @click="showUpdateLogDialog(row)"
                          >查看</el-button
                        >
                      </div>
                    </template>
                  </CustomTableN>
                </div>
              </div>
            </div>

            <!-- 建账登记区域 -->
            <div
              v-show="activeTab === 'registration'"
              class="registration-section"
            >
              <!-- 顶部显示当前需求计划信息 -->
              <div class="current-plan-info">
                <div class="info-item">
                  <span class="label">令号:</span>
                  <span class="value">{{ selectedPlan?.orderNumber }}</span>
                </div>
                <div class="info-item">
                  <span class="label">清单号:</span>
                  <span class="value">{{ selectedPlan?.billNumber }}</span>
                </div>
                <div class="info-item">
                  <span class="label">6车间出产月:</span>
                  <span class="value">{{ selectedPlan?.wsOutputTime }}</span>
                </div>
                <div class="info-item">
                  <span class="label">项目名称:</span>
                  <span class="value">{{ selectedPlan?.projectName }}</span>
                </div>
                <div class="info-item">
                  <span class="label">部件名称:</span>
                  <span class="value">{{ selectedPlan?.componentName }}</span>
                </div>
              </div>

              <!-- 建账登记表格切换标签 -->
              <div class="registration-tabs">
                <el-tabs
                  v-model="registrationTab"
                  :tab-position="tab2Position"
                  @tab-click="handleRegistrationTabChange"
                >
                  <el-tab-pane label="X-6" name="x6">
                    <div class="table-container" ref="x6TableContainer">
                      <div class="table-wrapper">
                        <div class="custom-table-wrapper">
                          <CustomTable
                            ref="x6TableRef"
                            :data="x6Data"
                            :columns="x6Columns"
                            :show-selection="false"
                            :contextMenuType="'operate'"
                            :border="true"
                            :showTotalCount="true"
                            :height="'calc(100vh - 340px)'"
                            :min-height="'calc(100vh - 340px)'"
                            :highlight-current-row="true"
                            @row-dblclick="handleX6RowDblClick"
                            @cell-update="handleX6CellUpdate"
                            @cell-click="handleX6CellClick"
                            @row-click="handleX6RowClick"
                            :row-class-name="tableRowClassName"
                          >
                            <template #registrationOperation="{ row }">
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
                                  size="small"
                                  @click="handleX6Registration(row)"
                                  >登记</el-button
                                >
                              </div>
                            </template>
                            <template #sortCode="{ row }">
                              <div
                                class="sort-number-link"
                                style="border-radius: 3px"
                                @click="handleSortCode1(row)"
                              >
                                {{ row.sortCode }}
                              </div>
                            </template>
                            <template #productionStartTime="{ row }">
                              <span>{{
                                formatTime(row.productionStartTime, "1")
                              }}</span>
                            </template>
                            <template #registrationTime="{ row }">
                              <span>{{
                                formatTime(row.registrationTime)
                              }}</span>
                            </template>
                            <template #plannerArrivalTime="{ row }">
                              <span>{{
                                formatTime(row.plannerArrivalTime)
                              }}</span>
                            </template>
                            <template #plannerNotifyTime="{ row }">
                              <span>{{
                                formatTime(row.plannerNotifyTime)
                              }}</span>
                            </template>
                            <template #sapMaterialCode="{ row }">
                              <span v-if="row.sapMaterialCode">{{
                                Number(row.sapMaterialCode)
                              }}</span>
                            </template>
                            <template #drawingNumber="{ row }">
                              <el-button
                                link
                                type="primary"
                                style="text-decoration: underline"
                                @click="handleGetDrawPdf(row.drawingNumber)"
                              >
                                {{ row.drawingNumber }}
                              </el-button>
                            </template>
                            <template #schedulingStatus="{ row }">
                              <span
                                v-if="row.schedulingStatus == 0"
                                style="
                                  background-color: yellow;
                                  padding: 2px;
                                  border-radius: 4px;
                                "
                                >未登记</span
                              >
                              <span
                                v-if="row.schedulingStatus == 1"
                                style="
                                  background-color: deepskyblue;
                                  padding: 2px;
                                  border-radius: 4px;
                                "
                                >部分登记</span
                              >
                              <span
                                v-if="row.schedulingStatus == 2"
                                style="
                                  background-color: lightgreen;
                                  padding: 2px;
                                  border-radius: 4px;
                                "
                                >全部登记</span
                              >
                            </template>
                            <template #editable="{ row, column, $index }">
                              <!-- {{ column.prop }} -->
                              <div>
                                <div
                                  v-if="
                                    currentEdit.position === $index &&
                                    column.prop == currentEdit.prop
                                  "
                                >
                                  <el-input
                                    v-model="row[column.prop]"
                                    size="small"
                                    clearable
                                    @blur="
                                      handleInputBlur(row, $index, column.prop)
                                    "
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
                                    :title="row[column.prop]"
                                    >{{ row[column.prop] }}</span
                                  >
                                  <!-- <i class="el-icon-edit"></i> -->
                                  <el-icon
                                    @click="
                                      handleCellClick($index, column.prop, row)
                                    "
                                    style="cursor: pointer"
                                    :size="20"
                                    ><Edit
                                  /></el-icon>
                                </div>
                              </div>
                            </template>
                            <template
                              #schedulerRequireDate="{ row, column, $index }"
                            >
                              <div>
                                <div
                                  v-if="
                                    currentEdit.position === $index &&
                                    column.prop == currentEdit.prop
                                  "
                                >
                                  <el-date-picker
                                    v-model="row[column.prop]"
                                    type="date"
                                    format="YYYY-MM-DD"
                                    value-format="YYYY-MM-DD"
                                    placeholder="选择日期"
                                    @change="
                                      handleInputBlur(row, $index, column.prop)
                                    "
                                    @keyup.esc="cancelEdit"
                                  ></el-date-picker>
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
                                    :title="row[column.prop]"
                                    >{{ row[column.prop] }}</span
                                  >
                                  <!-- <i class="el-icon-edit"></i> -->
                                  <el-icon
                                    @click="
                                      handleCellClick($index, column.prop, row)
                                    "
                                    style="cursor: pointer"
                                    :size="20"
                                    ><Edit
                                  /></el-icon>
                                </div>
                              </div>
                            </template>
                          </CustomTable>
                        </div>
                      </div>
                    </div>
                  </el-tab-pane>
                  <el-tab-pane label="6-X" name="6x">
                    <div class="table-container" ref="x6xTableContainer">
                      <div class="table-wrapper">
                        <div class="custom-table-wrapper">
                          <CustomTable
                            ref="x6xTableRef"
                            :data="x6xData"
                            :columns="x6xColumns"
                            :height="'calc(100vh - 340px)'"
                            :min-height="'calc(100vh - 340px)'"
                            :show-selection="false"
                            :contextMenuType="'operate'"
                            :border="true"
                            :showTotalCount="true"
                            :highlight-current-row="true"
                            @row-dblclick="handle6XRowDblClick"
                            @cell-update="handle6XCellUpdate"
                            @cell-click="handle6XCellClick"
                            @row-click="handle6XRowClick"
                            :row-class-name="tableRowClassName"
                          >
                            <template #drawingPartNumber="{ row }">
                              <div class="lhqdh-container">
                                <div class="text-group">
                                  <div class="text-line">
                                    {{ row.drawingNumber || "" }}
                                  </div>
                                  <div class="text-line">
                                    {{ row.partNumber || "" }}
                                  </div>
                                </div>
                              </div>
                            </template>
                            <template #partInfo="{ row }">
                              <div class="text-group">
                                <div class="text-line">
                                  {{ row.partName || "" }}
                                </div>
                                <div class="text-line">
                                  {{ row.modelCode || "" }}
                                  {{ row.specification || "" }}
                                </div>
                              </div>
                            </template>
                            <template #processInfo="{ row }">
                              <div class="text-group">
                                <div class="text-line">
                                  {{ row.processRoute || "" }}
                                </div>
                                <div class="text-line">
                                  {{ row.processNotes || "" }}
                                </div>
                              </div>
                            </template>
                            <template #transferInfo="{ row }">
                              <div class="text-group">
                                <div class="text-line">
                                  {{ row.transferOperator || "未登记" }}
                                </div>
                                <div class="text-line">
                                  {{ row.transferOutTime || "" }}
                                </div>
                              </div>
                            </template>
                            <template #registrationOperation="{ row }">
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
                                  size="small"
                                  @click="handle6XRegistration(row)"
                                  >登记</el-button
                                >
                              </div>
                            </template>
                            <template #drawingNumber="{ row }">
                              <el-button
                                link
                                type="primary"
                                style="text-decoration: underline"
                                @click="handleGetDrawPdf(row.drawingNumber)"
                              >
                                {{ row.drawingNumber }}
                              </el-button>
                            </template>
                            <template #sortCode="{ row }">
                              <div
                                class="sort-number-link"
                                style="border-radius: 3px"
                                @click="handleSortCode1(row)"
                              >
                                {{ row.sortCode }}
                              </div>
                            </template>
                            <template #schedulingStatus="{ row }">
                              <span
                                v-if="row.schedulingStatus == 0"
                                style="
                                  background-color: yellow;
                                  padding: 2px;
                                  border-radius: 4px;
                                "
                                >未登记</span
                              >
                              <span
                                v-if="row.schedulingStatus == 1"
                                style="
                                  background-color: deepskyblue;
                                  padding: 2px;
                                  border-radius: 4px;
                                "
                                >部分登记</span
                              >
                              <span
                                v-if="row.schedulingStatus == 2"
                                style="
                                  background-color: lightgreen;
                                  padding: 2px;
                                  border-radius: 4px;
                                "
                                >全部登记</span
                              >
                            </template>
                            <template #editable="{ row, column, $index }">
                              <!-- {{ column.prop }} -->
                              <div>
                                <div
                                  v-if="
                                    currentEdit.position === $index &&
                                    column.prop == currentEdit.prop
                                  "
                                >
                                  <el-input
                                    v-model="row[column.prop]"
                                    size="small"
                                    clearable
                                    @blur="
                                      handleInputBlur(row, $index, column.prop)
                                    "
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
                                    :title="row[column.prop]"
                                    >{{ row[column.prop] }}</span
                                  >
                                  <!-- <i class="el-icon-edit"></i> -->
                                  <el-icon
                                    @click="
                                      handleCellClick($index, column.prop, row)
                                    "
                                    style="cursor: pointer"
                                    :size="20"
                                    ><Edit
                                  /></el-icon>
                                </div>
                              </div>
                            </template>
                            <template
                              #schedulerRequireDate="{ row, column, $index }"
                            >
                              <div>
                                <div
                                  v-if="
                                    currentEdit.position === $index &&
                                    column.prop == currentEdit.prop
                                  "
                                >
                                  <el-date-picker
                                    v-model="row[column.prop]"
                                    type="date"
                                    format="YYYY-MM-DD"
                                    value-format="YYYY-MM-DD"
                                    placeholder="选择日期"
                                    @change="
                                      handleInputBlur(row, $index, column.prop)
                                    "
                                    @keyup.esc="cancelEdit"
                                  ></el-date-picker>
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
                                    :title="row[column.prop]"
                                    >{{ row[column.prop] }}</span
                                  >
                                  <!-- <i class="el-icon-edit"></i> -->
                                  <el-icon
                                    @click="
                                      handleCellClick($index, column.prop, row)
                                    "
                                    style="cursor: pointer"
                                    :size="20"
                                    ><Edit
                                  /></el-icon>
                                </div>
                              </div>
                            </template>

                            <template #registrationTime="{ row }">
                              <span>{{
                                formatTime(row.registrationTime)
                              }}</span>
                            </template>
                            <template #plannerRequireTime="{ row }">
                              <span>{{
                                formatTime(row.plannerRequireTime, "1")
                              }}</span>
                            </template>
                            <template #plannerNotifyTime="{ row }">
                              <span>{{
                                formatTime(row.plannerNotifyTime, "1")
                              }}</span>
                            </template>
                          </CustomTable>
                        </div>
                      </div>
                    </div>
                  </el-tab-pane>
                </el-tabs>
              </div>
            </div>

            <!-- 批量登记区域 -->
            <div
              v-show="activeTab === 'batchRegistration'"
              class="registration-section"
            >
              <div class="custom-dual-panel">
                <!--A2区：单据物料明细列表-->
                <div
                  class="left-panel"
                  :class="{ collapsed: isLeftPanelCollapsed }"
                >
                  <!--A2区域Toolbar-->
                  <div class="page-header">
                    <div class="select-container">
                      <!--@keyup.enter.native="handleGetPersonnel"-->
                      <el-input
                        ref="transferBillRef"
                        placeholder="请输入单据号"
                        v-model="deliveryNote"
                        style="margin-right: 8px"
                        clearable
                        @keyup.enter.native="handleBatchSearch"
                      />
                      <el-button
                        class="preset-shift-btn"
                        @click="handleBatchSearch"
                        >检索</el-button
                      >
                      <el-button class="preset-shift-btn" @click="handleScan"
                        >扫码</el-button
                      >
                    </div>
                  </div>
                  <!--A2区域表格-->
                  <div
                    style="margin-right: 6px; height: calc(100% - 54px)"
                    class="striped-table"
                  >
                    <CustomTable
                      ref="materialBillRef"
                      :data="materialBillTable"
                      :columns="materialBillColumns"
                      style="overflow-y: auto; height: 100%"
                      stripe
                      @row-click="handleRowClick"
                    >
                      <!--行号id列-->
                      <template #id="{ row }">
                        <!--不匹配-->
                        <span
                          v-if="row.isMatch == '0'"
                          style="
                            background-color: #ff9999;
                            padding: 2px;
                            border-radius: 4px;
                            width: 40px;
                          "
                          >{{ row.id }}
                        </span>
                        <!--部分匹配-->
                        <span
                          v-if="row.isMatch == '1'"
                          style="
                            background-color: #ffff66;
                            padding: 2px;
                            border-radius: 4px;
                            width: 40px;
                          "
                        >
                          {{ row.id }}
                        </span>
                        <!--完全匹配-->
                        <span
                          v-if="row.isMatch == '2'"
                          style="
                            background-color: #98fb98;
                            padding: 2px;
                            border-radius: 4px;
                            width: 40px;
                          "
                        >
                          {{ row.id }}
                        </span>
                      </template>
                      <!--项目信息列-->
                      <template #projectInfo="{ row }">
                        <div class="text-line">{{ row.orderNumber || "" }}</div>
                        <div class="text-line">{{ row.partListNo || "" }}</div>
                      </template>
                      <!--材质规格列-->
                      <template #czgg="{ row }">
                        <div>{{ row.matDesignat }}/{{ row.matSpec }}</div>
                      </template>
                      <!--是否完全匹配列-->
                      <template #isMatch="{ row }">
                        <div v-if="row.isMatch === '0'">不匹配</div>
                        <div v-if="row.isMatch === '1'">部分匹配</div>
                        <div v-if="row.isMatch === '2'">完全匹配</div>
                      </template>
                      <!--图号列-->
                      <template #drawNo="{ row }">
                        <el-button
                          link
                          type="primary"
                          style="text-decoration: underline"
                          @click="handleGetDrawPdf(row.drawNo)"
                        >
                          {{ row.drawNo }}
                        </el-button>
                      </template>
                    </CustomTable>
                  </div>
                </div>
                <!-- 控制按钮 - 放在中间位置 -->
                <div class="panel-control-center">
                  <div class="divider-container">
                    <div class="divider"></div>
                    <el-button
                      class="toggle-panel-btn"
                      @click="toggleLeftPanel"
                      :icon="isLeftPanelCollapsed ? 'ArrowRight' : 'ArrowLeft'"
                      circle
                    ></el-button>
                  </div>
                </div>
                <!--B2区：匹配物料列表-->
                <div
                  class="right-panel"
                  :class="{ expanded: isLeftPanelCollapsed }"
                >
                  <div class="page-header">
                    <!--B2区域头部toolbar-->
                    <div class="select-container-right">
                      <div>
                        <!-- <el-input
                          placeholder="关键词模糊搜索"
                          v-model="deliveryNote"
                          style="margin-right: 8px"
                          clearable
                        /> -->
                        <el-input
                          placeholder="请输入模糊查询内容"
                          v-model="searchValue"
                          style="margin-right: 8px"
                          clearable
                        />
                        <el-button class="preset-shift-btn" @click="searchBList"
                          >检索</el-button
                        >
                      </div>
                      <div>
                        <el-button
                          class="preset-shift-btn"
                          @click="handleSubmit"
                          >提交登记</el-button
                        >
                      </div>
                    </div>
                  </div>
                  <!--B2区域表格-->
                  <div
                    style="margin-right: 6px; height: calc(100% - 54px)"
                    class="striped1-table"
                  >
                    <CustomTable
                      ref="materialListRef"
                      :data="materialListTable"
                      :columns="materialListColumns"
                      style="height: 100%"
                      :showSelectionColumn="true"
                      :row-key="(row) => row.id"
                      :row-class-name="tableRowClassName1"
                    >
                      <!--项目信息-->
                      <template #projectInfo="{ row }">
                        <div class="text-line">{{ row.orderNumber || "" }}</div>
                        <div class="text-line">{{ row.partListNo || "" }}</div>
                      </template>
                      <!--材质规格-->
                      <template #xhgg="{ row }">
                        <div>{{ row.matDesignat }}/ {{ row.matSpec }}</div>
                      </template>
                      <!--本次登记数-->
                      <template #thisRegistedQuant="{ row }">
                        <el-input v-model="row.thisRegistedQuant"></el-input>
                      </template>
                    </CustomTable>
                  </div>
                </div>
              </div>
            </div>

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

      <!-- OA更改记录查看弹窗 -->
      <el-dialog
        title="更改记录"
        v-model="oaDialogVisible"
        width="80%"
        top="5vh"
        :append-to-body="true"
        :close-on-click-modal="false"
        custom-class="change-log-dialog"
        style="background-color: #1d1e1f"
        destroy-on-close
      >
        <div class="dialog-info-section" v-if="selectedRow">
          <el-row>
            <el-col :span="8" style="margin: -5px 0">
              <div class="info-item" style="margin: 5px 0">
                <span class="info-label">令号:</span>
                <span class="info-value">{{ selectedRow.orderNumber }}</span>
              </div>
            </el-col>
            <el-col :span="8">
              <div class="info-item" style="margin: 5px 0">
                <span class="info-label">清单号:</span>
                <span class="info-value">{{ selectedRow.billNumber }}</span>
              </div>
            </el-col>
            <el-col :span="8">
              <div class="info-item" style="margin: 5px 0">
                <span class="info-label">部件名称:</span>
                <span class="info-value">{{ selectedRow.partName }}</span>
              </div>
            </el-col>
            <el-col :span="8">
              <div class="info-item" style="margin: 5px 0">
                <span class="info-label">协作车间:</span>
                <span class="info-value">{{
                  selectedRow.collabWorkshopId
                }}</span>
              </div>
            </el-col>
            <el-col :span="8">
              <div class="info-item" style="margin: 5px 0">
                <span class="info-label">出产车间:</span>
                <span class="info-value">{{
                  selectedRow.outputWorkshopId
                }}</span>
              </div></el-col
            >
            <el-col :span="8">
              <div class="info-item" style="margin: 5px 0">
                <el-button
                  type="primary"
                  style="width: 80px"
                  size="small"
                  @click="handleExport"
                  >导出</el-button
                >
              </div>
            </el-col>
          </el-row>
        </div>

        <!--tab切换-->
        <div
          style="
            display: flex;
            align-items: center;
            margin-bottom: 4px;
            margin-top: 8px;
          "
        >
          <div
            v-for="item in dialogTabList"
            :key="item.value"
            class="tab-item"
            :class="{ active: activeOaDialogTab === item.value }"
            @click="handleOaTabChange(item.value)"
          >
            {{ item.name }}
          </div>
        </div>

        <div class="tab-content-wrapper change-record-container">
          <div class="table-wrapper">
            <!-- 工艺更改 -->
            <CustomTableN
              v-if="activeOaDialogTab == 'process'"
              :data="processChangesData"
              :columns="processColumns"
              :height="'60vh'"
              :show-selection="false"
              :border="true"
              :stripe="true"
              :highlight-current-row="true"
              v-loading="loading.process"
            />
            <!-- 设计更改 -->
            <CustomTableN
              v-if="activeOaDialogTab == 'design'"
              :data="designChangesData"
              :columns="designColumns"
              :height="'60vh'"
              :show-selection="false"
              :border="true"
              :stripe="true"
              :highlight-current-row="true"
              v-loading="loading.design"
            />
            <!-- 材料代用 -->
            <CustomTableN
              v-if="activeOaDialogTab == 'material'"
              :data="materialSubstitutionData"
              :columns="materialColumns"
              :height="'60vh'"
              :show-selection="false"
              :border="true"
              :stripe="true"
              :highlight-current-row="true"
              v-loading="loading.material"
            />
            <!-- NCR -->
            <CustomTableN
              v-if="activeOaDialogTab == 'ncr'"
              :data="ncrData"
              :columns="ncrColumns"
              :height="'60vh'"
              :show-selection="false"
              :border="true"
              :stripe="true"
              :highlight-current-row="true"
              v-loading="loading.ncr"
            />
            <!-- 辅机设计更改 -->
            <CustomTableN
              v-if="activeOaDialogTab == 'auxiliary'"
              :data="auxiliaryMachineData"
              :columns="auxiliaryColumns"
              :height="'60vh'"
              :show-selection="false"
              :border="true"
              :stripe="true"
              :highlight-current-row="true"
              v-loading="loading.auxiliary"
            />
          </div>
        </div>
      </el-dialog>
      <!-- X-6登记弹窗 -->
      <el-dialog
        title="X-6登记"
        v-model="x6DialogVisible"
        width="400px"
        :close-on-click-modal="false"
        :append-to-body="true"
        custom-class="remark-dialog"
        destroy-on-close
        top="33vh"
        :modal-class="'light-modal'"
      >
        <div class="remark-content">
          <el-form :model="x6Form" label-position="top" class="remark-form">
            <el-form-item label="登记数量" class="remark-form-item">
              <el-input-number
                v-model="x6Form.registeredQuantity"
                class="remark-input"
              ></el-input-number>
            </el-form-item>
          </el-form>
        </div>

        <template #footer>
          <div class="dialog-footer">
            <el-button
              @click="
                x6DialogVisible = false;
                x6Form.registeredQuantity = 0;
              "
              class="dialog-btn cancel-btn"
              >取 消</el-button
            >
            <el-button
              type="primary"
              @click="confirmX6Registration"
              class="dialog-btn confirm-btn"
              >确 定</el-button
            >
          </div>
        </template>
      </el-dialog>

      <!-- 6-X登记弹窗 -->
      <el-dialog
        title="6-X登记"
        v-model="x6xDialogVisible"
        width="400px"
        :close-on-click-modal="false"
        :append-to-body="true"
        custom-class="remark-dialog"
        destroy-on-close
        top="33vh"
        :modal-class="'light-modal'"
      >
        <div class="remark-content">
          <el-form :model="x6xForm" label-position="top" class="remark-form">
            <el-form-item label="登记数量" class="remark-form-item">
              <el-input-number
                v-model="x6xForm.outQuantity"
                class="remark-input"
              ></el-input-number>
            </el-form-item>
          </el-form>
        </div>

        <template #footer>
          <div class="dialog-footer">
            <el-button
              @click="x6xDialogVisible = false"
              class="dialog-btn cancel-btn"
              >取 消</el-button
            >
            <el-button
              type="primary"
              @click="confirm6xRegistration"
              class="dialog-btn confirm-btn"
              >确 定</el-button
            >
          </div>
        </template>
      </el-dialog>

      <!-- 清单信息弹窗 -->
      <el-dialog
        title="清单信息"
        v-model="billNumberVisable"
        width="80%"
        :close-on-click-modal="false"
        :append-to-body="true"
        custom-class="remark-dialog"
        destroy-on-close
        :modal="true"
        style="background-color: #1d1e1f"
        :modal-class="'light-modal'"
      >
        <div class="remark-content">
          <!-- 清单列表 -->
          <CustomTableN
            :data="billNumberList"
            :columns="billNumberColumns"
            :height="'60vh'"
            :show-selection="false"
            :border="true"
            :stripe="true"
            :highlight-current-row="true"
          />
        </div>

        <template #footer>
          <div class="dialog-footer">
            <el-button @click="closeBillNumber" class="dialog-btn cancel-btn"
              >关 闭</el-button
            >
          </div>
        </template>
      </el-dialog>
    </div>
  </div>
</template>

<script setup>
import {
  ref,
  reactive,
  computed,
  onMounted,
  getCurrentInstance,
  nextTick,
} from "vue";
// import CustomTable from "@/components/CustomTable/index.vue";
import CustomTableN from "@/views/productionplan/teamhomeworkplan/CustomTableN.vue";
import CustomTable from "@/views/taskExecution/reportingWorkInspection/CustomTable.vue";
import PageHeader from "@/components/PageHeader/index.vue";
import GridLayout from "@/components/GridLayout/index.vue";
import ProgressBar from "@/components/ProgressBar/index.vue";
import {
  lcbQueryList,
  lcbUpdate,
  lsQueryList,
  lsRegistration,
  syncFromSapGyData,
  listOaViewProcessChanges,
  listOaViewDesignChanges,
  listOaViewMaterialSubstitution,
  listOaViewNcrBill,
  listOaViewAuxiliaryMachineChanges,
  saveOrUpdate,
  getIsSyncSuess,
  importBsyncFromGyData,
  syncScheduling,
  queryBillNumberList,
  MaterialCollectList,
  MaterialCollectListB,
  batchMaterialCollectRegister,
  exportOaViewList,
} from "@/api/materials/materialScheduli";
import dayjs from "dayjs";
import useUserStore from "@/store/modules/user";
import { ElMessage } from "element-plus";
import axios from "axios";
// 获取当前实例
const { proxy } = getCurrentInstance();

// 响应式数据
const activeTab = ref("plan");
const registrationTab = ref("x6");
const selectedPlan = ref(null);
const selectedRow = ref(null);
const tab2Position = ref("left");
const showRightPanel = ref(false);
const showGridIcon = ref(false);
const materialScheduleRightPanelWidth = ref("materialScheduleRightPanelWidth");
const currentSearchText = ref("");
const showDispatched = ref(false);
const progressBar = ref(null);

// 表格数据
const planData = ref([]);
const x6Data = ref([]);
const x6xData = ref([]);

// 批量登记选项卡相关数据
// 是否收起左侧面板
const isLeftPanelCollapsed = ref(false);
// A2区域列表
const materialBillRef = ref(null);
// A2列
const materialBillColumns = ref([
  {
    label: "行号",
    prop: "id",
    width: 73,
    fixed: "left",
    slot: "id",
    align: "center",
  },
  {
    label: "项目信息",
    prop: "projectInfo",
    slot: "projectInfo",
    width: 160,
    fixed: "left",
  },
  {
    label: "件号",
    prop: "partNo",
    width: 90,
    fixed: "left",
  },
  {
    label: "零件名称",
    prop: "partDescript",
    width: 140,
  },
  {
    label: "图号",
    prop: "drawNo",
    slot: "drawNo",
    width: 160,
  },
  {
    label: "物料信息",
    prop: "materialInformation",
    width: 160,
  },
  {
    label: "数量",
    prop: "quant",
    width: 120,
  },
  {
    label: "材质规格",
    prop: "czgg",
    slot: "czgg",
    width: 140,
  },
  {
    label: "工艺路线",
    prop: "procRoute",
    width: 120,
  },
  {
    label: "备注",
    prop: "remarks",
  },
  {
    label: "SAP物料号",
    prop: "matCode",
  },
  {
    label: "SAP物料号（代用后）",
    prop: "subMatCode",
  },
  {
    label: "是否完全匹配",
    prop: "isMatch",
    slot: "isMatch",
  },
  {
    label: "待匹配数",
    prop: "toMatchQuant",
  },
  {
    label: "OA单号",
    prop: "oaNum",
  },
  {
    label: "状态",
    prop: "status",
    slot: "state",
    visible: false,
  },
  {
    label: "单据号",
    prop: "scanCodeNum",
    visible: false,
  },
]);
// A2表格数据
const materialBillTable = ref([]);
// B2区域列表
const materialListRef = ref(null);
// B2列
const materialListColumns = ref([
  {
    label: "行号",
    prop: "rowNum",
    width: 73,
    fixed: "left",
    visible: false,
  },
  {
    label: "项目信息",
    prop: "projectInfo",
    slot: "projectInfo",
    width: 155,
    fixed: "left",
  },
  {
    label: "图号",
    prop: "drawNo",
    width: 155,
    fixed: "left",
  },
  {
    label: "物料信息",
    prop: "materialInformation",
    width: 140,
  },
  {
    label: "型号规格",
    prop: "xhgg",
    slot: "xhgg",
    width: 150,
  },
  {
    label: "本次登记数",
    prop: "thisRegistedQuant",
    slot: "thisRegistedQuant",
    width: 130,
  },
  {
    label: "建账数量",
    prop: "buildQuant ",
    width: 115,
  },
  {
    label: "已登记数",
    prop: "registedQuant",
    width: 115,
  },
  {
    label: "已匹配登记数",
    prop: "matchRegistedQuant",
    width: 135,
  },
  {
    label: "最大可登记数",
    prop: "maxRegistedQuant",
    width: 135,
  },
  {
    label: "工艺备注",
    prop: "procNote",
  },
  {
    label: "关联单据",
    prop: "scanCodeNum",
    width: 130,
  },
]);
// B2区域列表数据
const materialListTable = ref([]);

// OA更改记录数据
const processChangesData = ref([]);
const designChangesData = ref([]);
const materialSubstitutionData = ref([]);
const ncrData = ref([]);
const auxiliaryMachineData = ref([]);

// 其他数据
const isLoading = ref(false);

// 弹窗相关
const oaDialogVisible = ref(false);
const activeOaDialogTab = ref("process");
const x6DialogVisible = ref(false);
const x6xDialogVisible = ref(false);
const loading = reactive({
  process: false,
  design: false,
  material: false,
  ncr: false,
  auxiliary: false,
});

// 表单数据
const x6Form = reactive({
  id: "",
  registeredQuantity: 0,
  totalQuantity: 0,
});

const x6xForm = reactive({
  id: "",
  outQuantity: 0,
  inQuantity: 0,
  totalQuantity: 0,
});

// 标签页配置
const tabList = ref([
  { name: "协作需求计划", value: "plan" },
  { name: "建账登记", value: "registration" },
  { name: "批量登记", value: "batchRegistration" },
]);

const dialogTabList = ref([
  { name: "工艺更改", value: "process" },
  { name: "设计更改", value: "design" },
  { name: "材料代用", value: "material" },
  { name: "NCR", value: "ncr" },
  { name: "辅机设计更改", value: "auxiliary" },
]);

const componentStatus = ref(0);
const oaViewData = reactive({
  processChanges: [],
  designChanges: [],
  materialSubstitution: [],
  ncrBill: [],
  auxiliaryMachineChanges: [],
});

// 工艺更改表格列配置
const processColumns = ref([
  {
    label: "通知书编号",
    prop: "notificationNum",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "标题",
    prop: "title",
    width: 180,
    sortable: true,
    filterable: true,
  },
  {
    label: "更改原因",
    prop: "changeReason",
    width: 200,
    sortable: true,
    filterable: true,
  },
  {
    label: "零件图号",
    prop: "partId",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "零件名称",
    prop: "partName",
    width: 150,
    sortable: true,
    filterable: true,
  },
  {
    label: "部件名称",
    prop: "componentName",
    width: 150,
    sortable: true,
    filterable: true,
  },
  {
    label: "更改前工艺文件",
    prop: "processDocumentsBefore",
    width: 180,
    sortable: true,
    filterable: true,
  },
  {
    label: "更改后工艺文件",
    prop: "processDocumentsAfter",
    width: 400,
    sortable: true,
    filterable: true,
  },
  {
    label: "整改方法",
    prop: "rectificationMethods",
    width: 180,
    sortable: true,
    filterable: true,
  },
  {
    label: "编制人",
    prop: "prepared",
    width: 100,
    sortable: true,
    filterable: true,
  },
  {
    label: "创建日期",
    prop: "createDate",
    width: 120,
    sortable: true,
    filterable: true,
  },
  // { label: "流程状态", prop: "processStatus", width: 120 },
]);

// 设计更改表格列配置
const designColumns = ref([
  {
    label: "更改单号",
    prop: "productCode",
    width: 200,
    sortable: true,
    filterable: true,
  },
  {
    label: "标题",
    prop: "title",
    width: 180,
    sortable: true,
    filterable: true,
  },
  {
    label: "图号",
    prop: "drawNum",
    width: 200,
    sortable: true,
    filterable: true,
  },
  {
    label: "工程名称及令号",
    prop: "projectNameAndOrderNumber",
    width: 200,
    sortable: true,
    filterable: true,
  },
  {
    label: "设计者名称",
    prop: "designerName",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "有关分厂",
    prop: "regardingFactory",
    width: 200,
    sortable: true,
    filterable: true,
  },
  {
    label: "零件清单号",
    prop: "qdhSelect",
    width: 200,
    sortable: true,
    filterable: true,
  },
  {
    label: "创建日期",
    prop: "createDate",
    width: 200,
    sortable: true,
    filterable: true,
  },
  {
    label: "归档日期",
    prop: "filingDate",
    width: 200,
    sortable: true,
    filterable: true,
  },
  // { label: "流程状态", prop: "processStatus", width: 120 },
]);

// 材料代用表格列配置
const materialColumns = ref([
  {
    label: "代用单号",
    prop: "orderNum",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "项目名称",
    prop: "projectName",
    width: 180,
    sortable: true,
    filterable: true,
  },
  {
    label: "令号",
    prop: "productCode",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "被代替物料",
    prop: "replacedMaterial",
    width: 180,
    sortable: true,
    filterable: true,
  },
  {
    label: "替代物料",
    prop: "alternativeMaterial",
    width: 180,
    sortable: true,
    filterable: true,
  },
  {
    label: "代用数量",
    prop: "substituteQuantity",
    width: 100,
    sortable: true,
    filterable: true,
  },
  {
    label: "被代用部件名称",
    prop: "substituteComponentName",
    width: 180,
    sortable: true,
    filterable: true,
  },
  {
    label: "子工单部件名称",
    prop: "subworkOrderComponentName",
    width: 180,
    sortable: true,
    filterable: true,
  },
  {
    label: "原定额需求",
    prop: "originalQuotaDemand",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "车间",
    prop: "workshop",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "创建日期",
    prop: "createDate",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "归档日期",
    prop: "filingDate",
    width: 120,
    sortable: true,
    filterable: true,
  },
  // { label: "流程状态", prop: "processStatus", width: 120 },
]);

// NCR表格列配置
const ncrColumns = ref([
  {
    label: "编号",
    prop: "processId",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "标题",
    prop: "title",
    width: 180,
    sortable: true,
    filterable: true,
  },
  {
    label: "订货号",
    prop: "productCode",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "产品名称",
    prop: "productName",
    width: 150,
    sortable: true,
    filterable: true,
  },
  {
    label: "零件图号",
    prop: "partId",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "零件名称",
    prop: "partName",
    width: 150,
    sortable: true,
    filterable: true,
  },
  {
    label: "责任单位",
    prop: "businessUnit",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "不合格工序",
    prop: "unqualifiedProcess",
    width: 150,
    sortable: true,
    filterable: true,
  },
  {
    label: "不合格项原因分析",
    prop: "unqualifiedCauseAnalysis",
    width: 200,
    sortable: true,
    filterable: true,
  },
  {
    label: "创建日期",
    prop: "createDate",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "归档日期",
    prop: "filingDate",
    width: 120,
    sortable: true,
    filterable: true,
  },
  // { label: "流程状态", prop: "processStatus", width: 120 },
]);

// 辅机设计更改表格列配置
const auxiliaryColumns = ref([
  {
    label: "流程编号",
    prop: "processId",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "标题",
    prop: "title",
    width: 180,
    sortable: true,
    filterable: true,
  },
  {
    label: "图号",
    prop: "drawNum",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "令号选择",
    prop: "productCode",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "令号输入",
    prop: "productInput",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "清单号选择",
    prop: "qdhSelect",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "清单号输入",
    prop: "qdhInput",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "创建日期",
    prop: "createDate",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "归档日期",
    prop: "filingDate",
    width: 120,
    sortable: true,
    filterable: true,
  },
  { label: "管一分厂", prop: "guanyiFactory", width: 120 },
  { label: "管二分厂", prop: "guanerFactory", width: 120 },
  { label: "机加分厂", prop: "jijiaFactory", width: 120 },
  { label: "联箱分厂", prop: "lianxiangFactory", width: 120 },
  { label: "轻容分厂", prop: "qingrongFactory", width: 120 },
  { label: "燃烧器分厂", prop: "raoshaoqiFactory", width: 120 },
  { label: "水冷壁分厂", prop: "shuilengbiFactory", width: 120 },
  { label: "重容分厂", prop: "zhongrongFactory", width: 120 },
  { label: "生产处", prop: "productionDepartment", width: 120 },
  { label: "采购处", prop: "purchaseDepartment", width: 120 },
  { label: "质检处", prop: "qualityDepartment", width: 120 },
]);

const billNumberColumns = ref([
  { label: "序号", prop: "seguenceNo", width: 80 },
  {
    label: "图号",
    prop: "drawNo",
    width: 140,
    sortable: true,
    filterable: true,
  },
  {
    label: "件号",
    prop: "partNo",
    width: 110,
    sortable: true,
    filterable: true,
  },
  {
    label: "零件名称",
    prop: "partDescript",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "部件牌号",
    prop: "matDesignat",
    width: 120,
    sortable: true,
    filterable: true,
  },
  { label: "数量", prop: "quant", width: 80, sortable: true, filterable: true },
  { label: "单重", prop: "singlWt", width: 100 },
  { label: "总重", prop: "totalWt", width: 100 },
  {
    label: "设计备注",
    prop: "designNote",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "剖面尺寸",
    prop: "sectSize",
    width: 120,
    sortable: true,
    filterable: true,
  },
  { label: "消耗定额", prop: "consumeWt", width: 100 },
  {
    label: "毛坯种类",
    prop: "roughType",
    width: 100,
    sortable: true,
    filterable: true,
  },
  { label: "工艺路线解析（ERP相关）", prop: "procSpare1", width: 200 },
  {
    label: "工艺备注",
    prop: "procNote",
    width: 200,
    sortable: true,
    filterable: true,
  },
  { label: "清单号", prop: "partListNo", width: 140 },
  // { label: "排序号", prop: "listNo", width: 120, visible: false },
]);

// 计算属性
const planColumns = computed(() => {
  return [
    {
      prop: "index",
      label: "序",
      width: 50,
      formatter: (row, column, cellValue, rowwIndex) => rowwIndex + 1,
    },
    {
      label: "排序码",
      prop: "sortCode",
      align: "center",
      width: 80,
      formatter: (row) => {
        return `<button class="priority-button" style="border-radius: 3px;">${
          row.sortCode || "3"
        }</button>`;
      },
      events: {
        click: (row, column, cell, event) => {
          if (event.target.classList.contains("priority-button")) {
            handleSortCode(row);
          }
        },
      },
    },
    {
      label: "令号",
      prop: "orderNumber",
      width: 150,
      sortable: true,
      filterable: true,
    },
    {
      label: "清单号",
      prop: "billNumber",
      width: 150,
      readonly: true,
      sortable: true,
      filterable: true,
    },
    {
      label: "部件名称",
      prop: "componentName",
      width: 200,
      readonly: true,
      sortable: true,
      filterable: true,
    },
    {
      label: "项目名称",
      prop: "projectName",
      width: 120,
      readonly: true,
      sortable: true,
      filterable: true,
      contentMode: "ellipsis",
    },
    {
      label: "协作考核",
      prop: "collabDate",
      width: 100,
      readonly: true,
      sortable: true,
      filterable: true,
    },
    {
      label: "出产车间",
      prop: "outputWorkshopId",
      width: 60,
      readonly: true,
      sortable: true,
      filterable: true,
    },
    {
      label: "6车间产月",
      prop: "wsOutputTime",
      width: 60,
      readonly: true,
      sortable: true,
      filterable: true,
      formatter: (row) => {
        if (row.wsOutputTime) {
          const date = new Date(row.wsOutputTime);
          return date.getMonth() + 1;
        }
        return "";
      },
    },
    {
      label: "协作车间",
      prop: "collabWorkshopId",
      width: 100,
      readonly: true,
      sortable: true,
      filterable: true,
    },
    {
      label: "进度",
      prop: "progress",
      width: 100,
      readonly: true,
      sortable: true,
      filterable: true,
    },
    {
      label: "备注",
      prop: "remark",
      width: 150,
      editable: true,
      sortable: true,
      filterable: true,
    },
    {
      label: "6-X通知",
      prop: "noticeSum",
      width: 100,
      readonly: true,
      sortable: true,
      filterable: true,
    },
    {
      label: "状态",
      prop: "sapStatus",
      width: 100,
      readonly: true,
      sortable: true,
      filterable: true,
    },
    {
      label: "SAP同步提示",
      prop: "sapSyncStatus",
      width: 150,
      readonly: true,
      sortable: true,
      filterable: true,
    },
    {
      label: "SAP生产订单号",
      prop: "sapOrderNum",
      width: 150,
      readonly: true,
      sortable: true,
      filterable: true,
    },
    {
      label: "更改记录",
      prop: "updateLog",
      width: 100,
      align: "center",
      slot: "updateLogOperation",
    },
  ];
});

const x6Columns = computed(() => {
  return [
    {
      label: "排序码",
      prop: "sortCode",
      slot: "sortCode",
      align: "center",
      width: 100,
      fixed: "left",
    },
    {
      label: "登记操作",
      prop: "registrationOperation",
      width: 120,
      align: "center",
      slot: "registrationOperation",
      fixed: "left",
    },
    {
      label: "图号",
      prop: "drawingNumber",
      slot: "drawingNumber",
      width: 150,
      align: "left",
      sortable: true,
      filterable: true,
      fixed: "left",
    },
    {
      label: "件号",
      prop: "partNumber",
      width: 120,
      align: "left",
      sortable: true,
      filterable: true,
      fixed: "left",
    },
    {
      label: "零组件名称",
      prop: "partName",
      width: 200,
      align: "left",
      sortable: true,
      filterable: true,
      fixed: "left",
    },
    {
      label: "材质",
      prop: "modelCode",
      width: 120,
      align: "left",
      sortable: true,
      filterable: true,
    },
    {
      label: "数量",
      prop: "requiredQuantity",
      width: 120,
      align: "center",
      sortable: true,
      filterable: true,
    },
    {
      label: "工艺路线",
      prop: "processRoute",
      width: 200,
      align: "left",
      sortable: true,
      filterable: true,
    },
    // 来料时间
    {
      label: "工艺备注",
      prop: "processNotes",
      width: 200,
      align: "left",
      sortable: true,
      filterable: true,
    },
    {
      label: "调度员备注",
      prop: "remark",
      width: 200,
      align: "left",
      sortable: true,
      filterable: true,
      slot: "editable",
    },
    {
      label: "登记人",
      prop: "registrant",
      width: 150,
      align: "center",
      sortable: true,
      filterable: true,
    },
    {
      label: "登记时间",
      prop: "registrationTime",
      width: 200,
      align: "center",
      sortable: true,
      filterable: true,
      slot: "registrationTime",
    },
    {
      label: "计划员通知时间",
      prop: "plannerNotifyTime",
      width: 250,
      align: "center",
      sortable: true,
      filterable: true,
      slot: "plannerNotifyTime",
    },
    {
      label: "计划员入场需求时间",
      prop: "plannerArrivalTime",
      width: 250,
      align: "center",
      sortable: true,
      filterable: true,
      slot: "plannerArrivalTime",
    },

    {
      label: "规格",
      prop: "specification",
      width: 120,
      align: "left",
      sortable: true,
      filterable: true,
    },

    {
      label: "状态",
      prop: "schedulingStatus",
      slot: "schedulingStatus",
      width: 120,
      align: "center",
      sortable: true,
      filterable: true,
    },

    {
      label: "协作车间",
      prop: "marineWs",
      width: 200,
      align: "left",
      sortable: true,
      filterable: true,
    },
    {
      label: "上级组件",
      prop: "parentComponent",
      width: 200,
      align: "left",
      sortable: true,
      filterable: true,
    },
    {
      label: "组件排产开始时间",
      prop: "productionStartTime",
      width: 250,
      align: "center",
      sortable: true,
      filterable: true,
      slot: "productionStartTime",
    },
    {
      label: "调度员自定义需求日期",
      prop: "schedulerRequireDate",
      slot: "schedulerRequireDate",
      width: 250,
      align: "center",
      sortable: true,
      filterable: true,
      editable: true,
      inputType: "date",
    },

    {
      label: "装送单号",
      prop: "deliveryNote",
      width: 200,
      align: "left",
      sortable: true,
      filterable: true,
      slot: "editable",
    },
    {
      label: "已登记数量", // x-6 回港数量
      prop: "registeredInPortQty",
      width: 200,
      align: "center",
      sortable: true,
      filterable: true,
    },

    {
      label: "SAP物料代码",
      prop: "sapMaterialCode",
      slot: "sapMaterialCode",
      width: 250,
      align: "left",
      sortable: true,
      filterable: true,
    },
    {
      label: "前工序",
      prop: "fontProcIid",
      width: 150,
      align: "left",
      sortable: true,
      filterable: true,
    },
    {
      label: "前工序描述",
      prop: "fontProcDesc",
      width: 250,
      align: "left",
      sortable: true,
      filterable: true,
    },
    {
      label: "返回工序",
      prop: "afterProcAbbrev",
      width: 200,
      align: "left",
      sortable: true,
      filterable: true,
    },
    {
      label: "后工序描述",
      prop: "afterProcDesc",
      width: 250,
      align: "left",
      sortable: true,
      filterable: true,
    },
    {
      label: "SAP同步提示",
      prop: "sapSyncStatus",
      width: 250,
      align: "left",
      sortable: true,
      filterable: true,
    },
  ];
});

const x6xColumns = computed(() => {
  return [
    {
      label: "排序码",
      prop: "sortCode",
      slot: "sortCode",
      align: "center",
      width: 100,
      fixed: "left",
    },
    {
      label: "登记操作",
      prop: "registrationOperation",
      width: 150,
      align: "center",
      slot: "registrationOperation",
      fixed: "left",
    },
    {
      label: "图号",
      prop: "drawingNumber",
      slot: "drawingNumber",
      width: 120,
      align: "left",
      sortable: true,
      filterable: true,
      fixed: "left",
    },
    {
      label: "件号",
      prop: "partNumber",
      width: 120,
      align: "left",
      sortable: true,
      filterable: true,
      fixed: "left",
    },
    {
      label: "零组件名称",
      prop: "partName",
      width: 250,
      align: "left",
      sortable: true,
      filterable: true,
      fixed: "left",
    },
    {
      label: "材质",
      prop: "modelCode",
      width: 120,
      align: "left",
      sortable: true,
      filterable: true,
    },
    {
      label: "总数量",
      prop: "requiredQuantity",
      width: 150,
      align: "center",
      sortable: true,
      filterable: true,
    },
    {
      label: "工艺路线",
      prop: "processRoute",
      width: 200,
      align: "left",
      sortable: true,
      filterable: true,
    },
    // 来料时间
    {
      label: "工艺备注",
      prop: "processNotes",
      width: 200,
      align: "left",
      sortable: true,
      filterable: true,
    },
    {
      label: "调度员备注",
      prop: "remark",
      width: 200,
      align: "left",
      sortable: true,
      filterable: true,
      slot: "editable",
    },
    {
      label: "登记人",
      prop: "registrant",
      width: 200,
      align: "center",
      sortable: true,
      filterable: true,
    },
    {
      label: "登记时间",
      prop: "registrationTime",
      width: 200,
      align: "center",
      sortable: true,
      filterable: true,
      slot: "registrationTime",
    },
    {
      label: "计划员通知时间",
      prop: "plannerNotifyTime",
      width: 200,
      align: "center",
      sortable: true,
      filterable: true,
      slot: "plannerNotifyTime",
    },
    {
      label: "计划员需求时间",
      prop: "plannerRequireTime",
      width: 260,
      align: "center",
      sortable: true,
      filterable: true,
      slot: "plannerRequireTime",
    },

    {
      label: "规格",
      prop: "specification",
      width: 120,
      align: "left",
      sortable: true,
      filterable: true,
    },

    {
      label: "状态",
      prop: "schedulingStatus",
      slot: "schedulingStatus",
      width: 150,
      align: "center",
      sortable: true,
      filterable: true,
    },

    {
      label: "协作车间",
      prop: "marineWs",
      width: 200,
      align: "left",
      sortable: true,
      filterable: true,
    },

    {
      label: "调度员需求日期",
      prop: "schedulerRequireDate",
      slot: "schedulerRequireDate",
      width: 260,
      align: "center",
      sortable: true,
      filterable: true,
    },

    {
      label: "已登记",
      prop: "registeredOutPortQty", // 6-x 出港数量
      width: 200,
      align: "center",
      sortable: true,
      filterable: true,
    },

    {
      label: "前工序",
      prop: "fontProcIid",
      width: 200,
      align: "left",
      sortable: true,
      filterable: true,
    },
    {
      label: "前工序描述",
      prop: "fontProcDesc",
      width: 200,
      align: "left",
      sortable: true,
      filterable: true,
    },
    {
      label: "返回工序",
      prop: "afterProcAbbrev",
      width: 200,
      align: "left",
      sortable: true,
      filterable: true,
    },
    {
      label: "后工序描述",
      prop: "afterProcDesc",
      width: 200,
      align: "left",
      sortable: true,
      filterable: true,
    },
    {
      label: "SAP同步提示",
      prop: "sapSyncStatus",
      width: 250,
      align: "left",
      sortable: true,
      filterable: true,
    },
  ];
});

const pageHeaderRef = ref(null);
const planTableRef = ref(null);
const x6TableRef = ref(null);
const x6xTableRef = ref(null);

const formatTime = (time, type) => {
  if (time) {
    const date = new Date(time);
    const year = date.getFullYear().toString().substring(2);
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const day = date.getDate().toString().padStart(2, "0");
    const hours = date.getHours().toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");
    const seconds = date.getSeconds().toString().padStart(2, "0");
    if (type == 1) {
      return `${year}${month}${day}`;
    } else {
      return `${year}${month}${day} ${hours}${minutes}${seconds}`;
    }
  }
  return "";
};

// 方法定义
const handleSync = async () => {
  try {
    progressBar.value?.start();
    if (activeTab.value == "plan") {
      const now = new Date();
      const year = now.getFullYear();
      const month = (now.getMonth() + 1).toString().padStart(2, "0");
      const planDate = `${year}${month}`;

      const response = await syncFromSapGyData(planDate);
      if (response && response.code === 200) {
        proxy.$message.success("同步正在执行中");
        startPolling();
      } else {
        proxy.$message.error(response?.msg || "同步失败");
      }
    } else {
      const data = {
        billNumber: selectedPlan.value.billNumber,
      };
      const res = await importBsyncFromGyData(data);
      if (res && res.code === 200) {
        proxy.$message.success("同步正在执行中");
        loadDetailData(
          selectedPlan.value.billNumber,
          selectedPlan.value.orderNumber
        );
      } else {
        proxy.$message.error(res?.msg || "同步失败");
      }
    }
  } catch (error) {
    proxy.$message.error("同步失败：" + error.message);
  } finally {
    progressBar.value?.complete();
  }
};

const startPolling = () => {
  let elapsedTime = 0;
  const maxDuration = 30000; // 30秒超时（单位：毫秒）
  const interval = 3000; // 3秒间隔（单位：毫秒）

  const timer = setInterval(async () => {
    try {
      const result = await getIsSyncSuess();
      console.log(`接口返回结果: ${result}`);

      if (result.code == 200 && result.data == "OK") {
        clearInterval(timer);
        console.log("任务完成，定时任务取消");
        proxy.$message.success("同步完成");
        loadRegistrationData();
      } else {
        elapsedTime += interval;
        if (elapsedTime >= maxDuration) {
          clearInterval(timer);
          console.log("30秒超时，定时任务取消");
        }
      }
    } catch (error) {
      console.error("接口调用失败:", error);
      clearInterval(timer);
    }
  }, interval);
};

const changeVideo = () => {
  loadDetailData(selectedPlan.value.billNumber, selectedPlan.value.orderNumber);
};

const handleSearch = async (value) => {
  currentSearchText.value = value || "";
  if (activeTab.value === "plan") {
    planTableRef.value?.clearAll();
    await loadRegistrationData();
  } else {
    // x6TableRef.value?.clearAll();
    // x6xTableRef.value?.clearAll();
    loadDetailData(
      selectedPlan.value.billNumber,
      selectedPlan.value.orderNumber
    );
  }
};

const handleClear = async () => {
  currentSearchText.value = "";
  pageHeaderRef.value.clearSearchInput();
  if (activeTab.value === "plan") {
    planTableRef.value?.clearAll();
    await loadRegistrationData();
  } else {
    // x6TableRef.value?.clearAll();
    // x6xTableRef.value?.clearAll();
    loadDetailData(
      selectedPlan.value.billNumber,
      selectedPlan.value.orderNumber
    );
  }
};

const handleRefresh = async () => {
  if (activeTab.value === "plan") {
    planTableRef.value?.clearAll();
    await loadRegistrationData();
  } else {
    // x6TableRef.value?.clearAll();
    // x6xTableRef.value?.clearAll();
    loadDetailData(
      selectedPlan.value.billNumber,
      selectedPlan.value.orderNumber
    );
  }
};

const loadRegistrationData = async () => {
  try {
    isLoading.value = true;
    progressBar.value?.start();
    const planParams = {
      searchValue: currentSearchText.value || "",
      pageNum: 1,
      pageSize: 100,
      pageStatus: "1",
      isShowHistory: showDispatched.value === true ? 0 : 1,
    };
    const planResponse = await lcbQueryList(planParams);
    if (planResponse && planResponse.code === 200) {
      planData.value = planResponse.data;
      if (planData.value.length > 0) {
        if (!selectedPlan.value || !selectedPlan.value.billNumber) {
          selectedPlan.value = planData.value[0];
        }
        if (selectedPlan.value?.wsOutputTime) {
          selectedPlan.value.wsOutputTime =
            new Date(selectedPlan.value?.wsOutputTime).getMonth() + 1;
        }
        nextTick(() => {
          if (planTableRef.value) {
            firstRowHighLight();
          }
        });
      }
    } else {
      console.error("获取计划数据失败:", planResponse);
      planData.value = [];
    }
  } catch (error) {
    proxy.$message.error("加载数据失败：" + error.message);
  } finally {
    isLoading.value = false;
    progressBar.value?.complete();
  }
};

const firstRowHighLight = () => {
  if (planTableRef.value && planData.value.length > 0) {
    if (selectedPlan.value) {
      const check = planData.value.findIndex(
        (ele) => ele.id == selectedPlan.value.id
      );
      if (check != -1) {
        planTableRef.value.setCurrentRow(planData.value[check]);
      } else {
        planTableRef.value.setCurrentRow(planData.value[0]);
      }
    } else {
      planTableRef.value.setCurrentRow(planData.value[0]);
    }
  }
};

const loadDetailData = async (billNumber, orderNumber) => {
  try {
    isLoading.value = true;
    progressBar.value?.start();
    x6Data.value = [];
    x6xData.value = [];
    const queryParams = {
      billNumber: billNumber || "",
      orderNumber: orderNumber || "",
      searchValue: currentSearchText.value || "",
      pageNum: 1,
      pageSize: 100,
      schedulingStatus: componentStatus.value,
      isShowHistory: showDispatched.value === true ? 0 : 1,
    };

    const response = await lsQueryList(queryParams);
    if (response && response.code === 200) {
      const responseData = response.data || response.rows || [];

      if (responseData.length > 0) {
        console.log("获取到的建账登记数据:", responseData);

        const filteredData = responseData.filter(
          (item) =>
            item.billNumber === billNumber || item.orderNumber === orderNumber
        );

        x6Data.value = filteredData.filter((item) => item.wsFlag === "X-6");
        x6xData.value = filteredData.filter((item) => item.wsFlag === "6-X");
      } else {
        console.log("未获取到建账登记数据");
        x6Data.value = [];
        x6xData.value = [];
      }
    } else {
      console.error("API返回错误:", response);
      x6Data.value = [];
      x6xData.value = [];
    }

    nextTick(() => {
      if (
        registrationTab.value == "x6" &&
        x6Data.value &&
        x6Data.value.length > 0
      ) {
        if (x6TableRef.value && x6TableRef.value.setCurrentRow) {
          x6TableRef.value.setCurrentRow(x6Data.value[0]);
        }
      } else if (
        registrationTab.value == "6x" &&
        x6xData.value &&
        x6xData.value.length > 0
      ) {
        if (x6xTableRef.value && x6xTableRef.value.setCurrentRow) {
          x6xTableRef.value.setCurrentRow(x6xData.value[0]);
        }
      }
    });
  } catch (error) {
    console.error("加载详细数据失败:", error);
    proxy.$message.error("加载数据失败：" + error.message);
  } finally {
    isLoading.value = false;
    progressBar.value?.complete();
  }
};

const confirmX6Registration = async () => {
  try {
    const registrationData = {
      id: x6Form.id,
      registeredQuantity: x6Form.registeredQuantity,
      billNumber: x6Form.billNumber,
      orderNumber: x6Form.orderNumber,
      masterIid: x6Form.masterIid,
      currentRegistrationQty: x6Form.registeredQuantity,
      registerType: "X-6",
    };

    const response = await lsRegistration(registrationData);
    if (response && response.code === 200) {
      proxy.$message.success("登记成功");
      x6DialogVisible.value = false;
      await loadDetailData(
        selectedPlan.value?.billNumber,
        selectedPlan.value?.orderNumber
      );
    } else {
      proxy.$message.error(response?.msg || "登记失败");
    }
  } catch (error) {
    proxy.$message.error("登记失败：" + error.message);
  }
};

const confirm6xRegistration = async () => {
  try {
    const registrationData = {
      id: x6xForm.id,
      outQuantity: x6xForm.outQuantity,
      billNumber: x6xForm.billNumber,
      orderNumber: x6xForm.orderNumber,
      masterIid: x6xForm.masterIid,
      currentRegistrationQty: x6xForm.outQuantity,
      registerType: "6-X",
      portFlag: "回港",
    };

    const response = await lsRegistration(registrationData);
    if (response && response.code === 200) {
      proxy.$message.success("登记成功");
      x6xDialogVisible.value = false;
      await loadDetailData(
        selectedPlan.value?.billNumber,
        selectedPlan.value?.orderNumber
      );
    } else {
      proxy.$message.error(response?.msg || "登记失败");
    }
  } catch (error) {
    proxy.$message.error("登记失败：" + error.message);
  }
};

const updateX66XData = async (params) => {
  try {
    const response = await saveOrUpdate(params);
    if (response.code === 200) {
      proxy.$message.success("更新成功");
      // loadDetailData(
      //   selectedPlan.value.billNumber,
      //   selectedPlan.value.orderNumber
      // );
    } else {
      proxy.$message.error(response.message || "更新失败");
    }
  } catch (error) {
    console.error("更新计划数据失败:", error);
    proxy.$message.error("更新失败");
  }
};

const updatePlanData = async (params) => {
  try {
    const response = await lcbUpdate(params);
    if (response.code === 200) {
      proxy.$message.success("更新成功");
      refreshData();
    } else {
      proxy.$message.error(response.message || "更新失败");
    }
  } catch (error) {
    console.error("更新计划数据失败:", error);
    proxy.$message.error("更新失败");
  }
};

const handlePlanCellUpdate = async (data) => {
  const { row, prop, oldValue, newValue } = data;
  row[prop] = newValue;
  await updatePlanData(row);
};

const handleX6CellUpdate = async (data) => {
  const { row, prop, oldValue, newValue } = data;
  row[prop] = newValue;
  console.log(newValue, row[prop], "22222222");
  await updateX66XData(row);
};

const handle6XCellUpdate = async (data) => {
  const { row, prop, oldValue, newValue } = data;
  row[prop] = newValue;
  console.log(newValue, row[prop], "1111111111111");
  await updateX66XData(row);
};

const handleIconClick = (icon) => {
  if (icon === "refresh") {
    handleRefresh();
  }
};

const handlePanelToggle = (isOpen) => {
  showRightPanel.value = isOpen;
};

const changeActiveTab = (tab) => {
  activeTab.value = tab;
  if (tab == "plan") {
    planTableRef.value?.clearAll();
    loadRegistrationData();
  } else if (tab == "registration") {
    registrationTab.value = "x6";
    if (selectedPlan.value.billNumber && selectedPlan.value.orderNumber) {
      //x6TableRef.value?.clearAll();
      loadDetailData(
        selectedPlan.value.billNumber,
        selectedPlan.value.orderNumber
      );
    }
  } else {
    // 切换到批量登记面板
  }
};

const exportFile = async () => {
  try {
    // progressBarRef.value?.start();
    if (activeTab.value === "plan") {
      const params = {
        searchValue: currentSearchText.value,
        pageStatus: "1",
      };
      proxy.download(
        "/workshop/material/logisticsCollabPlan/exportList",
        {
          ...params,
        },
        `${new Date().getTime()}.xlsx`
      );
    } else if (activeTab.value === "registration") {
      if (!selectedPlan.value) {
        proxy.$message.warning("请先选择一个需求计划");
        return;
      }
      const params = {
        billNumber: selectedPlan.value.billNumber || "",
        orderNumber: selectedPlan.value.orderNumber || "",
        wsFlag: registrationTab.value === "x6" ? "X-6" : "6-X",
      };
      proxy.download(
        "/workshop/material/logisticsScheduling/exportList",
        {
          ...params,
        },
        `${new Date().getTime()}.xlsx`
      );
    }
  } catch (error) {
    console.error("导出失败:", error);
    proxy.$message.error("导出失败：" + error.message);
  } finally {
    // progressBarRef.value?.complete();
  }
};

// 点击变更界面导出按钮响应的事件
const handleExport = async () => {
  try {
    let params = {
      tabFlag: "",
      productCode: selectedRow.value.orderNumber,
      qdhSelect: selectedRow.value.billNumber,
    };
    let filename =
      selectedRow.value.orderNumber +
      "_" +
      selectedRow.value.billNumber +
      ".xlsx";
    if (activeOaDialogTab.value === "process") {
      params.tabFlag = "1";
    } else if (activeOaDialogTab.value === "design") {
      params.tabFlag = "2";
    } else if (activeOaDialogTab.value === "material") {
      params.tabFlag = "3";
    } else if (activeOaDialogTab.value === "ncr") {
      params.tabFlag = "4";
    } else if (activeOaDialogTab.value === "auxiliary") {
      params.tabFlag = "5";
    }

    const res = await exportOaViewList(params);
    // 创建 Blob 对象
    const blob = new Blob([res], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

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
    console.error("导出失败:", error);
    proxy.$message.error("导出失败：" + error.message);
  }
};

const handleX6RowClick = (row, column, event) => {
  console.log("X-6行点击事件", row);

  // if (column == 0 || column.property === "sortCode") {
  //   handleSortCode1(row);
  //   return;
  // }
};

const handleX6RowDblClick = (row) => {
  console.log("X-6行双击事件", row);
};

const handleX6Registration = (row) => {
  Object.assign(x6Form, {
    id: row.id,
    registeredQuantity: 0,
    totalQuantity: row.requiredQuantity || 0,
    billNumber: row.billNumber,
    orderNumber: row.orderNumber,
    masterIid: row.masterIid || "",
  });
  x6DialogVisible.value = true;
};

const handle6XRowClick = (row, column, event) => {
  console.log("6-X行点击事件", row, column);
  if (column == 0 || column.property === "sortCode") {
    handleSortCode1(row);
    return;
  }
};

const handle6XRowDblClick = (row) => {
  console.log("6-X行双击事件", row);
};

const handle6XRegistration = (row) => {
  Object.assign(x6xForm, {
    id: row.id,
    outQuantity: 0,
    totalQuantity: row.requiredQuantity || 0,
    billNumber: row.billNumber,
    orderNumber: row.orderNumber,
    masterIid: row.masterIid || "",
  });
  x6xDialogVisible.value = true;
};

const handleRegistrationTabChange = (tab) => {
  registrationTab.value = tab.props.name;
  nextTick(() => {
    if (
      registrationTab.value === "x6" &&
      x6Data.value &&
      x6Data.value.length > 0
    ) {
      if (x6TableRef.value && x6TableRef.value.setCurrentRow) {
        x6TableRef.value.setCurrentRow(x6Data.value[0]);
      }
    } else if (
      registrationTab.value === "6x" &&
      x6xData.value &&
      x6xData.value.length > 0
    ) {
      if (x6xTableRef.value && x6xTableRef.value.setCurrentRow) {
        x6xTableRef.value.setCurrentRow(x6xData.value[0]);
      }
    }
  });
};

const handlePlanCellClick = (row, column, event) => {
  console.log("单元格点击事件", { row, column, event });

  if (
    event &&
    event.target &&
    event.target.classList.contains("update-log-button")
  ) {
    showUpdateLogDialog(row);
    return;
  }

  if (
    event &&
    event.target &&
    event.target.classList.contains("priority-button")
  ) {
    handleSortCode(row);
    return;
  }
};

const handleX6CellClick = (row, column, event) => {
  console.log("单元格点击事件", { row, column, event });
  if (
    event &&
    event.target &&
    event.target.classList.contains("priority-button")
  ) {
    handleSortCode1(row);
    return;
  }
};

const handle6XCellClick = (row, column, event) => {
  console.log("单元格点击事件", { row, column, event });
  if (
    event &&
    event.target &&
    event.target.classList.contains("priority-button")
  ) {
    handleSortCode1(row);
    return;
  }
};

const handlePlanRowClick = (row, column) => {
  console.log("行点击事件", { row, column });
  selectedPlan.value = row;
  if (column == 1 || column.property === "sortCode") {
    handleSortCode(row);
    return;
  }
};

const handleRowDblClick = (row) => {
  if (!row) return;

  selectedPlan.value = {
    orderNumber: row.orderNumber || "",
    billNumber: row.billNumber || "",
    partName: row.partName || "",
    wsOutputTime: row.wsOutputTime
      ? new Date(row.wsOutputTime).getMonth() + 1
      : "",
    projectName: row.projectName,
    componentName: row.componentName,
  };

  activeTab.value = "registration";
  loadDetailData(row.billNumber, row.orderNumber);
  registrationTab.value = "x6";

  console.log("双击行跳转成功", row);
};

const handleCellDblclick = (row, column) => {
  if (!row) return;

  if (column.property === "orderNumber") {
    handleRowDblClick(row);
    return;
  }

  if (column.property === "updateLog") {
    showUpdateLogDialog(row);
    return;
  }
};

const handleCellDblClick = (row, column, cell, event) => {
  console.log("单元格双击事件触发", { row, column, cell, event });
  handleRowDblClick(row);
};

const handleSortCode = async (row) => {
  try {
    if (!row.sortCode) {
      row.sortCode = "3";
    }

    let newSortCode = parseInt(row.sortCode);
    newSortCode = newSortCode === 1 ? 3 : newSortCode - 1;

    isLoading.value = true;

    const response = await lcbUpdate({
      orderNumber: row.orderNumber,
      billNumber: row.billNumber,
      sortCode: newSortCode.toString(),
    });

    if (response?.code === 200) {
      proxy.$message.success("排序码更新成功");

      try {
        await loadRegistrationData();
      } catch (detailError) {
        console.error("获取更新后的数据失败:", detailError);
        proxy.$message.error("获取更新后的数据失败: " + detailError.message);

        const index = planData.value.findIndex(
          (item) =>
            item.orderNumber === row.orderNumber &&
            item.billNumber === row.billNumber
        );

        if (index !== -1) {
          planData.value[index].sortCode = newSortCode.toString();
        }
      }
    } else {
      proxy.$message.error(response?.msg || "排序码更新失败");
    }
  } catch (error) {
    console.error("更新排序码失败:", error);
    proxy.$message.error("更新排序码失败: " + error.message);
  } finally {
    isLoading.value = false;
  }
};

const handleSortCode1 = async (row) => {
  try {
    if (!row.sortCode) {
      row.sortCode = 3;
    }

    // let newSortCode = parseInt(row.sortCode);
    row.sortCode = row.sortCode == 1 ? 3 : row.sortCode - 1;

    isLoading.value = true;

    const response = await saveOrUpdate({
      masterIid: row.masterIid,
      orderNumber: row.orderNumber,
      billNumber: row.billNumber,
      sortCode: row.sortCode,
    });

    if (response?.code === 200) {
      proxy.$message.success("排序码更新成功");
      // loadDetailData(
      //   selectedPlan.value.billNumber,
      //   selectedPlan.value.orderNumber
      // );
    } else {
      proxy.$message.error(response?.msg || "排序码更新失败");
    }
  } catch (error) {
    console.error("更新排序码失败:", error);
    proxy.$message.error("更新排序码失败: " + error.message);
  } finally {
    isLoading.value = false;
  }
};

const showUpdateLogDialog = async (row) => {
  console.log("显示更改记录对话框", row);

  selectedRow.value = row;
  oaDialogVisible.value = true;
  activeOaDialogTab.value = "process";

  // oaChangeQuery.value = {
  //   orderNumber: row.orderNumber,
  //   billNumber: row.billNumber,
  //   drawingNumber: row.drawingNumber,
  //   partNumber: row.partNumber,
  // };

  await loadActiveTabData();
};

const handleOaTabChange = async (tabName) => {
  console.log("Tab changed to:", tabName);
  activeOaDialogTab.value = tabName;
  await loadActiveTabData();
};

const loadActiveTabData = async () => {
  if (!selectedRow.value) {
    console.warn("No row selected");
    return;
  }

  try {
    loading[activeOaDialogTab.value] = true;

    const params = {
      qdhSelect: selectedRow.value.billNumber,
      productCode: selectedRow.value.orderNumber,
      pageNum: 1,
      pageSize: 20,
    };

    console.log(
      "Loading data for tab:",
      activeOaDialogTab.value,
      "with params:1111111111",
      params
    );

    let response;
    switch (activeOaDialogTab.value) {
      case "process":
        response = await listOaViewProcessChanges(params);
        if (response && response.code === 200) {
          // processChangesData.value = response.data || [];
          processChangesData.value = (response.data || []).map((item) => {
            return {
              ...item,
              processDocumentsAfter: item.processDocumentsAfter
                ? item.processDocumentsAfter.replace(/<br>/g, "\n")
                : item.processDocumentsAfter,
            };
          });
          console.log("Loaded process changes:", processChangesData.value);
        }
        break;
      case "design":
        response = await listOaViewDesignChanges(params);
        if (response && response.code === 200) {
          designChangesData.value = response.data || [];
          console.log("Loaded design changes:", designChangesData.value);
        }
        break;
      case "material":
        response = await listOaViewMaterialSubstitution(params);
        if (response && response.code === 200) {
          materialSubstitutionData.value = response.data || [];
          console.log(
            "Loaded material substitutions:",
            materialSubstitutionData.value
          );
        }
        break;
      case "ncr":
        response = await listOaViewNcrBill(params);
        if (response && response.code === 200) {
          ncrData.value = response.data || [];
          console.log("Loaded NCR data:", ncrData.value);
        }
        break;
      case "auxiliary":
        response = await listOaViewAuxiliaryMachineChanges(params);
        if (response && response.code === 200) {
          auxiliaryMachineData.value = response.data || [];
          console.log(
            "Loaded auxiliary machine changes:",
            auxiliaryMachineData.value
          );
        }
        break;
    }
  } catch (error) {
    console.error("加载数据失败:", error);
    proxy.$message.error("加载数据失败：" + error.message);
  } finally {
    loading[activeOaDialogTab.value] = false;
  }
};

const getOaViewData = async () => {
  try {
    const [
      processChanges,
      designChanges,
      materialSubstitution,
      ncrBill,
      auxiliaryMachineChanges,
    ] = await Promise.all([
      listOaViewProcessChanges({
        billNumber: selectedPlan.value?.billNumber,
      }),
      listOaViewDesignChanges({
        billNumber: selectedPlan.value?.billNumber,
      }),
      listOaViewMaterialSubstitution({
        billNumber: selectedPlan.value?.billNumber,
      }),
      listOaViewNcrBill({ billNumber: selectedPlan.value?.billNumber }),
      listOaViewAuxiliaryMachineChanges({
        billNumber: selectedPlan.value?.billNumber,
      }),
    ]);

    oaViewData.processChanges =
      processChanges.code === 200 ? processChanges.data : [];
    oaViewData.designChanges =
      designChanges.code === 200 ? designChanges.data : [];
    oaViewData.materialSubstitution =
      materialSubstitution.code === 200 ? materialSubstitution.data : [];
    oaViewData.ncrBill = ncrBill.code === 200 ? ncrBill.data : [];
    oaViewData.auxiliaryMachineChanges =
      auxiliaryMachineChanges.code === 200 ? auxiliaryMachineChanges.data : [];
  } catch (error) {
    console.error("获取OA视图数据失败:", error);
    oaViewData.processChanges = [];
    oaViewData.designChanges = [];
    oaViewData.materialSubstitution = [];
    oaViewData.ncrBill = [];
    oaViewData.auxiliaryMachineChanges = [];
  }
};

const refreshData = async () => {
  if (selectedPlan.value) {
    await loadDetailData(
      selectedPlan.value.billNumber,
      selectedPlan.value.orderNumber
    );
    // await getOaViewData();
  }
};

const handleColumnChange = (newColumns) => {
  planColumns.value = newColumns;
};

const currentEdit = ref({
  position: -1, // 当前编辑的行索引
  prop: "", // 当前编辑的属性名
});
const originalValue = ref(""); // 保存原始值用于取消编辑时恢复
const editingValue = ref(""); // 修改的值
const editingCell = ref("");
const handleCellClick = (index, prop, row) => {
  currentEdit.value = {
    position: index,
    prop,
  };
  originalValue.value = tableData.value[index][prop];
  editingValue.value = row[prop];
  editingCell.value = tableData.value[index][prop];
};

// 输入框失回车
const handleInputBlur = async (row, rowIndex, prop) => {
  // 这里可以添加验证逻辑
  // if (row[prop] && originalValue.value !== row[prop]) {
  //   // 姓名不能为空
  //   if (prop == "prodRemarks" && row[prop].length > 200) {
  //     return ElMessage.error("备注字符不可超过200字符长度！");
  //   }
  //   if (prop == "mplanDue" && !isValidMMDDWithLeapYear(row[prop])) {
  //     // 主计划交期校验
  //     return ElMessage.error("格式不正确！请重新输入日期数字ＭＭＤＤ！");
  //   }
  //   tableData.value[rowIndex][prop] = row[prop];
  // } else {
  //   // if (prop == "mplanDue" && !row[prop]) {
  //   //   ElMessage.error("格式不正确！请重新输入日期数字ＭＭＤＤ！");
  //   // }
  //   tableData.value[rowIndex][prop] = originalValue.value;
  // }
  // const updateData = {
  //   planId: row.planId,
  // };
  // if (prop == "prodRemarks") {
  //   updateData.prodRemarks = row[prop];
  // } else if (prop == "mplanDue") {
  //   const res = processDate(row[prop]);
  //   updateData.mplanDue = res;
  // }
  // updateMain(updateData);
  await updateX66XData(row);
  // 退出编辑状态
  cancelEdit();
  // if (prop == "mplanDue") {
  //   const result = await ElMessageBox.confirm("是否更改后续节点计划?", "提示", {
  //     confirmButtonText: "是",
  //     cancelButtonText: "否",
  //     type: "warning",
  //   })
  //     .then(() => {
  //       // 用户点击确定
  //       updateData.isChangeNextNodePlan = 1;
  //       updateMain(updateData);
  //       // 退出编辑状态
  //       cancelEdit();
  //     })
  //     .catch(() => {
  //       updateData.isChangeNextNodePlan = 0;
  //       updateMain(updateData);
  //       // 退出编辑状态
  //       cancelEdit();
  //     });
  // } else {
  //   updateMain(updateData);
  //   // 退出编辑状态
  //   cancelEdit();
  // }
};

const processDate = (mplanDue) => {
  const resultDate = ref("");
  const month = parseInt(mplanDue.substring(0, 2));
  const day = parseInt(mplanDue.substring(2));

  // 获取当前日期
  const now = new Date();
  const currentYear = now.getFullYear();

  // 创建输入日期的Date对象（先假设是今年）
  const inputDate = new Date(currentYear, month - 1, day);

  // 比较日期
  if (inputDate >= now) {
    // 如果输入日期大于当前日期，使用今年
    resultDate.value =
      `${currentYear}` +
      `${month.toString().padStart(2, "0")}` +
      `${day.toString().padStart(2, "0")}`;
  } else {
    // 如果输入日期小于当前日期，使用明年
    resultDate.value =
      `${currentYear + 1}` +
      `${month.toString().padStart(2, "0")}` +
      `${day.toString().padStart(2, "0")}`;
  }
  return resultDate.value;
};

// 取消编辑
const cancelEdit = () => {
  currentEdit.value = {
    position: -1,
    prop: "",
  };
  editingValue.value = "";
  originalValue.value = "";
};

const billNumberList = ref([]);
const billNumberVisable = ref(false);
const getBillNumber = async () => {
  const data = {
    billNumber: selectedPlan.value.billNumber,
  };
  billNumberVisable.value = true;
  const res = await queryBillNumberList(data);
  if (res.code == 200) {
    billNumberList.value = res.data;
    billNumberVisable.value = true;
  }
};

const closeBillNumber = () => {
  billNumberList.value = [];
  billNumberVisable.value = false;
};

const tableRowClassName = ({ row, rowIndex }) => {
  if (row.syncTime && row.syncTime.includes("_01")) {
    return "syncTimeY";
  } else if (row.syncTime && row.syncTime.includes("_02")) {
    return "syncTimeP";
  } else if (row.syncTime && row.syncTime.includes("_04")) {
    return "syncTimeG";
  } else if (row.requirementSource && row.requirementSource === "1") {
    return "requirementSourceB";
  }
  return "";
};

const tableRowClassName1 = ({ row, rowIndex }) => {
  if (Number(row.rowNum) % 2 === 0) {
    return "rowNumB";
  }
  return "";
};

// 挂载时执行
onMounted(() => {
  loadRegistrationData();
});

// 批量登记选项卡相关方法
// 切换左侧面板的收起/展开状态
const toggleLeftPanel = () => {
  isLeftPanelCollapsed.value = !isLeftPanelCollapsed.value;
};

const deliveryNote = ref(null);
// 输入单据号对话框
const transferBillRef = ref(null);
// 点击扫码按钮
const handleScan = async () => {
  await nextTick(); //确保DOM更新完成
  transferBillRef.value?.focus();
};

// 批量登记界面点击搜索按钮
const handleBatchSearch = async () => {
  // 首先判断转运单号是否为空
  if (!deliveryNote.value) {
    ElMessage.error("请扫码或输入单据号！");
    return;
  }

  // 若单据号不为空，则调用接口进行查询
  try {
    // 开启进度条
    progressBar.value?.start();
    // 组装参数
    const params = {
      pageStatus: 0,
      scanCodeNum: deliveryNote.value,
    };
    const res = await MaterialCollectList(params);
    if (res.code === 200) {
      materialBillTable.value = res.data;
    }
    // 然后根据单号，调用第二个接口，获取B2区域数据
    searchBList();
    // const resB2 = await MaterialCollectListB(params);
    // if (resB2.code === 200) {
    //   materialListTable.value = resB2.data;

    //   // 默认选中所有行
    //   nextTick(() => {
    //     if (materialListRef.value && materialListTable.value.length > 0) {
    //       materialListTable.value.forEach((row) => {
    //         materialListRef.value?.toggleRowSelection(row, true);
    //       });
    //     }
    //   });
    // }
  } catch (error) {
    console.log(error);
  } finally {
    progressBar.value?.complete();
  }
};

// B区搜索按钮
const searchValue = ref("");
const searchBList = async () => {
  const params = {
    pageStatus: 0,
    scanCodeNum: deliveryNote.value,
    searchValue: searchValue.value,
    pageNum: 1,
    pageSize: 100,
  };
  // 然后根据单号，调用第二个接口，获取B2区域数据
  const resB2 = await MaterialCollectListB(params);
  if (resB2.code === 200) {
    materialListTable.value = resB2.rows;

    // 默认选中所有行
    nextTick(() => {
      if (materialListRef.value && materialListTable.value.length > 0) {
        materialListTable.value.forEach((row) => {
          if (row.isMatch === "2") {
            materialListRef.value?.toggleRowSelection(row, true);
          }
        });
      }
    });
  }
};

// 点击B区图号按钮
const handleGetDrawPdf = async (row) => {
  if (!row) return;

  // 拼接url查看图纸
  await getTokenAndOpenViewer(row);
};

// 点击提交登记按钮响应的事件
const handleSubmit = async () => {
  const selectedRows = materialListRef.value?.getSelectionRows();
  if (!selectedRows) {
    ElMessage.error("请勾选要登记的项！");
    return;
  }
  let flag = false;
  selectedRows.forEach((item) => {
    if (Number(item.thisRegistedQuant) > Number(item.maxRegistedQuant)) {
      flag = true;
    }
  });
  // debugger;
  if (flag) {
    return ElMessage.error("本次登记数不可大于最大可登记数!");
  }

  try {
    progressBar.value?.start();
    let params = [];
    selectedRows.forEach((item) => {
      let paramsChild = {
        id: item.id,
        pageStatus: 0,
        scanCodeNum: deliveryNote.value,
        thisRegistedQuant: item.thisRegistedQuant,
      };
      params.push(paramsChild);
    });
    const res = await batchMaterialCollectRegister(params);
    if (res.code === 200) {
      ElMessage.success("批量登记成功！");
      searchBList();
    }
  } catch (error) {
    console.error(error);
  } finally {
    progressBar.value?.complete();
  }
};

// 点击A2区域列表行响应的事件
const handleRowClick = async (row) => {
  // 根据行号，筛选B2区域表格，并选中改行
  if (row.id) {
    const filteredRows = materialListTable.value.filter(
      (item) => item.rowNum === row.id
    );
    if (filteredRows) {
      console.log("row.id:", row.id);
      materialListRef.value.setCurrentRow(filteredRows[0]);
      scrollToCurrentRow(filteredRows[0]);
    }
  }
};

// 自定义表格滚动方法
const scrollToCurrentRow = (row) => {
  if (!materialListRef.value || !row) return;

  setTimeout(() => {
    const tableBody = document.querySelector(
      ".process-context-table .el-table__body-wrapper"
    );
    if (!tableBody) return;

    // 查找行的dom元素
    const rows = tableBody.querySelectorAll(".el-table__row");

    const rowIndex = materialListTable.value.findIndex(
      (item) => item.id === row.id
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
      materialListRef.value.scrollTo(0, offsetHeight - 54);
    } else {
      materialListRef.value.scrollTo(0, offsetHeight);
    }
  }, 100);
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

// 批量B区行样式
const rowStyle = ({ row, rowIndex }) => {
  console.log("11111111111", row);
  // 可以根据需要返回行内样式对象
  if (Number(row.rowNum) % 2 === 0) {
    return { backgroundColor: "#f0f8ff" };
  } else {
    return { backgroundColor: "#ffffff" };
  }
};
</script>

<style lang="scss" scoped>
@import "@/styles/panel-form.scss";

.app-container {
  margin: 2px;
  padding: 0;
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

.material-schedule-container {
  position: relative;
  height: calc(100vh - 4px);
  display: flex;
  flex-direction: column;
  margin: 2px;
  padding: 0;
}

.header-container {
  background-color: #272f38;
  border-radius: 8px 8px 0 0;
  box-shadow: none;
  padding: 2px;
  margin: 2px;
}

.custom-header {
  flex: 1;

  :deep(.right-icons) {
    display: none !important;
  }
}

.preset-shift-btn {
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
  height: 32px;
  line-height: 32px;
  text-align: center;
  cursor: pointer;
  color: #ffffff;
  font-size: 14px;
  border-radius: 4px;
  background-color: #3f444d;
  border-color: transparent;
  transition: all 0.3s ease;
  margin: 2px;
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

.table-container {
  position: relative;
  width: calc(100% - 4px);
  height: calc(100vh - 140px);
  overflow: hidden;
  background-color: #272f38;
  border-radius: 0;
  margin: 2px;
  padding: 0;

  .table-wrapper {
    width: 100%;
    height: 100%;
    overflow: auto;

    &::-webkit-scrollbar {
      width: 4px;
      height: 4px;
    }

    &::-webkit-scrollbar-thumb {
      background: #3f444d;
      border-radius: 2px;
    }

    &::-webkit-scrollbar-track {
      background: #272f38;
    }
  }
}

.registration-section {
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: #272f38;
  margin: 2px;
  padding: 0;

  .current-plan-info {
    display: flex;
    align-items: center;
    padding: 8px;
    background-color: #2d4658;
    margin: 2px;
    border-radius: 8px;
    box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.15);
    gap: 12px;

    .info-item {
      display: flex;
      align-items: center;
      font-size: 13px;
      white-space: nowrap;

      .label {
        color: #a8c5e0;
        margin-right: 4px;
        font-weight: 500;
      }

      .value {
        color: #ffffff;
        font-weight: 600;
      }
    }
  }

  .registration-tabs {
    flex: 1;
    overflow: hidden;
    margin: 2px;
    padding: 0;

    :deep(.el-tabs) {
      height: 100%;
      display: flex;

      .el-tabs__content {
        flex: 1;
        overflow: hidden;
        padding: 2px;

        .el-tab-pane {
          height: 100%;
        }
      }

      .el-tabs__nav-wrap {
        background-color: #3f444d;
        padding: 2px;

        .el-tabs__item {
          color: #ffffff;

          &.is-active {
            color: #469cd5;
          }
        }
      }
    }

    .table-container {
      height: 100%;
      width: calc(100% - 4px);
      overflow: hidden;
      margin: 2px;
      padding: 0;
    }
  }
}

.data-statistics {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 48px;
  display: flex;
  align-items: center;
  padding: 0 16px;
  background-color: #333a44;
  border-radius: 8px;
  box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
    -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;

  .statistics-item {
    margin-right: 40px;
    color: #ffffff;

    .statistics-label {
      margin-right: 8px;
    }

    .statistics-value {
      font-weight: 500;
    }
  }
}

.loading-more {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  color: #ffffff;
  font-size: 14px;

  .loading-icon {
    width: 20px;
    height: 20px;
    margin-right: 8px;
    border: 2px solid #469cd5;
    border-top-color: transparent;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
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

.info-icon {
  color: #469cd5;
  font-size: 16px;
  cursor: pointer;

  &:hover {
    color: #3a8ac0;
  }
}

// 添加表格样式
.custom-table {
  :deep(.el-table) {
    background-color: transparent;

    &::before {
      display: none;
    }

    .el-table__header-wrapper {
      th {
        background-color: #2d4658;
        border-bottom: 1px solid #3f444d;
        color: #ffffff;
        font-weight: 500;
        padding: 8px;

        &.is-leaf {
          border-bottom: 1px solid #3f444d;
        }
      }
    }

    .el-table__body-wrapper {
      background-color: transparent;

      td {
        background-color: transparent;
        border-bottom: 1px solid #3f444d;
        color: #ffffff;
        padding: 8px;
      }
    }

    .el-table__row {
      background-color: transparent;

      &:hover > td {
        background-color: #3f444d !important;
      }

      &.even-row {
        background-color: rgba(61, 68, 77, 0.5);
      }

      &.odd-row {
        background-color: transparent;
      }

      &.disabled-row {
        opacity: 0.5;
        cursor: not-allowed;
      }
    }
  }
}

// 优化滚动条样式
.table-wrapper {
  &::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: #3f444d;
    border-radius: 3px;

    &:hover {
      background-color: #4a4f58;
    }
  }

  &::-webkit-scrollbar-track {
    background-color: #272f38;
  }
}

.update-log-dialog {
  :deep(.el-dialog__header) {
    padding: 12px 16px;
    margin: 0;
    border-bottom: 1px solid #3f444d;
    background-color: #272f38;
    border-radius: 8px 8px 0 0;

    .el-dialog__title {
      font-size: 16px;
      color: #ffffff;
      font-weight: 500;
    }

    .el-dialog__headerbtn {
      top: 12px;

      .el-dialog__close {
        color: #ffffff;
        font-size: 16px;

        &:hover {
          color: #469cd5;
        }
      }
    }
  }

  :deep(.el-dialog__body) {
    padding: 16px;
    color: #ffffff;
    background-color: #272f38;
    border-radius: 0 0 8px 8px;
  }

  .dialog-info-section {
    display: flex;
    flex-wrap: wrap;
    padding: 12px;
    margin-bottom: 26px;
    background-color: #2d4658;
    border-radius: 8px;
    box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.2);

    .info-item {
      display: flex;
      align-items: center;
      margin-right: 24px;
      margin-bottom: 8px;

      .info-label {
        color: #a8c5e0;
        margin-right: 6px;
        font-weight: 500;
        font-size: 13px;
      }

      .info-value {
        color: #ffffff;
        font-weight: 500;
        font-size: 13px;
      }
    }
  }
}

.custom-tabs {
  :deep(.el-tabs__nav) {
    background-color: #272f38;
    border-radius: 8px 8px 0 0;
    padding: 4px 4px 0;
  }

  :deep(.el-tabs__item) {
    color: #ffffff;
    padding: 8px 16px;
    margin: 0 2px;
    border-radius: 8px 8px 0 0;
    transition: all 0.3s ease;
    font-weight: 500;
    font-size: 13px;
    border: none;

    &.is-active {
      background-color: #469cd5;
      color: #ffffff;
    }

    &:hover {
      color: #a8c5e0;
    }
  }
}

.tab-content-wrapper {
  // padding: 8px;
  // background-color: #272f38;
  border-radius: 0 0 8px 8px;
}

.change-record-container {
  .table-wrapper {
    :deep(.el-table) {
      background-color: #272f38 !important;
      border-radius: 8px;
      box-shadow: none;
      overflow: hidden;

      .el-table__header-wrapper {
        .el-table__header {
          background-color: #272f38 !important;

          th {
            background-color: #2d4658 !important;
            color: #ffffff;
            font-weight: 500;
            font-size: 13px;
            border-bottom: 1px solid #3f444d;
            padding: 8px;

            &:hover {
              background-color: #3f444d !important;
            }
          }
        }
      }

      .el-table__body-wrapper {
        background-color: #272f38 !important;

        td {
          background-color: #272f38 !important;
          color: #ffffff;
          font-size: 13px;
          border-bottom: 1px solid #3f444d;
          padding: 8px;
        }

        tr:hover > td {
          background-color: #3f444d !important;
        }

        tr.current-row > td {
          background-color: #469cd5 !important;
          color: #ffffff !important;
        }
      }

      .el-table__footer-wrapper {
        background-color: #2d4658 !important;
        color: #ffffff;
      }
    }
  }
}

.order-number-link {
  color: #469cd5;
  text-decoration: underline;
  cursor: pointer;
  font-weight: 500;

  &:hover {
    color: #3a8ac0;
  }
}

.dark-table {
  :deep(.el-table) {
    background-color: transparent;

    &::before {
      display: none;
    }

    .el-table__header-wrapper {
      th {
        background-color: transparent;
        border-bottom: 1px solid #3f444d;
        color: #ffffff;
        font-weight: 500;
        padding: 8px;

        &.is-leaf {
          border-bottom: 1px solid #3f444d;
        }
      }
    }

    .el-table__body-wrapper {
      background-color: transparent;

      td {
        background-color: transparent;
        border-bottom: 1px solid #3f444d;
        color: #ffffff;
        padding: 8px;
      }
    }

    .el-table__row {
      background-color: transparent;

      &:hover > td {
        background-color: #3f444d !important;
      }

      &.even-row {
        background-color: rgba(61, 68, 77, 0.5);
      }

      &.odd-row {
        background-color: transparent;
      }

      &.disabled-row {
        opacity: 0.5;
        cursor: not-allowed;
      }
    }
  }
}

.registration-dialog {
  :deep(.el-dialog__header) {
    padding: 16px;
    margin: 0;
    border-bottom: 1px solid #3f444d;
    background-color: #2d4658;
    border-radius: 8px 8px 0 0;

    .el-dialog__title {
      font-size: 18px;
      color: #ffffff;
      font-weight: 600;
      letter-spacing: 1px;
    }

    .el-dialog__headerbtn {
      top: 16px;

      .el-dialog__close {
        color: #ffffff;
        font-size: 18px;

        &:hover {
          color: #469cd5;
        }
      }
    }
  }

  :deep(.el-dialog__body) {
    padding: 20px;
    color: #ffffff;
    background-color: #272f38;
    border-radius: 0 0 8px 8px;
  }

  .dialog-info-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;

    .info-title {
      font-size: 16px;
      color: #a8c5e0;
      font-weight: 600;
    }
  }

  .form-divider {
    height: 1px;
    background-color: #3f444d;
    margin: 24px 0;
  }

  .dialog-info-section {
    display: flex;
    flex-wrap: wrap;
    padding: 16px;
    margin-bottom: 20px;
    background-color: #2d4658;
    border-radius: 8px;
    box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.2);

    .info-item {
      display: flex;
      align-items: center;
      margin-right: 30px;
      margin-bottom: 10px;

      .info-label {
        color: #a8c5e0;
        margin-right: 8px;
        font-weight: 500;
      }

      .info-value {
        color: #ffffff;
        font-weight: 600;
        letter-spacing: 0.5px;
      }
    }
  }

  .dark-form {
    :deep(.el-form-item) {
      margin-bottom: 20px;

      .el-form-item__label {
        color: #a8c5e0;
        font-weight: 500;
      }

      .el-form-item__content {
        .form-value {
          color: #ffffff;
        }

        .custom-input-number {
          :deep(.el-input-number__decrease),
          :deep(.el-input-number__increase) {
            background-color: #3f444d;
            color: #ffffff;
            border-color: #3f444d;
          }

          :deep(.el-input__wrapper) {
            background-color: #3f444d;
          }

          :deep(.el-input__inner) {
            color: #ffffff;
          }
        }

        .custom-input {
          :deep(.el-input__wrapper) {
            background-color: #3f444d;
          }

          :deep(.el-input__inner) {
            color: #ffffff;
          }
        }

        .custom-select {
          :deep(.el-input__wrapper) {
            background-color: #3f444d;
          }

          :deep(.el-input__inner) {
            color: #ffffff;
          }

          :deep(.el-select__caret) {
            color: #ffffff;
          }
        }
      }
    }
  }

  .dialog-footer {
    display: flex;
    justify-content: flex-end;
    gap: 16px;
    margin-top: 20px;

    .cancel-button,
    .confirm-button {
      width: 100px;
      height: 36px;
      line-height: 36px;
      padding: 0;
      border-radius: 8px;
      border: none;
      font-size: 14px;
      color: #ffffff;
      cursor: pointer;
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-2px);
      }
    }

    .cancel-button {
      background-color: #3f444d;
    }

    .confirm-button {
      background-color: #469cd5;
    }
  }
}

// 登记弹窗样式
.remark-dialog {
  :deep(.el-dialog__header) {
    margin: 0;
    padding: 15px 20px;
    border-bottom: 1px solid var(--el-border-color-lighter);

    .el-dialog__title {
      font-size: 16px;
      font-weight: 600;
      color: var(--el-text-color-primary);
    }

    .el-dialog__headerbtn {
      top: 15px;
      right: 20px;
    }
  }

  :deep(.el-dialog__body) {
    padding: 20px;
  }

  :deep(.el-dialog__footer) {
    padding: 10px 20px;
    border-top: 1px solid var(--el-border-color-lighter);
  }
}

// 减轻遮罩层阴影
:deep(.light-modal) {
  background-color: rgba(0, 0, 0, 0.3) !important;
}

.remark-content {
  .remark-form {
    .remark-form-item {
      margin-bottom: 0;

      :deep(.el-form-item__label) {
        padding-bottom: 8px;
        font-weight: 500;
        color: var(--el-text-color-primary);
      }

      .remark-input {
        width: 100%;

        :deep(.el-input__wrapper) {
          box-shadow: 0 0 0 1px var(--el-border-color) inset;

          &:hover {
            box-shadow: 0 0 0 1px var(--el-border-color-hover) inset;
          }

          &.is-focus {
            box-shadow: 0 0 0 1px var(--el-color-primary) inset;
          }
        }

        :deep(.el-input__inner) {
          height: 32px;
          line-height: 32px;
        }
      }
    }
  }
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;

  .dialog-btn {
    min-width: 80px;
    margin-left: 0;

    &.cancel-btn {
      border-color: var(--el-border-color);

      &:hover {
        border-color: var(--el-border-color-hover);
        color: var(--el-text-color-primary);
      }
    }

    &.confirm-btn {
      background-color: var(--el-color-primary);
      border-color: var(--el-color-primary);

      &:hover {
        background-color: var(--el-color-primary-hover);
        border-color: var(--el-color-primary-hover);
      }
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
        background-color: #3f444d !important;
        // border-color: rgba(255, 255, 255, 0.3) !important;
        border: 1px solid rgba(255, 255, 255, 0.3) !important;
        box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
          -2px -2px 4px 0px rgba(59, 68, 81, 0.75),
          2px 2px 4px 0px rgba(0, 0, 0, 0.75) !important;

        &::after {
          background-color: #febf3b;
          width: 8px;
          height: 8px;
        }
      }
      // 选中状态
      &.is-checked {
        .el-radio__inner {
          background-color: #3f444d !important;
          // border-color: #febf3b !important;
          border: 1px solid #febf3b !important;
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

.check-item {
  display: inline-flex;
  align-items: center;
  color: #ffffff;
}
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

.custom-dual-panel {
  display: flex;
  height: calc(100vh - 200px);
  background-color: #272f38;
  border-radius: 8px;
  overflow: hidden;
  position: relative;
}

.left-panel {
  width: 45%;
  height: 100%;
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;

  &.collapsed {
    width: 0;
    opacity: 0;
    overflow: hidden;
  }
}

.right-panel {
  width: 55%;
  height: 100%;
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;

  &.expanded {
    width: 100%;
  }
}

.panel-control-center {
  position: absolute;
  left: 45%;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: 10;
  transition: left 0.3s ease;

  .divider-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    height: 100%;
    position: relative;

    .divider {
      width: 2px;
      height: 100%;
      background-color: #5d626c; /* 改为实线 */
      margin: 0 15px;
    }
  }

  .toggle-panel-btn {
    position: absolute;
    width: 32px;
    height: 32px;
    color: white;
    background-color: #febf3b;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
    z-index: 11;

    &:hover {
      background-color: #febf3b;
      transform: scale(1.1);
    }

    &:active {
      transform: scale(0.95);
    }
  }
}

// 当左侧面板收起时，调整按钮位置
.left-panel.collapsed ~ .panel-control-center {
  left: 0;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background-color: #3f444d;
  border-bottom: 1px solid #4a4f58;
  color: #ffffff;
  font-weight: 500;
  min-height: 20px;
}

.panel-content {
  flex: 1;
  padding: 16px;
  overflow: auto;
}

.placeholder-content {
  color: #a8c5e0;

  p {
    margin: 8px 0;
    text-align: center;
  }
}

// 调整滚动条样式
.panel-content::-webkit-scrollbar {
  width: 6px;
}

.panel-content::-webkit-scrollbar-thumb {
  background-color: #3f444d;
  border-radius: 3px;
}

.panel-content::-webkit-scrollbar-track {
  background-color: #272f38;
}

.page-header {
  display: flex;
  align-items: center;
  padding: 6px;
  background-color: #3f444d;
  border-radius: 8px;
  box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
    4px 4px 18px 0px rgba(0, 0, 0, 0.75);
  margin-bottom: 6px;
  margin-right: 6px;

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
      width: 220px !important;
      flex-shrink: 0;
    }

    .check-item {
      display: inline-flex;
      align-items: center;
      color: #ffffff;
    }
  }

  .select-container-right {
    display: flex;
    justify-content: space-between !important;
    align-items: center;
    width: 100%; /* 添加宽度100%确保有足够空间分布 */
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
      width: 220px !important;
      flex-shrink: 0;
    }

    .check-item {
      display: inline-flex;
      align-items: center;
      color: #ffffff;
    }
  }
}

// 自定义行样式
// 部分匹配
:deep(.el-table .partial-match) {
  background-color: #ffffcc;
}
// 不匹配
:deep(.el-table .non-match) {
  background-color: #ffcccc;
}

// .striped-table {
//   // 仅设置偶数行背景色为浅蓝色
//   :deep(.el-table) {
//     .el-table__body tr:nth-child(even) td {
//       background-color: #e6f7ff !important; // 浅蓝色 (#e6f7ff)
//     }

//     // 鼠标悬停时覆盖偶数行样式
//     .el-table__row:hover td {
//       background-color: #bae7ff !important; // 悬停时的蓝色
//     }
//   }
// }
.striped-table {
  // 根据数据id的奇偶性设置背景色
  :deep(.el-table) {
    .el-table__body tr td {
      // 默认背景色（奇数id）
      background-color: #ffffff !important;
    }

    // 偶数id行设置浅蓝色背景
    .el-table__body tr:nth-child(even) td,
    .el-table__row:hover td {
      background-color: #e6f7ff !important; // 浅蓝色 (#e6f7ff)
    }

    // 鼠标悬停时覆盖其他样式
    .el-table__row:hover td {
      background-color: #bae7ff !important; // 悬停时的蓝色
    }
  }
}
// .striped1-table {
//   // 根据数据id的奇偶性设置背景色
//   :deep(.el-table) {
//     .el-table__body tr td {
//       // 默认背景色（奇数id）
//       background-color: #ffffff !important;
//     }

//     // 偶数id行设置浅蓝色背景
//     .el-table__body tr:nth-child(even) td,
//     .el-table__row:hover td {
//       background-color: #e6f7ff !important; // 浅蓝色 (#e6f7ff)
//     }

//     // 鼠标悬停时覆盖其他样式
//     .el-table__row:hover td {
//       background-color: #bae7ff !important; // 悬停时的蓝色
//     }
//   }
// }
</style>
<style scoped>
/* 添加浅蓝色背景样式 */
.striped1-table {
  :deep(.rowNumB) {
    background-color: #e6f7ff !important; /* 浅蓝色 */
  }
  :deep(.el-table__row .rowNumB) {
    background-color: #e6f7ff !important; /* 浅蓝色 */
  }
  :deep(.el-table__row) {
    background-color: #ffffff;
  }

  :deep(.striped1-table .el-table__body tr.even-row:hover td) {
    background-color: #e1f0fa !important;
  }
}

:deep(.el-table__row) {
  &.syncTimeY {
    background-color: rgb(246, 246, 205) !important;
  }
  &.syncTimeP {
    background-color: rgb(245, 206, 245) !important;
  }
  &.syncTimeG {
    background-color: rgb(138, 135, 138) !important;
  }
  &.requirementSourceB {
    background-color: rgba(214, 175, 150, 0.8) !important;
  }
  &.rowNumB {
    background-color: #f0f8ff !important; /* 浅蓝色 */
  }
}
</style>
