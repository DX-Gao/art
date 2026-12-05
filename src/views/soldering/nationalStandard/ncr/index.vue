<template>
  <div class="app-container">
    <div class="header-style mt5">
      <div class="inner-card">
        <div class="icon-container">
          <!-- <div class="icon-item">
            <img src="@/assets/left_icons/add.svg" alt="Add" />
          </div> -->
          <!-- <div class="icon-item">
            <img src="@/assets/left_icons/file.svg" alt="Add" />
          </div> -->
          <div class="icon-item" @click="getList">
            <img src="@/assets/header_icons/refresh.svg" alt="Add" />
          </div>
          <!-- <div class="icon-item">
            <img src="@/assets/left_icons/delete.svg" alt="Add" />
          </div> -->
        </div>
      </div>
      <!-- <div class="trapezoid-breadcrumb">
        <div
          v-for="item in breadcrumbList"
          class="breadcrumb-item"
          :class="{ active: activeTab === item.value }"
          @click="handleBreadcrumbClick(item)"
        >
          <div style="margin-top: 10px">
            {{ item.name }}
          </div>
        </div>
      </div> -->
      <div class="search">
        <el-input
          v-model="searchValue"
          :placeholder="currentSearchText"
          class="search-input"
          clearable
        >
          <template #prefix>
            <el-icon class="search-icon"><search /></el-icon>
          </template>
        </el-input>
        <div class="btn-style" style="width: 110px; margin-left: 10px" @click="handleSearch">搜索</div>
      </div>
    </div>

    <!-- 使用栅栏布局组件 -->
    <GridLayout
      ref="gridLayoutRef"
      v-model:showRightPanel="showRightPanel"
      :showGridIcon="showGridIcon"
      :defaultRightPanelWidth="50"
      storageKey="gyncrRightPanelWidth"
      @panel-toggle="handlePanelToggle"
    >
      <!-- 左侧面板内容 -->
      <template #left-panel>
        <!-- 自定义表格 -->

        <div class="table-container" ref="tableContainerRef" @scroll="handleTableScroll">
          <!--上面表格 height="100%" -->
          <CustomTable
            ref="customTableRef"
            :data="tableData"
            :columns="tableColumns"
            :loading="loading"
            :showSelectionColumn="false"
            :showSearchIcons="false"
            :showTotalCount="false"
            @selection-change="handleSelectionChange"
            @column-change="handleColumnChange"
            @row-click="handleRowClick"
            @cell-update="handleCellUpdate"
            @sort-change="handleSortChange"
          >
            <template #chkStatus="{ row }">
              <span :class="getStatusClass(row.chkStatus)">{{ row.chkStatusName }} </span>
            </template>


            <template #hfNo="{ row }">
               <span
                :class="
                  `${row.hfNo ?? ''}`.includes('R') ? 'hfno-repair' : ''
                "
                >{{ row.hfNo }}</span
              >
            </template>








            <template #type="{ row }">
              {{ row.typeName }}
            </template>
            <template #log="{ row }">
              <div>
                 <img
                    style="width: 30px; height: 30px; cursor: pointer;"
                    src="@/assets/header_icons/edit.svg"
                    @click.stop="lookLogs(row)"

                  />

                <!-- <el-button
                  class="search_dropdown"
                  type="primary"
                  @click.stop="lookLogs(row)"
                  >日志</el-button
                > -->
              </div>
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
          <quality
            v-if="selectedRows.type == '1'"
            ref="qualityRef"
            :chkStatus="selectedRows.chkStatus"
            @handleupdate="updateTableRow"
          ></quality>
          <!-- 返修单 -->
          <rework
            v-else
            :hf-no="selectedRows.hfNo"
            :ncr-no="selectedRows.ncrNo"
            :chkStatus="selectedRows.chkStatus"
            ref="reworkRef"
            @save="handleSave"
            @submit="handleSubmit"
            @cancel-submit="handleCancelSubmit"
          ></rework>
        </div>
      </template>
    </GridLayout>

    <logView ref="logRef" :row="selectedRows"></logView>
    <!-- 进度条 -->
    <ProgressBar ref="progressBar" />
  </div>
</template>

<script setup name="Notice">
import {
  GYHJXM009_G01_get,
  GYHJXM009_G02_get,
  GYHJXM009_G03_post,
  GYHJXM009_G04_post,
  GYHJXM009_G05_post,
  GYHJXM009_G06_get,
} from "@/api/GYHJXM009"
import PageHeader from "@/components/PageHeader"
// 引入进度条组件
import ProgressBar from "@/components/ProgressBar/index.vue"
// 引入自定义表格组件
// import CustomTable from "@/components/CustomTable/index.vue";
import CustomTable from "@/components/CustomTableE/index.vue"
import GridLayout from "@/components/GridLayout/index.vue"
import quality from "./components/quality.vue"
import rework from "./components/rework.vue"
import logView from "./components/logView.vue"
// import wps from "../../components/aps/index.vue";
// import wps from "../components/aps/index.vue";
// import ped from "../components/ped/index.vue";
// import wpss from "../components/wpss/index.vue";
// import test from "../components/test/index.vue";
const { proxy } = getCurrentInstance()
const { sys_notice_status, sys_notice_type } = proxy.useDict(
  "sys_notice_status",
  "sys_notice_type",
)
import useUserStore from "@/store/modules/user"
const userStore = useUserStore()

// 当前搜索文本
const currentSearchText = ref("")
import { useI18n } from "vue-i18n"
const { t } = useI18n()

const columnSlotMap = {
  type: "type",
  chkStatus: "chkStatus",
  log: "log",
  hfNo: "hfNo",
}

const open = ref(false)
const loading = ref(false)
const showSearch = ref(true)
const ids = ref([])
const total = ref(0)
const title = ref("")

// 组件引用
const pageHeaderRef = ref(null)
const progressBar = ref(null)
const customTableRef = ref(null)
const gridLayoutRef = ref(null)
// 过程检 NCR 详情组件实例，用于行点击后的数据回显
const qualityRef = ref(null)
// 返修 NCR 表单组件实例，用于行点击后的数据回显
const reworkRef = ref(null)

const isAddMode = ref(false)
const showRightPanel = ref(false)
const showGridIcon = ref(true)
const roleDetail = ref(null)
const roleDetailLoading = ref(false)
const currentRoleId = ref(null)
const selectedRows = ref({})
const currentRowIndex = ref(-1)
const isLoading = ref(false)
const hasMoreData = ref(true)
const activeTab = ref("0")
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
])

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
})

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
})

// 上方数据状态
const tableData = ref([])

// 国标表格列配置
const tableColumns = ref([])

const { queryParams, form, rules } = toRefs(data)

/** 查询列表 */
function getList() {
  loading.value = true
  GYHJXM009_G02_get({
    userId: userStore.id,
  }).then(response => {
    tableData.value = response.data
    // tableData.value.forEach(item => {
    //   item.hfNo = item.jointNo
    // })
    loading.value = false
  })
}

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
  open.value = false
  reset()
}

/** 表单重置 */
function reset() {
  form.value = {
    noticeId: undefined,
    noticeTitle: undefined,
    noticeType: undefined,
    noticeContent: undefined,
    status: "0",
  }
  proxy.resetForm("noticeRef")
}

/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value.pageNum = 1
  getList()
}

/** 重置按钮操作 */
function resetQuery() {
  proxy.resetForm("queryRef")
  handleQuery()
}

/** 新增按钮操作 */
function handleAdd() {
  isAddMode.value = true
  form.value = {
    noticeTitle: "",
    noticeContent: "",
    status: "",
    noticeType: "",
  }
  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }
}

// 处理面板切换事件
const handlePanelToggle = isOpen => {
  showRightPanel.value = isOpen

  // 如果关闭右侧面板，重置新增模式
  if (!isOpen) {
    isAddMode.value = false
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
}
// 处理表格选择变化
const handleSelectionChange = selection => {
  console.log("选中行:", selection)
  selectedRows.value = selection
}

/** 提交按钮 */
const submitForm = async () => {
  proxy.$refs["noticeRef"].validate(valid => {
    if (valid) {
      if (form.value.noticeId != undefined) {
        updateNotice(form.value).then(response => {
          if (response.code == 200) {
            proxy.$modal.msgSuccess("修改成功")
            getList()
          }
        })
      } else {
        addNotice(form.value).then(response => {
          if (response.code == 200) {
            proxy.$modal.msgSuccess("新增成功")
            getList()
          }
        })
      }
    }
  })
}

// 处理搜索
const handleSearch = value => {
  // currentSearchText.value = value || ""
  queryParams.value.searchValue = currentSearchText.value // Assign to roleName
  queryParams.value.pageNum = 1 // Reset page number
  hasMoreData.value = true
  getList()
}

// 处理清空
const handleClear = () => {
  currentSearchText.value = ""
  queryParams.value.pageNum = 1
  queryParams.value.searchValue = "" // Ensure text search criteria is cleared
  hasMoreData.value = true
  getList()
}

// 设置状态样式
function getStatusClass(status) {
  const taskStatusClassMap = {
    0: "common-orange-tag",
    1: "common-blue-tag",
    2: "common-red-tag",
    3: "common-purple-tag",
    4: "common-cyan-tag",
    5: "common-yellow-tag",
    6: "common-green-tag",
    7: "common-yg-tag",
    8: "common-dblue-tag",
  }
  return taskStatusClassMap[status]
}

// 点击 NCR 行后加载详情数据并回显到对应组件
const handleRowClick = async (row, rowIndex) => {
  isAddMode.value = false
  currentRowIndex.value = rowIndex
  currentRoleId.value = row.roleId
  selectedRows.value = row

  // 使用深拷贝确保数据独立性
  //   roleDetail.value = JSON.parse(JSON.stringify(row));

  const res = await GYHJXM009_G06_get({
    userId: userStore.id,
    ncrNo: row.ncrNo,
  })
  // const res = {
  //   code: 200,
  //   data: {},
  // }

  if (res.code !== 200) {
    proxy.$modal.msgError(res.msg || "获取 NCR 详情失败")
    return
  }

  // 保留列表行的权限与标识字段，并以接口详情覆盖同名表单字段
  const detailData = {
    ...(res.data || {}),
  }

  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }

  await nextTick()
  if (row.type == 1) {
    // 过程检组件直接接收详情数据
    qualityRef.value?.setFormData(selectedRows.value, detailData)
  } else {
    // 返修组件直接接收详情数据
    reworkRef.value?.setFormData(selectedRows.value, detailData)
  }
}
// 处理图标点击
const handleIconClick = icon => {
  if (icon === "add") {
    handleAdd()
  } else if (icon === "delete") {
    handleDelete()
  } else if (icon === "refresh") {
    handleRefresh()
  } else if (icon === "file") {
    // 处理保存操作（编辑或新增）
    submitForm()
  }
}

// 刷新
const handleRefresh = () => {
  currentSearchText.value = ""
  queryParams.value = {
    roleName: "",
    pageNum: 1,
    pageSize: 200,
  }
  // 关闭右侧面板
  //   if (showRightPanel.value && gridLayoutRef.value) {
  //     gridLayoutRef.value.toggleRightPanel();
  //   }
  isAddMode.value = false
  getList()
}

/** 按接口返回的 ncrNo 原位更新表格当前行 */
function updateTableRow(rowData) {
  const targetNcrNo = rowData?.ncrNo
  let rowIndex =
    targetNcrNo === null || targetNcrNo === undefined
      ? -1
      : tableData.value.findIndex(item => {
          return `${item.ncrNo}` === `${targetNcrNo}`
        })

  if (rowIndex === -1 && pendingAddRow.value) {
    rowIndex = tableData.value.indexOf(pendingAddRow.value)
  }

  if (rowIndex === -1) {
    ElMessage.warning("未找到接口返回数据对应的 NCR 行")
    return
  }

  const savedRow = {
    ...rowData,
    isNewAdd: false,
  }
  tableData.value.splice(rowIndex, 1, savedRow)
  selectedRows.value = savedRow
  if (showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }
}

/** 调用 NCR 表单操作接口并用返回行刷新表格与表单 */
async function executeFormOperation(api, formData, actionText) {
  const ncrNo = selectedRows.value?.ncrNo ?? null
  const res = await api({
    formData,
    userId: userStore.id,
    ncrNo,
  })

  if (res.code === 200 && res.data) {
    updateTableRow(res.data)
    proxy.$modal.msgSuccess(`${actionText}成功`)
    // if (showRightPanel.value && gridLayoutRef.value) {
    //   gridLayoutRef.value.toggleRightPanel()
    // }
    return
  }

  ElMessage.error(res.msg || res.message || `${actionText}失败`)
}

/** 保存无损返修单表单 */
function handleSave(formData) {
  return executeFormOperation(GYHJXM009_G03_post, formData, "保存")
}

/** 提交无损返修单表单 */
function handleSubmit(formData) {
  return executeFormOperation(GYHJXM009_G04_post, formData, "提交")
}

/** 取消提交无损返修单表单 */
function handleCancelSubmit(formData) {
  return executeFormOperation(GYHJXM009_G05_post, formData, "取消提交")
}

async function getColumnList() {
  const res = await GYHJXM009_G01_get()

  if (res.code == 200) {
    if (res?.data?.length) {
      tableColumns.value = res.data.map(column => ({
        ...column,
        slot: columnSlotMap[column.columnCode],
      }))
    }
  }
}

const logRef = ref(null)
const lookLogs = async row => {
  logRef.value.open(row)
}

// 生命周期钩子
onMounted(() => {
  getColumnList()
  getList()
})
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
      background: #fff;
      //   background: #3f444d;
      box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
        4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
        -4px -4px 10px 0px rgba(59, 68, 81, 0.5), 6px 6px 10px 0px rgba(0, 0, 0, 0.5);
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
      // box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
      //   4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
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
    // box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
    //   4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
    border: none !important;
  }
  /* 单选按钮样式 */
  :deep(.el-radio-group) {
    .el-radio {
      margin-right: 15px;
      margin-bottom: 8px;

      .el-radio__label {
        color: #000;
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
    -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75), 2px 2px 4px 0px rgba(0, 0, 0, 0.75);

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
  box-shadow: -6px -6px 18px 0 rgba(59, 68, 81, 0.75), 4px 4px 18px 0 rgba(0, 0, 0, 0.75);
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
      -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75), 2px 2px 4px 0px rgba(0, 0, 0, 0.75);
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
  width: 355px;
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

// :deep(.el-form-item) {
//   margin-bottom: 15px;

//   .el-form-item__label {
//     color: #333;
//     font-weight: 500;
//     font-size: 13px;
//   }

//   .el-input__wrapper,
//   .el-textarea__wrapper {
//     background-color: #fcfefd !important;
//     border-radius: 8px !important;
//     box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
//       4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
//     border: none !important;
//   }

//   .el-input__inner,
//   .el-textarea__inner {
//     color: #3f444d !important;
//   }
// }
// :deep(.el-textarea) {
//   background-color: #fcfefd !important;
//   border-radius: 8px !important;
//   box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
//     4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
//   border: none !important;
// }
// /* 单选按钮样式 */
// :deep(.el-radio-group) {
//   .el-radio {
//     margin-right: 15px;
//     margin-bottom: 8px;

//     .el-radio__label {
//       color: #ffffff;
//       font-size: 13px;
//     }

//     .el-radio__inner {
//       width: 16px !important;
//       height: 16px !important;
//       border-radius: 4px !important;
//       background: #fcfefd !important;
//       border-color: transparent !important;
//       box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
//         -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
//     }

//     &.is-checked .el-radio__inner {
//       background-color: #00558d !important;
//     }
//   }
// }

  .hfno-repair {
    color: #ff4d4f;
  }
</style>
