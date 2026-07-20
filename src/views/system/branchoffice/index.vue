<template>
  <div class="branch-office-container">
    <!-- 栅栏布局容器 -->
    <div class="grid-layout" :class="{ 'hide-right': !showRightPanel }">
      <!-- 左侧面板 -->
      <div class="left-panel">
        <!-- 页面头部 -->
        <div class="header-container">
          <PageHeader
            ref="pageHeaderRef"
            searchPlaceholder="请输入分公司名称搜索"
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
        <div class="table-container">
          <CustomTable
            ref="customTableRef"
            :data="tableData"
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
          />
        </div>
      </div>

      <!-- 右侧面板 -->
      <div class="right-panel">
        <h3 class="panel-title">{{ isAddMode ? "新增分公司" : "详细信息" }}</h3>
        <div class="right-content">
          <div v-if="!companyDetail" class="info-placeholder">
            {{ isAddMode ? "请填写分公司信息" : "选择一个分公司查看详细信息" }}
          </div>
          <div v-else class="company-detail">
            <div v-if="companyDetailLoading" class="loading-indicator">
              加载中...
            </div>
            <div v-else class="detail-content">
              <!-- 直接显示编辑表单 -->
              <el-form
                :model="editForm"
                :rules="formRules"
                label-width="120px"
                ref="editFormRef"
                class="edit-form"
              >
                <div class="detail-section">
                  <!-- <div class="section-title">分公司名：</div> -->
                  <div class="section-value">
                    <el-form-item prop="companyName" label="分公司名：">
                      <el-input
                        v-model="editForm.companyName"
                        placeholder="请输入分公司名称"
                      />
                    </el-form-item>
                  </div>
                </div>
                <div class="detail-section">
                  <!-- <div class="section-title">分公司英文名：</div> -->
                  <div class="section-value">
                    <el-form-item prop="companyEn" label="分公司英文名：">
                      <el-input
                        v-model="editForm.companyEn"
                        placeholder="请输入分公司英文名"
                      />
                    </el-form-item>
                  </div>
                </div>
                <!-- 新增：隶属集团公司选择 -->
                <div class="detail-section">
                  <!-- <div class="section-title">隶属集团公司：</div> -->
                  <div class="section-value">
                    <el-form-item prop="parentId" label="隶属集团公司：">
                      <div class="input-wrapper">
                        <el-select
                          v-model="editForm.parentId"
                          placeholder="请选择隶属集团公司"
                          filterable
                        >
                          <el-option
                            v-for="item in groupCompanyOptions"
                            :key="item.companyId"
                            :label="item.companyName"
                            :value="item.companyId"
                          />
                        </el-select>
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
                          placeholder="请输入备注"
                          :rows="3"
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
    </div>
    <!-- 栅栏控制图标 - 绝对定位 -->
    <div v-if="showGridIcon" class="grid-control-icon" ref="gridControlRef">
      <img
        src="@/assets/images/rightpanel.png"
        alt="栅栏布局"
        @mousedown="handleResizeStart"
        @click="handleControlClick"
      />
      <div class="resize-divider" :class="{ active: isDragging }"></div>
    </div>
    <!-- 进度条 -->
    <ProgressBar ref="progressBar" />
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick, onBeforeUnmount } from "vue";
import PageHeader from "@/components/PageHeader/index.vue";
import CustomTable from "@/components/CustomTable/index.vue";
import ProgressBar from "@/components/ProgressBar/index.vue";
import {
  companyList,
  companyInfo,
  editgroupCompany,
  branchOfficeList,
  addBranchOffice,
  deleteBranchOffice,
} from "@/api/system/company";
import { ElMessage, ElMessageBox } from "element-plus";
import { onBeforeMount } from "vue";

// 引用组件
const pageHeaderRef = ref(null);
const progressBar = ref(null);
const addFormRef = ref(null);
const customTableRef = ref(null);
const editFormRef = ref(null);

// 集团公司选项
const groupCompanyOptions = ref([]);

// 添加一个状态变量，用于区分编辑和新增模式
const isAddMode = ref(false);

// 新增分公司相关状态
const addDialogVisible = ref(false);
const saveLoading = ref(false);
const addCompanyForm = ref({
  companyName: "",
  remark: "",
  companyEn: "",
  parentId: null, // 新增：隶属集团公司ID
});

// 选中行数据保存
const selectedRows = ref([]);

// 表单验证规则
const formRules = {
  companyName: [
    { required: true, message: "请输入分公司名称", trigger: "blur" },
    { max: 50, message: "长度不能超过50个字符", trigger: "blur" },
  ],
  companyEn: [{ max: 100, message: "长度不能超过100个字符", trigger: "blur" }],
  remark: [{ max: 200, message: "长度不能超过200个字符", trigger: "blur" }],
  parentId: [
    { required: true, message: "请选择隶属集团公司", trigger: "change" },
  ],
};

// 当前搜索文本，用于同步状态
const currentSearchText = ref("");

// 栅栏控制状态 - 默认为隐藏右侧面板
const showRightPanel = ref(false);

// 是否显示栅栏图标 - 可以在不同页面控制是否显示此图标
const showGridIcon = ref(true);

// 公司详情数据
const companyDetail = ref(null);
const companyDetailLoading = ref(false);
const currentCompanyId = ref(null);

// 编辑表单数据
const editForm = ref({
  companyName: "",
  remark: "",
  companyId: null,
  companyNumber: "",
  companyEn: "",
  parentId: null, // 新增：隶属集团公司ID
  groupName: "", // 新增：隶属集团公司名称（显示用）
});
const editSaving = ref(false);

// 表格数据
const tableData = ref([]);

// 当前选中行索引
const currentRowIndex = ref(-1);

// 表格列配置
const tableColumns = ref([
  // { prop: 'id', label: 'ID', width: 80, visible: false },
  //   { prop: 'companyNumber', label: '编号', minWidth: 100, editable: true },
  { prop: "groupName", label: "集团公司", minWidth: 120, editable: true }, // 新增：隶属集团公司列
  {
    prop: "companyName",
    label: "分公司",
    minWidth: 100,
    editable: true,
    sortable: true,
    filterable: true,
    editable: true,
  },
  {
    prop: "companyEn",
    label: "英文名",
    minWidth: 100,
    editable: true,
    sortable: true,
    filterable: true,
    editable: true,
  },
  { prop: "createBy", label: "创建人", width: 100 },
  { prop: "createTime", label: "创建时间", minWidth: 150 },
  { prop: "updateBy", label: "修改人", width: 100 },
  { prop: "updateTime", label: "修改时间", minWidth: 150 },
  { prop: "remark", label: "备注", minWidth: 200, editable: true },
]);

// 分页参数
const pagination = ref({
  pageNum: 1,
  pageSize: 10,
  total: 0,
});

// 查询参数
const queryParams = ref({
  companyName: "",
  pageNum: 1,
  pageSize: 10,
  // 移除排序字段，前端处理
});

// 加载状态
const loading = ref(false);

// 原始未排序数据，用于保存API返回的原始数据
const originalTableData = ref([]);

// 拖拽相关状态
const isDragging = ref(false);
const startX = ref(0);
const rightPanelWidth = ref(33); // 初始33%宽度
const longPressTimer = ref(null); // 长按定时器
const isLongPress = ref(false); // 是否为长按
const containerRef = ref(null);
const gridControlRef = ref(null); // 栅栏控制图标引用

// 全局样式注入
const injectGlobalStyle = () => {
  const styleEl = document.createElement("style");
  styleEl.innerHTML = `
    /* 弹框样式 */
    .el-overlay-dialog .dark-dialog.el-dialog {
      background-color: #272F38 !important;
      border-radius: 8px !important;
      overflow: hidden !important;
    }
    .el-overlay-dialog .dark-dialog .el-dialog__header {
      background-color: #3F444D !important;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
      padding: 15px 20px !important;
      margin: 0 !important;
    }
    .el-overlay-dialog .dark-dialog .el-dialog__title {
      color: #F4F4F4 !important;
      font-size: 18px !important;
      font-weight: 500 !important;
    }
    .el-overlay-dialog .dark-dialog .el-dialog__body {
      background-color: #272F38 !important;
      color: #F4F4F4 !important;
      padding: 30px 20px !important;
    }
    .el-overlay-dialog .dark-dialog .el-dialog__footer {
      background-color: #272F38 !important;
      padding: 0 20px 20px !important;
    }

    /* 下拉选择框样式 */
    .el-overlay-dialog .dark-dialog .el-select {
      width: 100% !important;
    }
    .el-overlay-dialog .dark-dialog .el-select .el-input__wrapper {
      background-color: #CCD4DB !important;
      border: none !important;
      border-radius: 8px !important;
      box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
                  2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset !important;
      padding: 0 12px !important;
    }
  `;
  document.head.appendChild(styleEl);
  return styleEl;
};

let styleElement = null;

onBeforeMount(() => {
  styleElement = injectGlobalStyle();
});

onMounted(() => {
  if (!styleElement) {
    styleElement = injectGlobalStyle();
  }

  // 获取保存的右侧面板宽度
  const savedWidth = localStorage.getItem("rightPanelWidth");
  if (savedWidth) {
    rightPanelWidth.value = parseFloat(savedWidth);
  }

  // 初始化面板宽度和位置
  updatePanelSizes();

  // 添加窗口大小变化监听
  window.addEventListener("resize", handleWindowResize);

  console.log("组件挂载，准备加载数据");

  // 获取集团公司列表
  getGroupCompanyList();

  // 初始加载分公司数据
  getBranchCompanyList();
});

// 处理窗口大小变化
const handleWindowResize = () => {
  updatePanelSizes();
};

// 更新面板尺寸和位置
const updatePanelSizes = () => {
  nextTick(() => {
    const rightPanel = document.querySelector(".right-panel");
    const leftPanel = document.querySelector(".left-panel");
    const panelGap = 10; // 左侧面板的右边距

    if (rightPanel && leftPanel) {
      if (showRightPanel.value) {
        // 右侧面板宽度设置为保存的值
        rightPanel.style.flex = `0 0 ${rightPanelWidth.value}%`;
        rightPanel.style.maxWidth = `${rightPanelWidth.value}%`;
        rightPanel.style.width = `${rightPanelWidth.value}%`;

        // 左侧面板宽度自适应，确保两个面板总宽度为100%
        const leftPanelWidthPercent = 100 - rightPanelWidth.value;
        leftPanel.style.flex = `1 1 ${leftPanelWidthPercent}%`;
        leftPanel.style.width = `calc(${leftPanelWidthPercent}% - ${panelGap}px)`;
        leftPanel.style.maxWidth = `calc(${leftPanelWidthPercent}% - ${panelGap}px)`;
      } else {
        // 如果右侧面板隐藏，确保左侧面板占满全宽
        leftPanel.style.width = "100%";
        leftPanel.style.maxWidth = "100%";
        leftPanel.style.flex = "1 1 100%";
      }

      // 更新栅栏控制图标位置
      updateGridControlPosition();
    }
  });
};

// 获取集团公司列表（用于下拉选择）
const getGroupCompanyList = async () => {
  try {
    progressBar.value?.start();

    // 直接使用companyList获取集团列表
    const params = {
      pageNum: 1,
      pageSize: 100,
    };

    const res = await companyList(params);

    if (res && res.code === 200) {
      groupCompanyOptions.value = res.rows || [];
      console.log("获取集团公司选项成功:", groupCompanyOptions.value);
    } else {
      console.error("获取集团公司选项失败:", res.msg || "未知错误");
      groupCompanyOptions.value = [];
    }
  } catch (error) {
    console.error("获取集团公司选项异常:", error);
    groupCompanyOptions.value = [];
  } finally {
    progressBar.value?.complete();
  }
};

// 清空搜索框内容
const clearSearchInput = () => {
  if (pageHeaderRef.value) {
    nextTick(() => {
      const searchInput = pageHeaderRef.value.$el.querySelector(
        ".search-input input"
      );
      if (searchInput) {
        searchInput.value = "";

        // 触发input事件，确保组件内部状态也更新
        const event = new Event("input", { bubbles: true });
        searchInput.dispatchEvent(event);

        // 清空我们自己维护的搜索文本状态
        currentSearchText.value = "";
      }
    });
  }
};

// 关闭弹框
const handleCloseDialog = () => {
  addDialogVisible.value = false;
  // 重置表单
  if (addFormRef.value) {
    addFormRef.value.resetFields();
  }
};

// 保存新增分公司
const handleSaveCompanyDirect = async () => {
  // 表单验证
  if (!addFormRef.value) return;

  addFormRef.value.validate(async (valid) => {
    if (!valid) {
      ElMessage.warning("请填写必填项");
      return;
    }

    try {
      saveLoading.value = true;
      progressBar.value?.start();

      // 直接使用表单数据，不再添加分公司类型标记
      const postData = {
        ...addCompanyForm.value,
      };

      // 使用专门的分公司新增API
      const res = await addBranchOffice(postData);
      console.log("新增分公司响应:", res);

      if (res && res.code === 200) {
        ElMessage.success("添加成功");
        handleCloseDialog();
        // 刷新列表
        getBranchCompanyList();
      } else {
        ElMessage.error(res?.msg || "添加失败");
      }
    } catch (error) {
      console.error("添加分公司异常:", error);
      ElMessage.error("添加失败，请重试");
    } finally {
      saveLoading.value = false;
      progressBar.value?.complete();
    }
  });
};

// 获取分公司列表数据
const getBranchCompanyList = async () => {
  try {
    // loading.value = true
    progressBar.value?.start();

    // 确保使用我们自己维护的搜索文本而不是queryParams中可能过时的值
    const params = {
      ...queryParams.value,
      companyName: currentSearchText.value,
      // 不再需要companyType参数，使用专门的分公司接口
    };

    console.log("查询参数:", params);

    // 使用新的分公司列表接口
    const res = await branchOfficeList(params);
    console.log("原始API返回数据:", res);

    if (res && res.code === 200) {
      // 获取API返回的行数据
      const rows = res.rows || [];

      // 处理每行数据，确保ID字段的一致性
      const processedRows = rows.map((row, index) => {
        // 使用后端返回的id作为companyId
        return {
          ...row,
          id: row.id, // 为表格组件添加的行索引id
          companyId: row.companyId, // 确保companyId字段使用后端返回的id
        };
      });

      // 保存原始未排序数据
      originalTableData.value = processedRows;
      // 设置表格显示数据
      tableData.value = [...processedRows];

      pagination.value.total = res.total || 0;

      // 如果有选中的行，恢复ID
      if (
        currentRowIndex.value >= 0 &&
        currentRowIndex.value < tableData.value.length
      ) {
        const selectedRow = tableData.value[currentRowIndex.value];
        if (selectedRow && selectedRow.companyId) {
          currentCompanyId.value = selectedRow.companyId;
          console.log("恢复选中行ID:", currentCompanyId.value);
        }
      }
    } else {
      console.error("获取分公司列表失败:", res.msg || "未知错误");
      originalTableData.value = [];
      tableData.value = [];
    }
  } catch (error) {
    console.error("获取分公司列表异常:", error);
    originalTableData.value = [];
    tableData.value = [];
  } finally {
    // loading.value = false
    progressBar.value?.complete();
  }
};

// 获取公司详情
const getCompanyDetail = async (companyId) => {
  if (!companyId) {
    console.error("getCompanyDetail: 缺少companyId参数");
    companyDetail.value = null;
    return;
  }

  console.log("正在请求分公司详情, ID:", companyId);

  try {
    companyDetailLoading.value = true;
    progressBar.value?.start();

    // 调试信息：构建API URL
    const apiUrl = `/project/company/${companyId}`;
    console.log("准备请求API:", apiUrl);

    // 发起请求获取公司详情
    const res = await companyInfo(companyId);

    console.log("分公司详情响应:", res);

    if (res && res.code === 200) {
      companyDetail.value = res.data;
      console.log("获取到分公司详情:", companyDetail.value);

      // 填充编辑表单
      editForm.value = {
        companyName: companyDetail.value.companyName || "",
        remark: companyDetail.value.remark || "",
        companyId: companyDetail.value.companyId,
        companyNumber: companyDetail.value.companyNumber || "",
        companyEn: companyDetail.value.companyEn || "",
        parentId: companyDetail.value.parentId || null,
        groupName: companyDetail.value.groupName || "",
      };
    } else {
      console.error("获取分公司详情失败:", res ? res.msg : "未知错误");
      companyDetail.value = null;

      // 如果请求失败，尝试直接使用选中行的数据作为详情（应急方案）
      if (
        currentRowIndex.value >= 0 &&
        currentRowIndex.value < tableData.value.length
      ) {
        const rowData = tableData.value[currentRowIndex.value];
        console.log("使用表格行数据作为详情（备用方案）:", rowData);
        companyDetail.value = rowData;

        // 填充编辑表单
        editForm.value = {
          companyName: rowData.companyName || "",
          remark: rowData.remark || "",
          companyId: rowData.companyId,
          companyNumber: rowData.companyNumber || "",
          companyEn: rowData.companyEn || "",
          parentId: rowData.parentId || null,
          groupName: rowData.groupName || "",
        };
      }
    }
  } catch (error) {
    console.error("获取分公司详情异常:", error);
    companyDetail.value = null;

    // 如果请求出现异常，尝试直接使用选中行的数据作为详情（应急方案）
    if (
      currentRowIndex.value >= 0 &&
      currentRowIndex.value < tableData.value.length
    ) {
      const rowData = tableData.value[currentRowIndex.value];
      console.log("请求异常，使用表格行数据作为详情（备用方案）:", rowData);
      companyDetail.value = rowData;

      // 填充编辑表单
      editForm.value = {
        companyName: rowData.companyName || "",
        remark: rowData.remark || "",
        companyId: rowData.companyId,
        companyNumber: rowData.companyNumber || "",
        companyEn: rowData.companyEn || "",
        parentId: rowData.parentId || null,
        groupName: rowData.groupName || "",
      };
    }
  } finally {
    companyDetailLoading.value = false;
    progressBar.value?.complete();
  }
};

// 处理行点击
const handleRowClick = (row, rowIndex) => {
  // 退出新增模式
  isAddMode.value = false;

  // 保存当前选中行索引
  currentRowIndex.value = rowIndex;

  // 识别公司ID
  if (!row) {
    console.error("行数据为空");
    return;
  }

  // 直接获取标准化的companyId字段
  const id = row.companyId;

  if (!id) {
    console.error("无法获取公司ID，行数据:", row);
    return;
  }

  // 设置当前公司ID
  currentCompanyId.value = id;
  console.log("选中公司ID:", currentCompanyId.value);

  // 加载公司详情
  getCompanyDetail(id);

  // 同时，如果右侧面板未显示，则显示它
  if (!showRightPanel.value) {
    showRightPanel.value = true;
    // 更新面板尺寸和位置
    updatePanelSizes();

    // 设置一个短延迟确保DOM已更新后再次更新图标位置
    setTimeout(() => {
      updateGridControlPosition();
    }, 50);
  } else {
    // 即使右侧面板已显示，也要确保图标位置正确
    updateGridControlPosition();
  }
};

// 处理搜索
const handleSearch = (value) => {
  console.log("搜索:", value);
  // 更新我们自己维护的搜索文本状态
  currentSearchText.value = value || "";
  queryParams.value.pageNum = 1;
  // 保留现有排序设置
  progressBar.value?.start();
  getBranchCompanyList();
};

// 处理清空
const handleClear = () => {
  // 清空我们自己维护的搜索文本状态
  currentSearchText.value = "";
  queryParams.value.pageNum = 1;
  progressBar.value?.start();
  getBranchCompanyList();
};

// 处理图标点击
const handleIconClick = (icon) => {
  console.log("点击图标:", icon);

  if (icon === "add") {
    // 进入新增模式
    isAddMode.value = true;

    // 打开右侧面板
    showRightPanel.value = true;

    // 更新面板尺寸和位置
    updatePanelSizes();

    // 确保在DOM更新后再次更新图标位置
    setTimeout(() => {
      updateGridControlPosition();
    }, 50);

    // 重置表单数据
    editForm.value = {
      companyName: "",
      remark: "",
      companyId: null,
      companyNumber: "",
      companyEn: "",
      parentId: null,
      groupName: "",
    };

    // 设置一个非null值给companyDetail，以显示表单
    companyDetail.value = {};

    // 清除当前选中行状态
    currentRowIndex.value = -1;
    currentCompanyId.value = null;

    // 清除表格选中状态
    if (customTableRef.value) {
      customTableRef.value.clearSelection();
    }

    // 当前使用弹框方式新增
    addDialogVisible.value = true;
  } else if (icon === "delete") {
    // 处理删除操作
    handleDelete();
  } else if (icon === "refresh") {
    // 处理刷新操作
    handleRefresh();
  } else if (icon === "file") {
    // 处理保存操作
    saveEdit();
  }
};

// 处理删除操作
const handleDelete = () => {
  // 检查是否有选中的行
  if (selectedRows.value.length === 0) {
    ElMessage.warning("请先勾选要删除的分公司");
    return;
  }

  // 提取所有选中行的companyId到数组
  const selectedIds = selectedRows.value.map((row) => row.companyId);

  ElMessageBox.confirm("确定要删除选中的分公司吗？", "提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  })
    .then(async () => {
      try {
        progressBar.value?.start();

        // 调用专门的分公司删除接口
        const res = await deleteBranchOffice({ companyIds: selectedIds });

        if (res && res.code === 200) {
          ElMessage.success("删除成功");

          // 重置选中状态
          selectedRows.value = [];
          currentRowIndex.value = -1;
          currentCompanyId.value = null;
          companyDetail.value = null;

          // 重置表格组件的选中状态
          if (customTableRef.value) {
            customTableRef.value.clearSelection();
          }

          // 刷新列表
          getBranchCompanyList();
        } else {
          ElMessage.error(res?.msg || "删除失败");
        }
      } catch (error) {
        console.error("删除异常:", error);
        ElMessage.error("删除失败，请重试");
      } finally {
        progressBar.value?.complete();
      }
    })
    .catch(() => {
      ElMessage.info("已取消删除");
    });
};

// 处理刷新
const handleRefresh = () => {
  clearSearchInput(); // 使用DOM操作清空搜索框
  // 清空我们自己维护的搜索文本状态
  currentSearchText.value = "";

  // 重置查询参数
  queryParams.value = {
    companyName: "",
    pageNum: 1,
    pageSize: 10,
  };

  // 重置选中状态
  currentRowIndex.value = -1;
  currentCompanyId.value = null;
  companyDetail.value = null;

  // 重置表格组件的选中状态
  if (customTableRef.value) {
    customTableRef.value.clearSelection();
  }

  // 关闭右侧面板
  // showRightPanel.value = false

  // 重置新增模式
  isAddMode.value = false;

  // 重新加载数据
  getBranchCompanyList().then(() => {
    console.log("刷新完成，表格选中状态已重置");
  });
};

// 处理表格选择变化
const handleSelectionChange = (selection) => {
  console.log("选中行:", selection);
  selectedRows.value = selection;
};

// 处理表格列顺序变化
const handleColumnChange = (newColumns) => {
  console.log("列顺序变化:", newColumns);
  // 更新表格列配置
  tableColumns.value = newColumns;
};

// 处理分页变化
const handleSizeChange = (size) => {
  progressBar.value?.start();
  queryParams.value.pageSize = size;
  getBranchCompanyList();
};

const handleCurrentChange = (page) => {
  progressBar.value?.start();
  queryParams.value.pageNum = page;
  getBranchCompanyList();
};

// 切换右侧面板显示/隐藏
const toggleRightPanel = () => {
  showRightPanel.value = !showRightPanel.value;
  console.log("切换面板，当前状态:", showRightPanel.value ? "显示" : "隐藏");

  // 更新面板尺寸
  updatePanelSizes();

  // 设置一个短延迟，确保DOM已更新
  setTimeout(() => {
    // 如果关闭右侧面板，重置新增模式
    if (!showRightPanel.value) {
      isAddMode.value = false;

      // 确保左侧面板占据全部宽度
      const leftPanel = document.querySelector(".left-panel");
      if (leftPanel) {
        leftPanel.style.width = "100%";
        leftPanel.style.maxWidth = "100%";
        leftPanel.style.flex = "1 1 100%";
      }
    } else {
      // 恢复左侧面板和右侧面板宽度
      const leftPanel = document.querySelector(".left-panel");
      const rightPanel = document.querySelector(".right-panel");
      const panelGap = 10; // 左侧面板的右边距

      if (leftPanel && rightPanel) {
        // 右侧面板宽度设置为保存的值
        rightPanel.style.flex = `0 0 ${rightPanelWidth.value}%`;
        rightPanel.style.maxWidth = `${rightPanelWidth.value}%`;
        rightPanel.style.width = `${rightPanelWidth.value}%`;

        // 左侧面板宽度自适应，确保两个面板总宽度为100%
        const leftPanelWidthPercent = 100 - rightPanelWidth.value;
        leftPanel.style.flex = `1 1 ${leftPanelWidthPercent}%`;
        leftPanel.style.width = `calc(${leftPanelWidthPercent}% - ${panelGap}px)`;
        leftPanel.style.maxWidth = `calc(${leftPanelWidthPercent}% - ${panelGap}px)`;
      }
    }

    // 在DOM更新后再次确保图标位置正确
    updateGridControlPosition();

    // 强制重新计算布局
    window.dispatchEvent(new Event("resize"));
  }, 50);

  // 如果打开右侧面板且已有选中行，加载当前选中行的详情
  if (showRightPanel.value) {
    if (currentCompanyId.value) {
      // 如果已经有选中的公司ID，直接加载它的详情
      getCompanyDetail(currentCompanyId.value);
    } else if (tableData.value.length > 0) {
      // 如果没有选中行但有数据，默认选中当前显示的第一行
      const firstRow = tableData.value[0];
      if (firstRow && firstRow.companyId) {
        currentRowIndex.value = 0;
        currentCompanyId.value = firstRow.companyId;
        console.log("默认选中第一行，ID:", currentCompanyId.value);
        getCompanyDetail(currentCompanyId.value);
      }
    }
  }
};

// 保存编辑
const saveEdit = async () => {
  // 如果不是新增模式，则需要检查公司ID
  if (!isAddMode.value && !editForm.value.companyId) {
    ElMessage.warning("缺少公司ID，无法保存");
    return;
  }

  // 表单验证
  if (!editFormRef.value) return;

  editFormRef.value.validate(async (valid) => {
    if (!valid) {
      ElMessage.warning("请填写必填项");
      return;
    }

    try {
      editSaving.value = true;
      progressBar.value?.start();

      // 直接使用表单数据
      const postData = {
        ...editForm.value,
      };

      let res;

      // 根据当前模式决定使用哪个API
      if (isAddMode.value) {
        // 新增模式 - 使用新增API
        res = await addBranchOffice(postData);
      } else {
        // 编辑模式 - 使用编辑API
        res = await editgroupCompany(postData);
      }

      if (res && res.code === 200) {
        ElMessage.success(isAddMode.value ? "新增成功" : "保存成功");

        // 刷新列表
        getBranchCompanyList();

        // 关闭右侧面板
        // showRightPanel.value = false
        updateGridControlPosition();
        // 重置新增模式
        isAddMode.value = false;

        // 重置选中状态
        currentRowIndex.value = -1;
        currentCompanyId.value = null;
        companyDetail.value = null;

        // 重置表格组件的选中状态
        if (customTableRef.value) {
          customTableRef.value.clearSelection();
        }
      } else {
        ElMessage.error(
          res?.msg || (isAddMode.value ? "新增失败" : "保存失败")
        );
      }
    } catch (error) {
      console.error(
        isAddMode.value ? "新增分公司异常:" : "保存分公司信息异常:",
        error
      );
      ElMessage.error(
        isAddMode.value ? "新增失败，请重试" : "保存失败，请重试"
      );
    } finally {
      editSaving.value = false;
      progressBar.value?.complete();
    }
  });
};

// 处理单元格更新
const handleCellUpdate = async (updateData) => {
  console.log("单元格更新:", updateData);
  const { row, prop, newValue } = updateData;

  // 更新本地数据
  row[prop] = newValue;

  // 如果是可编辑字段，直接调用保存API
  if (
    prop === "companyName" ||
    prop === "remark" ||
    prop === "companyEn" ||
    prop === "companyNumber"
  ) {
    try {
      progressBar.value?.start();

      // 直接创建数据对象，不添加分公司类型标记
      const postData = {
        companyName: row.companyName,
        remark: row.remark,
        companyId: row.companyId,
        companyNumber: row.companyNumber || "",
        companyEn: row.companyEn || "",
        parentId: row.parentId,
      };

      // 调用编辑接口
      const res = await editgroupCompany(postData);

      if (res && res.code === 200) {
        ElMessage.success("保存成功");

        // 刷新详情和列表数据
        if (currentCompanyId.value === row.companyId) {
          getCompanyDetail(row.companyId);
        }
        getBranchCompanyList();
      } else {
        ElMessage.error(res?.msg || "保存失败");
      }
    } catch (error) {
      console.error("保存分公司信息异常:", error);
      ElMessage.error("保存失败，请重试");
    } finally {
      progressBar.value?.complete();
    }
  }
};

// 处理排序变化 - 前端排序实现
const handleSortChange = (sortInfo) => {
  console.log("排序变化:", sortInfo);
  const { prop, order } = sortInfo;

  if (!originalTableData.value.length) {
    return;
  }

  if (!prop || !order) {
    // 如果没有排序列或排序方向，恢复原始数据顺序
    tableData.value = [...originalTableData.value];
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
  tableData.value = sortedData;
};

// 组件销毁前移除事件监听
onBeforeUnmount(() => {
  document.removeEventListener("mousemove", handleResizeMove);
  document.removeEventListener("mouseup", handleResizeEnd);
  document.removeEventListener("mouseup", handleQuickRelease);

  // 移除窗口大小变化监听
  window.removeEventListener("resize", handleWindowResize);

  // 清除可能存在的定时器
  if (longPressTimer.value) {
    clearTimeout(longPressTimer.value);
  }
});

// 处理控制器点击
const handleControlClick = (event) => {
  // 如果是长按拖拽，则不触发点击切换面板
  if (isLongPress.value) {
    return;
  }
  toggleRightPanel();

  // 确保图标位置更新
  setTimeout(() => {
    updateGridControlPosition();
  }, 100);
};

// 处理拖拽开始
const handleResizeStart = (event) => {
  // 阻止默认行为
  event.preventDefault();

  // 清除之前的长按定时器
  if (longPressTimer.value) {
    clearTimeout(longPressTimer.value);
  }

  // 设置初始状态
  startX.value = event.clientX;
  isLongPress.value = false;

  // 设置长按定时器 (200ms)
  longPressTimer.value = setTimeout(() => {
    // 如果右侧面板隐藏，不启动拖拽，仅显示面板
    if (!showRightPanel.value) {
      showRightPanel.value = true;
      // 不启动拖拽功能
    } else {
      // 右侧面板已显示，开始拖拽
      startDragging(event);
    }
  }, 200);

  // 添加mouseup事件监听，如果快速点击则取消长按
  document.addEventListener("mouseup", handleQuickRelease);
};

// 开始拖拽的辅助函数
const startDragging = (event) => {
  // 如果右侧面板未显示，不启动拖拽
  if (!showRightPanel.value) return;

  isDragging.value = true;
  isLongPress.value = true;

  // 确保控制图标的ref已经存在
  nextTick(() => {
    // 修改鼠标样式
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";

    // 添加鼠标移动和松开事件监听
    document.addEventListener("mousemove", handleResizeMove);
    document.addEventListener("mouseup", handleResizeEnd);
  });
};

// 处理拖拽移动
const handleResizeMove = (event) => {
  if (!isDragging.value) return;

  // 计算移动距离
  const deltaX = event.clientX - startX.value;
  startX.value = event.clientX;

  // 获取当前容器的准确宽度
  const container = document.querySelector(".branch-office-container");
  if (!container) return;

  const containerWidth = container.clientWidth;
  const panelGap = 10; // 左侧面板的右边距

  // 获取当前的右侧面板像素宽度
  const currentRightPanelWidthPx =
    containerWidth * (rightPanelWidth.value / 100);

  // 计算新的右侧面板像素宽度 (减少deltaX表示向右拖动增加左侧宽度)
  const newRightPanelWidthPx = Math.max(currentRightPanelWidthPx - deltaX, 0);

  // 转换回百分比，基于容器宽度
  let newRightPanelWidthPercent = (newRightPanelWidthPx / containerWidth) * 100;

  // 限制最小宽度20%，最大宽度60%
  let oldRightPanelWidth = rightPanelWidth.value;
  newRightPanelWidthPercent = Math.min(
    Math.max(newRightPanelWidthPercent, 20),
    60
  );

  // 只有当宽度变化超过阈值时才更新
  if (Math.abs(oldRightPanelWidth - newRightPanelWidthPercent) > 0.1) {
    // 更新右侧面板宽度
    rightPanelWidth.value = newRightPanelWidthPercent;

    // 计算左侧面板的宽度百分比
    const leftPanelWidthPercent = 100 - newRightPanelWidthPercent;

    // 更新面板样式
    updatePanelsStyle(
      newRightPanelWidthPercent,
      leftPanelWidthPercent,
      panelGap
    );
  }
};

// 更新面板样式的辅助函数
const updatePanelsStyle = (rightWidthPercent, leftWidthPercent, gap) => {
  console.log(rightWidthPercent, "rightWidthPercent");
  const rightPanel = document.querySelector(".right-panel");
  const leftPanel = document.querySelector(".left-panel");

  if (rightPanel && leftPanel) {
    // 更新右侧面板
    rightPanel.style.flex = `0 0 ${rightWidthPercent}%`;
    rightPanel.style.maxWidth = `${rightWidthPercent}%`;
    rightPanel.style.width = `${rightWidthPercent}%`;

    // 更新左侧面板
    leftPanel.style.flex = `1 1 ${leftWidthPercent}%`;
    leftPanel.style.width = `calc(${leftWidthPercent}% - ${gap}px)`;
    leftPanel.style.maxWidth = `calc(${leftWidthPercent}% - ${gap}px)`;

    // 更新栅栏控制图标位置
    if (gridControlRef.value) {
      gridControlRef.value.style.right = `${rightWidthPercent}%`;
    }
  }
};

// 结束拖拽调整
const handleResizeEnd = () => {
  isDragging.value = false;

  // 移除事件监听
  document.removeEventListener("mousemove", handleResizeMove);
  document.removeEventListener("mouseup", handleResizeEnd);

  // 恢复鼠标样式
  document.body.style.cursor = "";
  document.body.style.userSelect = "";

  // 持久化保存用户设置的宽度比例
  localStorage.setItem("rightPanelWidth", rightPanelWidth.value.toString());

  // 确保结束拖拽后图标位置正确更新
  setTimeout(() => {
    updateGridControlPosition();
  }, 50);
};

// 处理快速释放鼠标（非长按）
const handleQuickRelease = (event) => {
  // 如果未启动拖拽模式，清除长按定时器
  if (!isDragging.value) {
    if (longPressTimer.value) {
      clearTimeout(longPressTimer.value);
      longPressTimer.value = null;
    }

    // 移除事件监听
    document.removeEventListener("mouseup", handleQuickRelease);
  }
};

// 更新栅栏控制图标位置
const updateGridControlPosition = () => {
  nextTick(() => {
    // 使用引用获取图标元素，如果不存在则通过选择器获取
    let gridIcon = gridControlRef.value;
    if (!gridIcon) {
      gridIcon = document.querySelector(".grid-control-icon");
    }

    if (gridIcon) {
      if (showRightPanel.value) {
        // 右侧面板显示时，图标位于右侧面板左侧边缘
        const position = `${rightPanelWidth.value}%`;
        // 确保图标位置与右侧面板宽度一致
        if (gridIcon.style.right !== position) {
          console.log("更新栅栏图标位置:", position);
          gridIcon.style.right = position;
        }
      } else {
        // 右侧面板隐藏时，图标位于页面最右侧
        gridIcon.style.right = "10px";
      }
    } else {
      console.warn("未找到栅栏控制图标元素");
    }
  });
};
</script>

<style lang="scss" scoped>
.branch-office-container {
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

  /* 栅栏控制图标 - 独立定位 */
  .grid-control-icon {
    position: absolute;
    right: 33%; /* 初始位置，将在JavaScript中动态调整，与rightPanelWidth默认值一致 */
    top: 50%;
    transform: translateY(-50%);
    width: 36px;
    height: 100%;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 999; /* 提高z-index确保在顶层 */
    transition: right 0.3s ease; /* 只对right属性应用过渡效果 */

    /* 分割线移入图标内部 */
    .resize-divider {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 100%;
      transform: translateX(-50%);
      width: 2px;
      background-color: #febf3b; /* 黄色分割线 */
      z-index: 99; /* 位于图片下方 */
      pointer-events: none; /* 避免干扰鼠标事件 */
      opacity: 0; /* 默认隐藏 */
      transition: opacity 0.3s ease;

      &.active {
        opacity: 1; /* 拖拽时显示 */
        box-shadow: 0 0 8px 2px rgba(254, 191, 59, 0.6); /* 拖拽时添加发光效果 */
      }
    }

    img {
      width: 100%;
      height: 120px;
      cursor: pointer; /* 点击光标 */
      position: relative;
      z-index: 101; /* 确保图片在分割线上方 */
    }

    &.active {
      background-color: rgba(248, 182, 45, 0.1);
    }
  }

  /* 右侧面板隐藏时的图标样式 - 不再需要，通过JS动态控制位置 */
  .grid-layout.hide-right + .grid-control-icon {
    right: 10px; /* 靠近右边缘 */
  }
  /* 栅栏布局 */
  .grid-layout {
    display: flex;
    flex: 1;
    min-height: 0; /* 确保flex子项可以缩小 */
    gap: 0; /* 移除间隙，让两个面板紧贴 */
    position: relative;
    transition: all 0.3s ease;
    overflow: hidden;
    width: 100%; /* 确保占据全宽 */
    height: 100%; /* 确保占据全高 */

    /* 隐藏右侧面板时的样式 */
    &.hide-right {
      .right-panel {
        max-width: 0 !important;
        width: 0 !important;
        flex: 0 0 0 !important;
        padding: 0;
        margin: 0;
        opacity: 0;
        overflow: hidden;
        pointer-events: none; /* 禁用鼠标事件 */
        border: none;
      }

      .left-panel {
        flex: 1 1 100% !important;
        width: 100% !important;
        max-width: 100% !important;
        padding-right: 0; /* 移除可能的右侧padding */
        margin-right: 0; /* 收起时移除右侧间距 */
      }
    }

    /* 左侧面板 */
    .left-panel {
      flex: 1 1 auto;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      transition: all 0.3s ease;
      min-height: 0; /* 确保flex子项可以缩小 */
      margin-right: 10px; /* 添加右侧间距 */
      box-sizing: border-box; /* 确保边框和内边距计入宽度 */
      min-width: 0; /* 允许压缩 */
      height: 100%; /* 确保占据全高 */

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
      }
    }

    /* 右侧面板 */
    .right-panel {
      flex: 0 0 33%; /* 初始占比，显示时的宽度 */
      max-width: 33%;
      width: 33%;
      background: #272f38;
      border-radius: 8px;
      box-shadow: -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
        2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
        -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
      padding: 10px;
      transition: all 0.3s ease;
      min-height: 0; /* 确保flex子项可以缩小 */
      height: 100%; /* 确保占据全高 */
      display: flex;
      flex-direction: column;
      position: relative; /* 添加相对定位 */
      box-sizing: border-box; /* 确保边框和内边距计入宽度 */
      min-width: 0; /* 允许压缩 */

      .panel-title {
        display: flex;
        width: 140px;
        height: 35px;
        padding: 10px 16px;
        justify-content: center;
        align-items: center;
        border-radius: 8px;
        background: #469cd5;
        box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
          -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
        color: #272f38;
        margin: 0 0 6px 0;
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

        .company-detail {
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
              margin-bottom: 20px;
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
                padding: 8px 10px;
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
                  :deep(.el-select),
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
                  margin-bottom: 0;

                  .el-form-item__content {
                    margin-left: 0 !important;
                  }

                  /* 输入框和文本域样式，但不包括下拉框 */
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

                  /* 只针对输入框内部元素，不影响下拉框 */
                  .el-input:not(.el-select .el-input) .el-input__inner,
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

                  /* 下拉选择框样式保持不变 */
                  .el-select {
                    width: 100%;
                    .el-select__wrapper {
                      background-color: #fcfefd !important;
                      box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
                        2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset !important;
                    }

                    .el-input__wrapper {
                      background-color: #fcfefd !important;
                      border: none !important;
                      border-radius: 8px !important;
                      box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
                        2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset !important;
                      padding: 0 12px !important;
                      display: block !important;
                      flex-direction: initial !important;
                      justify-content: initial !important;
                      align-items: initial !important;
                    }

                    .el-select__inner {
                      background: #fcfefd !important;
                      box-shadow: none !important;
                    }
                  }
                }
              }
            }

            /* 编辑按钮区域 */
            .detail-actions {
              display: flex;
              justify-content: flex-end;
              margin-top: 10px;
              gap: 10px;

              .el-button {
                height: 36px;
                font-size: 14px;
                border-radius: 8px;
              }

              .save-btn {
                background-color: #febf3b;
                border-color: transparent;
                color: #333333;
                box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
                  4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset;

                &:hover {
                  background-color: #ffc954;
                }

                &:active {
                  background-color: #e5a82c;
                  box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.15) inset,
                    4px -4px 4px 0px rgba(0, 0, 0, 0.35) inset;
                }

                &.is-loading {
                  background-color: #e5a82c;
                  opacity: 0.8;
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

/* 暗色主题弹框样式 */
:deep(.el-overlay-dialog .dark-dialog.el-dialog) {
  background-color: #272f38 !important;
  border-radius: 8px !important;
  box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
    4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
  overflow: hidden !important;

  .el-dialog__header {
    background-color: #3f444d !important;
    padding: 15px 20px !important;
    margin-right: 0 !important;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
    border-radius: 8px 8px 0 0 !important;

    .el-dialog__title {
      color: #f4f4f4 !important;
      font-size: 18px !important;
      font-weight: 500 !important;
    }

    .el-dialog__headerbtn {
      top: 15px !important;

      .el-dialog__close {
        color: rgba(255, 255, 255, 0.7) !important;

        &:hover {
          color: #febf3b !important;
        }
      }
    }
  }

  .el-dialog__body {
    padding: 20px !important;
    color: #f4f4f4 !important;
    background-color: #272f38 !important;
  }

  .dialog-content {
    padding: 0 !important;
  }

  .el-dialog__footer {
    padding: 10px 20px 20px !important;
    border-top: none !important;
    background-color: #272f38 !important;
  }
}

:deep(.form-container) {
  display: flex;
  flex-direction: column;
  gap: 20px;

  .el-form-item {
    margin-bottom: 0;
  }

  .el-form-item__error {
    color: #ff6b6b;
    font-size: 12px;
    padding-top: 4px;
  }
}

:deep(.form-field) {
  display: flex;
  align-items: flex-start;
  margin-bottom: 20px;

  .field-label {
    width: 110px;
    padding-top: 8px;
    color: rgba(255, 255, 255, 0.8);
    font-size: 14px;
    text-align: right;
    padding-right: 12px;
    flex-shrink: 0;
    line-height: 20px;
    white-space: nowrap;
  }

  .field-content {
    flex: 1;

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
    }
  }
}

:deep(.el-input__wrapper) {
  background-color: #ccd4db !important;
  border: none !important;
  border-radius: 8px !important;
  box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
    2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset !important;
  padding: 0 12px !important;

  &.is-focus {
    box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
      2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset, 0 0 0 1px #febf3b !important;
  }
}

:deep(.el-input__inner) {
  height: 36px !important;
  color: #333333 !important;
  font-size: 14px !important;

  &::placeholder {
    color: rgba(0, 0, 0, 0.4) !important;
  }
}

:deep(.el-textarea__inner) {
  background-color: #ccd4db !important;
  border: none !important;
  border-radius: 8px !important;
  box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
    2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset !important;
  padding: 10px 12px !important;
  resize: none !important;
  min-height: 100px !important;
  color: #333333 !important;
  font-size: 14px !important;

  &:focus {
    box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
      2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset, 0 0 0 1px #febf3b !important;
  }

  &::placeholder {
    color: rgba(0, 0, 0, 0.4) !important;
  }
}

:deep(.el-select) {
  width: 100%;
  height: 40px;
  line-height: 40px;

  /* 确保select在input-wrapper中撑满宽度 */
  .input-wrapper & {
    width: 100% !important;
    max-width: 100% !important;
  }

  .el-select__wrapper {
    border-radius: 8px;
    background-color: #fcfefd !important; /* 修改背景色与输入框一致 */
    box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
      4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important; /* 修改阴影与输入框一致 */
    padding: 0 12px;
    height: 40px;
    line-height: 40px;
    width: 100% !important; /* 确保wrapper也是100%宽度 */
  }

  .el-input__inner {
    color: #333;
    height: 40px;
    line-height: 40px;
    width: 100% !important; /* 确保内部输入框也是100%宽度 */
  }
  .el-select__placeholder {
    color: rgba(0, 0, 0, 0.4) !important; /* 修改占位符颜色与输入框一致 */
  }

  .el-input__suffix {
    right: 10px;
  }
}

:deep(.el-textarea__inner) {
  background-color: #fcfefd !important;
  border: none !important;
  border-radius: 8px !important;
  box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
    4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important; /* 修改阴影与输入框一致 */
  padding: 10px 12px !important;
  resize: none !important;
  min-height: 100px !important;
  color: #333333 !important;
  font-size: 14px !important;
  width: 100% !important; /* 确保文本域宽度为100% */

  &:focus {
    box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
      4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
  }

  &::placeholder {
    color: rgba(0, 0, 0, 0.4) !important;
  }
}

/* 确保textarea容器也是100%宽度 */
:deep(.el-textarea) {
  width: 100% !important;

  .input-wrapper & {
    width: 100% !important;
    max-width: 100% !important;
  }
}
</style>

<style>
/* 全局复选框样式覆盖 */
.el-checkbox .el-checkbox__input .el-checkbox__inner {
  border-radius: 4px !important;
  background: #fcfefd !important;
  box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
    -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
  border-color: transparent !important;
  border-width: 0 !important;
}

.el-checkbox .el-checkbox__input.is-checked .el-checkbox__inner {
  background: #00558d !important;
  box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
    -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
  border-color: transparent !important;
}
</style>
