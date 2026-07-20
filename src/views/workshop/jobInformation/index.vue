<template>
  <div class="app-container">
    <div class="header-container" style="height: 100vh">
      <!-- 使用栅栏布局组件 -->
      <GridLayout
        ref="gridLayoutRef"
        v-model:showRightPanel="showRightPanel"
        :showGridIcon="showGridIcon"
        :defaultRightPanelWidth="33"
        :storageKey="DICTRightPanelWidth"
        @panel-toggle="handlePanelToggle"
      >
        <!-- 左侧面板内容 -->
        <template #left-panel>
          <!-- 页面头部 -->
          <div class="header-container">
            <PageHeader
              ref="pageHeaderRef"
              :searchPlaceholder="`请输入搜索内容`"
              :searchInputValue="currentSearchText"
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
              :data="DICTList"
              :columns="tableColumns"
              :loading="loading"
              :height="tableHeight"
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
          <h3 class="panel-title">{{ isAddMode ? `新增工种` : `工种详情` }}</h3>
          <div class="right-content">
            <div v-if="!DICTDetail && !isAddMode" class="info-placeholder">
              请选择一条记录查看详细信息
            </div>
            <div v-else class="detail-content" style="padding: 10px">
              <div v-if="DICTDetailLoading" class="loading-indicator">
                加载中...
              </div>
              <div v-else>
                <!-- 编辑表单 -->
                <el-form
                  :model="editForm"
                  :rules="formRules"
                  ref="editFormRef"
                  class="edit-form"
                  :label-position="labelPosition"
                  label-width="110px"
                >
                  <div class="detail-section">
                    <!-- <div class="section-title">工种代号：</div> -->
                    <div class="section-value">
                      <el-form-item prop="jobCode" label="工种代号：">
                        <div class="input-wrapper">
                          <el-input
                            v-model="editForm.jobCode"
                            placeholder="请输入工种代号"
                            :disabled="!isAddMode"
                          />
                        </div>
                      </el-form-item>
                    </div>
                  </div>
                  <div class="detail-section">
                    <!-- <div class="section-title">工种简称：</div> -->
                    <div class="section-value">
                      <el-form-item prop="jobName" label="工种简称：">
                        <div class="input-wrapper">
                          <el-input
                            v-model="editForm.jobName"
                            placeholder="请输入工种简称"
                          />
                        </div>
                      </el-form-item>
                    </div>
                  </div>

                  <div class="detail-section">
                    <!-- <div class="section-title">工种描述：</div> -->
                    <div class="section-value">
                      <el-form-item prop="jobDescription" label="工种描述：">
                        <div class="input-wrapper">
                          <el-input
                            type="textarea"
                            :rows="3"
                            v-model="editForm.jobDescription"
                            placeholder="请输入工种描述"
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
                            type="textarea"
                            :rows="3"
                            v-model="editForm.remark"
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
  listDICT,
  getDICT,
  delDICT,
  addDICT,
  updateDICT,
} from "@/api/workshop/DICT";
import { ElMessage } from "element-plus";
import { useRouter } from "vue-router";

const DICTRightPanelWidth = "jobInformation_rightPanelWidth_storageKey"; // 定义用于GridLayout的storageKey

// 路由
const router = useRouter();

// 组件引用
const pageHeaderRef = ref(null);
const progressBar = ref(null);
const customTableRef = ref(null);
const editFormRef = ref(null);
const gridLayoutRef = ref(null);
const tableContainerRef = ref(null); // 为 table-container div 定义模板引用

// 数据状态
const DICTList = ref([]);
const loading = ref(false);
const isAddMode = ref(false);
const showRightPanel = ref(false);
const showGridIcon = ref(true);
const DICTDetail = ref(null);
const DICTDetailLoading = ref(false);
const currentDICTId = ref(null);
const selectedRows = ref([]);
const currentRowIndex = ref(-1);
const isLoading = ref(false);
const hasMoreData = ref(true);

// 表单数据
const editForm = ref({
  jobCode: null,
  jobName: null,
  jobDescription: null,
  remark: null,
});
const labelPosition = ref("right");
// 表单验证规则
const formRules = {
  jobCode: [{ required: true, message: "工种代号不能为空", trigger: "blur" }],
  // 这里可以为 jobName, jobDescription 也添加规则，如果需要的话
};

// 表格高度，动态计算
const tableHeight = computed(() => {
  return window.innerHeight - 200 + "px";
});

// 表格列配置
const tableColumns = ref([
  {
    prop: "jobCode",
    label: "工种代号",
    width: 120,
    contentMode: "ellipsis",
    align: "center",
  },
  {
    prop: "jobName",
    label: "工种简称",
    width: 200,
    editable: true,
    contentMode: "ellipsis",
    align: "center",
  },
  {
    prop: "jobDescription",
    label: "工种描述",
    minWidth: 200,
    editable: true,
    contentMode: "ellipsis",
  },
  {
    prop: "remark",
    label: "备注",
    minWidth: 200,
    editable: true,
    contentMode: "ellipsis",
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
  jobName: null,
  jobDescription: null,
  remark: null,
  searchValue: null,
  pageNum: 1,
  pageSize: 20,
});

// 当前搜索文本
const currentSearchText = ref("");

// 生命周期钩子
onMounted(() => {
  getList();
});

// 获取工种列表
const getList = async () => {
  try {
    progressBar.value?.start();
    const res = await listDICT(queryParams.value);

    if (res.code === 200) {
      DICTList.value = res.rows.map((item) => ({
        ...item,
        id: item.jobCode,
      }));
      pagination.value.total = res.total;
    }
  } catch (error) {
    console.error("获取工种列表失败:", error);
  } finally {
    progressBar.value?.complete();
  }
};

// 处理搜索
const handleSearch = (value) => {
  currentSearchText.value = value || "";
  queryParams.value.searchValue = value || null;
  queryParams.value.pageNum = 1;
  hasMoreData.value = true;
  getList();
};

// 处理清空
const handleClear = () => {
  currentSearchText.value = "";
  queryParams.value.searchValue = null;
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
    saveDICT();
  }
};

// 新增工种
const handleAdd = () => {
  isAddMode.value = true;

  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }

  editForm.value = {
    jobCode: null,
    jobName: null,
    jobDescription: null,
    remark: null,
  };

  DICTDetail.value = {};
  currentRowIndex.value = -1;
  currentDICTId.value = null;

  if (customTableRef.value) {
    customTableRef.value.clearSelection();
  }
};

// 删除工种
const handleDelete = async () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning("请先勾选要删除的工种");
    return;
  }

  const jobCodes = selectedRows.value.map((row) => row.jobCode);

  try {
    progressBar.value?.start();
    const res = await delDICT({ jobCodes: jobCodes });

    if (res && res.code === 200) {
      ElMessage.success("删除成功");
      selectedRows.value = [];
      currentRowIndex.value = -1;
      currentDICTId.value = null;
      DICTDetail.value = null;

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
  queryParams.value = {
    jobName: null,
    jobDescription: null,
    remark: null,
    searchValue: null,
    pageNum: 1,
    pageSize: 20,
  };

  hasMoreData.value = true;
  currentRowIndex.value = -1;
  currentDICTId.value = null;
  DICTDetail.value = null;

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
  currentDICTId.value = row.jobCode;

  DICTDetail.value = JSON.parse(JSON.stringify(row));
  editForm.value = {
    ...JSON.parse(JSON.stringify(row)),
  };

  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }
};

// 保存工种
const saveDICT = async () => {
  try {
    if (!editFormRef.value) {
      throw new Error("表单引用未初始化");
    }

    await editFormRef.value.validate();

    progressBar.value?.start();

    let res;
    if (isAddMode.value) {
      res = await addDICT(editForm.value);
    } else {
      res = await updateDICT(editForm.value);
    }

    if (res.code === 200) {
      ElMessage.success("保存成功");
      getList();

      if (showRightPanel.value && gridLayoutRef.value) {
        gridLayoutRef.value.toggleRightPanel();
      }

      isAddMode.value = false;
      currentRowIndex.value = -1;
      currentDICTId.value = null;
      DICTDetail.value = null;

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
    if (currentDICTId.value) {
      if (DICTDetail.value) {
        editForm.value = {
          ...JSON.parse(JSON.stringify(DICTDetail.value)),
        };
      }
    } else if (DICTList.value.length > 0) {
      const firstRow = DICTList.value[0];
      if (firstRow && firstRow.jobCode) {
        currentRowIndex.value = 0;
        currentDICTId.value = firstRow.jobCode;
        DICTDetail.value = JSON.parse(JSON.stringify(firstRow));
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

  DICTList.value.sort((a, b) => {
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
      jobCode: row.jobCode,
      [prop]: newValue,
    };

    const res = await updateDICT(updateData);

    if (res.code === 200) {
      ElMessage.success("更新成功");

      if (currentDICTId.value === row.jobCode) {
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
</style>
