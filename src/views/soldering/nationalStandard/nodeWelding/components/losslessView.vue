<template>
  <div>
    <div style="margin-bottom: 10px; font-size: 18px; font-weight: 500">无损任务</div>
    <CustomTable
      ref="losslessViewRef"
      table-key="losslessView"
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
      <!-- 检测方法 -->
      <template #monitor="{ row, $index }">
        <div v-if="(row.editField == 'monitor' && row.addType == 1) || row.addType == 1">
          <el-select v-model="row['monitor']" placeholder="请选择">
            <el-option
              v-for="item in vd_ndt_fs"
              :key="item.label"
              :label="item.label"
              :value="item.label"
            />
          </el-select>
        </div>
        <div
          class="table-cell-content empty"
          v-else
          @click.stop="tableEdit('monitor', row, $index)"
        >
          {{ row["monitor"] }}
        </div>
      </template>
      <!-- 时机 -->
      <template #timing="{ row, $index }">
        <div v-if="(row.editField == 'timing' && row.addType == 1) || row.addType == 1">
          <el-select v-model="row['timing']" placeholder="请选择">
            <el-option
              v-for="item in gy_timing_method"
              :key="item.label"
              :label="item.label"
              :value="item.label"
            />
          </el-select>
        </div>
        <div
          class="table-cell-content empty"
          v-else
          @click.stop="tableEdit('timing', row, $index)"
        >
          {{ row["timing"] }}
        </div>
      </template>

      <!-- 标准 -->
      <template #standard="{ row, $index }">
        <div v-if="(row.editField == 'standard' && row.addType == 1) || row.addType == 1">
          <el-select v-model="row['standard']" placeholder="请选择">
            <el-option
              v-for="item in gy_standard_method"
              :key="item.label"
              :label="item.label"
              :value="item.label"
            />
          </el-select>
        </div>
        <div
          class="table-cell-content empty"
          v-else
          @click.stop="tableEdit('standard', row, $index)"
        >
          {{ row["standard"] }}
        </div>
      </template>

      <!-- 等级 -->
      <template #level="{ row, $index }">
        <div v-if="(row.editField == 'level' && row.addType == 1) || row.addType == 1">
          <el-select v-model="row['level']" placeholder="请选择">
            <el-option
              v-for="item in gy_level_method"
              :key="item.label"
              :label="item.label"
              :value="item.label"
            />
          </el-select>
        </div>
        <div
          class="table-cell-content empty"
          v-else
          @click.stop="tableEdit('level', row, $index)"
        >
          {{ row["level"] }}
        </div>
      </template>

      <!-- 要求描述 -->
      <template #description="{ row, $index }">
        <div v-if="row.editField == 'description' || row.addType == 1">
          <el-input
            v-model="row['description']"
            class="no-border-input"
            @click.stop
          ></el-input>
        </div>
        <div
          class="table-cell-content empty"
          v-else
          @click.stop="tableEdit('description', row, $index)"
        >
          {{ row["description"] }}
        </div>
      </template>
    </CustomTable>
    <!-- </CustomTableE> -->
  </div>
</template>
<script setup name="Notice">
import CustomTable from "@/components/CustomTableE/index.vue"
import CustomTableE from "@/views/taskExecution/reportingWorkInspection/CustomTable.vue"
const { proxy } = getCurrentInstance()
import { mergeColumns } from '@/utils/columnUtil'
import { GYHJXM008_G09_get } from "@/api/GYHJXM008/index"
const { gy_detection_method, gy_timing_method, gy_standard_method, gy_level_method,vd_ndt_fs } =
  proxy.useDict(
    "gy_detection_method",
    "gy_timing_method",
    "gy_standard_method",
    "gy_level_method",
    "vd_ndt_fs"
  )

const loading = ref(false)
const selectedRows = ref([])
const losslessViewRef = ref(null)
const rowIndex = ref(null)
const props = defineProps({
  fatherData: {
    type: Object,
  },
})
const dialogData = ref([])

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
    columnCode: "monitor",
    columnDesc: "检测方法",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "检测方法",
    columnNameEn: "monitor",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "monitor",
    updateId: null,
    readonly: true,
    slot: "monitor",
  },
  {
    billName: "summary",
    columnCode: "timing",
    columnDesc: "时机",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "时机",
    columnNameEn: "timing",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "timing",
    updateId: null,

    slot: "timing",
  },
  {
    billName: "summary",
    columnCode: "standard",
    columnDesc: "标准",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "标准",
    columnNameEn: "standard",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "standard",
    updateId: null,

    slot: "standard",
  },
  {
    billName: "summary",
    columnCode: "level",
    columnDesc: "等级",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "等级",
    columnNameEn: "level",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "level",
    updateId: null,

    slot: "level",
  },
  {
    billName: "summary",
    columnCode: "description",
    columnDesc: "要求描述",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "要求描述",
    columnNameEn: "description",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    // columnWidth: 180,
    companyId: "000000004",
    fieldCode: "description",
    slot: "description",
  },
])
const emit = defineEmits(["returnTask"])
onMounted(() => {
  document.addEventListener("click", handleGlobalClick)
   getColumns()
})

const getColumns = async () => { 
  let params = {
    billName: "无损任务",
  }
  let res = await GYHJXM008_G09_get(params)
  if(res.code == 200){
    dialogColumns.value = mergeColumns(res.data, dialogColumns.value) 
  }else{
    dialogColumns.value
  }
}


/*table修改 */
const tableEdit = async (val, row, index) => {
  dialogData.value.forEach(item => {
    item.editField = ""
  })
  dialogData.value[index].editField = val
  dialogData.value[index].editType = 1
}

// 重置表格行编辑权限
function handleGlobalClick() {
  const hasEmptyKeyField = dialogData.value.some(item => {
    if (!item) return false
    const isOrderEmpty = !item?.orderNumber?.toString().trim()
    const isMonitorEmpty = !item?.monitor?.toString().trim()
    const isTimingEmpty = !item?.timing?.toString().trim()
    const isStandardEmpty = !item?.standard?.toString().trim()
    const isLevelEmpty = !item?.level?.toString().trim()
    return (
      isOrderEmpty || isMonitorEmpty || isTimingEmpty || isStandardEmpty || isLevelEmpty
    )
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
/**--------------------------------------增删改查保------------------------------------------ */
const getData = row => {
  dialogData.value = row
}
const addData = row => {
  let list = {
    id: new Date(),
    fatherId: props.fatherData.id,
    orderNumber: "",
    monitor: "",
    timing: "",
    standard: "",
    level: "",
    description: "",
    taskNumber: "",
    addType: 1,
    delType: 1,
    editField: "",
  }
  dialogData.value.splice(rowIndex.value + 1, 0, list)
}

// 保存
const saveData = row => {
  const hasEmptyKeyField = dialogData.value.some(item => {
    if (!item) return false
    const isOrderEmpty = !item?.orderNumber?.toString().trim()
    const isMonitorEmpty = !item?.monitor?.toString().trim()
    const isTimingEmpty = !item?.timing?.toString().trim()
    const isStandardEmpty = !item?.standard?.toString().trim()
    const isLevelEmpty = !item?.level?.toString().trim()
    return (
      isOrderEmpty || isMonitorEmpty || isTimingEmpty || isStandardEmpty || isLevelEmpty
    )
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
  }))
  return true
}

//  选择行
const selectRow = row => {
  const tableInstance = losslessViewRef.value.getTableRef()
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

  emit("returnTask", "lossless", row)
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
