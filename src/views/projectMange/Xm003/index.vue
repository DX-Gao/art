<template>
  <div class="app-container">
    <div class="header-style mt5">
      <div class="inner-card">
        <div class="icon-container">
          <div class="icon-item" @click="handleIconClick('add')">
            <img src="@/assets/left_icons/add.svg" alt="Add" title="新增" />
          </div>
          <div
            class="icon-item"
            :class="{ disabled: isAddMode }"
            @click="handleIconClick('delete')"
          >
            <img src="@/assets/left_icons/delete.svg" alt="Add" title="删除" />
          </div>
          <div class="icon-item" @click="handleIconClick('file')">
            <img src="@/assets/left_icons/file.svg" alt="Add" title="保存" />
          </div>
          <div class="icon-item" @click="handleIconClick('refresh')">
            <img src="@/assets/header_icons/refresh.svg" alt="Add" title="刷新" />
          </div>
          <div
            class="icon-item"
            :class="{ disabled: isAddMode }"
            @click="handleIconClick('import')"
          >
            <img src="@/assets/header_icons/import.svg" alt="Add" title="导入" />
          </div>
          <div
            class="icon-item"
            :class="{ disabled: isAddMode }"
            @click="handleIconClick('export')"
          >
            <img src="@/assets/header_icons/export.svg" alt="Add" title="导出" />
          </div>
          <div
            class="icon-item"
            :class="{ disabled: isAddMode }"
            @click="handleIconClick('highSearch')"
          >
            <img src="@/assets/left_icons/high.png" alt="Add" title="高级搜索" />
          </div>
        </div>
      </div>
      <div class="trapezoid-breadcrumb">
        <!-- {{ isAddMode }} -->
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
      </div>
      <div class="search">
        <el-input v-model="currentSearchText" class="search-input" clearable>
          <template #prefix>
            <el-icon class="search-icon"><search /></el-icon>
          </template>
        </el-input>
        <div
          class="btn-style"
          :class="{ disabled: isAddMode }"
          style="width: 90px; margin-left: 10px"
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
      :defaultRightPanelWidth="40"
      storageKey="xm003RightPanelWidth"
      @panel-toggle="handlePanelToggle"
    >
      <!-- 左侧面板内容 -->
      <template #left-panel>
        <!-- 自定义表格 -->
        <div class="table-container" ref="tableContainerRef" @scroll="handleTableScroll">
          <!-- 蒙版层 -->
          <div v-if="isAddMode && showRightPanel" class="overlay" @click.stop></div>
          <!--上面表格 height="100%" -->
          <CustomTable
            ref="customTableRef"
            :data="tableData"
            :columns="tableColumns"
            :loading="loading"
            :showSelection="false"
            :showSearchIcons="false"
            :showTotalCount="false"
            @selection-change="handleSelectionChange"
            @column-change="handleColumnChange"
            @row-click="handleRowClick"
            @cell-update="handleCellUpdate"
            @sort-change="handleSortChange"
          >
            <template #rizhi="{ row }">
              <img src="@/assets/tab/detail.png" />
            </template>
            <template #LH_STATUS="{ row }">
              <img src="@/assets/tab/detail.png" />
            </template>
            <template #LH_CP="{ row }">
              {{ row.LH_CPName }}
            </template>
            <template #LH_DT="{ row }">
              {{ row.LH_DTName }}
            </template>
            <template #LH_LD="{ row }">
              {{ row.LH_LDName }}
            </template>
            <template #LH_JZ="{ row }">
              {{ row.LH_JZName }}
            </template>
            <template #LH_JZ_LD="{ row }">
              {{ row.LH_JZ_LDName }}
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
          <el-form ref="noticeRef" :model="form" :rules="rules" label-width="110px">
            <el-row>
              <el-col :span="24">
                <el-form-item label="所属产品" prop="CP_ID">
                  <el-select filterable v-model="form.CP_ID" @change="handleCpChange">
                    <el-option
                      v-for="item in suoshuChanpinList"
                      :key="item.CP_XM_INFO"
                      :label="item.CP_XM_INFO"
                      :value="item.CP_ID"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="工作令号" prop="CP_NO">
                  <el-input v-model="form.CP_NO" placeholder="" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="产品编号" prop="LH_PR">
                  <el-input v-model="form.LH_PR" placeholder="" @input="handleLhInput" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="产品图号" prop="CP_TU_NO">
                  <el-select
                    v-model="form.CP_TU_NO"
                    placeholder="请选择"
                    :disabled="!isAddMode"
                    @change="handleTuNoChange"
                  >
                    <el-option
                      v-for="(item, i) in tuNoList"
                      :key="i"
                      :label="item.cpTuNo"
                      :value="item.cpTuNo"
                    >
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="版本" prop="CP_TU_V">
                  <el-input
                    v-model="form.CP_TU_V"
                    :disabled="!isAddMode"
                    placeholder=""
                  />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="产品名称" prop="CP_NAME">
                  <el-input
                    v-model="form.CP_NAME"
                    :disabled="!isAddMode"
                    placeholder=""
                  />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="项目名称" prop="XM_NAME">
                  <el-input
                    v-model="form.XM_NAME"
                    :disabled="!isAddMode"
                    placeholder=""
                  />
                </el-form-item>
              </el-col>

              <el-col :span="24">
                <el-form-item label="容器类别" prop="CP_SD_LV">
                  <el-input v-model="form.CP_SD_LV" :disabled="true" placeholder="" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="容器位号" prop="CP_WH">
                  <el-input v-model="form.CP_WH" :disabled="true" placeholder="" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="所属体系">
                  <el-select v-model="form.CP_BZ" :disabled="true">
                    <el-option
                      v-for="item in bztxOptions"
                      :key="item.code"
                      :label="item.name"
                      :value="item.name"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <!-- v-if="!isAddMode" -->
              <el-col :span="24">
                <!-- :disabled="!isAddMode" -->
                <el-form-item label="焊接工艺负责人" prop="LH_LD">
                  <el-input v-model="form.LH_LD" placeholder="" />
                </el-form-item>
              </el-col>
              <!-- <el-col v-if="!isAddMode" :span="24">
                <el-form-item label="项目状态" prop="XM_STATUS">
                  <el-input
                    v-model="form.XM_STATUS"
                    :disabled="!isAddMode"
                    placeholder=""
                  />
                </el-form-item>
              </el-col>
              <el-col v-if="!isAddMode" :span="24">
                <el-form-item label="父级项目" prop="XM_PARENT_NAME">
                  <el-input
                    v-model="form.XM_PARENT_NAME"
                    :disabled="!isAddMode"
                    placeholder=""
                  />
                </el-form-item>
              </el-col> -->
              <el-col :span="24">
                <el-form-item label="状态" prop="LH_STATUS">
                  <el-select v-model="form.LH_STATUS">
                    <el-option
                      v-for="item in statusOptions"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>

              <!-- <el-col :span="24">
                <el-form-item label="批次">
                  <el-input v-model="form.LH_PCNO" placeholder="" />
                </el-form-item>
              </el-col> -->
              <!-- <el-col :span="12">
                <el-form-item label="开始时间" prop="LH_S_TIME">
                  <el-date-picker
                    v-model="form.LH_S_TIME"
                    type="date"
                    format="YYYYMMDD"
                    value-format="YYYYMMDD"
                    placeholder="选择日期"
                  ></el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="结项时间" prop="LH_E_TIME">
                  <el-date-picker
                    v-model="form.LH_E_TIME"
                    type="date"
                    format="YYYYMMDD"
                    value-format="YYYYMMDD"
                    placeholder="选择日期"
                  ></el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="交付时间" prop="LH_SUBMIT_TIME">
                  <el-date-picker
                    v-model="form.LH_SUBMIT_TIME"
                    type="date"
                    format="YYYYMMDD"
                    value-format="YYYYMMDD"
                    placeholder="选择日期"
                  ></el-date-picker>
                </el-form-item>
              </el-col> -->
              <!-- <el-col :span="24">
                <el-form-item label="负责公司">
                  <el-select
                    @change="changeCompany"
                    filterable
                    multiple
                    v-model="form.LH_CP"
                  >
                    <el-option
                      v-for="item in companyList"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="负责部门">
                  <el-select
                    filterable
                    @change="changeDepartment"
                    multiple
                    v-model="form.LH_DT"
                  >
                    <el-option
                      v-for="item in departmentList"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="焊接负责人">
                  <el-select filterable multiple v-model="form.LH_LD">
                    <el-option
                      v-for="item in fuzerenList"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="监造单位">
                  <el-select
                    filterable
                    multiple
                    @change="changeJianZao"
                    v-model="form.LH_JZ"
                  >
                    <el-option
                      v-for="item in jianzaodanweiList"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="监造人">
                  <el-select filterable multiple v-model="form.LH_JZ_LD">
                    <el-option
                      v-for="item in jianzaorenList"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>

              <el-col :span="24">
                <el-form-item label="备注">
                  <el-input
                    v-model="form.LH_BK"
                    row="3"
                    type="textarea"
                    placeholder="请输入备注"
                  />
                </el-form-item>
              </el-col> -->
            </el-row>
          </el-form>
        </div>
      </template>
    </GridLayout>

    <!-- 进度条 -->
    <ProgressBar ref="progressBar" />

    <!-- 导入弹窗 -->
    <!-- <el-dialog
      v-model="importDialogVisible"
      title="导入数据"
      width="500px"
      :style="{ width: '629px', top: '20vh', backgroundColor: '#1d1e1f' }"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :show-close="!importLoading"
    >
      <div class="import-content">
        <p>请选择Excel文件进行导入</p>
        <input
          type="file"
          accept=".xlsx,.xls"
          @change="handleFileUpload"
          :disabled="importLoading"
          style="margin: 10px 0"
        />
        <p class="tip">提示：请按照模板格式准备数据</p>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button
            @click="importDialogVisible = false"
            :disabled="importLoading"
            >取消</el-button
          >
        </span>
      </template>
    </el-dialog> -->

    <!-- 导入对话框 -->
    <el-dialog
      :title="upload.title"
      v-model="upload.open"
      width="400px"
      append-to-body
      :style="{ width: '629px', top: '20vh', backgroundColor: '#1d1e1f' }"
    >
      <el-upload
        ref="uploadRef"
        :limit="1"
        accept=".xlsx, .xls"
        :headers="upload.headers"
        :action="upload.url + '?updateSupport=' + upload.updateSupport"
        :disabled="upload.isUploading"
        :on-progress="handleFileUploadProgress"
        :on-success="handleFileSuccess"
        :auto-upload="false"
        drag
      >
        <el-icon class="el-icon--upload"><upload-filled /></el-icon>
        <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
        <template #tip>
          <div class="el-upload__tip text-center">
            <div class="el-upload__tip">
              <el-checkbox v-model="upload.updateSupport" />是否更新已经存在的数据
            </div>
            <span>仅允许导入xls、xlsx格式文件。</span>
            <el-link
              type="primary"
              :underline="false"
              style="font-size: 12px; vertical-align: baseline"
              @click="importTemplate"
              >下载模板</el-link
            >
          </div>
        </template>
      </el-upload>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitFileForm">确 定</el-button>
          <el-button @click="upload.open = false">取 消</el-button>
        </div>
      </template>
    </el-dialog>

    <div class="log">
      <AdvancedSearch
        :data="searchData"
        :showDialog="showDialog"
        @handleClose="handleClose"
        @handleSearch="advancedSearch"
        @getCondiName="getCondiName"
        :searchkey="tableKey"
        :options="options"
      ></AdvancedSearch>
    </div>
  </div>
</template>

<script setup name="Xm003">
import { ref, reactive, toRefs, onMounted, onActivated, nextTick } from "vue"

import {
  listNotice,
  getNotice,
  delNotice,
  addNotice,
  updateNotice,
} from "@/api/system/notice"
import {
  XM003_G01,
  XM003_G02,
  XM003_G03,
  XM003_G04,
  XM003_G05,
  XM003_G06,
  XM003_G07,
  XM003_G08,
  XM003_G09,
  XM003_G55,
  XM003_G57,
  XM003_G58,
  XM003_G59,
  XM003_G60,
  XM003_G61,
  dataFlag,
  BLK_dataList,
  XM003_G15_get,
} from "@/api/xm003"
import { getDictType } from "@/api/xm002"
import PageHeader from "@/components/PageHeader"
// 引入进度条组件
import ProgressBar from "@/components/ProgressBar/index.vue"
// 引入自定义表格组件
// import CustomTable from "@/components/CustomTable/index.vue";
import CustomTable from "@/components/CustomTableEV/index.vue"
import CustomTableE from "@/views/taskExecution/reportingWorkInspection/CustomTable.vue"
import GridLayout from "@/components/GridLayout/index.vue"
import AdvancedSearch from "@/components/AdvancedSearch/index.vue"
import { ElMessage } from "element-plus"
import useUserStore from "@/store/modules/user"
const userStore = useUserStore()
// import wps from "../../components/aps/index.vue";
// import wps from "../components/aps/index.vue";
// import ped from "../components/ped/index.vue";
// import wpss from "../components/wpss/index.vue";
// import test from "../components/test/index.vue";
const { proxy } = getCurrentInstance()
// 是否首次加载
const isFirstLoad = ref(true)
const { sys_notice_status, sys_notice_type } = proxy.useDict(
  "sys_notice_status",
  "sys_notice_type",
)
import * as XLSX from "xlsx"
// 当前搜索文本
const currentSearchText = ref("")
import { useI18n } from "vue-i18n"
const { t } = useI18n()

const noticeList = ref([])
const open = ref(false)
const loading = ref(false)
const showSearch = ref(true)
const ids = ref([])
const single = ref(true)
const multiple = ref(true)
const total = ref(0)
const title = ref("")

// 组件引用
const pageHeaderRef = ref(null)
const progressBar = ref(null)
const customTableRef = ref(null)
const editFormRef = ref(null)
const menuRef = ref(null)
const dataRef = ref(null)
const deptRef = ref(null)
const columnRef = ref(null)
const gridLayoutRef = ref(null)

const isAddMode = ref(false)
const showRightPanel = ref(false)
const showGridIcon = ref(true)
const roleDetail = ref(null)
const roleDetailLoading = ref(false)
const currentRoleId = ref(null)
const selectedRows = ref([])
const currentRowIndex = ref(-1)
const isLoading = ref(false)
const hasMoreData = ref(true)
const isNewMode = ref(false)
// const activeTab = ref("0");
const activeTab = ref("0")
const breadcrumbList = ref([
  { name: "全部", value: "0" },
  { name: "进行中", value: "1" },
  { name: "历史", value: "2" },
])

const statusOptions = ref([
  { label: "生成", value: "1" },
  { label: "进行中", value: "2" },
  { label: "结项", value: "3" },
  { label: "关闭", value: "4" },
])
const djOptions = ref([])
/*** 导入参数 */
const upload = reactive({
  // 是否显示弹出层（导入）
  open: false,
  // 弹出层标题（导入）
  title: "",
  // 是否禁用上传
  isUploading: false,
  // 是否更新已经存在的数据
  updateSupport: 0,
  // 设置上传的请求头部
  //   headers: { Authorization: "Bearer " + getToken() },
  // 上传的地址
  url: import.meta.env.VITE_APP_BASE_API + "/system/user/importData",
})

const typeOptions = ref([])
const tableKey = ref("xm003")
const showDialog = ref(false)
const searchData = ref([])
const options = ref([])

const handleBreadcrumbClick = item => {
  activeTab.value = item.value
  queryParams.value.listWhere = item.value
  // 关闭右侧面板
  if (showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }
  getList()
}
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

const activeTabBottom = ref("0")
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
    pageSize: 50,
    searchValue: "",
    listWhere: "0",
    columnCondi: "",
  },
  rules: {
    CP_NO: [{ required: true, message: "不能为空", trigger: "blur" }],
    LH: [{ required: true, message: "不能为空", trigger: "blur" }],
    CP_ID: [{ required: true, message: "不能为空", trigger: "blur" }],
    LH_S_TIME: [{ required: true, message: "不能为空", trigger: "blur" }],
    LH_E_TIME: [{ required: true, message: "不能为空", trigger: "blur" }],
    LH_SUBMIT_TIME: [{ required: true, message: "不能为空", trigger: "blur" }],
    LH_STATUS: [{ required: true, message: "不能为空", trigger: "blur" }],
  },
})

// 上方数据状态
const tableData = ref([])

// 国标表格列配置
const tableColumns = ref([])

const { queryParams, form, rules } = toRefs(data)

const getColumnList = async () => {
  const res = await XM003_G09()
  if (res.code == 200) {
    res.data.forEach(column => {
      if (
        column.columnCode == "LH_CP" ||
        column.columnCode == "LH_DT" ||
        column.columnCode == "LH_LD" ||
        column.columnCode == "LH_JZ" ||
        column.columnCode == "LH_JZ_LD"
      ) {
        column.slot = column.columnCode
      }
    })
    tableColumns.value = res.data
    generateSearchDataFromColumns(res.data)
    getList()
  }
}

/** 查询列表 */
async function getList() {
  loading.value = true
  const res = await XM003_G01(queryParams.value)
  if (res.code == 200) {
    const list = dataFlag == 0 ? BLK_dataList : Array.isArray(res.data) ? res.data : []
    const companyIds = getUniqueOptionValues(companyList.value, list, "LH_CP", "fuzeid")
    const jianzaodanweiIds = getUniqueOptionValues(
      jianzaodanweiList.value,
      list,
      "LH_JZ",
      "jianzaodanweiid",
    )
    let tableDepartmentList = []
    let tableFuzerenList = []
    let tableJianzaorenList = []

    if (companyIds.length > 0) {
      const departmentRes = await XM003_G58({ id: companyIds.join(",") })
      if (departmentRes.code == 200) {
        tableDepartmentList = Array.isArray(departmentRes.data) ? departmentRes.data : []
      }
    }

    const departmentIds = getUniqueOptionValues(
      tableDepartmentList,
      list,
      "LH_DT",
      "fuzebumenid",
    )

    if (departmentIds.length > 0) {
      const fuzerenRes = await XM003_G59({ deptId: departmentIds.join(",") })
      if (fuzerenRes.code == 200) {
        tableFuzerenList = Array.isArray(fuzerenRes.data) ? fuzerenRes.data : []
      }
    }

    if (jianzaodanweiIds.length > 0) {
      const jianzaorenRes = await XM003_G61({ jzId: jianzaodanweiIds.join(",") })
      if (jianzaorenRes.code == 200) {
        tableJianzaorenList = Array.isArray(jianzaorenRes.data) ? jianzaorenRes.data : []
      }
    }

    const formatTableRow = row => {
      const LH_CPValues = normalizeOptionValues(
        companyList.value,
        row.LH_CP ?? row.fuzeid,
      )
      const LH_DTValues = normalizeOptionValues(
        tableDepartmentList,
        row.LH_DT ?? row.fuzebumenid,
      )
      const LH_LDValues = normalizeOptionValues(
        tableFuzerenList,
        row.LH_LD ?? row.fuzerenid,
      )
      const LH_JZValues = normalizeOptionValues(
        jianzaodanweiList.value,
        row.LH_JZ ?? row.jianzaodanweiid,
      )
      const LH_JZ_LDValues = normalizeOptionValues(
        tableJianzaorenList,
        row.LH_JZ_LD ?? row.jianzaorenid,
      )
      const LH_CPName = getNamesByOptionValues(companyList.value, LH_CPValues)
      const LH_DTName = getNamesByOptionValues(tableDepartmentList, LH_DTValues)
      const LH_LDName = getNamesByOptionValues(tableFuzerenList, LH_LDValues)
      const LH_JZName = getNamesByOptionValues(jianzaodanweiList.value, LH_JZValues)
      const LH_JZ_LDName = getNamesByOptionValues(tableJianzaorenList, LH_JZ_LDValues)

      return {
        ...row,
        LH_S_TIME: row?.LH_S_TIME ? String(row.LH_S_TIME) : "",
        LH_E_TIME: row?.LH_E_TIME ? String(row.LH_E_TIME) : "",
        LH_SUBMIT_TIME: row?.LH_SUBMIT_TIME ? String(row.LH_SUBMIT_TIME) : "",
        // LH_STATUS: getNameByValue(statusOptions.value, row.LH_STATUS),
        LH_CPName,
        LH_DTName,
        LH_LDName,
        LH_JZName,
        LH_JZ_LDName,
        xmCpName: LH_CPName,
        xmBmName: LH_DTName,
        xmLdName: LH_LDName,
        xmJzName: LH_JZName,
        xmJzLdName: LH_JZ_LDName,
      }
    }

    tableData.value = list.map(item => {
      const children = Array.isArray(item.children) ? item.children : []
      if (children.length === 1) {
        return formatTableRow(children[0])
      }

      const row = formatTableRow(item)
      if (children.length > 1) {
        row.children = children.map(child => formatTableRow(child))
      }
      return row
    })

    total.value = res.total
    loading.value = false
    if (tableData.value.length > 0) {
      if (!selectedRows.value.id) {
        selectedRows.value = tableData.value[0]
        currentRowIndex.value = 0
        currentRoleId.value = tableData.value[0].id
      } else {
        selectedRows.value = tableData.value[currentRowIndex.value]
      }
      // 在下一个 tick 确保 DOM 更新完成后再设置当前行
      nextTick(() => {
        if (customTableRef.value && customTableRef.value.getTableRef) {
          // 使用表格的 setCurrentRow 方法设置第一行为当前行
          const tableInstance = customTableRef.value.getTableRef()
          if (tableInstance) {
            tableInstance.setCurrentRow(null)
            // form.value = selectedRows.value;
          }
        }
      })
    }
  }
}

/**
 * 通过 value 获取对应的 name
 * @param {Array} list - 对象数组
 * @param {string} value - 要查找的 value
 * @returns {string|null} 返回找到的 name，如果未找到返回 null
 */
function getNameByValue(list, value) {
  const item = list.find(
    item =>
      String(item.value) === String(value) || item.label === value || item.name === value,
  )
  return item ? item.label || item.name : value
}
/**
 * 通过 name 获取对应的 value
 * @param {Array} list - 对象数组
 * @param {string} name - 要查找的 name
 * @returns {string|null} 返回找到的 value，如果未找到返回 null
 */
function getValueByName(list, name) {
  const item = list.find(
    item =>
      item.label === name || item.name === name || String(item.value) === String(name),
  )
  return item ? item.value : null
}

const suoshuChanpinList = ref([]) // 所属产品列表
// 获取所属产品下拉框数据
const getSuoshuChanpinList = async () => {
  const res = await XM003_G55()
  if (res.code == 200) {
    suoshuChanpinList.value = res.data
  }
}

const bztxOptions = ref([]) // 标准体系选项列表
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

const companyList = ref([]) // 负责公司列表
// 获取负责公司下拉框数据
const getCompanyList = async () => {
  const res = await XM003_G57()
  if (res.code == 200) {
    companyList.value = res.data
  }
}

const departmentList = ref([])
const changeDepartment = async value => {
  fuzerenList.value = []
  if (value.length > 0) {
    const res = await XM003_G59({
      deptId: value.join(","),
    })
    if (res.code == 200) {
      fuzerenList.value = res.data
    }
  }
}

const fuzerenList = ref([])
// 获取选择的公司对应的员工
const changeCompany = async value => {
  fuzerenList.value = []
  departmentList.value = []
  if (value.length > 0) {
    const res = await XM003_G58({
      id: value.join(","),
    })
    if (res.code == 200) {
      departmentList.value = res.data
    }
  }
}

// 获取监造单位数组
const jianzaodanweiList = ref([])
const getJianzaodanweiList = async () => {
  const res = await XM003_G60()
  if (res.code == 200) {
    jianzaodanweiList.value = res.data
  }
}

const jianzaorenList = ref([])
// 修改监造单位 获取对应的监造人
const changeJianZao = async value => {
  jianzaorenList.value = []
  if (value.length > 0) {
    const res = await XM003_G61({
      jzId: value.join(","),
    })
    if (res.code == 200) {
      jianzaorenList.value = res.data
    }
  }
}

const MULTI_SELECT_FIELDS = ["LH_CP", "LH_DT", "LH_LD", "LH_JZ", "LH_JZ_LD"]

const toArrayValue = value => {
  if (Array.isArray(value)) return value
  if (value == null || value === "") return []
  return String(value)
    .split(",")
    .map(item => item.trim())
    .filter(Boolean)
}

const normalizeOptionValues = (list, value) => {
  return toArrayValue(value)
    .map(itemValue => {
      const option = list.find(
        item =>
          String(item.value) === String(itemValue) ||
          item.name === itemValue ||
          item.label === itemValue,
      )
      return option ? option.value : itemValue
    })
    .filter(value => value !== undefined && value !== null && value !== "")
}

const getOptionNameByValue = (list, value) => {
  const text = String(value ?? "").trim()
  if (!text) {
    return ""
  }
  const option = list.find(
    item => String(item.value) === text || item.name === text || item.label === text,
  )
  return option ? option.name || option.label : text
}

const getNamesByOptionValues = (list, values) => {
  return toArrayValue(values)
    .map(value => getOptionNameByValue(list, value))
    .filter(Boolean)
    .join(",")
}

const getUniqueOptionValues = (list, rows, field, fallbackField) => {
  return [
    ...new Set(
      rows.flatMap(item =>
        normalizeOptionValues(list, item[field] ?? item[fallbackField]),
      ),
    ),
  ]
}

const normalizeXm003MultiFields = source => {
  if (!source) return source

  return {
    ...source,
    LH: normalizeLhValue(source.LH ?? source.LH_PR),
    LH_CP: toArrayValue(source.LH_CP ?? source.fuzeid),
    LH_DT: toArrayValue(source.LH_DT ?? source.fuzebumenid),
    LH_LD: toArrayValue(source.LH_LD ?? source.fuzerenid),
    LH_JZ: toArrayValue(source.LH_JZ ?? source.jianzaodanweiid),
    LH_JZ_LD: toArrayValue(source.LH_JZ_LD ?? source.jianzaorenid),
  }
}

const normalizeLhValue = value => String(value ?? "").replace(/，/g, ",")

const handleLhInput = value => {
  const nextValue = normalizeLhValue(value)
  form.value.LH = nextValue
  form.value.LH_PR = nextValue
}

const serializeXm003Form = source => {
  const payload = { ...source }
  payload.LH_PR = normalizeLhValue(source.LH_PR)
  MULTI_SELECT_FIELDS.forEach(field => {
    payload[field] = toArrayValue(payload[field]).join(",")
  })
  return payload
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
  form.value = {}
  proxy.resetForm("noticeRef")
}

/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value.pageNum = 1
  queryParams.value.searchValue = currentSearchText.value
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
    LH_S_TIME: "",
    LH_E_TIME: "",
    LH_SUBMIT_TIME: "",
    LH_STATUS: "1",
    LH_CP: [],
    LH_DT: [],
    LH_LD: userStore.nickName,
    LH_JZ: [],
    LH_JZ_LD: [],
    LH_BK: "",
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

// 处理面板切换事件
const handlePanelToggle = isOpen => {
  showRightPanel.value = isOpen

  // 如果关闭右侧面板，重置新增模式
  //   if (!isOpen) {
  //     isAddMode.value = false;
  //   }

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
const submitForm = () => {
  proxy.$refs["noticeRef"].validate(async valid => {
    if (valid) {
      console.log(form.value)
      const payload = serializeXm003Form(form.value)
      if (form.value.id != undefined) {
        const res = await XM003_G03(payload)
        console.log(res, "11111")
        if (res.code == 200) {
          proxy.$modal.msgSuccess("修改成功")
          // selectData.value = form.value;
          if (dataFlag == 0) {
            BLK_dataList.forEach((item, index) => {
              if (item.id === form.value.id) {
                BLK_dataList[index] = {
                  ...BLK_dataList[index],
                  ...payload,
                }
              }
            })
          }
          getList()
        }
      } else {
        const res = await XM003_G02(payload)
        console.log(res, "11111")
        if (res.code == 200) {
          proxy.$modal.msgSuccess("新增成功")
          if (dataFlag == 0) {
            form.value.id = tableData.value.length + 1
            BLK_dataList.push({
              ...form.value,
              ...payload,
            }) // 往模拟数据插入一行
          }
          form.value = {}
          getList()
          isAddMode.value = false
        }
      }
    }
  })
}

/** 删除按钮操作 */
function handleDelete(row) {
  // 检查是否有选中的行
  if (!selectedRows.value.LH) {
    ElMessage.warning("无选中数据")
    return
  }

  let params = {}
  if (selectedRows.value.isChildren) {
    params = { lhId: selectedRows.value.id }
  } else {
    params = { lhPr: selectedRows.value.LH }
  }
  proxy.$modal.confirm("是否确认删除数据项？").then(async function () {
    const res = await XM003_G07(params)
    if (res.code == 200) {
      if (dataFlag == 0) {
        BLK_dataList.forEach((item, index) => {
          if (item.id == noticeIds) {
            BLK_dataList.splice(index, 1)
          }
        })
      }
      proxy.$modal.msgSuccess("删除成功")
      gridLayoutRef.value.closeRight()
      selectedRows.value = []

      getList()
    }
  })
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

const isFoldParentRow = row => Array.isArray(row?.children) && row.children.length > 1

// 修改handleRowClick方法，初始化权限数据
const handleRowClick = (row, rowIndex) => {
  // console.log("点击行1111111:", row, rowIndex)
  //   if (isFoldParentRow(row)) return

  console.log("点击行:", row, rowIndex)
  isAddMode.value = false
  // currentRowIndex.value = rowIndex;
  currentRowIndex.value = tableData.value.findIndex(item => item === row)
  currentRoleId.value = row.id
  selectedRows.value = row
  // 使用深拷贝确保数据独立性
  //   roleDetail.value = JSON.parse(JSON.stringify(row));
  form.value = normalizeXm003MultiFields(JSON.parse(JSON.stringify(row)))
  if (form.value.LH_CP.length > 0) {
    changeCompany(form.value.LH_CP)
  }
  if (form.value.LH_DT.length > 0) {
    changeDepartment(form.value.LH_DT)
  }
  if (form.value.LH_JZ.length > 0) {
    changeJianZao(form.value.LH_JZ)
  }
  // form.value = row;
  // getDetail(row.id);
  console.log("form.value:", form.value)

  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }
}

// 获取详情
const getDetail = async id => {
  const res = await XM003_G08({ id: id })
  if (res.code == 200) {
    form.value = normalizeXm003MultiFields(res.data)
  }
}

// 添加导入弹窗相关变量
const importDialogVisible = ref(false)
const importLoading = ref(false)

// 处理文件上传
const handleFileUpload = async event => {
  const file = event.target.files[0]
  if (!file) return

  try {
    importLoading.value = true

    // 读取Excel文件
    const data = await readFileAsArrayBuffer(file)
    const workbook = XLSX.read(data, { type: "array" })

    // 假设数据在第一个工作表中
    const firstSheetName = workbook.SheetNames[0]
    const worksheet = workbook.Sheets[firstSheetName]

    // 解析为JSON数组
    const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 })

    // 获取表头（第一行）
    const headers = jsonData[0]
    const rows = jsonData.slice(1) // 数据行

    // 验证数据
    const validationErrors = validateExcelData(headers, rows)
    if (validationErrors.length > 0) {
      importLoading.value = false
      ElMessage.error(`数据验证失败：${validationErrors.join(", ")}`)
      return
    }

    // 转换为对象数组
    const dataList = convertToObjects(rows, headers)

    // 调用后端API导入数据
    await importDataToBackend(dataList)

    importDialogVisible.value = false
    ElMessage.success(`导入了${dataList.length}条数据！`)
  } catch (error) {
    console.error("导入失败:", error)
    ElMessage.error("导入失败：" + error.message)
  } finally {
    importLoading.value = false
  }
}

// 读取文件为ArrayBuffer
const readFileAsArrayBuffer = file => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = e => resolve(e.target.result)
    reader.onerror = e => reject(e)
    reader.readAsArrayBuffer(file)
  })
}

// 验证Excel数据
const validateExcelData = (headers, rows) => {
  const errors = []

  // 验证表头是否符合要求
  const requiredHeaders = [
    "项目编号",
    "项目名称",
    "简称",
    "客户名称",
    "开始时间",
    "结项时间",
    "交付时间",
    "状态",
  ]
  const missingHeaders = requiredHeaders.filter(header => !headers.includes(header))
  if (missingHeaders.length > 0) {
    errors.push(`缺少必要列：${missingHeaders.join(", ")}`)
  }

  // 验证每一行数据
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i]
    if (!row[0] || !row[1]) {
      // 假设项目编号和项目名称是必需的
      errors.push(`第${i + 2}行：项目编号或项目名称不能为空`)
    }

    // 可以添加更多的验证规则
    if (row[4] && !isValidDate(row[4])) {
      // 开始时间
      errors.push(`第${i + 2}行：开始时间格式不正确`)
    }
    if (row[5] && !isValidDate(row[5])) {
      // 结项时间
      errors.push(`第${i + 2}行：结项时间格式不正确`)
    }
  }

  return errors
}

// 验证日期格式
const isValidDate = dateStr => {
  if (!dateStr) return true // 允许空值
  const date = new Date(dateStr)
  return date instanceof Date && !isNaN(date)
}

// 转换为对象数组
const convertToObjects = (rows, headers) => {
  return rows.map(row => {
    const obj = {}
    headers.forEach((header, index) => {
      obj[camelCase(header)] = row[index]
    })
    return obj
  })
}

// 将表头转换为驼峰命名
const camelCase = str => {
  return str
    .replace(/[-_\s]+(.)?/g, (match, chr) => (chr ? chr.toUpperCase() : ""))
    .replace(/^\w/, c => c.toLowerCase())
}

// 调用后端API导入数据
const importDataToBackend = async dataList => {
  try {
    const response = await proxy.request({
      url: "/api/project/import",
      method: "post",
      data: dataList,
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (response.code !== 200) {
      throw new Error(response.msg || "导入失败")
    }

    // 重新获取数据列表
    getList()
  } catch (error) {
    throw new Error(error.message || "导入失败")
  }
}

// 处理图标点击
const handleIconClick = icon => {
  if (icon === "add") {
    isAddMode.value = true
    handleAdd()
  } else if (icon === "delete") {
    handleDelete()
  } else if (icon === "refresh") {
    isAddMode.value = false
    handleRefresh()
  } else if (icon === "file") {
    // 处理保存操作（编辑或新增）
    submitForm()
  } else if (icon === "import") {
    handleImport()
  } else if (icon === "export") {
    // 显示更多操作菜单
    // handleExport();
  } else if (icon === "highSearch") {
    // 显示更多操作菜单
    // handleMoreCommand(command);
    showDialog.value = true
  }
}

/** 导入按钮操作 */
function handleImport() {
  if (isAddMode.value) {
    ElMessage.warning("请先退出新增模式")
    return
  }
  upload.title = "导入"
  upload.open = true
}

/** 下载模板操作 */
function importTemplate() {
  proxy.download(
    "system/user/importTemplate",
    {},
    `user_template_${new Date().getTime()}.xlsx`,
  )
}

/**文件上传中处理 */
const handleFileUploadProgress = (event, file, fileList) => {
  upload.isUploading = true
}

/** 文件上传成功处理 */
const handleFileSuccess = (response, file, fileList) => {
  upload.open = false
  upload.isUploading = false
  proxy.$refs["uploadRef"].handleRemove(file)
  proxy.$alert(
    "<div style='overflow: auto;overflow-x: hidden;max-height: 70vh;padding: 10px 20px 0;'>" +
      response.msg +
      "</div>",
    "导入结果",
    { dangerouslyUseHTMLString: true },
  )
  getList()
}

/** 提交上传文件 */
function submitFileForm() {
  proxy.$refs["uploadRef"].submit()
}

// 列发生变化
const columnsChange = newColumns => {
  console.log(newColumns, searchData.value, "fffffff")
  // searchData.value = [];
  const newSearchData = []
  if (newColumns && newColumns.length > 0) {
    newColumns.forEach((ele, index) => {
      searchData.value.forEach(item => {
        console.log(ele.columnCode, item.label)
        if (ele.columnCode === item.label) {
          if (ele.columnOrderBy === 1) {
            item.order = "asc"
          } else {
            item.order = ""
          }
          newSearchData.push(item)
        }
      })
    })
  }
  searchData.value = newSearchData
  console.log(searchData.value, "gggggggggg")
  // if (searchData.value.length > 0) {
  //   searchData.value.sort((a, b) => a.columnOrderBy - b.columnOrderBy);
  // }
  // console.log(searchData.value, "22222222222222222");
}

// 关闭高级组件弹框
const handleClose = () => {
  showDialog.value = false
}

const highSearch = ref("")
// 高级搜索
const advancedSearch = async data => {
  console.log(searchData.value, "searchData.value")
  console.log(data, "拼装好的搜索语句")
  highSearch.value = data
  const params = {
    billName: tableKey.value,
    // condiName: highSearch.value,
    columnCondi: highSearch.value,
  }
  // const res = await getColumnTestList(params);
  // if (res.code == 200) {
  //   tableData.value = res.data;
  // }
}
// 根据列数据生成搜索配置
const generateSearchDataFromColumns = columnsData => {
  const newSearchData = []

  // 遍历配置中的字段
  columnsData.forEach((configItem, index) => {
    // 在获取的列数据中查找匹配的列
    // const matchedColumn = columnsData.find(column => column.prop === configItem.label);

    // if (matchedColumn) {
    // 构造搜索项
    newSearchData.push({
      priority: "",
      name: configItem.columnName, // 使用列定义中的label
      label: configItem.columnCode,
      value: "",
      order: index === 0 ? "asc" : "",
      type: "input",
      option: [],
      fieldCode: configItem.fieldCode,
    })
    // }
  })

  searchData.value = newSearchData
}

// 刷新
const handleRefresh = () => {
  currentSearchText.value = ""
  queryParams.value = {
    pageNum: 1,
    pageSize: 50,
    searchValue: "",
    listWhere: "0",
    columnCondi: "",
  }
  // 关闭右侧面板
  // if (showRightPanel.value && gridLayoutRef.value) {
  gridLayoutRef.value.closeRight()
  // }
  isAddMode.value = false
  getList()
}

// 获取所有项目产品令号信息列表
const tuNoList = ref([])

const handleTuNoChange = value => {
  const selected = tuNoList.value.find(
    item => String(item.cpTuNo ?? "") === String(value ?? ""),
  )
  if (!selected) return

  form.value.CP_TU_NO = selected.cpTuNo ?? value
  form.value.CP_TU_V = selected.cpTuV ?? ""
  form.value.CP_NAME = selected.cpName ?? ""
  form.value.XM_NAME = selected.xmName ?? ""
}

async function getTuNo(params) {
  const res = await XM003_G15_get(params)
  if (res.code == 200) {
    tuNoList.value = res.data
  }
}

// 统一请求方法
const initPageData = async () => {
  await Promise.all([getCompanyList(), getJianzaodanweiList(), getSuoshuChanpinList()])
  getColumnList()
  getBztxOptions()
  getTuNo()
}

// 生命周期钩子
onMounted(async () => {
  initPageData()
})

// 切回来时执行（关键）
onActivated(() => {
  if (isFirstLoad.value) {
    isFirstLoad.value = false
    return
  }
  isAddMode.value = false
  gridLayoutRef.value.closeRight()
  // 非首次，重新拉取数据
  initPageData()
})

const handleCpChange = row => {
  let list = suoshuChanpinList.value.find(res => res.CP_ID == row)

  form.value.CP_NAME = list.CP_NAME ?? ""
  form.value.CP_NO = list.CP_NO ?? ""
  form.value.CP_TU_NO = list.CP_TU_NO ?? ""
  form.value.CP_TU_V = list.CP_TU_V ?? ""

  form.value.CP_XM_INFO = list.CP_XM_INFO ?? ""
  form.value.XM_NAME = list.XM_NAME ?? ""
  form.value.XM_NO = list.XM_NO ?? ""
  form.value.LH_PR = list.LH ?? ""

  form.value.CP_SD_LV = list.CP_SD_LV ?? ""
  form.value.CP_WH = list.CP_WH ?? ""
  form.value.CP_BZ = list.CP_BZ ?? ""

  console.log(list, "99999999999999999999999999999999999")
}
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

    .el-select,
    .el-select.el-select--default {
      width: 100% !important;
      height: auto !important;
    }
    .el-date-editor {
      width: 100% !important;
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
  .btn-style.disabled {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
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
:deep(.bottom-table .el-table__row) {
  // box-shadow: none !important;
  td {
    &:nth-child(3),
    &:nth-child(4) {
      // background-color: #ecfdf3 !important;
      // border-left: 1px soild #94a0b8;
      // box-shadow: -6px -6px 18px 0 rgba(59, 68, 81, 0.75),
      //   4px 4px 18px 0 rgba(0, 0, 0, 0.75) !important;
    }

    &:nth-child(5),
    &:nth-child(6) {
      // background-color: #fef3f2 !important;
      // box-shadow: -6px -6px 18px 0 rgba(59, 68, 81, 0.75),
      //   4px 4px 18px 0 rgba(0, 0, 0, 0.75) !important;
    }
  }
}

/* 梯形面包屑样式 */
.trapezoid-breadcrumb {
  //   background-color: #eaeaea; /* 红色背景 */
  //   color: red;
  //   padding: 8px 20px;
  //   clip-path: polygon(10% 0%, 90% 0%, 100% 100%, 0% 100%); /* 梯形剪裁 */
  //   border: 2px solid #333333; /* 边框 */
  //   font-weight: 500;
  //   position: relative;
  //   display: flex;
  //   align-items: center;
  //   justify-content: center;
  //   min-width: 300px;
  display: flex;
  justify-content: center;
  align-items: center;
  align-content: center;
  margin-left: 0;
  .breadcrumb-item {
    width: 125px;
    height: 38px;
    // margin-top: 10px;
    // line-height: 38px;
    background-image: url("@/assets/tab/normal.png");
    text-align: center;
    font-family: "Alibaba PuHuiTi 3.0";
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    color: #fff;
    margin-top: 9px;
    &.active {
      background-image: url("@/assets/tab/active.png") !important;
      // fill: #272f38;
      // box-shadow: 4px 0 10px 0 rgba(0, 8, 19, 0.35) inset,
      //   -4px 0 10px 0 rgba(0, 8, 19, 0.35) inset,
      //   2px 2px 10px 0 rgba(0, 18, 45, 0.35) inset,
      //   -2px -2px 10px 0 rgba(0, 18, 45, 0.35) inset;
      filter: drop-shadow(-1px -3px 4px rgba(108, 255, 228, 0.25));
      color: #39cbdf;

      //   width: 125px;
      //   height: 38px;
      //   text-align: center;
    }
  }
}

.table-container {
  position: relative; /* 确保蒙版相对于此容器定位 */
  flex: 1;
  min-height: 0;
  overflow: hidden;
  /* 其他现有样式... */

  .overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(255, 255, 255, 0.3); /* 白色半透明蒙版 */
    backdrop-filter: blur(2px); /* 可选：模糊效果 */
    z-index: 10; /* 确保蒙版在表格之上 */
    cursor: not-allowed; /* 显示禁止点击的光标 */
    pointer-events: auto; /* 确保蒙版可以拦截点击事件 */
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
</style>
