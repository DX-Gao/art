<template>
  <div class="app-container">
    <!-- header -->
    <div class="header-style mt5">
      <div class="inner-card">
        <div class="icon-container">
          <div class="icon-item" @click="handleIconClick('refresh')" title="刷新">
            <!-- <el-tooltip  content="刷新'" placement="top" > -->
            <img src="@/assets/header_icons/refresh.svg" alt="Add" />
            <!-- </el-tooltip> -->
          </div>
          <div
            class="icon-item"
            :class="{ disabled: isAddMode }"
            @click="handleIconClick('export')"
            title="导出"
          >
            <img src="@/assets/header_icons/export.svg" alt="Add" />
          </div>
          <div class="icon-item" v-print="printObj" title="打印">
            <img src="@/assets/header_icons/print.svg" alt="Add" />
          </div>
        </div>
      </div>

      <div class="trapezoid-breadcrumb">
        <div
          v-for="(item, index) in tabList"
          :key="index"
          class="breadcrumb-item"
          :class="{ active: activeTab === item.value }"
          @click="changeActiveTab(item.value)"
        >
          <div style="margin-top: 10px">
            {{ item.name }}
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
      :defaultShowRightPanel="true"
      :defaultRightPanelWidth="73"
      :minRightPanelWidth="25"
      :maxRightPanelWidth="73"
      :draggingType="true"
      storageKey="wpsProjectRightPanelWidth"
      @panel-toggle="handlePanelToggle"
    >
      <!-- 左侧面板内容 -->
      <template #left-panel>
        <!-- 自定义表格 -->
        <div
          id="hcInfoCard"
          class="table-container"
          ref="tableContainerRef"
          @scroll="handleTableScroll"
        >
          <!--国标-->
          <CustomTable
            ref="customTableRef"
            table-key="examination"
            :data="tableData"
            :columns="tableColumns"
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
            <!-- 状态 -->
            <template #status="{ row }">
              <el-tag v-if="row.status == '0'" type="info">编制</el-tag>
              <el-tag v-else-if="row.status == '1'" type="warning">已提交</el-tag>
              <el-tag v-else-if="row.status == '2'" type="success">已审核</el-tag>
              <el-tag v-else-if="row.status == '3'" type="danger">驳回</el-tag>
              <el-tag v-else-if="row.status == '5'" type="info">关闭</el-tag>
              <el-tag v-else type="info">未知</el-tag>
            </template>
            <!-- 时效性 -->
            <template #validity="{ row }">
              <div>
                <div v-if="row.validity == '有效'" class="effective">有效</div>
                <div v-else class="invalid">无效</div>
              </div>
            </template>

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
        </div>
      </template>

      <!-- 右侧面板内容 -->
      <template #right-panel>
        <div class="right-content" id="wpsProjectContent">
          <previewView :wpsInfo="wpsInfo"></previewView>
          <!-- <GBWPS
            v-if="nationalStandard == '国标'"
            ref="wpssRef"
            :table-data="wpsTableData"
            @savafun="getList"
          />
          <ASME v-else-if="nationalStandard == '美标'" ref="ASMEref" @savafun="getList" />
          <PED
            v-else-if="nationalStandard == '船标'"
            ref="PEDref"
            :table-data="wpsTableData"
            @savafun="getList"
          /> -->
        </div>
      </template>
    </GridLayout>

    <!-- 进度条 -->
    <ProgressBar ref="progressBar" />
  </div>
</template>

<script setup name="WPSTable">
import { computed, nextTick, onMounted, reactive, ref } from "vue"
import {
  getTableList,
  GYHJXM005_G01_get,
  GYHJXM005_G02_get,
  GYHJXM005_G03_get,
  GYHJXM005_G04_get,
  GYHJXM005_G05_get,
  GYHJXM005_G06_get,
} from "./index.js"
import { WPS_G02_get } from "@/api/GYHJZC002/index.js"
import PageHeader from "@/components/PageHeader"
// 引入进度条组件
import ProgressBar from "@/components/ProgressBar/index.vue"
import CustomTable from "@/components/CustomTableE/index.vue"
import { ElMessage, ElMessageBox } from "element-plus"
import GridLayout from "@/components/GridLayout/index.vue"
import wwi from "../components/wwi/index.vue"
import previewView from "./components/preview.vue"
import { useI18n } from "vue-i18n"
import { fuzzySearch } from "@/utils/search"
const { proxy } = getCurrentInstance()
import { useRoute } from "vue-router"
const route = useRoute()
import { dataList } from "./index.js"
import ASME from "../components/aps/index.vue"
import PED from "../components/ped/index.vue"
import GBWPS from "../components/wpss/index.vue"

// 打印
const printObj = {
  id: "wpsProjectContent",
  popTitle: "&nbsp",
  // extraHead: document.getElementById("print-style")?.outerHTML || "",
}
// 当前搜索文本
const currentSearchText = ref("")
const { t } = useI18n()
const open = ref(false)
const loading = ref(false)
const showSearch = ref(true)
const ids = ref([])
const single = ref(true)
const multiple = ref(true)
const total = ref(0)
const title = ref("")
const previewRef = ref(null)
const LH = ref(null)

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
const roleDetail = ref(null)
const roleDetailLoading = ref(false)
const currentRoleId = ref(null)
const selectedRows = ref([])
const currentRowIndex = ref(-1)
const isLoading = ref(false)

const activeTab = ref("WPS")
// 仅在 WPS 页签展示栅栏布局控制图标。
const showGridIcon = computed(() => activeTab.value === "WPS")
const tabList = ref([
  {
    name: "WPS",
    value: "WPS",
  },
  {
    name: "PQR",
    value: "PQR",
  },
  {
    name: "WPQ",
    value: "WPQ",
  },
])
// 列表正排序
const sortList = ref({
  WPS: ["wpsNo", "versionNo", "status"],
  PQR: ["pindingNo", "hanfenNo"],
  WPQ: ["welder", "zhshuNo", "weldingMethod"],
})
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

// 数据状态
const tableData = ref([])
const wpsTableData = ref([])

// 表格列配置
const tableColumns = ref([])

const { queryParams, form, rules } = toRefs(data)

// 查询表格基础信息
const apiArr = {
  WPS: GYHJXM005_G01_get,
  PQR: GYHJXM005_G02_get,
  WPQ: GYHJXM005_G03_get,
}
const getList = async row => {
  console.log(apiArr[activeTab.value], "9999")

  loading.value = true
  let params = {
    lh: LH.value,
  }
  let res = await apiArr[activeTab.value](params)
  if (res.code == 200) {
    // tableColumns.value = dataList[activeTab.value + "Columns"]
    const responseData = Array.isArray(res.data) ? res.data : []
    if (activeTab.value === "WPS") {
      wpsTableData.value = responseData
    }

    tableData.value = fuzzySearch(
      responseData,
      currentSearchText.value,
      sortList.value[activeTab.value],
    )

    previewRef.value.getDetails(tableData.value[0])
    loading.value = false
    nextTick(() => {
      if (customTableRef.value && customTableRef.value.getTableRef) {
        // 使用表格的 setCurrentRow 方法设置第一行为当前行
        const tableInstance = customTableRef.value.getTableRef()
        console.log(tableInstance, "tableInstance,tableInstance")
        if (tableInstance) {
          tableInstance.setCurrentRow(tableData.value[0])
          // form.value = selectedRows.value;
        }
      }
    })
  }
}

/**
 * 调用各个模板传参公共方法
 * @param value 传入模板的值（例如WPS号，版本号等）
 * @param editable 模板是否可以编辑
 */
const wpssRef = ref(null)
const ASMEref = ref(null)
const PEDref = ref(null)
const nationalStandard = ref("")
const publicShowFun = async (value, editable = true) => {
  console.log("publicShowFun", value, editable)
  // 通过activetab判断向哪一个模板进行传参
  if (value.wpsType == "国标") {
    nationalStandard.value = "国标"
    await nextTick()
    wpssRef.value?.showFun(value, editable, true)
  } else if (value.wpsType.includes("美标")) {
    nationalStandard.value = "美标"
    await nextTick()
    ASMEref.value?.showFun(value, editable, true)
  } else {
    nationalStandard.value = "船标"
    await nextTick()
    PEDref.value?.showFun(value, editable, true)
  }
  //打开右侧弹窗
  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }
}

// WPS PQR WPQ 表格切换显示
const changeActiveTab = tab => {
  if (customTableRef.value) {
    const tableInstance = customTableRef.value.getTableRef()
    tableInstance.setCurrentRow(null)
    //打开右侧弹窗
    if (showRightPanel.value && gridLayoutRef.value) {
      gridLayoutRef.value.toggleRightPanel()
    }
  }
  activeTab.value = tab
  getColumnList()
  getList()
}

/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value.pageNum = 1
  if (currentSearchText.value) {
    let list = fuzzySearch(
      tableData.value,
      currentSearchText.value,
      sortList.value[activeTab.value],
    )
    tableData.value = list
  } else {
    getList()
  }
  // getList();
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
}
// 处理表格选择变化
const handleSelectionChange = selection => {
  console.log("选中行:", selection)
  selectedRows.value = selection
}

const wpsInfo = ref({})
// 修改handleRowClick方法，初始化权限数据
const handleRowClick = async (row, rowIndex) => {
  if (activeTab.value == "WPQ") return

  if (activeTab.value == "PQR") {
    if (!showRightPanel.value && gridLayoutRef.value) {
      gridLayoutRef.value.toggleRightPanel()
    }
    wpsInfo.value = {
      pdfPath: row.pqrAttachUrl,
    }

    return false
  }
  WPS_G02_get({ wpsId: row.wpsId,type: row.wpsType }).then(response => {
    const data = { ...response.data }
    wpsInfo.value = data
    // 在弹窗前，向模板传输数据
    nextTick(() => {
      publicShowFun(data)
    })
  })
}

// 处理左侧图标点击
const handleIconClick = icon => {
  console.log("点击图标:", icon)

  switch (icon) {
    case "refresh":
      // 刷新图标用于刷新表单
      handleRefresh()
      break
    case "export":
      ElMessage.info("导出功能")
      break
    case "print": // 打印
      handlePrint()
      break
    default:
      ElMessage.info(`切换到${icon}模式`)
  }
}
// 刷新
const handleRefresh = () => {
  currentSearchText.value = ""
  getList()
  ElMessage.success("刷新成功！")
}

const apiArrDict = {
  WPS: GYHJXM005_G04_get,
  PQR: GYHJXM005_G05_get,
  WPQ: GYHJXM005_G06_get,
}

const slotColumns = ["validity", "status"]
async function getColumnList() {
  const res = await apiArrDict[activeTab.value]()

  if (res.code == 200) {
    if (res?.data?.length) {
      res.data.forEach(item => {
        item.columnCode = item.columnCode.trim()
        item.slot = slotColumns.includes(item.columnCode) ? item.columnCode : ""
      })
    }
    tableColumns.value = res.data || []
  }
}

onMounted(() => {
  LH.value = route.query?.orderNumber || ""
  getColumnList()
  getList()
})
</script>
<style scoped lang="scss" src="./index.scss"></style>
