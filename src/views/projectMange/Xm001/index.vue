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
            <img src="@/assets/left_icons/delete.svg" alt="Delete" title="删除" />
          </div>
          <div class="icon-item" @click="handleIconClick('file')">
            <img src="@/assets/left_icons/file.svg" alt="Save" title="保存" />
          </div>
          <div class="icon-item" @click="handleIconClick('refresh')">
            <img src="@/assets/header_icons/refresh.svg" alt="Refresh" title="刷新" />
          </div>
          <div
            class="icon-item"
            :class="{ disabled: isAddMode }"
            @click="handleIconClick('import')"
          >
            <img src="@/assets/header_icons/import.svg" alt="Import" title="导入" />
          </div>
          <div
            class="icon-item"
            :class="{ disabled: isAddMode }"
            @click="handleIconClick('export')"
          >
            <img src="@/assets/header_icons/export.svg" alt="Export" title="导出" />
          </div>
          <div
            class="icon-item"
            :class="{ disabled: isAddMode }"
            @click="handleIconClick('highSearch')"
          >
            <img
              src="@/assets/left_icons/high.png"
              alt="Advanced Search"
              title="高级搜索"
            />
          </div>
        </div>
      </div>
      <div class="trapezoid-breadcrumb">
        <div
          v-for="item in BREADCRUMB_LIST"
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
      storageKey="xm001RightPanelWidth"
      @panel-toggle="handlePanelToggle"
    >
      <!-- 左侧面板内容 -->
      <template #left-panel>
        <!-- 自定义表格 -->
        <div class="table-container" ref="tableContainerRef">
          <!-- 蒙版层 -->
          <div v-if="isAddMode && showRightPanel" class="overlay" @click.stop></div>
          <!--上面表格 height="100%" -->
          <CustomTable
            ref="customTableRef"
            :data="tableData"
            :columns="tableColumns"
            :loading="loading"
            row-key="xmId"
            :showSelection="false"
            :showSearchIcons="false"
            :showTotalCount="false"
            @selection-change="handleSelectionChange"
            @row-click="handleRowClick"
            @column-order-change="columnsChange"
          >
            <template #rizhi="{ row }">
              <img src="@/assets/tab/detail.png" />
            </template>
            <template #xmCp="{ row }">
              {{ row.xmCpName }}
            </template>
            <template #xmLd="{ row }">
              {{ row.xmLdName }}
            </template>
            <template #xmJz="{ row }">
              {{ row.xmJzName }}
            </template>
            <template #xmJzLd="{ row }">
              {{ row.xmJzLdName }}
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
          <el-form ref="xm001DetailRef" :model="form" :rules="rules" label-width="100px">
            <el-row>
              <!-- <el-col :span="24">
                <el-form-item label="项目编号" prop="xmNo">
                  <el-input v-model="form.xmNo" placeholder="" />
                </el-form-item>
              </el-col> -->
              <el-col :span="24">
                <el-form-item label="项目名称" prop="xmName">
                  <el-input v-model="form.xmName" placeholder="" />
                </el-form-item>
              </el-col>
              <!-- <el-col :span="24">
                <el-form-item label="简称">
                  <el-input v-model="form.xmSName" placeholder="" />
                </el-form-item>
              </el-col> -->
              <el-col :span="24">
                <el-form-item label="客户名称" prop="khName">
                  <el-autocomplete
                    v-model="form.khName"
                    :fetch-suggestions="getCustomerList"
                    clearable
                    class="w-50"
                    placeholder=""
                    @select="handleSelect"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="开始时间">
                  <el-date-picker
                    v-model="form.xmSTime"
                    type="date"
                    format="YYYY-MM-DD"
                    value-format="YYYY-MM-DD"
                    placeholder="选择日期"
                  ></el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="结项时间">
                  <el-date-picker
                    v-model="form.xmETime"
                    type="date"
                    format="YYYY-MM-DD"
                    value-format="YYYY-MM-DD"
                    placeholder="选择日期"
                  ></el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="交付时间">
                  <el-date-picker
                    v-model="form.xmSubmitTime"
                    type="date"
                    format="YYYY-MM-DD"
                    value-format="YYYY-MM-DD"
                    placeholder="选择日期"
                  ></el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="状态">
                  <el-select v-model="form.xmStatus">
                    <el-option
                      v-for="item in XM_STATUS_OPTIONS"
                      :key="item.value"
                      :label="item.name"
                      :value="item.name"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="负责公司">
                  <el-select
                    filterable
                    multiple
                    @change="changeCompany"
                    v-model="form.xmCp"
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
                <el-form-item label="项目经理">
                  <el-select filterable multiple v-model="form.xmLd">
                    <el-option
                      v-for="item in XM_LDList"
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
                    v-model="form.xmJz"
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
                  <el-select filterable multiple v-model="form.xmJzLd">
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
                <el-form-item label="文件资料">
                  <!-- 替换为Element Plus上传组件 -->
                  <el-upload
                    ref="fileUploadRef"
                    class="file-uploader"
                    :action="fileUploadUrl"
                    :headers="uploadHeaders"
                    :multiple="false"
                    :limit="5"
                    :on-exceed="handleExceed"
                    :on-success="handleFileUploadSuccess"
                    :on-error="handleFileUploadError"
                    :on-remove="handleFileRemove"
                    :file-list="fileList"
                    :disabled="!isAddMode && !form.xmId"
                    accept=".doc,.docx,.pdf,.xls,.xlsx,.jpg,.png"
                  >
                    <el-button size="small" type="primary">点击上传</el-button>
                    <template #tip>
                      <div class="el-upload__tip">
                        可上传doc、docx、pdf、xls、xlsx、jpg、png格式文件，最多上传5个
                      </div>
                    </template>
                  </el-upload>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="备注">
                  <el-input
                    v-model="form.xmBk"
                    row="3"
                    type="textarea"
                    placeholder="请输入备注"
                  />
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </template>
    </GridLayout>

    <!-- 进度条 -->
    <ProgressBar ref="progressBar" />
    <div class="log">
      <AdvancedSearch
        :data="searchData"
        :showDialog="showDialog"
        @handleClose="handleClose"
        @handleSearch="advancedSearch"
        @getCondiName="getCondiName"
        :searchkey="tableKey2"
        :options="options"
      ></AdvancedSearch>
    </div>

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
  </div>
</template>

<script setup name="XM001">
// API导入
import {
  XM001_G01,
  XM001_G02,
  XM001_G03,
  XM001_G04,
  XM001_G05,
  XM001_G07,
  XM001_G09,
  XM001_G55,
  XM001_G56,
  XM001_G57,
  XM001_G58,
  XM001_G59,
  Xm002_getColumnCondi,
} from "@/api/xm001/index"

// 组件导入
import ProgressBar from "@/components/ProgressBar/index.vue"
import CustomTable from "@/components/CustomTableE/index.vue"
import GridLayout from "@/components/GridLayout/index.vue"
import AdvancedSearch from "@/components/AdvancedSearch/index.vue"
import { getToken } from "@/utils/auth"
// 工具导入
import {
  ref,
  reactive,
  toRefs,
  onMounted,
  onActivated,
  nextTick,
  getCurrentInstance,
} from "vue"
import { ElNotification, ElMessageBox, ElMessage } from "element-plus"
import { useI18n } from "vue-i18n"
import { Search, UploadFilled } from "@element-plus/icons-vue"

import {
  BREADCRUMB_LIST,
  XM_STATUS_OPTIONS,
  FORM_RULES,
  UPLOAD_CONFIG,
} from "./xm001.constants"

// 初始化
const { proxy } = getCurrentInstance()
const { t } = useI18n()
// 是否首次加载
const isFirstLoad = ref(true)

// 上传相关配置
const upload = reactive({
  // 设置上传的一些配置,暂时没用
  open: false,
  isUploading: false,
  title: "",
  url: "",
  updateSupport: 0,
  headers: {
    Authorization: "Bearer " + localStorage.getItem("token"),
  },
})
// 基础变量
const currentSearchText = ref("")
const isAddMode = ref(false)
const showRightPanel = ref(false)
const showGridIcon = ref(true)
const loading = ref(false)
const isLoading = ref(false)
const activeTab = ref("0")
const selectedRows = ref([])
const currentRowIndex = ref(-1)
const currentRoleId = ref(null)
const showDialog = ref(false)

// 组件引用
const progressBar = ref(null)
const customTableRef = ref(null)
const gridLayoutRef = ref(null)
const uploadRef = ref(null)
const fileUploadRef = ref(null) // 文件上传组件引用

// 文件上传相关
const fileUploadUrl = ref(
  import.meta.env.VITE_APP_BASE_API + "/project/Xm001/XM001_G60_post",
)
const uploadHeaders = ref({
  Authorization: "Bearer " + getToken(),
})
const fileList = ref([]) // 已上传文件列表

const buildUploadFileList = fileUrlValue => {
  if (!fileUrlValue) {
    return []
  }

  const urlList = Array.isArray(fileUrlValue)
    ? fileUrlValue
    : String(fileUrlValue)
        .split(",")
        .map(item => item.trim())
        .filter(Boolean)

  return urlList.map((url, index) => {
    const fileName = decodeURIComponent(url.split("/").pop() || ` `)
    return {
      name: fileName,
      url,
      status: "success",
      uid: `${Date.now()}-${index}`,
    }
  })
}

const syncUploadFileList = fileUrlValue => {
  fileList.value = buildUploadFileList(fileUrlValue)
}

function convertToArray(value) {
  if (!value) return []
  // 如果已经是数组，直接返回
  if (Array.isArray(value)) return value
  // 如果是字符串且包含逗号，按逗号分割
  if (typeof value === "string" && value.includes(",")) {
    return value.split(",").map(item => item.trim())
  }
  // 单个值的情况
  return [String(value)]
}

function normalizeSelectValues(list, value) {
  return convertToArray(value)
    .map(itemValue => {
      const option = list.find(
        item => String(item.value) === String(itemValue) || item.name === itemValue,
      )
      return option ? option.value : itemValue
    })
    .filter(value => value !== undefined && value !== null && value !== "")
}

/**
 * 通过 name 获取对应的 value
 * @param {Array} list - 对象数组
 * @param {string} name - 要查找的 name
 * @returns {string|null} 返回找到的 value，如果未找到返回 null
 */
function getValueByName(list, name) {
  const item = list.find(
    item => item.name === name || String(item.value) === String(name),
  )
  return item ? item.value : name
}

function getValuesByNames(list, names) {
  if (!names || names.length === 0) {
    return ""
  }
  return normalizeSelectValues(list, names).join(",")
}

/**
 * 通过 value 获取对应的 name
 * @param {Array} list - 对象数组
 * @param {string} value - 要查找的 value
 * @returns {string|null} 返回找到的 name，如果未找到返回 null
 */
function getNameByValue(list, value) {
  const item = list.find(item => String(item.value) === String(value))
  return item ? item.name : null
}

function getOptionNameByValue(list, value) {
  const text = String(value ?? "").trim()
  if (!text) {
    return ""
  }
  const item = list.find(
    item => String(item.value) === text || String(item.value) === text,
  )
  return item ? item.name : text
}

/**
 * 通过 values 获取对应的 names
 * @param list
 * @param values
 */
function getNamesByValues(list, values) {
  if (!values || values.length === 0) {
    return ""
  }
  const nameList = values
    .map(value => {
      return getNameByValue(list, value)
    })
    .filter(name => name)
  return nameList.join(",")
}

function getNamesByOptionValues(list, values) {
  return convertToArray(values)
    .map(value => getOptionNameByValue(list, value))
    .filter(Boolean)
    .join(",")
}

// 下拉列表数据
const customerList = ref([])
const companyList = ref([])
const XM_LDList = ref([])
const jianzaodanweiList = ref([])
const jianzaorenList = ref([])
const options = ref([])
const searchData = ref([])

// 表格相关
const tableData = ref([])
const tableColumns = ref([])
const tableKey2 = ref("VD_TC_PR_INFO")

// 上传相关配置
const uploadList = reactive({
  open: false,
  isUploading: false,
  title: "",
  url: import.meta.env.VITE_APP_BASE_API + "/project/Xm001/XM001_G04_post",
  updateSupport: 0,
  headers: {
    Authorization: "Bearer " + getToken(),
  },
})

// 表单数据
const data = reactive({
  form: {
    xmFileUrl: "", // 新增文件URL字段
  },
  queryParams: {
    pageNum: 1,
    pageSize: 50,
    searchValue: "",
    listWhere: "0",
    columnCondi: "",
  },
  rules: FORM_RULES,
})

const { queryParams, form, rules } = toRefs(data)

// ============ 文件上传相关方法 ============
// 文件上传数量超出限制
const handleExceed = (files, fileList) => {
  ElMessage.warning(
    `当前限制选择 5 个文件，本次选择了 ${files.length} 个，共选择了 ${
      files.length + fileList.length
    } 个`,
  )
}

// 文件上传成功处理
const handleFileUploadSuccess = (response, file, fileList) => {
  if (response.code === 200) {
    // 保存文件URL到表单
    form.value.xmFileUrl = response.data.url || ""
    syncUploadFileList(form.value.xmFileUrl)
    ElMessage.success("文件上传成功")
  } else {
    ElMessage.error(response.msg || "文件上传失败")
  }
}

// 文件上传失败处理
const handleFileUploadError = (err, file, fileList) => {
  ElMessage.error("文件上传失败：" + (err.message || "服务器错误"))
}

// 文件移除处理
const handleFileRemove = (file, fileList) => {
  // 清空文件URL
  if (fileList.length === 0) {
    form.value.xmFileUrl = ""
  }
  syncUploadFileList(form.value.xmFileUrl)
  ElMessage.info("已移除文件：" + file.name)
}

// ============ 方法定义 ============

// 获取高级搜索条件名称
const getCondiName = () => {
  Xm002_getColumnCondi().then(res => {
    if (res.code === 200) {
      options.value = res.data
    }
  })
}

// 获取表格列配置
const getColumnList = async () => {
  const res = await XM001_G09()
  if (res.code == 200) {
    // 暂时隐藏父项目ID的列 columnCode="xmPId"
    res.data.forEach(column => {
      if (
        column.columnCode == "xmCp" ||
        column.columnCode == "xmLd" ||
        column.columnCode == "xmJz" ||
        column.columnCode == "xmJzLd"
      ) {
        column.slot = column.columnCode
      }
    })
    tableColumns.value = res.data.filter(column => column.columnCode !== "xmPId")
    generateSearchDataFromColumns(res.data)
    getList()
  }
}

// 查询列表数据
async function getList() {
  loading.value = true
  const res = await XM001_G01(queryParams.value)
  if (res.code == 200) {
    const list = Array.isArray(res.data) ? res.data : []
    list.forEach(item => {
      console.log("item", item.xmJz)
    })
    const companyIds = [
      ...new Set(
        list.flatMap(item => normalizeSelectValues(companyList.value, item.xmCp)),
      ),
    ]
    const jianzaodanweiIds = [
      ...new Set(
        list.flatMap(item => normalizeSelectValues(jianzaodanweiList.value, item.xmJz)),
      ),
    ]
    console.log("jianzaodanweiIds", jianzaodanweiIds)
    let tableXmLdList = []
    let tableJianzaorenList = []

    if (companyIds.length > 0) {
      const xmLdRes = await XM001_G57({ id: companyIds.join(",") })
      if (xmLdRes.code == 200) {
        tableXmLdList = Array.isArray(xmLdRes.data) ? xmLdRes.data : []
      }
    }

    /* if (jianzaodanweiIds.length > 0) {
      const jianzaorenRes = await XM001_G59({ jzId: jianzaodanweiIds.join(",") })
      if (jianzaorenRes.code == 200) {
        tableJianzaorenList = Array.isArray(jianzaorenRes.data) ? jianzaorenRes.data : []
      }
    }*/

    const transformedData = list.map(item => {
      const xmCpValues = normalizeSelectValues(companyList.value, item.xmCp)
      const xmLdValues = normalizeSelectValues(tableXmLdList, item.xmLd)
      const xmJzValues = normalizeSelectValues(jianzaodanweiList.value, item.xmJz)
      // const xmJzLdValues = normalizeSelectValues(tableJianzaorenList, item.xmJzLd)

      return {
        ...item, // 保留原有所有字段
        xmStatus: getNameByValue(XM_STATUS_OPTIONS, item.xmStatus),
        xmCp: xmCpValues.join(","),
        xmCpName: getNamesByOptionValues(companyList.value, xmCpValues),
        xmLdName: getNamesByOptionValues(tableXmLdList, xmLdValues),
        xmJzName: getNamesByOptionValues(jianzaodanweiList.value, xmJzValues),
        // xmJzLdName: getNamesByOptionValues(tableJianzaorenList, xmJzLdValues),
      }
    })

    tableData.value = transformedData

    if (tableData.value.length > 0) {
      if (!selectedRows.value.xmId) {
        selectedRows.value = tableData.value[0]
        currentRowIndex.value = 0
        currentRoleId.value = tableData.value[0].xmId
      } else {
        selectedRows.value = tableData.value[currentRowIndex.value]
      }

      nextTick(() => {
        if (customTableRef.value && customTableRef.value.getTableRef) {
          const tableInstance = customTableRef.value.getTableRef()
          if (tableInstance) {
            tableInstance.setCurrentRow(null)
          }
        }
      })
    }
  }
  loading.value = false
}

// 获取客户列表
const initCustomerList = async () => {
  const res = await XM001_G55()
  if (res.code == 200) {
    customerList.value = res.data.map(item => ({
      name: item.khName,
      value: item.khName,
    }))
  }
}

// 搜索客户
const getCustomerList = async (queryString, cb) => {
  const results = queryString
    ? customerList.value.filter(item => item.name.includes(queryString))
    : customerList.value
  cb(results)
}

// 选择客户回调
const handleSelect = item => {
  console.log(item)
}

// 获取负责公司列表
const getCompanyList = async () => {
  const res = await XM001_G56()
  if (res.code == 200) {
    companyList.value = res.data
  }
}

// 切换公司获取对应员工
const changeCompany = async companyIds => {
  XM_LDList.value = []
  const ids = convertToArray(companyIds)
  if (ids.length > 0) {
    const res = await XM001_G57({ id: ids.join(",") })
    if (res.code == 200) {
      XM_LDList.value = res.data
    }
  }
  return XM_LDList.value
}

// 获取监造单位列表
const getJianzaodanweiList = async () => {
  const res = await XM001_G58()
  if (res.code == 200) {
    jianzaodanweiList.value = res.data
  }
}

// 切换监造单位获取对应监造人
const changeJianZao = async value => {
  jianzaorenList.value = []
  const ids = convertToArray(value)
  if (ids.length > 0) {
    const res = await XM001_G59({ jzId: ids.join(",") })
    if (res.code == 200) {
      jianzaorenList.value = res.data
    }
  }
  return jianzaorenList.value
}

// 搜索按钮操作
function handleQuery() {
  queryParams.value.pageNum = 1
  queryParams.value.searchValue = currentSearchText.value
  getList()
}

// 新增按钮操作
function handleAdd() {
  isAddMode.value = true
  // 清空文件列表
  fileList.value = []
  form.value = {
    xmId: "",
    xmNo: "",
    xmName: "",
    xmSName: "",
    khName: "",
    xmSTime: "",
    xmETime: "",
    xmSubmitTime: "",
    xmStatus: "未开始",
    xmCp: "",
    xmLd: "",
    xmJz: "",
    xmJzLd: "",
    xmFileUrl: "", // 初始化文件URL
    xmBk: "",
    chuangjianren: "",
    chuangjianTime: "",
    xiugairen: "",
    xiugaiTime: "",
  }

  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }
}

// 处理面板切换
const handlePanelToggle = isOpen => {
  showRightPanel.value = isOpen
}

// 表格选择变化
const handleSelectionChange = selection => {
  selectedRows.value = selection
}

// 提交表单
const submitForm = async () => {
  // 获取表单实例
  const xm001DetailRef = proxy.$refs["xm001DetailRef"]
  if (!xm001DetailRef) return
  xm001DetailRef.validate(valid => {
    if (valid) {
      const xm001DataModel = {
        xmId: form.value.xmId,
        xmNo: form.value.xmNo,
        xmName: form.value.xmName,
        xmSName: form.value.xmSName,
        khName: form.value.khName,
        xmSTime: form.value.xmSTime.replace(/-/g, ""),
        xmETime: form.value.xmETime.replace(/-/g, ""),
        xmSubmitTime: form.value.xmSubmitTime.replace(/-/g, ""),
        xmStatus: getValueByName(XM_STATUS_OPTIONS, form.value.xmStatus),
        xmCp: getValuesByNames(companyList.value, form.value.xmCp),
        xmLd: getValuesByNames(XM_LDList.value, form.value.xmLd),
        xmJz: getValuesByNames(jianzaodanweiList.value, form.value.xmJz),
        xmJzLd: getValuesByNames(jianzaorenList.value, form.value.xmJzLd),
        xmFileUrl: form.value.xmFileUrl || "", // 使用上传的文件URL
        xmBk: form.value.xmBk,
      }

      // 编辑模式
      if (form.value.xmId != undefined && form.value.xmId !== "") {
        XM001_G03(xm001DataModel)
          .then(res => {
            if (res.code === 200) {
              proxy.$modal.msgSuccess("修改成功")
              getList()
              isAddMode.value = false
            } else {
              proxy.$modal.msgError(res.msg || "修改失败")
            }
          })
          .catch(err => {
            proxy.$modal.msgError("修改失败：" + err.message)
          })
      }
      // 新增模式
      else {
        XM001_G02(xm001DataModel)
          .then(res => {
            if (res.code === 200) {
              proxy.$modal.msgSuccess("新增成功")
              getList()
              isAddMode.value = false
            } else {
              proxy.$modal.msgError(res.msg || "新增失败")
            }
          })
          .catch(err => {
            proxy.$modal.msgError("新增失败：" + err.message)
          })
      }
    } else {
      proxy.$modal.msgError("表单验证失败,请填写必填项！")
    }
  })
}

// 删除操作
function handleDelete() {
  if (!selectedRows.value || !selectedRows.value.xmId) {
    ElMessage.warning("无选中数据")
    return
  }

  const x001Id = selectedRows.value.xmId
  proxy.$modal.confirm("是否确认删除数据项？").then(function () {
    XM001_G07({ xmId: x001Id })
      .then(res => {
        if (res.code === 200) {
          proxy.$modal.msgSuccess("删除成功")
          selectedRows.value = []
          gridLayoutRef.value.closeRight()
          getList()
        } else {
          proxy.$modal.msgError(res.msg || "删除失败")
        }
      })
      .catch(err => {
        proxy.$modal.msgError("删除失败：" + err.message)
      })
  })
}

//日期格式化函数将yyyyMMDD转为YYYY-MM-DD
const formatDate = dateStr => {
  if (!dateStr) return ""

  // 如果是时间戳，先转成日期字符串
  if (typeof dateStr === "number") {
    if (dateStr.toString().length === 13) {
      // 毫秒级时间戳
      const date = new Date(dateStr)
      return (
        date.getFullYear() +
        "-" +
        String(date.getMonth() + 1).padStart(2, "0") +
        "-" +
        String(date.getDate()).padStart(2, "0")
      )
    }
    dateStr = dateStr.toString()
  }

  if (dateStr.length === 8) {
    return `${dateStr.substring(0, 4)}-${dateStr.substring(4, 6)}-${dateStr.substring(
      6,
      8,
    )}`
  }

  return dateStr
}

// 行点击事件
const handleRowClick = async (row, rowIndex) => {
  isAddMode.value = false
  currentRowIndex.value = tableData.value.findIndex(item => item === row)
  currentRoleId.value = row.xmId
  selectedRows.value = row

  const selectRow = JSON.parse(JSON.stringify(row))
  console.log("选中行数据：**************", selectRow)

  const companyIds = normalizeSelectValues(companyList.value, selectRow.xmCp)
  const jianzaodanweiIds = normalizeSelectValues(jianzaodanweiList.value, selectRow.xmJz)

  await Promise.all([changeCompany(companyIds), changeJianZao(jianzaodanweiIds)])

  form.value = {
    xmId: selectRow.xmId,
    xmNo: selectRow.xmNo || "",
    xmName: selectRow.xmName || "",
    xmSName: selectRow.xmSName || "",
    khName: selectRow.khName || "",
    xmSTime: formatDate(selectRow.xmSTime),
    xmETime: formatDate(selectRow.xmETime),
    xmSubmitTime: formatDate(selectRow.xmSubmitTime),
    xmStatus: selectRow.xmStatus || "",
    xmCp: companyIds,
    xmLd: normalizeSelectValues(XM_LDList.value, selectRow.xmLd),
    xmJz: jianzaodanweiIds,
    xmJzLd: normalizeSelectValues(jianzaorenList.value, selectRow.xmJzLd),
    xmFileUrl: selectRow.xmFileUrl || "", // 赋值文件URL
    xmBk: selectRow.xmBk || "",
  }
  syncUploadFileList(form.value.xmFileUrl)

  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }
}

// 导入操作
const handleImport = () => {
  if (isAddMode.value) {
    ElMessage.warning("请先退出新增模式")
    return
  }
  upload.title = "导入"
  upload.open = true
}

// 导出操作
const handleExport = () => {
  XM001_G05({})
    .then(res => {
      if (!res) {
        ElMessage.error("导出失败")
        return
      }
      const blob = new Blob([res], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      })
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.href = url
      link.setAttribute("download", "项目导出列表.xlsx")
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
      ElMessage.success("导出成功")
    })
    .catch(err => {
      ElMessage.error("导出失败：" + err.message)
    })
}

// 图标点击处理
const handleIconClick = icon => {
  switch (icon) {
    case "add":
      isAddMode.value = true
      handleAdd()
      break
    case "delete":
      handleDelete()
      break
    case "refresh":
      isAddMode.value = false
      handleRefresh()
      break
    case "file":
      submitForm()
      break
    case "import":
      handleImport()
      break
    case "export":
      handleExport()
      break
    case "highSearch":
      showDialog.value = true
      break
  }
}

/** 导入按钮操作 */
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
  // 修复uploadRef调用方式
  if (uploadRef.value) {
    uploadRef.value.clearFiles()
  }
  proxy.$alert(
    "<div style='overflow: auto;overflow-x: hidden;max-height: 70vh;padding: 10px 20px 0;'>" +
      (response.msg || "导入成功") +
      "</div>",
    "导入结果",
    { dangerouslyUseHTMLString: true },
  )
  getList()
}

/** 提交上传文件 */
function submitFileForm() {
  if (uploadRef.value) {
    uploadRef.value.submit()
  }
}

// 列发生变化
const columnsChange = newColumns => {
  const newSearchData = []
  if (newColumns && newColumns.length > 0) {
    newColumns.forEach(ele => {
      searchData.value.forEach(item => {
        if (ele.columnCode === item.label) {
          item.order = ele.columnOrderBy === 1 ? "asc" : ""
          newSearchData.push(item)
        }
      })
    })
  }
  searchData.value = newSearchData
}

// 关闭高级搜索弹窗
const handleClose = () => {
  showDialog.value = false
}

// 高级搜索
const advancedSearch = async data => {
  queryParams.value.searchValue = currentSearchText.value
  queryParams.value.columnCondi = data
  queryParams.value.pageNum = 1
  getList()
}

// 根据列生成搜索配置
const generateSearchDataFromColumns = columnsData => {
  const newSearchData = []
  columnsData.forEach((configItem, index) => {
    newSearchData.push({
      priority: "",
      name: configItem.columnName,
      label: configItem.columnCode,
      value: "",
      order: index === 0 ? "asc" : "",
      type: "input",
      option: [],
      fieldCode: configItem.fieldCode,
    })
  })
  searchData.value = newSearchData
}

// 刷新数据
const handleRefresh = () => {
  currentSearchText.value = ""
  queryParams.value = {
    pageNum: 1,
    pageSize: 50,
    searchValue: "",
    listWhere: "0",
    columnCondi: "",
  }

  if (showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }
  isAddMode.value = false
  // 清空文件列表
  fileList.value = []
  getList()
}

// 面包屑点击
const handleBreadcrumbClick = item => {
  activeTab.value = item.value
  queryParams.value.listWhere = item.value
  // 关闭右侧面板
  if (showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }
  getList()
}

// 统一请求方法
const initPageData = async () => {
  await Promise.all([getCompanyList(), getJianzaodanweiList(), initCustomerList()])
  getColumnList()
}

// 第一次进入
onMounted(() => {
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
</script>

<style lang="scss" scoped>
@import "./xm001.scss";
</style>
