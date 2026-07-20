<template>
  <div class="app-container">
    <div class="header-style mt5">
      <div class="inner-card">
        <div class="icon-container">
          <div class="icon-item">
            <img src="@/assets/left_icons/file.svg" alt="File" @click="saveRow" />
          </div>
          <div class="icon-item">
            <img
              src="@/assets/header_icons/refresh.svg"
              alt="refresh"
              @click="refreshTable"
            />
          </div>
        </div>
      </div>
      <div class="search">
        <el-input
          v-model="searchValue"
          :placeholder="searchPlaceholder"
          class="search-input"
          clearable
          @keyup.enter="handleSearch"
          @clear="handleClear"
        >
          <template #prefix>
            <el-icon class="search-icon">
              <search />
            </el-icon>
          </template>
        </el-input>
        <div
          class="btn-style"
          style="width: 90px; margin-left: 10px"
          @click="handleSearch"
        >
          搜索
        </div>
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
        <div class="table-container" ref="tableContainerRef" @scroll="handleTableScroll">
          <!--上面表格-->
          <CustomTable
            ref="customTableRef"
            :data="tableData"
            :columns="tableColumns"
            :loading="loading"
            height="365px"
            :showSelection="false"
            :showSearchIcons="false"
            :showTotalCount="false"
            @row-click="handleRowClick"
          >
            <template #LH="{ row }">
              <span class="underline">{{ row.LH }}</span>
            </template>
            <template #status="{ row }">
              <span
                v-if="row.status == 1"
                class="exception"
                style="border: 1px solid #b7eb8f; background: #f6ffed; color: #52c41a"
                >已处理
              </span>
              <span
                v-if="row.status == 2"
                class="exception"
                style="border: 1px solid #ffd591; background: #fff7e6; color: #fa8c16"
                >待处理</span
              >
              <span
                v-if="row.status == 3"
                class="exception"
                style="border: 1px solid #91d5ff; background: #e6f7ff; color: #1398ea"
                >进行中</span
              >
              <span
                v-if="row.status == 4"
                class="exception"
                style="border: 1px solid #ffa39e; background: #fff1f0; color: #f5222d"
                >异常</span
              >
            </template>
          </CustomTable>

          <!-- 底部加载中状态 -->
          <div class="loading-more" v-show="isLoading">
            <span class="loading-icon"></span>
            <span>{{ $t("common.loading") }}</span>
          </div>
        </div>

        <!--下方tab切换-->
        <div
          style="display: flex; align-items: center; margin-bottom: 4px; margin-top: 10px"
        >
          <div
            v-for="item in tabListBottom"
            :key="item.value"
            class="tab-item"
            :class="{ active: activeTabBottom === item.value }"
            @click="changeActiveTabBottom(item.value)"
          >
            {{ item.name }}
          </div>
        </div>

        <!--下方表格-->
        <CustomTable
          ref="customTableRef"
          :data="tableData1"
          :columns="tableColumns1"
          :loading="loading"
          height="calc(100vh - 610px)"
          :showSelection="false"
          :showSearchIcons="false"
          :showTotalCount="false"
          class="bottom-table"
        >
          <template #preheatingTemperature="{ row }">
            <el-input
              v-model="row.preheatingTemperature"
              @update:model-value="
                value => recordEditedRow(row, 'preheatingTemperature', value)
              "
            ></el-input>
          </template>
          <template #interpassTemperature="{ row }">
            <el-input
              v-model="row.interpassTemperature"
              @update:model-value="
                value => recordEditedRow(row, 'interpassTemperature', value)
              "
            ></el-input>
          </template>
          <template #current="{ row }">
            <el-input
              v-model="row.current"
              @update:model-value="value => recordEditedRow(row, 'current', value)"
            ></el-input>
          </template>
          <template #voltage="{ row }">
            <el-input
              v-model="row.voltage"
              @update:model-value="value => recordEditedRow(row, 'voltage', value)"
            ></el-input>
          </template>

          <template #log="{ row }">
            <div>
              <el-button type="primary" @click="logViewList(row)">日志</el-button>
            </div>
          </template>
          <template #status="{ row }">
            <span
              v-if="row.status === '1'"
              class="exception"
              style="border: 1px solid #b7eb8f; background: #f6ffed; color: #52c41a"
              >已完成
            </span>
            <span
              v-if="row.status === '2'"
              class="exception"
              style="border: 1px solid #ffd591; background: #fff7e6; color: #fa8c16"
              >未开始</span
            >
            <span
              v-if="row.status === '3'"
              class="exception"
              style="border: 1px solid #91d5ff; background: #e6f7ff; color: #1398ea"
              >进行中</span
            >
            <span
              v-if="row.status === '4'"
              class="exception"
              style="border: 1px solid #ffa39e; background: #fff1f0; color: #f5222d"
              >异常</span
            >
          </template>
          <template #url="{ row }">
            <el-image
              v-if="row.firstImg"
              style="width: 30px; height: 30px"
              :src="row.firstImg"
              :preview-src-list="row.url"
              show-progress
              fit="cover"
            />
          </template>
        </CustomTable>
      </template>

      <!-- 右侧面板内容 -->
      <!-- <template #right-panel>
        <div class="right-content"></div>
      </template> -->
    </GridLayout>

    <!-- 进度条 -->
    <ProgressBar ref="progressBar" />
    <logView ref="logRef" :row="selectRow"></logView>
  </div>
</template>

<script setup name="Notice">
import {
  listNotice,
  getNotice,
  delNotice,
  addNotice,
  updateNotice,
} from "@/api/system/notice"

//引入接口
import {
  GYHJXM011_G01_Get,
  GYHJXM011_G02_Get,
  GYHJXM011_G03_Post,
  GYHJXM011_G09_Get,
} from "@/api/GYHJZC006/index.js"

// 引入进度条组件
import ProgressBar from "@/components/ProgressBar/index.vue"
// 引入自定义表格组件
// import CustomTable from "@/components/CustomTable/index.vue";
import CustomTable from "@/components/CustomTableE/index.vue"
import CustomTableE from "@/views/taskExecution/reportingWorkInspection/CustomTable.vue"
import GridLayout from "@/components/GridLayout/index.vue"

import logView from "./logView.vue"
import useUserStore from "@/store/modules/user"
const userStore = useUserStore()

const logRef = ref(null)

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
// 当前搜索文本
const currentSearchText = ref("")
const searchValue = ref("")
const searchPlaceholder = ref("请输入令号")
import { useI18n } from "vue-i18n"
const { t } = useI18n()

const open = ref(false)
const loading = ref(false)
const ids = ref([])
const title = ref("")

// 组件引用
const customTableRef = ref(null)

const gridLayoutRef = ref(null)

const isAddMode = ref(false)
const showRightPanel = ref(false)
const showGridIcon = ref(false)
const currentRoleId = ref(null)
const selectedRows = ref([])
const currentRowIndex = ref(-1)
const isLoading = ref(false)
const hasMoreData = ref(true)

const activeTab = ref("0")

const activeTabBottom = ref("0")
const tabListBottom = ref([
  {
    name: "施焊记录",
    value: "0",
  },
])

const changeActiveTab = tab => {
  activeTab.value = tab
  queryParams.value.pageNum = 1
  //   hasMoreData.value = true;
  // if (activeTab.value == 0) {
  //   checkRow.value = tableData.value[0];
  // }
  // getList();
}
const changeActiveTabBottom = tab => {
  activeTabBottom.value = tab
}

const data = reactive({
  form: {},
  queryParams: {
    pageNum: 1,
    pageSize: 500,
    searchValue: "",
  },
  rules: {
    noticeTitle: [{ required: true, message: "公告标题不能为空", trigger: "blur" }],
    noticeType: [{ required: true, message: "公告类型不能为空", trigger: "change" }],
  },
})

// 列插槽
const columnSlotMap = {
  preheatingTemperature: "preheatingTemperature",
  interpassTemperature: "interpassTemperature",
  current: "current",
  voltage: "voltage",
  status: "status",
  log: "log",
  url: "url",
}

// 上方数据状态
const tableData = ref([])
const originalTableData = ref([])

// tableData1
const tableData1 = ref([])
const originalTableData1 = ref([])
const editedRow = ref({})
const recordEditedRow = (row, field, value) => {
  row[field] = value
  editedRow.value = { ...row }
}

const getLHText = (row, fallback = "") =>
  String(row?.LH ?? row?.lh ?? fallback ?? "").trim()

const filterRowsByLH = (rows, keyword, fallback = "") => {
  const searchText = String(keyword || "").trim()
  if (!searchText) return rows
  return rows.filter(row => getLHText(row, fallback).includes(searchText))
}

// 国标表格列配置
const tableColumns = ref([])
// 美标表格列配置
const tableColumns1 = ref([])
const currentData = ref(null)
const { queryParams, form, rules } = toRefs(data)

/** 查询列表 */
async function getList() {
  loading.value = true
  let params = {
    userId: userStore.id, //用户id
    companyId: userStore.companyId, // 公司id
    deptId: userStore.deptId, // 部门id
  }
  let res = await GYHJXM011_G01_Get(params)
  if (res.code == 200) {
    loading.value = false
    originalTableData.value = res.data || []
    tableData.value = filterRowsByLH(originalTableData.value, searchValue.value)

    nextTick(() => {
      if (
        tableData.value.length &&
        customTableRef.value &&
        customTableRef.value.getTableRef
      ) {
        // 使用表格的 setCurrentRow 方法设置第一行为当前行
        const tableInstance = customTableRef.value.getTableRef()
        if (tableInstance) {
          tableInstance.setCurrentRow(tableData.value[0])
          currentData.value = tableData.value[0]
          // 获取焊缝下的--任务信息
          weldingRecord()
        }
      } else if (!tableData.value.length) {
        currentData.value = null
        tableData1.value = []
        originalTableData1.value = []
      }
    })
  }
}

const weldingRecord = async () => {
  if (!currentData.value) {
    tableData1.value = []
    originalTableData1.value = []
    return
  }
  let params = {
    userId: userStore.id, //用户id
    companyId: userStore.companyId, // 公司id
    deptId: userStore.deptId, // 部门id
    welder: currentData.value.welder, //  焊工
    recordTime: currentData.value.recordTime, //  记录时间
    LH: currentData.value.LH, //       令号
    hanfeng: currentData.value.hanfeng, //   接头编号
  }
  let res = await GYHJXM011_G02_Get(params)
  if (res.code == 200) {
    if (res.data?.length) {
      res.data.forEach(item => {
        if (item?.url?.length) {
          item.url = item.url.map(item2 => {
            return import.meta.env.VITE_APP_BASE_API + item2
          })
          item.firstImg = item.url[0]
        }
      })
    }
    originalTableData1.value = res.data || []
    tableData1.value = filterRowsByLH(
      originalTableData1.value,
      searchValue.value,
      currentData.value?.LH,
    )
    editedRow.value = {}
  }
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
  // if (!showRightPanel.value && gridLayoutRef.value) {
  //   gridLayoutRef.value.toggleRightPanel();
  // }
}

/**修改按钮操作 */
function handleUpdate(row) {
  reset()
  const noticeId = row.noticeId || ids.value
  getNotice(noticeId).then(response => {
    form.value = response.data
    open.value = true
    title.value = "修改公告"
  })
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

/** 删除按钮操作 */
function handleDelete(row) {
  //   const noticeIds = row.noticeId || ids.value;
  // 检查是否有选中的行
  if (selectedRows.value.length === 0) {
    ElMessage.warning("无选中数据")
    return
  }

  // 获取选中行的roleId数组
  const noticeIds = selectedRows.value.map(row => row.noticeId)
  proxy.$modal
    .confirm("是否确认删除数据项？")
    .then(function () {
      return delNotice({ noticeIds: noticeIds })
    })
    .then(() => {
      getList()
      proxy.$modal.msgSuccess("删除成功")
      // 重置选中状态
      selectedRows.value = []

      // 重置表格组件的选中状态
      if (customTableRef.value) {
        customTableRef.value.clearSelection()
      }
    })
    .catch(() => {})
}

// 处理搜索
const handleSearch = async () => {
  currentSearchText.value = String(searchValue.value || "").trim()
  queryParams.value.searchValue = currentSearchText.value
  queryParams.value.pageNum = 1
  hasMoreData.value = true

  tableData.value = filterRowsByLH(originalTableData.value, currentSearchText.value)
  const firstMatchedRow = tableData.value[0]
  currentData.value = firstMatchedRow || null

  if (firstMatchedRow) {
    await weldingRecord()
    return
  }

  tableData1.value = []
  originalTableData1.value = []
}

// 处理清空
const handleClear = async () => {
  searchValue.value = ""
  currentSearchText.value = ""
  queryParams.value.pageNum = 1
  queryParams.value.searchValue = ""
  hasMoreData.value = true
  tableData.value = originalTableData.value
  currentData.value = tableData.value[0] || null

  if (currentData.value) {
    await weldingRecord()
    return
  }

  tableData1.value = []
  originalTableData1.value = []
}

// 修改handleRowClick方法，初始化权限数据
const handleRowClick = (row, rowIndex) => {
  currentData.value = row
  isAddMode.value = false
  currentRowIndex.value = rowIndex
  currentRoleId.value = row.roleId

  // 使用深拷贝确保数据独立性
  //   roleDetail.value = JSON.parse(JSON.stringify(row));
  form.value = {
    ...JSON.parse(JSON.stringify(row)),
  }

  weldingRecord()

  // if (!showRightPanel.value && gridLayoutRef.value) {
  //   gridLayoutRef.value.toggleRightPanel();
  // }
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
  if (showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }
  isAddMode.value = false
  getList()
}

// 日志点击
const selectRow = ref({})
const logViewList = row => {
  selectRow.value = row
  logRef.value.open()
}

async function saveRow() {
  await nextTick()
  let params = {
    ...editedRow.value,
    userId: userStore.id, //用户id
    companyId: userStore.companyId, // 公司id
    deptId: userStore.deptId, // 部门id
  }
  console.log(params, "pppppppp")

  const res = await GYHJXM011_G03_Post(params)
  if (res.code == 200) {
    proxy.$modal.msgSuccess("保存成功")
  }
}
function refreshTable() {
  getList()
  weldingRecord()
}

async function getTableColumns() {
  const res1 = await GYHJXM011_G09_Get({
    billName: "焊工记录",
  })
  if (res1.code == 200) {
    if (res1?.data?.length) {
      res1.data.forEach(item => {
        item.slot = columnSlotMap[item.columnCode]
      })
    }
    tableColumns.value = res1.data
  }
  const res2 = await GYHJXM011_G09_Get({
    billName: "施焊记录",
  })
  if (res2.code == 200) {
    if (res2?.data?.length) {
      res2.data.forEach(item => {
        item.slot = columnSlotMap[item.columnCode]
      })
    }
    tableColumns1.value = res2.data
  }
}

// 生命周期钩子
onMounted(() => {
  getTableColumns()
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
        pointer-events: none;
        /* 禁用鼠标事件 */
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
      // background: #3f444d;
      box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
        4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
        -4px -4px 10px 0px rgba(59, 68, 81, 0.5), 6px 6px 10px 0px rgba(0, 0, 0, 0.5);
      padding: 15px;
      overflow: auto;
      color: #333;
      background-color: #ffffff;

      &::-webkit-scrollbar {
        display: none;
        /* 隐藏滚动条 */
        width: 0 !important;
        /* 确保没有滚动条宽度 */
      }

      /* 隐藏 Firefox 浏览器的滚动条 */
      scrollbar-width: none;
      /* Firefox */

      /* 隐藏 IE/Edge 浏览器的滚动条 */
      -ms-overflow-style: none;
      /* IE and Edge */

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
        scrollbar-width: none;
        /* Firefox */
        -ms-overflow-style: none;
        /* IE/Edge */
        max-height: calc(100vh - 235px);
        /* 限制最大高度，防止内容溢出 */

        &::-webkit-scrollbar {
          display: none;
          /* Chrome/Safari/Opera */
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

  .bottom-table {
    :deep(.el-input) {
      .el-input__wrapper {
        box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
          2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset !important;
        border: none !important;
        border-radius: 4px;
        background-color: #f0f0f3;
      }
    }
  }
}

.table-scroll-area {
  flex: 1;
  min-height: 0;
  overflow: auto;
  scrollbar-width: none;
  /* Firefox */
  -ms-overflow-style: none;
  /* IE/Edge */
}

.table-scroll-area::-webkit-scrollbar {
  display: none;
  /* Chrome/Safari/Opera */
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
  border-radius: 8px 8px 0 0;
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
</style>
