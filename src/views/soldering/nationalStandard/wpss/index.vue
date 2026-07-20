<template>
  <div class="app-container">
    <div class="header-style mt5">
      <div class="inner-card">
        <div class="icon-container">
          <!-- 新增按钮 -->
          <div class="icon-item" @click="handleAdd()" title="新增">
            <img src="@/assets/left_icons/add.svg" alt="Add" />
          </div>
          <!-- 保存按钮（仅在右侧面板打开时可用） -->
          <div class="icon-item" title="保存" @click="handleSave()">
            <img src="@/assets/left_icons/file.svg" alt="file" />
          </div>
          <!-- 刷新按钮 -->
          <div class="icon-item" @click="handleRefresh()" title="刷新">
            <img src="@/assets/header_icons/refresh.svg" alt="refresh" />
          </div>
          <!-- 删除按钮 -->
          <div class="icon-item" @click="handeleDelete()" title="删除">
            <img src="@/assets/left_icons/delete.svg" alt="delete" />
          </div>
          <!-- 提交审批 -->
          <div class="icon-item" @click="getUserList()" title="提交审批">
            <img src="@/assets/left_icons/approval.svg" alt="Add" title="提交审批" />
          </div>

          <!-- 审批 -->
          <div class="icon-item" @click="handlecheck()" title="审批">
            <img src="@/assets/header_icons/approval.svg" alt="Add" title="审批" />
          </div>

          <!-- 导出 -->
          <div class="icon-item" @click="handleExport()" title="导出">
            <img src="@/assets/header_icons/export.svg" alt="Add" title="导出" />
          </div>

          <!-- 打印 -->
          <div class="icon-item" @click="handlePrint()" title="打印">
            <img src="@/assets/header_icons/print.svg" alt="Add" title="打印" />
          </div>

          <!--升级 -->
          <div class="icon-item" @click="handelupdate()" title="升级">
            <img src="@/assets/left_icons/upgrade.svg" alt="Add" title="升级" />
          </div>
          <!-- 导入 -->
          <div class="icon-item" @click="handleImport()" title="导入">
            <img src="@/assets/header_icons/import.svg" alt="Add" title="导入" />
          </div>

          <!-- 导入模版 -->
          <div class="icon-item" @click="handleImportTemplate()" title="导入模版">
            <img src="@/assets/header_icons/approve.svg" alt="Add" title="导入模版" />
          </div>
          <!-- 导入模版 -->
          <div class="icon-item" @click="handlepdfimp()" title="生成pdf">
            <img src="@/assets/header_icons/import.svg" alt="生成pdf" title="生成pdf" />
          </div>
        </div>
      </div>

      <div class="examination-standard-tabs">
        <div
          v-for="item in tabList"
          :key="item.value"
          class="tab-item"
          :class="{ active: activeTab === item.value }"
          @click="changeActiveTab(item.value)"
        >
          {{ item.name }}
        </div>
      </div>

      <!-- <div class="button-area">
        <el-button class="btn-style" @click="handleAdd">新增</el-button>
        <el-button class="btn-style" @click="handleSave">保存</el-button>
        <el-button class="btn-style" @click="handleRefresh">刷新</el-button>
        <el-button class="btn-style" @click="handeleDelete">删除</el-button>
        <el-button class="btn-style" @click="getUserList">提交审批</el-button>

        <el-button class="btn-style" @click="handlecheck">审批</el-button>

        <el-button class="btn-style" @click="handleExport">导出</el-button>
        <el-button class="btn-style" @click="handlePrint">打印</el-button>
        <el-button class="btn-style" @click="handelupdate">升级</el-button>

        <el-button class="btn-style" @click="handleImport">导入</el-button>
        <el-button class="btn-style" @click="handleImportTemplate">导入模板</el-button>
      </div> -->
      <!-- 搜索区域 -->
      <div class="search">
        <el-input
          v-model="currentSearchtext"
          style="width: 200px; margin-left: 8px"
          clearable
          @input="handleSearch()"
        >
          <template #prefix>
            <el-icon class="search-icon">
              <search />
            </el-icon>
          </template>
        </el-input>
        <!-- <el-button
          class="btn-style"
          style="width: 95px; margin-left: 10px"
          @click="handleSearch()"
        >
          搜索
        </el-button> -->
      </div>
    </div>

    <!-- 使用栅栏布局组件 -->
    <GridLayout
      ref="gridLayoutRef"
      v-model:showRightPanel="showRightPanel"
      :showGridIcon="showGridIcon"
      :defaultRightPanelWidth="73"
      :minRightPanelWidth="25"
      :maxRightPanelWidth="80"
      storageKey="wpssRightPanelWidth"
      @panel-toggle="handlePanelToggle"
    >
      <!-- 左侧面板内容 -->
      <template #left-panel>
        <!--tab切换-->

        <!-- 自定义表格 -->
        <div class="table-container">
          <CustomTable
            ref="customTableRef"
            :data="tableData"
            :columns="tableColumns"
            :loading="loading"
            height="calc(100vh - 200px)"
            :showSelectionColumn="false"
            :showSearchIcons="true"
            :showTotalCount="true"
            :row-key="'rowId'"
            @selection-change="handleColumnChange"
            @row-click="handleRowClick"
            @cell-update="handleCellUpdate"
          >
            <!-- 自定义操作列 -->
            <template #wpsStatus="{ row }">
              <el-tag v-if="row.wpsStatus === '0'" type="info">编制</el-tag>
              <el-tag v-else-if="row.wpsStatus === '1'" type="warning">已提交</el-tag>
              <el-tag v-else-if="row.wpsStatus === '2'" type="success">已审核</el-tag>
              <el-tag v-else-if="row.wpsStatus === '3'" type="danger">驳回</el-tag>
              <el-tag v-else-if="row.wpsStatus === '5'" type="info">关闭</el-tag>
              <el-tag v-else type="info">未知</el-tag>
            </template>
            <template #attachmentsUrl="{ row }">
              <div class="attachment-cell">

                <span v-if="row.attachmentsUrl" class="attachment-path">
                  {{ row.attachmentsUrl.split("/")[row.attachmentsUrl.split("/").length - 1] }}
                </span>
                <el-button
                  v-else
                  type="primary"
                  link
                  size="small"
                  :loading="isAttachmentUploading(row)"
                  @click.stop="handleAttachmentUpload(row)"
                >上传文件</el-button
                >
              </div>
            </template>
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
        </div>
      </template>

      <!-- 右侧面板内容 -->
      <template #right-panel>
        <div class="right-content" ref="rightPanelRef">
          <GBWPS
            v-if="activeTab == 0"
            ref="wpssRef"
            :table-data="tableData"
            @savafun="handleWpsSaved"
          />
          <ASME
            v-else-if="activeTab == 1"
            ref="ASMEref"
            :table-data="tableData"
            @savafun="getList"
          />
          <PED v-else ref="PEDref" :table-data="tableData" @savafun="getList" />
        </div>
      </template>
    </GridLayout>
    <!--美标选择模板弹窗-->
    <el-dialog
      v-model="visible"
      title="请选择类型"
      width="400px"
      @close="handleCancel"
      style="background-color: white; color: #333"
    >
      <template #header>
        <span style="color: #333; font-size: 16px; font-weight: 500">请选择类型</span>
      </template>
      <div style="padding: 10px 0">
        <el-radio-group v-model="selectedType" style="display: flex; gap: 12px">
          <el-radio value="美标手工焊">美标手工焊</el-radio>
          <el-radio value="美标管板焊">美标管板焊</el-radio>
          <el-radio value="美标堆焊">美标堆焊</el-radio>
        </el-radio-group>
      </div>
      <template #footer>
        <el-button @click="handleCancel">取消</el-button>
        <el-button type="primary" @click="handleConfirm">确认</el-button>
      </template>
    </el-dialog>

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
    <!-- 进度条 -->
    <ProgressBar ref="progressBar" />
  </div>
</template>

<script setup>
//用户列表
import { listUser } from "@/api/system/user"
//引入接口方法
import {
  WPS_G01_POST,
  WPS_G02_get,
  WPS_G05_post,
  WPS_G04_post,
  WPS_G06_post,
  WPS_G07_post,
  WPS_G08_post,
  WPS_G09_get,
  WPS_G12_get,
  WPS_G16_get,
} from "@/api/GYHJZC002/index.js"
import { ElTag } from "element-plus"
// 引入进度条组件
import ProgressBar from "@/components/ProgressBar/index.vue"
import CustomTable from "@/components/CustomTableE/index.vue"
import GridLayout from "@/components/GridLayout/index.vue"
import ASME from "../components/aps/index.vue"
import PED from "../components/ped/index.vue"
import GBWPS from "../components/wpss/index.vue"
import * as XLSX from "xlsx"
import useUserStore from "@/store/modules/user"
import request from "@/utils/request"
const userStore = useUserStore()
const userId = userStore.id
const { proxy } = getCurrentInstance()
// 当前搜索文本
const currentSearchtext = ref("")
import { h, reactive, ref } from "vue"
import { ElMessage, ElMessageBox } from "element-plus"
import { mergeColumns } from "@/utils/columnUtil"
const open = ref(false)
const loading = ref(false)
const ids = ref([])
const total = ref(0)
const title = ref("")
const selectRow = ref(null)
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
//复选选中列表
const selectionList = ref([])
// 组件引用
const progressBar = ref(null)
const customTableRef = ref(null)
const gridLayoutRef = ref(null)
const wpssRef = ref(null) // 国标ref
const ASMEref = ref(null) // ASMEref
const PEDref = ref(null) // 欧标/船标ref
const selectedType = ref("1") // 美标选中的选项
const visible = ref(false) // 美标选择模板弹窗

const isAddMode = ref(false)
const showRightPanel = ref(false)
const showGridIcon = ref(true)
const currentRowIndex = ref(-1)
const isLoading = ref(false)
const hasMoreData = ref(true)
const attachmentUploadingKey = ref("")
const activeTab = ref("0")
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
])

const withAttachmentSlot = column => ({
  ...column,
  filterable: true,
  ...(column.columnCode === "attachmentsUrl"
    ? {
        slot: "attachmentsUrl",
        showOverflowTooltip: false,
      }
    : {}),
})

const getAttachmentRowKey = row => String(row?.wpsId ?? "")

const isAttachmentUploading = row => {
  const rowKey = getAttachmentRowKey(row)
  return Boolean(rowKey && attachmentUploadingKey.value === rowKey)
}

const attachmentAllowedExtensions = [".doc", ".docx", ".xls", ".xlsx", ".pdf"]
const attachmentAllowedMimeTypes = [
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/pdf",
]

const isValidAttachmentFile = file => {
  if (!file || typeof file !== "object") {
    return false
  }

  const isFileObject =
    (typeof File !== "undefined" && file instanceof File) ||
    (typeof file.name === "string" &&
      file.name.trim() !== "" &&
      typeof file.size === "number" &&
      typeof file.slice === "function")

  if (!isFileObject) {
    return false
  }

  const fileName = String(file.name || "").toLowerCase()
  const fileType = String(file.type || "").toLowerCase()
  const hasAllowedExtension = attachmentAllowedExtensions.some(extension =>
    fileName.endsWith(extension),
  )
  const hasAllowedMimeType = fileType && attachmentAllowedMimeTypes.includes(fileType)

  return hasAllowedExtension || hasAllowedMimeType
}

const handleAttachmentUpload = row => {
  if (!row) {
    ElMessage.warning("请选择需要上传附件的行")
    return
  }

  const input = document.createElement("input")
  input.type = "file"
  input.accept = attachmentAllowedExtensions.join(",")
  input.style.display = "none"
  input.onchange = async event => {
    const file = event.target.files?.[0]
    input.remove()
    if (!file) return
    await uploadAttachmentFile({ row, file })
  }
  document.body.appendChild(input)
  input.click()
}

const uploadAttachmentFile = async ({ row, file }) => {
  if (!isValidAttachmentFile(file)) {
    ElMessage.warning("请选择Word、Excel或PDF文件上传")
    return null
  }

  const rowKey = getAttachmentRowKey(row)
  if (attachmentUploadingKey.value) {
    ElMessage.warning("附件正在上传，请稍候")
    return null
  }

  attachmentUploadingKey.value = rowKey
  try {
    const formData = new FormData()
    formData.append("file", file)
    formData.append("pathName", "wpsfile")

    const result = await request({
      url: "/common/upload",
      method: "post",
      data: formData,
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })

    if (result.code !== 200 || !result.fileName) {
      throw new Error(result.msg || "上传接口未返回文件路径")
    }

    const payload = {
      row,
      file,
      attachmentUrl: result.fileName,
      uploadResult: result,
    }
    handleAttachmentUploaded(payload, rowKey)
    ElMessage.success("附件上传成功")
    return payload
  } catch (error) {
    console.error("附件上传失败:", error)
    ElMessage.error(error?.message || "附件上传失败")
    return null
  } finally {
    attachmentUploadingKey.value = ""
  }
}

const handleAttachmentUploaded = (payload, wpsId) => {
  const { attachmentUrl } = payload
  console.log("附件上传成功参数:", { attachmentUrl })
  setWpsFile(attachmentUrl, wpsId)
}

async function setWpsFile(fileUrl, wpsId) {
  const res = await WPS_G16_get({
    wpsId,
    attachmentUrl: fileUrl,
  })
  console.log(res, "999")
  // 上传成功后刷新列表，使 attachmentsUrl 显示出来
  getList(false)
}
// ==================== 选择审核人相关方法 ====================
// 获取用户列表
const getUserList = () => {
  if (form.value) {
    WPS_G12_get(userQueryParams).then(res => {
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
    proxy.$modal.msgError("请选择审核人")
    return
  }
  selectUserVisible.value = false
  handleSubmit()
}
//提交
const handleSubmit = async () => {
  /* selectionList.value.forEach(item => {

  });*/
  let parm = {
    userId: userId,
    wpsId: form.value.wpsId,
    wpsNo: form.value.wpsNo,
    wpsRev: form.value.wpsRev,
    wpsType: form.value.wpsType,
    reviewerId: selectedUser.value.userId,
  }
  WPS_G05_post(parm).then(response => {
    ElMessage.success("提交成功")
  })
}
/*审核*/
const handlecheck = async () => {
  /*selectionList.value.forEach(item => {

  })*/
  let parm = {
    userId: userId,
    wpsId: form.value.wpsId,
  }
  WPS_G06_post(parm).then(response => {
    ElMessage.success("已审核")
  })
}
/*升级*/
const handelupdate = async () => {
  const currentRowIndex = tableData.value.findIndex(
    item => item.wpsId === selectRow.value.wpsId,
  )

  console.log(tableData.value, selectRow.value, currentRowIndex)

  /*  selectionList.value.forEach(item => {

  })*/
  let parm = {
    wpsId: form.value.wpsId,
    wpsNo: form.value.wpsNo,
    wpsType: form.value.wpsType,
  }
  WPS_G07_post(parm).then(response => {
    if (response.code == 200) {
      tableData.value.splice(currentRowIndex + 1, 0, response.data)
      ElMessage.success("升级成功")
    } else {
      ElMessage.error(res.msg)
    }
  })
}
const handleColumnChange = row => {
  console.log(row)
  selectionList.value = row
}
/** 点击切换tab页 */
const changeActiveTab = async tab => {
  console.log("111111111111111111111111111111", tab)
  activeTab.value = tab
  tableData.value = []
  const tabs = tabList.value.find(item => item.value === activeTab.value)
  queryParams.value.type = tabs.name
  queryParams.value.pageNum = 1
  // 在这里根据切换页修改表格绑定
  if (tab === "0") {
    // 此处为国标的绑定列，默认为这个
    let list = [
      {
        columnCode: "wpsNo",
        columnName: "WPS号",
        columnWidth: 200,
      },
      {
        columnCode: "wpsRev",
        columnName: "修订号",
        columnWidth: 105,
      },
      {
        columnCode: "wpsStatus",
        columnName: "状态",
        columnWidth: 95,
        slot: "wpsStatus",
      },
      {
        columnCode: "attachmentsUrl",
        columnName: "附件",
        columnWidth: 200,
      },
      {
        columnCode: "pqrNo",
        columnName: "工艺评定号",
        columnWidth: 180,
      },
      {
        columnCode: "basicMetal",
        columnName: "母材",
        columnWidth: 160,
      },
      {
        columnCode: "basicMetalRangeBw",
        columnName: "母材厚度范围",
        columnWidth: 180,
      },
      {
        columnCode: "jtDesing",
        columnName: "接头类型",
        columnWidth: 180,
      },
      {
        columnCode: "weldingProcess",
        columnName: "焊接方法",
        columnWidth: 180,
      },
      {
        columnCode: "dpRangeBw",
        columnName: "接头金属范围",
        columnWidth: 180,
      },
      {
        columnCode: "impact",
        columnName: "冲击",
        columnWidth: 120,
      },
      {
        columnCode: "heatTemp",
        columnName: "热处理",
        columnWidth: 200,
      },
    ]
    let params = {
      billName: "wps-国标",
    }
    let res = await WPS_G09_get(params)

    tableColumns.value = mergeColumns(res.data, list)
    tableColumns.value = tableColumns.value.map(withAttachmentSlot)
  } else if (tab === "1") {
    // 此处为美标及ASME的绑定列
    let list = [
      {
        columnCode: "wpsNo",
        columnName: "WPS号",
        columnWidth: 200,
      },
      {
        columnCode: "wpsRev",
        columnName: "修订号",
        columnWidth: 105,
      },
      {
        columnCode: "wpsStatus",
        columnName: "状态",
        columnWidth: 95,
        slot: "wpsStatus",
      },
      {
        columnCode: "attachmentsUrl",
        columnName: "附件",
        columnWidth: 200,
      },
      {
        columnCode: "pqrNo",
        columnName: "PQR号",
        columnWidth: 180,
      },
      {
        columnCode: "groupNo",
        columnName: "母材组别",
        columnWidth: 160,
      },
      {
        columnCode: "basicMetalRangeBw",
        columnName: "母材厚度范围",
        columnWidth: 180,
      },
      {
        columnCode: "weldingProcess",
        columnName: "焊接方法",
        columnWidth: 180,
      },
      {
        columnCode: "minPreheatTemp",
        columnName: "焊后预热",
        columnWidth: 130,
      },
      {
        columnCode: "hcGasFlux",
        columnName: "焊材",
        columnWidth: 160,
      },
      {
        columnCode: "impact",
        columnName: "冲击",
        columnWidth: 120,
      },
      {
        columnCode: "aiCheck",
        columnName: "AI审核",
        columnWidth: 140,
      },
    ]

    let params = {
      billName: "wps-美标",
    }
    let res = await WPS_G09_get(params)
    tableColumns.value = mergeColumns(res.data, list)
    tableColumns.value = tableColumns.value.map(withAttachmentSlot)
  } else {
    // 此处为欧标/船标绑定列
    let list = [
      {
        columnCode: "wpsNo",
        columnName: "WPS号",
        columnWidth: 200,
      },
      {
        columnCode: "wpsRev",
        columnName: "修订号",
        columnWidth: 105,
      },
      {
        columnCode: "wpsStatus",
        columnName: "状态",
        columnWidth: 95,
        slot: "wpsStatus",
      },
      {
        columnCode: "attachmentsUrl",
        columnName: "附件",
        columnWidth: 200,
      },
      {
        columnCode: "pqrNo",
        columnName: "工艺评定编号",
        columnWidth: 180,
      },
      {
        columnCode: "groupNo",
        columnName: "母材组别",
        columnWidth: 160,
      },
      {
        columnCode: "jtDesing",
        columnName: "接头类型",
        columnWidth: 180,
      },
      {
        columnCode: "weldingProcess",
        columnName: "焊接方法",
        columnWidth: 180,
      },
      {
        columnCode: "FILLER_METAL",
        columnName: "填充金属",
        columnWidth: 150,
      },
      {
        columnCode: "basicMetalRangeBw",
        columnName: "母材厚度范围",
        columnWidth: 180,
      },
      {
        columnCode: "dpRangeBw",
        columnName: "接头金属范围",
        columnWidth: 180,
      },
    ]

    let params = {
      billName: "wps-欧标",
    }
    let res = await WPS_G09_get(params)
    tableColumns.value = mergeColumns(res.data, list)
    tableColumns.value = tableColumns.value.map(withAttachmentSlot)
    console.log(">>>>>>>>>>",tableColumns.value)
  }
  // 关闭右侧面板
  if (showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }
  getList()
}

const form = ref({})

const queryParams = ref({
  searchValue: "",
  type: "国标",
  pageNum: 1,
  pageSize: 10,
  listWhere: "0",
  columnCondi: null,
})

// 国标数据状态
const tableData = ref([])
const asmeTableData = ref([])

// 表格列配置（默认国标)
const tableColumns = ref([])

/**
 * 调用各个模板传参公共方法
 * @param value 传入模板的值（例如WPS号，版本号等）
 * @param editable 模板是否可以编辑
 */
const publicShowFun = (value, editable) => {
  console.log("publicShowFun", value, editable)
  // 通过activetab判断向哪一个模板进行传参
  if (activeTab.value === "0") {
    wpssRef.value?.showFun(value, editable, false)
  } else if (activeTab.value === "1") {
    ASMEref.value?.showFun(value, editable, false)
  } else {
    PEDref.value?.showFun(value, editable, false)
  }
  //打开右侧弹窗
  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }
}

/** 查询列表 */
function getList(showLoading = true) {
  if (showLoading) loading.value = true
  WPS_G01_POST(queryParams.value)
    .then(response => {
      const data = response.data
      const processedData = (data || []).map((item, index) => ({
        ...item,
        id: item.wpsId,
      }))

      if (queryParams.value.pageSize > 1) {
        tableData.value = [...processedData]
      } else {
        tableData.value = processedData
      }

      total.value = tableData.value.length
    })
    .catch(() => {})
    .finally(() => {
      if (showLoading) loading.value = false
    })
}

/** 国标 WPS 保存后的列表静默刷新，不显示表格 Loading。 */
const handleWpsSaved = () => {
  getList(false)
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
const handleAdd = async () => {
  // 美标时，弹窗选择：常规（默认选中）/管子与管板/堆焊，分别对应三种模板
  if (activeTab.value === "1") {
    visible.value = true
  } else {
    // 获取当前表格的最大索引，确认新增行位置
    const newRowIndex = tableData.value.length
    // 根据tab类型创建新行数据
    const newRow = createEmptyRowByTab()
    // 在列表最后新增一行
    // tableData.value.push(newRow)
    // 校验打开的tab进行传参, 新增行数据，传空值, 可编辑状态
    form.value = { ...newRow, selectedType: activeTab.value }
    currentRowIndex.value = newRowIndex
    // 设置当前行高亮
    customTableRef.value.setCurrentRow(newRow)
    // 标识为新增模式
    isAddMode.value = true
    console.log("新增行数据：", form.value)
    await publicShowFun(form.value, true)
  }
}

/**
 * 根据当前激活的tab创建空行数据
 */
const createEmptyRowByTab = () => {
  const newRowId = `new_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

  if (activeTab.value === "0") {
    // 国标
    return {
      rowId: newRowId,
      wps: "",
      wpsRev: "",
      wpsType: "国标",
      attachmentsUrl: "",
      pqrNo: "",
      basicMetal: "",
      basicMetalRangeBw: "",
      jtDesing: "",
      weldingProcess: "",
      dpRangeBw: "",
      impact: "",
      heatTemp: "",
    }
  } else if (activeTab.value === "1") {
    // 美标
    return {
      rowId: newRowId,
      wps: "",
      wpsRev: "",
      wpsType: selectedType.value,
      selectedType: selectedType.value,
      attachmentsUrl: "",
      pqrNo: "",
      groupNo: "",
      basicMetalRangeBw: "",
      weldingProcess: "",
      minPreheatTemp: "",
      hcGasFlux: "",
      impact: "",
      aiCheck: "",
    }
  } else {
    // 欧标/船标
    return {
      rowId: newRowId,
      wps: "",
      wpsRev: "",
      wpsType: activeTab.value === "3" ? "船标" : "欧标",
      attachmentsUrl: "",
      pqrNo: "",
      groupNo: "",
      jtDesing: "",
      weldingProcess: "",
      FILLER_METAL: "",
      basicMetalRangeBw: "",
      dpRangeBw: "",
    }
  }
}

/** 保存按钮操作 */
const handleSave = () => {
  // 调用模板的方法保存
  if (activeTab.value === "0") {
    wpssRef.value?.saveWpsForm()
  } else if (activeTab.value === "1") {
    ASMEref.value?.saveWpsForm()
  } else {
    PEDref.value?.saveWpsForm()
  }
}

/** 删除按钮操作 */
const handeleDelete = () => {
  // 首先确定是否有选中的行
  if (form.value && Object.keys(form.value).length > 0) {
    ElMessageBox.confirm(
      "确认删除WPS号为" +
        form.value.wpsNo +
        "，版本号为" +
        form.value.wpsRev +
        "的数据？",
      "提示",
      {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      },
    )
      .then(() => {
        // 此处开始执行删除代码
        const parms = {
          wpsId: form.value.wpsId,
        }
        WPS_G04_post(parms).then(response => {
          ElMessage.success("删除成功！")
          getList()
        })
      })
      .catch(() => {
        console.log("取消删除")
      })
  } else {
    // 没有，提醒
    ElMessage.warning("请选择要删除的行数据！")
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

// 处理面板切换事件
const handlePanelToggle = isOpen => {
  showRightPanel.value = isOpen

  // 如果关闭右侧面板，重置新增模式
  if (!isOpen) {
    isAddMode.value = false
  }

  // 如果打开右侧面板且不是新增模式，才加载数据
  if (isOpen && !isAddMode.value) {
  }
}

/** 提交按钮 */
const submitForm = async () => {
  debugger
  // proxy.$refs["noticeRef"].validate((valid) => {
  //   if (valid) {
  //     debugger
  //     if (form.value.noticeId != undefined) {
  //       updateNotice(form.value).then((response) => {
  //         if (response.code == 200) {
  //           proxy.$modal.msgSuccess("修改成功");
  //           getList();
  //         }
  //       });
  //     } else {
  //       addNotice(form.value).then((response) => {
  //         if (response.code == 200) {
  //           proxy.$modal.msgSuccess("新增成功");
  //           getList();
  //         }
  //       });
  //     }
  //   }
  // });
  const wpssFormData = wpssRef.value.getFormData()
  console.log("wpssFormData", wpssFormData)
  proxy.$refs["wpssRef"]["wpsGbRef"].validate(valid => {
    if (valid) {
      saveWpsForm(wpssFormData).then(res => {
        if ((res.code = 200)) {
          proxy.$modal.msgSuccess("保存成功")
        }
      })
    }
  })
}

/** 删除按钮操作 */
function handleDelete(row) {
  // 获取选中行的roleId数组
  const noticeIds = selectionList.value.map(row => row.wpsId)
  proxy.$modal
    .confirm("是否确认删除数据项？")
    .then(function () {
      return WPS_G04_post({ ids: noticeIds })
    })
    .then(() => {
      getList()
      proxy.$modal.msgSuccess("删除成功")
      // 重置选中状态
      selectionList.value = []

      // 重置表格组件的选中状态
      if (customTableRef.value) {
        customTableRef.value.clearSelection()
      }
    })
    .catch(() => {})
}

// 处理搜索
const handleSearch = value => {
  // console.log("搜索值:", value);
  // currentSearchtext.value = value || "";
  console.log("currentSearchtext", currentSearchtext.value)
  queryParams.value.searchValue = currentSearchtext.value
  queryParams.value.pageNum = 1
  getList()
}

// 处理清空
const handleClear = () => {
  currentSearchtext.value = ""
  queryParams.value.pageNum = 1
  queryParams.value.searchValue = "" // Ensure text search criteria is cleared
  hasMoreData.value = true
  getList()
}

/** 行点击方法 */
const handleRowClick = async (row, rowIndex) => {
  selectRow.value = row
  isAddMode.value = false
  console.log("点击行数据：", row)
  form.value = { ...row }
  if (row.wpsType == "草稿") {
    await nextTick()
    publicShowFun(row, true)
  } else {
    WPS_G02_get({ wpsId: row.wpsId }).then(response => {
      const data = { ...response.data }
      // 在弹窗前，向模板传输数据
      nextTick(() => {
        publicShowFun(data, true)
      })
    })
  }
}

/** 美标弹窗确认 */
const handleConfirm = async () => {
  if (!selectedType.value) {
    ElMessage.warning("请选择模板类型！")
    return
  }
  // 获取当前表格的最大索引，确定新增行位置
  const newRowIndex = tableData.value.length

  // 创建美标的新行数据（根据选择的类型）
  const newRow = createEmptyRowByTab(selectedType.value)

  // 在列表最后新增一行
  tableData.value.push(newRow)

  // 设置当前选中行
  form.value = { ...newRow }
  currentRowIndex.value = newRowIndex
  // 高亮当前行
  customTableRef.value.setCurrentRow(newRow)
  // 标识为新增模式
  isAddMode.value = true
  // 传递数据到右侧面板（包含选中的类型）
  await publicShowFun(
    {
      ...newRow,
      specificationAndType1: "N/A 不适用", // 规范及型号 1
      specificationAndType2: "N/A 不适用", // 规范及型号 2
      analysisAndMech1: "N/A 不适用", // 化学分析及机械性能 1
      analysisAndMech2: "N/A 不适用", // 化学分析及机械性能 2
      selectedType: selectedType.value,
    },
    true,
  )
  // 关闭弹窗
  visible.value = false

  const response = await WPS_G01_POST({
    ...queryParams.value,
    type: selectedType.value,
  })
  asmeTableData.value = Array.isArray(response.data) ? response.data : []
}

/** 美标弹窗取消按钮 */
const handleCancel = () => {
  visible.value = false
}

// 刷新
const handleRefresh = () => {
  activeTab.value = "0"
  currentSearchtext.value = ""
  queryParams.value = {
    searchValue: "",
    type: "国标",
    pageNum: 1,
    pageSize: 10,
    listWhere: "0",
    columnCondi: null,
  }
  // 关闭右侧面板
  if (showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }
  isAddMode.value = false
  getList()
}

/** 点击打印按钮 */
const handlePrint = () => {
  if (activeTab.value === "0") {
    wpssRef.value.printWpsForm()
  } else if (activeTab.value === "1") {
    ASMEref.value.printWpsForm()
  } else {
    PEDref.value.printWpsForm()
  }
}
/*生成pdf*/
const handlepdfimp = () => {
  if (activeTab.value === "0") {
    wpssRef.value.handleGeneratePdf()
  } else if (activeTab.value === "1") {
    ASMEref.value.handleGeneratePdf()
  } else {
    PEDref.value.handleGeneratePdf()
  }
}
/** 点击导入按钮 */
const handleImport = async () => {
  // 创建一个隐藏的文件输入元素
  const input = document.createElement("input")
  input.type = "file"
  input.accept = ".xlsx, .xls, .csv"
  input.style.display = "none"

  input.onchange = async event => {
    console.log("input change", event)
    const file = event.target.files[0]
    if (!file) return

    try {
      //调用接口
      WPS_G08_post({ file: file }).then(res => {
        if ((res.code = 200)) {
          ElMessage.success("导入成功")
        }
      })
      /*    // 读取文件
      const data = await readExcelFile(file);
      console.log("data", data);
      // 解析Excel数据
      const jsonData = parseExcelFile(data);
      console.log("jsonData", jsonData);
      // 校验是否有数据
      if (!jsonData || jsonData.length === 0) {
        ElMessage.warning("导入的Excel无数据或数据格式不正确！");
        return;
      }
      // 转换数据格式以匹配表格列结构
      const importedData = transformExcelData(jsonData);
      // ========== 添加数据校验：检查WPS号重复 ==========
      const validationResult = validateWPSDuplicates(importedData);
      // 如果有重复的WPS号，则提示用户有重复，回去修改后导入
      if (validationResult.hasDuplicate) {
        // 构建重复信息
        const duplicateWpsList = validationResult.duplicates.map(item => item.wps).join('、');
        ElMessageBox.alert(
          `导入的Excel数据有重复的WPS号：${duplicateWpsList}，请修改后导入！`,
          '警告',
          {
            confirmButtonText: '确定',
            type: 'warning',
            dangerouslyUseHTMLString: false
          }
        );
        return;
      } else {
        const sortData = sortByWPS(importedData);
        tableData.value = [...tableData.value, ...sortData];
        ElMessage.success('导入成功！');
      }*/
    } catch (error) {
      console.error(error)
    }
  }
  document.body.appendChild(input)
  input.click()
}

/**
 * 读取Excel文件为ArrayBuffer
 */
const readExcelFile = file => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = e => resolve(e.target.result)
    reader.onerror = e => reject(new Error("文件读取失败"))
    reader.readAsArrayBuffer(file)
  })
}

/**
 * 解析Excel文件为json对象
 */
const parseExcelFile = data => {
  // 读取工作簿
  const workbook = XLSX.read(data, { type: "array" })

  // 读取第一个工作表
  const firstSheett = workbook.Sheets[workbook.SheetNames[0]]

  // 转换为JSON对象，第一行作为表头
  const jsonData = XLSX.utils.sheet_to_json(firstSheett)

  return jsonData
}

/**
 * 将Excel导入的数据转换为表格所需格式
 * 根据当前激活的tab页（国标/美标/欧标/船标）进行不同的字段映射
 */
const transformExcelData = excelData => {
  const currentTab = activeTab.value
  const result = []

  excelData.forEach((row, index) => {
    // 生成唯一ID
    const wpsNo = row["WPS号"] || row["wps"] || row["wpsNo"] || ""
    const revisionNo = row["修订号"] || row["版本号"] || row["REV"] || row["wpsRev"] || ""
    const rowId = `${wpsNo}_${revisionNo}_${Date.now()}_${index}`
    console.log("row", row, wpsNo)
    // 基础数据对象
    const newRow = {
      rowId: rowId,
      wps: wpsNo,
      wpsRev: revisionNo,
      wpsType: row["状态"] || row["STATUS"] || "草稿",
      attachmentsUrl: row["附件"] || row["ATTACHMENT"] || "",
      pqrNo:
        row["工艺评定号"] || row["PQR号"] || row["工艺评定编号"] || row["pqrNo"] || "",
      basicMetalRangeBw: row["母材厚度范围"] || row["THICKNESS"] || "",
    }

    // 根据不同的标准类型添加特定字段
    if (currentTab === "0") {
      // 国标字段
      newRow.basicMetal = row["母材"] || row["BASE_MATERIAL"] || ""
      newRow.jtDesing = row["接头类型"] || row["CONNECTION"] || ""
      newRow.weldingProcess = row["焊接方法"] || row["WELDING"] || ""
      newRow.dpRangeBw = row["接头金属范围"] || row["WELD_METAL"] || ""
      newRow.impact = row["冲击"] || row["impact"] || ""
      newRow.heatTemp = row["热处理"] || row["HEAT_TREATMENT"] || ""
    } else if (currentTab === "1") {
      // 美标/ASME字段
      newRow.groupNo = row["母材组别"] || row["BASE_MATERIAL_GROUP"] || ""
      newRow.weldingProcess = row["焊接方法"] || row["WELDING"] || ""
      newRow.minPreheatTemp = row["焊后预热"] || row["POST_HEAT"] || ""
      newRow.hcGasFlux = row["焊材"] || row["WELD_MATERIAL"] || ""
      newRow.impact = row["冲击"] || row["impact"] || ""
      newRow.aiCheck = row["AI审核"] || row["AI_CHECK"] || ""
    } else {
      // 欧标/船标字段
      newRow.groupNo = row["母材组别"] || row["BASE_MATERIAL_GROUP"] || ""
      newRow.jtDesing = row["接头类型"] || row["CONNECTION"] || ""
      newRow.weldingProcess = row["焊接方法"] || row["WELDING"] || ""
      newRow.FILLER_METAL = row["填充金属"] || row["FILLING_METAL"] || ""
      newRow.dpRangeBw = row["接头金属范围"] || row["WELD_METAL"] || ""
    }

    result.push(newRow)
  })

  return result
}

/**
 * 检查WPS编号是否与现有的编号重复
 */
const validateWPSDuplicates = importData => {
  // 获取现有数据中所有已存在的WPS号
  const existingWpsSet = new Set()
  tableData.value.forEach(item => {
    if (item.wps) {
      existingWpsSet.add(item.wps)
    }
  })

  // 找出导入数据中重复的WPS号（去重后）
  const duplicateWpsSet = new Set()
  importData.forEach(item => {
    if (item.wps && existingWpsSet.has(item.wps)) {
      duplicateWpsSet.add(item.wps)
    }
  })

  // 构建重复信息数组
  const duplicates = Array.from(duplicateWpsSet).map(wps => ({
    wps: wps,
  }))

  return {
    hasDuplicate: duplicates.length > 0,
    duplicates: duplicates,
  }
}

/**
 * 按WPS编号排序（支持数字排序）
 * 例如：wps-1, wps-2, wps-10 会正确排序
 */
const sortByWPS = data => {
  return [...data].sort((a, b) => {
    const wpsA = a.wps || ""
    const wpsB = b.wps || ""

    // 提取数字部分
    const numA = parseInt(wpsA.match(/\d+/)?.[0] || 0)
    const numB = parseInt(wpsB.match(/\d+/)?.[0] || 0)

    // 如果都能提取到数字，按数字排序
    if (!isNaN(numA) && !isNaN(numB)) {
      return numA - numB
    }

    // 否则按字符串排序
    return wpsA.localeCompare(wpsB)
  })
}

/**
 * 点击导入模板事件
 */
const handleImportTemplate = () => {
  // 获取当前激活的tab页
  const currentTab = activeTab.value
  // 定义不同标准的模板配置
  const templateConfig = {
    0: {
      name: "国标WPS导入模板",
      columns: [
        {
          header: "WPS号",
          width: 20,
          required: true,
          description: "必填，WPS工艺规程编号",
        },
        { header: "修订号", width: 15, required: true, description: "必填，版本号" },
        { header: "状态", width: 12, required: false, description: "草稿/审核中/已批准" },
        { header: "附件", width: 20, required: false, description: "附件文件名" },
        { header: "工艺评定号", width: 18, required: true, description: "工艺评定编号" },
        { header: "母材", width: 18, required: true, description: "母材材质" },
        { header: "母材厚度范围", width: 18, required: true, description: "如：6-20mm" },
        {
          header: "接头类型",
          width: 15,
          required: true,
          description: "对接接头/角接头等",
        },
        {
          header: "焊接方法",
          width: 15,
          required: true,
          description: "SMAW/GTAW/GMAW等",
        },
        { header: "接头金属范围", width: 18, required: true, description: "焊材型号" },
        { header: "冲击", width: 15, required: false, description: "冲击韧性要求" },
        { header: "热处理", width: 18, required: false, description: "热处理方式" },
      ],
    },
    1: {
      name: "美标WPS导入模板",
      columns: [
        {
          header: "WPS号",
          width: 20,
          required: true,
          description: "必填，WPS工艺规程编号",
        },
        { header: "修订号", width: 15, required: true, description: "必填，版本号" },
        { header: "状态", width: 12, required: false, description: "草稿/审核中/已批准" },
        { header: "附件", width: 20, required: false, description: "附件文件名" },
        { header: "PQR号", width: 18, required: true, description: "工艺评定编号" },
        { header: "母材组别", width: 15, required: true, description: "母材组别" },
        { header: "母材厚度范围", width: 18, required: true, description: "如：6-20mm" },
        {
          header: "焊接方法",
          width: 15,
          required: true,
          description: "SMAW/GTAW/GMAW等",
        },
        { header: "焊后预热", width: 12, required: false, description: "预热温度" },
        { header: "焊材", width: 15, required: true, description: "焊材型号" },
        { header: "冲击", width: 15, required: false, description: "冲击韧性要求" },
        { header: "AI审核", width: 12, required: false, description: "审核状态" },
      ],
    },
    2: {
      name: "欧标WPS导入模板",
      columns: [
        {
          header: "WPS号",
          width: 20,
          required: true,
          description: "必填，WPS工艺规程编号",
        },
        { header: "修订号", width: 15, required: true, description: "必填，版本号" },
        { header: "状态", width: 12, required: false, description: "草稿/审核中/已批准" },
        { header: "附件", width: 20, required: false, description: "附件文件名" },
        {
          header: "工艺评定编号",
          width: 18,
          required: true,
          description: "工艺评定编号",
        },
        { header: "母材组别", width: 15, required: true, description: "母材组别" },
        {
          header: "接头类型",
          width: 15,
          required: true,
          description: "对接接头/角接头等",
        },
        {
          header: "焊接方法",
          width: 15,
          required: true,
          description: "SMAW/GTAW/GMAW等",
        },
        { header: "填充金属", width: 15, required: true, description: "填充金属型号" },
        { header: "母材厚度范围", width: 18, required: true, description: "如：6-20mm" },
        {
          header: "接头金属范围",
          width: 18,
          required: true,
          description: "接头金属范围",
        },
      ],
    },
    3: {
      name: "船标WPS导入模板",
      columns: [
        {
          header: "WPS号",
          width: 20,
          required: true,
          description: "必填，WPS工艺规程编号",
        },
        { header: "修订号", width: 15, required: true, description: "必填，版本号" },
        { header: "状态", width: 12, required: false, description: "草稿/审核中/已批准" },
        { header: "附件", width: 20, required: false, description: "附件文件名" },
        {
          header: "工艺评定编号",
          width: 18,
          required: true,
          description: "工艺评定编号",
        },
        { header: "母材组别", width: 15, required: true, description: "母材组别" },
        {
          header: "接头类型",
          width: 15,
          required: true,
          description: "对接接头/角接头等",
        },
        {
          header: "焊接方法",
          width: 15,
          required: true,
          description: "SMAW/GTAW/GMAW等",
        },
        { header: "填充金属", width: 15, required: true, description: "填充金属型号" },
        { header: "母材厚度范围", width: 18, required: true, description: "如：6-20mm" },
        {
          header: "接头金属范围",
          width: 18,
          required: true,
          description: "接头金属范围",
        },
      ],
    },
  }
  const config = templateConfig[currentTab] || templateConfig["0"]

  // 构建工作表数据
  const sheetData = [headers]

  // 创建工作簿和工作表
  const ws = XLSX.utils.aoa_to_sheet(sheetData)

  // 设置列宽
  ws["!cols"] = config.columns.map(col => ({ wch: col.width }))

  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, config.name)

  // 导出excel文件
  XLSX.writeFile(wb, `${config.name}.xlsx`)

  ElMessage.success("模板下载成功！")
}

/**
 * 导出至excel
 */
const handleExport = () => {
  // 检查是否有数据
  if (!tableData.value || tableData.value.length === 0) {
    ElMessage.warning("没有数据可导出！")
    return
  }

  // 获取当前激活的tab页
  const currentTab = activeTab.value

  // 定义不同标准的导出列配置（表头显示名称和对应的字段名）
  const exportConfig = {
    0: {
      name: "国标WPS数据",
      columns: [
        { header: "WPS号", field: "wpsNo", width: 20 },
        { header: "修订号", field: "wpsRev", width: 15 },
        { header: "状态", field: "wpsType", width: 12 },
        { header: "附件", field: "attachmentsUrl", width: 20 },
        { header: "工艺评定号", field: "pqrNo", width: 18 },
        { header: "母材", field: "basicMetal", width: 18 },
        { header: "母材厚度范围", field: "basicMetalRangeBw", width: 18 },
        { header: "接头类型", field: "jtDesing", width: 15 },
        { header: "焊接方法", field: "weldingProcess", width: 15 },
        { header: "接头金属范围", field: "dpRangeBw", width: 18 },
        { header: "冲击", field: "impact", width: 15 },
        { header: "热处理", field: "heatTemp", width: 18 },
      ],
    },
    1: {
      name: "美标WPS数据",
      columns: [
        { header: "WPS号", field: "wpsNo", width: 20 },
        { header: "修订号", field: "wpsRev", width: 15 },
        { header: "状态", field: "wpsType", width: 12 },
        { header: "附件", field: "attachmentsUrl", width: 20 },
        { header: "PQR号", field: "pqrNo", width: 18 },
        { header: "母材组别", field: "groupNo", width: 15 },
        { header: "母材厚度范围", field: "basicMetalRangeBw", width: 18 },
        { header: "焊接方法", field: "weldingProcess", width: 15 },
        { header: "焊后预热", field: "minPreheatTemp", width: 12 },
        { header: "焊材", field: "hcGasFlux", width: 15 },
        { header: "冲击", field: "impact", width: 15 },
        { header: "AI审核", field: "aiCheck", width: 12 },
      ],
    },
    2: {
      name: "欧标WPS数据",
      columns: [
        { header: "WPS号", field: "wpsNo", width: 20 },
        { header: "修订号", field: "wpsRev", width: 15 },
        { header: "状态", field: "wpsType", width: 12 },
        { header: "附件", field: "attachmentsUrl", width: 20 },
        { header: "工艺评定编号", field: "pqrNo", width: 18 },
        { header: "母材组别", field: "groupNo", width: 15 },
        { header: "接头类型", field: "jtDesing", width: 15 },
        { header: "焊接方法", field: "weldingProcess", width: 15 },
        { header: "填充金属", field: "FILLER_METAL", width: 15 },
        { header: "母材厚度范围", field: "basicMetalRangeBw", width: 18 },
        { header: "接头金属范围", field: "dpRangeBw", width: 18 },
      ],
    },
    3: {
      name: "船标WPS数据",
      columns: [
        { header: "WPS号", field: "wpsNo", width: 20 },
        { header: "修订号", field: "wpsRev", width: 15 },
        { header: "状态", field: "wpsType", width: 12 },
        { header: "附件", field: "attachmentsUrl", width: 20 },
        { header: "工艺评定编号", field: "pqrNo", width: 18 },
        { header: "母材组别", field: "groupNo", width: 15 },
        { header: "接头类型", field: "jtDesing", width: 15 },
        { header: "焊接方法", field: "weldingProcess", width: 15 },
        { header: "填充金属", field: "FILLER_METAL", width: 15 },
        { header: "母材厚度范围", field: "basicMetalRangeBw", width: 18 },
        { header: "接头金属范围", field: "dpRangeBw", width: 18 },
      ],
    },
  }

  const config = exportConfig[currentTab] || exportConfig["0"]

  // 构建导出数据
  const exportData = []

  // 添加表头行
  const headers = config.columns.map(col => col.header)
  exportData.push(headers)

  // 添加数据行
  tableData.value.forEach(row => {
    const rowData = config.columns.map(col => {
      let value = row[col.field] || ""
      // 处理特殊字符和换行符
      if (typeof value === "string") {
        value = value.replace(/\n/g, " ").replace(/\r/g, " ")
      }
      return value
    })
    exportData.push(rowData)
  })

  // 创建工作簿和工作表
  const ws = XLSX.utils.aoa_to_sheet(exportData)

  // 设置列宽
  ws["!cols"] = config.columns.map(col => ({ wch: col.width }))

  // 设置表头样式（可选）
  // 注意：XLSX库本身不直接支持样式，如果需要样式可以使用 xlsx-style 库

  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, config.name)

  // 生成文件名（包含当前日期）
  const now = new Date()
  const dateStr = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(
    2,
    "0",
  )}${String(now.getDate()).padStart(2, "0")}_${String(now.getHours()).padStart(
    2,
    "0",
  )}${String(now.getMinutes()).padStart(2, "0")}${String(now.getSeconds()).padStart(
    2,
    "0",
  )}`
  const fileName = `${config.name}_${dateStr}.xlsx`

  // 导出excel文件
  XLSX.writeFile(wb, fileName)

  ElMessage.success("导出成功！")
}

// 生命周期钩子
onMounted(() => {
  changeActiveTab("0")
  getList()
})
</script>

<style lang="scss" scoped>
/* 可以根据需要添加自定义样式 */
.app-container {
  height: calc(100vh - 123px);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 4px;
  background-color: #272f38;
  border-radius: 8px;

  //header
  .header-style {
    height: 48px;
    padding: 6px;
    background-color: #3f444d;
    border-radius: 8px;
    box-shadow: -6px -6px 18px 0 rgba(59, 68, 81, 0.75),
      4px 4px 18px 0 rgba(0, 0, 0, 0.75);
    margin-bottom: 6px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    align-content: center;

    .btn-style {
      background-color: #3f444d;
      border-color: transparent;
      color: #ffffff;
      // margin-right: 8px;
      border-radius: 8px;
      box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
        -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75), 2px 2px 4px 0px rgba(0, 0, 0, 0.75);
      padding: 6px 18px;
      height: 36px;
      cursor: pointer;
    }

    .btn-style.disabled {
      opacity: 0.5;
      cursor: not-allowed;
      pointer-events: none;
    }
    :deep(.el-input__wrapper) {
      background-color: #ccd4db;
      border: none;
      border-radius: 8px;
      box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
        2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset;
      padding: 0 8px;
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
      gap: 6px;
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

  .button-area {
    display: flex;
    gap: 6px;

    :deep(.el-input__wrapper) {
      background-color: #ccd4db;
      border: none;
      border-radius: 8px;
      box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
        2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset;
      padding: 0 8px;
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

  :deep(.right-panel) {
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
      color: black;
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
            margin-bottom: 0px;

            .el-form-item__label {
              color: #ffffff;
              font-weight: 500;
              font-size: 13px;
            }

            .el-input__wrapper,
            .el-textarea__wrapper {
              background-color: #fcfefd !important;
              border-radius: 8px !important;
              box-shadow: 0px 0px 0px 0px rgba(59, 68, 81, 0.75),
                0px 0px 0px 0px rgba(0, 0, 0, 0.75) !important;
              border: none !important;
            }

            .el-input__inner,
            .el-textarea__inner {
              color: #1b65f1 !important;
              // border: 1px solid #333;
            }
          }

          .el-textarea,
          .el-textarea__inner,
          .el-input--textarea,
          .el-input--textarea .el-input__wrapper {
            background-color: #fcfefd !important;
            border-radius: 8px !important;
            box-shadow: 0px 0px 0px 0px rgba(59, 68, 81, 0.75),
              0px 0px 0px 0px rgba(0, 0, 0, 0.75) !important;
            border: none !important;
          }

          .el-textarea__inner {
            color: #1b65f1 !important;
          }

          .el-select__wrapper {
            background-color: rgba(0, 0, 0, 0) !important;
            border-radius: 0px !important;
            box-shadow: 0px 0px 0px 0px rgba(59, 68, 81, 0.75),
              0px 0px 0px 0px rgba(0, 0, 0, 0.75) !important;
            border: none !important;
          }

          /* 树选择器样式 */
          .el-tree-select {
            width: 100% !important;

            .el-select__wrapper {
              background-color: #fcfefd !important;
              border-radius: 0px !important;
              box-shadow: 0px 0px 0px 0px rgba(59, 68, 81, 0.75),
                0px 0px 0px 0px rgba(0, 0, 0, 0.75) !important;
              border: none !important;
            }
          }

          /* 单选按钮样式 */
          .el-radio-group {
            .el-radio {
              // margin-right: 15px;
              // margin-bottom: 8px;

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
    margin-bottom: 0px;

    .el-form-item__label {
      color: #ffffff;
      font-weight: 500;
      font-size: 13px;
    }

    .el-input {
      font-size: 11px;
    }

    .el-input__wrapper,
    .el-textarea__wrapper {
      background-color: #fcfefd !important;
      border-radius: 8px !important;
      box-shadow: 0px 0px 0px 0px rgba(59, 68, 81, 0.75),
        0px 0px 0px 0px rgba(0, 0, 0, 0.75) !important;
      border: none !important;
    }

    .el-input__inner,
    .el-textarea__inner {
      color: #1b65f1 !important;
      // border: 1px solid #333;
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
      margin-right: 5px;
      // margin-bottom: 8px;

      .el-radio__label {
        color: #333;
        font-size: 12px;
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
  scrollbar-width: none;
  /* Firefox */
  -ms-overflow-style: none;
  /* IE/Edge */
}

.table-scroll-area::-webkit-scrollbar {
  display: none;
  /* Chrome/Safari/Opera */
}
.examination-standard-tabs {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin: 0 12px;
}

.tab-item {
  width: 105px;
  height: 38px;
  currsor: pointer;
  background-image: url(/src/assets/tab/normal.png);
  background-size: 100% 100%;
  background-repeat: no-repeat;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: "Alibaba PuHuiTi 3.0";
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
  color: #fff;
  margin-top: 9px;

  &.active {
    background-image: url(/src/assets/tab/active.png) !important;
    filter: drop-shadow(-1px -3px 4px rgba(108, 255, 228, 0.25));
    color: #39cbdf;
  }
}

.table-container {
  flex: 1;
  min-height: 0;
  height: calc(100vh - 123px - 48px - 36px - 10px);

  :deep(.custom-table-container) {
    height: 100%;

    .el-table {
      height: 100%;
    }
  }
}
.attachment-cell {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
}

.attachment-path {
  max-width: 120px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
/* ==================== 选择审核人弹窗样式 ==================== */
:deep(.el-overlay-dialog) {
  // 现代浏览器：毛玻璃效果
  @supports (backdrop-filter: blur(8px)) {
    background-color: rgba(255, 250, 250, 0.5);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
  }
}
</style>
