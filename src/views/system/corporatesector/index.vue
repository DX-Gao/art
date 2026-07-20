<template>
  <div class="department-container">
    <!-- 使用栅栏布局组件 -->
    <GridLayout
      ref="gridLayoutRef"
      v-model:showRightPanel="showRightPanel"
      :showGridIcon="showGridIcon"
      :defaultRightPanelWidth="33"
      storageKey="departmentRightPanelWidth"
      @panel-toggle="handlePanelToggle"
    >
      <!-- 左侧面板内容 -->
      <template #left-panel>
        <!-- 页面头部 -->
        <div class="header-container">
          <PageHeader
            ref="pageHeaderRef"
            searchPlaceholder="请输入内容"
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
          <!-- 底部加载中状态 -->
          <div class="loading-more" v-show="isLoading">
            <span class="loading-icon"></span>
            <span>加载中...</span>
          </div>
        </div>
      </template>

      <!-- 右侧面板内容 -->
      <template #right-panel>
        <h3 class="panel-title">{{ isAddMode ? "新增部门" : "详细信息" }}</h3>
        <div class="right-content">
          <div v-if="!departmentDetail" class="info-placeholder">
            {{ isAddMode ? "请填写部门信息" : "选择一个部门查看详细信息" }}
          </div>
          <div v-else class="company-detail">
            <div v-if="departmentDetailLoading" class="loading-indicator">
              加载中...
            </div>
            <div v-else class="detail-content">
              <!-- 直接显示编辑表单 -->
              <el-form
                :model="editForm"
                :rules="formRules"
                ref="editFormRef"
                label-width="100px"
                class="edit-form"
              >
                <div class="detail-section">
                  <!-- <div class="section-title">部门编码：</div> -->
                  <div class="section-value">
                    <el-form-item prop="deptNumber" label="部门编码：">
                      <el-input
                        v-model="editForm.deptNumber"
                        placeholder="请输入部门编码"
                      />
                    </el-form-item>
                  </div>
                </div>
                <div class="detail-section">
                  <!-- <div class="section-title">部门名称：</div> -->
                  <div class="section-value">
                    <el-form-item prop="deptName" label="部门名称：">
                      <el-input
                        v-model="editForm.deptName"
                        placeholder="请输入部门名称"
                      />
                    </el-form-item>
                  </div>
                </div>
                <div class="detail-section">
                  <!-- <div class="section-title">所属分公司：</div> -->
                  <div class="section-value">
                    <el-form-item prop="companyId" label="所属分公司：">
                      <div class="input-wrapper">
                        <el-select
                          v-model="editForm.companyId"
                          placeholder="请选择所属分公司"
                          filterable
                          clearable
                          @change="handleCompanyChange"
                        >
                          <el-option
                            v-for="item in companyOptions"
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
                  <!-- <div class="section-title">所属分公司：</div> -->
                  <div class="section-value">
                    <el-form-item prop="parentId" label="所属父部门：">
                      <div class="input-wrapper">
                        <el-tree-select
                          v-model="editForm.parentId"
                          :data="deptTree"
                          check-strictly
                          clearable
                          :render-after-expand="false"
                          node-key="id"
                          class="custom-dark-tree"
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
      </template>
    </GridLayout>

    <!-- 进度条 -->
    <ProgressBar ref="progressBar" />
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from "vue";
import PageHeader from "@/components/PageHeader/index.vue";
import CustomTable from "@/components/CustomTable/index.vue";
import ProgressBar from "@/components/ProgressBar/index.vue";
import GridLayout from "@/components/GridLayout/index.vue";
import {
  departmentList,
  addDepartment,
  editDepartment,
  deleteDepartment,
  departmentInfo,
  deptTreeSelect,
} from "@/api/system/corporates";
import { branchOfficeList } from "@/api/system/company";
import { ElMessage, ElMessageBox } from "element-plus";
import { onBeforeMount, onUnmounted } from "vue";

// 引用组件
const pageHeaderRef = ref(null);
const progressBar = ref(null);
const addFormRef = ref(null);
const customTableRef = ref(null);
const editFormRef = ref(null);
const tableContainerRef = ref(null);
const gridLayoutRef = ref(null);

// 分公司选项
const companyOptions = ref([]);

// 添加一个状态变量，用于区分编辑和新增模式
const isAddMode = ref(false);

// 新增部门相关状态
const saveLoading = ref(false);

// 选中行数据保存
const selectedRows = ref([]);

// 懒加载相关状态
const isLoading = ref(false); // 是否正在加载数据
const hasMoreData = ref(true); // 是否还有更多数据

// 表单验证规则
const formRules = {
  deptName: [
    { required: true, message: "请输入部门名称", trigger: "blur" },
    { max: 50, message: "长度不能超过50个字符", trigger: "blur" },
  ],
  deptNumber: [
    { required: false, message: "请输入部门编码", trigger: "blur" },
    { max: 30, message: "长度不能超过30个字符", trigger: "blur" },
  ],
  companyId: [
    { required: false, message: "请选择所属分公司", trigger: "change" },
  ],
  remark: [{ max: 200, message: "长度不能超过200个字符", trigger: "blur" }],
};

// 当前搜索文本，用于同步状态
const currentSearchText = ref("");

// 栅栏控制状态 - 默认为隐藏右侧面板
const showRightPanel = ref(false);

// 是否显示栅栏图标 - 可以在不同页面控制是否显示此图标
const showGridIcon = ref(true);

// 部门详情数据
const departmentDetail = ref(null);
const departmentDetailLoading = ref(false);
const currentDeptId = ref(null);
const companyId = ref(null);
const oldCompanyId = ref("");

// 编辑表单数据
const editForm = ref({
  deptName: "",
  deptNumber: "",
  companyId: null,
  oldCompanyId: null,
  remark: "",
  deptId: null,
  companyName: "", // 所属分公司名称（显示用）
});

// 表格数据
const tableData = ref([]);

// 当前选中行索引
const currentRowIndex = ref(-1);

// 表格列配置
const tableColumns = ref([
  {
    prop: "deptNumber",
    label: "部门编码",
    minWidth: 120,
    editable: true,
    sortable: true,
    filterable: true,
    labelShow:false,
  },
  {
    prop: "deptName",
    label: "部门名称",
    minWidth: 120,
    editable: true,
    sortable: true,
    filterable: true,
  },
  { prop: "companyName", label: "分公司", minWidth: 120 },
  { prop: "groupCompanyName", label: "集团公司", minWidth: 120 },
  { prop: "createBy", label: "创建人", width: 100 },
  { prop: "createTime", label: "创建时间", minWidth: 150 },
  { prop: "updateBy", label: "修改人", width: 100 },
  { prop: "updateTime", label: "修改时间", minWidth: 150 },
  { prop: "remark", label: "备注", minWidth: 200, editable: true },
]);

// 分页参数
const pagination = ref({
  pageNum: 1,
  pageSize: 20,
  total: 0,
});

// 查询参数
const queryParams = ref({
  deptName: "",
  pageNum: 1,
  pageSize: 20,
});

// 加载状态
const loading = ref(false);

// 原始未排序数据，用于保存API返回的原始数据
const originalTableData = ref([]);

let globalTreeStyle = null;
// 全局样式注入
const injectGlobalStyle = () => {
  // 如果已有样式，先移除
  if (globalTreeStyle) {
    document.head.removeChild(globalTreeStyle);
  }

  globalTreeStyle = document.createElement("style");
  globalTreeStyle.innerHTML = `
    /* 最高优先级的样式覆盖 - 针对树选择器的所有可能状态 */
    .custom-dark-tree .el-tree,
    .custom-dark-tree .el-tree-node,
    .custom-dark-tree .el-tree-node__content,
    .custom-dark-tree .el-tree-node.is-current > .el-tree-node__content,
    .custom-dark-tree .el-tree-node.is-checked > .el-tree-node__content,
    .custom-dark-tree .el-tree-node:focus > .el-tree-node__content,
    .custom-dark-tree .el-tree-node.is-expanded > .el-tree-node__content,
    .custom-dark-tree .el-tree-node:hover > .el-tree-node__content {
      background-color: transparent !important;
      background: transparent !important;
      border-color: transparent !important;
    }

    .custom-dark-tree .el-tree-node__content {
      background-color: transparent !important;
      background: transparent !important;
      color: #f4f4f4 !important;
      border: none !important;
    }

    .custom-dark-tree .el-tree-node__content:hover {
      background-color: rgba(255, 255, 255, 0.1) !important;
      background: rgba(255, 255, 255, 0.1) !important;
    }

    .custom-dark-tree .el-tree-node.is-current > .el-tree-node__content,
    .custom-dark-tree .el-tree-node.is-checked > .el-tree-node__content {
      background-color: transparent !important;
      background: transparent !important;
      color: #febf3b !important;
      font-weight: normal !important;
    }

    .custom-dark-tree .el-tree-node.is-current > .el-tree-node__content:hover,
    .custom-dark-tree .el-tree-node.is-checked > .el-tree-node__content:hover {
      background-color: rgba(255, 255, 255, 0.1) !important;
      background: rgba(255, 255, 255, 0.1) !important;
    }

    /* 针对下拉弹出框的样式 - 使用更具体的选择器 */
    .el-popper[class*="el-tree-select"] .custom-dark-tree .el-tree-node__content,
    .el-popup-parent--hidden .el-tree-select .custom-dark-tree .el-tree-node__content {
      background-color: transparent !important;
      background: transparent !important;
    }

    .el-popper[class*="el-tree-select"] .custom-dark-tree .el-tree-node.is-current > .el-tree-node__content,
    .el-popper[class*="el-tree-select"] .custom-dark-tree .el-tree-node.is-checked > .el-tree-node__content,
    .el-popup-parent--hidden .el-tree-select .custom-dark-tree .el-tree-node.is-current > .el-tree-node__content,
    .el-popup-parent--hidden .el-tree-select .custom-dark-tree .el-tree-node.is-checked > .el-tree-node__content {
      background-color: transparent !important;
      background: transparent !important;
      color: #febf3b !important;
    }

    /* 针对Element Plus内部特定类名的覆盖 */
    .el-tree-select-dropdown .el-tree-node__content,
    .el-tree-select__dropdown .el-tree-node__content {
      background-color: transparent !important;
      background: transparent !important;
    }

    .el-tree-select-dropdown .el-tree-node.is-current > .el-tree-node__content,
    .el-tree-select-dropdown .el-tree-node.is-checked > .el-tree-node__content,
    .el-tree-select__dropdown .el-tree-node.is-current > .el-tree-node__content,
    .el-tree-select__dropdown .el-tree-node.is-checked > .el-tree-node__content {
      background-color: transparent !important;
      background: transparent !important;
      color: #febf3b !important;
    }

    /* 设置下拉框的整体背景 */
    .el-tree-select__dropdown,
    .el-tree-select-dropdown {
      background-color: #3f444d !important;
      border: 1px solid rgba(255, 255, 255, 0.1) !important;
      border-radius: 8px !important;
    }
  `;
  document.head.appendChild(globalTreeStyle);
  return globalTreeStyle;
};

let styleElement = null;

onBeforeMount(() => {
  styleElement = injectGlobalStyle();
});

onMounted(() => {
  console.log("组件挂载，准备加载数据");
  // 获取分公司列表（用于下拉选择）
  getBranchOfficeList();
  // 初始加载部门数据
  getDepartmentList().then(() => {
    console.log("数据加载完成，尝试加载第一条部门详情");
    // 加载完成后，如果有数据且未选中行，默认选中第一行
    if (tableData.value.length > 0 && currentDeptId.value === null) {
      const firstRow = tableData.value[0];
      if (firstRow && firstRow.deptId) {
        currentRowIndex.value = 0;
        currentDeptId.value = firstRow.deptId;
        companyId.value = firstRow.companyId;
        oldCompanyId.value = firstRow.companyId;
        console.log("初始化时选中第一行，ID:", currentDeptId.value);

        // 如果右侧面板已显示，则加载详情
        if (showRightPanel.value) {
          getDepartmentDetail();
        }
      } else {
        console.warn("第一行数据无有效ID");
      }
    }
  });
});

// 组件卸载时清理样式
onUnmounted(() => {
  if (globalTreeStyle) {
    document.head.removeChild(globalTreeStyle);
    globalTreeStyle = null;
  }
});

// 获取分公司列表（用于下拉选择）
const getBranchOfficeList = async () => {
  try {
    const params = {
      pageNum: 1,
      pageSize: 100,
    };

    const res = await branchOfficeList(params);

    if (res && res.code === 200) {
      companyOptions.value = res.rows || [];
      console.log("获取分公司选项成功:", companyOptions.value);
    } else {
      console.error("获取分公司选项失败:", res.msg || "未知错误");
      companyOptions.value = [];
    }
  } catch (error) {
    console.error("获取分公司选项异常:", error);
    companyOptions.value = [];
  } finally {
  }
};

const deptTree = ref([]);
const handleCompanyChange = async () => {
  editForm.value.parentId = "";
  const data = {
    companyId: editForm.value.companyId,
  };

  const res = await deptTreeSelect(data);
  if (res.code == 200) {
    deptTree.value = res.data;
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

// 获取部门列表数据
const getDepartmentList = async (isLoadMore = false) => {
  // 如果正在加载或已经没有更多数据，则不重复加载
  if (isLoading.value || (isLoadMore && !hasMoreData.value)) return;

  try {
    isLoading.value = true;
    // loading.value = true
    progressBar.value?.start();

    // 如果是加载更多，则递增页码
    if (isLoadMore) {
      queryParams.value.pageNum++;
    }

    // 确保使用我们自己维护的搜索文本而不是queryParams中可能过时的值
    const params = {
      ...queryParams.value,
      deptName: currentSearchText.value,
    };

    console.log("查询参数:", params);

    // 使用部门列表接口
    const res = await departmentList(params);
    console.log("原始API返回数据:", res);

    if (res && res.code === 200) {
      // 获取API返回的行数据
      const rows = res.rows || [];

      // 判断是否还有更多数据
      hasMoreData.value = rows.length >= queryParams.value.pageSize;

      // 处理每行数据，确保ID字段的一致性
      const processedRows = rows.map((row, index) => {
        return {
          ...row,
          id: isLoadMore ? originalTableData.value.length + index : index, // 为表格组件添加的行索引id
          deptId: row.deptId, // 确保deptId字段存在
        };
      });

      if (isLoadMore) {
        // 保存原始未排序数据 - 追加新数据
        originalTableData.value = [
          ...originalTableData.value,
          ...processedRows,
        ];
        // 设置表格显示数据 - 追加新数据
        tableData.value = [...tableData.value, ...processedRows];
      } else {
        // 保存原始未排序数据 - 覆盖旧数据
        originalTableData.value = processedRows;
        // 设置表格显示数据 - 覆盖旧数据
        tableData.value = [...processedRows];
      }

      pagination.value.total = res.total || 0;

      // 如果有选中的行，恢复ID
      if (
        currentRowIndex.value >= 0 &&
        currentRowIndex.value < tableData.value.length
      ) {
        const selectedRow = tableData.value[currentRowIndex.value];
        if (selectedRow && selectedRow.deptId) {
          currentDeptId.value = selectedRow.deptId;
          console.log("恢复选中行ID:", currentDeptId.value);
        }
      }
    } else {
      console.error("获取部门列表失败:", res.msg || "未知错误");
      if (!isLoadMore) {
        originalTableData.value = [];
        tableData.value = [];
      }
      hasMoreData.value = false;
    }
  } catch (error) {
    console.error("获取部门列表异常:", error);
    if (!isLoadMore) {
      originalTableData.value = [];
      tableData.value = [];
    }
    hasMoreData.value = false;
  } finally {
    isLoading.value = false;
    // loading.value = false
    progressBar.value?.complete();
  }
};

// 获取部门详情
const getDepartmentDetail = async () => {
  if (!currentDeptId.value) {
    console.error("getDepartmentDetail: 缺少deptId参数");
    departmentDetail.value = null;
    return;
  }

  console.log("正在请求部门详情, ID:", currentDeptId.value);

  try {
    departmentDetailLoading.value = true;
    progressBar.value?.start();

    const data = {
      deptId: currentDeptId.value,
      companyId: companyId.value,
    };
    // 调用部门详情API
    const res = await departmentInfo(data);

    if (res && res.code === 200) {
      console.log("获取到部门详情:", res.data);
      departmentDetail.value = res.data;

      // 填充编辑表单
      editForm.value = {
        deptName: res.data.deptName || "",
        deptNumber: res.data.deptNumber || "",
        companyId: res.data.companyId || null,
        oldCompanyId: res.data.oldCompanyId || null,
        remark: res.data.remark || "",
        deptId: res.data.deptId,
        companyName: res.data.companyName || "",
      };
      handleCompanyChange();
      editForm.value.parentId = res.data.parentId;
    } else {
      console.error("获取部门详情失败:", res?.msg || "未知错误");
      departmentDetail.value = null;
      ElMessage.error("获取部门详情失败");
    }
  } catch (error) {
    console.error("获取部门详情异常:", error);
    departmentDetail.value = null;
    ElMessage.error("获取部门详情失败，请重试");
  } finally {
    departmentDetailLoading.value = false;
    progressBar.value?.complete();
  }
};

// 处理行点击
const handleRowClick = (row, rowIndex) => {
  // 退出新增模式
  isAddMode.value = false;

  // 保存当前选中行索引
  currentRowIndex.value = rowIndex;

  // 添加调试输出，查看行数据结构
  console.log("点击行数据:", row);
  console.log("点击行索引:", rowIndex);

  // 识别部门ID
  if (!row) {
    console.error("行数据为空");
    return;
  }

  // 直接获取标准化的deptId字段
  const id = row.deptId;

  if (!id) {
    console.error("无法获取部门ID，行数据:", row);
    return;
  }

  // 设置当前部门ID
  currentDeptId.value = id;
  companyId.value = row.companyId;
  oldCompanyId.value = row.oldCompanyId;
  console.log("已设置currentDeptId:", currentDeptId.value);

  // 如果右侧面板未显示，则显示它
  if (!showRightPanel.value && gridLayoutRef.value) {
    console.log("调用GridLayout的toggleRightPanel方法显示右侧面板");
    gridLayoutRef.value.toggleRightPanel();
  }

  // 使用nextTick确保面板状态更新后再加载详情
  nextTick(() => {
    // 加载详情数据
    getDepartmentDetail();
  });
};

// 处理搜索
const handleSearch = (value) => {
  console.log("搜索:", value);
  // 更新我们自己维护的搜索文本状态
  currentSearchText.value = value || "";
  queryParams.value.pageNum = 1;
  // 重置懒加载状态
  hasMoreData.value = true;
  progressBar.value?.start();
  getDepartmentList();
};

// 处理清空
const handleClear = () => {
  // 清空我们自己维护的搜索文本状态
  currentSearchText.value = "";
  queryParams.value.pageNum = 1;
  // 重置懒加载状态
  hasMoreData.value = true;
  progressBar.value?.start();
  getDepartmentList();
};

// 处理图标点击
const handleIconClick = (icon) => {
  console.log("点击图标:", icon);

  if (icon === "add") {
    // 进入新增模式
    isAddMode.value = true;

    // 打开右侧面板 - 使用GridLayout的toggleRightPanel方法
    if (!showRightPanel.value && gridLayoutRef.value) {
      console.log("新增模式：调用GridLayout的toggleRightPanel方法显示右侧面板");
      gridLayoutRef.value.toggleRightPanel();
    }

    // 重置表单数据
    editForm.value = {
      deptName: "",
      deptNumber: "",
      companyId: null,
      oldCompanyId: null,
      remark: "",
      deptId: null,
      companyName: "",
    };

    // 设置一个非null值给departmentDetail，以显示表单
    departmentDetail.value = {};

    // 清除当前选中行状态
    currentRowIndex.value = -1;
    currentDeptId.value = null;

    // 清除表格组件的选中状态
    if (customTableRef.value) {
      customTableRef.value.clearSelection();
    }
  } else if (icon === "delete") {
    // 处理删除操作
    handleDelete();
  } else if (icon === "refresh") {
    // 处理刷新操作
    handleRefresh();
  } else if (icon === "file") {
    // 处理保存操作（编辑或新增）
    saveEdit();
  }
};

// 处理删除操作
const handleDelete = async () => {
  // 检查是否有选中的行
  if (selectedRows.value.length === 0) {
    ElMessage.warning("请先勾选要删除的部门");
    return;
  }

  // 检查是否选中了多行
  if (selectedRows.value.length > 1) {
    ElMessage.warning("当前只支持单个删除部门");
    return;
  }

  // 获取选中行的deptId
  const deptId = selectedRows.value[0].deptId;

  try {
    progressBar.value?.start();
    const data = {
      deptId: deptId,
      companyId: selectedRows.value[0].companyId,
    };

    // 调用部门删除接口
    const res = await deleteDepartment(data);

    if (res && res.code === 200) {
      ElMessage.success("删除成功");

      // 重置选中状态
      selectedRows.value = [];
      currentRowIndex.value = -1;
      currentDeptId.value = null;
      departmentDetail.value = null;
      queryParams.value.pageNum = 1;
      // 重置表格组件的选中状态
      if (customTableRef.value) {
        customTableRef.value.clearSelection();
      }

      // 关闭右侧面板
      // showRightPanel.value = false

      // 刷新列表
      getDepartmentList();
    } else {
      ElMessage.error(res?.msg || "删除失败");
    }
  } catch (error) {
    console.error("删除异常:", error);
    // ElMessage.error('删除失败，请重试')
  } finally {
    progressBar.value?.complete();
  }
};

// 处理刷新
const handleRefresh = () => {
  clearSearchInput(); // 使用DOM操作清空搜索框
  // 清空我们自己维护的搜索文本状态
  currentSearchText.value = "";

  // 重置查询参数
  queryParams.value = {
    deptName: "",
    pageNum: 1,
    pageSize: 20,
  };

  // 重置相关状态
  hasMoreData.value = true;

  // 重置选中状态
  currentRowIndex.value = -1;
  currentDeptId.value = null;
  departmentDetail.value = null;

  // 重置表格组件的选中状态
  if (customTableRef.value) {
    customTableRef.value.clearSelection();
  }

  // 关闭右侧面板
  // showRightPanel.value = false

  // 重置新增模式
  isAddMode.value = false;

  // 重新加载数据
  getDepartmentList().then(() => {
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
  getDepartmentList();
};

const handleCurrentChange = (page) => {
  progressBar.value?.start();
  queryParams.value.pageNum = page;
  getDepartmentList();
};

// 处理面板切换事件
const handlePanelToggle = (isOpen) => {
  showRightPanel.value = isOpen;

  // 如果关闭右侧面板，重置新增模式
  if (!isOpen) {
    isAddMode.value = false;
  } else {
    // Panel is opening
    if (isAddMode.value) {
      // 如果是新增模式，面板打开时不执行任何操作。
      // 表单的重置和 departmentDetail 的设置由 handleIconClick('add') 完成。
      // 我们需要确保不会在这里调用 getDepartmentDetail。
      console.log("面板在新增模式下打开，跳过详情加载。");
    } else {
      // 非新增模式下打开面板，加载当前选中行的详情或第一行数据
      console.log("面板在非新增模式下打开，尝试加载详情。");
      if (currentDeptId.value) {
        // 如果已经有选中的部门ID，直接加载它的详情
        getDepartmentDetail();
      } else if (tableData.value.length > 0) {
        // 如果没有选中行但有数据，默认选中当前显示的第一行
        const firstRow = tableData.value[0];
        if (firstRow && firstRow.deptId) {
          currentRowIndex.value = 0;
          currentDeptId.value = firstRow.deptId;
          companyId.value = firstRow.companyId;
          oldCompanyId.value = firstRow.companyId;
          console.log("默认选中第一行，ID:", currentDeptId.value);
          getDepartmentDetail();
        } else {
          // 表格有数据，但第一行无效，确保显示占位符并清空表单
          departmentDetail.value = null;
          editForm.value = {
            deptName: "",
            deptNumber: "",
            companyId: null,
            oldCompanyId: null,
            remark: "",
            deptId: null,
            companyName: "",
          };
        }
      } else {
        // 没有选中数据，表格也为空，确保显示占位符并清空表单
        departmentDetail.value = null;
        editForm.value = {
          deptName: "",
          deptNumber: "",
          companyId: null,
          oldCompanyId: null,
          remark: "",
          deptId: null,
          companyName: "",
        };
      }
    }
  }
};

// 保存编辑
const saveEdit = async () => {
  // 表单验证
  if (!editFormRef.value) return;

  editFormRef.value.validate(async (valid) => {
    if (!valid) {
      ElMessage.warning("请填写必填项");
      return;
    }

    try {
      saveLoading.value = true;
      progressBar.value?.start();

      // 查找并设置分公司名称
      if (editForm.value.companyId) {
        const selectedCompany = companyOptions.value.find(
          (item) => item.companyId === editForm.value.companyId
        );
        if (selectedCompany) {
          editForm.value.companyName = selectedCompany.companyName;
        }
      }

      // 使用表单数据
      const postData = {
        ...editForm.value,
      };

      let res;

      // 根据当前模式决定使用哪个API
      if (isAddMode.value) {
        // 新增模式 - 使用新增API
        res = await addDepartment(postData);
      } else {
        // 编辑模式 - 使用编辑API
        postData.oldCompanyId = oldCompanyId.value;
        res = await editDepartment(postData);
      }

      if (res && res.code === 200) {
        ElMessage.success(isAddMode.value ? "新增成功" : "保存成功");

        // 重置页码到第一页
        queryParams.value.pageNum = 1;

        // 刷新列表
        getDepartmentList();

        // 关闭右侧面板
        if (showRightPanel.value && gridLayoutRef.value) {
          gridLayoutRef.value.toggleRightPanel();
        }

        // 重置新增模式
        isAddMode.value = false;

        // 重置选中状态
        currentRowIndex.value = -1;
        currentDeptId.value = null;
        departmentDetail.value = null;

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
        isAddMode.value ? "新增部门异常:" : "保存部门信息异常:",
        error
      );
      ElMessage.error(
        isAddMode.value ? "新增失败，请重试" : "保存失败，请重试"
      );
    } finally {
      saveLoading.value = false;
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
  if (prop === "deptName" || prop === "remark" || prop === "deptNumber") {
    try {
      progressBar.value?.start();

      // 创建数据对象
      const postData = {
        deptId: row.deptId,
        deptName: row.deptName,
        deptNumber: row.deptNumber,
        companyId: row.companyId,
        oldCompanyId: row.oldCompanyId,
        companyName: row.companyName, // 确保传递公司名称
        remark: row.remark || "",
      };

      // 调用编辑接口
      const res = await editDepartment(postData);

      if (res && res.code === 200) {
        ElMessage.success("保存成功");

        // 重置页码到第一页
        queryParams.value.pageNum = 1;

        // 刷新详情和列表数据
        if (currentDeptId.value === row.deptId) {
          companyId.value = row.companyId;
          getDepartmentDetail();
        }
        getDepartmentList();
      } else {
        ElMessage.error(res?.msg || "保存失败");
      }
    } catch (error) {
      console.error("保存部门信息异常:", error);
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

// 处理表格滚动
const handleTableScroll = (event) => {
  const { scrollTop, scrollHeight, clientHeight } = event.target;

  // 当滚动到底部或接近底部时
  if (scrollTop + clientHeight >= scrollHeight - 30) {
    // 如果还有更多数据且不在加载中，则加载更多
    if (hasMoreData.value && !isLoading.value) {
      console.log("加载更多数据...");
      getDepartmentList(true);
    }
  }
};
</script>

<style lang="scss" scoped>
.department-container {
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
      width: 100px;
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
          overflow-y: auto; /* 添加垂直滚动 */
          scrollbar-width: none; /* Firefox */
          -ms-overflow-style: none; /* IE/Edge */

          &::-webkit-scrollbar {
            display: none; /* Chrome/Safari/Opera */
          }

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

                /* 数字输入框样式 */
                .el-input-number {
                  width: 100% !important;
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

:deep(.el-select-dropdown) {
  background-color: #3f444d !important;
  border: 1px solid rgba(255, 255, 255, 0.1) !important;
  border-radius: 8px !important;

  .el-select-dropdown__item {
    color: rgba(255, 255, 255, 0.8) !important;

    &.hover,
    &:hover {
      background-color: rgba(254, 191, 59, 0.2) !important;
    }

    &.selected {
      background-color: rgba(254, 191, 59, 0.3) !important;
      color: #febf3b !important;
    }
  }
}

:deep(.dialog-footer) {
  display: flex !important;
  justify-content: flex-end !important;
  gap: 10px !important;

  .el-button {
    margin-left: 0 !important;
    height: 36px !important;
    padding: 0 20px !important;
    font-size: 14px !important;
    border-radius: 8px !important;
  }

  .cancel-btn {
    background-color: #3f444d !important;
    border-color: transparent !important;
    color: #f4f4f4 !important;
    box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
      4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset !important;
  }

  .save-btn {
    background-color: #febf3b !important;
    color: #333333 !important;
    border-color: transparent !important;
    box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
      4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset !important;
  }
}

/* 数字输入框特有样式 */
:deep(.el-input-number) {
  width: 100% !important;

  .el-input-number__decrease,
  .el-input-number__increase {
    background-color: rgba(0, 0, 0, 0.2) !important;
    color: #f4f4f4 !important;
    border: none !important;

    &:hover {
      background-color: rgba(254, 191, 59, 0.2) !important;
      color: #febf3b !important;
    }
  }
}
</style>
