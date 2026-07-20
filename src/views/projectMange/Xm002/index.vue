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
            @click="handleIconClick('delete')"
            :class="{ disabled: isAddMode }"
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
            @click="handleIconClick('import')"
            :class="{ disabled: isAddMode }"
          >
            <img src="@/assets/header_icons/import.svg" alt="Add" title="导入" />
          </div>
          <div
            class="icon-item"
            @click="handleIconClick('export')"
            :class="{ disabled: isAddMode }"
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
      storageKey="xm002RightPanelWidth"
      @panel-toggle="handlePanelToggle"
    >
      <!-- 左侧面板内容 -->
      <template #left-panel>
        <!-- 自定义表格 -->
        <!-- <div v-if="showOverlay" class="overlay" @click="closeOverlay"></div> -->
        <div v-if="isAddMode  && showRightPanel" class="overlay" @click.stop></div>
        <!-- {{ selectedRows }} -->
        <div class="table-container" ref="tableContainerRef" @scroll="handleTableScroll">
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
          <el-form ref="noticeRef" :model="form" :rules="rules" label-width="118px">
            <el-row>
              <el-col :span="24">
                <el-form-item prop="CP_NO" label="工作令号">
                  <el-input v-model="form.CP_NO" placeholder=""  />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item prop="CP_NAME" label="产品名称">
                  <el-input v-model="form.CP_NAME" placeholder=""  />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item prop="CP_S_NAME" label="简称">
                  <el-input v-model="form.CP_S_NAME" placeholder="" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item prop="CP_TU_NO" label="图号">
                  <el-input v-model="form.CP_TU_NO" placeholder=""  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item prop="CP_TU_V" label="版本">
                  <el-input v-model="form.CP_TU_V" placeholder=""  />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="所属项目" prop="XM_ID">

                  <!-- <el-autocomplete
                    v-model="projectNameInput"
                    :fetch-suggestions="getCustomerList"
                    :trigger-on-focus="true"
                    clearable
                    class="w-50"
                    placeholder=""
                    @clear="handleProjectClear"
                    @input="handleProjectInput"
                    @select="handleSelect"
                  /> -->
                  <el-select v-model="form.XM_ID" filterable>
                    <el-option
                      v-for="item in customerList"
                      :key="item.value"
                      :label="item.value"
                      :value="item.code"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="产品类型">
                  <el-select v-model="form.CP_TYPE" clearable>
                    <el-option
                      v-for="item in productTypeOptions"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
               <el-col :span="12">
                <el-form-item label="标准体系">
                  <div style="width: 100%;display: flex;align-items: center;">

                    <el-select v-model="form.CP_BZ" @change="setCp" clearable>
                      <el-option
                        v-for="item in bztxOptions"
                        :key="item.code"
                        :label="item.name"
                        :value="item.name"
                      ></el-option>
                    </el-select>

                    <el-select clearable v-model="form.CP_BZ_ITEM" style="width: 70% !important;margin-left: 10px;" v-if="form.CP_BZ=='船标'">
                      <el-option
                        v-for="item in gy_system_subcategory"
                        :key="item.label"
                        :label="item.label"
                        :value="item.label"
                      ></el-option>
                    </el-select>

                  </div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item prop="CP_STATUS" label="状态">

                  <el-select clearable v-model="form.CP_STATUS">
                    <el-option
                      v-for="item in statusOptions"
                      :key="item.code"
                      :label="item.name"
                      :value="item.code"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item prop="CP_SD_LV" label="容器类别">
                  <el-select clearable v-model="form.CP_SD_LV"   allow-create  filterable>
                    <el-option
                      v-for="item in typeLevelOptions"
                      :key="item.code"
                      :label="item.name"
                      :value="item.code"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="容器位号" prop="CP_WH">
                  <el-input v-model="form.CP_WH" placeholder="" />
                </el-form-item>
              </el-col>
              <!-- <el-col :span="12">
                <el-form-item label="等级">
                  <el-select v-model="form.CP_DJ_LV">
                    <el-option
                      v-for="item in djOptions"
                      :key="item.code"
                      :label="item.name"
                      :value="item.code"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="产品路线">
                  <el-input v-model="form.CP_M_PATH" placeholder="" />
                </el-form-item>
              </el-col> -->
              <el-col :span="24">
                <el-form-item label="技术规范要求">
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
                    :disabled="!isAddMode && !form.CP_ID"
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
              <!-- <el-col :span="24">
                <el-form-item label="客户产品编码">
                  <el-input v-model="form.CMP_NO" placeholder="" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="客户产品名称">
                  <el-input v-model="form.CMP_NAME" placeholder="" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="客户上级产品编码">
                  <el-input v-model="form.CMP_P_NO" placeholder="" />
                </el-form-item>
              </el-col>

              <el-col :span="24">
                <el-form-item label="客户上级产品名称">
                  <el-input v-model="form.CMP_P_NAME" placeholder="" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="客户其他描述">
                  <el-input v-model="form.CMP_OTHER" placeholder="" />
                </el-form-item>
              </el-col> -->
              <el-col :span="24">
                <el-form-item label="备注">
                  <el-input
                    v-model="form.CP_BK"
                    row="3"
                    type="textarea"
                    placeholder="请输入备注"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="24" v-if="form.productId">
                <el-form-item label="创建人">
                  <el-input v-model="form.CREATE_BY" placeholder="" disabled />
                </el-form-item>
              </el-col>
              <el-col :span="24" v-if="form.productId">
                <el-form-item label="创建时间">
                  <el-input v-model="form.CREATE_TIME" placeholder="" disabled />
                </el-form-item>
              </el-col>
              <el-col :span="24" v-if="form.productId">
                <el-form-item label="修改人">
                  <el-input v-model="form.UPDATE_BY" placeholder="" disabled />
                </el-form-item>
              </el-col>
              <el-col :span="24" v-if="form.productId">
                <el-form-item label="修改时间">
                  <el-input v-model="form.UPDATE_TIME" placeholder="" disabled />
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </template>
    </GridLayout>

    <!-- 进度条 -->
    <ProgressBar ref="progressBar" />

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

<script setup name="Xm002">
import { ref, reactive, toRefs, onMounted,onActivated, nextTick } from "vue"
import { getNotice } from "@/api/system/notice"
import {
  XM002_G01,
  XM002_G02,
  XM002_G03,
  XM002_G04,
  XM002_G05,
  XM002_G06,
  XM002_G07,
  XM002_G08,
  XM002_G09,
  XM002_G55,
  XM002_G56,
  XM002_G57,
  dataFlag,
  BLK_dataList,
  getDictType,
} from "@/api/xm002"
// 引入进度条组件
import ProgressBar from "@/components/ProgressBar/index.vue"
// 引入自定义表格组件
import CustomTable from "@/components/CustomTableE/index.vue"
import CustomTableE from "@/views/taskExecution/reportingWorkInspection/CustomTable.vue"
import GridLayout from "@/components/GridLayout/index.vue"
import AdvancedSearch from "@/components/AdvancedSearch/index.vue"
const { proxy } = getCurrentInstance()
// 当前搜索文本
const currentSearchText = ref("")
import { useI18n } from "vue-i18n"
const { t } = useI18n()
import { ElMessage } from "element-plus"
import { getToken } from "@/utils/auth"

const { gy_system_subcategory } = proxy.useDict(
  "gy_system_subcategory",
);
const open = ref(false)
const loading = ref(false)
const total = ref(0)
const title = ref("")


// 组件引用
const progressBar = ref(null)
const customTableRef = ref(null)
const editFormRef = ref(null)
const menuRef = ref(null)
const gridLayoutRef = ref(null)

// 在你的响应式数据中添加蒙版状态
const isAddMode = ref(false)
const showRightPanel = ref(false)
const showGridIcon = ref(true)
const roleDetail = ref(null)
const currentRoleId = ref(null)
const selectedRows = ref([])
const currentRowIndex = ref(-1)
const isLoading = ref(false)
const hasMoreData = ref(true)

const projectNameInput = ref("")
const projectOptions = ref([])
const productTypeOptions = ref([])
const bztxOptions = ref([])
const statusOptions = ref([
  { name: "未开始", code: 1 },
  { name: "进行中", code: 2 },
  { name: "结项", code: 3 },
  { name: "关闭", code: 4 },
])
const typeLevelOptions = ref([])
const djOptions = ref([])

// 文件上传相关
const fileUploadUrl = ref(
  import.meta.env.VITE_APP_BASE_API + "/project/Xm002/XM002_G60_post",
)
const uploadHeaders = ref({
  Authorization: "Bearer " + getToken(),
})
const fileList = ref([]) // 已上传文件列表
// 是否首次加载
const isFirstLoad = ref(true)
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

const activeTab = ref("0")
const breadcrumbList = ref([
  { name: "全部", value: "0" },
  { name: "进行中", value: "1" },
  { name: "历史", value: "2" },
])

const tableKey = ref("xm002")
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

// 表单数据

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
    CP_NO: [
      { required: true, message: "不能为空", trigger: "blur" },

    ],
    CP_NAME: [{ required: true, message: "不能为空", trigger: "blur" }],
    XM_ID: [{ required: true, message: "不能为空", trigger: "blur" }],
  },
})

// 上方数据状态
const tableData = ref()

// 国标表格列配置
const tableColumns = ref([])

// const { queryParams, form, rules } = toRefs(data);
const { queryParams, form, rules } = toRefs(data)

const getColumnList = async () => {
  const res = await XM002_G09()
  if (res.code == 200) {
    tableColumns.value = res.data.map(val=>({
      ...val,
      showOverflowTooltip:true,
    }))

    getList()
  }
}

/** 查询列表 */
async function getList() {
  loading.value = true
  const res = await XM002_G01(queryParams.value)
  if (res.code == 200) {
    if (dataFlag == 0) {
      tableData.value = BLK_dataList
    } else {
      res.data.forEach(item => {
        // 类型级别
        item.CP_SD_LV = getNameByValue(typeLevelOptions.value, item.CP_SD_LV)
        // 等级
        item.CP_DJ_LV = getNameByValue(djOptions.value, item.CP_DJ_LV)
        // 状态
        item.CP_STATUS = getNameByValue(statusOptions.value, item.CP_STATUS)
        // 标准体系
        // item.CP_BZ = getNameByValue(bztxOptions.value, item.CP_BZ)
      })
      tableData.value = res.data
    }

    total.value = res.total
    loading.value = false
    if (tableData.value.length > 0) {
      if (!selectedRows.value.CP_ID) {
        selectedRows.value = tableData.value[0]
        currentRowIndex.value = 0
        currentRoleId.value = tableData.value[0].CP_ID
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

// 获取客户信息下拉框
const customerList = ref([])
const initCustomerList = async () => {
  const res = await XM002_G55()
  if (res.code == 200) {
    customerList.value = res.data.map(item => ({
      value: item.name,
      code: item.code || item.value,
    }))
  }
}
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
const getCustomerList = async (queryString, cb) => {
  console.log(customerList.value, "111111111", queryString)
  const keyword =
    queryString == null || queryString === "null" || queryString === "undefined"
      ? ""
      : queryString
  const results = keyword
    ? customerList.value.filter(item => item.value && item.value.includes(keyword))
    : customerList.value
  // const results = customerList.value;
  console.log(results, "最终****")
  cb(results)
}

const handleSelect = item => {
  console.log(item, "1111111111111111111111111111")
  projectNameInput.value = item.value
  form.value.XM_ID = item.code
}

const handleProjectClear = () => {
  projectNameInput.value = ""
  form.value.XM_ID = ""
}

const handleProjectInput = value => {
  const target = customerList.value.find(item => item.value === value)
  form.value.XM_ID = target ? target.code : ""
}

const getProjectNameByCode = code => {
  if (!code) {
    return ""
  }
  const target = customerList.value.find(
    item => item.code === code || item.value === code,
  )
  return target ? target.value : code
}

const normalizeFormSelectFields = source => {
  console.log(source, "需要转换的源数据*******")

  if (!source) {
    return source
  }

  return {
    ...source,
    CP_SD_LV: getValueByName(typeLevelOptions.value, source.CP_SD_LV),
    CP_DJ_LV: getValueByName(djOptions.value, source.CP_DJ_LV),
    CP_STATUS: getValueByName(statusOptions.value, source.CP_STATUS),
    // CP_BZ: getValueByName(bztxOptions.value, source.CP_BZ),
  }
}

// 获取类型级别
const getTypeLevel = async () => {
  const res = await XM002_G56()
  if (res.code == 200) {
    typeLevelOptions.value = res.data
  }
}
//获取等级
const getLevel = async () => {
  const res = await XM002_G57()
  if (res.code == 200) {
    djOptions.value = res.data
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
  showOverlay.value = false // 添加这行
  reset()
}

/** 表单重置 */
function reset() {
  projectNameInput.value = ""
  fileList.value = []
  form.value = {
    productId: null,
    CP_NO: "",
    CP_NAME: "",
    CP_S_NAME: "",
    XM_ID: "",
    CP_TYPE: "",
    CP_BZ: "",
    CP_BZ_ITEM:"",
    CP_STATUS: "",
    CP_SD_LV: "",
    CP_DJ_LV: "",
    CP_M_PATH: "",
    CP_FILE_URL: "",
    CMP_NO: "",
    CMP_NAME: "",
    CMP_P_NO: "",
    CMP_P_NAME: "",
    CMP_OTHER: "",
    CP_BK: "",
    CREATE_BY: "",
    CREATE_TIME: "",
    UPDATE_BY: "",
    UPDATE_TIME: "",
  }
  proxy.resetForm("noticeRef")
}

// 搜索按钮操作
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
  projectNameInput.value = ""
  fileList.value = []
  form.value = {
    productId: null,
    CP_NO: "",
    CP_NAME: "",
    CP_S_NAME: "",
    XM_ID: "",
    CP_TYPE: "",
    CP_TU_V:'0',
    CP_BZ: "",
    CP_BZ_ITEM:"",
    CP_STATUS: 1,
    CP_SD_LV: "",
    CP_DJ_LV: "",
    CP_M_PATH: "",
    CP_FILE_URL: "",
    CMP_NO: "",
    CMP_NAME: "",
    CMP_P_NO: "",
    CMP_P_NAME: "",
    CMP_OTHER: "",
    CP_BK: "",
    CREATE_BY: "",
    CREATE_TIME: "",
    UPDATE_BY: "",
    UPDATE_TIME: "",
  }
  // 显示蒙版
  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }
}

// 处理关闭蒙版
const closeOverlay = () => {
  showOverlay.value = false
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
  // if (!isOpen) {
  //   isAddMode.value = false;
  //   showOverlay.value = false;
  // }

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
  proxy.$refs["noticeRef"].validate(async valid => {
    if (valid) {
      console.log(form.value)
      if (form.value.CP_ID != undefined) {
        const res = await XM002_G03(form.value)
        console.log(res, "11111")
        if (res.code == 200) {
          proxy.$modal.msgSuccess("修改成功")
          // selectData.value = form.value;
          if (dataFlag == 0) {
            BLK_dataList.forEach((item, index) => {
              if (item.id === form.value.id) {
                BLK_dataList[index] = form.value
              }
            })
          }
          getList()
        }
      } else {
        const res = await XM002_G02(form.value)
        console.log(res, "11111")
        if (res.code == 200) {
          proxy.$modal.msgSuccess("新增成功")
          if (dataFlag == 0) {
            form.value.id = tableData.value.length + 1
            BLK_dataList.push(form.value) // 往模拟数据插入一行
          }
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
  if (!selectedRows.value.CP_ID) {
    ElMessage.warning("无选中数据")
    return
  }

  // 获取选中行的roleId数组
  const noticeIds = selectedRows.value.CP_ID
  proxy.$modal.confirm("是否确认删除数据项？").then(async function () {
    const res = await XM002_G07({ CP_ID: noticeIds })
    console.log(res, "11111")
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

// 修改handleRowClick方法，初始化权限数据
const handleRowClick = (row, rowIndex) => {
  console.log("点击行:", row, rowIndex)
  isAddMode.value = false
  // currentRowIndex.value = rowIndex;
  currentRowIndex.value = tableData.value.findIndex(item => item === row)
  currentRoleId.value = row.CP_ID
  selectedRows.value = row
  // selectData.value = row;
  // 使用深拷贝确保数据独立性
  //   roleDetail.value = JSON.parse(JSON.stringify(row));
  form.value = normalizeFormSelectFields(JSON.parse(JSON.stringify(row)))
  projectNameInput.value =
    row.suoshuxiangmu || row.XM_NAME || getProjectNameByCode(form.value.XM_ID)
  syncUploadFileList(form.value.CP_FILE_URL)
  // if (form.value.fuzeid) {
  //   changeCompany(form.value.fuzeid);
  // }
  // if (form.value.jianzaodanweiid) {
  //   changeJianZao(form.value.jianzaodanweiid);
  // }
  // form.value.fuze = form.value.fuzeid;
  // form.value.fuzeren = form.value.fuzerenid;
  // form.value.jianzaodanwei = form.value.jianzaodanweiid;
  // form.value.jianzaoren = form.value.jianzaorenid;
  // form.value = row;
  // getDetail(row.id);

  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }
}
// 获取详情
const getDetail = async id => {
  const res = await XM002_G08({ id: id })
  if (res.code == 200) {
    form.value = normalizeFormSelectFields(res.data)
    projectNameInput.value = getProjectNameByCode(form.value.XM_ID)
    syncUploadFileList(form.value.CP_FILE_URL)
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
    // 显示更多操作菜单
    handleImport()
  } else if (icon === "export") {
    // 显示更多操作菜单
    handleExport()
  } else if (icon === "highSearch") {
    // 显示更多操作菜单
    // handleMoreCommand(command);
    showDialog.value = true
  }
}

/** 导入按钮操作 */
function handleImport() {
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
    form.value.CP_FILE_URL = response.data.url || ""
    syncUploadFileList(form.value.CP_FILE_URL)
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
  form.value.CP_FILE_URL = fileList
    .map(item => item.url)
    .filter(Boolean)
    .join(",")
  syncUploadFileList(form.value.CP_FILE_URL)
  ElMessage.info("已移除文件：" + file.name)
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

/**
 * 通过 value 获取对应的 name
 * @param {Array} list - 对象数组
 * @param {string} value - 要查找的 value
 * @returns {string|null} 返回找到的 name，如果未找到返回 null
 */
function getNameByValue(list, value) {
  const item = list.find(item => item.code == value)
  return item ? item.name : null
}
/**
 * 通过 name 获取对应的 value
 * @param {Array} list - 对象数组
 * @param {string} name - 要查找的 name
 * @returns {string|null} 返回找到的 value，如果未找到返回 null
 */
function getValueByName(list, name) {
  const item = list.find(item => item.name == name)
  return item ? item.code : null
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
      showOverflowTooltip:true,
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
  if (showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }
  isAddMode.value = false
  getList()
}

// 统一请求方法
const initPageData = async () => {
  getColumnList()
  getTypeLevel()
  getLevel()
  initCustomerList()
  getBztxOptions()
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


const setCp = ()=>{
  form.value.CP_BZ_ITEM = ""
}
</script>

<style lang="scss" scoped>
/* 蒙版样式 */
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(255, 255, 255, 0.3); /* 半透明黑色背景 */
  z-index: 100; /* 确保蒙版在最顶层 */
  display: flex;
  justify-content: center;
  align-items: center;
  backdrop-filter: blur(3px); /* 可选：模糊背景效果 */
}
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
    z-index: 200;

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
  z-index: 2000;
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
:deep(.bottom-table .el-table__row) {
  // box-shadow: none !important;
  td {
    &:nth-child(3),
    &:nth-child(4) {
    }

    &:nth-child(5),
    &:nth-child(6) {
    }
  }
}
/* 梯形面包屑样式 */
.trapezoid-breadcrumb {
  display: flex;
  justify-content: center;
  align-items: center;
  align-content: center;
  margin-left: 0;
  .breadcrumb-item {
    width: 125px;
    height: 38px;
    background-image: url("@/assets/tab/normal.png");
    text-align: center;
    font-family: "Alibaba PuHuiTi 3.0";
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    color: #fff;
    margin-top: 9px;
    cursor: pointer;
    &.active {
      background-image: url("@/assets/tab/active.png") !important;
      filter: drop-shadow(-1px -3px 4px rgba(108, 255, 228, 0.25));
      color: #39cbdf;
    }
  }
}
</style>
