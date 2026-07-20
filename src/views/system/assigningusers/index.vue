<template>
  <div class="assigning-users-container">
    <!-- 栅栏布局容器 -->
    <div class="grid-layout" :class="{ 'hide-right': !showRightPanel }">
      <!-- 左侧面板 -->
      <div class="left-panel">
        <!-- 页面头部 -->
        <div class="header-container">
          <PageHeader
            ref="pageHeaderRef"
            :searchPlaceholder="$t('user.enterUserName')"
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
            :showTotalCount="true"
            :height="'calc(100vh - 200px)'"
            :showSelection="true"
            @selection-change="handleSelectionChange"
            @row-click="handleRowClick"
          />
        </div>
      </div>

      <!-- 右侧面板 -->
      <div class="right-panel">
        <!-- 标题区域 -->
        <h3 class="panel-title">{{ $t('user.selectUser') }}</h3>
        <div class="header-container">
          <PageHeader
            ref="rightPanelHeaderRef"
            :searchPlaceholder="$t('user.enterUserName')"
            :showSearchBox="true"
            :showAddIcon="false"
            :showDeleteIcon="false"
            :showFileIcon="false"
            :showSearchIcon="false"
            :showRefreshIcon="false"
            :showImport="false"
            :showExport="false"
            :showPrint="false"
            @search="handleUnallocatedUserSearch"
            @clear="handleUnallocatedUserClear"
            class="custom-header"
          />
        </div>

        <!-- 自定义表格 -->
        <div class="table-container">
          <CustomTable
            ref="unallocatedTableRef"
            :data="unallocatedUsers"
            :columns="unallocatedTableColumns"
            :loading="unallocatedLoading"
            :showTotalCount="true"
            :height="'calc(100vh - 250px)'"
            :showSelection="true"
            @selection-change="handleUnallocatedSelectionChange"
          />
        </div>
      </div>
    </div>

    <!-- 栅栏控制图标 - 独立定位 -->
    <div
      v-if="showGridIcon"
      class="grid-control-icon"
      @click="toggleRightPanel"
    >
      <img src="@/assets/images/rightpanel.png" :alt="$t('menu.gridLayout')" />
    </div>

    <!-- 进度条 -->
    <ProgressBar ref="progressBar" />
  </div>
</template>

<script setup>
import { ref, onMounted, getCurrentInstance, nextTick, h } from "vue";
import { useRoute } from "vue-router";
import PageHeader from "@/components/PageHeader/index.vue";
import CustomTable from "@/components/CustomTable/index.vue";
import ProgressBar from "@/components/ProgressBar/index.vue";
import Pagination from "@/components/Pagination/index.vue";
import DictTag from "@/components/DictTag/index.vue";
import {
  allocatedUserList,
  authUserCancelAll,
  authUserSelectAll,
} from "@/api/system/role";
// 单独导入并重命名API函数
import { unallocatedUserList as apiUnallocatedUserList } from "@/api/system/role";
import { ElMessage, ElMessageBox } from "element-plus";
import { parseTime } from "@/utils/ruoyi";
import { useI18n } from "vue-i18n";
const { t } = useI18n();

// 引用组件
const pageHeaderRef = ref(null);
const rightPanelHeaderRef = ref(null);
const progressBar = ref(null);
const customTableRef = ref(null);
const unallocatedTableRef = ref(null);
const queryRef = ref(null);

// 获取路由参数和组件实例
const route = useRoute();
const { proxy } = getCurrentInstance();
const { sys_normal_disable } = proxy.useDict("sys_normal_disable");

// 栅栏控制状态 - 默认为隐藏右侧面板
const showRightPanel = ref(false);

// 是否显示栅栏图标
const showGridIcon = ref(true);

// 表格数据
const tableData = ref([]);
// 选中行数据保存
const selectedRows = ref([]);
// 当前选中行索引
const currentRowIndex = ref(-1);
// 用户详情数据
const currentUserId = ref(null);
// 加载状态
const loading = ref(false);

// 表格列配置
const tableColumns = ref([
  { prop: "userId", label: t('user.ID'), width: 80, visible: false }, // 隐藏ID列
  { prop: "userName", label: t('user.userName'), minWidth: 100 },
  { prop: "nickName", label: t('user.nickName'), minWidth: 100 },
  {
    prop: "createTime",
    label: t('common.createTime'),
    minWidth: 180,
    formatter: (row) => {
      return parseTime(row.createTime);
    },
  },
]);

// 查询参数 - 已分配用户
const queryParams = ref({
  pageNum: 1,
  pageSize: 1000,
  roleId: route.params.roleId || route.query.roleId,
  userName: undefined,
  phonenumber: undefined,
});

// 分页总数
const total = ref(0);
// 多选标识
const multiple = ref(true);
// 用户ID集合
const userIds = ref([]);

// 右侧面板 - 未分配用户列表数据
const unallocatedUsers = ref([]);
const unallocatedLoading = ref(false);
const unallocatedTotal = ref(0);
const unallocatedSelectedUserIds = ref([]);

// 查询参数 - 未分配用户
const selectUserParams = ref({
  pageNum: 1,
  pageSize: 10,
  roleId: route.params.roleId || route.query.roleId,
  userName: undefined,
  phonenumber: undefined,
});

// 表格列配置 - 未分配用户表格
const unallocatedTableColumns = ref([
 { prop: "userId", label: t('user.ID'), width: 80, visible: false }, // 隐藏ID列
  { prop: "userName", label: t('user.userName'), minWidth: 100 },
  { prop: "nickName", label: t('user.nickName'), minWidth: 100 },
  { prop: "email", label: t('user.email'), minWidth: 150 },
  { prop: "phonenumber", label: t('user.phone'), minWidth: 100 },
  {
    prop: "createTime",
    label: t('common.createTime'),
    minWidth: 180,
    formatter: (row) => {
      return parseTime(row.createTime);
    },
  },
]);

// 切换右侧面板显示/隐藏
const toggleRightPanel = () => {
  showRightPanel.value = !showRightPanel.value;

  // 如果关闭右侧面板，重置状态
  if (!showRightPanel.value) {
    currentRowIndex.value = -1;
    currentUserId.value = null;

    // 清空未分配用户的选中状态
    unallocatedSelectedUserIds.value = [];

    // 重置未分配用户表格的选中状态
    if (unallocatedTableRef.value) {
      unallocatedTableRef.value.clearSelection();
    }
  } else {
    // 如果打开右侧面板，加载未分配用户数据
    loadUnallocatedUsers();
  }
};

// 获取授权用户列表
const getList = async () => {
  try {
    loading.value = true;
    progressBar.value?.start();

    const res = await allocatedUserList(queryParams.value);

    if (res && res.rows) {
      tableData.value = res.rows;
      total.value = res.total;
    } else {
      tableData.value = [];
      total.value = 0;
    }
  } catch (error) {
    console.error("获取授权用户列表异常:", error);
    tableData.value = [];
    total.value = 0;
  } finally {
    loading.value = false;
    progressBar.value?.complete();
  }
};

// 获取未分配用户列表
const loadUnallocatedUsers = async () => {
  try {
    unallocatedLoading.value = true;
    progressBar.value?.start();

    const res = await apiUnallocatedUserList(selectUserParams.value);

    if (res && res.rows) {
      unallocatedUsers.value = res.rows;
      unallocatedTotal.value = res.total;
    } else {
      unallocatedUsers.value = [];
      unallocatedTotal.value = 0;
    }
  } catch (error) {
    console.error("获取未分配用户列表异常:", error);
    unallocatedUsers.value = [];
    unallocatedTotal.value = 0;
  } finally {
    unallocatedLoading.value = false;
    progressBar.value?.complete();
  }
};

// 处理搜索
const handleSearch = (value) => {
  queryParams.value.userName = value || "";
  queryParams.value.pageNum = 1;
  progressBar.value?.start();
  getList();
};

// 处理清空
const handleClear = () => {
  queryParams.value.userName = "";
  queryParams.value.phonenumber = "";
  queryParams.value.pageNum = 1;
  progressBar.value?.start();
  getList();
};

// 重置查询条件
const resetQuery = () => {
  if (queryRef.value) {
    queryRef.value.resetFields();
  }
  handleQuery();
};

// 搜索按钮操作
const handleQuery = () => {
  queryParams.value.pageNum = 1;
  getList();
};

// 重置未分配用户查询条件
const resetSelectQuery = () => {
  // 通过清空搜索栏重置查询
  if (rightPanelHeaderRef.value) {
    rightPanelHeaderRef.value.clearSearch();
  }
  loadUnallocatedUsers();
};

// 处理图标点击
const handleIconClick = (icon) => {
  if (icon === "add") {
    // 显示添加用户面板
    showRightPanel.value = true;
    // 加载未分配用户数据
    loadUnallocatedUsers();
  } else if (icon === "delete") {
    // 处理批量取消授权
    cancelAuthUserAll();
  } else if (icon === "refresh") {
    // 处理刷新操作
    handleRefresh();
  } else if (icon === "file") {
    // 处理保存操作（添加用户授权）
    handleAddUserAuth();
  }
};

// 处理添加用户授权
const handleAddUserAuth = async () => {
  if (unallocatedSelectedUserIds.value.length === 0) {
    ElMessage.warning(t('user.pleaseSelectUserToAuth'));
    return;
  }

  try {
    progressBar.value?.start();

    // 调用批量添加授权API
    const res = await authUserSelectAll({
      roleId: queryParams.value.roleId,
      userIds: unallocatedSelectedUserIds.value.join(","),
    });

    if (res && res.code === 200) {
      ElMessage.success(t('user.authSuccess'));
      // 刷新已分配用户列表
      getList();
      // 关闭右侧面板
      // showRightPanel.value = false

      // 清空未分配用户的选中状态
      unallocatedSelectedUserIds.value = [];

      // 重置未分配用户表格的选中状态
      if (unallocatedTableRef.value) {
        unallocatedTableRef.value.clearSelection();
      }
    } else {
      ElMessage.error(res?.msg || t('user.authFailed'));
    }
  } catch (error) {
    console.error("添加用户授权异常:", error);
    ElMessage.error(t('user.authFailedRetry'));
  } finally {
    progressBar.value?.complete();
  }
};

// 处理刷新
const handleRefresh = () => {
  // 重置查询参数
  queryParams.value.userName = "";
  queryParams.value.phonenumber = "";
  queryParams.value.pageNum = 1;

  // 重置选中状态
  currentRowIndex.value = -1;
  currentUserId.value = null;

  // 重置表格组件的选中状态
  if (customTableRef.value) {
    customTableRef.value.clearSelection();
  }

  // 清空未分配用户的选中状态
  unallocatedSelectedUserIds.value = [];

  // 重置未分配用户表格的选中状态
  if (unallocatedTableRef.value) {
    unallocatedTableRef.value.clearSelection();
  }

  // 关闭右侧面板
  // showRightPanel.value = false

  // 重新加载数据
  getList();
};

// 批量取消授权按钮操作
const cancelAuthUserAll = () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning(t('user.pleaseSelectUserToCancelAuth'));
    return;
  }

  // 提取用户ID集合
  const uIds = selectedRows.value.map((row) => row.userId).join(",");

  ElMessageBox.confirm(t('user.confirmCancelAuth'), t('user.prompt'), {
    confirmButtonText: t('common.confirm'),
    cancelButtonText: t('common.cancel'),
    type: "warning",
  })
    .then(async () => {
      try {
        progressBar.value?.start();

        const res = await authUserCancelAll({
          roleId: queryParams.value.roleId,
          userIds: uIds,
        });

        if (res && res.code === 200) {
          ElMessage.success(t('user.cancelAuthSuccess'));
          // 刷新列表
          getList();
          // 重置选中状态
          selectedRows.value = [];
          // 重置表格组件的选中状态
          if (customTableRef.value) {
            customTableRef.value.clearSelection();
          }
        } else {
          ElMessage.error(res?.msg || t('user.cancelAuthFailed'));
        }
      } catch (error) {
        console.error("批量取消授权异常:", error);
        ElMessage.error(t('user.cancelAuthFailedRetry'));
      } finally {
        progressBar.value?.complete();
      }
    })
    .catch(() => {});
};

// 处理行点击
const handleRowClick = (row, rowIndex) => {
  // 只保存当前选中行的索引和ID，不显示用户详情
  currentRowIndex.value = rowIndex;
  currentUserId.value = row.userId;

  // 不再需要设置用户详情
  // userDetail.value = row

  // 不再打开右侧面板
  // if (!showRightPanel.value) {
  //   showRightPanel.value = true
  // }
};

// 处理表格选择变化
const handleSelectionChange = (selection) => {
  selectedRows.value = selection;
  multiple.value = !selection.length;
};

// 处理未分配用户表格选择变化
const handleUnallocatedSelectionChange = (selection) => {
  unallocatedSelectedUserIds.value = selection.map((item) => item.userId);
};

// 处理未分配用户搜索
const handleUnallocatedUserSearch = (value) => {
  selectUserParams.value.userName = value || "";
  selectUserParams.value.pageNum = 1;

  // 清空选中状态，确保搜索后不会保留之前的选择
  unallocatedSelectedUserIds.value = [];

  // 重置未分配用户表格的选中状态
  if (unallocatedTableRef.value) {
    unallocatedTableRef.value.clearSelection();
  }

  progressBar.value?.start();
  loadUnallocatedUsers();
};

// 处理未分配用户搜索清空
const handleUnallocatedUserClear = () => {
  selectUserParams.value.userName = "";
  selectUserParams.value.phonenumber = "";
  selectUserParams.value.pageNum = 1;

  // 清空选中状态，确保清空搜索后不会保留之前的选择
  unallocatedSelectedUserIds.value = [];

  // 重置未分配用户表格的选中状态
  if (unallocatedTableRef.value) {
    unallocatedTableRef.value.clearSelection();
  }

  progressBar.value?.start();
  loadUnallocatedUsers();
};

// 组件挂载时获取数据
onMounted(() => {
  console.log("组件已挂载，roleId:", route.params.roleId || route.query.roleId);

  // 如果没有获取到roleId，给一个默认的警告
  if (!queryParams.value.roleId) {
    console.warn("缺少roleId参数，请确保正确传入");
  }

  // 初始化加载数据
  getList();

  // 如果右侧面板已显示，预加载未分配用户数据
  if (showRightPanel.value) {
    loadUnallocatedUsers();
  }
});
</script>

<style lang="scss" scoped>
.assigning-users-container {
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
    right: 50%; /* 放在中间位置，恰好在两个面板之间 */
    top: 50%;
    transform: translateY(-50%);
    width: 36px;
    height: 120px;
    cursor: pointer;
    z-index: 100; /* 确保在顶层 */
    transition: all 0.3s ease;

    img {
      width: 100%;
      height: 100%;
    }
  }

  /* 右侧面板隐藏时的图标样式 */
  .grid-layout.hide-right + .grid-control-icon {
    right: 10px; /* 靠近右边缘 */
  }

  /* 栅栏布局 */
  .grid-layout {
    display: flex;
    flex: 1;
    min-height: 0; /* 确保flex子项可以缩小 */
    gap: 10px;
    position: relative;
    transition: all 0.3s ease;
    overflow: hidden;

    /* 隐藏右侧面板时的样式 */
    &.hide-right {
      .right-panel {
        max-width: 0;
        flex: 0;
        padding: 0;
        margin: 0;
        opacity: 0;
        overflow: hidden;
        pointer-events: none; /* 禁用鼠标事件 */
      }

      .left-panel {
        flex: 1;
        width: 100%;
      }
    }

    /* 左侧面板 */
    .left-panel,
    .right-panel {
      flex: 1; /* 当右侧隐藏时占据所有空间，否则占50% */
      display: flex;
      flex-direction: column;
      overflow: hidden;
      transition: all 0.3s ease;
      min-height: 0; /* 确保flex子项可以缩小 */

      /* 页眉容器，用于放置PageHeader */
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
        overflow: hidden;
        position: relative;
        min-height: 0; /* 确保flex子项可以缩小 */
        margin: 0;
        padding: 0;
      }
    }

    /* 右侧面板 */
    .right-panel {
      flex: 1; /* 修改为1，使其与左侧面板等宽 */
      max-width: 50%; /* 修改为50%，确保不会超过一半宽度 */
      background: #272f38;
      border-radius: 8px;
      box-shadow: -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
        2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
        -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
      padding: 10px;
      margin: 0;

      .panel-title {
        display: flex;
        width: 150px;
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
        line-height: 35px;
      }
    }
  }
}

/* 自定义样式覆盖，隐藏PageHeader右侧图标 */
.custom-header {
  flex: 1;
  :deep(.right-icons) {
    display: none !important;
  }
  :deep(.more-dropdown) {
    display: none !important;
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

:deep(.el-table) {
  background-color: #272f38 !important;

  &::before {
    height: 0 !important;
  }

  .el-table__header,
  .el-table__body {
    margin: 0 !important;
  }

  thead th {
    background-color: #3f444d !important;
    color: rgba(255, 255, 255, 0.8) !important;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
    font-weight: 500 !important;
  }

  .el-table__row {
    background-color: #272f38 !important;
    color: #f4f4f4 !important;

    td {
      border-bottom: 1px solid rgba(255, 255, 255, 0.05) !important;
    }

    &:hover > td {
      background-color: rgba(254, 191, 59, 0.1) !important;
    }

    &.current-row > td {
      background-color: rgba(254, 191, 59, 0.2) !important;
    }
  }

  .el-table__empty-block {
    background-color: #272f38 !important;

    .el-table__empty-text {
      color: rgba(255, 255, 255, 0.5) !important;
    }
  }
}

/* 分页组件样式 */
:deep(.el-pagination) {
  margin-top: 15px;
  justify-content: flex-end;
  padding: 0;

  .el-pagination__total,
  .el-pagination__sizes,
  .el-pagination__jump {
    color: rgba(255, 255, 255, 0.7) !important;
  }

  .el-select .el-input {
    width: 120px !important;
  }

  .el-pagination__jump .el-input__inner {
    height: 28px !important;
  }

  button {
    background-color: transparent !important;
    color: rgba(255, 255, 255, 0.7) !important;

    &:disabled {
      color: rgba(255, 255, 255, 0.3) !important;
    }

    &:hover:not(:disabled) {
      color: #febf3b !important;
    }
  }

  .el-pager li {
    background-color: #3f444d !important;
    color: rgba(255, 255, 255, 0.7) !important;

    &.active {
      background-color: #febf3b !important;
      color: #333333 !important;
    }

    &:hover:not(.active) {
      color: #febf3b !important;
    }
  }
}
</style>
