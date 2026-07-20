<template>
  <div class="department-container">
    <!-- 栅栏布局容器 -->
    <div class="grid-layout" :class="{ 'hide-right': !showRightPanel }">
      <!-- 左侧面板 -->
      <div class="left-panel">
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
            :showTotalCount="true"
            height="100%"
            :showSelection="true"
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
      </div>

      <!-- 右侧面板 -->
      <div class="right-panel">
        <h3 class="panel-title">{{ isAddMode ? "新增岗位" : "详细信息" }}</h3>
        <div class="right-content">
          <div v-if="!postDetail" class="info-placeholder">
            {{ isAddMode ? "请填写岗位信息" : "选择一个岗位查看详细信息" }}
          </div>
          <div v-else class="company-detail">
            <div v-if="postDetailLoading" class="loading-indicator">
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
                  <!-- <div class="section-title">岗位编码：</div> -->
                  <div class="section-value">
                    <el-form-item prop="postCode" label="岗位编码：">
                      <el-input
                        v-model="editForm.postCode"
                        placeholder="请输入岗位编码"
                      />
                    </el-form-item>
                  </div>
                </div>
                <div class="detail-section">
                  <!-- <div class="section-title">岗位名称：</div> -->
                  <div class="section-value">
                    <el-form-item prop="postName" label="岗位名称：">
                      <el-input
                        v-model="editForm.postName"
                        placeholder="请输入岗位名称"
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
                  <!-- <div class="section-title">所属部门：</div> -->
                  <div class="section-value">
                    <el-form-item prop="deptId" label="所属部门：">
                      <div class="input-wrapper">
                        <el-select
                          v-model="editForm.deptId"
                          placeholder="请先选择分公司"
                          clearable
                          :disabled="!editForm.companyId || deptLoading"
                          filterable
                        >
                          <el-option
                            v-for="item in filteredDeptOptions"
                            :key="item.deptId"
                            :label="item.deptName"
                            :value="item.deptId"
                          />
                        </el-select>
                      </div>
                      <div v-if="deptLoading" class="loading-text">
                        加载部门数据中...
                      </div>
                      <div
                        v-if="
                          !deptLoading &&
                          editForm.companyId &&
                          filteredDeptOptions.length === 0
                        "
                        class="warning-text"
                      >
                        未找到相关部门，请联系管理员添加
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
import { ref, onMounted, nextTick } from "vue";
import PageHeader from "@/components/PageHeader/index.vue";
import CustomTable from "@/components/CustomTable/index.vue";
import ProgressBar from "@/components/ProgressBar/index.vue";
import { departmentList } from "@/api/system/corporates";
import {
  postManagelist,
  postManageDetail,
  addPostmanage,
  updatePostmanage,
  delPostmanage,
} from "@/api/system/postmanage";
import { branchOfficeList } from "@/api/system/company";
import { ElMessage, ElMessageBox } from "element-plus";
import { onBeforeMount, onBeforeUnmount } from "vue";

// 引用组件
const pageHeaderRef = ref(null);
const progressBar = ref(null);
const addFormRef = ref(null);
const customTableRef = ref(null);
const editFormRef = ref(null);
const tableContainerRef = ref(null);

// 分公司选项
const companyOptions = ref([]);
// 部门选项
const departmentOptions = ref([]);

// 添加一个状态变量，用于区分编辑和新增模式
const isAddMode = ref(false);

// 新增岗位相关状态
const saveLoading = ref(false);

// 选中行数据保存
const selectedRows = ref([]);

// 懒加载相关状态
const isLoading = ref(false); // 是否正在加载数据
const hasMoreData = ref(true); // 是否还有更多数据

// 表单验证规则
const formRules = {
  postName: [
    { required: true, message: "请输入岗位名称", trigger: "blur" },
    { max: 50, message: "长度不能超过50个字符", trigger: "blur" },
  ],
  postCode: [
    { required: false, message: "请输入岗位编码", trigger: "blur" },
    { max: 30, message: "长度不能超过30个字符", trigger: "blur" },
  ],
  companyId: [
    { required: false, message: "请选择所属分公司", trigger: "change" },
  ],
  deptId: [{ required: false, message: "请选择所属部门", trigger: "change" }],
  remark: [{ max: 200, message: "长度不能超过200个字符", trigger: "blur" }],
};

// 当前搜索文本，用于同步状态
const currentSearchText = ref("");

// 栅栏控制状态 - 默认为隐藏右侧面板
const showRightPanel = ref(false);

// 是否显示栅栏图标 - 可以在不同页面控制是否显示此图标
const showGridIcon = ref(true);

// 岗位详情数据
const postDetail = ref(null);
const postDetailLoading = ref(false);
const currentPostId = ref(null);
// 添加过滤后的部门和岗位数据变量
const filteredDeptOptions = ref([]);
// 编辑表单数据
const editForm = ref({
  postName: "",
  postCode: "",
  companyId: null,
  deptId: null,
  remark: "",
  postId: null,
  companyName: "", // 所属分公司名称（显示用）
  deptName: "", // 所属部门名称（显示用）
});

// 表格数据
const tableData = ref([]);

// 当前选中行索引
const currentRowIndex = ref(-1);

// 表格列配置
const tableColumns = ref([
  {
    prop: "postCode",
    label: "岗位编码",
    minWidth: 120,
    editable: true,
    sortable: true,
    filterable: true,
    labelShow:false,
  },
  {
    prop: "postName",
    label: "岗位名称",
    minWidth: 120,
    editable: true,
    sortable: true,
    filterable: true,
  },
  { prop: "companyName", label: "分公司", minWidth: 120 },
  { prop: "deptName", label: "部门", minWidth: 120 },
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
  postName: "",
  pageNum: 1,
  pageSize: 20,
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

    // 初始化右侧面板宽度
    nextTick(() => {
      const rightPanel = document.querySelector(".right-panel");
      if (rightPanel) {
        rightPanel.style.flex = `0 0 ${rightPanelWidth.value}%`;
        rightPanel.style.maxWidth = `${rightPanelWidth.value}%`;
      }

      // 初始化栅栏控制图标位置
      const gridIcon = document.querySelector(".grid-control-icon");
      if (gridIcon && showRightPanel.value) {
        gridIcon.style.right = `${rightPanelWidth.value}%`;
      }
    });
  }

  console.log("组件挂载，准备加载数据");
  // 获取分公司列表（用于下拉选择）
  getBranchOfficeList();
  // 获取所有部门列表（用于下拉选择）
  getAllDepartmentOptions();
  // 初始加载岗位数据
  getPostList().then(() => {
    console.log("数据加载完成，尝试加载第一条岗位详情");
    // 加载完成后，如果有数据且未选中行，默认选中第一行
    if (tableData.value.length > 0 && currentPostId.value === null) {
      const firstRow = tableData.value[0];
      if (firstRow && firstRow.postId) {
        currentRowIndex.value = 0;
        currentPostId.value = firstRow.postId;
        console.log("初始化时选中第一行，ID:", currentPostId.value);

        // 如果右侧面板已显示，则加载详情
        if (showRightPanel.value) {
          // 直接从表格数据填充表单
          fillFormFromRow(firstRow);
        }
      } else {
        console.warn("第一行数据无有效ID");
      }
    }
  });
});

// 组件销毁前移除事件监听
onBeforeUnmount(() => {
  document.removeEventListener("mousemove", handleResizeMove);
  document.removeEventListener("mouseup", handleResizeEnd);
  document.removeEventListener("mouseup", handleQuickRelease);

  // 清除可能存在的定时器
  if (longPressTimer.value) {
    clearTimeout(longPressTimer.value);
  }
});

// 获取分公司列表（用于下拉选择）
const getBranchOfficeList = async () => {
  try {
    progressBar.value?.start();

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
    progressBar.value?.complete();
  }
};
// 添加数据加载状态
const deptLoading = ref(false);
// 获取所有部门列表（用于下拉选择）
const getAllDepartmentOptions = async () => {
  try {
    const params = {
      pageNum: 1,
      pageSize: 500, // 获取更多部门
    };

    const res = await departmentList(params);

    if (res && res.code === 200) {
      departmentOptions.value = res.rows || [];
      console.log("获取所有部门选项成功:", departmentOptions.value);
    } else {
      console.error("获取部门选项失败:", res.msg || "未知错误");
      departmentOptions.value = [];
    }
  } catch (error) {
    console.error("获取部门选项异常:", error);
    departmentOptions.value = [];
  } finally {
  }
};

// 获取部门列表（用于下拉选择）
const getDepartmentOptions = async (companyId) => {
  if (!companyId) {
    // 如果没有指定公司ID，则加载所有部门
    await getAllDepartmentOptions();
    return;
  }

  try {
    const params = {
      companyId: companyId,
      pageNum: 1,
      pageSize: 100,
    };

    const res = await departmentList(params);

    if (res && res.code === 200) {
      departmentOptions.value = res.rows || [];
      console.log("获取部门选项成功:", departmentOptions.value);
    } else {
      console.error("获取部门选项失败:", res.msg || "未知错误");
      departmentOptions.value = [];
    }
  } catch (error) {
    console.error("获取部门选项异常:", error);
    departmentOptions.value = [];
  } finally {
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

// 获取岗位列表数据
const getPostList = async (isLoadMore = false) => {
  // 如果正在加载或已经没有更多数据，则不重复加载
  if (isLoading.value || (isLoadMore && !hasMoreData.value)) return;

  try {
    isLoading.value = true;
    progressBar.value?.start();

    // 如果是加载更多，则递增页码
    if (isLoadMore) {
      queryParams.value.pageNum++;
    }

    // 确保使用我们自己维护的搜索文本而不是queryParams中可能过时的值
    const params = {
      ...queryParams.value,
      postName: currentSearchText.value,
    };

    console.log("查询参数:", params);

    // 使用岗位列表接口
    const res = await postManagelist(params);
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
          postId: row.postId, // 确保postId字段存在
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
        if (selectedRow && selectedRow.postId) {
          currentPostId.value = selectedRow.postId;
          console.log("恢复选中行ID:", currentPostId.value);
        }
      }
    } else {
      console.error("获取岗位列表失败:", res.msg || "未知错误");
      if (!isLoadMore) {
        originalTableData.value = [];
        tableData.value = [];
      }
      hasMoreData.value = false;
    }
  } catch (error) {
    console.error("获取岗位列表异常:", error);
    if (!isLoadMore) {
      originalTableData.value = [];
      tableData.value = [];
    }
    hasMoreData.value = false;
  } finally {
    isLoading.value = false;
    progressBar.value?.complete();
  }
};

// 从行数据填充表单
const fillFormFromRow = (row) => {
  if (!row) {
    console.error("fillFormFromRow: 行数据为空");
    return false;
  }

  // 标记详情加载中
  postDetailLoading.value = true;

  try {
    // 设置详情数据，触发表单显示
    postDetail.value = { ...row };
    if (row.companyId) {
      handleCompanyChange(row.companyId);
    }
    // 填充编辑表单
    editForm.value = {
      postName: row.postName || "",
      postCode: row.postCode || "",
      companyId: row.companyId || null,
      deptId: row.deptId || null,
      remark: row.remark || "",
      postId: row.postId,
      companyName: row.companyName || "",
      deptName: row.deptName || "",
    };

    // 移除对部门选项API的调用，完全依赖表格数据

    return true;
  } catch (error) {
    console.error("填充表单数据异常:", error);
    postDetail.value = null;
    return false;
  } finally {
    postDetailLoading.value = false;
  }
};

// 获取岗位详情 (保留此函数，但仅在特殊情况使用)
const getPostDetail = async (postId) => {
  if (!postId) {
    console.error("getPostDetail: 缺少postId参数");
    postDetail.value = null;
    return;
  }

  console.log("正在请求岗位详情, ID:", postId);

  try {
    postDetailLoading.value = true;
    progressBar.value?.start();

    // 调用岗位详情API
    const res = await postManageDetail(postId);

    if (res && res.code === 200) {
      console.log("获取到岗位详情:", res.data);
      postDetail.value = res.data;

      // 填充编辑表单
      editForm.value = {
        postName: res.data.postName || "",
        postCode: res.data.postCode || "",
        companyId: res.data.companyId || null,
        deptId: res.data.deptId || null,
        remark: res.data.remark || "",
        postId: res.data.postId,
        companyName: res.data.companyName || "",
        deptName: res.data.deptName || "",
      };

      // 如果有所属公司ID，加载部门选项
      if (res.data.companyId) {
        getDepartmentOptions(res.data.companyId);
      }
    } else {
      console.error("获取岗位详情失败:", res?.msg || "未知错误");
      postDetail.value = null;
      ElMessage.error("获取岗位详情失败");
    }
  } catch (error) {
    console.error("获取岗位详情异常:", error);
    postDetail.value = null;
    ElMessage.error("获取岗位详情失败，请重试");
  } finally {
    postDetailLoading.value = false;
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

  // 识别岗位ID
  if (!row) {
    console.error("行数据为空");
    return;
  }

  // 直接获取标准化的postId字段
  const id = row.postId;

  if (!id) {
    console.error("无法获取岗位ID，行数据:", row);
    return;
  }

  // 设置当前岗位ID
  currentPostId.value = id;
  console.log("已设置currentPostId:", currentPostId.value);

  // 直接从行数据填充表单，不再调用API
  fillFormFromRow(row);

  // 同时，如果右侧面板未显示，则显示它
  if (!showRightPanel.value) {
    showRightPanel.value = true;
    // 更新栅栏控制图标位置
    updateGridControlPosition();
  }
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
  getPostList();
};

// 处理清空
const handleClear = () => {
  // 清空我们自己维护的搜索文本状态
  currentSearchText.value = "";
  queryParams.value.pageNum = 1;
  // 重置懒加载状态
  hasMoreData.value = true;
  progressBar.value?.start();
  getPostList();
};

// 处理图标点击
const handleIconClick = (icon) => {
  console.log("点击图标:", icon);

  if (icon === "add") {
    // 进入新增模式
    isAddMode.value = true;

    // 打开右侧面板
    showRightPanel.value = true;

    // 更新栅栏控制图标位置
    updateGridControlPosition();

    // 重置表单数据
    editForm.value = {
      postName: "",
      postCode: "",
      companyId: null,
      deptId: null,
      remark: "",
      postId: null,
      companyName: "",
      deptName: "",
    };

    // 设置一个非null值给postDetail，以显示表单
    postDetail.value = {};

    // 清除当前选中行状态
    currentRowIndex.value = -1;
    currentPostId.value = null;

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
    ElMessage.warning("请先勾选要删除的岗位");
    return;
  }

  // 检查是否选中了多行
  if (selectedRows.value.length > 1) {
    ElMessage.warning("当前只支持单个删除岗位");
    return;
  }

  // 获取选中行的postId
  const postId = selectedRows.value[0].postId;

  try {
    progressBar.value?.start();

    // 调用岗位删除接口
    const data = {
      postIds: [postId],
    };
    const res = await delPostmanage(data);

    if (res && res.code === 200) {
      ElMessage.success("删除成功");

      // 重置选中状态
      selectedRows.value = [];
      currentRowIndex.value = -1;
      currentPostId.value = null;
      postDetail.value = null;

      // 重置表格组件的选中状态
      if (customTableRef.value) {
        customTableRef.value.clearSelection();
      }

      // 关闭右侧面板
      // showRightPanel.value = false
      // 刷新列表
      handleRefresh();
      console.log(showRightPanel.value, "showRightPanel.value");
    } else {
      ElMessage.error(res?.msg || "删除失败");
    }
  } catch (error) {
    console.error("删除异常:", error);
    ElMessage.error("删除失败，请重试");
  } finally {
    progressBar.value?.complete();
  }
};

// 处理刷新
const handleRefresh = () => {
  console.log("正在刷新...");
  clearSearchInput(); // 使用DOM操作清空搜索框
  // 清空我们自己维护的搜索文本状态
  currentSearchText.value = "";

  // 重置查询参数
  queryParams.value = {
    postName: "",
    pageNum: 1,
    pageSize: 20,
  };

  // 重置相关状态
  hasMoreData.value = true;

  // 重置选中状态
  currentRowIndex.value = -1;
  currentPostId.value = null;
  postDetail.value = null;

  // 重置表格组件的选中状态
  if (customTableRef.value) {
    customTableRef.value.clearSelection();
  }

  // 关闭右侧面板
  // showRightPanel.value = false

  // 重置新增模式
  isAddMode.value = false;

  // 重新加载数据
  getPostList().then(() => {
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
  getPostList();
};

const handleCurrentChange = (page) => {
  progressBar.value?.start();
  queryParams.value.pageNum = page;
  getPostList();
};

// 切换右侧面板显示/隐藏
const toggleRightPanel = () => {
  showRightPanel.value = !showRightPanel.value;
  console.log("切换面板，当前岗位ID:", currentPostId.value);

  // 更新栅栏控制图标位置
  updateGridControlPosition();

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

    // 强制重新计算布局
    window.dispatchEvent(new Event("resize"));
  }, 0);

  // 如果打开右侧面板且已有选中行，加载当前选中行的详情
  if (showRightPanel.value && !isAddMode.value) {
    if (currentPostId.value) {
      // 如果已经有选中的岗位ID，从表格数据中查找并填充
      const selectedRow = tableData.value.find(
        (item) => item.postId === currentPostId.value
      );
      if (selectedRow) {
        fillFormFromRow(selectedRow);
      }
    } else if (tableData.value.length > 0) {
      // 如果没有选中行但有数据，默认选中当前显示的第一行
      const firstRow = tableData.value[0];
      if (firstRow && firstRow.postId) {
        currentRowIndex.value = 0;
        currentPostId.value = firstRow.postId;
        console.log("默认选中第一行，ID:", currentPostId.value);
        fillFormFromRow(firstRow);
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

      // 查找并设置分公司名称和部门名称
      if (editForm.value.companyId) {
        const selectedCompany = companyOptions.value.find(
          (item) => item.companyId === editForm.value.companyId
        );
        if (selectedCompany) {
          editForm.value.companyName = selectedCompany.companyName;
        }
      }

      if (editForm.value.deptId) {
        const selectedDept = departmentOptions.value.find(
          (item) => item.deptId === editForm.value.deptId
        );
        if (selectedDept) {
          editForm.value.deptName = selectedDept.deptName;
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
        res = await addPostmanage(postData);
      } else {
        // 编辑模式 - 使用编辑API
        res = await updatePostmanage(postData);
      }

      if (res && res.code === 200) {
        ElMessage.success(isAddMode.value ? "新增成功" : "保存成功");
        updateGridControlPosition();
        // 刷新列表
        getPostList();

        // 关闭右侧面板
        // showRightPanel.value = false

        // 重置新增模式
        isAddMode.value = false;

        // 重置选中状态
        currentRowIndex.value = -1;
        currentPostId.value = null;
        postDetail.value = null;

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
        isAddMode.value ? "新增岗位异常:" : "保存岗位信息异常:",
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
  if (prop === "postName" || prop === "remark" || prop === "postCode") {
    try {
      progressBar.value?.start();

      // 创建数据对象
      const postData = {
        postId: row.postId,
        postName: row.postName,
        postCode: row.postCode,
        companyId: row.companyId,
        deptId: row.deptId,
        remark: row.remark || "",
      };

      // 调用编辑接口
      const res = await updatePostmanage(postData);

      if (res && res.code === 200) {
        ElMessage.success("保存成功");

        // 刷新详情 - 直接从行数据更新
        if (currentPostId.value === row.postId) {
          fillFormFromRow(row);
        }

        // 刷新列表
        getPostList();
      } else {
        ElMessage.error(res?.msg || "保存失败");
      }
    } catch (error) {
      console.error("保存岗位信息异常:", error);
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
      getPostList(true);
    }
  }
};
// 根据分公司过滤部门
function filterDeptByCompany(deptList, companyId) {
  if (!companyId) {
    return [];
  }

  console.log(`正在根据分公司ID(${companyId})过滤部门`);

  // 创建一个函数来递归查找分公司下的部门
  function findCompanyDepartments(nodes) {
    let result = [];

    // 遍历每个节点
    for (const node of nodes) {
      // 找到目标分公司节点
      if (node.id === companyId) {
        console.log(`找到分公司节点: ${node.label}, 获取其子部门`);

        // 如果分公司节点有子节点，这些子节点就是我们要的部门
        if (node.children && node.children.length > 0) {
          // 返回子节点的副本，避免修改原数据
          return node.children.map((child) => ({ ...child }));
        } else {
          console.log(`分公司节点没有子部门`);
          return [];
        }
      }

      // 如果当前节点有子节点，递归查找
      if (node.children && node.children.length > 0) {
        const childResults = findCompanyDepartments(node.children);
        if (childResults.length > 0) {
          // 如果在子节点中找到了分公司的部门，加入结果
          result = [...result, ...childResults];
        }
      }
    }

    return result;
  }

  // 查找分公司下的部门
  const departments = findCompanyDepartments(deptList);
  console.log(`找到分公司下的部门数量: ${departments.length}`);

  // 如果找不到任何部门，可能需要使用其他策略
  if (departments.length === 0) {
    console.log(`使用备选策略：查找parentId等于分公司ID的部门`);

    // 备选方案：找出所有parentId等于分公司ID的节点
    const findByParentId = (nodes) => {
      let result = [];

      // 直接查找parentId匹配的节点
      for (const node of nodes) {
        if (node.parentId === companyId && node.id !== companyId) {
          console.log(`找到部门: ${node.label}，其parentId等于分公司ID`);
          result.push({ ...node });
        }

        // 递归检查子节点
        if (node.children && node.children.length > 0) {
          result = [...result, ...findByParentId(node.children)];
        }
      }

      return result;
    };

    const departmentsByParentId = findByParentId(deptList);
    console.log(`通过parentId找到的部门数量: ${departmentsByParentId.length}`);

    return departmentsByParentId;
  }

  return departments;
}

// 简化的部门过滤函数，直接根据companyId字段过滤
function simpleFilterDeptByCompany(departments, companyId) {
  if (!companyId || !departments || !Array.isArray(departments)) {
    return [];
  }

  console.log(`使用简化方法根据分公司ID(${companyId})过滤部门`);

  // 直接根据companyId过滤部门数据
  const filteredDepts = departments.filter((dept) => {
    // 检查部门是否属于选定的公司
    return dept.companyId === companyId;
  });

  console.log(`过滤后的部门数量: ${filteredDepts.length}`);
  return filteredDepts;
}

// 处理公司变化
const handleCompanyChange = async (companyId) => {
  if (!companyId) {
    // 清空已选部门和岗位
    editForm.value.deptId = null;
    editForm.value.deptName = "";
    filteredDeptOptions.value = [];
    return;
  }

  console.log("手动触发分公司变更:", companyId);
  deptLoading.value = true;

  // 清空已选部门和岗位
  editForm.value.deptId = null;
  editForm.value.deptName = "";

  try {
    // 直接使用已加载的部门数据，不再调用API
    if (departmentOptions.value && departmentOptions.value.length > 0) {
      console.log(
        `使用缓存的部门数据进行筛选，总数量: ${departmentOptions.value.length}`
      );

      // 使用简化的过滤函数筛选部门数据
      filteredDeptOptions.value = simpleFilterDeptByCompany(
        departmentOptions.value,
        companyId
      );

      // 如果简化过滤无结果，尝试使用旧的复杂过滤方法作为备选
      if (
        !filteredDeptOptions.value ||
        filteredDeptOptions.value.length === 0
      ) {
        console.log("简单过滤无结果，尝试使用备选过滤方法");

        // 克隆数据以避免修改原始数据
        const deptData = JSON.parse(JSON.stringify(departmentOptions.value));

        // 使用原有的复杂过滤逻辑作为备选
        filteredDeptOptions.value = filterDeptByCompany(deptData, companyId);
      }

      console.log("最终过滤后部门数量:", filteredDeptOptions.value.length);
    } else {
      console.warn("部门数据未加载，无法进行筛选");
      filteredDeptOptions.value = [];
    }
  } catch (error) {
    console.error("处理分公司变更异常:", error);
    filteredDeptOptions.value = [];
  } finally {
    deptLoading.value = false;
  }
};

// 处理控制器点击
const handleControlClick = (event) => {
  // 如果是长按拖拽，则不触发点击切换面板
  if (isLongPress.value) {
    return;
  }
  toggleRightPanel();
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
  const container = document.querySelector(".department-container");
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
    const gridIcon = document.querySelector(".grid-control-icon");
    if (gridIcon) {
      if (showRightPanel.value) {
        // 右侧面板显示时，图标位于右侧面板左侧边缘
        gridIcon.style.right = `${rightPanelWidth.value}%`;
      } else {
        // 右侧面板隐藏时，图标位于页面最右侧
        gridIcon.style.right = "0px";
      }
    }
  });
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

  /* 栅栏控制图标 - 独立定位 */
  .grid-control-icon {
    position: absolute;
    right: 33.5%; /* 初始位置，将在JavaScript中动态调整 */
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
    right: 0px; /* 靠近右边缘 */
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
        height: calc(
          100% - 35px - 10px
        ); /* 总高度减去panel-title高度和margin */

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
          height: 100%; /* 确保占满容器高度 */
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
            height: 100%; /* 确保占满容器高度 */
            scrollbar-width: none; /* Firefox */
            -ms-overflow-style: none; /* IE/Edge */

            &::-webkit-scrollbar {
              display: none; /* Chrome/Safari/Opera */
            }

            .edit-form {
              width: 100%;
              height: 100%; /* 确保表单占满容器高度 */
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

.detail-content {
  padding: 10px;
  overflow-y: auto; /* 添加垂直滚动 */
  height: 100%; /* 确保占满容器高度 */
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE/Edge */

  &::-webkit-scrollbar {
    display: none; /* Chrome/Safari/Opera */
  }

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
      padding: 8px 10px;
      min-height: 36px;
      word-break: break-all;

      /* 添加新的输入包装样式 */
      .input-wrapper {
        display: flex;
        padding: 4px !important;
        flex-direction: column;
        justify-content: center;
        align-items: stretch; /* 修改为stretch以确保子元素填充宽度 */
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
    height: 100%; /* 确保表单占满容器高度 */
  }
}
/* 级联选择器相关样式 */
.loading-text,
.warning-text {
  font-size: 12px;
  margin-top: 5px;
  padding: 3px 8px;
  border-radius: 4px;
}

.loading-text {
  color: #909399;
  background: rgba(144, 147, 153, 0.1);
}

.warning-text {
  color: #e6a23c;
  background: rgba(230, 162, 60, 0.1);
}
</style>
