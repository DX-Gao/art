<template>
  <div class="app-container">
    <PageHeader
      ref="pageHeaderRef"
      :search-input-value="currentSearchText"
      searchPlaceholder="请输入查询信息"
      :showSearchBox="true"
      :showAddIcon="true"
      :showDeleteIcon="true"
      :showFileIcon="true"
      :showSearchIcon="false"
      :showRefreshIcon="true"
      :showImport="false"
      :showExport="false"
      :showPrint="false"
      @search="handleSearch"
      @icon-click="handleIconClick"
      @clear="handleClear"
      class="custom-header"
    />

    <!-- 使用栅栏布局组件 -->
    <GridLayout
      ref="gridLayoutRef"
      v-model:showRightPanel="showRightPanel"
      :showGridIcon="showGridIcon"
      :defaultRightPanelWidth="33"
      storageKey="roleRightPanelWidth"
      @panel-toggle="handlePanelToggle"
    >
      <!-- 左侧面板内容 -->
      <template #left-panel>
        <!--tab切换-->
        <!-- <div style="display: flex; align-items: center; margin-bottom: 4px">
          <div
            v-for="item in tabList"
            :key="item.value"
            class="tab-item"
            :class="{ active: activeTab === item.value }"
            @click="changeActiveTab(item.value)"
          >
            {{ item.name }}
          </div>
        </div> -->
        <!-- 自定义表格 -->
        <div
          class="table-container"
          ref="tableContainerRef"
          @scroll="handleTableScroll"
        >
          <!--国标-->
          <CustomTable
            ref="customTableRef"
            :data="tableData"
            :columns="tableColumns"
            :loading="loading"
            table-key="welderInfomation"
            height="100%"
            :showSelection="false"
            :showSearchIcons="false"
            :showTotalCount="false"
            :showSelectionColumn="true"
            @selection-change="handleSelectionChange"
            @column-change="handleColumnChange"
            @row-click="handleRowClick"
            @cell-update="handleCellUpdate"
            @sort-change="handleSortChange"
          >
            <!-- 自定义操作列 -->
            <template #action="{ row }">
              <button
                v-if="row.roleId !== 1"
                class="action-button assign-button"
                @click.stop="handleAssignUser(row)"
              >
                {{ $t("role.assignUser") }}
              </button>
            </template>
          </CustomTable>
          <!-- 底部加载中状态 -->
          <div class="loading-more" v-show="isLoading">
            <span class="loading-icon"></span>
            <span>{{ $t("common.loading") }}</span>
          </div>
        </div>
      </template>

      <!-- 右侧面板内容 -->
      <template #right-panel>
        <h3 class="panel-title">新增</h3>
        <div class="right-content">
          <el-form
            ref="noticeRef"
            :model="form"
            :rules="rules"
            label-width="100px"
          >
            <el-row>
              <el-col :span="24">
                <el-form-item label="姓名" prop="noticeTitle">
                  <el-input v-model="form.xiudingNo" placeholder="" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="拼音" prop="noticeTitle">
                  <el-input v-model="form.pinyin" placeholder="" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="钢印号" prop="noticeTitle">
                  <el-input v-model="form.WPS" placeholder="" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="性别" prop="noticeTitle">
                  <el-input v-model="form.attachment" placeholder="" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="分类" prop="noticeTitle">
                  <el-input v-model="form.baseMaterial" placeholder="" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="身份证号码" prop="noticeTitle">
                  <el-input v-model="form.gongyiNo" placeholder="" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="所属厂区" prop="noticeTitle">
                  <el-input v-model="form.connection" placeholder="" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="状态" prop="noticeTitle">
                  <el-input v-model="form.status" placeholder="" />
                </el-form-item>
              </el-col>
              <!-- <el-col :span="24">
                <el-form-item prop="noticeType" label="公告类型">
                  <el-select
                    v-model="form.noticeType"
                    :placeholder="$t('role.selectCompany')"
                  >
                    <el-option
                      v-for="item in typeOptions"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="公告状态" prop="status">
                  <el-radio-group v-model="form.status">
                    <el-radio value="0">正常</el-radio>
                    <el-radio value="1">关闭</el-radio>
                  </el-radio-group>
                </el-form-item>
              </el-col> -->
              <!-- <el-col :span="24">
                <el-form-item label="内容" prop="noticeContent">
                  <el-input
                    v-model="form.noticeContent"
                    row="3"
                    type="textarea"
                    placeholder="请输入内容"
                  />
                </el-form-item>
              </el-col> -->
            </el-row>
          </el-form>
          <div style="margin-bottom: 10px; text-align: right">
            <div class="tab-item">添加</div>
          </div>
          <CustomTableE
            :showSelectionColumn="false"
            :data="dialogData"
            :columns="dialogColumns"
            height="240px"
          >
            <template #caozuo="{ row }">
              <el-icon><DeleteFilled /></el-icon>
            </template>
          </CustomTableE>
        </div>
      </template>
    </GridLayout>

    <!-- 进度条 -->
    <ProgressBar ref="progressBar" />
  </div>
</template>

<script setup name="Notice">
import {
  listNotice,
  getNotice,
  delNotice,
  addNotice,
  updateNotice,
} from "@/api/system/notice";
import PageHeader from "@/components/PageHeader";
// 引入进度条组件
import ProgressBar from "@/components/ProgressBar/index.vue";
// 引入自定义表格组件
// import CustomTable from "@/components/CustomTable/index.vue";
import CustomTable from "@/components/CustomTableE/index.vue";
import CustomTableE from "@/views/taskExecution/reportingWorkInspection/CustomTable.vue";
import GridLayout from "@/components/GridLayout/index.vue";
const { proxy } = getCurrentInstance();
const { sys_notice_status, sys_notice_type } = proxy.useDict(
  "sys_notice_status",
  "sys_notice_type"
);
// 当前搜索文本
const currentSearchText = ref("");
import { useI18n } from "vue-i18n";
const { t } = useI18n();

const noticeList = ref([]);
const open = ref(false);
const loading = ref(false);
const showSearch = ref(true);
const ids = ref([]);
const single = ref(true);
const multiple = ref(true);
const total = ref(0);
const title = ref("");

// 组件引用
const pageHeaderRef = ref(null);
const progressBar = ref(null);
const customTableRef = ref(null);
const editFormRef = ref(null);
const menuRef = ref(null);
const dataRef = ref(null);
const deptRef = ref(null);
const columnRef = ref(null);
const gridLayoutRef = ref(null);

const isAddMode = ref(false);
const showRightPanel = ref(false);
const showGridIcon = ref(true);
const roleDetail = ref(null);
const roleDetailLoading = ref(false);
const currentRoleId = ref(null);
const selectedRows = ref([]);
const currentRowIndex = ref(-1);
const isLoading = ref(false);
const hasMoreData = ref(true);
const menuExpand = ref(false); // 角色展开
const menuNodeAll = ref(false); // 角色全选
const dataExpand = ref(false); // 数据展开
const dataNodeAll = ref(false); // 数据全选
const columnExpand = ref(false); // 列展开
const columnNodeAll = ref(false); // 列全选
const deptExpand = ref(false);
const deptNodeAll = ref(false);
const openDataScope = ref(false);
const activeTab = ref("0");
const tabList = ref([
  {
    name: "国标",
    value: "0",
  },
  {
    name: "美标",
    value: "1",
  },
  {
    name: "欧标",
    value: "2",
  },
  {
    name: "船标",
    value: "3",
  },
]);

const changeActiveTab = (tab) => {
  activeTab.value = tab;
  queryParams.value.pageNum = 1;
  //   hasMoreData.value = true;
  // if (activeTab.value == 0) {
  //   checkRow.value = tableData.value[0];
  // }
  // getList();
};

// 表单数据
const editForm = ref({
  roleId: null,
  roleName: "",
  roleKey: "",
  roleNumber: "",
  roleSort: 0,
  status: "0",
  menuIds: [],
  columnMenuIds: [],
  deptIds: [],
  remark: "",
  companyId: "",
  menuCheckStrictly: true,
  deptCheckStrictly: true,
});

const data = reactive({
  form: {},
  queryParams: {
    pageNum: 1,
    pageSize: 500,
    searchValue: "",
  },
  rules: {
    noticeTitle: [{ required: true, message: "不能为空", trigger: "blur" }],
    noticeType: [{ required: true, message: "不能为空", trigger: "change" }],
  },
});

// 数据状态
const tableData = ref([
  {
    WPS: "TP304",
    xiudingNo: "韩飞",
    pinyin: "hanfei",
    status: "在职",
    attachment: "男",
    gongyiNo: "321112199008283487",
    baseMaterial: "I",
    connection: "容器实验部",
    welding: "2",
  },
  {
    WPS: "TP304",
    xiudingNo: "王实甫",
    pinyin: "wangshifu",
    status: "在职",
    attachment: "男",
    gongyiNo: "321112199008283487",
    baseMaterial: "I",
    connection: "容器实验部",
    welding: "2",
  },
  {
    WPS: "TP304",
    xiudingNo: "王玉",
    pinyin: "wangyu",
    status: "在职",
    attachment: "男",
    gongyiNo: "321112199008283487",
    baseMaterial: "I",
    connection: "容器实验部",
    welding: "3",
  },
  {
    WPS: "TP304",
    xiudingNo: "李明",
    pinyin: "liming",
    status: "在职",
    attachment: "男",
    gongyiNo: "321112199008283487",
    baseMaterial: "I",
    connection: "容器实验部",
    welding: "2",
  },
  {
    WPS: "TP304",
    xiudingNo: "张庆",
    pinyin: "zhangqing",
    status: "在职",
    attachment: "男",
    gongyiNo: "321112199008283487",
    baseMaterial: "I",
    connection: "容器实验部",
    welding: "5",
  },
]);

// 表格列配置
const tableColumns = ref([
  {
    billName: "",
    columnCode: "WPS",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "钢印号",
    columnNameEn: "WPS",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnWidth: 180,
    companyId: "000000004",
    fieldCode: "WPS",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "xiudingNo",
    columnDesc: "焊工姓名",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "焊工姓名",
    columnNameEn: "xiudingNo",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 180,
    companyId: "000000004",
    fieldCode: "xiudingNo",
    updateId: null,
  },

  {
    billName: "",
    columnCode: "attachment",
    columnDesc: "性别",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "性别",
    columnNameEn: "attachment",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 180,
    companyId: "000000004",
    fieldCode: "attachment",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "gongyiNo",
    columnDesc: "身份证号",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "身份证号",
    columnNameEn: "gongyiNo",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 240,
    companyId: "000000004",
    fieldCode: "gongyiNo",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "baseMaterial",
    columnDesc: "分类",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "分类",
    columnNameEn: "baseMaterial",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 180,
    companyId: "000000004",
    fieldCode: "baseMaterial",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "connection",
    columnDesc: "所属厂区",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "所属厂区",
    columnNameEn: "connection",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 320,
    companyId: "000000004",
    fieldCode: "connection",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "",
    columnCode: "status",
    columnDesc: "状态",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "状态",
    columnNameEn: "status",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 220,
    companyId: "000000004",
    fieldCode: "status",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "welding",
    columnDesc: "即将到期证书",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "即将到期证书",
    columnNameEn: "welding",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 180,
    companyId: "000000004",
    fieldCode: "welding",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
]);

const dialogColumns = ref([
  {
    label: "标准",
    prop: "orderNumber",
    width: 150,
  },
  {
    label: "证书项",
    prop: "billNumber",
    width: 250,
    readonly: true,
  },
  {
    label: "证书标号",
    prop: "componentName",
    width: 200,
    readonly: true,
  },
  {
    label: "附件",
    prop: "fujian",
    width: 150,
  },
  {
    label: "取证日期",
    prop: "quzheng",
    width: 150,
  },
  {
    label: "证书有效期",
    prop: "youxiao",
    width: 150,
  },
  {
    label: "操作",
    prop: "caozuo",
    slot: "caozuo",
    width: 120,
  },
]);

const dialogData = ref([
  {
    orderNumber: "国标",
    billNumber: "HDP GW VI c 120 PA",
    componentName: "HJSD002-18",
    fujian: "证书.docx",
    quzheng: "2025-08-23",
    youxiao: "2027-08-23",
  },
  {
    orderNumber: "ASME",
    billNumber: "HDP GW VI c 120 PA",
    componentName: "HJSD002-18",
    fujian: "证书.docx",
    quzheng: "2024-08-03",
    youxiao: "2027-08-03",
  },
]);

const { queryParams, form, rules } = toRefs(data);

/** 查询列表 */
function getList() {
  loading.value = true;
  listNotice(queryParams.value).then((response) => {
    tableData.value = response.rows;
    total.value = response.total;
    loading.value = false;
  });
}

/** 取消按钮 */
function cancel() {
  open.value = false;
  reset();
}

/** 表单重置 */
function reset() {
  form.value = {
    WPS: "TP304",
    xiudingNo: "韩飞",
    pinyin: "hanfei",
    status: "在职",
    attachment: "男",
    gongyiNo: "321112199008283487",
    baseMaterial: "I",
    connection: "容器实验部",
    welding: "2",
  };
  proxy.resetForm("noticeRef");
}

/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value.pageNum = 1;
  getList();
}

/** 重置按钮操作 */
function resetQuery() {
  proxy.resetForm("queryRef");
  handleQuery();
}

/** 新增按钮操作 */
function handleAdd() {
  isAddMode.value = true;
  form.value = {
    noticeTitle: "",
    noticeContent: "",
    status: "",
    noticeType: "",
  };
  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }
}

/**修改按钮操作 */
function handleUpdate(row) {
  reset();
  const noticeId = row.noticeId || ids.value;
  getNotice(noticeId).then((response) => {
    form.value = response.data;
    open.value = true;
    title.value = "修改公告";
  });
}

// 处理面板切换事件
const handlePanelToggle = (isOpen) => {
  showRightPanel.value = isOpen;

  // 如果关闭右侧面板，重置新增模式
  if (!isOpen) {
    isAddMode.value = false;
  }

  // 如果打开右侧面板且不是新增模式，才加载数据
  if (isOpen && !isAddMode.value) {
    // if (currentRoleId.value) {
    //   // 如果已经有选中的角色ID，设置相应的表单数据
    //   if (roleDetail.value) {
    //     editForm.value = {
    //       ...JSON.parse(JSON.stringify(roleDetail.value)),
    //       menuCheckStrictly: true,
    //     };
    //     // 设置菜单树选中状态
    //     nextTick(() => {
    //       if (menuRef.value && roleDetail.value.menuIds) {
    //         menuRef.value.setCheckedKeys(roleDetail.value.menuIds);
    //       }
    //     });
    //   }
    // } else if (tableData.value.length > 0) {
    //   // 如果没有选中行但有数据，默认选中当前显示的第一行
    //   const firstRow = tableData.value[0];
    //   if (firstRow && firstRow.roleId) {
    //     currentRowIndex.value = 0;
    //     currentRoleId.value = firstRow.roleId;
    //     // 使用深拷贝确保数据独立性
    //     roleDetail.value = JSON.parse(JSON.stringify(firstRow));
    //     editForm.value = {
    //       ...JSON.parse(JSON.stringify(firstRow)),
    //       menuCheckStrictly: true,
    //     };
    //     // 设置菜单树选中状态
    //     nextTick(() => {
    //       if (menuRef.value && firstRow.menuIds) {
    //         menuRef.value.setCheckedKeys(firstRow.menuIds);
    //       }
    //     });
    //   }
    // }
  }
};
// 处理表格选择变化
const handleSelectionChange = (selection) => {
  console.log("选中行:", selection);
  selectedRows.value = selection;
};

/** 提交按钮 */
const submitForm = async () => {
  proxy.$refs["noticeRef"].validate((valid) => {
    if (valid) {
      if (form.value.noticeId != undefined) {
        updateNotice(form.value).then((response) => {
          if (response.code == 200) {
            proxy.$modal.msgSuccess("修改成功");
            getList();
          }
        });
      } else {
        addNotice(form.value).then((response) => {
          if (response.code == 200) {
            proxy.$modal.msgSuccess("新增成功");
            getList();
          }
        });
      }
    }
  });
};

/** 删除按钮操作 */
function handleDelete(row) {
  //   const noticeIds = row.noticeId || ids.value;
  // 检查是否有选中的行
  if (selectedRows.value.length === 0) {
    ElMessage.warning("无选中数据");
    return;
  }

  // 获取选中行的roleId数组
  const noticeIds = selectedRows.value.map((row) => row.noticeId);
  proxy.$modal
    .confirm("是否确认删除数据项？")
    .then(function () {
      return delNotice({ noticeIds: noticeIds });
    })
    .then(() => {
      getList();
      proxy.$modal.msgSuccess("删除成功");
      // 重置选中状态
      selectedRows.value = [];

      // 重置表格组件的选中状态
      if (customTableRef.value) {
        customTableRef.value.clearSelection();
      }
    })
    .catch(() => {});
}

// 处理搜索
const handleSearch = (value) => {
  currentSearchText.value = value || "";
  queryParams.value.searchValue = currentSearchText.value; // Assign to roleName
  queryParams.value.pageNum = 1; // Reset page number
  hasMoreData.value = true;
  getList();
};

// 处理清空
const handleClear = () => {
  currentSearchText.value = "";
  queryParams.value.pageNum = 1;
  queryParams.value.searchValue = ""; // Ensure text search criteria is cleared
  hasMoreData.value = true;
  getList();
};

// 修改handleRowClick方法，初始化权限数据
const handleRowClick = (row, rowIndex) => {
  //   isAddMode.value = false;
  //   currentRowIndex.value = rowIndex;
  //   currentRoleId.value = row.roleId;

  // 使用深拷贝确保数据独立性
  //   roleDetail.value = JSON.parse(JSON.stringify(row));
  form.value = {
    ...JSON.parse(JSON.stringify(row)),
  };

  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }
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
    // 处理保存操作（编辑或新增）
    submitForm();
  }
};

// 刷新
const handleRefresh = () => {
  currentSearchText.value = "";
  queryParams.value = {
    roleName: "",
    pageNum: 1,
    pageSize: 200,
  };
  // 关闭右侧面板
  if (showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }
  isAddMode.value = false;
  getList();
};

// 生命周期钩子
onMounted(() => {
  //   getList();
});
</script>

<style lang="scss" scoped>
/* 可以根据需要添加自定义样式 */
.app-container {
  padding: 10px;
  height: calc(100vh - 123px);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;

  /* 栅栏布局相关样式 */
  .grid-layout {
    display: flex;
    flex: 1;
    //  gap: 10px;
    position: relative;
    transition: all 0.3s ease;
    min-height: 0;
    margin-top: 10px;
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
    .left-panel {
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      transition: all 0.3s ease;
      min-height: 0;
      background-color: #272f38;
      border-radius: 8px;
      box-shadow: -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
        2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
        -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
      padding: 10px;
    }
  }
  /* 右侧面板 */
  :deep(.right-panel) {
    flex: 0 0 33%;
    max-width: 33%;
    background: #272f38;
    border-radius: 8px;
    box-shadow: -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
      2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
      -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
    padding: 10px;
    transition: all 0.3s ease;
    min-height: 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;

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
      line-height: 35px;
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
      overflow: auto;
      &::-webkit-scrollbar {
        display: none; /* 隐藏滚动条 */
        width: 0 !important; /* 确保没有滚动条宽度 */
      }

      /* 隐藏 Firefox 浏览器的滚动条 */
      scrollbar-width: none; /* Firefox */

      /* 隐藏 IE/Edge 浏览器的滚动条 */
      -ms-overflow-style: none; /* IE and Edge */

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
      }

      .menu-form {
        flex: 1;
        overflow: auto;
        scrollbar-width: none; /* Firefox */
        -ms-overflow-style: none; /* IE/Edge */
        max-height: calc(100vh - 235px); /* 限制最大高度，防止内容溢出 */

        &::-webkit-scrollbar {
          display: none; /* Chrome/Safari/Opera */
        }

        /* 表单样式，适配右侧面板 */
        :deep(.el-form) {
          padding: 5px;
          height: 100%;
          overflow: hidden;
          display: flex;
          flex-direction: column;

          .el-form-item {
            margin-bottom: 15px;

            .el-form-item__label {
              color: #ffffff;
              font-weight: 500;
              font-size: 13px;
            }

            .el-input__wrapper,
            .el-textarea__wrapper {
              background-color: #fcfefd !important;
              border-radius: 8px !important;
              box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
                4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
              border: none !important;
            }

            .el-input__inner,
            .el-textarea__inner {
              color: #3f444d !important;
            }
          }

          /* 树选择器样式 */
          .el-tree-select {
            width: 100% !important;

            .el-select__wrapper {
              background-color: #fcfefd !important;
              border-radius: 8px !important;
              box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
                4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
              border: none !important;
            }
          }

          /* 单选按钮样式 */
          .el-radio-group {
            .el-radio {
              margin-right: 15px;
              margin-bottom: 8px;

              .el-radio__label {
                color: #ffffff;
                font-size: 13px;
              }

              .el-radio__inner {
                width: 16px !important;
                height: 16px !important;
                border-radius: 4px !important;
                background: #fcfefd !important;
                border-color: transparent !important;
                box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
                  -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
              }

              &.is-checked .el-radio__inner {
                background-color: #00558d !important;
              }
            }
          }

          /* 数字输入框样式 */
          .el-input-number {
            width: 100%;

            .el-input-number__decrease,
            .el-input-number__increase {
              background-color: #fcfefd !important;
              border-color: transparent !important;
              color: #272f38 !important;
              border-radius: 8px !important;
              box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
                -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
            }
          }

          /* 表单操作按钮 */
          .form-actions {
            display: flex;
            justify-content: flex-end;
            margin-top: 20px;
            gap: 10px;
            margin-bottom: 5px;

            .el-button {
              height: 36px;
              font-size: 14px;

              &.el-button--primary {
                background-color: #00558d;
                border-color: #00558d;
                color: #ffffff;
                box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
                  4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset;

                &:hover {
                  background-color: #006bb4;
                }
              }

              &.el-button--default {
                background-color: #3f444d;
                border-color: #3f444d;
                color: #ffffff;
                box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
                  4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset;

                &:hover {
                  background-color: #4a5058;
                }
              }
            }
          }
        }
      }
    }
  }
  :deep(.el-form-item) {
    margin-bottom: 15px;

    .el-form-item__label {
      color: #ffffff;
      font-weight: 500;
      font-size: 13px;
    }

    .el-input__wrapper,
    .el-textarea__wrapper {
      background-color: #fcfefd !important;
      border-radius: 8px !important;
      box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
        4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
      border: none !important;
    }

    .el-input__inner,
    .el-textarea__inner {
      color: #3f444d !important;
    }
  }
  :deep(.el-textarea) {
    background-color: #fcfefd !important;
    border-radius: 8px !important;
    box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
      4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
    border: none !important;
  }
  /* 单选按钮样式 */
  :deep(.el-radio-group) {
    .el-radio {
      margin-right: 15px;
      margin-bottom: 8px;

      .el-radio__label {
        color: #ffffff;
        font-size: 13px;
      }

      .el-radio__inner {
        width: 16px !important;
        height: 16px !important;
        border-radius: 4px !important;
        background: #fcfefd !important;
        border-color: transparent !important;
        box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
          -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
      }

      &.is-checked .el-radio__inner {
        background-color: #00558d !important;
      }
    }
  }

  /* 栅栏控制图标样式 */
  .grid-control-icon {
    position: absolute;
    right: 33.5%;
    top: 50%;
    transform: translateY(-50%);
    width: 36px;
    height: 120px;
    // background-color: #3F444D;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 100;
    transition: all 0.3s ease;

    img {
      width: 100%;
      height: 100%;
    }

    &.active {
      background-color: rgba(248, 182, 45, 0.1);
    }
  }

  /* 右侧面板隐藏时的图标样式 */
  .grid-layout.hide-right + .grid-control-icon {
    right: 10px;
  }

  /* 隐藏PageHeader右侧图标区域 */
  :deep(.page-header .search-section .right-icons) {
    display: none !important;
  }

  /* 自定义操作按钮样式 */
  :deep(.operation-buttons) {
    display: flex;
    justify-content: center;
    gap: 10px;
    width: 100%;
    padding: 5px;

    .operation-btn {
      background-color: white !important;
      color: #00558d;
      border: none;
      border-radius: 4px;
      padding: 4px 10px;
      cursor: pointer;
      font-size: 14px;
      margin: 0 2px;
    }
  }

  /* 自定义图标样式 */
  :deep(svg.icon) {
    color: #febf3b;
  }
}

.table-scroll-area {
  flex: 1;
  min-height: 0;
  overflow: auto;
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE/Edge */
}
.table-scroll-area::-webkit-scrollbar {
  display: none; /* Chrome/Safari/Opera */
}

.tab-item {
  display: inline-block;
  width: 100px;
  height: 36px;
  line-height: 36px;
  text-align: center;
  cursor: pointer;
  color: #ffffff;
  font-size: 14px;
  border-radius: 8px;
  background-color: #3f444d;
  border-color: transparent;
  transition: all 0.3s ease;
  margin-right: 3px;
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
</style>
