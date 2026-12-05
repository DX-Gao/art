
<template>
  <el-dialog
    v-model="dialogVisible"
    title="焊接工艺评定报告"
    width="1000px"
    :close-on-click-modal="false"
    class="material-select-dialog"
  >
    <template #footer>
      <el-button type="success" @click="okbtn">选中</el-button>
    </template>
    <div class="material-select-container">
      <!-- 搜索区域 -->
      <div class="search-area">
        <el-input
          v-model="searchText"
          placeholder="请输入编号"
          clearable
          prefix-icon="Search"          style="width: 300px"
          @input="handleSearch"
        />
        <el-button type="primary" @click="handleSearch">搜索</el-button>
        <el-button @click="handleReset">重置</el-button>
      </div>

      <!-- 表格区域 -->
      <div class="table-area">
        <CustomTable
          ref="customTableRef"
          :data="tableData"
          :columns="tableColumns"
          :loading="loading"
          height="500px"
          :showCheckbox="true"
          :showSearchIcons="false"
          :showTotalCount="10"
          @row-click="handleRowClick"
          @cell-click="handleRowClick"
          @selection-change="handleColumnChange"
          highlight-current-row
        >
          <template #mainUnit="{row}">
            <span>{{ row.mainUnit==0?'kg':'根' }}</span>
          </template>
        </CustomTable>
      </div>
    </div>
  </el-dialog>
</template>

<script setup name="MaterialSelectDialog">import { ref, reactive } from 'vue'
import {
  PQR_G01_post,
} from "@/api/GYHJZC001/index.js"
import CustomTable from "@/components/CustomTableV2/index.vue"
import { ElMessage } from 'element-plus'
const emit = defineEmits(['confirm', 'cancel','selection-prq'])

const dialogVisible = ref(false)
const loading = ref(false)
const searchText = ref('')
const tableData = ref([])
const selectedRow = ref(null)
const customTableRef = ref(null)
const presetKeys = ref(new Set())

const queryParams = reactive({
  type: "国标",
  listWhere: "0",
  pageNum: 1,
})

// 表格列配置
const tableColumns = ref([
  {
      columnCode: "wpqrNo",
    columnName: "评定编号",
    columnWidth: 200,
  },
  {
    columnCode: "basicMetal",
    columnName: "母材",
    columnWidth: 170,
  },
  {
    columnCode: "size",
    columnName: "规格",
    columnWidth: 170,
  },
  {
    columnCode: "weldProc",
    columnName: "焊接方法",
    columnWidth: 200,
  },
  {
    columnCode: "weldMaterial",
    columnName: "焊接材料",
    columnWidth: 180,
  }
])

const parsePqrNos = value => {
  if (Array.isArray(value)) return value.flatMap(item => parsePqrNos(item))
  if (value == null || value === "") return []
  return String(value)
    .split(/[,，;；]+/)
    .map(item => item.trim())
    .filter(Boolean)
}

const rowNo = row => String(row?.wpqrNo || row?.pqrNo || "").trim()

const syncPresetKeys = rows => {
  const visibleNos = new Set(tableData.value.map(rowNo).filter(Boolean))
  const next = new Set([...presetKeys.value].filter(no => !visibleNos.has(no)))
  rows.map(rowNo).filter(Boolean).forEach(no => next.add(no))
  presetKeys.value = next
}

// 打开对话框。selectedNos 为已填写的评定编号，打开后在列表中勾选回显
const open = async (WPTYPE, selectedNos) => {
  dialogVisible.value = true
  selectedRow.value = null
  queryParams.pageNum = 1
  queryParams.type = WPTYPE
  searchText.value = ""
  queryParams.searchValue = ""
  presetKeys.value = new Set(parsePqrNos(selectedNos))
  await getList()
}

// 获取列表数据
/** 查询列表 */
const getList = async()=> {
  loading.value = true
  try {
    const res = await PQR_G01_post({...queryParams})
    const data = res.data || []
    const rows = data.map((item, index) => ({
      ...item,
      id: item.pqrId + `${Date.now()}_${index}`,
      checked: presetKeys.value.has(String(item.wpqrNo || item.pqrNo || "").trim()),
    }))
    selectedRow.value = rows.filter(item => item.checked)
    tableData.value = rows
  } catch (error) {
    console.error("获取列表失败:", error)
  } finally {
    loading.value = false
  }
}

// 搜索
function handleSearch() {
  queryParams.searchValue = searchText.value
  queryParams.pageNum = 1
  getList()
}

// 重置
function handleReset() {
  searchText.value = ''
  queryParams.searchValue = ''
  queryParams.pageNum = 1
  getList()
}

const getRowKey = row => row?.id || row?.pqrId || row?.wpqrNo || row?.pqrNo

const resolveRow = payload => {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) return null
  if (payload.wpqrNo || payload.pqrNo || payload.pqrId || payload.id) return payload
  if (payload.row && typeof payload.row === "object") return payload.row
  return null
}

const getSelectedRows = () => {
  const raw = selectedRow.value
  if (Array.isArray(raw)) return raw.filter(Boolean)
  return raw ? [raw] : []
}

// 行点击时加入选中，不要用 tableData 反查（表格内部是 clone，勾选状态不在原数据上）
function handleRowClick(payload) {
  const row = resolveRow(payload)
  if (!row) return
  row.checked = true
  const list = getSelectedRows()
  const key = getRowKey(row)
  selectedRow.value = list.some(item => getRowKey(item) === key) ? list : [...list, row]
  syncPresetKeys(getSelectedRows())
}

const handleColumnChange = rows => {
  selectedRow.value = Array.isArray(rows) ? rows : []
  syncPresetKeys(selectedRow.value)
}

const okbtn = () => {
  const rows = getSelectedRows()
  syncPresetKeys(rows)
  const wpqrNos = [...presetKeys.value].join(",")
  if (!wpqrNos) {
    ElMessage.warning("请至少选择一条数据")
    return
  }
  emit("selection-prq", wpqrNos)
  dialogVisible.value = false
}
// 暴露方法给父组件
defineExpose({
  open
})
</script>

<style style scoped lang="scss">

</style>
<style lang="scss">
.material-select-container {
  .search-area {
    margin-bottom: 16px;
    display: flex;
    gap: 10px;
    align-items: center;
  }

  .table-area {
    min-width: 600px;
  }
}
.el-overlay {
  background-color: rgba(0, 0, 0, 0.5) !important;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.el-overlay .el-dialog__headerbtn .el-dialog__close{
  color: #000;
}
</style>
