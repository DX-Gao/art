<template>
  <div class="app-container">
    <div class="header-style mt5">
      <div class="inner-card">
        <div class="icon-container">
          <!-- <div class="icon-item" @click="handleIconClick('add')">
            <img src="@/assets/left_icons/add.svg" alt="Add" />
          </div> -->
          <div class="icon-item" @click="handleIconClick('file')">
            <img src="@/assets/left_icons/file.svg" alt="Add" />
          </div>
          <div class="icon-item" @click="handleIconClick('refresh')">
            <img src="@/assets/header_icons/refresh.svg" alt="Add" />
          </div>
          <div class="icon-item" @click="handleIconClick('delete')">
            <img src="@/assets/left_icons/delete.svg" alt="Add" />
          </div>
        </div>
      </div>
      <div class="search">
        <el-input
          v-model="searchValue"
          :placeholder="searchPlaceholder"
          class="search-input"
          clearable
        >
          <template #prefix>
            <el-icon class="search-icon"><search /></el-icon>
          </template>
        </el-input>
        <div class="btn-style" style="width: 90px; margin-left: 10px">搜索</div>
      </div>
    </div>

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
        <!-- 自定义表格 -->
        <div
          class="table-container"
          ref="tableContainerRef"
          @scroll="handleTableScroll"
        >
          <!--上面表格 height="100%" -->
          <CustomTable
            ref="customTableRef"
            :data="tableData"
            :columns="tableColumns"
            :loading="loading"
            :showSelectionColumn="false"
            :showSearchIcons="false"
            :showTotalCount="false"
            :rowKey="'id'"
            :table-key="tableKey"
            @column-change="handleColumnChange"
            @row-click="handleRowClick"
            @cell-update="handleCellUpdate"
            @sort-change="handleSortChange"
          >
            <template #rizhi="{ row }">
              <img src="@/assets/tab/detail.png" />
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
        <div class="right-content">
          <div class="all-content">
            <div class="detail-section">
              <!-- <div class="section-title">角色名称：</div> -->
              <div class="section-value">
                <div style="height: 36px; line-height: 36px">G与D关系结构</div>
                <div class="input-wrapper">
                  <el-tree
                    class="tree-border"
                    :data="dataModuleTree"
                    show-checkbox
                    ref="menuRef"
                    node-key="id"
                    :check-strictly="!editForm.menuCheckStrictly"
                    :empty-text="$t('role.loadingPleaseWait')"
                    :props="{ label: 'label', children: 'children' }"
                    default-expand-all
                    @check-change="handleCheckChange"
                    @node-click="handleNodeClick"
                  ></el-tree>
                </div>
              </div>
            </div>

            <div class="detail-section">
              <!-- <div class="section-title">角色名称：</div> -->
              <div class="section-value">
                <div class="trapezoid-breadcrumb">
                  <div
                    v-for="item in btnList"
                    class="breadcrumb-item"
                    :class="{ active: activeTab === item.value }"
                    @click="changeActiveTab(item.value)"
                  >
                    <div>
                      {{ item.name }}
                    </div>
                  </div>
                </div>
                <div class="input-wrapper">
                  <el-tree
                    class="tree-border"
                    :data="companyTree"
                    show-checkbox
                    ref="companyRef"
                    node-key="id"
                    :check-strictly="!editForm.menuCheckStrictly"
                    :empty-text="$t('role.loadingPleaseWait')"
                    :props="{ label: 'label', children: 'children' }"
                    @check-change="handleCheckCompany"
                    @node-click="handleNodeCompany"
                  ></el-tree>
                </div>
              </div>
            </div>
            <div class="detail-section">
              <div class="section-value">
                <div style="height: 36px; line-height: 36px">列勾选</div>
                <div class="input-wrapper">
                  <el-tree
                    class="tree-border"
                    :data="columnList"
                    show-checkbox
                    ref="columnRef"
                    node-key="id"
                    default-expand-all
                    :check-strictly="!editForm.menuCheckStrictly"
                    empty-text="暂无数据"
                    :props="{ label: 'label', children: 'children' }"
                    @check-change="handleCheckColumn"
                  ></el-tree>
                </div>
              </div>
            </div>
          </div>
          <!-- <el-form
            ref="noticeRef"
            :model="form"
            :rules="rules"
            label-width="180px"
          >
            <el-row>
              <el-col :span="24">
                <el-form-item prop="billName" label="数据角色权限名">
                  <el-select v-model="form.billName">
                    <el-option
                      v-for="item in menuList"
                      :key="item.menuName"
                      :label="item.menuName"
                      :value="item.menuName"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>

              <el-col :span="24">
                <el-form-item prop="objectname" label="数所对象D">
                  <el-input v-model="form.objectname" placeholder="" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item prop="objectview" label="对应数据库对象">
                  <el-input v-model="form.objectview" placeholder="" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="备注">
                  <el-input
                    v-model="form.remark"
                    row="3"
                    type="textarea"
                    placeholder="请输入备注"
                  />
                </el-form-item>
              </el-col>
            </el-row>
          </el-form> -->
        </div>
      </template>
    </GridLayout>

    <!-- 进度条 -->
    <ProgressBar ref="progressBar" />
  </div>
</template>

<script setup name="Notice">
import {
  listRoleList,
  listDataTree,
  listDeptTree,
  listFieldList,
  listRoleUser,
  listRoleData,
  listRoleSelect,
  updateRoleModel,
  updateCompany,
  updateColumn,
} from "@/api/system/dataRole";
import PageHeader from "@/components/PageHeader";
// 引入进度条组件
import ProgressBar from "@/components/ProgressBar/index.vue";
// 引入自定义表格组件
// import CustomTable from "@/components/CustomTable/index.vue";
import CustomTable from "@/components/CustomTableE/index.vue";
import CustomTableE from "@/views/taskExecution/reportingWorkInspection/CustomTable.vue";
import GridLayout from "@/components/GridLayout/index.vue";
// import wps from "../../components/aps/index.vue";
// import wps from "../components/aps/index.vue";
// import ped from "../components/ped/index.vue";
// import wpss from "../components/wpss/index.vue";
// import test from "../components/test/index.vue";
import { ElMessage } from "element-plus";
const { proxy } = getCurrentInstance();
const { sys_notice_status, sys_notice_type } = proxy.useDict(
  "sys_notice_status",
  "sys_notice_type"
);
import { debounce } from "lodash-es";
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
const companyRef = ref(null);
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
const tabList = ref([
  {
    name: "我的待检任务",
    value: "0",
  },
  {
    name: "我的已检任务",
    value: "1",
  },
  {
    name: "已检不合格(10)",
    value: "2",
  },
]);

const activeTabBottom = ref("0");

const tableKey = ref("data");
const tabListBottom = ref([
  {
    name: "评片",
    value: "0",
  },
  {
    name: "无损委托单",
    value: "1",
  },
  {
    name: "拍片",
    value: "2",
  },
  {
    name: "节点详情",
    value: "3",
  },
  {
    name: "基本信息",
    value: "4",
  },
]);

const isSettingCheckedKeys = ref(false); // G与D的关系
const isCompanyCheckedKeys = ref(false); // 查改删
const isColumnCheckedKeys = ref(false); // 列

const changeActiveTab = (tab) => {
  activeTab.value = tab;
  companyRef.value.setCheckedKeys([]);
  showCompany();
  // queryParams.value.pageNum = 1;
  //   hasMoreData.value = true;
  // if (activeTab.value == 0) {
  //   checkRow.value = tableData.value[0];
  // }
  // getList();
};
const changeActiveTabBottom = (tab) => {
  activeTabBottom.value = tab;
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
    objectname: [{ required: true, message: "不能为空", trigger: "blur" }],
    billName: [{ required: true, message: "不能为空", trigger: "change" }],
    objectview: [{ required: true, message: "不能为空", trigger: "blur" }],
  },
});

// 上方数据状态
const tableData = ref([]);

// 国标表格列配置
const tableColumns = ref([
  {
    billName: "summary",
    columnCode: "roleId",
    columnDesc: "角色Id",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "角色Id",
    columnNameEn: "roleId",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "roleId",
    updateId: null,
  },
  {
    billName: "",
    columnCode: "roleName",
    columnDesc: "数据角色权限名",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "数据角色权限名",
    columnNameEn: "roleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    companyId: "000000004",
    fieldCode: "roleName",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "companyName",
    columnDesc: "所属公司",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "所属公司",
    columnNameEn: "companyName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    // columnWidth: 150,
    companyId: "000000004",
    fieldCode: "companyName",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "createBy",
    columnDesc: "创建人",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "创建人",
    columnNameEn: "createBy",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 180,
    companyId: "000000004",
    fieldCode: "createBy",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "createTime",
    columnDesc: "创建时间",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "创建时间",
    columnNameEn: "createTime",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 180,
    companyId: "000000004",
    fieldCode: "createTime",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "updateBy",
    columnDesc: "修改人",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "修改人",
    columnNameEn: "updateBy",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "updateBy",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "updateTime",
    columnDesc: "修改时间",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "修改时间",
    columnNameEn: "updateTime",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "updateTime",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
]);

const { queryParams, form, rules } = toRefs(data);

const activeTab = ref("1");
const btnList = ref([
  { name: "查询", value: "1" },
  { name: "修改", value: "2" },
  { name: "删除", value: "3" },
]);

/** 查询列表 */
function getList() {
  loading.value = true;
  listRoleList(queryParams.value).then((response) => {
    tableData.value = response.rows;
    total.value = response.total;
    loading.value = false;
    if (tableData.value.length > 0) {
      currentRowIndex.value = 0;
      currentRoleId.value = tableData.value[0].mdId;
      selectedRows.value = tableData.value[0];
      // 在下一个 tick 确保 DOM 更新完成后再设置当前行
      nextTick(() => {
        if (customTableRef.value && customTableRef.value.getTableRef) {
          // 使用表格的 setCurrentRow 方法设置第一行为当前行
          const tableInstance = customTableRef.value.getTableRef();
          if (tableInstance) {
            tableInstance.setCurrentRow(tableData.value[0]);
            form.value = tableData.value[0];
          }
        }
      });
    }
  });
}

// 数据模块树形结构
const dataModuleTree = ref([]);
const getDataModuleTree = async () => {
  const res = await listDataTree();
  if (res.code === 200) {
    dataModuleTree.value = res.data;
  }
};

// 查询集团-分公司-部门-用户树形结构
const companyTree = ref([]);
const getCompanyTree = async () => {
  const res = await listDeptTree();
  if (res.code === 200) {
    companyTree.value = res.data;
  }
};

const handleCheckChange = debounce((data, checked, indeterminate) => {
  // 如果是程序设置选中状态，则不执行处理逻辑
  if (isSettingCheckedKeys.value) {
    return;
  }
  console.log(data, checked, indeterminate);
  // 获取完全选中的节点和半选中的节点
  // const checkedKeys = menuRef.value?.getCheckedKeys() || [];
  const checkedNodes = menuRef.value?.getCheckedNodes() || [];
  console.log(checkedNodes, "11111111111111");
  let data1 = [];
  if (checkedNodes.length > 0) {
    checkedNodes.forEach((item) => {
      if (item.nodeType === "dataObject") {
        // const param = {
        //   roleId: selectedRows.value.roleId,
        //   mdId: item.id,
        //   // billName: item.billName,
        //   // objectname:item.objectname,
        // };
        data1.push(item.id);
      }
    });
  }
  const datas = {
    mdIdList: data1,
    roleId: selectedRows.value.roleId,
  };
  saveRoleModel(datas);
  // const halfCheckedKeys = menuRef.value?.getHalfCheckedKeys() || [];
}, 300);
// 保存G与D的关系
const saveRoleModel = async (data) => {
  const res = await updateRoleModel(data);
  if (res.code === 200) {
    console.log("G与D的关系保存成功");
  }
};

const selectCompanyId = ref(null);
const handleNodeClick = (data) => {
  console.log(data);
  // 与列的数据 selectedRows.value
  if (data.nodeType == "page") {
    return;
  }
  getColumnList(data.label);
  // 获取查改删的选中
  selectCompanyId.value = data.id;
  getSelect(data.id);
};

// 查改删 选中
const handleCheckCompany = debounce(() => {
  if (isCompanyCheckedKeys.value) {
    return;
  }
  // const checkedKeys = menuRef.value?.getCheckedKeys() || []
  const checkedNodes = companyRef.value?.getCheckedNodes() || [];
  console.log(checkedNodes, "11111111111111");
  let data1 = [];
  if (checkedNodes.length > 0) {
    checkedNodes.forEach((item) => {
      if (item.nodeName === "user") {
        const param = {
          combinationId: item.id,
          userName: item.label,
        };
        data1.push(param);
      }
    });
  }

  let opType = null;
  if (activeTab.value == 1) {
    opType = 0;
  } else if (activeTab.value == 2) {
    opType = 1;
  } else if (activeTab.value == 3) {
    opType = 2;
  }
  const data = {
    roleId: selectedRows.value.roleId,
    opType: opType,
    mdId: selectCompanyId.value,
    userList: data1,
  };
  if (selectedRows.value.roleId && selectCompanyId.value) {
    saveCompany(data);
  }
}, 300);

// 保存 查改删
const saveCompany = async (data) => {
  const res = await updateCompany(data);
  if (res.code === 200) {
    console.log("查改删保存成功");
    // 调用刷新接口
    await getSelect(selectCompanyId.value);
  }
};
// 查改删 点击
const selectUserId = ref("");
const handleNodeCompany = (data) => {
  console.log(data);
  if (data.nodeName !== "user") {
    return;
  }
  selectUserId.value = data.id;
  // 设置标志位避免触发保存
  isColumnCheckedKeys.value = true;
  getColumnSelect(data.id);
  // 在下一个tick后重置标志位
  nextTick(() => {
    isColumnCheckedKeys.value = false;
  });
};

// 列变化
const handleCheckColumn = debounce(() => {
  if (isColumnCheckedKeys.value) {
    return;
  }
  // const checkedKeys = menuRef.value?.getCheckedKeys() || []
  const checkedNodes = columnRef.value?.getCheckedNodes() || [];
  console.log(checkedNodes, "11111111111111");
  let data1 = [];
  if (checkedNodes.length > 0) {
    checkedNodes.forEach((item) => {
      if (item.nodeType === "column") {
        const param = {
          columnId: item.id,
          columnCode: item.columnCode,
          columnName: item.label,
        };
        data1.push(param);
      }
    });
  }
  const data = {
    roleId: selectedRows.value.roleId,
    mdId: selectCompanyId.value,
    combinationId: selectUserId.value,
    companyId: selectedRows.value.companyId,
    roleColumnDtoList: data1,
  };
  if (
    selectedRows.value.roleId &&
    selectCompanyId.value &&
    selectUserId.value
  ) {
    updateColumns(data);
  }
}, 300);

// 修改列选择
const updateColumns = async (data) => {
  const res = await updateColumn(data);
  if (res.code === 200) {
    console.log("列修改保存成功");
  }
};

// 获取列选中权限
const selectColumn = ref([]);
const getColumnSelect = async (id) => {
  const param = {
    roleId: selectedRows.value.roleId,
    mdId: selectCompanyId.value,
    combinationId: id,
  };
  const res = await listRoleSelect(param);
  if (res.code === 200) {
    selectColumn.value = res.data.columnList;
    isColumnCheckedKeys.value = true;
    if (selectColumn.value.length > 0) {
      columnRef.value.setCheckedKeys(selectColumn.value);
    } else {
      columnRef.value.setCheckedKeys([]);
    }
    // 在下一个tick后重置标志位
    nextTick(() => {
      isColumnCheckedKeys.value = false;
    });
  }
};

const menuList = ref([]);
const getMenu = async () => {
  const res = await getMenuList();
  if (res.code === 200) {
    menuList.value = res.data;
  }
};

// const tableCellStyle = ({ row, column, rowIndex, columnIndex }) => {
//   // 假设你想修改第3列(索引为2)的背景色
//   if (columnIndex === 2 || columnIndex === 3) {
//     return {
//       backgroundColor: "#ECFDF3",
//       // boxShadow: "translate",
//       // boxShadow:
//       //   "-6px -6px 18px 0 rgba(59, 68, 81, 0.75), 4px 4px 18px 0 rgba(0, 0, 0, 0.75)",
//     };
//   } else if (columnIndex === 4 || columnIndex === 5) {
//     return { backgroundColor: "#f0f9eb" };
//   }
//   return {};
// };

/** 取消按钮 */
function cancel() {
  open.value = false;
  reset();
}

/** 表单重置 */
function reset() {
  form.value = {
    mdId: undefined,
    billName: undefined,
    objectname: undefined,
    objectview: undefined,
    remark: undefined,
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
    mdId: undefined,
    billName: undefined,
    objectname: undefined,
    objectview: undefined,
    remark: undefined,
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
    //     if (currentRoleId.value) {
    //       // 如果已经有选中的角色ID，设置相应的表单数据
    //       if (roleDetail.value) {
    //         editForm.value = {
    //           ...JSON.parse(JSON.stringify(roleDetail.value)),
    //           menuCheckStrictly: true,
    //         };
    //         // 设置菜单树选中状态
    //         nextTick(() => {
    //           if (menuRef.value && roleDetail.value.menuIds) {
    //             menuRef.value.setCheckedKeys(roleDetail.value.menuIds);
    //           }
    //         });
    //       }
    //     } else if (tableData.value.length > 0) {
    //       // 如果没有选中行但有数据，默认选中当前显示的第一行
    //       const firstRow = tableData.value[0];
    //       if (firstRow && firstRow.roleId) {
    //         currentRowIndex.value = 0;
    //         currentRoleId.value = firstRow.roleId;
    //         // 使用深拷贝确保数据独立性
    //         roleDetail.value = JSON.parse(JSON.stringify(firstRow));
    //         editForm.value = {
    //           ...JSON.parse(JSON.stringify(firstRow)),
    //           menuCheckStrictly: true,
    //         };
    //         // 设置菜单树选中状态
    //         nextTick(() => {
    //           if (menuRef.value && firstRow.menuIds) {
    //             menuRef.value.setCheckedKeys(firstRow.menuIds);
    //           }
    //         });
    //       }
    //     }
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
      if (form.value.mdId != undefined) {
        updateObjectList(form.value).then((response) => {
          if (response.code == 200) {
            proxy.$modal.msgSuccess("修改成功");
            getList();
          }
        });
      } else {
        addObjectList(form.value).then((response) => {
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
  if (selectedRows.value.id == null) {
    ElMessage.warning("无选中数据");
    return;
  }

  // 获取选中行的roleId数组
  const mdIds = selectedRows.value.mdId;
  proxy.$modal
    .confirm("是否确认删除数据项？")
    .then(function () {
      return delObjectList({ mdId: mdIds });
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
  // 设置标志位以避免触发事件
  isSettingCheckedKeys.value = true;
  isCompanyCheckedKeys.value = true;
  isColumnCheckedKeys.value = true;
  selectUserId.value = "";
  selectCompanyId.value = "";
  columnList.value = [];

  if (menuRef.value) {
    menuRef.value.setCheckedKeys([]);
  }
  if (companyRef.value) {
    companyRef.value.setCheckedKeys([]);
  }
  if (columnRef.value) {
    columnRef.value.setCheckedKeys([]);
  }
  // 在下一个tick后重置标志位
  nextTick(() => {
    isSettingCheckedKeys.value = false;
    isCompanyCheckedKeys.value = false;
    isColumnCheckedKeys.value = false;
  });
  isAddMode.value = false;
  currentRowIndex.value = rowIndex;
  currentRoleId.value = row.mdId;
  selectedRows.value = row;

  // 使用深拷贝确保数据独立性
  //   roleDetail.value = JSON.parse(JSON.stringify(row));
  // form.value = {
  //   ...JSON.parse(JSON.stringify(row)),
  // };

  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }
  // 获取G与D的关系选中的行
  getRoleDetail(row);
};

const selectData = ref([]);
const selectDataIds = ref([]);
const getRoleDetail = async (row) => {
  selectDataIds.value = [];
  const param = {
    roleId: row.roleId,
  };
  const res = await listRoleData(param);
  if (res.code == 200 && res.data) {
    selectData.value = res.data;

    if (selectData.value && selectData.value.length > 0) {
      selectData.value.forEach((ele) => {
        selectDataIds.value.push(ele.mdId);
      });
      // nextTick(() => {
      //   console.log("selectDataIds.value", selectDataIds.value);
      //   menuRef.value.setCheckedKeys(selectDataIds.value);
      // });
      // 设置标志位避免触发保存
      isSettingCheckedKeys.value = true;
      setTimeout(() => {
        console.log("selectDataIds.value", selectDataIds.value);
        // menuRef.value.setCheckedKeys(selectDataIds.value);
        // 强制更新组件
        // menuRef.value.$forceUpdate();
        setTreeCheckedKeys(selectDataIds.value);
      }, 100);

      // 与列的数据 selectedRows.value
      getColumnList(selectData.value[0].billName);
      // 获取查改删的选中
      if (selectCompanyId.value) {
        getSelect(selectCompanyId.value);
      } else {
        getSelect(selectData.value[0].mdId);
        selectCompanyId.value = selectData.value[0].mdId;
      }
    }
  }
};

// 在设置选中状态时使用标志位
const setTreeCheckedKeys = (keys) => {
  isSettingCheckedKeys.value = true;
  menuRef.value.setCheckedKeys(keys);

  // 在下一个tick后重置标志位
  nextTick(() => {
    isSettingCheckedKeys.value = false;
  });
};
// 获取列列表
const columnList = ref([]);
const getColumnList = async (billName) => {
  const param = {
    billName: billName,
  };
  const res = await listFieldList(param);
  if (res.code == 200 && res.data) {
    columnList.value = res.data;
  }
};

// 获取增删改的选中
const selectList = ref([]); // 增删改列的选中
const getSelect = async (id) => {
  const param = {
    mdId: id,
    roleId: selectedRows.value.roleId,
  };
  const res = await listRoleUser(param);
  if (res.code == 200 && res.data) {
    selectList.value = res.data;
    showCompany();
  }
};

// 查改删的回显
const showCompany = () => {
  // debugger;
  isCompanyCheckedKeys.value = true;
  if (activeTab.value == "1") {
    companyRef.value.setCheckedKeys(selectList.value.selectList);
    if (selectList.value.selectList.length > 0) {
      // 设置标志位避免触发保存
      isColumnCheckedKeys.value = true;
      if (selectUserId.value) {
        getColumnSelect(selectUserId.value);
      } else {
        selectUserId.value = selectList.value.selectList[0];
        getColumnSelect(selectList.value.selectList[0]);
      }

      nextTick(() => {
        isColumnCheckedKeys.value = false;
      });
    }
  } else if (activeTab.value == "2") {
    companyRef.value.setCheckedKeys(selectList.value.updateList);
    if (selectList.value.updateList.length > 0) {
      // 设置标志位避免触发保存
      isColumnCheckedKeys.value = true;

      if (selectUserId.value) {
        getColumnSelect(selectUserId.value);
      } else {
        selectUserId.value = selectList.value.selectList[0];
        getColumnSelect(selectList.value.updateList[0]);
      }
      nextTick(() => {
        isColumnCheckedKeys.value = false;
      });
    }
  } else if (activeTab.value == "3") {
    companyRef.value.setCheckedKeys(selectList.value.deleteList);
    if (selectList.value.deleteList.length > 0) {
      // 设置标志位避免触发保存
      isColumnCheckedKeys.value = true;
      if (selectUserId.value) {
        getColumnSelect(selectUserId.value);
      } else {
        selectUserId.value = selectList.value.selectList[0];
        getColumnSelect(selectList.value.deleteList[0]);
      }
      nextTick(() => {
        isColumnCheckedKeys.value = false;
      });
    }
  }
  // 在下一个tick后重置标志位
  nextTick(() => {
    isCompanyCheckedKeys.value = false;
  });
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
  // getMenu();
  getList();
  getDataModuleTree();
  getCompanyTree();
});
</script>

<style lang="scss" scoped>
/* 可以根据需要添加自定义样式 */
.app-container {
  padding: 4px;
  height: calc(100vh - 123px);
  background-color: #272f38;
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
      color: #333;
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
  // width: 100px;
  padding: 0 10px;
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
.header-style {
  height: 48px;
  padding: 6px;
  background-color: #3f444d;
  border-radius: 8px;
  box-shadow: -6px -6px 18px 0 rgba(59, 68, 81, 0.75),
    4px 4px 18px 0 rgba(0, 0, 0, 0.75);
  margin-bottom: 6px;
  display: flex;
  align-items: center;
  align-content: center;
  justify-content: space-between;
  .btn-style {
    background-color: #3f444d;
    border-color: transparent;
    color: #ffffff;
    // margin-right: 8px;
    border-radius: 8px;
    box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
      -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
      2px 2px 4px 0px rgba(0, 0, 0, 0.75);
    padding: 6px 20px;
    height: 36px;
  }
}

.inner-card {
  background-color: #3f444d;
  height: 36px;
  border-radius: 8px;
  padding: 4px 6px 4px 6px;
  box-shadow: -2px -2px 10px 0px rgba(0, 18, 45, 0.35) inset,
    2px 2px 10px 0px rgba(0, 18, 45, 0.35) inset,
    -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
    4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset;
  width: auto;
  display: inline-flex;

  .icon-container {
    display: flex;
    gap: 16px;
    align-items: center;
    height: 100%;
  }
}

.icon-item {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 30px;
  height: 30px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
  color: #ffffff;

  .el-icon {
    font-size: 18px;
  }

  img {
    width: 24px;
    height: 24px;
  }

  &:hover:not(.disabled) {
    background-color: rgba(255, 255, 255, 0.1);
  }

  &.active:not(.disabled) {
    background-color: rgba(248, 182, 45, 0.2);
    box-shadow: -1px -1px 4px 0px rgba(225, 246, 255, 0.3) inset,
      1px 1px 4px 0px rgba(0, 18, 45, 0.8) inset;
  }

  &.active:not(.disabled) .el-icon {
    color: #febf3b;
  }

  &.disabled {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;

    &:hover {
      background-color: transparent;
    }
  }
}
.search {
  width: 235px;
  display: flex;
  :deep(.el-input__wrapper) {
    background-color: #ccd4db;
    border: none;
    border-radius: 8px;
    box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
      2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset;
    padding: 0 12px;
    height: 36px;
  }

  :deep(.el-input__inner) {
    color: #333333;
    height: 36px;
    font-size: 14px;

    &::placeholder {
      color: rgba(0, 0, 0, 0.4);
    }
  }

  :deep(.search-icon) {
    color: rgba(0, 0, 0, 0.5);
  }
}

.underline {
  color: #1890ff;
  font-family: "Alibaba PuHuiTi 3.0";
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  text-decoration-line: underline;
  text-decoration-style: solid;
  text-decoration-skip-ink: auto;
  text-decoration-thickness: auto;
  text-underline-offset: auto;
  text-underline-position: from-font;
}
.exception {
  border-radius: 4px;
  // border: 1px solid #ffa39e;
  // background: #fff1f0;
  padding: 2px 8px;
  display: flex;
  width: 72px;
  justify-content: center;
  align-items: center;
  // color: #f5222d;
  font-size: 16px;
}
.xingzhi {
  display: flex;
  padding: 2px 6px;
  // justify-content: space-between;
  &.isActive {
    background-color: #ccd4db;
    border-radius: 4px;
    color: #94a0b8;
    // padding: 2px;
  }
}
.all-content {
  display: flex;
  gap: 10px;
}
.detail-section {
  // margin-bottom: 20px;
  display: flex;
  flex-direction: column;
  width: 33%;

  .section-title {
    color: rgba(255, 255, 255, 0.8);
    font-size: 16px;
    font-weight: 500;
    // margin-bottom: 8px;
    display: block;
    width: 100%;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    // padding-bottom: 4px;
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
      height: 100% !important;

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
    }
  }
}
.trapezoid-breadcrumb {
  display: flex;
  align-items: center;
  align-content: center;
  gap: 5px;
  // height: 36px;
  .breadcrumb-item {
    padding: 0 10px;
    height: 36px;
    width: 50px;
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
  }
  .active {
    background-color: #469cd5;
    box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
      -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
    color: #272f38;
  }
}
</style>
