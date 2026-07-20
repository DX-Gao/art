<template>
  <div class="app-container">
    <div class="header-container" style="height: 100vh">
      <!-- 使用栅栏布局组件 -->
      <GridLayout
        ref="gridLayoutRef"
        v-model:showRightPanel="showRightPanel"
        :showGridIcon="showGridIcon"
        :defaultRightPanelWidth="33"
        :storageKey="TeamRightPanelWidth"
        @panel-toggle="handlePanelToggle"
      >
        <!-- 左侧面板内容 -->
        <template #left-panel>
          <!-- 页面头部 -->
          <div class="header-container">
            <page-header
              ref="pageHeaderRef"
              :showSearchBox="false"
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
              @clear="handleClear"
              @icon-click="handleIconClick"
              class="custom-header"
            >
              <template #after-search-button>
                <div
                  style="display: flex; align-items: center; margin-left: 8px"
                >
                  <el-input
                    v-model="queryParams.teamName"
                    placeholder="请输入班组名称"
                    class="custom-search-input"
                    clearable
                  />
                  <el-input
                    v-model="queryParams.teamCode"
                    placeholder="请输入班组代号"
                    class="custom-search-input"
                    clearable
                  />
                  <el-input
                    v-model="queryParams.teamDesc"
                    placeholder="请输入班组描述"
                    class="custom-search-input"
                    clearable
                  />
                  <el-button
                    type="primary"
                    class="search-btn"
                    @click="handleSearch"
                    >搜索</el-button
                  >
                </div>
              </template>
            </page-header>
          </div>

          <!-- 自定义表格 -->
          <div
            class="table-container"
            ref="tableContainerRef"
            @scroll="handleTableScroll"
          >
            <CustomTable
              ref="customTableRef"
              :data="teamList"
              :columns="tableColumns"
              :loading="loading"
              height="100%"
              :showSelection="true"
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
          <h3 class="panel-title">{{ isAddMode ? `新增班组` : `班组详情` }}</h3>
          <div class="right-content">
            <div v-if="!TeamDetail && !isAddMode" class="info-placeholder">
              请选择一条记录查看详细信息
            </div>
            <div v-else class="role-detail" style="padding: 10px">
              <div v-if="TeamDetailLoading" class="loading-indicator">
                加载中...
              </div>
              <div v-else>
                <div class="form-container">
                  <!-- 编辑表单 -->
                  <el-form
                    :model="editForm"
                    ref="editFormRef"
                    class="edit-form"
                    :label-position="labelPosition"
                    :rules="formRules"
                    label-width="120px"
                  >
                    <div class="form-item-container">
                      <el-form-item prop="teamCode" label="班组代号：">
                        <div class="input-wrapper">
                          <el-input
                            v-model="editForm.teamCode"
                            placeholder="请输入班组代号"
                            :disabled="!isAddMode"
                          />
                        </div>
                      </el-form-item>
                    </div>
                    <div class="form-item-container">
                      <el-form-item prop="teamName" label="班组名称：">
                        <div class="input-wrapper">
                          <el-input
                            v-model="editForm.teamName"
                            placeholder="请输入班组名称"
                          />
                        </div>
                      </el-form-item>
                    </div>
                    <div class="form-item-container">
                      <el-form-item prop="teamDesc" label="班组描述：">
                        <div class="input-wrapper">
                          <el-input
                            type="textarea"
                            :rows="3"
                            v-model="editForm.teamDesc"
                            placeholder="请输入班组描述"
                          />
                        </div>
                      </el-form-item>
                    </div>
                    <div class="form-item-container">
                      <el-form-item prop="teamWorkshop" label="所属车间：">
                        <div class="input-wrapper">
                          <el-select
                            v-model="editForm.teamWorkshop"
                            placeholder="请选择所属车间"
                          >
                            <el-option
                              v-for="item in workshopList"
                              :key="item.workshopId"
                              :label="item.workshopId"
                              :value="item.workshopId"
                            />
                          </el-select>
                        </div>
                      </el-form-item>
                    </div>
                    <div class="form-item-container">
                      <el-form-item prop="planner" label="对应计划员：">
                        <div class="input-wrapper">
                          <el-select
                            v-model="editForm.planner"
                            placeholder="请选择对应计划员"
                          >
                            <el-option
                              v-for="item in plannerList"
                              :key="item.workerNo"
                              :label="item.workerName"
                              :value="item.workerNo"
                            />
                          </el-select>
                        </div>
                      </el-form-item>
                    </div>
                    <div class="form-item-container">
                      <el-form-item prop="specialTag" label="特别标记：">
                        <div class="input-wrapper">
                          <el-input
                            v-model="editForm.specialTag"
                            placeholder="请输入特别标记"
                          />
                        </div>
                      </el-form-item>
                    </div>
                    <div class="form-item-container">
                      <el-form-item prop="remark" label="备注：">
                        <div class="input-wrapper">
                          <el-input
                            v-model="editForm.remark"
                            placeholder="请输入备注"
                          />
                        </div>
                      </el-form-item>
                    </div>
                    <div v-if="!isAddMode" class="form-item-container">
                      <el-form-item label="操作人：">
                        <div class="input-wrapper">
                          <el-input v-model="editForm.operator" disabled />
                        </div>
                      </el-form-item>
                    </div>
                    <div v-if="!isAddMode" class="form-item-container">
                      <el-form-item label="操作时间：">
                        <div class="input-wrapper">
                          <el-input v-model="editForm.operateTime" disabled />
                        </div>
                      </el-form-item>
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
import { ref, onMounted } from "vue";
import PageHeader from "@/components/PageHeader/index.vue";
import CustomTable from "@/components/CustomTable/index.vue";
import ProgressBar from "@/components/ProgressBar/index.vue";
import GridLayout from "@/components/GridLayout/index.vue";
import {
  addTeam,
  editTeam,
  removeBatchTeam,
  queryListTeam,
  getWorkSHopList,
} from "@/api/workshop/teamInfo";
import { getPlannerList } from "@/api/productionplan/teamhomeworkplan";
import { ElMessage } from "element-plus";
import { useRouter } from "vue-router";

const TeamRightPanelWidth = "teamInformation_rightPanelWidth_storageKey"; // 定义用于GridLayout的storageKey

// 路由
const router = useRouter();

// 组件引用
const pageHeaderRef = ref(null);
const progressBar = ref(null);
const customTableRef = ref(null);
const editFormRef = ref(null);
const gridLayoutRef = ref(null);
const tableContainerRef = ref(null);

// 数据状态
const teamList = ref([]);
const loading = ref(false);
const isAddMode = ref(false);
const showRightPanel = ref(false);
const showGridIcon = ref(true);
const TeamDetail = ref(null);
const TeamDetailLoading = ref(false);
const currentTeamId = ref(null);
const selectedRows = ref([]);
const currentRowIndex = ref(-1);
const isLoading = ref(false);
const hasMoreData = ref(true);
const workshopList = ref([]);
const plannerList = ref([]);

// 表单数据
const editForm = ref({
  teamId: null, // 主键，不显示
  teamCode: null, // 班组代号
  teamName: null, // 班组名称
  teamDesc: null, // 班组描述
  teamWorkshop: null, // 班组所属车间
  planner: null, // 对应计划员
  specialTag: null, // 特别标记
  remark: null, // 备注
  operator: null, // 操作人
  operateTime: null, // 操作时间
});

const labelPosition = ref("right");

// 表单验证规则
const formRules = ref({
  teamCode: [{ required: true, message: "班组代号不能为空", trigger: "blur" }],
  teamName: [{ required: true, message: "班组名称不能为空", trigger: "blur" }],
  teamDesc: [{ required: true, message: "班组描述不能为空", trigger: "blur" }],
  teamWorkshop: [
    { required: true, message: "所属车间不能为空", trigger: "change" },
  ],
  planner: [
    { required: true, message: "对应计划员不能为空", trigger: "change" },
  ],
  specialTag: [
    { required: true, message: "特别标记不能为空", trigger: "blur" },
  ],
  remark: [{ required: true, message: "备注不能为空", trigger: "blur" }],
});

// 表格列配置
const tableColumns = ref([
  {
    prop: "teamCode",
    label: "班组代号",
    width: 120,
    editable: true,
    contentMode: "ellipsis",
    align: "center",
  },
  {
    prop: "teamName",
    label: "班组名称",
    width: 150,
    editable: true,
    contentMode: "ellipsis",
    align: "center",
  },
  {
    prop: "teamDesc",
    label: "班组描述",
    minWidth: 200,
    editable: true,
    contentMode: "ellipsis",
  },
  {
    prop: "teamWorkshop",
    label: "所属车间",
    width: 150,
    editable: true,
    contentMode: "ellipsis",
    align: "center",
  },
  {
    prop: "planner",
    label: "对应计划员",
    width: 120,
    editable: true,
    contentMode: "ellipsis",
    align: "center",
  },
  {
    prop: "specialTag",
    label: "特别标记",
    width: 120,
    editable: true,
    contentMode: "ellipsis",
    align: "center",
  },
  {
    prop: "remark",
    label: "备注",
    width: 120,
    editable: true,
    contentMode: "ellipsis",
    align: "center",
  },
  {
    prop: "operator",
    label: "操作人",
    width: 120,
    editable: false,
    contentMode: "ellipsis",
    align: "center",
  },
  {
    prop: "operateTime",
    label: "操作时间",
    width: 180,
    editable: false,
    contentMode: "ellipsis",
    align: "center",
  },
]);

// 查询参数
const queryParams = ref({
  teamName: "", // 班组名称
  teamCode: "", // 班组代号
  teamDesc: "", // 班组描述
});

// 生命周期钩子
onMounted(() => {
  getList();
  // 车间下拉列表
  getWorkshopList();
  // 计划员下拉列表
  loadPlannerList();
});

// 获取班组列表
const getList = async () => {
  try {
    progressBar.value?.start();
    // 这里调用API获取班组列表数据
    const res = await queryListTeam(queryParams.value);

    if (res.code === 200) {
      teamList.value = res.data.map((item) => ({
        ...item,
        teamId: item.teamId, // 使用teamId作为表格行的唯一标识
      }));
    }
  } catch (error) {
    console.error("获取班组列表失败:", error);
  } finally {
    progressBar.value?.complete();
  }
};

// 处理搜索
const handleSearch = () => {
  hasMoreData.value = true;
  getList();
};

// 处理清空
const handleClear = () => {
  queryParams.value.teamName = "";
  queryParams.value.teamCode = "";
  queryParams.value.teamDesc = "";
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
    saveTeam();
  }
};

// 新增班组
const handleAdd = () => {
  isAddMode.value = true;

  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }

  editForm.value = {
    teamId: null,
    teamCode: null,
    teamName: null,
    teamDesc: null,
    teamWorkshop: null,
    planner: null,
    specialTag: null,
    remark: null,
    operator: null,
    operateTime: null,
  };

  TeamDetail.value = {};
  currentRowIndex.value = -1;
  currentTeamId.value = null;

  if (customTableRef.value) {
    customTableRef.value.clearSelection();
  }
};

// 删除班组
const handleDelete = async () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning("请先勾选要删除的班组");
    return;
  }

  const teamIds = selectedRows.value.map((row) => row.teamId);

  try {
    progressBar.value?.start();
    const res = await removeBatchTeam(teamIds);

    if (res && res.code === 200) {
      ElMessage.success("删除成功");
      selectedRows.value = [];
      currentRowIndex.value = -1;
      currentTeamId.value = null;
      TeamDetail.value = null;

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
  queryParams.value = {
    teamName: "",
    teamCode: "",
    teamDesc: "",
  };

  hasMoreData.value = true;
  currentRowIndex.value = -1;
  currentTeamId.value = null;
  TeamDetail.value = null;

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
  currentTeamId.value = row.teamId;

  TeamDetail.value = JSON.parse(JSON.stringify(row));
  editForm.value = {
    ...JSON.parse(JSON.stringify(row)),
  };

  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }
};

// 保存班组
const saveTeam = async () => {
  try {
    if (!editFormRef.value) {
      throw new Error("表单引用未初始化");
    }

    await editFormRef.value.validate();

    progressBar.value?.start();

    let res;
    if (isAddMode.value) {
      res = await addTeam(editForm.value);
    } else {
      res = await editTeam(editForm.value);
    }

    if (res.code === 200) {
      ElMessage.success("保存成功");
      getList();

      if (showRightPanel.value && gridLayoutRef.value) {
        gridLayoutRef.value.toggleRightPanel();
      }

      isAddMode.value = false;
      currentRowIndex.value = -1;
      currentTeamId.value = null;
      TeamDetail.value = null;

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
    if (currentTeamId.value) {
      if (TeamDetail.value) {
        editForm.value = {
          ...JSON.parse(JSON.stringify(TeamDetail.value)),
        };
      }
    } else if (teamList.value.length > 0) {
      const firstRow = teamList.value[0];
      if (firstRow && firstRow.teamId) {
        currentRowIndex.value = 0;
        currentTeamId.value = firstRow.teamId;
        TeamDetail.value = JSON.parse(JSON.stringify(firstRow));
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

  teamList.value.sort((a, b) => {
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

    const updateData = {
      teamId: row.teamId,
      [prop]: newValue,
    };

    const res = await editTeam(updateData);

    if (res.code === 200) {
      ElMessage.success("更新成功");

      if (currentTeamId.value === row.teamId) {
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

// 获取车间下拉列表
const getWorkshopList = async () => {
  const res = await getWorkSHopList();
  workshopList.value = res.rows;
};

// 获取计划员下拉列表
const loadPlannerList = async () => {
  const res = await getPlannerList();
  plannerList.value = res.data;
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

  /* 右侧面板内部样式 */
  :deep(.right-panel) {
    background: #272f38;
    border-radius: 8px;
    box-shadow: -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
      2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
      -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
    padding: 10px;
    height: calc(100vh - 140px) !important;

    .form-container {
      width: 100%;
      overflow: auto; /* 确保可以滚动 */
      scrollbar-width: none; /* Firefox */
      -ms-overflow-style: none; /* IE/Edge */

      &::-webkit-scrollbar {
        display: none; /* Chrome/Safari/Opera */
      }
    }

    .form-item-container {
      width: 100%;
      margin-bottom: 7px;

      /* 统一输入框宽度 */
      :deep(.el-input),
      :deep(.el-textarea) {
        width: 100%;
      }

      /* 文本域特殊处理 */
      :deep(.el-textarea .el-textarea__inner) {
        min-height: 80px !important;
        resize: vertical;
      }
    }
  }

  .custom-header {
    flex: 1;

    :deep(.right-icons) {
      display: none !important;
    }
  }
}

.loading-indicator {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.7);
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
    background-color: #333a44;
    box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.15) inset,
      -1px -1px 4px 0px rgba(59, 68, 81, 0.5),
      1px 1px 2px 0px rgba(0, 0, 0, 0.5);
  }
}
.custom-search-section {
  display: flex;
  align-items: center;
  padding: 6px;
  background-color: #3f444d;
  border-radius: 8px;
  margin-bottom: 6px;
}

.custom-search-input {
  width: 180px;
  margin-right: 8px;

  :deep(.el-input__wrapper) {
    background-color: #ccd4db;
    border: none;
    border-radius: 8px;
    box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
      2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset;
    padding: 0 12px;
    height: 36px;
  }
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
</style>
