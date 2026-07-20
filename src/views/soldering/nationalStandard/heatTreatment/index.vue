<template>
  <div class="app-container">
    <div class="header-style mt5">
      <div class="inner-card">
        <div class="icon-container">
          <div class="icon-item" @click="handleIconClick('add')">
            <img src="@/assets/left_icons/add.svg" alt="Add" title="新增" />
          </div>
          <div class="icon-item" @click="handleIconClick('file')">
            <img src="@/assets/left_icons/file.svg" alt="Save" title="保存" />
          </div>
          <div class="icon-item" @click="handleIconClick('delete')">
            <img src="@/assets/left_icons/delete.svg" alt="Delete" title="删除" />
          </div>
          <div class="icon-item" @click="handleIconClick('refresh')">
            <img src="@/assets/header_icons/refresh.svg" alt="Add" title="刷新" />
          </div>
          <div class="icon-item" @click="handleIconClick('submitReview')">
            <img src="@/assets/header_icons/review.svg" alt="Review" title="提交审批" />
          </div>
          <div class="icon-item" @click="handleIconClick('review')">
            <img src="@/assets/header_icons/review.svg" alt="Review" title="审批" />
          </div>
          <div class="icon-item" @click="handleIconClick('reject')">
            <img src="@/assets/header_icons/reject.svg" alt="Reject" title="驳回" />
          </div>
          <div class="icon-item" @click="handleIconClick('export')">
            <img src="@/assets/header_icons/export.svg" alt="Add" title="导出" />
          </div>
          <div v-if="activeCpBz == '国标'" class="icon-item" @click="printGBReport">
            <img src="@/assets/header_icons/print.svg" alt="print" title="打印" />
          </div>
          <div v-else class="icon-item" v-print="printObj">
            <img src="@/assets/header_icons/print.svg" alt="print" title="打印" />
          </div>
          <div class="icon-item" @click="handleIconClick('update')">
            <img src="@/assets/header_icons/update.svg" alt="update" title="升级" />
          </div>
        </div>
      </div>

      <div class="search">
        <el-input
          v-model="currentSearchText"
          maxlength="200"
          class="search-input"
          clearable
        >
          <template #prefix>
            <el-icon class="search-icon"><search /></el-icon>
          </template>
        </el-input>
        <div
          class="btn-style"
          style="width: 95px; margin-left: 10px"
          @click="handleQuery"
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
      :defaultRightPanelWidth="49"
      storageKey="heatTreatmentRightPanelWidth"
      @panel-toggle="handlePanelToggle"
    >
      <!-- 左侧面板内容 -->
      <template #left-panel>
        <!-- 自定义表格 -->
        <div class="table-container" ref="tableContainerRef" @scroll="handleTableScroll">
          <!--国标-->
          <CustomTableE
            ref="customTableRef"
            table-key="examination"
            :data="tableData"
            :columns="tableColumns"
            :loading="loading"
            height="100%"
            :showSelection="false"
            :showSearchIcons="false"
            :showTotalCount="false"
            :showSelectionColumn="false"
            @selection-change="handleSelectionChange"
            @column-change="handleColumnChange"
            @row-click="handleRowClick"
            @cell-update="handleCellUpdate"
            @sort-change="handleSortChange"
          >
            <template #seamStatus="{ row }">
              <!-- 0:编辑, 1:待审核, 2:已通过, 3:已驳回 -->
              <el-tag v-if="row.seamStatus == 0" type="info">编辑</el-tag>
              <el-tag v-if="row.seamStatus == 1" type="warning">待审核</el-tag>
              <el-tag v-else-if="row.seamStatus == 2" type="success">已通过</el-tag>
              <el-tag v-else-if="row.seamStatus == 3" type="danger">已驳回</el-tag>
            </template>
            <template #operation="{ row }">
              <el-button type="primary" size="small" @click.stop="handleViewClick(row)"
                >查看历史版本</el-button
              >
            </template>
          </CustomTableE>
        </div>
      </template>

      <!-- 右侧面板内容 -->
      <template #right-panel>
        <div id="heatTreatmentPrintArea" class="report">
          <Report
            v-if="activeCpBz == '国标'"
            ref="GBReportRef"
            :isAddMode="isAddMode"
            :cpBz="activeCpBz"
            :documentNo="documentNo"
            :detail="currentRow"
            :LH="LH"
            :editable="canEditReport"
            @created="getList"
          ></Report>
          <ReportUS
            v-else
            ref="USReportRef"
            :isAddMode="isAddMode"
            :cpBz="activeCpBz"
            :documentNo="documentNo"
            :detail="currentRow"
            :LH="LH"
            :editable="canEditReport"
            @created="getList"
          ></ReportUS>
        </div>
      </template>
    </GridLayout>

    <!-- 选择审核人弹窗 -->
    <el-dialog
      title="选择审核人"
      style="backdrop-filter: blur(10px)"
      v-model="selectUserVisible"
      width="800px"
      top="5vh"
      append-to-body
    >
      <el-form
        :model="userQueryParams"
        ref="userQueryRef"
        :inline="true"
        class="user-search-form"
      >
        <el-form-item label="用户名称" prop="userName">
          <el-input
            v-model="userQueryParams.userName"
            placeholder="请输入用户名称"
            clearable
            style="width: 180px"
            @keyup.enter="handleUserQuery"
          />
        </el-form-item>
        <el-form-item label="手机号码" prop="phonenumber">
          <el-input
            v-model="userQueryParams.phonenumber"
            placeholder="请输入手机号码"
            clearable
            style="width: 180px"
            @keyup.enter="handleUserQuery"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" icon="Search" @click="handleUserQuery"
            >搜索</el-button
          >
          <el-button icon="Refresh" @click="resetUserQuery">重置</el-button>
        </el-form-item>
      </el-form>
      <el-row>
        <el-table
          @row-click="clickUserRow"
          ref="userTableRef"
          :data="userList"
          height="260px"
          class="user-table"
          highlight-current-row
        >
          <el-table-column type="index" width="55" label="序号"></el-table-column>
          <el-table-column
            label="用户名称"
            prop="userName"
            :show-overflow-tooltip="true"
          />
          <el-table-column
            label="用户昵称"
            prop="nickName"
            :show-overflow-tooltip="true"
          />
          <el-table-column
            label="部门"
            prop="dept.deptName"
            :show-overflow-tooltip="true"
          />
          <el-table-column
            label="手机号码"
            prop="phonenumber"
            :show-overflow-tooltip="true"
          />
          <el-table-column label="选择" width="80" align="center">
            <template #default="{ row }">
              <el-radio
                :model-value="selectedUser?.userId"
                :label="row.userId"
                @change="selectUserRow(row)"
              >
                <span></span>
              </el-radio>
            </template>
          </el-table-column>
        </el-table>
        <pagination
          v-show="userTotal > 0"
          :total="userTotal"
          v-model:page="userQueryParams.pageNum"
          v-model:limit="userQueryParams.pageSize"
          @pagination="getUserList"
        />
      </el-row>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="handleSelectUser">确 定</el-button>
          <el-button @click="selectUserVisible = false">取 消</el-button>
        </div>
      </template>
    </el-dialog>

    <!-- 选择标准体系弹窗 -->
    <!-- <el-dialog
      title="选择标准体系"
      style="backdrop-filter: blur(10px)"
      v-model="baseVisible"
      width="800px"
      top="5vh"
      append-to-body
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :show-close="false"
    >
      <div style="padding: 10px 0">
        <el-radio-group v-model="selectedType" style="display: flex; gap: 12px">
          <el-radio v-for="(item, i) in bztxOptions" :key="i" :value="item.name">{{
            item.name
          }}</el-radio>
        </el-radio-group>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="handleConfirmBase">确 定</el-button>
        </div>
      </template>
    </el-dialog> -->

    <!-- 历史版本数据弹窗 -->
    <el-dialog
      v-model="historyVisible"
      title="历史版本"
      style="backdrop-filter: blur(10px)"
      width="800px"
      top="5vh"
      append-to-body
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <div style="height: 500px; padding: 10px 0">
        <CustomTableE
          table-key="heatTreatmentHistory"
          :data="historyData"
          :columns="historyTableColumns"
          :loading="historyLoading"
          height="100%"
          table-layout="fixed"
          :showSelection="false"
          :showSearchIcons="false"
          :showTotalCount="false"
          :showSelectionColumn="false"
        >
          <template #seamStatus="{ row }">
            <el-tag v-if="row.seamStatus == 0" type="info">编辑</el-tag>
            <el-tag v-else-if="row.seamStatus == 1" type="warning">待审核</el-tag>
            <el-tag v-else-if="row.seamStatus == 2" type="success">已通过</el-tag>
            <el-tag v-else-if="row.seamStatus == 3" type="danger">已驳回</el-tag>
          </template>
        </CustomTableE>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="historyVisible = false">关 闭</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 进度条 -->
    <ProgressBar ref="progressBar" />
  </div>
</template>

<script setup name="heatTreatment">
import { ElMessage } from "element-plus"
import {
  GYHJXM006_G01_get,
  GYHJXM006_G04_post,
  GYHJXM006_G05_get,
  GYHJXM006_G06_get,
  GYHJXM006_G07_post,
  GYHJXM006_G08_post,
  GYHJXM006_G09_post,
  GYHJXM006_G10_get,
  GYHJXM006_G11_post,
  GYHJXM006_G12_get,
  GYHJXM006_G14_get,
} from "@/api/GYHJXM006"
import { getDictType } from "@/api/xm002"
//用户列表
import { listUser } from "@/api/system/user"
// 引入进度条组件
import ProgressBar from "@/components/ProgressBar/index.vue"
// 引入自定义表格组件
// import CustomTable from "@/components/CustomTable/index.vue";
import CustomTableE from "@/components/CustomTableE/index.vue"
import Report from "./component/Report.vue"
import ReportUS from "./component/ReportUS.vue"
import GridLayout from "@/components/GridLayout/index.vue"

const { proxy } = getCurrentInstance()
// const baseVisible = ref(false) // 添加标准体系弹窗显示变量
const selectedType = ref("") // 当前选择标准体系
// 选择审核人相关变量
const selectUserVisible = ref(false)
const userList = ref([])
const userTotal = ref(0)
const selectedUser = ref(null) // 改为单个用户对象
const userTableRef = ref(null)
const userQueryParams = reactive({
  pageNum: 1,
  pageSize: 10,
  userName: undefined,
  phonenumber: undefined,
})

// 当前搜索文本
const currentSearchText = ref("")
import { useI18n } from "vue-i18n"
const { t } = useI18n()
import { useRoute } from "vue-router"
const route = useRoute()

// 打印当前已渲染的国标 Report 或其他标准 ReportUS。
const printObj = {
  id: "heatTreatmentPrintArea",
  popTitle: "&nbsp",
}

const LH = ref("")
const open = ref(false)
const loading = ref(false)
const ids = ref([])
const title = ref("")
const documentNo = ref("") // 热处理编号

// 组件引用
const customTableRef = ref(null)
const gridLayoutRef = ref(null)

const isAddMode = ref(false)
const showRightPanel = ref(false)
const showGridIcon = ref(true)
const selectedRows = ref([])
const hasMoreData = ref(true)
const currentRow = ref(null)
const activeCpBz = computed(() =>
  isAddMode.value ? selectedType.value : currentRow.value?.cpBz || "",
)

// 未审核状态或审核状态审核人具备编辑权限。
const canEditReport = computed(() => {
  if (isAddMode.value) return true
  return (
    String(currentRow.value?.seamStatus ?? "") === "0" ||
    String(currentRow.value?.seamStatus ?? "") === "1"
  )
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

// 数据状态
const tableData = ref([])

// 表格列配置
const tableColumns = ref([])

const { queryParams, form, rules } = toRefs(data)

/** 查询列表 */
async function getList() {
  if (!LH.value) return
  loading.value = true
  const res = await GYHJXM006_G14_get({
    LH: LH.value,
  })
  if (res.code == 200) {
    selectedType.value = res.data
  }

  GYHJXM006_G05_get({
    LH: LH.value,
    searchValue: currentSearchText.value,
  }).then(response => {
    tableData.value = response.data || []
    loading.value = false
  })
}

/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value.pageNum = 1
  getList()
}

/** 新增按钮操作 */
async function handleAdd() {
  if (!selectedType.value) {
    ElMessage.warning("请选择标准体系")
    return
  }

  await getDocumentNo(selectedType.value, 0)
  // baseVisible.value = false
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

// 确定选择标准体系
const handleConfirmBase = async () => {
  if (!selectedType.value) {
    ElMessage.warning("请选择标准体系")
    return
  }

  await getDocumentNo(selectedType.value, 0)
  // baseVisible.value = false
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

/**
 * 处理右侧面板切换，非新增模式下必须先选中表格行。
 */
const handlePanelToggle = isOpen => {
  if (isOpen && !isAddMode.value && !currentRow.value) {
    if (gridLayoutRef.value) {
      gridLayoutRef.value.toggleRightPanel()
    } else {
      showRightPanel.value = false
    }

    ElMessage.warning("请先选择表格中的行数据")

    return
  }

  showRightPanel.value = isOpen

  // 如果关闭右侧面板，重置新增模式
  if (!isOpen) {
    isAddMode.value = false
  }

  // 如果打开右侧面板且不是新增模式，才加载数据
  if (isOpen && !isAddMode.value) {
  }
}
// 处理表格选择变化
const handleSelectionChange = selection => {
  console.log("选中行:", selection)
  selectedRows.value = selection
}

/** 提交按钮 */
const GBReportRef = ref(null)
const USReportRef = ref(null)

/**
 * 调用国标 Report 自带的独立打印方法。
 */
function printGBReport() {
  GBReportRef.value?.printReport()
}

const submitForm = async () => {
  if (!canEditReport.value) {
    ElMessage.warning("当前状态不允许编辑")
    return
  }

  if (activeCpBz.value == "国标") {
    GBReportRef.value.submitForm()
  } else {
    USReportRef.value.submitForm()
  }
}

/** 升级按钮操作 */
const handleUpgrade = async () => {
  if (isAddMode.value || !currentRow.value) {
    ElMessage.warning("请选择需要升级的数据")
    return
  }

  // 已审核状态下激活此功能  0:草稿, 1:待审核, 2:已通过, 3:已驳回
  if (currentRow.value.seamStatus != 2) {
    ElMessage.warning("当前状态不支持升级操作")
    return
  }

  const res = await GYHJXM006_G09_post({
    lh: currentRow.value.lh,
    documentNo: currentRow.value.documentNo,
    seamStatus: currentRow.value.seamStatus,
    revNo: currentRow.value.revNo,
  })
  if (res.code == 200) {
    const upgradedRow = res.data
    const rowIndex = tableData.value.indexOf(currentRow.value)
    if (rowIndex !== -1) {
      tableData.value.splice(rowIndex, 1, upgradedRow)
    }
    currentRow.value = upgradedRow
    ElMessage.success("升级成功")
  }
}

/** 审核按钮操作 */
const handleReview = async () => {
  if (isAddMode.value || !currentRow.value) {
    ElMessage.warning("请选择需要审核的数据")
    return
  }

  const userId = localStorage.getItem("userId")
  if (!userId) {
    ElMessage.warning("未获取到当前用户")
    return
  }

  const res = await GYHJXM006_G08_post({
    lh: currentRow.value.lh,
    documentNo: currentRow.value.documentNo,
    seamStatus: currentRow.value.seamStatus,
    revNo: currentRow.value.revNo,
    checker: userId,
  })
  if (res.code == 200) {
    const approvedRow = res.data
    const rowIndex = tableData.value.indexOf(currentRow.value)
    if (rowIndex !== -1) {
      tableData.value.splice(rowIndex, 1, approvedRow)
    }
    currentRow.value = approvedRow
    ElMessage.success("审核成功")
  }
}

const findTableRowIndex = row => {
  if (!row) return -1

  const matchedIndex = tableData.value.findIndex(
    item =>
      item.lh == row.lh && item.documentNo == row.documentNo && item.revNo == row.revNo,
  )

  return matchedIndex !== -1 ? matchedIndex : tableData.value.indexOf(row)
}

/** 驳回按钮操作 */
const handleReject = async () => {
  if (isAddMode.value || !currentRow.value) {
    ElMessage.warning("请选择需要驳回的数据")
    return
  }

  const seamStatus = String(currentRow.value.seamStatus ?? "")
  if (seamStatus === "0" || seamStatus === "3") {
    ElMessage.warning("当前状态不支持驳回操作")
    return
  }

  const userId = localStorage.getItem("userId")
  if (!userId) {
    ElMessage.warning("未获取到当前用户")
    return
  }

  const res = await GYHJXM006_G11_post({
    lh: currentRow.value.lh,
    documentNo: currentRow.value.documentNo,
    seamStatus: currentRow.value.seamStatus,
    revNo: currentRow.value.revNo,
    checker: userId,
  })

  if (res.code == 200) {
    const rejectedRow = res.data
    const rowIndex = findTableRowIndex(currentRow.value)
    if (rowIndex !== -1 && rejectedRow) {
      tableData.value.splice(rowIndex, 1, rejectedRow)
      currentRow.value = rejectedRow
    }
    ElMessage.success("驳回成功")
  }
}

/** 删除按钮操作 */
function handleDelete() {
  if (isAddMode.value || !currentRow.value) {
    ElMessage.warning("请选择需要删除的数据")
    return
  }

  const userId = localStorage.getItem("userId")
  if (!userId) {
    ElMessage.warning("未获取到当前用户")
    return
  }

  proxy.$modal
    .confirm("是否确认删除数据项？")
    .then(async () => {
      const res = await GYHJXM006_G04_post({
        lh: currentRow.value.lh,
        documentNo: currentRow.value.documentNo,
        revNo: currentRow.value.revNo,
        companyId: currentRow.value.companyId,
        userId,
      })
      if (res.code == 200) {
        const rowIndex = tableData.value.indexOf(currentRow.value)
        if (rowIndex !== -1) {
          tableData.value.splice(rowIndex, 1)
        }
        currentRow.value = null
        isAddMode.value = false
        ElMessage.success("删除成功")
      } else {
        ElMessage.warning(res.msg || "删除失败")
      }
    })
    .catch(() => {})
}

// 处理搜索
const handleSearch = value => {
  currentSearchText.value = value || ""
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

// 修改handleRowClick方法，初始化权限数据
const handleRowClick = (row, rowIndex) => {
  currentRow.value = row
  isAddMode.value = false

  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }
}

// 历史版本弹窗是否显示。
const historyVisible = ref(false)
// 历史版本表格加载状态。
const historyLoading = ref(false)
// 当前记录对应的历史版本数据。
const historyData = ref([])
// 历史表格沿用主表列配置，但不再显示“查看历史版本”操作列。
const historyTableColumns = [
  {
    columnUserId: 20644,
    companyId: "000000004",
    columnId: 1201,
    billName: "热处理工艺",
    tableName: "VD_HEAT_TREATMENT",
    columnCode: "documentNo",
    columnName: "热处理编号",
    columnNameEn: "DOCUMENT_NO",
    columnDesc: "热处理编号",
    columnOrderBy: 1,
    columnWidth: 200,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnIsOrdery: 0,
    columnIsQuery: 0,
    updateId: 1,
    fieldCode: "DOCUMENT_NO",
    isRequired: "0",
    isDataSource: null,
    isInputbox: "0",
    rexFomart: null,
    isKey: "0",
    deleteCheckSql: null,
    dataSource: "1",
    sortOrder: null,
    sortType: null,
    columnType: "NVARCHAR",
    columnValue: null,
    slot: null,
  },
  {
    columnUserId: 20645,
    companyId: "000000004",
    columnId: 1202,
    billName: "热处理工艺",
    tableName: "VD_HEAT_TREATMENT",
    columnCode: "revNo",
    columnName: "版本号",
    columnNameEn: "REV_NO",
    columnDesc: "版本号",
    columnOrderBy: 2,
    columnWidth: 110,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnIsOrdery: 0,
    columnIsQuery: 0,
    updateId: 1,
    fieldCode: "REV_NO",
    isRequired: "0",
    isDataSource: null,
    isInputbox: "0",
    rexFomart: null,
    isKey: "0",
    deleteCheckSql: null,
    dataSource: "1",
    sortOrder: null,
    sortType: null,
    columnType: "NVARCHAR",
    columnValue: null,
    slot: null,
  },
  {
    columnUserId: 20646,
    companyId: "000000004",
    columnId: 1203,
    billName: "热处理工艺",
    tableName: "VD_HEAT_TREATMENT",
    columnCode: "seamStatus",
    columnName: "热处理工艺状态",
    columnNameEn: "SEAM_STATUS",
    columnDesc: "热处理工艺状态",
    columnOrderBy: 3,
    columnWidth: 160,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnIsOrdery: 0,
    columnIsQuery: 0,
    updateId: 1,
    fieldCode: "SEAM_STATUS",
    isRequired: "0",
    isDataSource: null,
    isInputbox: "0",
    rexFomart: null,
    isKey: "0",
    deleteCheckSql: null,
    dataSource: "1",
    sortOrder: null,
    sortType: null,
    columnType: "NVARCHAR",
    columnValue: null,
    slot: "seamStatus",
  },
  {
    columnUserId: 20647,
    companyId: "000000004",
    columnId: 1204,
    billName: "热处理工艺",
    tableName: "VD_HEAT_TREATMENT",
    columnCode: "createBy",
    columnName: "编制人",
    columnNameEn: "CREATE_BY",
    columnDesc: "编制人",
    columnOrderBy: 4,
    columnWidth: 0,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnIsOrdery: 0,
    columnIsQuery: 0,
    updateId: 1,
    fieldCode: "CREATE_BY",
    isRequired: "0",
    isDataSource: null,
    isInputbox: "0",
    rexFomart: null,
    isKey: "0",
    deleteCheckSql: null,
    dataSource: "1",
    sortOrder: null,
    sortType: null,
    columnType: "NVARCHAR",
    columnValue: null,
    slot: null,
  },
]

/**
 * 获取当前记录的历史版本并打开历史表格弹窗。
 */
async function handleViewClick(row) {
  historyVisible.value = true
  historyLoading.value = true
  historyData.value = []
  try {
    const res = await GYHJXM006_G12_get({
      documentNo: row.documentNo,
    })
    if (res.code == 200) {
      historyData.value = res.data || []
    }
  } finally {
    historyLoading.value = false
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
  } else if (icon === "reject") {
    // 处理驳回
    handleReject()
  } else if (icon === "submitReview") {
    // 处理提交审批。提交审批弹出提交审批控件，默认二级审批
    getUserList()
  } else if (icon === "review") {
    // 处理审批。提交审批弹出提交审批控件，默认二级审批
    handleReview()
  } else if (icon === "export") {
    // 处理导出
  } else if (icon === "update") {
    // 处理升级。已审核状态下激活此功能。升级后，页面处于编辑状态。
    handleUpgrade()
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

async function getTableColumns() {
  const res = await GYHJXM006_G01_get()
  if (res.code == 200) {
    if (res.data.length) {
      res.data.forEach(item => {
        if (item.columnCode == "seamStatus") {
          item.slot = item.columnCode
        }
        if (item.columnCode == "operation") {
          item.slot = item.columnCode
        }
      })
    }
    tableColumns.value = res.data
    // tableColumns.value = [
    //   {
    //     columnUserId: 20644,
    //     companyId: "000000004",
    //     columnId: 1201,
    //     billName: "热处理工艺",
    //     tableName: "VD_HEAT_TREATMENT",
    //     columnCode: "documentNo",
    //     columnName: "热处理编号",
    //     columnNameEn: "DOCUMENT_NO",
    //     columnDesc: "热处理编号",
    //     columnOrderBy: 1,
    //     columnWidth: 255,
    //     columnSort: "STRING",
    //     columnState: 1,
    //     columnStatic: "none",
    //     columnIsOrdery: 0,
    //     columnIsQuery: 0,
    //     updateId: 1,
    //     fieldCode: "DOCUMENT_NO",
    //     isRequired: "0",
    //     isDataSource: null,
    //     isInputbox: "0",
    //     rexFomart: null,
    //     isKey: "0",
    //     deleteCheckSql: null,
    //     dataSource: "1",
    //     sortOrder: null,
    //     sortType: null,
    //     columnType: "NVARCHAR",
    //     columnValue: null,
    //     slot: null,
    //   },
    //   {
    //     columnUserId: 20645,
    //     companyId: "000000004",
    //     columnId: 1202,
    //     billName: "热处理工艺",
    //     tableName: "VD_HEAT_TREATMENT",
    //     columnCode: "revNo",
    //     columnName: "版本号",
    //     columnNameEn: "REV_NO",
    //     columnDesc: "版本号",
    //     columnOrderBy: 2,
    //     columnWidth: 359,
    //     columnSort: "STRING",
    //     columnState: 1,
    //     columnStatic: "none",
    //     columnIsOrdery: 0,
    //     columnIsQuery: 0,
    //     updateId: 1,
    //     fieldCode: "REV_NO",
    //     isRequired: "0",
    //     isDataSource: null,
    //     isInputbox: "0",
    //     rexFomart: null,
    //     isKey: "0",
    //     deleteCheckSql: null,
    //     dataSource: "1",
    //     sortOrder: null,
    //     sortType: null,
    //     columnType: "NVARCHAR",
    //     columnValue: null,
    //     slot: null,
    //   },
    //   {
    //     columnUserId: 20646,
    //     companyId: "000000004",
    //     columnId: 1203,
    //     billName: "热处理工艺",
    //     tableName: "VD_HEAT_TREATMENT",
    //     columnCode: "seamStatus",
    //     columnName: "热处理工艺状态",
    //     columnNameEn: "SEAM_STATUS",
    //     columnDesc: "热处理工艺状态",
    //     columnOrderBy: 3,
    //     columnWidth: 413.16,
    //     columnSort: "STRING",
    //     columnState: 1,
    //     columnStatic: "none",
    //     columnIsOrdery: 0,
    //     columnIsQuery: 0,
    //     updateId: 1,
    //     fieldCode: "SEAM_STATUS",
    //     isRequired: "0",
    //     isDataSource: null,
    //     isInputbox: "0",
    //     rexFomart: null,
    //     isKey: "0",
    //     deleteCheckSql: null,
    //     dataSource: "1",
    //     sortOrder: null,
    //     sortType: null,
    //     columnType: "NVARCHAR",
    //     columnValue: null,
    //     slot: "seamStatus",
    //   },
    //   {
    //     columnUserId: 20647,
    //     companyId: "000000004",
    //     columnId: 1204,
    //     billName: "热处理工艺",
    //     tableName: "VD_HEAT_TREATMENT",
    //     columnCode: "createBy",
    //     columnName: "编制人",
    //     columnNameEn: "CREATE_BY",
    //     columnDesc: "编制人",
    //     columnOrderBy: 4,
    //     columnWidth: 445,
    //     columnSort: "STRING",
    //     columnState: 1,
    //     columnStatic: "none",
    //     columnIsOrdery: 0,
    //     columnIsQuery: 0,
    //     updateId: 1,
    //     fieldCode: "CREATE_BY",
    //     isRequired: "0",
    //     isDataSource: null,
    //     isInputbox: "0",
    //     rexFomart: null,
    //     isKey: "0",
    //     deleteCheckSql: null,
    //     dataSource: "1",
    //     sortOrder: null,
    //     sortType: null,
    //     columnType: "NVARCHAR",
    //     columnValue: null,
    //     slot: null,
    //   },
    //   {
    //     columnUserId: 20647,
    //     companyId: "000000004",
    //     columnId: 1204,
    //     billName: "热处理工艺",
    //     tableName: "VD_HEAT_TREATMENT",
    //     columnCode: "operation",
    //     columnName: "操作",
    //     columnNameEn: "CREATE_BY",
    //     columnDesc: "编制人",
    //     columnOrderBy: 4,
    //     columnWidth: 445,
    //     columnSort: "STRING",
    //     columnState: 1,
    //     columnStatic: "none",
    //     columnIsOrdery: 0,
    //     columnIsQuery: 0,
    //     updateId: 1,
    //     fieldCode: "CREATE_BY",
    //     isRequired: "0",
    //     isDataSource: null,
    //     isInputbox: "0",
    //     rexFomart: null,
    //     isKey: "0",
    //     deleteCheckSql: null,
    //     dataSource: "1",
    //     sortOrder: null,
    //     sortType: null,
    //     columnType: "NVARCHAR",
    //     columnValue: null,
    //     slot: "operation",
    //   },
    // ]
  }
}

// 获取编号
async function getDocumentNo(type, isAdd) {
  let params = {
    lh: LH.value,
    type, // 工艺类型 国标|美标
    isAdd, // 0: 新增 1:非新增
  }
  const res = await GYHJXM006_G06_get(params)
  if (res.code == 200) {
    documentNo.value = res.data
  }
}

// 获取标准类型
const bztxOptions = ref([])
const getBztxOptions = async () => {
  const companyId = sessionStorage.getItem("companyId")
  const params = {
    dictType: "vd_process_system_type",
    companyId: companyId,
  }
  const res = await getDictType(params)
  if (res.code == 200) {
    res.data.forEach(item => {
      item.name = item.dictLabel
      item.code = String(item.dictValue)
    })
    bztxOptions.value = res.data
  }
}

// ==================== 选择审核人相关方法 ====================
// 获取用户列表
const getUserList = () => {
  if (!isAddMode.value && currentRow.value) {
    listUser(userQueryParams).then(res => {
      userList.value = res.rows
      userTotal.value = res.total
    })
    selectUserVisible.value = true
  } else {
    ElMessage.warning("请选择需要审核的项")
  }
}
// 搜索用户
const handleUserQuery = () => {
  userQueryParams.pageNum = 1
  getUserList()
}

// 重置用户搜索
const resetUserQuery = () => {
  proxy.resetForm("userQueryRef")
  handleUserQuery()
}

// 点击用户行（单选）
const clickUserRow = row => {
  selectedUser.value = row
}

// 选择用户（单选）
const selectUserRow = row => {
  selectedUser.value = row
}

// 确认选择审核人
const handleSelectUser = async () => {
  if (!selectedUser.value) {
    ElMessage.warning("请选择审核人")
    return
  }
  await handleSubmit()
}
// 提交审核
const handleSubmit = async () => {
  if (!currentRow.value) {
    ElMessage.warning("请选择需要审核的数据")
    return
  }

  const res = await GYHJXM006_G07_post({
    lh: currentRow.value.lh,
    documentNo: currentRow.value.documentNo,
    seamStatus: currentRow.value.seamStatus,
    revNo: currentRow.value.revNo,
    checker: selectedUser.value.userId,
  })
  if (res.code == 200) {
    const reviewedRow = res.data
    const rowIndex = tableData.value.indexOf(currentRow.value)
    if (rowIndex !== -1) {
      tableData.value.splice(rowIndex, 1, reviewedRow)
    }
    currentRow.value = reviewedRow
    selectedUser.value = null
    selectUserVisible.value = false
    ElMessage.success("提交成功")
  }
}

// 生命周期钩子
onMounted(() => {
  LH.value = route.query.orderNumber
  getTableColumns()
  getList()
  getBztxOptions()
})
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
  border-radius: 8px;
  background-color: #272f38;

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
        -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75), 2px 2px 4px 0px rgba(0, 0, 0, 0.75);
      padding: 6px 20px;
      height: 36px;
      cursor: pointer;
    }
    .btn-style.disabled {
      opacity: 0.5;
      cursor: not-allowed;
      pointer-events: none;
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
      // 置灰效果
      &.disabled img {
        filter: grayscale(100%) brightness(0.6);
        opacity: 0.6;
      }

      &.grayscale img {
        filter: grayscale(100%);
        opacity: 0.6;
      }
    }
    .search {
      width: 235px;
      display: flex;
      :deep(.el-input__wrapper) {
        background-color: #ccd4db;
        border: none;
        border-radius: 8px;
        // box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
        //   2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset;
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
  }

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
        -4px -4px 10px 0px rgba(59, 68, 81, 0.5), 6px 6px 10px 0px rgba(0, 0, 0, 0.5);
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
</style>
