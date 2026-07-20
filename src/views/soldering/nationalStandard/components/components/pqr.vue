
<template>
  <el-dialog
    v-model="dialogVisible"
    title="焊接工艺评定报告"
    width="55vw"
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

// 打开对话框
const open = async (WPTYPE) => {
  dialogVisible.value = true
  selectedRow.value = null
  queryParams.pageNum = 1
  queryParams.type = WPTYPE
   getList()
}

// 获取列表数据
/** 查询列表 */
const getList = async()=> {
  loading.value = true
  try {
    const res = await PQR_G01_post({...queryParams})
    const data = res.data || []
    tableData.value = data.map((item, index) => ({
      ...item,
      id: item.pqrId + `${Date.now()}_${index}`
    }))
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

// 行点击
function handleRowClick(row) {
  //selectedRow.value = row.row
  // emit('confirm', row.row)

}
//选择中
const handleColumnChange = (columns) => {
  console.log(columns)
  selectedRow.value = columns


}
// 确定
const okbtn = () => {
  if (!selectedRow.value) {
    ElMessage.warning('请选择一条数据')
    return
  }
  // 提取所有 wpqrNo,过滤掉空值,用逗号分隔
  const wpqrNos = selectedRow.value
    .map(item => item.wpqrNo)
    .filter(Boolean)  // 过滤掉 null/undefined/空字符串
    .join(',')
  emit('selection-prq', wpqrNos)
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
    min-width: 1200px;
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
