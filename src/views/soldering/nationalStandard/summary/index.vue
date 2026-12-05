<template>
  <div class="app-container">
    <div class="header-style mt5">
      <div class="inner-card">
        <div class="icon-container">
          <div class="icon-item" :disabled="true" @click="handleIconClick('file')">
            <img src="@/assets/left_icons/file.svg" title="保存" alt="Add" />
          </div>
          <div class="icon-item" @click="handleIconClick('submit')">
            <img src="@/assets/left_icons/approval.svg" alt="Add" title="提交" />
          </div>

          <div class="icon-item" @click="handleIconClick('approval')">
            <img src="@/assets/header_icons/approval.svg" alt="Add" title="审核" />
          </div>


          <div class="icon-item" :class="{ disabled: isAddMode }" @click="handleIconClick('export')">
            <img src="@/assets/header_icons/export.svg" title="导出" alt="Add" />
          </div>
          <div class="icon-item" @click="handleIconClick('upgrade')">
            <img src="@/assets/left_icons/upgrade.svg" alt="Add" title="升级" />
          </div>
          <div class="icon-item" v-print="printObj">
            <img src="@/assets/header_icons/print.svg" title="打印" alt="Add" />
          </div>
          <div class="icon-item" @click="handleIconClick('refresh')">
            <img src="@/assets/header_icons/refresh.svg" title="刷新" alt="Add" />
          </div>



        </div>
      </div>
      <div class="search">
        <el-input v-model="currentSearchText" maxlength="200" class="search-input" clearable>
          <template #prefix>
            <el-icon class="search-icon">
              <search />
            </el-icon>
          </template>
        </el-input>
        <div class="btn-style" style="width: 95px; margin-left: 10px" @click="handleQuery">
          搜索
        </div>
      </div>
    </div>
    <!-- 使用栅栏布局组件 -->
    <GridLayout ref="gridLayoutRef" :showGridIcon="false" storageKey="summaryRightPanelWidth">
      <!-- 左侧面板内容 -->
      <template #left-panel>
        <div id="hcInfoCard" class="table-container">
          <CustomTable ref="dataListRef" :table-key="tableKey" :data="tableData" :columns="columns" :loading="loading"
            :loadMoreData="true" :show-search-icons="false" :showSelectionColumn="true" :showSearchIcons="false"
            :saveType="true" @row-click="handleRowClick" @load-more="handleLoadMore"
            @column-order-change="columnsChange" @row-contextmenu="handleRowContextMenu"
            @selection-change="handleSelectionChangeAll">
            <template #HC_TSSX="{ row, $index }">
              <div v-if="row.editField == 'HC_TSSX'" style="width: 100% !important;">

                 <el-input v-model="row['HC_TSSX']" class="no-border-input" @click.stop
                  @blur="inputBlur(row['HC_TSSX'])"></el-input>

                <!-- <el-select v-model="row['HC_TSSX']" placeholder="请选择" filterable allow-create clearable
                  style="width: 100% !important;" @click.stop @visible-change="visible => getSpecialAttributes()"
                  @change="setMapStoreSuffix($index, row)">
                  <el-option v-for="item in specialAttributesList" :key="item" :label="item" :value="item" />
                </el-select> -->

                <!-- <el-input
                  type="text"
                  maxlength="100"
                  v-model="row['HC_TSSX']"
                  @input="setMapStoreSuffix($index, row)"
                  class="no-border-input"
                  @click.stop
                ></el-input> -->
              </div>

              <div class="table-cell-content empty" v-else @click.stop="tableEdit('HC_TSSX', row, $index)">
                {{ row["HC_TSSX"] }}
              </div>
            </template>



            <template #status="{ row }">
              <div>
                <span v-if="row.status == 0" class="exception common-blue-tag">未审批</span>
                <span v-if="row.status == 1" class="exception common-orange-tag">待审批</span>
                <span v-if="row.status == 2" class="exception common-green-tag">已审批</span>
                <span v-if="row.status == 3" class="exception common-red-tag">NCR</span>
              </div>
              <!-- <div>{{ row.status }}</div> -->
            </template>

            <!-- 烘干温度 -->
            <template #BAKE_TEMP="{ row, $index }">
              <div v-if="row.editField == 'BAKE_TEMP'" style="width: 100% !important;">
                <el-select v-model="row['BAKE_TEMP']" placeholder="请选择" filterable allow-create clearable
                  style="width: 100% !important;" @click.stop @visible-change="visible => getTemperature()">
                  <el-option v-for="item in temperatureList" :key="item" :label="item" :value="item" />
                </el-select>
              </div>

              <div class="table-cell-content empty" v-else @click.stop="tableEdit('BAKE_TEMP', row, $index)">
                {{ row["BAKE_TEMP"] }}
              </div>
            </template>






            <template #HC_SUP_BATCH_STR="{ row, $index }">
              <!-- <div v-if="row.editField == 'HC_SUP_BATCH'" class="cascaderClass">
            <el-cascader placeholder="请选择"  :expand-visible="true" v-model="row['HC_SUP_BATCH']" class="no-border-input" :options="options" collapse-tags :props="{ multiple: true }" filterable> </el-cascader>
          </div> -->
              <!-- <div class="table-cell-content empty" @click.stop="tableEdit('HC_SUP_BATCH_STR', row, $index)">
                <div>
                  {{ setSupplier(row.HC_SUP_BATCH_STR) }}
                </div>
              </div> -->


              <div v-if="row.editField == 'HC_SUP_BATCH_STR'" style="width: 100% !important;">
                <el-select v-model="row['HC_SUP_BATCH_STR']" placeholder="请选择" filterable allow-create clearable multiple
                  style="width: 100% !important;" @click.stop @visible-change="visible => getBatchList(row)">
                  <el-option v-for="item in batchList" :key="item" :label="item" :value="item" />
                </el-select>
              </div>

              <div class="table-cell-content empty" v-else @click.stop="tableEdit('HC_SUP_BATCH_STR', row, $index)">
                {{ characterConversion(row["HC_SUP_BATCH_STR"]) }}
              </div>


            </template>

            <template #HF_NO="{ row, $index }">
              <div v-if="row.editField == 'HF_NO'">
                <el-input v-model="row['HF_NO']" class="no-border-input" @click.stop
                  @blur="inputBlur(row['HF_NO'])"></el-input>
              </div>
              <div class="table-cell-content empty" v-else @click.stop="tableEdit('HF_NO', row, $index)">
                {{ row["HF_NO"] }}
              </div>
            </template>

            <template #HC_SUM_BK="{ row, $index }">
              <div v-if="row.editField == 'HC_SUM_BK'">
                <el-input type="text" maxlength="200" v-model="row['HC_SUM_BK']" class="no-border-input"
                  @click.stop></el-input>
              </div>

              <div class="table-cell-content empty" v-else @click.stop="tableEdit('HC_SUM_BK', row, $index)">
                {{ row["HC_SUM_BK"] }}
              </div>
            </template>
          </CustomTable>
        </div>
      </template>
    </GridLayout>

    <!-- 添加进度条组件 -->
    <progress-bar ref="progressBarRef" @complete="onProgressComplete" />
    <el-dialog :close-on-click-modal="false" :close-on-press-escape="false" v-model="dialogVisible" title="供应商选择"
      width="30%" @close="handleCloseDialog" style="background-color: #1d1e1f">
      <div style="display: flex; justify-content: end; margin-bottom: 10px">
        <el-input v-model="searchName" clearable placeholder="输入条件名称"
          style="width: 200px !important; margin-right: 10px; height: 32px !important"></el-input>
        <!-- <el-button type="primary" @click="save"></el-button> -->
        <div class="btn-style" @click="searchSupplier">搜索</div>
      </div>
      <CustomTable :showSelectionColumn="true" :data="dialogData" :columns="dialogColumns" height="auto"
        @selection-change="handleSelectionChange">
      </CustomTable>
      <div class="dialogOperation">
        <div class="btn-style" @click="suppileSave">保存</div>
      </div>
    </el-dialog>
    <!-- 右键功能 -->
    <div v-show="contextMenuVisible" class="context-menu" :style="contextMenuStyle">
      <div class="context-menu-item" v-if="selectTableData.DEPART_MAK != 2" @click="tableSplit">
        拆分
      </div>

      <div class="context-menu-item" v-if="delType == true" @click="tableDel">删除</div>
    </div>
    <div class="descriptions">
      <descriptionsView></descriptionsView>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, nextTick, watch } from "vue"
import { ElMessage, ElMessageBox } from "element-plus"

import GridLayout from "@/components/GridLayout/index.vue"
import CustomTable from "@/components/CustomTableE/index.vue"
import CustomTableE from "@/components/CustomTable/index.vue"
import descriptionsView from "./components/descriptionsView.vue"

import {
  GYHJXM004_G01,
  // tableColumns,
  GYHJXM004_G02,
  GYHJXM004_G03,
  GYHJXM004_G04,
  GYHJXM004_G05,
  GYHJXM004_G06,
  GYHJXM004_G07_post,
  GYHJXM004_G08_post,
  GYHJXM004_G09_post,
  GYHJXM004_G10
} from "@/api/GYHJXM004/index.js"

import { tableColumnsList } from "./index.js"

import useUserStore from "@/store/modules/user"
// 引入进度条组件
import ProgressBar from "@/components/ProgressBar/index.vue"
import { useI18n } from "vue-i18n"
import printHtml from "@/utils/print.js"
import { useRoute } from "vue-router"
import { getProjectLH } from "@/layout/components/Sidebar/projectRouteSync.js"
const route = useRoute()

// vuex
const userStore = useUserStore()
const specialAttributesList = ref([])
const temperatureList = ref([])
const { t } = useI18n()

const printObj = {
  id: "hcInfoCard",
  popTitle: "&nbsp",
  extraHead: document.getElementById("print-style")?.outerHTML || "",
}
// 当前登录人信息
const userData = ref(useUserStore())
// 表格组件
const dataListRef = ref(null)

// 进度条引用
const progressBarRef = ref(null)

const currentSearchText = ref("")

const isAddMode = ref(false)

// 新增：右键菜单状态
const contextMenuVisible = ref(false)
const contextMenuRow = ref(null)
const contextMenuStyle = ref({
  left: "0px",
  top: "0px",
})

const total = ref(0)
const selectListAll = ref([])

// 进度条完成回调
const onProgressComplete = () => {
  console.log("进度条加载完成")
}


const batchList = ref([])

// 加载状态
const loading = ref(false)

const options = ref([])
const tableKey = ref("summary")

const showSearchIcons = ref(false)
const delType = ref(false)

// 表格数据
const tableData = ref([])
// 表格列配置
const columns = ref([])

// table编辑权限
const tableRole = ref(true)
const dialogColumns = ref([
  {
    billName: "",
    columnCode: "batchNumber",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "批号",
    columnNameEn: "batchNumber",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    // columnWidth: 180,
    companyId: "000000004",
    fieldCode: "batchNumber",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
    // width: 150,
  },
  {
    billName: "",
    columnCode: "supplier",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "供应商",
    columnNameEn: "supplier",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    // columnWidth: 180,
    companyId: "000000004",
    fieldCode: "supplier",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "",
    columnCode: "HC_TSSX",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "特殊属性",
    columnNameEn: "HC_TSSX",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    // columnWidth: 180,
    companyId: "000000004",
    fieldCode: "HC_TSSX",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
])

const dialogData = ref([
  {
    batchNumber: "11111",
    supplier: "西乔实业科技园",
    HC_TSSX: "特殊10001",
  },
])

const dialogVisible = ref(false)

// 右键选中内容
const selectTableData = ref({})
const selectTableIndex = ref(null)

const tableIndex = ref(null)
const tableRow = ref(null)
const tableVal = ref(null)

const selectList = ref([])

const STATUS_LABELS = {
  0: "未审批",
  1: "待审批",
  2: "已审批",
  3: "NCR",
}

const validateSelectionStatus = (list, allowedStatus, actionName) => {
  if (!list?.length) {
    ElMessage.info(`请选择要${actionName}的数据`)
    return false
  }

  const invalidRows = list.filter(row => Number(row.status) !== allowedStatus)
  if (invalidRows.length) {
    ElMessage.warning(
      `只有状态为「${STATUS_LABELS[allowedStatus]}」的数据可以${actionName}`,
    )
    return false
  }

  return true
}

const searchName = ref("")
// 页面初始化获取系统信息
onMounted(() => {
  getColumns()

  getPermission()
  if (getProjectLH(route)) {
    getList()
  }

  document.addEventListener("click", handleGlobalClick)
  window.addEventListener("click", () => {
    contextMenuVisible.value = false
  })
})

watch(
  () => getProjectLH(route),
  (lh, prevLh) => {
    if (!lh) {
      tableData.value = []
      total.value = 0
      loading.value = false
      return
    }
    if (prevLh != null && String(lh) === String(prevLh)) return
    getList()
  },
)

// 特殊属性
const getSpecialAttributes = async () => {
  let res = await GYHJXM004_G05()
  if (res.code == 200) {
    specialAttributesList.value = res.data
  }

}


const getBatchList = async (row) => {
  console.log(row,'row')
  let params = {
    hcName:row.HC_NAME,
    hcSize:row.HC_SIZE
  }
  let res = await GYHJXM004_G10(params)
  if (res.code == 200) {
    batchList.value = res.data.batchList
  }

}


const characterConversion = (str) => {
  let newStr = str.join(",")
  return newStr
}


// 特殊属性
const getTemperature = async () => {
  let res = await GYHJXM004_G06()
  if (res.code == 200) {
    temperatureList.value = res.data
  }

}

// table列表
const getColumns = async () => {
  // let res = await tableColumns()
  // if (res.code == 200) {
  //   columns.value = res.data
  // }
  columns.value = tableColumnsList
}
/** 查询列表 */
async function getList() {
  const LH = getProjectLH(route)
  if (!LH) {
    tableData.value = []
    total.value = 0
    loading.value = false
    return
  }

  loading.value = true
  let params = {
    searchValue: currentSearchText.value,
    userId: userStore.id, //操作人ID：userid
    LH, //项目令号
    deptId: userStore.deptId,
    companyId: userStore.companyId,
  }
  try {
    const res = await GYHJXM004_G01(params)
    if (res.code == 200) {
      tableData.value = res.data
      // tableRole.value = res.data.type
      if (tableData.value.length > 0) {
        // 在下一个 tick 确保 DOM 更新完成后再设置当前行
        nextTick(() => {
          if (dataListRef.value && dataListRef.value.getTableRef) {
            // 使用表格的 setCurrentRow 方法设置第一行为当前行
            const tableInstance = dataListRef.value.getTableRef()
            // console.log(tableInstance, "tableInstance,tableInstance")
            if (tableInstance) {
              tableInstance.setCurrentRow(tableData.value[0])
              // form.value = selectedRows.value;
            }
          }
        })
      }

      total.value = res.total
    }
  } finally {
    loading.value = false
  }
}

// 获取权限
const getPermission = async () => {
  // let params = {
  //   userId: userData.id,
  // }
  // let type = await tableColumns(params)
  // console.log(type, "type,")
}

// 右键菜单
const handleRowContextMenu = (row, column, event) => {
  event.preventDefault() // 阻止默认右键行为
  contextMenuRow.value = row
  dataListRef.value.setCurrentRow(row)

  // 设置菜单位置
  contextMenuStyle.value = {
    left: `${event.clientX}px`,
    top: `${event.clientY}px`,
  }

  selectTableData.value = JSON.parse(JSON.stringify(row))
  selectTableIndex.value = tableData.value.indexOf(row)
  contextMenuVisible.value = true
  let type = countIdInArray(tableData.value, row.id)
  if (type > 1) {
    delType.value = true
  } else {
    delType.value = false
  }
}

function countIdInArray(arr, targetId) {
  if (!Array.isArray(arr) || arr.length === 0) return 0
  let count = 0
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].id === targetId) count++
  }
  return count
}

// table行拆分
const tableSplit = () => {
  console.log(selectTableData.value, selectTableIndex.value)
  tableData.value[selectTableIndex.value].DEPART_MAK = 1
  let list = JSON.parse(JSON.stringify(selectTableData.value))
  list.HC_TSSX = ""
  list.HC_SUP_BATCH_STR = []
  list.HF_NO = ""
  list.HC_ED_SUM = ""
  list.HC_TSSX = ""
  list.HC_SUM_BK = ""
  list.DEPART_MAK = 0
  tableData.value.splice(selectTableIndex.value + 1, 0, list)

  nextTick(() => {
    if (dataListRef.value && dataListRef.value.getTableRef) {
      // 使用表格的 setCurrentRow 方法设置第一行为当前行
      const tableInstance = dataListRef.value.getTableRef()
      console.log(tableInstance, "tableInstance,tableInstance")
      if (tableInstance) {
        tableInstance.setCurrentRow(tableData.value[selectTableIndex.value + 1])
        // form.value = selectedRows.value;
      }
    }
  })

  nextTick
}
// table行删除
const tableDel = () => {
  console.log(selectTableData.value.id)
  const id1Items = tableData.value.filter(item => item.id === selectTableData.value.id)
  if (id1Items.length === 1) {
    const targetIndex = tableData.value.findIndex(
      item => item.id === selectTableData.value.id,
    )
    if (targetIndex !== -1) {
      // Vue中修改对象属性会自动响应式更新
      tableData.value[targetIndex].DEPART_MAK = 0
    }
  }

  tableData.value.splice(selectTableIndex.value, 1)
}

function handleGlobalClick() {
  tableData.value = tableData.value.map(item => ({
    ...item, // 解构保留所有原有属性
    editField: "", // 重置为控字符串
  }))
}

/** 搜索按钮操作 */
function handleQuery() {
  console.log("搜索查询", currentSearchText.value)
  // currentSearchText.value = 0;
  getList()
  /*if (currentSearchText.value) {
    let list = fuzzySearch(tableData.value, currentSearchText.value)
    tableData.value = list
  } else {
    getList()
  }*/
}
function fuzzySearch(dataList, keyword) {
  const keywords = keyword
    .trim()
    .toLowerCase()
    .split(/[\s,]+/)
    .filter(k => k)
  if (keywords.length === 0) return [...dataList]
  return dataList.filter(item => {
    for (const key in item) {
      if (!item.hasOwnProperty(key)) continue
      let value = String(item[key]).toLowerCase()
      if (Array.isArray(item[key])) value = ""
      // 核心修改：every → some（任意一个关键词匹配即可）
      const isMatch = keywords.some(k => value.includes(k))
      if (isMatch) return true
    }
    return false
  })
}

/*table修改 */
const tableEdit = async (val, row, index) => {
  // if (val == "HC_SUP_BATCH_STR") {
  //   if (!row.HC_NAME || !row.HC_SIZE || !row.HC_TSSX) {
  //     ElMessage.warning("请先填写焊材牌号、焊材型号规格、焊材特殊属性")
  //     return false
  //   }
  // }

  tableIndex.value = index
  tableRow.value = row
  tableVal.value = val
  if (tableRole.value == false) {
    return false
  }
  // if (val == "HC_SUP_BATCH_STR") {
  //   let params = {
  //     id: row.id,
  //     HC_NAME: row.HC_NAME, //焊材牌号
  //     HC_SIZE: row.HC_SIZE, //焊材型号规格
  //     HC_TSSX: row.HC_TSSX, //焊材特殊属性
  //     deptId: userStore.deptId, // 部门ID
  //     companyId: userStore.companyId, // 公司ID
  //   }
  //   const res = await GYHJXM004_G02(params)
  //   if (res.code == 200) {
  //     dialogData.value = res.data
  //     dialogVisible.value = true
  //   }
  // }
  tableData.value.forEach(item => {
    item.editField = ""
  })
  tableData.value[index].editField = val
}

// 处理左侧图标点击
const handleIconClick = icon => {
  console.log("点击图标:", icon)

  switch (icon) {
    case "file":
      // 文件图标用于保存表单
      submitForm()
      break
    case "refresh":
      // 刷新图标用于刷新表单
      handleRefresh()
      break
    case "export":
      handleExport()
      // ElMessage.info("导出功能")
      break
    case "submit": //提交
      handleSubmit()
      break
    case "approval": //审核
      handleApproval()
      break;
    case "upgrade": //升级
      handleUpgrade()
      break






    case "print": // 打印
      handlePrint()
      break
    default:
      ElMessage.info(`切换到${icon}模式`)
  }
}

// 提交表单
const submitForm = async () => {
  // const isValid = validateTableData(tableData.value)
  // if (!isValid) return

  // const hasEmptyNo = tableData.value.some(item => {
  //   // 空、undefined、空白字符串 都算为空
  //   return !item?.HF_NO || item.HF_NO.trim() === '';
  // });

  // if (hasEmptyNo) {
  //   ElMessage.info("接头编号不能为空")
  //   return; // 终止后续逻辑
  // }

  // 行内数据不能重复
  // const checkResult = checkDuplicateData(tableData.value)
  // console.log(checkResult, "checkResult,checkResult")

  // if (checkResult.hasDuplicate) {
  //   ElMessage.info("行内内容相同不可进行保存！")
  // } else {
  let params = {
    LH: route.query.orderNumber, //项目令号
    userId: userStore.id, //操作人ID：userid
    list: tableData.value, //表单列表
    deptId: userStore.deptId, // 部门ID
    companyId: userStore.companyId, // 公司ID
  }
  let res = await GYHJXM004_G03(params)
  if (res.code == 200) {
    ElMessage.success("保存成功")
    getList()
    // }
  }
  return false
}

//
const handleSubmit = async () => {
  if (!validateSelectionStatus(selectListAll.value, 0, "提交")) {
    return false
  }

  let params = {
    LH: route.query.orderNumber, //项目令号
    userId: userStore.id, //操作人ID：userid
    list: selectListAll.value, //表单列表
    deptId: userStore.deptId, // 部门ID
    companyId: userStore.companyId, // 公司ID
  }

  let res = await GYHJXM004_G07_post(params)
  if (res.code == 200) {
    ElMessage.success("提交成功")
    getList()
  } else {
    ElMessage.error(res.msg)

  }
}
// 审核
const handleApproval = async () => {
  if (!validateSelectionStatus(selectListAll.value, 1, "审核")) {
    return false
  }

  let params = {
    LH: route.query.orderNumber, //项目令号
    userId: userStore.id, //操作人ID：userid
    list: selectListAll.value, //表单列表
    deptId: userStore.deptId, // 部门ID
    companyId: userStore.companyId, // 公司ID
  }
  let res = await GYHJXM004_G08_post(params)
  if (res.code == 200) {
    ElMessage.success("审核成功")
    getList()
  } else {
    ElMessage.error(res.msg)

  }

  console.log(params, "params111111111111111")
}
// 校验：tableData 中所有 HF_NO 必须 英文逗号隔开
function validateTableData(tableData) {
  // 1. 遍历每一行检查
  for (let row of tableData) {
    let val = (row.HF_NO || "").trim()

    // ========== 规则1：不能为空 ==========
    if (!val) {
      ElMessage.info("接头编号不能为空")

      return false
    }

    // ========== 规则2：不能以逗号开头或结尾 ==========
    if (val.startsWith(",") || val.endsWith(",")) {
      ElMessage.info("接头编号 不能以逗号开头或结尾")

      return false
    }

    // ========== 规则3：只能用【英文逗号】分隔，不能有其他符号 ==========
    // 允许：数字、字母、下划线、英文逗号
    const reg = /^[a-zA-Z0-9_,]+$/
    if (!reg.test(val)) {
      ElMessage.info("接头编号 只能包含字母、数字并用英文逗号隔开")
      // this.$message.error('接头编号 只能包含字母、数字并用英文逗号隔开');
      return false
    }

    // ========== 规则4：不能有连续逗号（如 1,,2） ==========
    if (val.includes(",,")) {
      ElMessage.info("接头编号 不能有连续逗号")
      // this.$message.error('接头编号 不能有连续逗号');
      return false
    }
  }

  // 所有校验通过
  return true
}

function checkDuplicateData(dataList) {
  // 定义不需要参与对比的字段
  const excludeFields = ["editField", "DEPART_MAK", "HC_SUM_BK", "HC_SUP_BATCH_STR", "id"]

  // 1. 用于校验【整行重复】
  const pureObjMap = new Map()
  // 2. 用于校验【单个 HF_NO + WELD_PROCESS 组合重复】
  const hfNoProcessMap = new Map()

  let hasDuplicate = false
  let duplicateMsg = ""
  const duplicateIds = []

  // 工具函数：把 HF_NO 拆分成干净的编号数组（兼容中英文逗号）
  const splitHfNo = hfNoStr => {
    if (!hfNoStr) return []
    // 1. 替换中英文逗号为统一分隔符
    // 2. 按分隔符拆分
    // 3. 去除空格
    // 4. 过滤空字符串
    return hfNoStr
      .trim()
      .replace(/，/g, ",") // 中文逗号 → 英文逗号
      .split(",")
      .map(item => item.trim())
      .filter(Boolean)
  }

  // 遍历数据
  for (const item of dataList) {
    const currentId = item.id
    const currentHfNo = item.HF_NO
    const currentWeldProcess = item.WELD_PROCESS?.trim()

    // ======================
    // 校验1：拆分后的 HF_NO 每个值 + 焊接方法 重复
    // ======================
    if (currentWeldProcess) {
      // 拆分所有接头编号
      const hfNoList = splitHfNo(currentHfNo)

      for (const no of hfNoList) {
        const uniqueKey = `${no}|${currentWeldProcess}`

        if (hfNoProcessMap.has(uniqueKey)) {
          hasDuplicate = true
          duplicateMsg = "相同焊接方法下，接头编号不能重复"
          duplicateIds.push(currentId)
        } else {
          hfNoProcessMap.set(uniqueKey, true)
        }
      }
    }

    // ======================
    // 校验2：整行数据重复
    // ======================
    const pureObj = { ...item }
    excludeFields.forEach(field => delete pureObj[field])
    const pureObjStr = JSON.stringify(pureObj)

    if (pureObjMap.has(pureObjStr)) {
      hasDuplicate = true
      duplicateMsg = "存在完全重复的数据"
      duplicateIds.push(currentId, ...pureObjMap.get(pureObjStr))
    } else {
      pureObjMap.set(pureObjStr, [currentId])
    }
  }

  return {
    hasDuplicate,
    duplicateMsg,
    duplicateIds: [...new Set(duplicateIds)],
  }
}

// function checkDuplicateData(dataList) {
//   // 不需要参与查重的字段
//   const excludeFields = ["editField", "DEPART_MAK", "HC_SUM_BK", "HC_SUP_BATCH_STR","id"]

//   // 记录每个字段出现过的值
//   const fieldValueMap = {}

//   // 遍历所有数据
//   for (const item of dataList) {
//     // 遍历当前项的所有字段
//     for (const key in item) {
//       // 跳过不需要对比的字段
//       if (excludeFields.includes(key)) continue

//       const value = item[key]
//       // 空值不判断（可选，你要判断就删掉这行）
//       if (value === '' || value == null) continue

//       // 如果这个字段的值已经出现过 → 重复
//       if (fieldValueMap[key]?.has(value)) {
//         return {
//           hasDuplicate: true,
//           duplicateField: key,        // 哪个字段重复
//           duplicateValue: value,      // 重复的值
//           message: `字段【${key}】出现重复值：${value}`
//         }
//       }

//       // 初始化字段记录
//       if (!fieldValueMap[key]) fieldValueMap[key] = new Set()
//       fieldValueMap[key].add(value)
//     }
//   }

//   // 没有任何重复
//   return {
//     hasDuplicate: false,
//     duplicateField: null,
//     duplicateValue: null
//   }
// }

// 处理刷新
const handleRefresh = () => {
  // 启动进度条
  progressBarRef.value.start()

  // 模拟API请求
  setTimeout(() => {
    currentSearchText.value = ""
    getList()
    ElMessage.success("数据已刷新")
    loading.value = false
    // 完成进度条
    progressBarRef.value.complete()
  }, 500)
}

// 导出
const handleExport = async () => {
  let params = {
    LH: route.query.orderNumber, //项目令号
    deptId: userStore.deptId,
    companyId: userStore.companyId,
  }
  const res = await GYHJXM004_G04(params)
  ElMessage.success("导出成功")
  const url = URL.createObjectURL(res)
  const a = document.createElement("a")
  a.href = url
  a.download = `${new Date().getTime()}.xlsx`
  a.click()
  URL.revokeObjectURL(url)
}

// 处理打印
const handlePrint = async () => {
  if (customTableRef.value && customTableRef.value.$el) {
    const tableHtml = customTableRef.value.$el.outerHTML
    printHtml(tableHtml)
    ElMessage.success("正在准备打印预览")
  } else {
    ElMessage.error("无法获取表格内容进行打印")
  }
  ElMessage.success("打印成功")
}

// 失去焦点事件
const inputBlur = row => {
  console.log(row, "!!!!!!!!!!")
  if (row == "") {
    ElMessage.info("请输入正确格式")
  }
}

const handleRowClick = () => { }
const handleLoadMore = () => { }
const columnsChange = () => { }
const handleSelectionChange = row => {
  selectList.value = row
}

const handleSelectionChangeAll = row => {
  selectListAll.value = row
}
const suppileSave = () => {
  if (selectList.value && selectList.value.length > 0) {
    let list = selectList.value.map(item => item.id + "-" + item.supplier)
    tableData.value[tableIndex.value].HC_SUP_BATCH_STR = list
    dialogVisible.value = false
  } else {
    ElMessage.info("请选择供应商")
  }
}

const searchSupplier = () => {
  if (searchName.value) {
    console.log(22222)
    let list = fuzzySearchSupplier(dialogData.value, searchName.value)
    dialogData.value = list
  } else {
    console.log(111111)

    tableEdit(tableVal.value, tableRow.value, tableIndex.value)
  }
}

function fuzzySearchSupplier(list, keyword) {
  // 没有关键词直接返回全部
  if (!keyword) return [...list]

  const key = keyword.trim().toLowerCase()

  return list.filter(item => {
    // 遍历当前对象的每一个字段
    for (const field in item) {
      // 跳过 id 字段，不参与搜索
      if (field === "id") continue

      // 把值转成字符串，再转小写
      const value = String(item[field]).toLowerCase()

      // 只要有一个字段包含关键词，就匹配成功
      if (value.includes(key)) {
        return true
      }
    }
    // 所有字段都不匹配
    return false
  })
}

const setSupplier = item => {
  let data = item.join(",")
  return data
}

// 特殊属性修改
const setMapStoreSuffix = (index, row) => {
  tableData.value[index].HC_SUP_BATCH_STR = []
}


const handleUpgrade = async () => {
  if (!validateSelectionStatus(selectListAll.value, 2, "升级")) {
    return false
  }

  let params = {
    LH: route.query.orderNumber, //项目令号
    userId: userStore.id, //操作人ID：userid
    list: selectListAll.value, //表单列表
    deptId: userStore.deptId, // 部门ID
    companyId: userStore.companyId, // 公司ID
  }
  let res = await GYHJXM004_G09_post(params)
  if (res.code == 200) {
    ElMessage.success("升级成功！")
    getList()
  } else {
    ElMessage.error(res.msg)

  }
}
</script>

<style lang="scss" scoped src="./index.scss"></style>
