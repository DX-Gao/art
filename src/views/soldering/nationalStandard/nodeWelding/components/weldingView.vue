<template>
  <div>
    <div style="margin-bottom: 10px; font-size: 18px; font-weight: 500">焊接任务</div>

    <CustomTable
      ref="weldingViewRef"
      table-key="weldingView"
      :data="dialogData"
      :columns="dialogColumns"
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
      <!-- <CustomTableE :data="dialogData" :columns="dialogColumns"> -->
      <!-- 任务名 -->
      <template #orderNumber="{ row, $index }">
        <div v-if="row.editField == 'orderNumber' || row.addType == 1">
          <el-input
            v-model="row['orderNumber']"
            class="no-border-input"
            @click.stop
          ></el-input>
        </div>
        <div
          class="table-cell-content empty"
          v-else
          @click.stop="tableEdit('orderNumber', row, $index)"
        >
          {{ row["orderNumber"] }}
        </div>
      </template>
      <!-- 焊接方法 -->
      <template #billNumber="{ row, $index }">
        <div v-if="row.editField == 'billNumber' || row.addType == 1">
          <el-select v-model="row['billNumber']" placeholder="请选择" style="width: 100%;">
            <el-option
              v-for="item in weldProcList"
              :key="item"
              :label="item"
              :value="item"
            />
          </el-select>
        </div>
        <div
          class="table-cell-content empty"
          v-else
          @click.stop="tableEdit('billNumber', row, $index)"
        >
          {{ row["billNumber"] }}
        </div>
      </template>
      <!-- 焊接参数 -->
      <template #componentName="{ row, $index }">
        <!-- <div v-if="row.editField == 'componentName' || row.addType == 1">
          <el-input
            v-model="row['componentName']"
            class="no-border-input"
            @click.stop
          ></el-input>
        </div> -->
        <div
          class="table-cell-content empty"
 
          @click.stop="tableEdit('componentName', row, $index)"
        >
          {{ row["componentName"] }}
        </div>
      </template>
      <!-- 是否需报检 -->

      <template #inspection="{ row, $index }">
        <div>
          <el-radio-group
            v-model="row['inspection']"
            :disabled="row['delType'] == 0"
            @change="radioChange($index)"
          >
            <el-radio :value="0">否</el-radio>
            <el-radio :value="1">是</el-radio>
          </el-radio-group>
        </div>
      </template>
    </CustomTable>
    <parameterView ref="parameterRef" @updateParameter="updateParameter"></parameterView>
    <!-- </CustomTableE> -->
  </div>
</template>
<script setup name="Notice">
import CustomTable from "@/components/CustomTableE/index.vue"
import parameterView from "./parameter.vue"
import {
  WPS_G10_get,
} from "@/api/GYHJZC002/index.js"
import { mergeColumns } from '@/utils/columnUtil'
import { GYHJXM008_G09_get } from "@/api/GYHJXM008/index"
import { ElMessage, ElMessageBox } from "element-plus"

const { proxy } = getCurrentInstance()
const weldingViewRef = ref(null)
const loading = ref(false)
const selectedRows = ref([])
const rowIndex = ref(null)
const props = defineProps({
  fatherData: {
    type: Object,
  },
})
// 焊接方法
const { gy_welding_method } = proxy.useDict("gy_welding_method")

const dialogData = ref([])
const parameterRef = ref(null)
const tableIndex = ref(null)
const rowLabel = ref(null)
const weldProcList = ref([])

const dialogColumns = ref([
  {
    billName: "summary",
    columnCode: "orderNumber",
    columnDesc: "任务名",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "任务名",
    columnNameEn: "orderNumber",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 120,
    companyId: "000000004",
    fieldCode: "orderNumber",
    updateId: null,

    slot: "orderNumber",
  },
  {
    billName: "summary",
    columnCode: "billNumber",
    columnDesc: "焊接方法",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "焊接方法",
    columnNameEn: "billNumber",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "billNumber",
    updateId: null,
    slot: "billNumber",
  },
  {
    billName: "summary",
    columnCode: "billNumber",
    columnDesc: "焊接参数",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "焊接参数",
    columnNameEn: "componentName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    // columnWidth: 180,
    companyId: "000000004",
    fieldCode: "componentName",
    updateId: null,

    slot: "componentName",
  },
  {
    billName: "summary",
    columnCode: "inspection",
    columnDesc: "是否需报检",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "是否需报检",
    columnNameEn: "inspection",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "inspection",
    updateId: null,
    slot: "inspection",
  },
])
const emit = defineEmits(["returnTask"])
onMounted(() => {
  document.addEventListener("click", handleGlobalClick)

  nextTick(() => {
    console.log(props.fatherData, "fatherData,fatherData,")
  })
  getWeldProc()
   getColumns()
})

const getColumns = async () => { 
  let params = {
    billName: "焊接任务",
  }
  let res = await GYHJXM008_G09_get(params)
  if(res.code == 200){
    dialogColumns.value = mergeColumns(res.data, dialogColumns.value) 
  }else{
    dialogColumns.value
  }
}


const getWeldProc = async () => { 
  let res = await WPS_G10_get()
  if(res.code === 200){
    weldProcList.value = res.data.weldProc
  }
}
// 返回对应任务

/*table修改 */
const tableEdit = async (val, row, index) => {
  tableIndex.value = index
  rowLabel.value = val
  if(val === 'componentName'){
    parameterRef.value.open(row['componentName'])
    return false
  }
  dialogData.value.forEach(item => {
    item.editField = ""
  })
  dialogData.value[index].editField = val
  dialogData.value[index].editType = 1
}

const updateParameter = (val) => {
  dialogData.value[tableIndex.value].componentName = val
}

// 是否需报检
const radioChange = index => {
  dialogData.value[index].editType = 1
}

// 重置表格行编辑权限
function handleGlobalClick() {
  const hasEmptyKeyField = dialogData.value.some(item => {
    if (!item) return false
    const isOrderEmpty = !item?.orderNumber?.toString().trim()
    const isBillEmpty = !item?.billNumber?.toString().trim()
    const isComponentEmpty = !item?.componentName?.toString().trim()
    return isOrderEmpty || isBillEmpty || isComponentEmpty
  })

  // 存在空字段 → 提示“当前内容不可为空”，不执行重置
  if (hasEmptyKeyField) {
    // ElMessage.warning("任务名/焊接方式/焊接参数不可为空！");
    return
  }

  dialogData.value = dialogData.value.map(item => ({
    ...item, // 解构保留所有原有属性
    editField: "", // 重置为控字符串
  }))
}
/**--------------------------------------增删改查保取------------------------------------------ */
const getData = row => {
  console.log(row, "ppppppppp")
  dialogData.value = row
}

const addData = row => {
  let list = {
    id: new Date(),
    fatherId: props.fatherData.id,
    orderNumber: "",
    billNumber: "",
    componentName: "",
    inspectionValue: null,
    inspection: 1,
    weldingTaskNumber: "",
    delType: 1,
    addType: 1,
    editType: 0,
    editField: "",
  }
  // dialogData.value.push(list)

  dialogData.value.splice(rowIndex.value + 1, 0, list)
}

// 保存
const saveData = row => {
  const hasEmptyKeyField = dialogData.value.some(item => {
    if (!item) return false
    const isOrderEmpty = !item?.orderNumber?.toString().trim()
    const isBillEmpty = !item?.billNumber?.toString().trim()
    const isComponentEmpty = !item?.componentName?.toString().trim()
    return isOrderEmpty || isBillEmpty || isComponentEmpty
  })

  // 存在空字段 → 提示“当前内容不可为空”，不执行重置
  if (hasEmptyKeyField) {
    // ElMessage.warning("任务名/焊接方式/焊接参数不可为空！");
    return false
  }

  dialogData.value = dialogData.value.map(item => ({
    ...item,
    addType: 0,
    delType: 0,
    editType: 0,
  }))

  return true
}

//  选择行
const selectRow = row => {
  const tableInstance = weldingViewRef.value.getTableRef()
  tableInstance.setCurrentRow(null)
  nextTick(() => {
    if ((row == 0 || row == 1) && dialogData.value.length > 0) {
      tableInstance.setCurrentRow(dialogData.value[0])
      handleRowClick(dialogData.value[0])
    }

    if (row > 1 && dialogData.value.length > 0) {
      tableInstance.setCurrentRow(dialogData.value[row - 1])
      handleRowClick(dialogData.value[row - 1])
    }
  })
}

/*----------------------------------------table操作方法---------------------------------------------------- */
// 处理表格选择变化
const handleSelectionChange = selection => {
  console.log("选中行:", selection)
  selectedRows.value = selection
}
// handleColumnChange
const handleColumnChange = row => {
  console.log("未知属性！！！！")
}
// 修改handleRowClick方法，初始化权限数据
const handleRowClick = row => {
  // rowIndex.value = dialogData.value.findIndex(item => item === row);
  // ,row.delType==1? rowIndex.value : null
  emit("returnTask", "welding", row)
}
const handleCellUpdate = handleCellUpdate => {
  console.log(handleCellUpdate, "handleCellUpdate,handleCellUpdate")
}
const handleSortChange = handleSortChange => {
  console.log(handleSortChange, "handleSortChange,handleSortChange")
}

defineExpose({
  getData,
  addData,
  saveData,
  selectRow,
  dialogData,
})
</script>

<style lang="scss" scoped>
:deep(.no-border-input) {
  .el-input__wrapper {
    box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
      2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset !important;
    border: none !important;
    background-color: #f0f0f3;

    &:hover {
      box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
        2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset !important;
    }
  }

  .el-input__inner {
    border: none !important;
  }
}
.el-select__wrapper,
:deep(.el-select.el-select--default .el-select__wrapper) {
  background-color: #f1f1f4 !important;
}
:deep(.el-input-number__decrease),
:deep(.el-input-number__increase) {
  background-color: #f1f1f4 !important;
}

:deep(.el-radio .el-radio__label) {
  color: #333 !important;
}

:deep(.app-container .right-panel) {
  padding: 10px !important;
}

.empty {
  min-height: 24px;
  cursor: pointer;
  display: inline-block;
  width: 100%;
}

:deep(.cell){
  display: block !important;
}
</style>
