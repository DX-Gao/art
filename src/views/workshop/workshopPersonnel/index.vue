<template>
  <div class="dict-container">
    <!-- 使用栅栏布局组件 -->
    <GridLayout
      ref="gridLayoutRef"
      v-model:showRightPanel="showRightPanel"
      :showGridIcon="showGridIcon"
      :defaultRightPanelWidth="33"
      @panel-toggle="handlePanelToggle"
    >
      <!-- 左侧面板内容 -->
      <template #left-panel>
        <!-- 页面头部 -->
        <div class="header-container">
          <PageHeader
            ref="pageHeaderRef"
            searchPlaceholder="请输入字符串"
            :showSearchBox="true"
            :showAddIcon="true"
            :showDeleteIcon="true"
            :showFileIcon="true"
            :showSearchIcon="false"
            :showRefreshIcon="true"
            :showImport="false"
            :showExport="true"
            :showPrint="false"
            :defaultActiveIcon="'add'"
            :searchInputValue="searchValue"
            @search="handleSearch"
            @icon-click="handleIconClick"
            @clear="handleClear"
            class="custom-header"
          />
        </div>

        <!-- 自定义表格 -->
        <div class="table-container" ref="tableContainerRef">
          <CustomTableNew
            ref="customTableRef"
            :data="tableData"
            :columns="tableColumns"
            :loading="loading"
            height="100%"
            :showSelection="true"
            :showTotalCount="true"
            @handleCellClick="handleCellClick"
            @selection-change="handleSelectionChange"
            @column-change="handleColumnChange"
            @row-click="handleRowClick"
            @sort-change="handleSortChange"
          />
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
          {{ isAddMode ? "新增人员信息" : "车间人员信息" }}
        </h3>
        <div class="right-content">
          <div v-if="!dictDetail" class="info-placeholder">
            {{ isAddMode ? "请填写人员信息" : "选择一个车间人员信息" }}
          </div>
          <div v-else class="dict-detail">
            <div v-if="dictDetailLoading" class="loading-indicator">
              加载中...
            </div>
            <div v-else class="detail-content">
              <!-- 编辑表单 -->
              <el-form
                ref="dictFormRef"
                :model="editForm"
                :rules="rules"
                class="edit-form"
                label-width="100px"
              >
                <div class="detail-section">
                  <!-- <div class="section-title">工号：</div> -->
                  <div class="section-value">
                    <el-form-item prop="workerNo" label="工号:">
                      <div class="input-wrapper">
                        <el-input
                          v-model="editForm.workerNo"
                          maxlength="10"
                          placeholder="请输入工号"
                        />
                      </div>
                    </el-form-item>
                  </div>
                </div>
                <div class="detail-section">
                  <!-- <div class="section-title">姓名：</div> -->
                  <div class="section-value">
                    <el-form-item prop="workerName" label="姓名:">
                      <div class="input-wrapper">
                        <el-input
                          v-model="editForm.workerName"
                          maxlength="6"
                          placeholder="请输入姓名"
                        />
                      </div>
                    </el-form-item>
                  </div>
                </div>
                <div class="detail-section">
                  <!-- <div class="section-title">岗位：</div> -->
                  <div class="section-value">
                    <el-form-item prop="postName" label="岗位:">
                      <div
                        class="input-wrapper"
                        style="background-color: #fcfefd !important"
                      >
                        <el-select
                          v-model="editForm.postName"
                          placeholder="请选择岗位"
                          style="width: 100%"
                        >
                          <el-option
                            v-for="dict in positionOptions"
                            :key="dict.postName"
                            :label="dict.postName"
                            :value="dict.postName"
                          />
                        </el-select>
                      </div>
                    </el-form-item>
                  </div>
                </div>
                <div class="detail-section">
                  <!-- <div class="section-title">级别：</div> -->
                  <div class="section-value">
                    <el-form-item prop="levels" label="级别:">
                      <div class="input-wrapper">
                        <el-input
                          v-model="editForm.levels"
                          maxlength="10"
                          placeholder="请输入级别"
                        />
                      </div>
                    </el-form-item>
                  </div>
                </div>
                <div class="detail-section">
                  <!-- <div class="section-title">工种：</div> -->
                  <div class="section-value">
                    <el-form-item prop="jobCode" label="工种:">
                      <div
                        class="input-wrapper"
                        style="background-color: #fcfefd !important"
                      >
                        <el-select
                          v-model="editForm.jobCode"
                          placeholder="请选择工种"
                          style="width: 100%"
                        >
                          <el-option
                            v-for="dict in jobTypeOptions"
                            :key="dict.jobCode"
                            :label="dict.jobName"
                            :value="dict.jobCode"
                          />
                        </el-select>
                      </div>
                    </el-form-item>
                  </div>
                </div>

                <div class="detail-section">
                  <!-- <div class="section-title">登录用户ID：</div> -->
                  <div class="section-value">
                    <el-form-item prop="userId" label="登录用户ID:">
                      <div
                        class="input-wrapper"
                        style="background-color: #fcfefd !important"
                      >
                        <el-select
                          v-model="selectedEmployeeNumber"
                          style="width: 100%"
                          filterable
                          @change="handleEmployeeChange"
                          placeholder="请选择登录用户"
                        >
                          <el-option
                            v-for="item in simpleMockData"
                            :key="item.workerNo"
                            :label="item.workerName"
                            :value="item.workerId"
                          />
                        </el-select>
                      </div>
                    </el-form-item>
                  </div>
                </div>
                <div class="detail-section">
                  <!-- <div class="section-title">登录用户名：</div> -->
                  <div class="section-value">
                    <el-form-item label="登录用户名:">
                      <div class="input-wrapper">
                        <el-input
                          v-model="editForm.userNumber"
                          placeholder="请输入登录用户名"
                          disabled
                        />
                      </div>
                    </el-form-item>
                  </div>
                </div>
                <div class="detail-section">
                  <!-- <div class="section-title">系统员工ID*：</div> -->
                  <div class="section-value">
                    <el-form-item label="系统员工ID*:">
                      <div class="input-wrapper">
                        <el-input v-model="editForm.workerId" disabled />
                      </div>
                    </el-form-item>
                  </div>
                </div>

                <div class="detail-section">
                  <!-- <div class="section-title">备注：</div> -->
                  <div class="section-value">
                    <el-form-item prop="remark" label="备注:">
                      <div class="input-wrapper">
                        <el-input
                          v-model="editForm.remark"
                          type="textarea"
                          placeholder="请输入内容"
                          :rows="3"
                          maxlength="100"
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
</template>

<script setup>
import { nextTick, onMounted, reactive, ref } from "vue";
import { ElMessage } from "element-plus";
import PageHeader from "@/components/PageHeader/index.vue";
import CustomTableNew from "@/components/CustomTableNew/index.vue";
import ProgressBar from "@/components/ProgressBar/index.vue";
import GridLayout from "@/components/GridLayout/index.vue";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import { useRouter } from "vue-router";
import {
  getWorkerList,
  addWorker,
  updateWorker,
  deleteWorkers,
  getWorkJobDictList,
  getPostDictList,
  getMaxWorkerId,
} from "@/api/workshop/workshopPersonnel";
import { listUser } from "@/api/system/user";

// 必须引入插件
dayjs.extend(customParseFormat);

const { proxy } = getCurrentInstance();

// 组件引用
const progressBar = ref(null);
const gridLayoutRef = ref(null);
const customTableRef = ref(null);
const tableContainerRef = ref(null);
const pageHeaderRef = ref(null);
const dictFormRef = ref(null);

// 工种和岗位选项
const jobTypeOptions = ref([]);
const positionOptions = ref([]);

// 页面状态和数据
const loading = ref(false);
const tableData = ref([]);
const originalTableData = ref([]);
const dateRange = ref([]);

// 选中行状态
const selectedRows = ref([]);
const currentRowIndex = ref(-1);
const currentWorkerNo = ref(null);

// 栅栏布局状态
const showRightPanel = ref(false);
const showGridIcon = ref(true);

// 右侧面板状态
const isAddMode = ref(false);
const dictDetail = ref(null);
const dictDetailLoading = ref(false);
const saveLoading = ref(false);

// 编辑表单
const editForm = ref({
  workerNo: undefined,
  workerName: undefined,
  postName: undefined,
  levels: undefined,
  jobCode: undefined,
  userId: undefined,
  userNumber: undefined,
  workerId: undefined,
  remark: undefined,
  updateBy: undefined,
  updateTime: undefined,
});

// 路由
const router = useRouter();
// 懒加载相关状态
const isLoading = ref(false);
const hasMoreData = ref(true);
const searchValue = ref("");
// 分页参数(用于API请求)
const pagination = ref({
  pageNum: 1,
  pageSize: 20,
  total: 0,
});

// 查询参数
const queryParams = ref({
  searchValue: "",
  pageNum: 1,
  pageSize: 20,
});

// 表单验证规则
const rules = reactive({
  workerNo: [{ required: true, message: "工号不能为空", trigger: "blur" }],
  workerName: [{ required: true, message: "姓名不能为空", trigger: "blur" }],
  postName: [{ required: true, message: "岗位不能为空", trigger: "blur" }],
  levels: [{ required: true, message: "级别不能为空", trigger: "blur" }],
  jobCode: [{ required: true, message: "工种不能为空", trigger: "blur" }],
  userId: [{ required: true, message: "登录用户ID不能为空", trigger: "blur" }],
});

// 表格列配置
const tableColumns = ref([
  {
    prop: "workerNo",
    label: "工号",
    width: 100,
    sortable: true,
    filterable: true,
  },
  {
    prop: "workerName",
    label: "姓名",
    width: 160,
    sortable: true,
    filterable: true,
  },
  {
    prop: "postName",
    label: "岗位",
    width: 160,
    sortable: true,
    filterable: true,
  },
  {
    prop: "levels",
    label: "级别",
    width: 160,
    sortable: true,
    filterable: true,
  },
  {
    prop: "jobCode",
    label: "工种",
    width: 160,
    sortable: true,
    filterable: true,
  },
  {
    prop: "userId",
    label: "登录用户ID",
    minWidth: 120,
    sortable: true,
    filterable: true,
  },
  {
    prop: "userNumber",
    label: "登录用户名",
    minWidth: 120,
    sortable: true,
    filterable: true,
  },
  {
    prop: "workerId",
    label: "系统用户ID",
    minWidth: 120,
    sortable: true,
    filterable: true,
  },
  {
    prop: "remark",
    label: "备注",
    minWidth: 120,
    sortable: true,
    filterable: true,
    showOverflowTooltip: true,
    render: (h, { row }) => {
      const remark = row.remark || "";
      const displayText =
        remark.length > 10 ? `${remark.substring(0, 10)}...` : remark;
      return h(
        "span",
        {
          attrs: {
            title: remark,
          },
        },
        displayText
      );
    },
  },
  {
    prop: "updateBy",
    label: "操作人",
    minWidth: 120,
    sortable: true,
    filterable: true,
  },
  {
    prop: "updateTime",
    label: "操作时间",
    minWidth: 160,
    sortable: true,
    filterable: true,
  },
]);

// 模拟数据-登录用户id和用户名对应关系列表
const simpleMockData = ref([]);
const selectedEmployeeNumber = ref("");
const employeeName = ref("");

// 获取用户列表
const getUserList = async () => {
  try {
    const response = await listUser();
    if (response && response.rows) {
      // 将用户列表数据转换为需要的格式
      simpleMockData.value = response.rows.map((user) => ({
        workerId: user.userId,
        workerNo: user.userId,
        workerName: user.userName,
      }));
    }
  } catch (error) {
    console.error("获取用户列表失败:", error);
    ElMessage.error("获取用户列表失败");
  }
};

// 处理员工号选择变化
const handleEmployeeChange = (workerNo) => {
  const selectedUser = simpleMockData.value.find(
    (item) => item.workerNo === workerNo
  );
  console.log("selectedUser", selectedUser);
  if (selectedUser) {
    editForm.value.userNumber = selectedUser.workerName;
    editForm.value.userId = selectedUser.workerId;
    editForm.value.workerId = selectedUser.workerId;
  } else {
    editForm.value.userNumber = "";
    editForm.value.userId = "";
    editForm.value.workerId = "";
  }
};

// 组件挂载时初始化
onMounted(() => {
  // 初始加载字典数据
  getDictList();
  // 加载工种和岗位字典
  loadDictData();
  // 加载用户列表
  getUserList();
});

// 加载工种和岗位字典
const loadDictData = async () => {
  try {
    // 获取工种字典
    const jobRes = await getWorkJobDictList();
    if (jobRes && jobRes.rows) {
      jobTypeOptions.value = jobRes.rows;
    }

    // 获取岗位字典
    const postRes = await getPostDictList();
    if (postRes && postRes.rows) {
      positionOptions.value = postRes.rows;
    }
  } catch (error) {
    console.error("加载字典数据失败:", error);
  }
};

/** 查询字典类型列表 */
const getDictList = async (isLoadMore = false) => {
  if (isLoading.value || (isLoadMore && !hasMoreData.value)) return;

  try {
    isLoading.value = true;
    loading.value = true;
    progressBar.value?.start();

    if (isLoadMore) {
      queryParams.value.pageNum++;
    }

    const params = {
      ...queryParams.value,
    };

    const response = await getWorkerList(params);

    if (response && response.rows) {
      const rows = response.rows || [];
      hasMoreData.value = rows.length >= queryParams.value.pageSize;

      if (isLoadMore) {
        originalTableData.value = [...originalTableData.value, ...rows];
        tableData.value = [...tableData.value, ...rows];
      } else {
        originalTableData.value = rows;
        tableData.value = [...rows];
      }

      pagination.value.total = response.total || 0;

      // 如果有选中的行，恢复ID
      if (
        currentRowIndex.value >= 0 &&
        currentRowIndex.value < tableData.value.length
      ) {
        const selectedRow = tableData.value[currentRowIndex.value];
        if (selectedRow && selectedRow.workerNo) {
          currentWorkerNo.value = selectedRow.workerNo;
          customTableRef.value.setCurrentRow(selectedRow);
        }
      }

      // 选中首行
      nextTick(() => {
        if (tableData.value.length > 0 && selectedRows.value.length === 0) {
          customTableRef.value.setCurrentRow(tableData.value[0]);
          selectedRows.value = [tableData.value[0]];
          currentWorkerNo.value = tableData.value[0].workerNo;
          getDictDetail(tableData.value[0].workerNo);
        }
      });
    } else {
      if (!isLoadMore) {
        originalTableData.value = [];
        tableData.value = [];
      }
      hasMoreData.value = false;
    }
  } catch (error) {
    if (!isLoadMore) {
      originalTableData.value = [];
      tableData.value = [];
    }
    hasMoreData.value = false;
  } finally {
    isLoading.value = false;
    loading.value = false;
    progressBar.value?.complete();
  }
};

// 表单重置
const resetForm = () => {
  editForm.value = {
    workerNo: undefined,
    workerName: undefined,
    postName: undefined,
    levels: undefined,
    jobCode: undefined,
    userId: undefined,
    userNumber: undefined,
    workerId: undefined,
    remark: undefined,
    updateBy: undefined,
    updateTime: undefined,
  };

  if (dictFormRef.value) {
    dictFormRef.value.resetFields();
  }
};

// 处理搜索
const handleSearch = (value) => {
  searchValue.value = value || "";
  queryParams.value.searchValue = value || "";
  queryParams.value.pageNum = 1;
  hasMoreData.value = true;
  progressBar.value?.start();
  getDictList();
};

// 处理清空
const handleClear = () => {
  searchValue.value = "";
  queryParams.value.searchValue = "";
  queryParams.value.pageNum = 1;
  hasMoreData.value = true;
  progressBar.value?.start();
  getDictList();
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
    submitForm();
  } else if (icon === "export") {
    handleExport();
  }
};

// 处理新增
const handleAdd = async () => {
  isAddMode.value = true;
  currentRowIndex.value = -1;
  currentWorkerNo.value = null;

  if (customTableRef.value) {
    customTableRef.value.clearSelection();
  }

  resetForm();

  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }

  nextTick(async () => {
    dictDetail.value = {};

    try {
      // 获取最大系统员工ID
      const response = await getMaxWorkerId();
      if (response && response.data) {
        // 将最大ID加1赋值给新记录
        editForm.value.workerId = (parseInt(response.data) + 1).toString();
      }
    } catch (error) {
      console.error("获取最大系统员工ID失败:", error);
      ElMessage.error("获取最大系统员工ID失败");
    }
  });
};

// 处理删除
const handleDelete = () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning("请先选择要删除的人员");
    return;
  }

  const workerNos = selectedRows.value.map((row) => row.workerNo);

  proxy.$modal
    .confirm(`是否要删除此人员，请确认？`)
    .then(async () => {
      try {
        progressBar.value?.start();
        const response = await deleteWorkers(workerNos);

        if (response && response.code === 200) {
          ElMessage.success("删除人员成功！");
          selectedRows.value = [];
          currentRowIndex.value = -1;
          currentWorkerNo.value = null;
          dictDetail.value = null;

          if (customTableRef.value) {
            customTableRef.value.clearSelection();
          }

          showRightPanel.value = false;
          queryParams.value.pageNum = 1;
          getDictList();
        } else {
          ElMessage.error("删除人员失败");
        }
      } catch (error) {
        console.error("删除异常:", error);
        ElMessage.error("删除人员失败");
      } finally {
        progressBar.value?.complete();
      }
    })
    .catch(() => {});
};

// 处理刷新
const handleRefresh = () => {
  queryParams.value = {
    searchValue: "",
    pageNum: 1,
    pageSize: 20,
  };
  searchValue.value = "";
  dateRange.value = [];
  hasMoreData.value = true;
  getDictList();
};

// 处理表格行点击
const handleRowClick = (row, rowIndex) => {
  isAddMode.value = false;
  currentRowIndex.value = rowIndex;

  if (!row) {
    console.error("行数据为空");
    return;
  }

  const workerNo = row.workerNo;

  if (!workerNo) {
    console.error("无法获取工号");
    return;
  }

  currentWorkerNo.value = workerNo;

  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }

  nextTick(() => {
    // 直接从列表数据中获取详情
    dictDetail.value = row;
    editForm.value = {
      workerNo: row.workerNo,
      workerName: row.workerName,
      postName: row.postName,
      levels: row.levels,
      jobCode: row.jobCode,
      userId: row.userId,
      userNumber: row.userNumber,
      workerId: row.workerId,
      remark: row.remark,
      updateBy: row.updateBy,
      updateTime: row.updateTime,
    };

    // 设置选中的员工号
    selectedEmployeeNumber.value = row.userId || "";
  });
};

// 处理表格单元格点击
const handleCellClick = (row, column) => {
  isAddMode.value = false;
  const rowIndex = tableData.value.findIndex(
    (item) => item.workerNo === row.workerNo
  );
  currentRowIndex.value = rowIndex;

  if (!row) {
    return;
  }

  const workerNo = row.workerNo;

  if (!workerNo) {
    return;
  }

  currentWorkerNo.value = workerNo;

  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }

  nextTick(() => {
    // 直接从列表数据中获取详情
    dictDetail.value = row;
    editForm.value = {
      workerNo: row.workerNo,
      workerName: row.workerName,
      postName: row.postName,
      levels: row.levels,
      jobCode: row.jobCode,
      userId: row.userId,
      userNumber: row.userNumber,
      workerId: row.workerId,
      remark: row.remark,
      updateBy: row.updateBy,
      updateTime: row.updateTime,
    };

    // 设置选中的员工号
    selectedEmployeeNumber.value = row.userId || "";
  });
};

// 处理表格选择变化
const handleSelectionChange = (selection) => {
  selectedRows.value = selection;
};

// 处理表格列顺序变化
const handleColumnChange = (newColumns) => {
  tableColumns.value = newColumns;
};

// 处理表格排序变化
const handleSortChange = (sortInfo) => {
  const { prop, order } = sortInfo;

  if (!originalTableData.value.length) {
    return;
  }

  if (!prop || !order) {
    tableData.value = [...originalTableData.value];
    return;
  }

  const sortedData = [...originalTableData.value];

  sortedData.sort((a, b) => {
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

  tableData.value = sortedData;
};

// 处理面板切换事件
const handlePanelToggle = (isOpen) => {
  showRightPanel.value = isOpen;

  if (!isOpen) {
    isAddMode.value = false;
  }

  if (isOpen && !isAddMode.value) {
    if (currentWorkerNo.value) {
      // 从列表数据中查找当前选中行的数据
      const currentRow = tableData.value.find(
        (row) => row.workerNo === currentWorkerNo.value
      );
      if (currentRow) {
        dictDetail.value = currentRow;
        editForm.value = {
          workerNo: currentRow.workerNo,
          workerName: currentRow.workerName,
          postName: currentRow.postName,
          levels: currentRow.levels,
          jobCode: currentRow.jobCode,
          userId: currentRow.userId,
          userNumber: currentRow.userNumber,
          workerId: currentRow.workerId,
          remark: currentRow.remark,
          updateBy: currentRow.updateBy,
          updateTime: currentRow.updateTime,
        };
      }
    } else if (tableData.value.length > 0) {
      const firstRow = tableData.value[0];
      if (firstRow && firstRow.workerNo) {
        currentRowIndex.value = 0;
        currentWorkerNo.value = firstRow.workerNo;
        dictDetail.value = firstRow;
        editForm.value = {
          workerNo: firstRow.workerNo,
          workerName: firstRow.workerName,
          postName: firstRow.postName,
          levels: firstRow.levels,
          jobCode: firstRow.jobCode,
          userId: firstRow.userId,
          userNumber: firstRow.userNumber,
          workerId: firstRow.workerId,
          remark: firstRow.remark,
          updateBy: firstRow.updateBy,
          updateTime: firstRow.updateTime,
        };
      }
    }
  }
};

// 处理表格滚动
const handleTableScroll = (event) => {
  const { scrollTop, scrollHeight, clientHeight } = event.target;

  if (scrollTop + clientHeight >= scrollHeight - 30) {
    if (hasMoreData.value && !isLoading.value) {
      getDictList(true);
    }
  }
};

// 提交表单
const submitForm = () => {
  if (!dictFormRef.value) return;

  dictFormRef.value.validate(async (valid) => {
    if (!valid) {
      ElMessage.warning("请填写必填项");
      return;
    }

    try {
      progressBar.value?.start();

      let response;

      if (isAddMode.value) {
        // 新增模式
        // console.log("11", editForm.value);
        response = await addWorker(editForm.value);
        if (response && response.code === 200) {
          ElMessage.success("新增人员成功！");
          queryParams.value.pageNum = 1;
          getDictList();
        } else {
          ElMessage.error("新增人员失败");
        }
      } else {
        // 编辑模式
        response = await updateWorker(editForm.value);
        if (response && response.code === 200) {
          ElMessage.success("修改人员保存成功！");
          getDictList();
        } else {
          ElMessage.error("修改人员失败");
        }
      }

      // 关闭右侧面板
      if (showRightPanel.value && gridLayoutRef.value) {
        gridLayoutRef.value.toggleRightPanel();
      }

      // 重置新增模式
      isAddMode.value = false;

      // 重置选中状态
      currentRowIndex.value = -1;
      currentWorkerNo.value = null;
      dictDetail.value = null;

      // 重置表格组件的选中状态
      if (customTableRef.value) {
        customTableRef.value.clearSelection();
      }
    } catch (error) {
      console.error(isAddMode.value ? "新增异常:" : "修改异常:", error);
      ElMessage.error(isAddMode.value ? "新增失败" : "修改失败");
    } finally {
      progressBar.value?.complete();
    }
  });
};

/** 导出按钮操作 */
const handleExport = () => {
  proxy.download(
    "/workshop/manager/export",
    {
      ...queryParams.value,
    },
    `workshop_worker_${new Date().getTime()}.xlsx`
  );
};
</script>

<style lang="scss" scoped>
.link-type {
  color: #409eff;
  text-decoration: none;
  cursor: pointer;
}

.link-type:hover {
  text-decoration: underline;
}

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

  /* 左侧面板内部样式 */
  :deep(.left-panel) {
    display: flex;
    flex-direction: column;
    overflow: hidden;

    /* 页眉容器，用于放置PageHeader和栅栏图标 */
    .header-container {
      position: relative;
      display: flex;
      align-items: center;
      width: 100%;
      flex-shrink: 0; /* 防止头部被压缩 */
    }

    /* 表格容器 */
    .table-container {
      flex: 1;
      overflow: auto; /* 修改为auto允许滚动 */
      position: relative;
      min-height: 0; /* 确保flex子项可以缩小 */

      /* 隐藏滚动条但保留滚动功能 */
      scrollbar-width: none; /* Firefox */
      -ms-overflow-style: none; /* IE/Edge */
      &::-webkit-scrollbar {
        display: none; /* Chrome/Safari/Opera */
      }

      /* 底部加载中状态 */
      .loading-more {
        padding: 15px 0;
        text-align: center;
        color: rgba(255, 255, 255, 0.7);
        font-size: 14px;
        background-color: transparent;
        position: sticky;
        bottom: 0;
        left: 0;
        right: 0;
        display: flex;
        align-items: center;
        justify-content: center;

        .loading-icon {
          display: inline-block;
          width: 16px;
          height: 16px;
          margin-right: 8px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: #febf3b;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      }
    }
  }

  /* 右侧面板内部样式 */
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

      .info-placeholder {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        color: rgba(255, 255, 255, 0.5);
        font-size: 14px;
        text-align: center;
        padding: 20px;
        background-color: rgba(0, 0, 0, 0.1);
        border-radius: 8px;
        overflow: auto;
      }

      .dict-detail {
        flex: 1;
        display: flex;
        flex-direction: column;
        overflow: auto; /* 确保可以滚动 */
        scrollbar-width: none; /* Firefox */
        -ms-overflow-style: none; /* IE/Edge */

        &::-webkit-scrollbar {
          display: none; /* Chrome/Safari/Opera */
        }

        .loading-indicator {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255, 255, 255, 0.7);
        }

        .detail-content {
          padding: 10px;

          .detail-section {
            // margin-bottom: 20px;
            display: flex;
            flex-direction: column;

            .section-title {
              color: rgba(255, 255, 255, 0.8);
              font-size: 16px;
              font-weight: 500;
              margin-bottom: 8px;
              display: block;
              width: 100%;
              border-bottom: 1px solid rgba(255, 255, 255, 0.1);
              padding-bottom: 4px;
            }

            .section-value {
              color: #f4f4f4;
              font-size: 14px;
              border-radius: 4px;
              // padding: 8px 10px;
              min-height: 36px;
              word-break: break-all;

              /* 添加新的输入包装样式 */
              .input-wrapper {
                display: flex;
                padding: 4px !important;
                flex-direction: column;
                justify-content: center;
                align-items: stretch; /* 确保子元素填充宽度 */
                border-radius: 8px !important;
                background: #272f38 !important;
                box-shadow: 4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
                  -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
                  2px 2px 10px 0px rgba(0, 18, 45, 0.35) inset,
                  -2px -2px 10px 0px rgba(0, 18, 45, 0.35) inset !important;
                border: none !important;
                width: 100% !important; /* 确保占据全部可用空间 */

                /* 确保子元素能完全填充容器 */
                :deep(.el-input),
                :deep(.el-textarea) {
                  width: 100% !important;
                }

                /* 确保表单项内容也是100%宽度 */
                :deep(.el-form-item__content) {
                  width: 100% !important;
                }

                /* 强制子元素宽度为100% */
                > * {
                  width: 100% !important;
                  max-width: 100% !important;
                }
              }

              /* 编辑模式样式 */
              :deep(.el-form-item) {
                margin-bottom: 4px !important;

                .el-form-item__content {
                  margin-left: 0 !important;
                }

                /* 输入框和文本域样式 */
                .el-input__wrapper,
                .el-textarea__wrapper {
                  display: flex;
                  padding: 4px !important;
                  flex-direction: column;
                  justify-content: center;
                  align-items: center;
                  border-radius: 8px !important;
                  background: #272f38 !important;
                  box-shadow: 4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
                    -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
                    2px 2px 10px 0px rgba(0, 18, 45, 0.35) inset,
                    -2px -2px 10px 0px rgba(0, 18, 45, 0.35) inset !important;
                  border: none !important;
                }

                /* 只针对输入框内部元素 */
                .el-input .el-input__inner,
                .el-textarea .el-textarea__inner {
                  border-radius: 8px !important;
                  background: #fcfefd !important;
                  box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
                    4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
                  color: #333333 !important;
                  height: 36px !important;
                  font-size: 14px !important;
                  padding: 0 12px !important;
                }

                /* 文本域特殊样式 */
                .el-textarea .el-textarea__inner {
                  min-height: 100px !important;
                  resize: none !important;
                  padding: 10px 12px !important;
                }

                /* 单选框组样式 */
                .el-radio-group {
                  display: flex;
                  flex-wrap: wrap;
                  gap: 10px;

                  .el-radio {
                    margin-right: 0;
                    color: #333333;

                    .el-radio__input {
                      .el-radio__inner {
                        width: 18px;
                        height: 18px;
                        border-radius: 50% !important;
                        background: #fcfefd !important;
                        box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
                          -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
                        border-color: transparent !important;
                        border-width: 0 !important;

                        &::after {
                          width: 8px;
                          height: 8px;
                          background-color: #fcfefd;
                          transform: translate(-50%, -50%) scale(0);
                          border-radius: 50%;
                        }
                      }

                      &.is-checked {
                        .el-radio__inner {
                          background-color: #00558d !important;
                          background: #00558d !important;
                          border-color: transparent !important;

                          &::after {
                            transform: translate(-50%, -50%) scale(1);
                            background-color: #fcfefd;
                          }
                        }
                      }
                    }

                    .el-radio__label {
                      color: #333333;
                      padding-left: 6px;
                      font-size: 14px;
                    }

                    &.is-checked .el-radio__label {
                      color: #00558d;
                    }
                  }
                }
              }
            }
          }

          /* 编辑表单样式 */
          .edit-form {
            width: 100%;
          }
        }
      }
    }
  }
}

/* 确保整个应用容器也有正确的高度 */
:deep(#app) {
  height: 100vh;
  overflow: hidden;
}

/* 自定义样式覆盖，隐藏PageHeader右侧图标 */
.custom-header {
  flex: 1;

  :deep(.right-icons) {
    display: none !important;
  }

  /* 自定义搜索按钮样式，降低悬浮高度和减少阴影 */
  :deep(.search-btn) {
    border-radius: 8px;
    background: #3f444d;
    box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
      -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
      2px 2px 4px 0px rgba(0, 0, 0, 0.75);

    &:hover {
      transform: translateY(1px);
      background: #454a52;
    }

    &:active {
      background-color: #333a44;
      box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.15) inset,
        -1px -1px 4px 0px rgba(59, 68, 81, 0.5),
        1px 1px 2px 0px rgba(0, 0, 0, 0.5);
    }
  }
}

/* 链接样式 */
:deep(.link-type) {
  color: #febf3b;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
}

/* 表单操作按钮 */
.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
  padding: 0 10px;

  .el-button {
    height: 36px;
    border-radius: 8px;
    padding: 0 20px;
    font-size: 14px;
  }

  .el-button--primary {
    background-color: #469cd5;
    color: #bfbfbf;
    border-color: transparent;
    box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
      4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset;

    &:hover {
      background-color: #5aabde;
    }

    &:active {
      background-color: #3a8eca;
    }
  }

  .el-button--default {
    background-color: #3f444d;
    color: #f4f4f4;
    border-color: transparent;
    box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
      4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset;

    &:hover {
      background-color: #4d5360;
    }

    &:active {
      background-color: #353a42;
    }
  }
}

/* 添加下拉选择器相关样式 */
:deep(.el-select) {
  width: 100%;

  .el-input__wrapper {
    border-radius: 8px;
    background-color: #fcfefd !important;
    box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
      4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
    padding: 0 12px;
    height: 36px;
    line-height: 36px;
    width: 100% !important;
  }

  .el-input__inner {
    color: #333;
    height: 36px;
    line-height: 36px;
    width: 100% !important;
  }

  .el-select__placeholder {
    color: rgba(0, 0, 0, 0.4) !important;
  }

  .el-input__suffix {
    right: 10px;
  }
}

/* 确保下拉菜单样式匹配 */
:deep(.el-select-dropdown) {
  background-color: #fcfefd !important;
  border-radius: 8px !important;
  box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
    4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;

  .el-select-dropdown__item {
    color: #333;

    &.hover,
    &:hover {
      background-color: rgba(0, 85, 141, 0.1) !important;
    }

    &.selected {
      color: #00558d !important;
      font-weight: bold;
      background-color: rgba(0, 85, 141, 0.1) !important;
    }
  }
}

/* 全局复选框样式覆盖 */
:deep(.el-checkbox) {
  .el-checkbox__input {
    .el-checkbox__inner {
      border-radius: 4px !important;
      background: #fcfefd !important;
      box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
        -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
      border-color: transparent !important;
      border-width: 0 !important;
    }

    &.is-checked .el-checkbox__inner {
      background: #00558d !important;
      box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
        -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
      border-color: transparent !important;
    }
  }

  .el-checkbox__label {
    color: #333333;
  }

  &.is-checked .el-checkbox__label {
    color: #00558d;
  }
}

/* 强化单选框样式 - 添加类名和更高优先级选择器 */
html body .dict-container :deep(.el-radio) {
  margin-right: 10px !important;

  .el-radio__input {
    .el-radio__inner {
      width: 18px !important;
      height: 18px !important;
      border-radius: 4px !important;
      background: #fcfefd !important;
      box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
        -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
      border-color: transparent !important;
      border-width: 0 !important;

      &::after {
        width: 8px !important;
        height: 8px !important;
        background-color: #fcfefd !important;
        transform: translate(-50%, -50%) scale(0) !important;
        border-radius: 2px !important;
      }
    }

    &.is-checked {
      .el-radio__inner {
        background-color: #00558d !important;
        background: #00558d !important;
        border-color: transparent !important;
        box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
          -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;

        &::after {
          transform: translate(-50%, -50%) scale(1) !important;
          background-color: #fcfefd !important;
        }
      }
    }
  }

  .el-radio__label {
    color: #333333 !important;
    padding-left: 6px !important;
    font-size: 14px !important;
  }

  &.is-checked .el-radio__label {
    color: #00558d !important;
  }
}

/* 重置所有Element Plus样式默认值 - 优先使用自定义样式 */
.dict-container .dict-detail .el-radio-group .el-radio .el-radio__inner {
  border-radius: 4px !important;
  background: #fcfefd !important;
  box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
    -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
  border: none !important;
}

.dict-container
  .dict-detail
  .el-radio-group
  .el-radio.is-checked
  .el-radio__inner {
  background: #00558d !important;
  box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
    -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
}

/* 添加这些特定于右侧面板的样式 */
:deep(.right-panel) {
  .dict-detail {
    .el-input__wrapper {
      background-color: #272f38 !important;
      border: none !important;
      border-radius: 8px !important;
      box-shadow: 4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
        -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
        2px 2px 10px 0px rgba(0, 18, 45, 0.35) inset,
        -2px -2px 10px 0px rgba(0, 18, 45, 0.35) inset !important;
      padding: 4px !important;
    }

    .el-input__inner {
      background-color: #fcfefd !important;
      color: #333333 !important;
      height: 36px !important;
      font-size: 14px !important;
      padding: 0 12px !important;
      box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
        4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
      border-radius: 8px !important;
    }

    .el-textarea__wrapper {
      background-color: #272f38 !important;
      border: none !important;
      border-radius: 8px !important;
      box-shadow: 4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
        -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
        2px 2px 10px 0px rgba(0, 18, 45, 0.35) inset,
        -2px -2px 10px 0px rgba(0, 18, 45, 0.35) inset !important;
      padding: 4px !important;
    }

    .el-textarea__inner {
      background-color: #fcfefd !important;
      color: #333333 !important;
      min-height: 100px !important;
      resize: none !important;
      padding: 10px 12px !important;
      box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
        4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
      border-radius: 8px !important;
    }
  }
}
:deep(.el-form-item--default) {
  margin-bottom: 8px;
}
</style>
