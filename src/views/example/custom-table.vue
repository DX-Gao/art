<template>
  <div class="app-container">
    <page-header 
      :show-import="true"
      :show-export="true"
      :has-selected="selectedRows.length > 0"
      @search="handleSearch"
      @reset="handleReset"
      @action="handleAction"
      @icon-click="handleIconClick"
    >
      <template #extra-buttons>
        <div class="icon-item" @click="handleRefresh">
          <el-icon><refresh /></el-icon>
        </div>
      </template>
    </page-header>
    
    <!-- 使用自定义表格组件 -->
    <custom-table
      :data="tableData"
      :columns="columns"
      :loading="loading"
      :show-selection="true"
      :height="tableHeight"
      @selection-change="handleSelectionChange"
      @view="handleView"
      @edit="handleEdit"
      @load-more="loadMoreData"
      @column-change="handleColumnChange"
      ref="customTableRef"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Refresh } from '@element-plus/icons-vue'
import PageHeader from '@/components/PageHeader/index.vue'
import CustomTable from '@/components/CustomTable/index.vue'

// 表格高度，动态计算
const tableHeight = computed(() => {
  return window.innerHeight - 200 + 'px'
})

// 表格列定义
const columns = ref([
  { prop: 'id', label: 'ID', width: '80' },
  { prop: 'name', label: '名称', width: '150' },
  { prop: 'type', label: '类型', width: '120' },
  { prop: 'specs', label: '规格', width: '180' },
  { prop: 'partNo', label: '序号', width: '120' },
  { prop: 'vendor', label: '厂家', width: '120' },
  { prop: 'createTime', label: '创建时间', width: '180' },
  { 
    type: 'action', 
    label: '操作', 
    width: '150', 
    align: 'center',
    showView: true,
    showEdit: true
  }
])

// 处理列顺序变更
const handleColumnChange = (newColumns) => {
  columns.value = newColumns
  ElMessage.success('列顺序已更新')
  
  // 可选：保存列顺序到localStorage
  localStorage.setItem('exampleTableColumns', JSON.stringify(
    newColumns.map(col => ({ prop: col.prop, label: col.label }))
  ))
}

// 初始化时，尝试从localStorage恢复列顺序
onMounted(() => {
  try {
    const savedColumns = localStorage.getItem('exampleTableColumns')
    if (savedColumns) {
      const parsedColumns = JSON.parse(savedColumns)
      // 重新排序列
      if (Array.isArray(parsedColumns) && parsedColumns.length === columns.value.length) {
        const newColumns = []
        
        // 根据保存的顺序重新排列列
        parsedColumns.forEach(savedCol => {
          const foundCol = columns.value.find(col => col.prop === savedCol.prop)
          if (foundCol) {
            newColumns.push(foundCol)
          }
        })
        
        // 确保所有列都已包含
        if (newColumns.length === columns.value.length) {
          columns.value = newColumns
        }
      }
    }
  } catch (e) {
    console.error('恢复列顺序失败:', e)
  }
  
  // 加载数据
  loadData()
})

// 模拟生成表格数据
const generateData = (count = 20, startIndex = 0) => {
  const result = []
  const types = ['TM6s', 'S12', 'GTN4', 'R7N']
  const vendors = ['GTAW', '100W']
  
  for (let i = 0; i < count; i++) {
    const index = startIndex + i
    result.push({
      id: index + 1,
      name: `零件${index + 1}`,
      type: types[Math.floor(Math.random() * types.length)],
      specs: `${Math.floor(Math.random() * 100) + 10}x${Math.floor(Math.random() * 20) + 10}mm`,
      partNo: `P${index + 1000}`,
      vendor: vendors[Math.floor(Math.random() * vendors.length)],
      createTime: new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toLocaleString()
    })
  }
  
  return result
}

// 表格数据
const tableData = ref([])
// 加载状态
const loading = ref(false)
// 已选择的行
const selectedRows = ref([])
// 当前页码
const currentPage = ref(1)
// 总数据条数
const totalItems = ref(100)
// 每页显示条数
const pageSize = ref(20)
// 表格引用
const customTableRef = ref(null)

// 加载数据
const loadData = () => {
  loading.value = true
  
  // 模拟API请求
  setTimeout(() => {
    tableData.value = generateData(pageSize.value)
    loading.value = false
  }, 500)
}

// 加载更多数据
const loadMoreData = () => {
  // 检查是否已加载所有数据
  if (tableData.value.length >= totalItems.value) {
    ElMessage.info('已加载所有数据')
    return
  }
  
  loading.value = true
  currentPage.value++
  
  // 模拟API请求
  setTimeout(() => {
    const newData = generateData(pageSize.value, tableData.value.length)
    tableData.value = [...tableData.value, ...newData]
    loading.value = false
  }, 800)
}

// 处理表格选择变化
const handleSelectionChange = (selection) => {
  selectedRows.value = selection
}

// 处理左侧图标点击
const handleIconClick = (icon) => {
  console.log('点击图标:', icon)
}

// 处理查看操作
const handleView = (row) => {
  ElMessage.success(`查看行：ID=${row.id}`)
}

// 处理编辑操作
const handleEdit = (row) => {
  ElMessage.success(`编辑行：ID=${row.id}`)
}

// 处理搜索
const handleSearch = (searchValue) => {
  if (!searchValue) return
  
  console.log('搜索内容:', searchValue)
  loading.value = true
  
  // 模拟API请求
  setTimeout(() => {
    tableData.value = generateData(5) // 模拟搜索结果
    loading.value = false
  }, 500)
}

// 处理重置
const handleReset = () => {
  console.log('重置搜索')
  currentPage.value = 1
  loadData()
  
  // 清除选择
  if (customTableRef.value) {
    customTableRef.value.clearSelection()
  }
}

// 处理刷新
const handleRefresh = () => {
  console.log('刷新数据')
  handleReset()
}

// 处理操作按钮
const handleAction = (actionInfo) => {
  const { type, searchValue } = actionInfo
  console.log('操作类型:', type, '搜索内容:', searchValue)
  
  switch (type) {
    case 'add':
      ElMessage.success('点击了新增按钮')
      break
    case 'edit':
      if (selectedRows.value.length !== 1) {
        ElMessage.warning('请选择一条记录进行修改')
        return
      }
      ElMessage.success(`正在修改ID为${selectedRows.value[0].id}的记录`)
      break
    case 'delete':
      if (selectedRows.value.length === 0) {
        ElMessage.warning('请至少选择一条记录')
        return
      }
      ElMessageBox.confirm(
        `是否确认删除选中的 ${selectedRows.value.length} 条数据?`,
        '警告',
        {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }
      ).then(() => {
        // 模拟删除操作
        const ids = selectedRows.value.map(item => item.id)
        tableData.value = tableData.value.filter(item => !ids.includes(item.id))
        ElMessage.success('删除成功')
      }).catch(() => {})
      break
    case 'import':
      ElMessage.success('点击了导入按钮')
      break
    case 'export':
      ElMessage.success('点击了导出按钮')
      break
    default:
      break
  }
}
</script>

<style lang="scss" scoped>
.app-container {
  padding: 10px;
  background-color: #272F38;
  min-height: calc(100vh - 84px);
  display: flex;
  flex-direction: column;
}
</style> 