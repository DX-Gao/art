<template>
  <div class="app-container">
    <div class="LIST-container" style="height: calc(100vh - 127px)">
      <!-- 使用栅栏布局组件 -->
      <GridLayout
        ref="gridLayoutRef"
        v-model:showRightPanel="showRightPanel"
        :showGridIcon="showGridIcon"
        :defaultRightPanelWidth="33"
        :storageKey="LISTRightPanelWidth"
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
              :showAddIcon="true"
              :showDeleteIcon="true"
              :showFileIcon="true"
              :showSearchIcon="false"
              :showRefreshIcon="true"
              :showImport="false"
              :showExport="false"
              :showPrint="false"
              :defaultActiveIcon="'add'"
              @search="handleSearch"
              @icon-click="handleIconClick"
              @clear="handleClear"
              class="custom-header"
            />
          </div>

          <!-- 自定义表格 -->
          <div
            class="table-container"
            ref="tableContainerRef"
            @scroll="handleTableScroll"
          >
            <CustomTable
              ref="customTableRef"
              :data="LISTList"
              :columns="tableColumns"
              :loading="loading"
              :height="'calc(100vh - 200px)'"
              :showSelection="true"
              :row-key="'id'"
              :showTotalCount="true"
              @selection-change="handleSelectionChange"
              @column-change="handleColumnChange"
              @row-click="handleRowClick"
              @cell-update="handleCellUpdate"
              @sort-change="handleSortChange"
            >
            </CustomTable>
            <!-- 底部加载中状态 -->
            <div class="loading-more" v-show="isLoading">
              <span class="loading-icon"></span>
              <span>加载中...</span>
            </div>
          </div>
        </template>

        <!-- 右侧面板内容 -->
        <template #right-panel>
          <h3 class="panel-title">
            {{ isAddMode ? `新增班组成员` : `班组成员详情` }}
          </h3>
          <div class="right-content">
            <div v-if="!LISTDetail && !isAddMode" class="info-placeholder">
              请选择一条记录查看详细信息
            </div>
            <div v-else class="role-detail">
              <div v-if="LISTDetailLoading" class="loading-indicator">
                加载中...
              </div>
              <div v-else class="detail-content" style="padding: 10px">
                <div>
                  <!-- 编辑表单 -->
                  <el-form
                    :model="editForm"
                    :rules="formRules"
                    ref="editFormRef"
                    class="edit-form"
                    :label-position="labelPosition"
                    label-width="130px"
                  >
                    <div class="detail-section">
                      <!-- <div class="section-title">班组：</div> -->
                      <div class="section-value">
                        <el-form-item prop="teamId" label="班组：">
                          <div class="input-wrapper">
                            <el-select
                              v-model="editForm.teamId"
                              placeholder="请选择班组"
                              filterable
                              @change="handleTeamChange"
                              style="width: 100%"
                            >
                              <el-option
                                v-for="item in teamOptions"
                                :key="item.id"
                                :label="item.name"
                                :value="item.id"
                              >
                              </el-option>
                            </el-select>
                          </div>
                        </el-form-item>
                      </div>
                    </div>
                    <div class="detail-section">
                      <!-- <div class="section-title">成员：</div> -->
                      <div class="section-value">
                        <el-form-item prop="workerId" label="成员：">
                          <div class="input-wrapper">
                            <el-select
                              v-model="editForm.workerId"
                              placeholder="请选择成员"
                              filterable
                              @change="handleWorkerChange"
                              style="width: 100%"
                            >
                              <el-option
                                v-for="item in workerOptions"
                                :key="item.id"
                                :label="item.name"
                                :value="item.id"
                              >
                              </el-option>
                            </el-select>
                          </div>
                        </el-form-item>
                      </div>
                    </div>
                    <div class="detail-section">
                      <!-- <div class="section-title">成员所属工种：</div> -->
                      <div class="section-value">
                        <el-form-item prop="jobCode" label="成员所属工种：">
                          <div class="input-wrapper">
                            <el-select
                              v-model="editForm.jobCode"
                              filterable
                              placeholder="请选择成员所属工种"
                              style="width: 100%"
                            >
                              <el-option
                                v-for="item in tradeOptions"
                                :key="item.value"
                                :label="item.label"
                                :value="item.value"
                              >
                              </el-option>
                            </el-select>
                          </div>
                        </el-form-item>
                      </div>
                    </div>
                    <div class="detail-section">
                      <!-- <div class="section-title">是否组长：</div> -->
                      <div class="section-value">
                        <el-form-item prop="isLeader" label="是否组长：">
                          <div class="input-wrapper">
                            <el-radio-group v-model="editForm.isLeader">
                              <el-radio :label="0">否</el-radio>
                              <el-radio :label="1">是</el-radio>
                            </el-radio-group>
                          </div>
                        </el-form-item>
                      </div>
                    </div>
                    <div class="detail-section">
                      <!-- <div class="section-title">成员的组长：</div> -->
                      <div class="section-value">
                        <el-form-item prop="leaderName" label="成员组长：">
                          <div class="input-wrapper">
                            <!-- leaderList -->
                            <!-- <el-input
                              v-model="editForm.leaderName"
                              placeholder="请输入成员的组长"
                            /> -->
                            <el-select
                              v-model="editForm.leaderWorkerId"
                              placeholder="请选择成员组长"
                              filterable
                              style="width: 100%"
                            >
                              <el-option
                                v-for="item in leaderList"
                                :key="item.teamWorkerId"
                                :label="item.workerName"
                                :value="item.teamWorkerId"
                              >
                              </el-option>
                            </el-select>
                          </div>
                        </el-form-item>
                      </div>
                    </div>
                    <div class="detail-section">
                      <!-- <div class="section-title">划归班制标识：</div> -->
                      <div class="section-value">
                        <el-form-item
                          prop="shiftTypeName"
                          label="划归班制标识："
                        >
                          <div class="input-wrapper">
                            <el-select
                              v-model="editForm.shiftTypeName"
                              placeholder="请选择划归班制"
                              style="width: 100%"
                            >
                              <el-option
                                v-for="item in teamTypeOptions"
                                :key="item.value"
                                :label="item.label"
                                :value="item.value"
                              >
                              </el-option>
                            </el-select>
                          </div>
                        </el-form-item>
                      </div>
                    </div>
                    <div class="detail-section">
                      <!-- <div class="section-title">是否不在岗：</div> -->
                      <div class="section-value">
                        <el-form-item prop="isAbsent" label="是否不在岗：">
                          <div class="input-wrapper">
                            <el-radio-group v-model="editForm.isAbsent">
                              <el-radio :label="0">在岗</el-radio>
                              <el-radio :label="1">不在岗</el-radio>
                            </el-radio-group>
                          </div>
                        </el-form-item>
                      </div>
                    </div>
                    <div class="detail-section">
                      <!-- <div class="section-title">成员特别标签：</div> -->
                      <div class="section-value">
                        <el-form-item prop="specialTag" label="成员特别标签：">
                          <div class="input-wrapper">
                            <el-input
                              v-model="editForm.specialTag"
                              placeholder="请输入成员特别标签"
                            />
                          </div>
                        </el-form-item>
                      </div>
                    </div>
                    <div class="detail-section">
                      <!-- <div class="section-title">备注：</div> -->
                      <div class="section-value">
                        <el-form-item prop="remark" label="备注：">
                          <div class="input-wrapper">
                            <el-input
                              v-model="editForm.remark"
                              type="textarea"
                              :rows="3"
                              placeholder="请输入备注"
                            />
                          </div>
                        </el-form-item>
                      </div>
                    </div>
                  </el-form>
                </div>
              </div>
            </div>
          </div>
        </template>
      </GridLayout>

      <!-- 进度条 -->
      <ProgressBar ref="progressBar" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import PageHeader from "@/components/PageHeader/index.vue";
import CustomTable from "@/components/CustomTable/index.vue";
import ProgressBar from "@/components/ProgressBar/index.vue";
import GridLayout from "@/components/GridLayout/index.vue";
import {
  listLIST,
  getLIST,
  delLIST,
  addLIST,
  updateLIST,
  listStaff,
  teamInforList,
  teamtypeList,
  isLeader,
} from "@/api/workshop/LIST";
import { listDICT } from "@/api/workshop/DICT";
import { ElMessage } from "element-plus";
import { useRouter } from "vue-router";

// 路由
const router = useRouter();

// 组件引用
const pageHeaderRef = ref(null);
const progressBar = ref(null);
const customTableRef = ref(null);
const editFormRef = ref(null);
const gridLayoutRef = ref(null);

// 数据状态
const LISTList = ref([]);
const loading = ref(false);
const isAddMode = ref(false);
const showRightPanel = ref(false);
const showGridIcon = ref(true);
const LISTDetail = ref(null);
const LISTDetailLoading = ref(false);
const currentLISTId = ref(null);
const selectedRows = ref([]);
const currentRowIndex = ref(-1);
const isLoading = ref(false);
const hasMoreData = ref(true);

// 表单数据
const editForm = ref({
  teamName: null, // 班组名称
  teamId: null, // 班组ID (新增)
  workerId: null, // 成员ID (原userId)
  workerName: null, // 成员名称
  jobCode: null, // 所属工种 (原memberTrade)
  isLeader: 0, // 是否组长 (0否，1是)
  leaderName: null, // 成员组长
  shiftTypeName: null, // 划归班制标识
  isAbsent: 0, // 是否不在岗 (0否，1是)
  specialTag: null, // 成员特别标签
  remark: null, // 备注 (原REMARKS)
  leaderWorkerId: "", // 班组长id
});

const workerOptions = ref([]);
const tradeOptions = ref([]);
const teamOptions = ref([]);
const teamTypeOptions = ref([]);

// 表单验证规则
const formRules = {};

// 表格列配置
const tableColumns = ref([
  { prop: "teamName", label: "班组", width: 120, align: "center" },
  { prop: "workerName", label: "成员", width: 120, align: "center" },
  { prop: "jobName", label: "成员所属工种", width: 120, align: "center" },
  {
    prop: "isLeader",
    label: "是否组长",
    width: 120,
    formatter: (row, column, cellValue) =>
      cellValue === 1 ? "是" : cellValue === 0 ? "否" : "",
  },
  {
    prop: "leaderName",
    label: "成员组长",
    width: 120,
    editable: true,
    contentMode: "ellipsis",
    align: "center",
  },
  { prop: "shiftTypeName", label: "划归班制", width: 120, align: "center" },
  {
    prop: "isAbsent",
    label: "是否在岗",
    width: 100,
    formatter: (row, column, cellValue) =>
      cellValue === 1 ? "是" : cellValue === 0 ? "否" : "",
  },
  {
    prop: "specialTag",
    label: "成员特别标签",
    width: 120,
    editable: true,
    contentMode: "ellipsis",
    align: "center",
  },
  {
    prop: "remark",
    label: "备注",
    minWidth: 180,
    editable: true,
    contentMode: "ellipsis",
    align: "center",
  },
  { prop: "operator", label: "操作人", width: 120 },
  { prop: "operateTime", label: "操作时间", minWidth: 180 },
]);
const labelPosition = ref("right");

// 分页参数
const pagination = ref({
  pageNum: 1,
  pageSize: 20,
  total: 0,
});

// 查询参数
const queryParams = ref({
  teamId: null,
  workerId: null,
  jobCode: null,
  isLeader: null,
  shiftTypeName: null,
  isAbsent: null,
  searchValue: null,
  pageNum: 1,
  pageSize: 20,
});

// 当前搜索文本
const currentSearchText = ref("");

// 生命周期钩子
onMounted(() => {
  getList();
  fetchWorkerOptions();
  fetchTradeOptions();
  fetchTeamOptions();
  fetchTeamTypeOptions();
  getLeader();
});
// 获取班组长信息

const leaderList = ref([]);
const getLeader = async () => {
  const res = await isLeader();
  if (res.code == 200) {
    leaderList.value = res.data;
  }
};

// 获取VD_TEAM_WORKER_LIST列表
const getList = async () => {
  try {
    progressBar.value?.start();
    const res = await listLIST(queryParams.value);

    if (res.code === 200) {
      const processedRows = res.rows.map((row, index) => {
        // 创建一个唯一标识符
        const uniqueId = row.id || `row_${index}`;
        return {
          ...row,
          id: uniqueId,
        };
      });
      LISTList.value = processedRows;
      pagination.value.total = res.total;
      console.log(LISTList.value, "---");
    }
  } catch (error) {
    console.error("获取班组成员列表失败:", error);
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
  getList();
};

// 处理清空
const handleClear = () => {
  currentSearchText.value = "";
  queryParams.value.searchValue = "";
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
    saveLIST();
  }
};

// 新增VD_TEAM_WORKER_LIST
const handleAdd = () => {
  isAddMode.value = true;

  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }

  editForm.value = {
    teamName: null,
    teamId: null, // 新增，新增时通常为null或根据选择的班组设定
    workerId: null, // 成员ID
    workerName: null,
    jobCode: null, // 所属工种
    isLeader: 0,
    leaderName: null,
    shiftTypeName: null,
    isAbsent: 0,
    specialTag: null,
    remark: null,
    leaderWorkerId: null,
  };

  LISTDetail.value = {};
  currentRowIndex.value = -1;
  currentLISTId.value = null;

  if (customTableRef.value) {
    customTableRef.value.clearSelection();
  }
};

// 删除VD_TEAM_WORKER_LIST
const handleDelete = async () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning("请先勾选要删除的班组成员");
    return;
  }

  // const teamNames = selectedRows.value.map(row => row.teamName)
  const vdTeamWorkerListDtos = selectedRows.value
    .map((row) => {
      // 确保 row.workerId 存在，如果原始数据中 userId 是 workerId 的别名，可以这样处理
      const workerId = row.workerId || row.userId;
      if (row.teamId === undefined || workerId === undefined) {
        console.warn("Skipping row due to missing teamId or workerId:", row);
        // 可以选择返回 null 或其他标记，然后在发送前过滤掉
        return null;
      }
      return {
        teamId: row.teamId,
        workerId: workerId,
      };
    })
    .filter((item) => item !== null); // 过滤掉没有teamId或workerId的条目

  if (vdTeamWorkerListDtos.length === 0) {
    ElMessage.warning("没有有效的班组成员可供删除 (缺少 teamId 或 workerId)");
    return;
  }

  try {
    progressBar.value?.start();
    // const res = await delLIST({ teamNames: teamNames })
    const res = await delLIST({ vdTeamWorkerListDtos: vdTeamWorkerListDtos });

    if (res && res.code === 200) {
      ElMessage.success("删除成功");
      selectedRows.value = [];
      currentRowIndex.value = -1;
      currentLISTId.value = null;
      LISTDetail.value = null;

      if (customTableRef.value) {
        customTableRef.value.clearSelection();
      }

      // showRightPanel.value = false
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
  pageHeaderRef.value?.clearSearchInput();
  queryParams.value = {
    teamId: null,
    workerId: null,
    jobCode: null,
    isLeader: null,
    shiftTypeName: null,
    isAbsent: null,
    searchValue: null,
    pageNum: 1,
    pageSize: 20,
  };

  hasMoreData.value = true;
  currentRowIndex.value = -1;
  currentLISTId.value = null;
  LISTDetail.value = null;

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
  currentLISTId.value = row.teamName;

  LISTDetail.value = JSON.parse(JSON.stringify(row));
  editForm.value = {
    teamName: row.teamName,
    teamId: row.teamId || null,
    workerId: row.workerId || row.userId || null,
    workerName: row.workerName,
    jobCode: row.jobCode || row.memberTrade || null,
    isLeader: row.isLeader,
    leaderName: row.leaderName,
    shiftTypeName: row.shiftTypeName,
    isAbsent: row.isAbsent,
    specialTag: row.specialTag,
    remark: row.remark || row.REMARK || null,
  };
  if (typeof editForm.value.isLeader !== "number") {
    editForm.value.isLeader = Number(editForm.value.isLeader) || 0;
  }
  if (typeof editForm.value.isAbsent !== "number") {
    editForm.value.isAbsent = Number(editForm.value.isAbsent) || 0;
  }
  if (
    editForm.value.workerId &&
    !editForm.value.workerName &&
    workerOptions.value.length > 0
  ) {
    const selectedWorker = workerOptions.value.find(
      (w) => w.id === editForm.value.workerId
    );
    if (selectedWorker) {
      editForm.value.workerName = selectedWorker.name;
    }
  }

  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }
};

// 保存VD_TEAM_WORKER_LIST
const saveLIST = async () => {
  try {
    if (!editFormRef.value) {
      throw new Error("表单引用未初始化");
    }

    await editFormRef.value.validate();
    progressBar.value?.start();
    // Prepare payload, ensuring all required fields are included
    const payload = {
      ...editForm.value, // Spread current form values
      // userId: localStorage.getItem("userId"), // Set/overwrite with operator user ID from localStorage
    };

    let res;
    if (isAddMode.value) {
      res = await addLIST(payload);
    } else {
      res = await updateLIST(payload);
    }

    if (res.code === 200) {
      ElMessage.success("保存成功");
      getList();

      if (showRightPanel.value && gridLayoutRef.value) {
        gridLayoutRef.value.toggleRightPanel();
      }

      isAddMode.value = false;
      currentRowIndex.value = -1;
      currentLISTId.value = null;
      LISTDetail.value = null;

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
    if (currentLISTId.value) {
      if (LISTDetail.value) {
        editForm.value = {
          ...JSON.parse(JSON.stringify(LISTDetail.value)),
        };
      }
    } else if (LISTList.value.length > 0) {
      const firstRow = LISTList.value[0];
      if (firstRow && firstRow.teamName) {
        currentRowIndex.value = 0;
        currentLISTId.value = firstRow.teamName;
        LISTDetail.value = JSON.parse(JSON.stringify(firstRow));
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
const handleSortChange = (sortInfo) => {
  const { prop, order } = sortInfo;

  if (!prop || !order) {
    return;
  }

  LISTList.value.sort((a, b) => {
    let valueA = a[prop];
    let valueB = b[prop];

    valueA = valueA === null || valueA === undefined ? "" : valueA;
    valueB = valueB === null || valueB === undefined ? "" : valueB;

    if (typeof valueA === "string" && typeof valueB === "string") {
      if (order === "ascending") {
        return valueA.localeCompare(valueB);
      }
      return valueB.localeCompare(valueA);
    } else if (typeof valueA === "number" && typeof valueB === "number") {
      if (order === "ascending") {
        return valueA - valueB;
      }
      return valueB - valueA;
    } else if (prop.includes("Time") || prop.includes("Date")) {
      const dateA = valueA ? new Date(valueA).getTime() : 0;
      const dateB = valueB ? new Date(valueB).getTime() : 0;

      if (order === "ascending") {
        return dateA - dateB;
      }
      return dateB - dateA;
    } else {
      if (order === "ascending") {
        return valueA > valueB ? 1 : -1;
      }
      return valueA < valueB ? 1 : -1;
    }
  });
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

// 处理单元格编辑更新
const handleCellUpdate = async (updateData) => {
  const { row, prop, newValue } = updateData;
  row[prop] = newValue;

  try {
    progressBar.value?.start();

    const payload = {
      ...row,
      [prop]: newValue,
      userId: localStorage.getItem("userId"),
    };

    const res = await updateLIST(payload);

    if (res.code === 200) {
      ElMessage.success("更新成功");

      if (currentLISTId.value === row.teamName) {
        editForm.value[prop] = newValue;
      }

      if (showRightPanel.value && gridLayoutRef.value) {
        gridLayoutRef.value.toggleRightPanel();
      }
    }
  } catch (error) {
    console.error("表格编辑更新失败:", error);
    ElMessage.error("更新失败，请重试");
  } finally {
    progressBar.value?.complete();
  }
};

const fetchWorkerOptions = async () => {
  try {
    // progressBar.value?.start(); // Optional: 根据需要启用
    const res = await listStaff({}); // 假设 listStaff 不需要特定参数，或者传递一个空对象
    if (res && res.code == 200 && res.rows) {
      workerOptions.value = res.rows.map((item) => ({
        id: item.workerId, // 假设 id 字段是 userId
        name: item.workerName, // 假设 name 字段是 userName
      }));
      console.log("成员列表获取成功:", workerOptions.value);
    } else {
      console.error("获取成员列表失败:", res);
      ElMessage.error(res?.msg || "获取成员列表失败");
      workerOptions.value = []; // 出错时清空或设置为默认
    }
  } catch (error) {
    console.error("获取成员列表异常:", error);
    ElMessage.error("获取成员列表异常");
    workerOptions.value = []; // 异常时清空或设置为默认
  } finally {
    // progressBar.value?.complete(); // Optional
  }
};

// 获取工种列表
const fetchTradeOptions = async () => {
  try {
    // progressBar.value?.start(); // Optional: if you want a progress bar for this
    const res = await listDICT({ dictType: "sys_job_type" }); // Assuming listDICT might need a parameter like dictType, adjust if necessary. If no params, use listDICT().
    if (res && (res.code === 200 || res.data)) {
      // Adjust condition based on actual API response structure
      const sourceData = res.data || res.rows || []; // Adapt based on where the array is in the response
      tradeOptions.value = sourceData.map((item) => ({
        value: item.jobCode, // Backend value
        label: item.jobName, // Display name
      }));
      console.log("工种列表获取成功:", tradeOptions.value);
    } else {
      console.error("获取工种列表失败:", res);
      ElMessage.error(res?.msg || "获取工种列表失败");
      tradeOptions.value = []; // Clear or set to default on error
    }
  } catch (error) {
    console.error("获取工种列表异常:", error);
    ElMessage.error("获取工种列表异常");
    tradeOptions.value = []; // Clear or set to default on error
  } finally {
    // progressBar.value?.complete(); // Optional
  }
};

// 获取班组列表
const fetchTeamOptions = async () => {
  try {
    const res = await teamInforList({}); // 假设 teamInforList 不需要特定参数
    if (res && res.code === 200 && res.rows) {
      // 假设数据在 res.rows
      teamOptions.value = res.rows.map((item) => ({
        id: item.teamId, // 假设班组ID字段为 teamId
        name: item.teamName, // 假设班组名称字段为 teamName
      }));
      console.log("班组列表获取成功:", teamOptions.value);
    } else {
      console.error("获取班组列表失败:", res);
      ElMessage.error(res?.msg || "获取班组列表失败");
      teamOptions.value = [];
    }
  } catch (error) {
    console.error("获取班组列表异常:", error);
    ElMessage.error("获取班组列表异常");
    teamOptions.value = [];
  }
};

const fetchTeamTypeOptions = async () => {
  try {
    // progressBar.value?.start(); // 可选，根据需要启用进度条
    const res = await teamtypeList({}); // 调用 teamtypeList 接口
    if (res && res.code === 200 && res.rows) {
      // 假设数据在 res.rows
      teamTypeOptions.value = res.rows.map((item) => ({
        value: item.shiftTypeName, // 假设班制类型代码字段为 typeCode
        label: item.shiftTypeName, // 假设班制类型名称字段为 typeName
      }));
      console.log("班制类型列表获取成功:", teamTypeOptions.value);
    } else {
      console.error("获取班制类型列表失败:", res);
      ElMessage.error(res?.msg || "获取班制类型列表失败");
      teamTypeOptions.value = []; // 出错时清空
    }
  } catch (error) {
    console.error("获取班制类型列表异常:", error);
    ElMessage.error("获取班制类型列表异常");
    teamTypeOptions.value = []; // 异常时清空
  } finally {
    // progressBar.value?.complete(); // 可选
  }
};

const handleWorkerChange = (selectedUserId) => {
  const selectedWorker = workerOptions.value.find(
    (w) => w.id === selectedUserId
  );
  if (selectedWorker) {
    editForm.value.workerName = selectedWorker.name;
  } else {
    // 如果清空选择，也清空 workerName
    editForm.value.workerName = null;
  }
};

const handleTeamChange = (selectedTeamId) => {
  const selectedTeam = teamOptions.value.find(
    (team) => team.id === selectedTeamId
  );
  if (selectedTeam) {
    editForm.value.teamName = selectedTeam.name;
  } else {
    editForm.value.teamName = null;
  }
};

// 组件卸载时移除事件监听
onUnmounted(() => {});

// 新增的方法，供父组件调用
const clearSearchInput = () => {
  searchValue.value = "";
};

defineExpose({
  clearSearchInput,
});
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
.detail-section {
  margin-bottom: 5px;
  padding-bottom: 5px;
}
</style>
