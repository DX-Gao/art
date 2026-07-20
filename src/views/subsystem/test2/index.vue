<template>
  <div class="app-container">
    <div class="header-container">
      <page-header
          :show-import="true"
          :show-export="true"
          :has-selected="tableSelections.length > 0"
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
    </div>
    
    <!-- 栅栏布局容器 -->
    <GridLayout 
      ref="gridLayoutRef"
      v-model:showRightPanel="showDetailPanel"
      :showGridIcon="showGridIcon" 
      :defaultRightPanelWidth="33"
      storageKey="indexRightPanelWidth"
      @panel-toggle="handlePanelToggle"
    >
      <!-- 左侧面板内容 -->
      <template #left-panel>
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
          @row-click="handleRowClick"
          ref="customTableRef"
        />
      </template>
      
      <!-- 右侧面板内容 -->
      <template #right-panel>
        <h3 class="panel-title">{{ currentItem ? '详细信息' : '新增数据' }}</h3>
        <div class="right-content">
          <div v-if="!currentItem && !isAddMode" class="info-placeholder">
            请选择一条记录查看详细信息
          </div>
          <div v-else class="detail-content">
            <div v-if="detailLoading" class="loading-indicator">
              加载中...
            </div>
            <div v-else>
              <!-- 编辑表单 -->
              <el-form :model="detailForm" :rules="formRules" ref="detailFormRef" class="edit-form">
                <div class="detail-section">
                  <div class="section-title">ID：</div>
                  <div class="section-value">
                    <el-form-item prop="id">
                      <div class="input-wrapper">
                        <el-input v-model="detailForm.id" placeholder="自动生成" disabled />
                      </div>
                    </el-form-item>
                  </div>
                </div>
                
                <div class="detail-section">
                  <div class="section-title">名称：</div>
                  <div class="section-value">
                    <el-form-item prop="name">
                      <div class="input-wrapper">
                        <el-input v-model="detailForm.name" placeholder="请输入名称" />
                      </div>
                    </el-form-item>
                  </div>
                </div>
                <div class="detail-section">
                    <div class="section-title">下拉单选：</div>
                    <div class="section-value">
                      <el-form-item prop="tradeType">
                        <div class="input-wrapper">
                          <el-select 
                            v-model="detailForm.tradeType" 
                            placeholder="请选择" 
                            filterable
                          >
                            <el-option 
                              v-for="item in dropDownRadioOptions" 
                              :key="item.dictvalue" 
                              :label="item.dictLabel" 
                              :value="item.dictvalue || ''" 
                            ></el-option>
                          </el-select>
                        </div>
                      </el-form-item>
                    </div>
                  </div>
                <div class="detail-section">
                  <div class="section-title">描述：</div>
                  <div class="section-value">
                    <el-form-item prop="desc">
                      <div class="input-wrapper">
                        <el-input 
                          v-model="detailForm.desc" 
                          type="textarea" 
                          placeholder="请输入描述" 
                          :rows="4"
                        />
                      </div>
                    </el-form-item>
                  </div>
                </div>
                
                <div class="detail-section">
                  <div class="section-title">创建时间：</div>
                  <div class="section-value">
                    <el-form-item prop="createTime">
                      <div class="input-wrapper">
                        <el-input v-model="detailForm.createTime" placeholder="自动生成" disabled />
                      </div>
                    </el-form-item>
                  </div>
                </div>
                
                <div class="detail-actions">
                  <el-button 
                    type="primary" 
                    @click="handleSaveDetail"
                    :loading="saveLoading"
                    class="save-btn"
                  >
                    保存
                  </el-button>
                  <el-button @click="handleCancelEdit">取消</el-button>
                </div>
              </el-form>
            </div>
          </div>
        </div>
      </template>
    </GridLayout>
    
    <!-- 进度条组件 -->
    <progress-bar ref="progressBarRef" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Refresh } from '@element-plus/icons-vue'
import PageHeader from '@/components/PageHeader/index.vue'
import CustomTable from '@/components/CustomTable/index.vue'
import ProgressBar from '@/components/ProgressBar/index.vue'
import GridLayout from '@/components/GridLayout/index.vue'

// 表格高度，动态计算
const tableHeight = computed(() => {
  return window.innerHeight - 200 + 'px'
})

// 是否显示详情面板
const showDetailPanel = ref(true)

// 是否显示栅栏图标
const showGridIcon = ref(true)

// 详情面板加载状态
const detailLoading = ref(false)

// 保存按钮加载状态
const saveLoading = ref(false)

// 当前选中项
const currentItem = ref(null)

// 是否处于新增模式
const isAddMode = ref(false)
const dropDownRadioOptions = ref([])
// 详情表单数据
const detailForm = reactive({
  id: '',
  name: '',
  desc: '',
  createTime: '',
  tradeType: ''
})

// 表单验证规则
const formRules = {
  name: [
    { required: true, message: '请输入名称', trigger: 'blur' },
    { max: 50, message: '长度不能超过50个字符', trigger: 'blur' }
  ],
  tradeType: [
    { required: true, message: '请选择类型', trigger: 'change' }
  ],
  desc: [
    { max: 200, message: '长度不能超过200个字符', trigger: 'blur' }
  ]
}

// 表格列定义
const columns = ref([
  { prop: 'id', label: 'ID', width: 100, align: 'center' },
  { prop: 'name', label: '名称', align: 'left', sortable: true, filterable: true, editable: true },
  { prop: 'desc', label: '描述', align: 'left' },
  { prop: 'createTime', label: '创建时间', width: 180, align: 'center' },
  { 
    type: 'action', 
    label: '操作', 
    width: 200, 
    align: 'center',
    fixed: 'right',
    showView: true,
    showEdit: true
  }
])

// 表格数据
const tableData = ref([
  {
    id: 1,
    name: '示例数据1',
    desc: '这是一条示例数据',
    createTime: '2023-01-01 12:00:00'
  },
  {
    id: 2,
    name: '示例数据2',
    desc: '这是一条示例数据',
    createTime: '2023-01-02 12:00:00'
  },
  {
    id: 3,
    name: '示例数据3',
    desc: '这是一条示例数据',
    createTime: '2023-01-03 12:00:00'
  }
])

// 加载状态
const loading = ref(false)

// 表格选中项
const tableSelections = ref([])

// 表格引用
const customTableRef = ref(null)

// 表单引用
const detailFormRef = ref(null)

// 栅栏布局引用
const gridLayoutRef = ref(null)

// 进度条引用
const progressBarRef = ref(null)

// 当前页码
const currentPage = ref(1)

// 总数据条数（模拟）
const totalItems = ref(20)

// 模拟生成表格数据
const generateMoreData = (count = 5, startIndex = 3) => {
  const result = []
  
  for (let i = 0; i < count; i++) {
    const index = startIndex + i
    result.push({
      id: index + 1,
      name: `示例数据${index + 1}`,
      desc: '这是一条示例数据',
      createTime: `2023-01-${String(index + 1).padStart(2, '0')} 12:00:00`
    })
  }
  
  return result
}

// 处理表格选择变化
const handleSelectionChange = (selection) => {
  tableSelections.value = selection
}

// 处理面板切换事件
const handlePanelToggle = (isOpen) => {
  showDetailPanel.value = isOpen
  
  // 如果关闭右侧面板，重置新增模式
  if (!isOpen) {
    isAddMode.value = false
  }
}

// 处理行点击
const handleRowClick = (row) => {
  // 打开详情面板
  showDetailPanel.value = true
  isAddMode.value = false
  
  // 设置当前选中项
  currentItem.value = row
  
  // 加载详情数据
  loadItemDetail(row)
}

// 加载详情数据
const loadItemDetail = (item) => {
  if (!item) {
    console.error('loadItemDetail: 没有提供数据项')
    return
  }
  
  console.log('加载详情数据:', item)
  detailLoading.value = true
  progressBarRef.value?.start()
  
  // 模拟API请求
  setTimeout(() => {
    // 填充表单数据
    Object.keys(detailForm).forEach(key => {
      detailForm[key] = item[key] || ''
    })
    
    console.log('详情表单数据加载完成:', detailForm)
    detailLoading.value = false
    progressBarRef.value?.complete()
  }, 500)
}

// 处理保存详情
const handleSaveDetail = async () => {
  try {
    // 验证表单
    await detailFormRef.value.validate()
    
    saveLoading.value = true
    progressBarRef.value.start()
    
    // 模拟API请求
    setTimeout(() => {
      // 如果有ID，则是编辑
      if (detailForm.id) {
        // 更新表格数据
        const index = tableData.value.findIndex(item => item.id === detailForm.id)
        if (index !== -1) {
          tableData.value[index] = { ...tableData.value[index], ...detailForm }
        }
        ElMessage.success('修改成功')
      } else {
        // 否则是新增
        const newId = tableData.value.length > 0 ? Math.max(...tableData.value.map(item => item.id)) + 1 : 1
        const newItem = {
          ...detailForm,
          id: newId,
          createTime: new Date().toLocaleString()
        }
        tableData.value.unshift(newItem)
        ElMessage.success('新增成功')
      }
      
      // 重置状态
      saveLoading.value = false
      isAddMode.value = false
      progressBarRef.value.complete()
    }, 800)
  } catch (error) {
    console.error('表单验证失败:', error)
  }
}

// 处理取消编辑
const handleCancelEdit = () => {
  isAddMode.value = false
  currentItem.value = null
  
  // 清空表单
  Object.keys(detailForm).forEach(key => {
    detailForm[key] = ''
  })
}

// 处理查看操作
const handleView = (row) => {
  progressBarRef.value.start()
  ElMessage.success(`查看ID为${row.id}的数据`)
  
  // 打开详情面板
  showDetailPanel.value = true
  isAddMode.value = false
  
  // 设置当前选中项
  currentItem.value = row
  
  // 加载详情数据
  loadItemDetail(row)
  
  setTimeout(() => {
    progressBarRef.value.complete()
  }, 500)
}

// 处理编辑操作
const handleEdit = (row) => {
  progressBarRef.value.start()
  ElMessage.success(`编辑ID为${row.id}的数据`)
  
  // 打开详情面板
  showDetailPanel.value = true
  isAddMode.value = false
  
  // 设置当前选中项
  currentItem.value = row
  
  // 加载详情数据
  loadItemDetail(row)
  
  setTimeout(() => {
    progressBarRef.value.complete()
  }, 1000)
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
  
  // 启动进度条
  progressBarRef.value.start()
  
  // 模拟API请求
  setTimeout(() => {
    const newData = generateMoreData(5, tableData.value.length)
    tableData.value = [...tableData.value, ...newData]
    loading.value = false
    
    // 完成进度条
    progressBarRef.value.complete()
  }, 800)
}

// 处理左侧图标点击
const handleIconClick = (icon) => {
  console.log('点击图标:', icon)
  
  progressBarRef.value.start()
  
  setTimeout(() => {
    switch (icon) {
      case 'add':
        // 打开详情面板，进入新增模式
        showDetailPanel.value = true
        isAddMode.value = true
        currentItem.value = null
        
        // 清空表单
        Object.keys(detailForm).forEach(key => {
          detailForm[key] = ''
        })
        
        ElMessage.info('添加模式')
        break
      case 'delete':
        if (tableSelections.value.length === 0) {
          ElMessage.warning('请至少选择一条记录')
          progressBarRef.value.complete()
          return
        }
        
        ElMessageBox.confirm(
          `是否确认删除选中的 ${tableSelections.value.length} 条数据?`,
          '警告',
          {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          }
        ).then(() => {
          // 模拟删除操作
          const ids = tableSelections.value.map(item => item.id)
          tableData.value = tableData.value.filter(item => !ids.includes(item.id))
          
          // 如果当前详情面板显示的是被删除的项，则关闭详情面板
          if (currentItem.value && ids.includes(currentItem.value.id)) {
            showDetailPanel.value = false
            currentItem.value = null
            isAddMode.value = false
          }
          
          ElMessage.success('删除成功')
          progressBarRef.value.complete()
        }).catch(() => {
          progressBarRef.value.complete()
        })
        break
      case 'file':
        ElMessage.info('文件模式')
        break
      case 'search':
        ElMessage.info('搜索模式')
        break
      default:
        ElMessage.info(`切换到${icon}模式`)
    }
    progressBarRef.value.complete()
  }, 1000)
}

// 处理搜索
const handleSearch = (searchValue) => {
  console.log('搜索内容:', searchValue)
  loading.value = true
  
  // 启动进度条
  progressBarRef.value.start()
  
  // 模拟API请求
  setTimeout(() => {
    // 假设这是过滤后的数据
    if (searchValue) {
      tableData.value = tableData.value.filter(item => 
        item.name.includes(searchValue) || 
        item.desc.includes(searchValue)
      )
    }
    loading.value = false
    
    // 完成进度条
    progressBarRef.value.complete()
  }, 500)
}

// 处理重置
const handleReset = () => {
  console.log('重置搜索')
  
  // 启动进度条
  progressBarRef.value.start()
  
  // 重置数据为初始状态
  setTimeout(() => {
    tableData.value = [
      {
        id: 1,
        name: '示例数据1',
        desc: '这是一条示例数据',
        createTime: '2023-01-01 12:00:00'
      },
      {
        id: 2,
        name: '示例数据2',
        desc: '这是一条示例数据',
        createTime: '2023-01-02 12:00:00'
      },
      {
        id: 3,
        name: '示例数据3',
        desc: '这是一条示例数据',
        createTime: '2023-01-03 12:00:00'
      }
    ]
    
    // 清除选择
    if (customTableRef.value) {
      customTableRef.value.clearSelection()
    }
    
    // 关闭详情面板
    showDetailPanel.value = false
    currentItem.value = null
    isAddMode.value = false
    
    // 完成进度条
    progressBarRef.value.complete()
  }, 500)
}

// 处理刷新
const handleRefresh = () => {
  console.log('刷新数据')
  loading.value = true
  
  // 启动进度条
  progressBarRef.value.start()
  
  // 模拟API请求
  setTimeout(() => {
    handleReset()
    loading.value = false
    ElMessage.success('数据已刷新')
    
    // 完成进度条
    progressBarRef.value.complete()
  }, 500)
}

// 处理操作按钮
const handleAction = (actionInfo) => {
  const { type, searchValue } = actionInfo
  console.log('操作类型:', type, '搜索内容:', searchValue)
  
  // 启动进度条
  progressBarRef.value.start()
  
  setTimeout(() => {
    switch (type) {
      case 'add':
        // 打开详情面板，进入新增模式
        showDetailPanel.value = true
        isAddMode.value = true
        currentItem.value = null
        
        // 清空表单
        Object.keys(detailForm).forEach(key => {
          detailForm[key] = ''
        })
        
        ElMessage.success('点击了新增按钮')
        progressBarRef.value.complete()
        break
      case 'edit':
        if (tableSelections.value.length !== 1) {
          ElMessage.warning('请选择一条记录进行修改')
          progressBarRef.value.complete()
          return
        }
        
        // 打开详情面板
        showDetailPanel.value = true
        isAddMode.value = false
        
        // 设置当前选中项
        currentItem.value = tableSelections.value[0]
        
        // 加载详情数据
        loadItemDetail(tableSelections.value[0])
        
        ElMessage.success(`正在修改ID为${tableSelections.value[0].id}的记录`)
        progressBarRef.value.complete()
        break
      case 'delete':
        if (tableSelections.value.length === 0) {
          ElMessage.warning('请至少选择一条记录')
          progressBarRef.value.complete()
          return
        }
        ElMessageBox.confirm(
          `是否确认删除选中的 ${tableSelections.value.length} 条数据?`,
          '警告',
          {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          }
        ).then(() => {
          // 模拟删除操作
          const ids = tableSelections.value.map(item => item.id)
          tableData.value = tableData.value.filter(item => !ids.includes(item.id))
          
          // 如果当前详情面板显示的是被删除的项，则关闭详情面板
          if (currentItem.value && ids.includes(currentItem.value.id)) {
            showDetailPanel.value = false
            currentItem.value = null
            isAddMode.value = false
          }
          
          ElMessage.success('删除成功')
          progressBarRef.value.complete()
        }).catch(() => {
          progressBarRef.value.complete()
        })
        break
      case 'import':
        ElMessage.success('点击了导入按钮')
        progressBarRef.value.complete()
        break
      case 'export':
        ElMessage.success('点击了导出按钮')
        progressBarRef.value.complete()
        break
      default:
        progressBarRef.value.complete()
        break
    }
  }, 300)
}

// 处理列顺序变化
const handleColumnChange = (newColumns) => {
  columns.value = newColumns
  // 可选：持久化列顺序
  localStorage.setItem('indexTableColumns', JSON.stringify(
    newColumns.map(col => ({ prop: col.prop, label: col.label }))
  ))
}

// 组件挂载时的初始化
onMounted(() => {
  // 初始化时详情面板为显示状态
  showDetailPanel.value = true
  console.log('初始化详情面板状态:', showDetailPanel.value)
  
  // 初始化下拉选项数据
  dropDownRadioOptions.value = [
    { dictvalue: 'option1', dictLabel: '选项1' },
    { dictvalue: 'option2', dictLabel: '选项2' },
    { dictvalue: 'option3', dictLabel: '选项3' },
    { dictvalue: 'option4', dictLabel: '选项4' }
  ]
  
  // 初始化时加载第一条数据作为默认详情数据
  if (tableData.value.length > 0) {
    currentItem.value = tableData.value[0]
    loadItemDetail(tableData.value[0])
  }
})
</script>

<style lang="scss" scoped>
@import '@/styles/panel-form.scss';

.app-container {
  // padding: 10px;
  // background-color: #272F38;
  // min-height: calc(100vh - 84px);
  // display: flex;
  // flex-direction: column;
  // position: relative;
  margin: 0px 10px 10px 10px;
  padding: 10px;
  border-radius: 8px;
  background-color: #272F38;
  position: absolute; 
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

// 页面特定的样式，不被panel-form.scss覆盖的部分
.loading-indicator {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.7);
}
</style>