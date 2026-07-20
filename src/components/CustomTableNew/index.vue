<template>
  <div class="custom-table-container" ref="tableContainer">
    <div class="custom-table" :style="{ height }">
      <!-- 表头部分 -->
      <div class="table-header" ref="tableHeader">
        <div class="table-row header-row">
          <!-- 选择列 -->
          <div v-if="showSelection" class="table-cell header-cell selection-cell" @click="toggleSelectAll">
            <input type="checkbox" :checked="isAllSelected" :indeterminate="isIndeterminate" />
          </div>
          
          <!-- 表头单元格 -->
          <div
            v-for="(column, index) in computedColumns"
            :key="column.prop"
            :class="[
              'table-cell',
              'header-cell',
              {'first-column': index === 0 && !showSelection},
              {'last-column': index === computedColumns.length - 1 && !needFiller},
              {'fixed-right': column.type === 'action'}
            ]"
            :style="getColumnStyle(column, index)"
            :draggable="column.type !== 'action'"
            @dragstart="column.type !== 'action' && handleDragStart($event, index)"
            @dragover="handleDragOver($event, index)"
            @dragleave="handleDragLeave"
            @drop="handleDrop($event, index)"
            @dragend="handleDragEnd"
          >
            <div class="header-cell-content">
              <!-- 排序图标 -->
              <div v-if="column.sortable" class="sort-icon" @click.stop="handleSort(column.prop)">
                <div class="sort-arrows">
                  <i class="arrow up" :class="{ active: sortField === column.prop && sortOrder === 'asc' }"></i>
                  <i class="arrow down" :class="{ active: sortField === column.prop && sortOrder === 'desc' }"></i>
                </div>
              </div>
              
              <!-- 如果没有排序图标，添加一个占位符，保持两侧对称 -->
              <div v-else class="icon-placeholder"></div>
              
              <span class="column-label">{{ column.label }}</span>
              
              <!-- 检索图标 -->
              <div v-if="column.filterable" class="filter-icon" @click.stop="toggleFilter(column.prop)">
                <i class="icon-filter"></i>
              </div>
              
              <!-- 如果没有检索图标，添加一个占位符，保持两侧对称 -->
              <div v-else class="icon-placeholder"></div>
              
              <!-- 检索框 -->
              <div v-if="column.filterable && showFilterInput === column.prop" class="filter-dropdown">
                <input 
                  type="text" 
                  v-model="filterValues[column.prop]" 
                  @input="handleFilter(column.prop)" 
                  @click.stop 
                  placeholder="输入关键词检索"
                  :ref="el => { if (showFilterInput === column.prop) activeFilterInput = el }"
                />
              </div>
            </div>
            <div v-if="index < computedColumns.length - 1" class="header-cell-divider"></div>
            <!-- 列宽调整手柄 -->
            <div 
              v-if="column.resizable !== false && column.type !== 'action'"
              class="column-resize-handle" 
              @mousedown.stop="handleResizeStart($event, index)"
            ></div>
          </div>
          
          <!-- 填充空白区域 -->
          <!-- <div v-if="needFiller" class="table-cell header-cell filler-cell last-column"></div> -->
        </div>
      </div>
      
      <!-- 表格主体 -->
      <div class="table-body" ref="tableBody" @scroll="handleScroll">
        <!-- 无数据提示 -->
        <div v-if="data.length === 0 && !loading" class="no-data">
          <span>暂无数据</span>
        </div>
        
        <div class="table-rows-container">
          <!-- 数据行 -->
          <template v-for="(row, rowIndex) in processedTableData" :key="getRowKey(row)">
            <div
              :class="[
                'table-row',
                {'row-selected': isRowSelected(row)},
                {'row-stripe': rowIndex % 2 === 0},
                {'current-row': currentRow === row},
                {'nested-row': row.level > 0}
              ]"
              :style="getRowStyle(row)"
              @click="handleRowClick(row, rowIndex)"
              @contextmenu.prevent="handleRowContextMenu(row, rowIndex, $event)"
            >
              <!-- 树形展开图标 -->
              <div v-if="isTreeTable" class="table-cell tree-expand-cell" @click.stop="toggleRowExpansion(row)">
                <div 
                  v-if="hasChildren(row)" 
                  class="tree-expand-icon" 
                  :class="{ 'expanded': isRowExpanded(row) }"
                >
                  <i class="expand-icon"></i>
                </div>
                <div v-else class="tree-expand-placeholder"></div>
              </div>

              <!-- 选择列 -->
              <div v-if="showSelection" class="table-cell selection-cell">
                <input 
                  type="checkbox" 
                  :checked="isRowSelected(row)" 
                  @click.stop="toggleRowSelection(row)"
                />
              </div>
              
              <!-- 数据单元格 -->
              <div
                v-for="(column, cellIndex) in computedColumns"
                :key="column.prop"
                :class="[
                  'table-cell', 
                  getAlignClass(column.align),
                  {'fixed-right': column.type === 'action'},
                  {'editable-cell': isCellEditable(column)},
                  {'editing': isEditing(row, column)},
                  getContentModeClass(column)
                ]"
                :style="getColumnStyle(column, cellIndex)"
                @click="handleCellClick(row, column, $event)"
              >
                <!-- 操作列 -->
                <template v-if="column.type === 'action'">
                  <!-- 如果定义了插槽，则使用插槽 -->
                  <slot v-if="column.slot" :name="column.slot" :row="row"></slot>
                  <!-- 否则使用默认的操作按钮 -->
                  <div v-else class="action-buttons">
                    <button
                      v-if="column.showView"
                      class="action-button view-button"
                      @click.stop="handleView(row)"
                    >查看</button>
                    <button
                      v-if="column.showEdit"
                      class="action-button edit-button"
                      @click.stop="handleEdit(row)"
                    >更新</button>
                  </div>
                </template>
                
                <!-- 自定义插槽 -->
                <template v-else-if="column.slot">
                  <slot :name="column.slot" :row="row"></slot>
                </template>
                
                <!-- 可编辑单元格 -->
                <template v-else-if="isCellEditable(column) && isEditing(row, column)">
                  <div class="edit-container">
                    <input
                      type="text"
                      class="cell-edit-input"
                      v-model="editingValue"
                      @keyup.enter="handleEditComplete(row, column)"
                      @keyup.esc="cancelEdit"
                      :ref="el => { if (el) registerEditInput(el, row, column) }"
                      @click.stop
                    />
                    <!-- 添加下拉历史图标 -->
                    <div 
                      v-if="enableDropdownHistory" 
                      class="history-dropdown-icon"
                      @click.stop="showHistoryDropdown(column)"
                    >
                      <i class="dropdown-icon"></i>
                    </div>
                  </div>
                </template>
                
                <!-- 普通数据 -->
                <template v-else>
                  <span
                      :class="{'editable-text': isCellEditable(column)}"
                      :title="getContentMode(column) === 'ellipsis' && isTextOverflowing(row, column) ? formatCellValue(row[column.prop], column, row) : ''"
                      v-html="getContentMode(column) === 'wrap'
                      ? formatLineBreaks(formatCellValue(row[column.prop], column, row), column)
                      : formatCellValue(row[column.prop], column, row)"
                  ></span>
                </template>
              </div>
              
              <!-- 填充空白区域 -->
              <!-- <div v-if="needFiller" class="table-cell filler-cell"></div> -->
            </div>
          </template>
        </div>
      </div>
      
      <!-- 加载状态 -->
      <div v-if="loading" class="loading-overlay">
        <div class="loading-spinner"></div>
        <span v-if="showLoadingMore" class="loading-text">加载更多数据...</span>
      </div>
      
      <!-- 总条数显示 -->
      <div v-if="showTotalCount" class="total-count-container">
        <div class="total-count">
          N: {{ filteredAndSortedData.length }} 
        </div>
      </div>
      
      <!-- 右键菜单 -->
      <div 
        v-show="showContextMenu" 
        class="context-menu" 
        :style="{ top: contextMenuPosition.y + 'px', left: contextMenuPosition.x + 'px' }"
      >
        <div class="context-menu-item" @click="handleInsertRow(contextMenuRow, 'above')">
          在上方插入行
        </div>
        <div class="context-menu-item" @click="handleInsertRow(contextMenuRow, 'below')">
          在下方插入行
        </div>
      </div>
      
      <!-- 添加下拉历史菜单 -->
      <div 
        v-if="showDropdownHistory && currentHistoryColumn" 
        class="history-dropdown"
      >
        <div class="history-dropdown-header">
          <input
            type="text"
            class="history-search-input"
            v-model="historySearchValue"
            @input.stop.prevent="handleHistorySearchInput"
            placeholder="搜索历史记录"
            @click.stop.prevent
            @mousedown.stop.prevent
            @keydown.stop
            @focus.stop
            @blur="handleHistorySearchBlur"
            ref="historySearchInputRef"
          />
        </div>
        <div class="history-dropdown-body">
          <div v-if="historyList.length === 0" class="history-empty">
            暂无历史记录
          </div>
          <div 
            v-for="(item, index) in historyList" 
            :key="index" 
            class="history-item"
          >
            <div 
              class="history-item-content" 
              @click.stop="selectHistoryItem(item)"
            >
              {{ item }}
            </div>
            <div 
              class="history-item-delete" 
              @click.stop="removeHistoryItem(currentHistoryColumn, item)"
            >
              <i class="delete-icon"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick, watch, onUnmounted } from 'vue'

const props = defineProps({
  // 表格数据
  data: {
    type: Array,
    required: true
  },
  // 列配置
  columns: {
    type: Array,
    required: true
  },
  // 加载状态
  loading: {
    type: Boolean,
    default: false
  },
  // 表格高度
  height: {
    type: [String, Number],
    default: '100%'
  },
  // 表格最大高度
  maxHeight: {
    type: [String, Number],
    default: undefined
  },
  // 是否显示选择列
  showSelection: {
    type: Boolean,
    default: false
  },
  // 是否高亮当前行
  highlightCurrentRow: {
    type: Boolean,
    default: true
  },
  // 是否显示加载更多提示
  showLoadingMore: {
    type: Boolean,
    default: true
  },
  // 表格布局方式
  tableLayout: {
    type: String,
    default: 'fixed'
  },
  // 默认排序
  defaultSort: {
    type: Object,
    default: () => ({})
  },
  // 是否开启单元格编辑 (全局开关)
  cellEditable: {
    type: Boolean,
    default: true
  },
  // 默认单元格内容显示模式
  defaultContentMode: {
    type: String,
    default: 'ellipsis', // 可选值: 'wrap', 'ellipsis', 'shrink'
    validator: (value) => ['wrap', 'ellipsis', 'shrink'].includes(value)
  },
  // 行唯一标识字段（用于树形表格）
  rowKey: {
    type: String,
    default: 'id'
  },
  // 树形表格配置
  treeProps: {
    type: Object,
    default: () => ({
      children: 'children',
      hasChildren: 'hasChildren'
    })
  },
  // 是否默认展开所有节点
  defaultExpandAll: {
    type: Boolean,
    default: false
  },
  // 是否显示总条数
  showTotalCount: {
    type: Boolean,
    default: false
  },
  // 是否启用下拉历史功能
  enableDropdownHistory: {
    type: Boolean,
    default: false
  },
  // 历史数据本地存储前缀键
  historyStoragePrefix: {
    type: String,
    default: 'table_history_'
  }
})

const emits = defineEmits([
  'selection-change',
  'current-change',
  'view',
  'edit',
  'load-more',
  'column-change',
  'sort-change',
  'filter-change',
  'column-resize',
  'cell-update',
  'row-click',
  'expand-change',
  // 新增行插入相关事件
  'row-insert-above',
  'row-insert-below'
])

const tableContainer = ref(null)
const tableHeader = ref(null)
const tableBody = ref(null)
const isLoading = ref(false)
const selectedRows = ref([])
const currentRow = ref(null)
const draggingColumnIndex = ref(null)
const dropTargetIndex = ref(null)
const totalWidthUsed = ref(0)
const availableWidth = ref(0)

// 新增：标记是否正在调整列宽，用于阻止列拖拽
const isColumnResizing = ref(false);

// 新增：右键菜单状态
const showContextMenu = ref(false)
const contextMenuPosition = ref({ x: 0, y: 0 })
const contextMenuRow = ref(null)
const contextMenuRowIndex = ref(null)

// 新增：行间插入相关状态
const hoveringInsertRowIndex = ref(null)
const showInsertDropdown = ref(false)
const insertDropdownPosition = ref({ x: 0, y: 0 })
const insertRowIndex = ref(null)

// 新增：排序状态
const sortField = ref(props.defaultSort.prop || null)
const sortOrder = ref(props.defaultSort.order || null)

// 新增：过滤状态
const filterValues = ref({})
const showFilterInput = ref(null)
const activeFilterInput = ref(null)

// 新增：列宽调整状态
const resizing = ref(false)
const resizingColumn = ref(null)
const resizeStartX = ref(0)
const columnWidths = ref({})
const initialWidth = ref(0)

// 新增：单元格编辑状态
const editingCell = ref(null)
const editingValue = ref('')
const editInputs = ref({}) // 存储所有编辑输入框引用

// 新增：树形表格状态
const expandedRows = ref(new Set())
const rowsMap = ref(new Map())

// 添加下拉历史相关状态
const showDropdownHistory = ref(false)
const currentHistoryColumn = ref(null)
const historySearchValue = ref('')
const historyList = ref([])

// 历史搜索输入框引用
const historySearchInputRef = ref(null)

// 是否为树形表格
const isTreeTable = computed(() => {
  return Array.isArray(props.data) && props.data.some(item => {
    const children = item[props.treeProps.children];
    return Array.isArray(children) && children.length > 0;
  });
});

// 检查是否需要填充元素
const needFiller = computed(() => {
  // 只要有非固定宽度的列，就需要填充元素确保布局铺满
  return true
})

// 计算处理后的列配置
const computedColumns = computed(() => {
  // 处理列配置，确保操作列固定在最右侧
  console.log('列配置:', props.columns)
  return props.columns.map(column => ({
    ...column,
    // 如果是操作列，自动设置为固定右侧
    fixed: column.type === 'action' ? 'right' : column.fixed
  }))
})

// 新增：过滤和排序后的数据
const filteredAndSortedData = computed(() => {
  // 首先过滤数据
  let result = [...props.data]
  
  // 应用过滤条件
  Object.keys(filterValues.value).forEach(key => {
    const filterValue = filterValues.value[key]
    if (filterValue && filterValue.trim() !== '') {
      result = result.filter(item => {
        const cellValue = item[key]
        if (cellValue === undefined || cellValue === null) return false
        return String(cellValue).toLowerCase().includes(filterValue.toLowerCase())
      })
    }
  })
  
  // 应用排序
  if (sortField.value && sortOrder.value) {
    result.sort((a, b) => {
      const valueA = a[sortField.value]
      const valueB = b[sortField.value]
      
      // 处理空值
      if (valueA === undefined || valueA === null) return sortOrder.value === 'asc' ? -1 : 1
      if (valueB === undefined || valueB === null) return sortOrder.value === 'asc' ? 1 : -1
      
      // 数字排序
      if (typeof valueA === 'number' && typeof valueB === 'number') {
        return sortOrder.value === 'asc' ? valueA - valueB : valueB - valueA
      }
      
      // 字符串排序
      const stringA = String(valueA).toLowerCase()
      const stringB = String(valueB).toLowerCase()
      
      if (sortOrder.value === 'asc') {
        return stringA.localeCompare(stringB)
      } else {
        return stringB.localeCompare(stringA)
      }
    })
  }
  
  return result
})

// 处理行右键菜单
const handleRowContextMenu = (row, rowIndex, event) => {
  // 设置右键菜单位置
  contextMenuPosition.value = {
    x: event.clientX,
    y: event.clientY
  }
  
  // 记录当前右键点击的行
  contextMenuRow.value = row
  contextMenuRowIndex.value = rowIndex
  
  // 显示右键菜单
  showContextMenu.value = true
  
  // 添加全局点击监听，用于关闭右键菜单
  setTimeout(() => {
    document.addEventListener('click', handleClickOutsideContextMenu)
  }, 0)
}

// 点击外部区域关闭右键菜单
const handleClickOutsideContextMenu = () => {
  showContextMenu.value = false
  document.removeEventListener('click', handleClickOutsideContextMenu)
}

// 显示行间插入下拉菜单
const showInsertRowDropdown = (rowIndex, event) => {
  // 计算下拉菜单位置
  const rect = event.target.getBoundingClientRect()
  insertDropdownPosition.value = {
    x: rect.left,
    y: rect.bottom + 5
  }
  
  // 记录当前插入行索引
  insertRowIndex.value = rowIndex
  
  // 显示下拉菜单
  showInsertDropdown.value = true
  
  // 添加全局点击监听，用于关闭下拉菜单
  setTimeout(() => {
    document.addEventListener('click', handleClickOutsideInsertDropdown)
  }, 0)
}

// 点击外部区域关闭行间插入下拉菜单
const handleClickOutsideInsertDropdown = () => {
  showInsertDropdown.value = false
  document.removeEventListener('click', handleClickOutsideInsertDropdown)
}

// 处理插入行
const handleInsertRow = (row, position) => {
  // 关闭右键菜单和下拉菜单
  showContextMenu.value = false
  showInsertDropdown.value = false
  
  // 根据插入位置发送对应事件
  if (position === 'above') {
    emits('row-insert-above', row)
  } else if (position === 'below') {
    emits('row-insert-below', row)
  }
}

// 新增：处理树形表格数据
const processedTableData = computed(() => {
  if (!isTreeTable.value) {
    return filteredAndSortedData.value;
  }
  
  // 处理树形结构数据，将其扁平化但保留层级信息
  const result = [];
  const flattenTree = (items, level = 0, parent = null) => {
    if (!Array.isArray(items)) return;
    
    items.forEach(item => {
      // 为每行添加level属性表示层级，parent属性引用父节点
      const row = { ...item, level, parent };
      const rowId = getRowKey(row);
      
      // 存储行ID到行数据的映射，方便根据ID查找行
      rowsMap.value.set(rowId, row);
      
      // 只有当行处于展开状态或是顶级行时才添加到结果中
      if (level === 0 || (parent && isRowExpanded(parent))) {
        result.push(row);
      }
      
      // 如果有子项且当前行展开，则递归处理子项
      const children = item[props.treeProps.children];
      if (Array.isArray(children) && children.length > 0) {
        flattenTree(children, level + 1, row);
      }
    });
  };
  
  flattenTree(filteredAndSortedData.value);
  return result;
});

// 获取行的唯一键
const getRowKey = (row) => {
  return row[props.rowKey];
};

// 检查行是否有子项
const hasChildren = (row) => {
  if (!row) return false;
  const children = row[props.treeProps.children];
  return Array.isArray(children) && children.length > 0;
};

// 检查行是否已展开
const isRowExpanded = (row) => {
  if (!row) return false;
  return expandedRows.value.has(getRowKey(row));
};

// 切换行的展开/折叠状态
const toggleRowExpansion = (row) => {
  if (!row || !hasChildren(row)) return;
  
  const rowKey = getRowKey(row);
  if (expandedRows.value.has(rowKey)) {
    expandedRows.value.delete(rowKey);
  } else {
    expandedRows.value.add(rowKey);
  }
  
  // 触发展开状态变更事件
  emits('expand-change', row, expandedRows.value.has(rowKey));
};

// 展开指定行
const expandRow = (row) => {
  if (!row || !hasChildren(row)) return;
  expandedRows.value.add(getRowKey(row));
};

// 折叠指定行
const collapseRow = (row) => {
  if (!row) return;
  expandedRows.value.delete(getRowKey(row));
};

// 展开所有行
const expandAll = () => {
  const expandAllRows = (items) => {
    if (!Array.isArray(items)) return;
    
    items.forEach(item => {
      if (hasChildren(item)) {
        expandedRows.value.add(getRowKey(item));
        expandAllRows(item[props.treeProps.children]);
      }
    });
  };
  
  expandAllRows(props.data);
};

// 折叠所有行
const collapseAll = () => {
  expandedRows.value.clear();
};

// 获取行样式，根据层级添加缩进
const getRowStyle = (row) => {
  if (!isTreeTable.value || !row || row.level === 0) return {};
  
  // 根据层级添加左侧padding，实现缩进效果
  return {
    paddingLeft: `${row.level * 20}px`
  };
};

// 计算是否全选
const isAllSelected = computed(() => {
  return filteredAndSortedData.value.length > 0 && selectedRows.value.length === filteredAndSortedData.value.length
})

// 计算是否部分选中
const isIndeterminate = computed(() => {
  return selectedRows.value.length > 0 && selectedRows.value.length < props.data.length
})

// 获取列样式
const getColumnStyle = (column, index) => {
  const style = {};
  
  // 自定义列宽（优先使用动态列宽）
  if (columnWidths.value[column.prop]) {
    const width = columnWidths.value[column.prop];
    style.width = `${width}px`;
    style.minWidth = `${width}px`;
    style.maxWidth = `${width}px`;
    style.flex = 'none';
  } 
  // 原始宽度设置
  else if (column.width) {
    // 确保宽度格式正确
    if (typeof column.width === 'number') {
      style.width = `${column.width}px`;
    } else if (typeof column.width === 'string' && !column.width.includes('px')) {
      // 如果是字符串但不包含px单位，添加px单位
      style.width = `${column.width}px`;
    } else {
      style.width = column.width;
    }
    
    style.minWidth = column.minWidth || style.width;
    style.maxWidth = style.width; // 添加maxWidth确保不会被拉伸
    style.flex = 'none';
  } else {
    style.flex = '1 1 0';
    style.minWidth = column.minWidth || '100px';
  }
  
  // 固定列设置
  if (column.fixed) {
    style.position = 'sticky';
    style.zIndex = 2;
    
    if (column.fixed === 'right') {
      style.right = 0;
    } else if (column.fixed === 'left') {
      style.left = 0;
    }
  }
  
  return style;
}

// 获取对齐样式类
const getAlignClass = (align) => {
  switch (align) {
    case 'center': return 'align-center'
    case 'right': return 'align-right'
    default: return 'align-left'
  }
}

// 判断行是否被选中
const isRowSelected = (row) => {
  // 确保比较的id是有效的，如果id不存在则使用整个对象比较
  if (row.userId !== undefined) {
    return selectedRows.value.some(selectedRow => selectedRow.userId === row.userId)
  } else if (row.id !== undefined) {
    return selectedRows.value.some(selectedRow => selectedRow.id === row.id)
  } else {
    // 在没有id字段时，使用对象引用比较（不太理想但可作为后备）
    return selectedRows.value.includes(row)
  }
}

// 处理行点击
const handleRowClick = (row, rowIndex) => {
  // 设置当前选中行
  currentRow.value = row;
  
  // 触发row-click事件，将行数据和索引传递给父组件
  emits('row-click', row, rowIndex)
}

// 切换行选择状态
const toggleRowSelection = (row) => {
  // 首先检查是否有userId字段（用于用户管理页面）
  if (row.userId !== undefined) {
    const index = selectedRows.value.findIndex(selectedRow => selectedRow.userId === row.userId)
    
    if (index > -1) {
      selectedRows.value.splice(index, 1)
    } else {
      selectedRows.value.push(row)
    }
  }
  // 其次检查是否有id字段
  else if (row.id !== undefined) {
    const index = selectedRows.value.findIndex(selectedRow => selectedRow.id === row.id)
    
    if (index > -1) {
      selectedRows.value.splice(index, 1)
    } else {
      selectedRows.value.push(row)
    }
  } else {
    // 没有id字段时使用整个对象比较
    const index = selectedRows.value.indexOf(row)
    
    if (index > -1) {
      selectedRows.value.splice(index, 1)
    } else {
      selectedRows.value.push(row)
    }
  }
  
  emits('selection-change', selectedRows.value)
}

// 切换全选状态
const toggleSelectAll = () => {
  if (isAllSelected.value) {
    selectedRows.value = []
  } else {
    selectedRows.value = [...filteredAndSortedData.value]
  }
  
  emits('selection-change', selectedRows.value)
}

// 处理查看操作
const handleView = (row) => {
  emits('view', row)
}

// 处理编辑操作
const handleEdit = (row) => {
  emits('edit', row)
}

// 防抖函数
const debounce = (fn, delay) => {
  let timer = null
  return function() {
    if (timer) {
      clearTimeout(timer)
    }
    timer = setTimeout(() => {
      fn.apply(this, arguments)
    }, delay)
  }
}

// 处理滚动事件
const handleScroll = debounce((e) => {
  if (isLoading.value || !props.data.length) return
  
  const { scrollTop, scrollHeight, clientHeight } = e.target
  
  // 滚动到底部时触发加载更多
  if (scrollTop + clientHeight >= scrollHeight - 50) {
    isLoading.value = true
    emits('load-more')
    
    // 假设加载完成后重置状态
    setTimeout(() => {
      isLoading.value = false
    }, 1000)
  }
  
  // 更新总条数位置
  updateTotalCountPosition();
}, 200)

// 拖拽相关处理函数
const handleDragStart = (e, index) => {
  // 如果当前正在调整列宽，则阻止列的拖拽排序行为
  if (isColumnResizing.value) {
    e.preventDefault();
    console.log('Column resize in progress, dragstart for column reorder prevented.'); // DEBUG
    return;
  }
  console.log('Normal column reorder dragstart for index:', index); // DEBUG
  draggingColumnIndex.value = index
  e.target.classList.add('dragging')
  
  // 创建自定义拖拽图像
  const dragImage = document.createElement('div')
  dragImage.textContent = props.columns[index].label
  dragImage.style.padding = '10px'
  dragImage.style.background = '#3F444D'
  dragImage.style.color = 'white'
  dragImage.style.borderRadius = '4px'
  dragImage.style.position = 'absolute'
  dragImage.style.top = '-1000px'
  document.body.appendChild(dragImage)
  
  e.dataTransfer.setDragImage(dragImage, 0, 0)
  
  // 清理临时元素
  setTimeout(() => document.body.removeChild(dragImage), 0)
}

const handleDragOver = (e, index) => {
  e.preventDefault()
  
  // 排除拖放到自己的情况
  if (index === draggingColumnIndex.value) return
  
  e.currentTarget.classList.add('drag-over')
  dropTargetIndex.value = index
}

const handleDragLeave = (e) => {
  e.currentTarget.classList.remove('drag-over')
}

const handleDrop = (e, index) => {
  e.preventDefault()
  e.currentTarget.classList.remove('drag-over')
  
  // 确保拖拽和放置的索引有效
  if (draggingColumnIndex.value === null || draggingColumnIndex.value === index) return
  
  // 检查是否涉及操作列
  const draggedColumn = props.columns[draggingColumnIndex.value]
  const targetColumn = props.columns[index]
  
  // 如果拖拽的是操作列，或目标是操作列，则不执行操作
  if (draggedColumn.type === 'action' || targetColumn.type === 'action') return
  
  // 创建新的列顺序
  const newColumns = [...props.columns]
  const movedColumn = newColumns.splice(draggingColumnIndex.value, 1)[0]
  newColumns.splice(index, 0, movedColumn)
  
  // 发出列变更事件
  emits('column-change', newColumns)
  
  // 强制重新计算布局
  nextTick(() => {
    updateTableLayout()
  })
}

const handleDragEnd = () => {
  // 清理拖拽状态
  const headers = tableHeader.value.querySelectorAll('.table-cell')
  headers.forEach(header => {
    header.classList.remove('dragging')
    header.classList.remove('drag-over')
  })
  
  draggingColumnIndex.value = null
  dropTargetIndex.value = null
}

// 更新表格布局
const updateTableLayout = () => {
  if (tableBody.value && tableHeader.value) {
    // 设置表体高度
    tableBody.value.style.height = `calc(100% - ${tableHeader.value.offsetHeight}px)`
    
    // 获取表格宽度
    const tableWidth = tableContainer.value.offsetWidth
    availableWidth.value = tableWidth
    
    // 同步表头和表体的水平滚动
    tableBody.value.addEventListener('scroll', () => {
      tableHeader.value.scrollLeft = tableBody.value.scrollLeft
    })
    
    // 同步表头和表体的列宽
    const headerCells = tableHeader.value.querySelectorAll('.table-cell:not(.selection-cell)')
    const bodyCells = tableBody.value.querySelectorAll('.table-row:first-child .table-cell:not(.selection-cell)')
    
    // 确保有cells可以同步
    if (headerCells.length > 0 && bodyCells.length > 0) {
      // 确保每一列的宽度一致
      for (let i = 0; i < headerCells.length && i < bodyCells.length; i++) {
        const width = Math.max(headerCells[i].offsetWidth, bodyCells[i].offsetWidth)
        headerCells[i].style.width = `${width}px`
        bodyCells[i].style.width = `${width}px`
      }
    }
  }
}

// 清除所有选择
const clearSelection = () => {
  selectedRows.value = []
  currentRow.value = null
}

// 设置当前行
const setCurrentRow = (row) => {
  currentRow.value = row
  emits('current-change', row)
}

// 暴露给父组件的方法
defineExpose({
  clearSelection,
  setCurrentRow
})

// 处理排序
const handleSort = (prop) => {
  if (sortField.value === prop) {
    // 当前字段已经在排序，切换排序顺序
    if (sortOrder.value === 'asc') {
      sortOrder.value = 'desc'
    } else if (sortOrder.value === 'desc') {
      // 取消排序
      sortField.value = null
      sortOrder.value = null
    } else {
      sortOrder.value = 'asc'
    }
  } else {
    // 新的排序字段
    sortField.value = prop
    sortOrder.value = 'asc'
  }
  
  // 发出排序变化事件
  emits('sort-change', {
    prop: sortField.value,
    order: sortOrder.value
  })
}

// 切换过滤输入框
const toggleFilter = (prop) => {
  // 如果已经显示当前列的过滤框，则关闭
  if (showFilterInput.value === prop) {
    showFilterInput.value = null
  } else {
    // 否则显示当前列的过滤框
    showFilterInput.value = prop
    
    // 确保过滤值存在
    if (!filterValues.value[prop]) {
      filterValues.value[prop] = ''
    }
    
    // 等待DOM更新后聚焦输入框
    nextTick(() => {
      if (activeFilterInput.value) {
        activeFilterInput.value.focus()
      }
    })
  }
}

// 处理过滤
const handleFilter = (prop) => {
  // 发出过滤变化事件
  emits('filter-change', {
    prop,
    value: filterValues.value[prop]
  })
}

// 点击外部关闭过滤框
const closeFilterDropdown = (e) => {
  // 添加防御性检查确保事件对象和target存在
  if (!e || !e.target) return;
  
  if (showFilterInput.value) {
    // 添加防御性检查确保e.target.closest方法存在
    const inFilterDropdown = e.target.closest ? e.target.closest('.filter-dropdown') : null;
    const inFilterIcon = e.target.closest ? e.target.closest('.filter-icon') : null;
    
    if (!inFilterDropdown && !inFilterIcon) {
      showFilterInput.value = null;
    }
  }
}

// 点击外部关闭编辑状态
const handleClickOutside = (e) => {
  if (editingCell.value) {
    // 添加检查，确保e.target存在
    if (!e || !e.target) return;
    
    // 检查是否点击的是编辑输入框或其内部元素
    // 添加防御性检查，确保e.target.closest方法存在
    const isEditInput = e.target.classList.contains('cell-edit-input');
    const isEditContainer = e.target.closest ? e.target.closest('.cell-edit-input') : null;
    
    // 检查是否点击的是下拉历史图标或其内部元素
    const isHistoryIcon = e.target.closest ? e.target.closest('.history-dropdown-icon') : null;
    const isHistoryDropdown = e.target.closest ? e.target.closest('.history-dropdown') : null;
    
    // 如果点击的是编辑框、下拉图标或下拉菜单，则不关闭编辑状态
    if (isEditInput || isEditContainer || isHistoryIcon || isHistoryDropdown) {
      return;
    }
    
    // 找到正在编辑的行和列
    const column = props.columns.find(col => col.prop === editingCell.value.prop)
    if (!column) {
      cancelEdit()
      return
    }
    
    // 找到对应的行数据
    const row = props.data.find(item => (item.id || item) === editingCell.value.rowId)
    if (row) {
      handleEditComplete(row, column)
    } else {
      cancelEdit()
    }
  }
}

// 格式化单元格值显示
const formatCellValue = (value, column) => {
  if (value === undefined || value === null) return ''

  // 添加对 column 的防御性判断
  if (column && column.formatter && typeof column.formatter === 'function') {
    return column.formatter(value)
  }

  return value
}

// 格式化换行文本
const formatLineBreaks = (value, column) => {
  if (getContentMode(column) === 'wrap' && typeof value === 'string') {
    return value.replace(/\n/g, '<br />');
  }
  return value;
}

// 判断单元格是否可编辑
const isCellEditable = (column) => {
  const result = props.cellEditable && column.editable && column.type !== 'action'
  // console.log('检查单元格可编辑:', column.prop, result)
  return result
}

// 注册编辑输入框引用
const registerEditInput = (el, row, column) => {
  const key = `${row.id || row}-${column.prop}`
  editInputs.value[key] = el
  
  // 聚焦当前编辑的输入框但不全选
  if (isEditing(row, column)) {
    nextTick(() => {
      el.focus()
      // 将光标移动到文本末尾而不是全选
      const length = el.value.length;
      el.setSelectionRange(length, length);
    })
  }
}

// 获取当前编辑输入框
const getCurrentEditInput = (row, column) => {
  const key = `${row.id || row}-${column.prop}`
  return editInputs.value[key]
}

// 处理单元格点击
const handleCellClick = (row, column, event) => {
  // 阻止事件冒泡，添加防御性检查
  // if (event && typeof event.stopPropagation === 'function') {
  //   event.stopPropagation()
  // }
  
  // console.log('单击单元格:', column.prop, '可编辑:', isCellEditable(column))
  
  // if (isCellEditable(column)) {
  //   // 如果已经在编辑其他单元格，先完成之前的编辑
  //   if (editingCell.value) {
  //     const prevColumn = props.columns.find(col => col.prop === editingCell.value.prop)
  //     const prevRow = props.data.find(item => (item.id || item) === editingCell.value.rowId)
      
  //     if (prevRow && prevColumn) {
  //       handleEditComplete(prevRow, prevColumn)
  //     } else {
  //       cancelEdit()
  //     }
  //   }
    
  //   // 开始编辑当前单元格
  //   editingCell.value = { rowId: row.id || row, prop: column.prop }
  //   editingValue.value = row[column.prop] !== undefined ? String(row[column.prop]) : ''
  //   console.log('开始编辑:', editingCell.value)
  // }
}

// 检查是否正在编辑指定单元格
const isEditing = (row, column) => {
  return editingCell.value && 
         editingCell.value.rowId === (row.id || row) && 
         editingCell.value.prop === column.prop
}

// 处理编辑完成
const handleEditComplete = (row, column) => {
  if (!editingCell.value) return
  
  // 获取原始值
  const originalValue = row[column.prop]
  const newValue = editingValue.value
  
  // 如果值发生变化，更新数据并发出事件
  if (String(originalValue) !== newValue) {
    // 处理数值类型
    let processedValue = newValue
    if (typeof originalValue === 'number' && !isNaN(Number(newValue))) {
      processedValue = Number(newValue)
    }
    
    // 创建更新对象
    const updatedData = {
      row,
      prop: column.prop,
      oldValue: originalValue,
      newValue: processedValue
    }
    
    // 如果启用了历史功能，保存该值到历史记录
    if (props.enableDropdownHistory) {
      saveToHistory(column.prop, newValue)
    }
    
    // 发出单元格更新事件
    emits('cell-update', updatedData)
    
    console.log('单元格数据已更新:', column.prop, originalValue, '=>', processedValue)
  } else {
    console.log('单元格数据未变化，不更新')
  }
  
  // 退出编辑模式
  editingCell.value = null
  // 隐藏下拉历史
  showDropdownHistory.value = false
}

// 取消编辑
const cancelEdit = () => {
  editingCell.value = null
}

// 组件销毁时移除事件监听
onUnmounted(() => {
  // 移除窗口大小变化监听
  window.removeEventListener('resize', debounce(() => {
    updateTableLayout()
  }, 200))
  
  // 移除文档点击事件监听
  if (document) {
    document.removeEventListener('click', closeFilterDropdown)
    
    // 移除列宽调整相关的事件监听器
    document.removeEventListener('mousemove', handleResizeMove)
    document.removeEventListener('mouseup', handleResizeEnd)
    
    // 移除点击外部关闭编辑状态的事件监听
    document.removeEventListener('mousedown', handleClickOutside)
  }
  
  // 移除表格体滚动事件监听
  if (tableBody.value) {
    tableBody.value.removeEventListener('scroll', () => {
      if (tableHeader.value) {
        tableHeader.value.scrollLeft = tableBody.value.scrollLeft
      }
    })
  }
  
  window.removeEventListener('resize', updateTotalCountPosition);
})

// 初始化
onMounted(() => {
  nextTick(() => {
    updateTableLayout()
    
    // 初始化列宽
    props.columns.forEach(column => {
      if (column.width) {
        const width = typeof column.width === 'number' ? column.width : parseInt(column.width, 10)
        if (!isNaN(width)) {
          columnWidths.value[column.prop] = width
        }
      }
    })
    
    // 监听窗口大小变化，更新表格布局
    window.addEventListener('resize', debounce(() => {
      updateTableLayout()
    }, 200))
    
    // 监听点击事件，关闭过滤框
    document.addEventListener('click', closeFilterDropdown)
    
    // 添加点击外部关闭编辑状态的事件监听
    document.addEventListener('mousedown', handleClickOutside)

    // 设置总条数显示的位置
    updateTotalCountPosition();
    window.addEventListener('resize', updateTotalCountPosition);
  })
})

// 当列配置变化时，更新布局
watch(() => props.columns, () => {
  nextTick(() => {
    updateTableLayout()
  })
}, { deep: true })

// 处理列宽调整开始
const handleResizeStart = (event, columnIndex) => {
  event.stopPropagation();
  isColumnResizing.value = true; // 标记开始调整列宽
  resizing.value = true;
  resizingColumn.value = columnIndex;
  resizeStartX.value = event.clientX;
  console.log('Resize Start - isColumnResizing:', isColumnResizing.value); // DEBUG Add this

  // 获取列的初始宽度
  const column = computedColumns.value[columnIndex];
  // const currentWidth = column.width; // 旧的获取方式
  // initialWidth.value = parseInt(currentWidth, 10) || 100; // 旧的获取方式

  let currentRenderedWidth = 0;
  const headerCellElement = event.target.closest('.header-cell');
  if (headerCellElement) {
    currentRenderedWidth = headerCellElement.offsetWidth;
  }

  if (currentRenderedWidth > 0) {
    initialWidth.value = currentRenderedWidth;
  } else {
    // 后备方案：如果无法获取 offsetWidth，尝试从 columnWidths 或 column.width 获取
    const fallbackWidth = columnWidths.value[column.prop] || 
                         (typeof column.width === 'number' ? column.width : parseInt(column.width, 10));
    initialWidth.value = fallbackWidth || 100; // 如果仍然无效，默认为 100
  }
  
  // 添加全局鼠标事件监听
  document.addEventListener('mousemove', handleResizeMove);
  document.addEventListener('mouseup', handleResizeEnd);
  
  // 修改鼠标样式
  document.body.style.cursor = 'col-resize';
  document.body.style.userSelect = 'none';
  console.log('Resize Start - resizing:', resizing.value, 'col:', columnIndex, 'initialW:', initialWidth.value, 'startX:', resizeStartX.value); // DEBUG
}

// 新增：仅更新拖拽中的表头列宽以提高性能
const updateResizingHeaderWidth = (columnIndex, newWidth) => {
  if (!tableHeader.value || columnIndex === null || columnIndex < 0) return;
  console.log('Updating header only for colIndex:', columnIndex, 'to width:', newWidth); // DEBUG

  const columnToUpdate = computedColumns.value[columnIndex];
  if (!columnToUpdate) return;

  // 选择器需要精确定位到可变宽度的列，排除选择列和固定列（如果适用）
  // 当前的 column-resize-handle 是在 header-cell 内部的
  // 我们需要找到包含这个 handle 的 header-cell，并更新它
  // headerCells 查询的是所有 .table-cell，包括选择列
  const headerCells = tableHeader.value.querySelectorAll('.table-row .table-cell');
  let actualCellIndexInDOM = columnIndex;
  if (props.showSelection) {
    actualCellIndexInDOM++; // 如果有选择列，实际DOM索引要加1
  }

  // 还需要考虑左侧固定列的数量，如果columnIndex指的是非固定列中的第N个
  // 但 resizingColumn.value (即 columnIndex) 是 computedColumns 的直接索引
  // computedColumns 已经包含了所有列的定义，包括固定列
  // 因此，如果 computedColumns[columnIndex] 是一个固定列，那么它不应该被resize handle触发
  // 这个检查应该在 handleResizeStart 或者 column.resizable 中已经处理

  if (headerCells[actualCellIndexInDOM]) {
    const targetHeaderCell = headerCells[actualCellIndexInDOM];
    targetHeaderCell.style.width = `${newWidth}px`;
    targetHeaderCell.style.minWidth = `${newWidth}px`;
    targetHeaderCell.style.maxWidth = `${newWidth}px`;
  } else {
    console.warn('Could not find header cell in DOM for resizing at index:', actualCellIndexInDOM, 'derived from colIndex:', columnIndex);
  }
};

// 处理列宽调整移动
const handleResizeMove = (event) => {
  if (!resizing.value) return;

  const deltaX = event.clientX - resizeStartX.value;
  const newWidth = Math.max(50, initialWidth.value + deltaX); // 最小宽度50px

  // 更新列宽
  // const column = props.columns[resizingColumn.value]; // 旧代码
  const column = computedColumns.value[resizingColumn.value]; // 使用 computedColumns
  if (!column) return; // 防御性检查
  columnWidths.value[column.prop] = newWidth;

  // 实时更新DOM
  // updateColumnWidth(column.prop, newWidth); // 旧的完整更新
  updateResizingHeaderWidth(resizingColumn.value, newWidth); // 只更新表头
  console.log('Resize Move - clientX:', event.clientX, 'newWidth:', newWidth, 'resizing:', resizing.value); // DEBUG
}

// 处理列宽调整结束
const handleResizeEnd = () => {
  console.log('handleResizeEnd called - resizing.value:', resizing.value); // DEBUG Add this
  if (!resizing.value && !isColumnResizing.value) { // If not resizing and not resizing column, do nothing
      // This condition might be too strict or redundant if resizing.value is the primary flag for active resize operation by this component.
      // Let's simplify or rely on resizing.value as the main guard.
      // console.log('handleResizeEnd: exiting because not resizing.'); // DEBUG
      // return;
  }
  // It's possible handleResizeEnd is called multiple times or unexpectedly.
  // Ensure we only act if we were truly in a resizing state.

  if (resizing.value) { // Primary guard for actions within handleResizeEnd
    resizing.value = false; // Set this first
    document.removeEventListener('mousemove', handleResizeMove);
    document.removeEventListener('mouseup', handleResizeEnd);
    document.body.style.cursor = '';
    document.body.style.userSelect = '';
  }

  // isColumnResizing should be reset regardless of whether resizing.value was true,
  // if this function signifies the end of any potential resize-related mouse-down sequence.
  // However, it makes more sense to tie it with resizing.value.
  if (isColumnResizing.value) {
      isColumnResizing.value = false; // 标记列宽调整结束
      console.log('handleResizeEnd - isColumnResizing set to false'); // DEBUG
  }


  // 发出列宽变化事件
  // Check resizingColumn.value before trying to access computedColumns with it
  if (resizingColumn.value !== null && resizingColumn.value >= 0 && computedColumns.value[resizingColumn.value]) {
    const column = computedColumns.value[resizingColumn.value];
    const finalWidth = columnWidths.value[column.prop];
    console.log('Resize End - final width for', column.prop, 'is', finalWidth); // DEBUG
    
    updateColumnWidth(column.prop, finalWidth);

    emits('column-resize', {
      prop: column.prop,
      width: finalWidth
    });
    resizingColumn.value = null; // Reset after use
  } else if (resizingColumn.value !== null) { // If resizingColumn.value was set but column not found
      console.warn("handleResizeEnd: resizingColumn was set, but column not found in computedColumns. Index:", resizingColumn.value); // DEBUG
      resizingColumn.value = null; // Still reset it
  }
  // Ensure resizingColumn.value is always reset if it was part of a resize operation
  // that might not have completed cleanly (e.g., column disappeared).
  if (resizingColumn.value !== null && !computedColumns.value[resizingColumn.value]) {
      //This case is covered by the one above, but as a safeguard
      resizingColumn.value = null;
  }
}

// 更新列宽
const updateColumnWidth = (prop, width) => {
  console.log('Full Update for', prop, 'to width:', width); // DEBUG
  // 查找所有相关单元格并更新宽度
  if (tableHeader.value && tableBody.value) {
    const headerCells = tableHeader.value.querySelectorAll('.table-cell');
    const rows = tableBody.value.querySelectorAll('.table-row');

    // 找到对应的列索引，基于 computedColumns
    // const columnIndex = props.columns.findIndex(col => col.prop === prop); // 旧代码
    const columnIndex = computedColumns.value.findIndex(col => col.prop === prop);
    if (columnIndex === -1) return;

    // 更新表头单元格宽度
    const adjustedIndex = props.showSelection ? columnIndex + 1 : columnIndex;
    if (headerCells[adjustedIndex]) {
      headerCells[adjustedIndex].style.width = `${width}px`;
      headerCells[adjustedIndex].style.minWidth = `${width}px`;
      headerCells[adjustedIndex].style.maxWidth = `${width}px`;
    }
    
    // 更新表体中每一行对应单元格的宽度
    rows.forEach(row => {
      const cells = row.querySelectorAll('.table-cell');
      if (cells[adjustedIndex]) {
        cells[adjustedIndex].style.width = `${width}px`;
        cells[adjustedIndex].style.minWidth = `${width}px`;
        cells[adjustedIndex].style.maxWidth = `${width}px`;
      }
    });
  }
}

// 更新总条数显示的位置，使其与表格宽度和水平位置保持一致
const updateTotalCountPosition = () => {
  if (!props.showTotalCount) return;
  
  nextTick(() => {
    const tableContainer = tableContainer.value;
    const totalCountContainer = document.querySelector('.total-count-container');
    
    if (tableContainer && totalCountContainer) {
      const rect = tableContainer.getBoundingClientRect();
      document.documentElement.style.setProperty('--table-width', `${rect.width}px`);
    }
  });
};

// 历史数据管理方法
const getHistoryStorageKey = (columnProp) => {
  return `${props.historyStoragePrefix}${columnProp}`
}

// 获取列的历史数据
const getColumnHistory = (columnProp) => {
  try {
    const key = getHistoryStorageKey(columnProp)
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : []
  } catch (e) {
    console.error('获取历史数据失败', e)
    return []
  }
}

// 保存值到历史记录
const saveToHistory = (columnProp, value) => {
  if (!props.enableDropdownHistory || !value) return
  
  try {
    const key = getHistoryStorageKey(columnProp)
    let history = getColumnHistory(columnProp)
    
    // 如果值已存在，先删除旧值
    history = history.filter(item => item !== value)
    
    // 添加到开头
    history.unshift(value)
    
    // 限制最多保存20条历史
    if (history.length > 20) {
      history = history.slice(0, 20)
    }
    
    localStorage.setItem(key, JSON.stringify(history))
  } catch (e) {
    console.error('保存历史数据失败', e)
  }
}

// 删除一条历史记录
const removeHistoryItem = (columnProp, value) => {
  try {
    const key = getHistoryStorageKey(columnProp)
    let history = getColumnHistory(columnProp)
    
    // 过滤掉要删除的值
    history = history.filter(item => item !== value)
    
    localStorage.setItem(key, JSON.stringify(history))
    
    // 更新当前显示的历史列表
    if (currentHistoryColumn.value === columnProp) {
      historyList.value = history.filter(item => 
        item.toLowerCase().includes(historySearchValue.value.toLowerCase())
      )
    }
  } catch (e) {
    console.error('删除历史数据失败', e)
  }
}

// 显示历史下拉菜单
const showHistoryDropdown = (column) => {
  if (!props.enableDropdownHistory || !column) return
  
  // 让事件完全处理完毕再进行下一步操作
  setTimeout(() => {
    currentHistoryColumn.value = column.prop
    historySearchValue.value = ''
    
    // 获取历史数据
    historyList.value = getColumnHistory(column.prop)
    
    // 显示下拉菜单
    showDropdownHistory.value = true
    
    // 下一帧后定位下拉菜单并聚焦搜索框
    nextTick(() => {
      // 获取当前编辑的单元格元素和下拉菜单元素
      const editCell = document.querySelector('.editable-cell.editing')
      const dropdown = document.querySelector('.history-dropdown')
      
      if (editCell && dropdown) {
        // 获取单元格的位置
        const rect = editCell.getBoundingClientRect()
        
        // 将下拉菜单定位在单元格下方
        dropdown.style.top = `${rect.bottom + window.scrollY + 2}px`
        dropdown.style.left = `${rect.left + window.scrollX}px`
        dropdown.style.width = `${Math.max(200, rect.width)}px`
        
        // 确保聚焦搜索框在所有其他事件处理完毕后
        setTimeout(() => {
          if (historySearchInputRef.value) {
            historySearchInputRef.value.focus();
          }
        }, 100);
      }
    })
  }, 0);
}

// 修改处理历史记录搜索方法
const handleHistorySearch = (value) => {
  if (!currentHistoryColumn.value) return
  
  // 根据搜索值过滤历史记录
  const allHistory = getColumnHistory(currentHistoryColumn.value)
  historyList.value = allHistory.filter(item => 
    item.toLowerCase().includes(value.toLowerCase())
  )
  
  // 使用nextTick确保在DOM更新后重新聚焦到搜索框
  nextTick(() => {
    if (historySearchInputRef.value) {
      historySearchInputRef.value.focus()
    }
  })
}

// 选择历史记录项
const selectHistoryItem = (value) => {
  if (!editingCell.value || !value) return
  
  // 设置编辑值为选中的历史记录
  editingValue.value = value
  
  // 隐藏下拉菜单
  showDropdownHistory.value = false
}

// 关闭历史下拉菜单
const closeHistoryDropdown = (e) => {
  // 检查点击是否在下拉菜单或图标外部
  if (!e || !e.target) return
  
  const isInDropdown = e.target.closest ? e.target.closest('.history-dropdown') : null
  const isInIcon = e.target.closest ? e.target.closest('.history-dropdown-icon') : null
  
  if (!isInDropdown && !isInIcon) {
    showDropdownHistory.value = false
  }
}

// 新增专门的输入处理函数，阻止所有事件冒泡并强制保持焦点
const handleHistorySearchInput = (event) => {
  // 阻止事件冒泡
  event.stopPropagation();
  
  // 更新搜索值
  historySearchValue.value = event.target.value;
  
  // 基于新值过滤历史记录
  const allHistory = getColumnHistory(currentHistoryColumn.value);
  historyList.value = allHistory.filter(item => 
    item.toLowerCase().includes(historySearchValue.value.toLowerCase())
  );
  
  // 确保焦点保持在搜索框上
  nextTick(() => {
    // 先延迟50ms再执行，确保其他事件处理完毕
    setTimeout(() => {
      if (historySearchInputRef.value) {
        historySearchInputRef.value.focus();
        
        // 防止选择文本，保持光标在末尾
        const len = historySearchValue.value.length;
        historySearchInputRef.value.setSelectionRange(len, len);
      }
    }, 50);
  });
}

// 处理搜索框失焦事件
const handleHistorySearchBlur = (event) => {
  // 延迟检查焦点是否转移到另一个与历史下拉相关的元素
  setTimeout(() => {
    const activeElement = document.activeElement;
    const isHistoryRelated = activeElement && (
      activeElement.closest('.history-dropdown') || 
      activeElement.closest('.history-dropdown-icon')
    );
    
    // 如果焦点不在历史下拉相关元素上，尝试重新聚焦
    if (!isHistoryRelated && showDropdownHistory.value && historySearchInputRef.value) {
      historySearchInputRef.value.focus();
    }
  }, 10);
}

// 获取单元格内容显示模式类名
const getContentModeClass = (column) => {
  const mode = getContentMode(column);
  return {
    'content-mode-wrap': mode === 'wrap',
    'content-mode-ellipsis': mode === 'ellipsis',
    'content-mode-shrink': mode === 'shrink'
  };
}

// 获取列的内容显示模式
const getContentMode = (column) => {
  return column.contentMode || props.defaultContentMode;
}

// 检查文本是否溢出
const isTextOverflowing = (row, column) => {
  const value = formatCellValue(row[column.prop]);
  if (!value || typeof value !== 'string') {
    return false;
  }
  return value.length > 20; // 简单判断：如果文本长度超过20个字符，认为可能溢出
}
</script>

<style lang="scss" scoped>
.custom-table-container {
  width: 100%;
  position: relative;
  overflow: hidden;
  
  .custom-table {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    color: #333;
    position: relative;
    
    // 表头样式
    .table-header {
      margin-bottom: 2px;
      flex: none;
      width: 100%;
      overflow: visible;
      z-index: 50;
      
      .table-row {
        display: flex;
        width: 100%;
        background-color: #3F444D;
        box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset, 
                    4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset, 
                    -4px -4px 10px 0px rgba(59, 68, 81, 0.50), 
                    6px 6px 10px 0px rgba(0, 0, 0, 0.50);
        border-top-left-radius: 18px;
        border-top-right-radius: 18px;
        height: 50px;
        color: #F4F4F4;
        
        // 表头不应有悬停效果
        &:hover {
          background-color: #3F444D; // 保持原背景色不变
        }
      }
      
      .header-cell {
        font-weight: 600;
        position: relative;
        cursor: move;
        user-select: none;
        padding: 12px 0;
        height: 50px;
        display: flex;
        align-items: center;
        justify-content: center;
        
        // 第一个表头单元格圆角
        &.first-column {
          border-top-left-radius: 16px;
        }
        
        // 最后一个表头单元格圆角
        &.last-column {
          border-top-right-radius: 16px;
        }
        
        // 填充单元格
        &.filler-cell {
          flex: 1;
          min-width: 20px;
          cursor: default;
          
          &:last-child {
            border-top-right-radius: 16px;
          }
        }
        
        // 拖拽时的样式
        &.dragging {
          opacity: 0.7;
          background-color: #505a66;
          z-index: 10;
          box-shadow: 0 0 6px rgba(0, 0, 0, 0.3);
        }
        
        // 拖拽目标样式
        &.drag-over {
          position: relative;
          
          &::before {
            content: '';
            position: absolute;
            left: 0;
            top: 10%;
            height: 80%;
            width: 2px;
            background-color: #F59A23;
          }
        }
        
        // 表头单元格内容
        .header-cell-content {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: relative;
          
          // 排序图标
          .sort-icon {
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            width: 14px;
            height: 20px;
            margin-left: 5px;
            
            .sort-arrows {
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              
              .arrow {
                width: 0;
                height: 0;
                border-left: 5px solid transparent;
                border-right: 5px solid transparent;
                opacity: 0.6;
                transition: opacity 0.2s;
                
                &.up {
                  border-bottom: 5px solid #F4F4F4;
                  margin-bottom: 2px;
                  
                  &.active {
                    opacity: 1;
                    border-bottom-color: #F59A23;
                  }
                }
                
                &.down {
                  border-top: 5px solid #F4F4F4;
                  
                  &.active {
                    opacity: 1;
                    border-top-color: #F59A23;
                  }
                }
              }
            }
            
            &:hover .arrow {
              opacity: 0.9;
            }
          }
          
          // 如果没有排序图标，添加一个占位符，保持两侧对称
          .icon-placeholder {
            width: 14px;
            height: 20px;
            visibility: hidden;
          }
          
          // 列标签样式
          .column-label {
            text-align: center;
            font-weight: 600;
            flex: 1;
          }
          
          // 检索图标（改为搜索图标）
          .filter-icon {
            position: relative;
            cursor: pointer;
            font-size: 16px;
            width: 18px;
            height: 18px;
            margin-right: 10px;
            
            .icon-filter {
              display: block;
              width: 100%;
              height: 100%;
              background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%23F4F4F4' d='M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z'/%3E%3C/svg%3E");
              background-repeat: no-repeat;
              background-position: center;
              background-size: contain;
              opacity: 0.6;
              transition: opacity 0.2s;
            }
            
            &:hover .icon-filter {
              opacity: 1;
            }
          }
          
          // 检索下拉框
          .filter-dropdown {
            position: absolute;
            top: 48px;
            right: 0;
            z-index: 2000;
            background-color: rgba(252, 254, 253, 0.9);
            border-radius: 4px;
            box-shadow: 0px 2px 8px rgba(0, 0, 0, 0.15);
            padding: 8px;
            margin-top: 4px;
            
            input {
              width: 150px;
              height: 32px;
              border: 1px solid #d9d9d9;
              border-radius: 4px;
              padding: 4px 8px;
              font-size: 14px;
              color: #272F38;
              background-color: #FCFEFD;
              box-shadow: 0px -1px 2px 0px rgba(0, 0, 0, 0.15) inset,
                          0px 2px 2px 0px rgba(255, 255, 255, 0.35) inset;
              
              &:focus {
                outline: none;
                border-color: #00558D;
                box-shadow: 0 0 0 2px rgba(0, 85, 141, 0.2);
              }
              
              &::placeholder {
                color: #999;
              }
            }
          }
        }
        
        // 列间分割线
        .header-cell-divider {
          position: absolute;
          right: 0;
          top: 39%;
          height: 25%;
          width: 1px;
          background-color: rgba(255, 255, 255, 0.3);
        }
        
        // 选择列单元格
        &.selection-cell {
          flex: none;
          width: 55px;
          justify-content: center;
          
          input[type="checkbox"] {
            appearance: none;
            -webkit-appearance: none;
            width: 18px;
            height: 18px;
            border-radius: 4px;
            background-color: #FCFEFD;
            border: 1px solid #d9d9d9;
            position: relative;
            cursor: pointer;
            box-shadow: 0px -1px 2px 0px rgba(0, 0, 0, 0.15) inset, 
                       0px 2px 2px 0px rgba(255, 255, 255, 0.35) inset;
            
            &:checked {
              background-color: #00558D;
              border-color: transparent;
              box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.5) inset;
              
              &::after {
                content: '';
                position: absolute;
                top: 50%;
                left: 50%;
                width: 4px;
                height: 8px;
                border: solid white;
                border-width: 0 2px 2px 0;
                transform: translate(-50%, -60%) rotate(45deg);
              }
            }
            
            &:indeterminate {
              background-color: #00558D;
              border-color: transparent;
              box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.5) inset;
              
              &::after {
                content: '';
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 8px;
                height: 2px;
                background-color: white;
              }
            }
          }
        }
        
        // 列宽调整手柄
        .column-resize-handle {
          position: absolute;
          right: 0;
          top: 0;
          bottom: 0;
          width: 8px;
          cursor: col-resize;
          z-index: 10;
          
          &:hover, &:active {
            background-color: rgba(245, 154, 35, 0.4); // 橙色半透明
          }
          
          &::before {
            content: '';
            position: absolute;
            top: 30%;
            bottom: 30%;
            left: 3px;
            width: 2px;
            background-color: rgba(255, 255, 255, 0.4);
          }
        }
      }
    }
    
    // 表格主体
    .table-body {
      flex: 1;
      width: 100%;
      overflow-y: auto;
      overflow-x: hidden;
      position: relative;
      
      // 自定义滚动条
      &::-webkit-scrollbar {
        width: 6px;
        height: 6px;
      }
      
      &::-webkit-scrollbar-thumb {
        background-color: #c1c1c1;
        border-radius: 3px;
        
        &:hover {
          background-color: #a1a1a1;
        }
      }
      
      &::-webkit-scrollbar-track {
        background-color: #f5f5f5;
      }
      
      // 无数据提示
      .no-data {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100px;
        color: #999;
      }
      
      // 行容器
      .table-rows-container {
        position: relative;
      }
      
      // 确保悬停效果只应用于表格主体中的行
      .table-row {
        display: flex;
        width: 100%;
        min-height: 48px;
        border-radius: 8px;
        background-color: #FCFEFD;
        margin-bottom: 2px;
        box-shadow: 0px -2px 11px 0px rgba(0, 0, 0, 0.5) inset, 
                   0px 3px 30px 0px rgba(255, 255, 255, 0.50) inset,
                   0px 3px 6px -1px rgba(0, 0, 0, 0.2);
        color: #272F38;
        overflow: hidden;
        transition: background-color 0.2s ease;
        
        // 添加鼠标悬停效果
        &:hover {
          background-color: #92C6EA;
        }
        
        // 偶数行条纹
        &.row-stripe {
          background-color: #FCFEFD;
          
          &:hover {
            background-color: #92C6EA;
          }
        }
        
        // 当前选中行
        &.current-row {
          background-color: #469CD5;
          color: #272F38;
          
          &:hover {
            background-color: #469CD5;
          }
          
          td {
            background-color: transparent;
          }
        }
        
        // 选中行样式
        &.row-selected {
          background-color: #2E83BE;
          color: #FFFFFF;
          font-weight: 500;
          box-shadow: 0px -2px 11px 0px rgba(0, 0, 0, 0.65) inset, 
                     0px 3px 30px 0px rgba(46, 131, 190, 0.50) inset,
                     0px 3px 6px -1px rgba(0, 0, 0, 0.3);
          
          &:hover {
            background-color: #2E83BE;
          }
        }
        
        // 嵌套行样式
        &.nested-row {
          padding-left: 0; // 基础缩进，具体会根据级别动态添加
        }
      }
    }
    
    // 树形表格相关样式
    .tree-expand-cell {
      width: 40px;
      flex: none;
      display: flex;
      align-items: center;
      justify-content: center;
      
      .tree-expand-icon {
        width: 26px;
        height: 26px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        position: relative;
        border-radius: 4px;
        transition: background-color 0.2s;
        
        &:hover {
          background-color: rgba(0, 0, 0, 0.05);
        }
        
        .expand-icon {
          position: relative;
          width: 14px;
          height: 14px;
          
          &::before, &::after {
            content: '';
            position: absolute;
            background-color: #00558D;
            transition: transform 0.3s;
          }
          
          &::before {
            top: 50%;
            left: 0;
            right: 0;
            height: 2px;
            margin-top: -1px;
          }
          
          &::after {
            top: 0;
            bottom: 0;
            left: 50%;
            width: 2px;
            margin-left: -1px;
          }
        }
        
        &.expanded .expand-icon::after {
          transform: rotate(90deg);
        }
      }
      
      .tree-expand-placeholder {
        width: 26px;
        height: 26px;
      }
    }
    
    // 加载遮罩
    .loading-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: rgba(245, 247, 249, 0.7);
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      z-index: 100;
      
      .loading-spinner {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        border: 2px solid rgba(0, 0, 0, 0.1);
        border-top-color: #1890ff;
        animation: spin 1s infinite linear;
      }
      
      .loading-text {
        margin-top: 10px;
        color: #1890ff;
      }
    }
    
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    
    // 通用表格单元格
    .table-cell {
      display: flex;
      align-items: center;
      padding: 8px 0;
      border-bottom: none;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      
      // 第一个表格单元格左侧圆角
      &:first-child {
        border-top-left-radius: 8px;
        border-bottom-left-radius: 8px;
        padding-left: 12px;
      }
      
      // 最后一个表格单元格右侧圆角
      &:last-child {
        border-top-right-radius: 8px;
        border-bottom-right-radius: 8px;
        padding-right: 12px;
      }
      
      // 填充单元格
      &.filler-cell {
        flex: 1;
        min-width: 20px;
        border-bottom: none;
      }
      
      // 内容显示模式 - 自适应换行
      &.content-mode-wrap {
        height: auto;
        min-height: 48px;
        white-space: normal;
        word-break: break-word;
        align-items: flex-start;
        padding-top: 12px;
        padding-bottom: 12px;
        
        span {
          display: block;
          width: 100%;
        }
      }
      
      // 内容显示模式 - 省略号截断
      &.content-mode-ellipsis {
        white-space: nowrap;
        
        span {
          overflow: hidden;
          text-overflow: ellipsis;
          width: 100%;
          display: block;
        }
      }
      
      // 内容显示模式 - 自动缩小
      &.content-mode-shrink {
        overflow: visible;
        
        span {
          font-size: 0.85em;
          transition: font-size 0.2s;
          white-space: nowrap;
          text-overflow: ellipsis;
          overflow: hidden;
          max-width: 100%;
          display: block;
        }
        
        &:hover span {
          font-size: 1em;
          position: relative;
          z-index: 10;
          background-color: #FCFEFD;
          border-radius: 4px;
          border: 1px solid #e0e0e0;
          box-shadow: 0px 2px 8px rgba(0, 0, 0, 0.15);
          padding: 4px 8px;
          overflow: visible;
          max-width: none;
        }
      }
      
      // 可编辑单元格样式
      &.editable-cell {
        cursor: pointer;
        position: relative;
        transition: background-color 0.2s;
        
        &:hover {
          background-color: rgba(146, 198, 234, 0.2);
        }
        
        &:hover::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          border: 1px dashed rgba(0, 85, 141, 0.3);
          border-radius: 4px;
          pointer-events: none;
        }
        
        // 编辑状态样式
        &.editing {
          background-color: #F5F9FC;
          box-shadow: inset 0 0 0 2px #007BFF;
          z-index: 5;
          padding: 4px;
          
          &::after {
            display: none;
          }
        }
      }
      
      // 编辑容器
      .edit-container {
        display: flex;
        width: 100%;
        align-items: center;
        gap: 6px;
        height: 100%;
        position: relative;
        
        // 下拉历史图标
        .history-dropdown-icon {
          cursor: pointer;
          width: 14px;
          height: 14px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0.6;
          transition: opacity 0.2s;
          
          &:hover {
            opacity: 1;
          }
          
          .dropdown-icon {
            width: 0;
            height: 0;
            border-left: 5px solid transparent;
            border-right: 5px solid transparent;
            border-top: 5px solid #00558D;
          }
        }
      }
      
      // 单元格编辑输入框
      .cell-edit-input {
        width: 100%;
        height: 28px;
        border: none;
        background-color: #FCFEFD;
        color: #272F38;
        padding: 0 6px;
        border-radius: 4px;
        box-shadow: 0px -1px 2px 0px rgba(0, 0, 0, 0.15) inset,
                    0px 2px 2px 0px rgba(255, 255, 255, 0.35) inset;
        font-size: 14px;
        
        &:focus {
          outline: none;
          border-color: #00558D;
          box-shadow: 0 0 0 2px rgba(0, 85, 141, 0.2);
        }
      }
      
      // 编辑按钮区域
      .edit-actions {
        display: flex;
        flex-shrink: 0;
        gap: 2px;
        
        button {
          width: 26px;
          height: 26px;
          border: none;
          background: transparent;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0;
          border-radius: 4px;
          transition: background-color 0.2s, transform 0.1s;
          
          &:hover {
            background-color: rgba(0, 0, 0, 0.05);
            transform: scale(1.05);
          }
          
          &:active {
            transform: scale(0.95);
          }
          
          &.save-button {
            color: #00558D;
            background-color: rgba(0, 85, 141, 0.1);
            
            &:hover {
              background-color: rgba(0, 85, 141, 0.2);
            }
            
            .save-icon {
              display: block;
              width: 16px;
              height: 16px;
              background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%2300558D' d='M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z'/%3E%3C/svg%3E");
              background-size: contain;
              background-repeat: no-repeat;
            }
          }
          
          &.cancel-button {
            color: #777;
            
            &:hover {
              background-color: rgba(119, 119, 119, 0.1);
            }
            
            .cancel-icon {
              display: block;
              width: 16px;
              height: 16px;
              background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%23777777' d='M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z'/%3E%3C/svg%3E");
              background-size: contain;
              background-repeat: no-repeat;
            }
          }
        }
      }
      
      // 选择列单元格
      &.selection-cell {
        flex: none;
        width: 55px;
        justify-content: center;
        
        input[type="checkbox"] {
          appearance: none;
          -webkit-appearance: none;
          width: 18px;
          height: 18px;
          border-radius: 4px;
          background-color: #FCFEFD;
          border: 1px solid #d9d9d9;
          position: relative;
          cursor: pointer;
          box-shadow: 0px -1px 2px 0px rgba(0, 0, 0, 0.15) inset, 
                     0px 2px 2px 0px rgba(255, 255, 255, 0.35) inset;
          
          &:checked {
            background-color: #00558D;
            border-color: transparent;
            box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.5) inset;
            
            &::after {
              content: '';
              position: absolute;
              top: 50%;
              left: 50%;
              width: 4px;
              height: 8px;
              border: solid white;
              border-width: 0 2px 2px 0;
              transform: translate(-50%, -60%) rotate(45deg);
            }
          }
          
          &:indeterminate {
            background-color: #00558D;
            border-color: transparent;
            box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.5) inset;
            
            &::after {
              content: '';
              position: absolute;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%);
              width: 8px;
              height: 2px;
              background-color: white;
            }
          }
        }
      }
      
      // 对齐样式
      &.align-left {
        justify-content: flex-start;
        padding-left: 8px;
      }
      
      &.align-center {
        justify-content: center;
      }
      
      &.align-right {
        justify-content: flex-end;
        padding-right: 8px;
      }
    }
    
    // 操作按钮样式
    .action-buttons {
      display: flex;
      justify-content: center;
      width: 100%;
      
      .action-button {
        background: none;
        border: none;
        color: #00558D;
        cursor: pointer;
        font-size: 14px;
        padding: 4px 8px;
        margin: 0 5px;
        
        &:hover {
          color: #40a9ff;
        }
      }
    }
    
    // 固定列样式
    .table-header .header-row .table-cell,
    .table-body .table-row .table-cell {
      &.fixed-right {
        position: sticky !important;
        right: 0;
        z-index: 3;
        box-shadow: -4px 0 10px rgba(0, 0, 0, 0.1);
        
        &::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 1px;
          background-color: rgba(0, 0, 0, 0.1);
        }
        
        .action-button {
          color: #00558D;
        }
      }
    }
    
    // 总条数显示样式
    .total-count-container {
      position: fixed;
      bottom: -10px;
      left: 50%;
      transform: translateX(-17%);
      width: var(--table-width, auto);
      max-width: 100vw;
      padding: 10px 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      // box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1);
      z-index: 999999;
      
      .total-count {
        border-radius: 0px 0px 8px 8px;
        background: #FCFEFD;
        line-height: 19px;
        font-size: 12px;
        color: #272F38;
        box-shadow: 0px -2px 11px 0px rgba(0, 0, 0, 0.5) inset, 
                   0px 3px 30px 0px rgba(255, 255, 255, 0.50) inset,
                   0px 3px 6px -1px rgba(0, 0, 0, 0.2);
        min-width: 66px;
        height: 17px;
        text-align: center;
      }
    }
  }
}

// 可编辑文本样式
.editable-text {
  position: relative;
  display: inline-block;
  width: 100%;
  padding: 2px 4px;
  
  &::after {
    content: '';
    position: absolute;
    right: 4px;
    top: 50%;
    transform: translateY(-50%);
    width: 12px;
    height: 12px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%2300558D' d='M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34a.9959.9959 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z'/%3E%3C/svg%3E");
    background-size: contain;
    background-repeat: no-repeat;
    opacity: 0.4;
  }
}

// 历史下拉菜单样式
.history-dropdown {
  position: fixed; /* 改为fixed以便精确定位 */
  min-width: 200px;
  max-height: 300px;
  background-color: #FCFEFD;
  border-radius: 4px;
  box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.2);
  z-index: 2000; /* 提高z-index确保显示在其他元素上方 */
  overflow: hidden;
  display: flex;
  flex-direction: column;
  
  .history-dropdown-header {
    padding: 8px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
    
    .history-search-input {
      width: 100%;
      height: 30px;
      border: 1px solid #d9d9d9;
      border-radius: 4px;
      padding: 4px 8px;
      font-size: 14px;
      color: #272F38;
      background-color: #FCFEFD;
      
      &:focus {
        outline: none;
        border-color: #00558D;
        box-shadow: 0 0 0 2px rgba(0, 85, 141, 0.2);
      }
    }
  }
  
  .history-dropdown-body {
    flex: 1;
    overflow-y: auto;
    max-height: 250px;
    
    // 自定义滚动条
    &::-webkit-scrollbar {
      width: 6px;
      height: 6px;
    }
    
    &::-webkit-scrollbar-thumb {
      background-color: #c1c1c1;
      border-radius: 3px;
      
      &:hover {
        background-color: #a1a1a1;
      }
    }
    
    &::-webkit-scrollbar-track {
      background-color: #f5f5f5;
    }
    
    .history-empty {
      padding: 12px;
      text-align: center;
      color: #999;
    }
    
    .history-item {
      display: flex;
      align-items: center;
      padding: 8px 12px;
      border-bottom: 1px solid rgba(0, 0, 0, 0.05);
      cursor: pointer;
      
      &:hover {
        background-color: rgba(0, 85, 141, 0.05);
      }
      
      .history-item-content {
        flex: 1;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      
      .history-item-delete {
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0.5;
        transition: opacity 0.2s;
        
        &:hover {
          opacity: 1;
          background-color: rgba(255, 0, 0, 0.1);
          border-radius: 4px;
        }
        
        .delete-icon {
          width: 14px;
          height: 14px;
          position: relative;
          
          &::before,
          &::after {
            content: '';
            position: absolute;
            width: 14px;
            height: 2px;
            background-color: #F44336;
            top: 50%;
            left: 0;
          }
          
          &::before {
            transform: translateY(-50%) rotate(45deg);
          }
          
          &::after {
            transform: translateY(-50%) rotate(-45deg);
          }
        }
      }
    }
  }
}

// 右键菜单样式
.context-menu {
  position: fixed;
  min-width: 150px;
  background: white;
  border-radius: 4px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  overflow: hidden;
  z-index: 3000;
  
  .context-menu-item {
    padding: 10px 15px;
    cursor: pointer;
    color: #272F38;
    transition: background-color 0.2s;
    
    &:hover {
      background-color: #f5f5f5;
      color: #00558D;
    }
  }
}
</style> 