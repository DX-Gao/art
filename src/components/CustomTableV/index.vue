<template>
  <!-- 表格容器：包裹整个表格组件，用于定位 loading 遮罩层 -->
  <div class="custom-table-container" ref="tableContainer">
    <!-- Loading 遮罩层：数据加载时显示，覆盖整个表格区域 -->
    <div v-if="loading" class="loading-overlay">
      <div class="loading-content">
        <div class="loading-spinner"></div>
        <span class="loading-text">{{ loadingText }}</span>
      </div>
    </div>

    <!-- 表格主容器：设置固定高度，启用滚动功能 -->
    <div
      class="custom-table"
      :style="[tableHeightStyle, tableContentWidthStyle]"
      ref="containerRef"
    >
      <!-- 表头区域：固定在顶部，包含列标题和排序/搜索功能 -->
      <div class="table-header" ref="tableHeader">
        <div class="table-rowh">
          <!-- 表头全选复选框：仅在 showCheckbox 为 true 时显示 -->
          <div
            class="header-cell checkbox-col"
            v-if="showCheckbox"
            :style="{ left: 0, zIndex: 3 }"
          >
            <el-checkbox
              v-model="allChecked"
              :indeterminate="isIndeterminate"
              @change="handleAllCheck"
            />
          </div>

          <!-- 表头列：支持拖拽排序、列宽调整、排序和搜索 -->
          <div
            v-for="(element, index) in finalColumns"
            :key="element.columnCode || index"
            class="header-cell"
            :class="{
              dragging: dragSrcIndex === index,
              'fixed-left_h': element.fixed === 'left',
              'fixed-right_h': element.fixed === 'right',
            }"
            :style="getColumnStyle(element, index)"
            @dragstart="handleDragStart(index, $event)"
            @dragover.prevent="handleDragOver(index)"
            @dragenter.prevent="handleDragEnter(index)"
            @drop="handleDrop(index)"
            @dragend="handleDragEnd"
          >
            <div class="header-with-hint">
              <div class="header-content">
                <!-- 放大镜放在第一列表头左侧，不单独占列 -->
                <span
                  v-if="showSearchIcons && index === 0"
                  class="sort-icon search-master-icon"
                  @click.stop="toggleSearchMode"
                >
                  <img
                    v-if="searchIcon"
                    src="@/assets/left_icons/search_activ.svg"
                    alt="关闭列筛选"
                  />
                  <img v-else src="@/assets/left_icons/search.svg" alt="开启列筛选" />
                </span>

                <span
                  v-if="element.sortable"
                  class="sort-icon"
                  @click.stop="handleSort(element)"
                >
                  <el-icon
                    v-if="sortProp === element.columnCode && sortOrder === 'ascending'"
                  >
                    <SortUp />
                  </el-icon>
                  <el-icon
                    v-else-if="
                      sortProp === element.columnCode && sortOrder === 'descending'
                    "
                  >
                    <SortDown />
                  </el-icon>
                  <el-icon v-else>
                    <Sort />
                  </el-icon>
                </span>

                <div draggable="true" class="header-label">{{ element.columnName }}</div>

                <div
                  v-if="element.filterable && searchIcon"
                  class="filter-icon"
                  @click.stop="toggleSearch(element.columnCode)"
                >
                  <i class="icon-filter"></i>
                </div>
                <span v-else class="icon-placeholder"></span>
              </div>

              <div
                v-if="
                  activeSearchProp === element.columnCode &&
                  element.filterable &&
                  searchIcon
                "
                class="filter-input-container"
              >
                <el-input
                  v-model="searchMap[element.columnCode]"
                  placeholder="输入筛选值"
                  size="small"
                  clearable
                  @input="handleSearch"
                  @click.stop
                />
              </div>
            </div>

            <div v-if="index < finalColumns.length - 1" class="drag-hint-icon"></div>

            <div
              class="resize-handle"
              @mousedown.stop="e => startResize(e, element)"
            ></div>
          </div>
        </div>
      </div>

      <!-- 滚动占位符：设置总高度以启用垂直滚动条 -->
      <div class="scroll-placeholder" :style="placeholderStyle"></div>

      <!-- 表格主体：使用虚拟滚动技术，仅渲染可见行以提升性能 -->
      <div class="table-body" ref="tableBody" :style="{ transform: bodyTransform }">
        <!-- 无数据提示：当数据为空且不在加载状态时显示 -->
        <div v-if="visibleData.length === 0 && !loading" class="no-data">
          <span>暂无数据</span>
        </div>

        <!-- 行容器：包含所有可见的数据行 -->
        <div class="table-rows-container">
          <!-- 数据行：使用虚拟滚动，仅渲染可视区域内的行 -->
          <template v-for="(item, rowIndex) in visibleData" :key="getRowKey(item)">
            <div
              :class="[
                'table-row',
                { 'row-selected': isRowSelected(item) || getRowChecked(item) },
                { 'row-stripe': rowIndex % 2 === 0 },
                { 'current-row': isSameRow(currentRow, item) },
                { 'nested-row': getRowLevel(item) > 0 },
                getRowLevel(item) ? `tree-level-${getRowLevel(item)}` : '',
              ]"
              @click="handleRowClick(item, rowIndex)"
            >
              <!-- 行内复选框：用于单选/多选操作 -->
              <div
                class="table-cell checkbox-col"
                v-if="showCheckbox"
                :style="{ left: 0, zIndex: 2 }"
              >
                <el-checkbox
                  :model-value="getRowChecked(item)"
                  @change="val => handleItemCheck(item, val)"
                />
              </div>

              <!-- 行内数据列：支持固定列、树形展开、文本溢出提示 -->
              <div
                class="table-cell"
                :class="{
                  'fixed-left': col.fixed === 'left',
                  'fixed-right': col.fixed === 'right',
                }"
                :style="getCellStyle(col, colIndex, item)"
                v-for="(col, colIndex) in finalColumns"
                :key="col.columnCode"
                @click.stop="handleCellClick(item, col, $event, rowIndex)"
              >
                <!-- 树形展开按钮：仅在第一列且有子节点时显示 -->
                <span
                  v-if="colIndex === 0 && item.children?.length"
                  class="tree-expand"
                  @click.stop="toggleExpand(item)"
                >
                  {{ getRowExpanded(item) ? "▼" : "▶" }}
                </span>

                <!-- 按 columnCode 命名插槽 -->
                <slot
                  v-if="$slots[col.columnCode]"
                  :name="col.columnCode"
                  :row="item"
                  :column="col"
                  :$index="rowIndex"
                ></slot>

                <!-- 通用 column 插槽 -->
                <slot
                  v-else-if="$slots.column"
                  name="column"
                  :row="item"
                  :column="col"
                  :$index="rowIndex"
                ></slot>

                <!-- 内置可编辑单元格（根据 columnSort 自动渲染） -->
                <div v-else-if="isEditableColumn(col)" class="cell-editor" @click.stop>
                  <el-select
                    v-if="col.columnSort === 'SELECT'"
                    v-model="item[col.columnCode]"
                    placeholder="请选择"
                    @change="() => handleCellValueChange(item[col.columnCode], item, col)"
                    @visible-change="val => handleSelectVisibleChange(val, item, col)"
                  >
                    <el-option
                      v-for="opt in col.options || []"
                      :key="opt.id"
                      :label="opt.name"
                      :value="opt.id"
                    />
                  </el-select>

                  <el-select
                    v-else-if="col.columnSort === 'DICT' || col.columnSort === 'TECHDICT'"
                    v-model="item[col.columnCode]"
                    placeholder="请选择"
                    @change="() => handleCellValueChange(item[col.columnCode], item, col)"
                    @visible-change="val => handleSelectVisibleChange(val, item, col)"
                  >
                    <el-option
                      v-for="opt in col.options || []"
                      :key="opt.dictValue"
                      :label="opt.dictLabel"
                      :value="opt.dictValue"
                    />
                  </el-select>

                  <el-input
                    v-else-if="col.columnSort === 'STRING'"
                    v-model="item[col.columnCode]"
                    type="text"
                    maxlength="255"
                    class="no-border-input"
                    @change="val => handleCellValueChange(val, item, col)"
                  />

                  <el-input
                    v-else-if="col.columnSort === 'TEXT'"
                    v-model="item[col.columnCode]"
                    class="no-border-input"
                    @change="val => handleCellValueChange(val, item, col)"
                  />

                  <el-input
                    v-else-if="col.columnSort === 'INT'"
                    v-model="item[col.columnCode]"
                    class="no-border-input"
                    :maxlength="10"
                    @change="val => handleCellValueChange(val, item, col)"
                  />

                  <el-input
                    v-else-if="col.columnSort === 'LONG' || col.columnSort === 'NUMBER'"
                    v-model="item[col.columnCode]"
                    class="no-border-input"
                    :maxlength="20"
                    @change="val => handleCellValueChange(val, item, col)"
                  />

                  <el-date-picker
                    v-else-if="col.columnSort === 'DATETIME'"
                    v-model="item[col.columnCode]"
                    class="no-border-input"
                    type="date"
                    placeholder="选择日期"
                    @change="val => handleCellValueChange(val, item, col)"
                  />

                  <span v-else>{{ item[col.columnCode] }}</span>
                </div>

                <!-- 普通文本（溢出时 tooltip） -->
                <el-tooltip
                  v-else-if="
                    col.showOverflowTooltip &&
                    isTextOverflow(col.columnCode, item[col.columnCode])
                  "
                  :content="String(item[col.columnCode] ?? '')"
                  placement="top"
                  effect="light"
                >
                  <span class="cell-text-overflow">{{ item[col.columnCode] }}</span>
                </el-tooltip>

                <span v-else>{{ item[col.columnCode] }}</span>
              </div>
            </div>
          </template>
        </div>
      </div>
    </div>

    <!-- 总条数显示：固定在底部中央，显示数据总数 -->
    <div class="total-count-container">
      <div class="total-count">N: {{ originData.length }}</div>
    </div>
    <AdvancedSearch
      :data="searchData"
      :showDialog="showDialog"
      @handleClose="HighandleClose"
      @handleSearch="HigadvancedSearch"
      @getCondiName="HiggetCondiName"
      :searchkey="tableKey || tablekey"
      :options="options"
    ></AdvancedSearch>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from "vue"
import cloneDeep from "lodash-es/cloneDeep"
import debounce from "lodash-es/debounce"
import { Sort, SortUp, SortDown } from "@element-plus/icons-vue"
import AdvancedSearch from "@/components/AdvancedSearch/index.vue"

const EDITABLE_COLUMN_SORTS = [
  "SELECT",
  "DICT",
  "TECHDICT",
  "STRING",
  "TEXT",
  "INT",
  "LONG",
  "NUMBER",
  "DATETIME",
]

/**
 * 组件属性定义
 */
const props = defineProps({
  /** 是否显示加载状态 */
  loading: {
    type: Boolean,
    default: false,
  },
  /** 加载提示文本 */
  loadingText: {
    type: String,
    default: "加载中...",
  },
  tablekey: {
    type: String,
    default: "",
  },
  tableKey: {
    type: String,
    default: "",
  },
  /** 表格数据源（支持树形结构） */
  data: { type: Array, default: () => [] },
  /** 列配置数组 */
  columns: { type: Array, default: () => [] },
  /** 每行高度（像素），用于虚拟滚动计算 */
  rowHeight: { type: Number, default: 48 },
  /** 行间距（与 .table-row 的 margin-bottom 一致） */
  rowGap: { type: Number, default: 2 },
  /** 可视区域内显示的行数；传 true 时按容器高度自动估算 */
  showTotalCount: { type: [Number, Boolean], default: 15 },
  /** 是否显示复选框列 */
  showCheckbox: { type: Boolean, default: false },
  /** 树形结构的标识字段名 */
  treeProp: { type: String, default: "name" },
  /** 行唯一键字段 */
  rowKey: { type: String, default: "id" },
  /** 表格高度，支持字符串（如 '720px'）或数字 */
  height: {
    type: [String, Number],
    default: "720px",
  },
  /** 是否根据 columnSort 自动渲染可编辑控件 */
  editable: {
    type: Boolean,
    default: true,
  },
  /** 是否显示列头搜索图标 */
  showSearchIcons: {
    type: Boolean,
    default: false,
  },
  /** 是否启用加载更多 */
  loadMoreData: {
    type: Boolean,
    default: false,
  },
})

/**
 * 组件事件定义
 */
const emit = defineEmits([
  "HigadvancedSearch",
  "selection-change",
  "column-order-change",
  "load-more",
  "sort-change",
  "row-click",
  "cell-click",
  "filter-change",
  "cell-change",
  "cell-input",
  "select-visible-change",
])

// ==================== 高级查询 ====================
/*高级查询是否显示*/
const showDialog = ref(false)
/*高级查询条件*/
const searchData = ref([])
/*高级查询历史记录*/
const options = ref([])
// ==================== 响应式数据定义 ====================
/** 当前选中的行数据 */
const currentRow = ref(null)
/** 表格容器引用 */
const tableContainer = ref(null)
/** 主容器引用（用于滚动控制） */
const containerRef = ref(null)
/** 表头引用 */
const tableHeader = ref(null)
/** 表格主体引用 */
const tableBody = ref(null)
/** 最终渲染的列配置（经过深拷贝处理） */
const finalColumns = ref([])
/** 原始数据（未经过扁平化处理） */
const originData = ref([])
/** 扁平化后的数据（用于虚拟滚动） */
const flatData = ref([])
/** 搜索条件映射表：{ [columnCode]: searchValue } */
const searchMap = ref({})
/** 是否展开各列头筛选图标（由第一列表头放大镜切换） */
const searchIcon = ref(false)

const getLeftAuxWidth = () => (props.showCheckbox ? 40 : 0)

const toggleSearchMode = () => {
  searchIcon.value = !searchIcon.value
  if (!searchIcon.value) {
    activeSearchProp.value = null
  }
}
/** 垂直偏移量，用于虚拟滚动的 translateY */
const offsetY = ref(0)
/** 当前滚动位置（scrollTop） */
const scrollTop = ref(0)
/** 当前可见的数据行 */
const visibleData = ref([])
/** 全选状态 */
const allChecked = ref(false)
/** 半选状态（部分选中） */
const isIndeterminate = ref(false)
/** 列宽缓存：{ [columnCode]: width } */
const columnWidths = ref({})
/** 当前激活的搜索列 */
const activeSearchProp = ref(null)
/** 当前排序字段 */
const sortProp = ref("")
/** 当前排序方向：'ascending' | 'descending' | '' */
const sortOrder = ref("")
/** 已选中的行集合 */
const selectedRows = ref([])

// ==================== 拖拽和调整大小的临时变量 ====================

/** 正在调整大小的列 */
let resizingColumn = null
/** 调整大小起始 X 坐标 */
let startX = 0
/** 调整大小起始宽度 */
let startWidth = 0
/** 拖拽源的列索引 */
let dragSrcIndex = null
/** 拖拽目标的列索引 */
let dragOverIndex = null
/** 行唯一标识自增种子（用于无业务主键的新增行） */
let rowUidSeed = 0

/** 仅表格内部使用的字段，不得写入父组件 tableData */
const ROW_UI_KEYS = ["level", "parent", "expanded", "checked", "__rowUid", "index"]
const rowMetaMap = new WeakMap()

const getRowMeta = source => {
  if (!source || typeof source !== "object") return null
  if (!rowMetaMap.has(source)) {
    rowMetaMap.set(source, {
      __rowUid: `__uid_${++rowUidSeed}`,
      level: 0,
      parent: null,
      expanded: false,
      checked: false,
    })
  }
  return rowMetaMap.get(source)
}

const getRowLevel = row => getRowMeta(row)?.level ?? 0
const getRowExpanded = row => getRowMeta(row)?.expanded ?? false
const getRowChecked = row => getRowMeta(row)?.checked ?? false

/** 清理历史上误写到行对象上的 UI 字段 */
const stripRowUiFields = row => {
  if (!row || typeof row !== "object") return
  ROW_UI_KEYS.forEach(key => {
    if (Object.prototype.hasOwnProperty.call(row, key)) {
      delete row[key]
    }
  })
}

/*+++++++++++++高级查询+++++++++++++++++++++*/
/**
 * 打开高级查询弹框
 */
const HighandleOpen = () => {
  showDialog.value = true
}
/**
 * 关闭高级查询弹框
 */
const HighandleClose = () => {
  showDialog.value = false
}
/**
 * 高级搜索
 */
const HigadvancedSearch = async data => {
  emit("HigadvancedSearch", data)
}
/**
 * 获取高级查询历史
 */
const HiggetCondiName = data => {
  options.value = data
}

/** 判断列是否应渲染内置编辑器 */
const isEditableColumn = col => {
  return props.editable && EDITABLE_COLUMN_SORTS.includes(col.columnSort)
}

/** 标准化列配置 */
const normalizeColumns = columns => {
  return cloneDeep(columns)
    .filter(col => col.columnState !== 0 && col.columnState !== "0")
    .sort((a, b) => (a.columnOrderBy || 0) - (b.columnOrderBy || 0))
    .map(col => ({
      ...col,
      width: col.columnWidth || 120,
      filterable: col.columnIsQuery === 1 || col.columnIsQuery === "1",
      sortable: col.columnIsOrdery === 1 || col.columnIsOrdery === "1",
    }))
}

/** 单元格值变更 */
const handleCellValueChange = (value, row, column) => {
  emit("cell-change", value, row, column)
}

/** 单元格输入 */
const handleCellInput = (value, row, column) => {
  emit("cell-input", value, row, column)
}

/** 下拉框展开/收起 */
const handleSelectVisibleChange = (visible, row, column) => {
  emit("select-visible-change", visible, row, column)
}

/** 清除选中状态 */
const clearSelection = () => {
  selectedRows.value = []
  flatData.value.forEach(item => {
    const meta = getRowMeta(item)
    if (meta) meta.checked = false
  })
  allChecked.value = false
  isIndeterminate.value = false
  currentRow.value = null
}

/**
 * 判断文本是否溢出
 * @param {string} columnCode - 字段名
 * @param {*} value - 字段值
 * @returns {boolean} 是否可能溢出
 */
const isTextOverflow = (columnCode, value) => {
  if (!value && value !== 0) return false
  const text = String(value)
  // 简单判断：如果文本长度超过一定阈值，认为可能溢出
  return text.length > 10
}

/**
 * 判断两行是否为同一行
 * 优先用 rowKey 字段，其次 id，最后用对象引用（适用于未保存的新增行）
 */
const isSameRow = (a, b) => {
  if (!a || !b) return false
  if (a === b) return true

  const keyA = props.rowKey ? a[props.rowKey] : undefined
  const keyB = props.rowKey ? b[props.rowKey] : undefined
  if (keyA !== undefined && keyA !== null && keyB !== undefined && keyB !== null) {
    return keyA === keyB
  }

  if (a.id !== undefined && a.id !== null && b.id !== undefined && b.id !== null) {
    return a.id === b.id
  }

  return false
}

/**
 * 获取行的唯一键
 * @param {Object} row - 行数据
 * @returns {string|number} 行的唯一标识
 */
const getRowKey = row => {
  if (!row) return "undefined_row"

  if (props.rowKey) {
    const keyValue = row[props.rowKey]
    if (keyValue !== undefined && keyValue !== null && keyValue !== "") {
      return keyValue
    }
  }

  if (row.id !== undefined && row.id !== null) {
    return row.id
  }

  const meta = getRowMeta(row)
  if (meta?.__rowUid != null) {
    return meta.__rowUid
  }

  return `__uid_${++rowUidSeed}`
}

/**
 * 判断行是否被选中
 * @param {Object} row - 行数据
 * @returns {boolean} 是否被选中
 */
const isRowSelected = row => {
  return selectedRows.value.some(selectedRow => isSameRow(selectedRow, row))
}

/**
 * 处理列排序
 * 点击列标题时触发，循环切换：升序 -> 降序 -> 取消排序
 * @param {Object} col - 列配置对象
 */
const handleSort = col => {
  if (!col.sortable) return

  if (sortProp.value === col.columnCode) {
    if (sortOrder.value === "ascending") {
      sortOrder.value = "descending"
    } else if (sortOrder.value === "descending") {
      sortOrder.value = ""
      sortProp.value = ""
    } else {
      sortOrder.value = "ascending"
    }
  } else {
    sortProp.value = col.columnCode
    sortOrder.value = "ascending"
  }

  applySort()
  emit("sort-change", { columnCode: sortProp.value, order: sortOrder.value })
}

/**
 * 处理行点击事件
 * @param {Object} row - 行数据
 * @param {number} rowIndex - 行索引
 */
const handleRowClick = (row, rowIndex) => {
  currentRow.value = row
  emit("row-click", row, rowIndex)
}
/**
 * 处理单元格点击事件
 * @param {Object} row - 行数据
 * @param {Object} column - 列配置
 * @param {Event} event - 点击事件
 */
const handleCellClick = (row, column, event, rowIndex) => {
  currentRow.value = row
  emit("cell-click", { row, column, event, rowIndex })
  // 单元格 @click.stop 会拦截行点击，选中行逻辑在此同步触发
  emit("row-click", row, rowIndex)
}
/**
 * 执行排序逻辑
 * 根据当前排序字段和方向对 flatData 进行排序
 */
const applySort = () => {
  if (!sortProp.value || !sortOrder.value) {
    flattenTree(originData.value)
    return
  }

  const columnCode = sortProp.value
  const order = sortOrder.value

  flatData.value.sort((a, b) => {
    const valA = a[columnCode]
    const valB = b[columnCode]

    if (valA === valB) return 0

    let result = 0
    if (typeof valA === "number" && typeof valB === "number") {
      result = valA - valB
    } else {
      result = String(valA).localeCompare(String(valB))
    }

    return order === "ascending" ? result : -result
  })

  computeVisibleData()
}

/**
 * 将树形数据扁平化
 * 递归遍历树形结构，生成一维数组，便于虚拟滚动
 * @param {Array} list - 树形数据列表
 * @param {number} level - 当前层级（从0开始）
 * @param {Object|null} parent - 父节点
 * @returns {Array} 扁平化后的数组
 */
const flattenTree = (list, level = 0, parent = null) => {
  const result = []
  if (!Array.isArray(list)) return result

  list.forEach(item => {
    stripRowUiFields(item)
    const meta = getRowMeta(item)
    meta.level = level
    meta.parent = parent
    result.push(item)

    // 如果节点已展开且有子节点，递归处理子节点
    if (item.children?.length && meta.expanded) {
      result.push(...flattenTree(item.children, level + 1, item))
    }
  })

  flatData.value = result

  // 如果有排序条件，应用排序；否则直接计算可见数据
  if (sortProp.value && sortOrder.value) {
    applySort()
  } else {
    computeVisibleData()
    updateAllChecked()
  }

  return result
}

/**
 * 切换搜索框显示/隐藏
 * @param {string} columnCode - 列字段名
 */
const toggleSearch = columnCode => {
  if (activeSearchProp.value === columnCode) {
    activeSearchProp.value = null
  } else {
    activeSearchProp.value = columnCode
  }
}

/**
 * 计算表头列的样式
 * 包括宽度、对齐方式、固定列的 left/right 偏移
 * @param {Object} col - 列配置对象
 * @param {number} index - 列索引
 * @returns {Object} 样式对象
 */
const getColumnStyle = (col, index) => {
  const width = col.columnWidth || 120
  let style = {
    width: width + "px",
    minWidth: width + "px",
    maxWidth: width + "px",
    flex: `0 0 ${width}px`,
  }

  // 计算左侧固定列的偏移量
  if (col.fixed === "left") {
    let leftOffset = getLeftAuxWidth()
    for (let i = 0; i < index; i++) {
      if (finalColumns.value[i].fixed === "left") {
        leftOffset += finalColumns.value[i].columnWidth || 120
      }
    }
    style.left = leftOffset + "px"
    style.zIndex = 2
  }
  // 计算右侧固定列的偏移量
  else if (col.fixed === "right") {
    let rightOffset = 0
    for (let i = finalColumns.value.length - 1; i > index; i--) {
      if (finalColumns.value[i].fixed === "right") {
        rightOffset += finalColumns.value[i].columnWidth || 120
      }
    }
    style.right = rightOffset + "px"
    style.zIndex = 2
  }

  return style
}

/**
 * 计算单元格样式
 * 包括宽度、对齐方式、树形缩进、固定列的偏移
 * @param {Object} col - 列配置对象
 * @param {number} index - 列索引
 * @param {Object} item - 行数据
 * @returns {Object} 样式对象
 */
const getCellStyle = (col, index, item) => {
  const width = col.columnWidth || 120
  const align = col.align || "left"
  let style = {
    width: width + "px",
    minWidth: width + "px",
    maxWidth: width + "px",
    flex: `0 0 ${width}px`,
    justifyContent:
      align === "left" ? "flex-start" : align === "right" ? "flex-end" : "center",
  }

  // 第一列且未固定时，根据层级添加左边距（树形缩进）
  if (index === 0 && !col.fixed) {
    style.paddingLeft = getRowLevel(item) * 20 + 12 + "px"
  }

  // 计算左侧固定列的偏移量
  if (col.fixed === "left") {
    let leftOffset = getLeftAuxWidth()
    for (let i = 0; i < index; i++) {
      if (finalColumns.value[i].fixed === "left") {
        leftOffset += finalColumns.value[i].columnWidth || 120
      }
    }
    style.left = leftOffset + "px"
    style.zIndex = 1
  }
  // 计算右侧固定列的偏移量
  else if (col.fixed === "right") {
    let rightOffset = 0
    for (let i = finalColumns.value.length - 1; i > index; i--) {
      if (finalColumns.value[i].fixed === "right") {
        rightOffset += finalColumns.value[i].columnWidth || 120
      }
    }
    style.right = rightOffset + "px"
    style.zIndex = 1
  }

  return style
}

/**
 * 初始化数据
 * 深拷贝 props 数据，避免直接修改父组件数据
 */
const initData = () => {
  // 与父组件 tableData 共用行对象，单元格编辑才能写回 tableData
  originData.value = Array.isArray(props.data) ? props.data : []
  originData.value.forEach(stripRowUiFields)
  finalColumns.value = normalizeColumns(props.columns)
  flattenTree(originData.value)
}

/**
 * 切换树形节点展开/收起
 * @param {Object} row - 行数据
 */
const toggleExpand = row => {
  const findAndToggle = items => {
    for (let item of items) {
      if (isSameRow(item, row) || (row.id != null && item.id === row.id)) {
        const meta = getRowMeta(item)
        if (meta) meta.expanded = !meta.expanded
        return true
      }
      if (item.children?.length && findAndToggle(item.children)) return true
    }
    return false
  }

  findAndToggle(originData.value)
  flattenTree(originData.value)
}

/** 表头高度，与 .table-rowh / .table-body padding-top 一致 */
const TABLE_HEADER_HEIGHT = 50
/** 虚拟列表上下多渲染行数，减轻边缘闪烁 */
const VIRTUAL_OVERSCAN = 2

/** 单行占位步长 = 行高 + 行间距（与 CSS margin-bottom 对齐） */
const rowStride = computed(() => props.rowHeight + props.rowGap)

/** 解析可视行数（:showTotalCount="true" 不能当作数字 1） */
const getVisibleRowCount = () => {
  const v = props.showTotalCount
  if (typeof v === "number" && v > 0) return Math.ceil(v)
  if (containerRef.value) {
    const available = containerRef.value.clientHeight - TABLE_HEADER_HEIGHT
    return Math.max(10, Math.ceil(available / rowStride.value) + 4)
  }
  return 15
}

/**
 * 计算可见数据（虚拟滚动核心逻辑）
 * 根据滚动位置计算应该渲染哪些行
 */
const computeVisibleData = () => {
  const stride = rowStride.value
  const total = flatData.value.length
  if (!total || stride <= 0) {
    visibleData.value = []
    offsetY.value = 0
    return
  }

  const visibleCount = getVisibleRowCount()
  let start = Math.floor(scrollTop.value / stride)
  const maxStart = Math.max(0, total - visibleCount)
  start = Math.min(Math.max(0, start), maxStart)

  const sliceStart = Math.max(0, start - VIRTUAL_OVERSCAN)
  const sliceEnd = Math.min(total, start + visibleCount + VIRTUAL_OVERSCAN)

  visibleData.value = flatData.value.slice(sliceStart, sliceEnd)
  offsetY.value = sliceStart * stride
}

let scrollRafId = null

/**
 * 处理滚动事件
 * 更新滚动位置并重新计算可见数据
 */
const handleScroll = () => {
  if (!containerRef.value) return
  if (scrollRafId != null) return
  scrollRafId = requestAnimationFrame(() => {
    scrollRafId = null
    if (!containerRef.value) return
    scrollTop.value = containerRef.value.scrollTop
    computeVisibleData()
  })
}

/**
 * 计算总高度
 * 用于设置滚动占位符的高度，启用滚动条
 */
const totalHeight = computed(() => flatData.value.length * rowStride.value)

/** 表格总宽度，保证表头与表体列对齐 */
const totalTableWidth = computed(() => {
  let width = props.showCheckbox ? 40 : 0
  finalColumns.value.forEach(col => {
    width += Number(col.columnWidth) || 120
  })
  return width
})

const placeholderStyle = computed(() => ({
  height: `${totalHeight.value}px`,
  width: `${totalTableWidth.value}px`,
}))

/** 表头/表体统一宽度，避免 min-width:100% 把表头撑得比列宽总和更宽 */
const tableContentWidthStyle = computed(() => ({
  "--table-content-width": `${totalTableWidth.value}px`,
}))

/** 数字 height 补 px，避免内联样式 height: 300 无效 */
const tableHeightStyle = computed(() => {
  const h = props.height
  if (h == null || h === "") return {}
  return { height: typeof h === "number" ? `${h}px` : h }
})

const bodyTransform = computed(() => `translate3d(0, ${Math.round(offsetY.value)}px, 0)`)

/**
 * 处理搜索（防抖）
 * 根据搜索条件过滤数据，支持树形结构的递归过滤
 */
const handleSearch = debounce(() => {
  let filtered = cloneDeep(props.data)
  const keys = Object.keys(searchMap.value).filter(k => searchMap.value[k])

  if (keys.length > 0) {
    const filterRecursive = items => {
      return items.filter(item => {
        const isMatch = keys.every(key =>
          item[key]
            ?.toString()
            .toLowerCase()
            .includes(searchMap.value[key].toLowerCase()),
        )

        // 如果有子节点，递归过滤子节点
        if (item.children?.length) {
          item.children = filterRecursive(item.children)
          return isMatch || item.children.length > 0
        }

        return isMatch
      })
    }
    filtered = filterRecursive(filtered)
    emit("filter-change", {
      filters: { ...filtered },
    })
  }

  originData.value = filtered
  flattenTree(originData.value)
}, 300)

/**
 * 处理单项选中
 * @param {Object} row - 行数据
 * @param {boolean} val - 选中状态
 */
const handleItemCheck = (row, val) => {
  const meta = getRowMeta(row)
  if (meta) meta.checked = val
  updateAllChecked()
  emit(
    "selection-change",
    flatData.value.filter(i => getRowChecked(i)),
  )
}

/**
 * 处理全选/取消全选
 * @param {boolean} val - 全选状态
 */
const handleAllCheck = val => {
  flatData.value.forEach(item => {
    const meta = getRowMeta(item)
    if (meta) meta.checked = val
  })
  updateAllChecked()
  emit("selection-change", val ? flatData.value.filter(i => getRowChecked(i)) : [])
}

/**
 * 更新全选状态
 * 根据当前选中情况更新全选和半选状态
 */
const updateAllChecked = () => {
  const checked = flatData.value.filter(i => getRowChecked(i))
  isIndeterminate.value = checked.length > 0 && checked.length < flatData.value.length
  allChecked.value = checked.length === flatData.value.length && flatData.value.length > 0
}

/**
 * 处理拖拽开始
 * @param {number} index - 拖拽源列索引
 * @param {DragEvent} event - 拖拽事件
 */
const handleDragStart = (index, event) => {
  dragSrcIndex = index
  event.dataTransfer.effectAllowed = "move"
  event.dataTransfer.setData("text/plain", index)
}

/**
 * 处理拖拽经过
 * @param {number} index - 目标列索引
 */
const handleDragOver = index => {}

/**
 * 处理拖拽进入
 * @param {number} index - 目标列索引
 */
const handleDragEnter = index => {
  dragOverIndex = index
}

/**
 * 处理放置（完成列拖拽排序）
 * @param {number} dropIndex - 放置位置索引
 */
const handleDrop = dropIndex => {
  if (dragSrcIndex === null || dragSrcIndex === dropIndex) return

  const newColumns = cloneDeep(finalColumns.value)
  const [movedItem] = newColumns.splice(dragSrcIndex, 1)
  newColumns.splice(dropIndex, 0, movedItem)
  finalColumns.value = newColumns

  emit("column-order-change", newColumns)
  dragSrcIndex = null
  dragOverIndex = null
}

/**
 * 处理拖拽结束
 * 清理拖拽状态
 */
const handleDragEnd = () => {
  dragSrcIndex = null
  dragOverIndex = null
}

/**
 * 开始调整列宽
 * @param {MouseEvent} e - 鼠标事件
 * @param {Object} column - 列配置对象
 */
const startResize = (e, column) => {
  e.preventDefault()
  document.body.style.cursor = "col-resize"
  resizingColumn = column
  startX = e.clientX
  startWidth = column.columnWidth || 120
  document.addEventListener("mousemove", onResizeMouseMove)
  document.addEventListener("mouseup", stopResize)
}

/**
 * 调整列宽时的鼠标移动处理
 * @param {MouseEvent} e - 鼠标事件
 */
const onResizeMouseMove = e => {
  if (!resizingColumn) return
  const newWidth = Math.max(80, startWidth + (e.clientX - startX))
  resizingColumn.columnWidth = newWidth

  if (resizingColumn.columnCode) {
    columnWidths.value[resizingColumn.columnCode] = newWidth
  }
}

/**
 * 停止调整列宽
 * 清理事件监听器和临时变量
 */
const stopResize = () => {
  document.body.style.cursor = ""
  resizingColumn = null
  document.removeEventListener("mousemove", onResizeMouseMove)
  document.removeEventListener("mouseup", stopResize)
}

/**
 * 更新表格布局
 * 同步表头和表体的滚动，设置窗口 resize 监听
 */
const updateTableLayout = () => {
  if (!containerRef.value) return
  computeVisibleData()
}

/**
 * 组件挂载时初始化
 * 初始化数据、计算可见区域、设置事件监听
 */
onMounted(() => {
  initData()
  computeVisibleData()

  nextTick(() => {
    if (containerRef.value) {
      containerRef.value.addEventListener("scroll", handleScroll, { passive: true })
    }
    updateTableLayout()

    // 初始化列宽缓存
    props.columns.forEach(column => {
      if (column.columnWidth) {
        const width =
          typeof column.columnWidth === "number"
            ? column.columnWidth
            : parseInt(column.columnWidth, 10)
        if (!isNaN(width)) {
          columnWidths.value[column.columnCode] = width
        }
      }
    })

    // 监听窗口大小变化，重新计算布局
    window.addEventListener(
      "resize",
      debounce(() => {
        updateTableLayout()
      }, 200),
    )
  })
})

/**
 * 组件卸载时清理
 * 移除事件监听器，防止内存泄漏
 */
onUnmounted(() => {
  document.removeEventListener("mousemove", onResizeMouseMove)
  document.removeEventListener("mouseup", stopResize)

  if (scrollRafId != null) {
    cancelAnimationFrame(scrollRafId)
    scrollRafId = null
  }

  if (containerRef.value) {
    containerRef.value.removeEventListener("scroll", handleScroll)
  }
})

/**
 * 监听数据变化（引用或长度变化时重建，避免编辑字段时 deep 触发重渲染丢焦点）
 */
watch(
  () => props.data,
  () => {
    initData()
  },
)

watch(
  () => props.data.length,
  () => {
    initData()
  },
)

/**
 * 监听列配置变化
 * 当 props.columns 变化时更新列配置
 */
watch(
  () => props.columns,
  () => {
    finalColumns.value = normalizeColumns(props.columns)
  },
  { deep: true },
)

/** 列 options 异步写入后需同步到 finalColumns（仅依赖 columns 引用变化时 deep 可能不及时） */
watch(
  () =>
    props.columns
      .map(c =>
        c.columnSort === "SELECT" ||
        c.columnSort === "DICT" ||
        c.columnSort === "TECHDICT"
          ? `${c.columnCode}:${c.options?.length ?? 0}`
          : c.columnCode,
      )
      .join("|"),
  () => {
    finalColumns.value = normalizeColumns(props.columns)
  },
)

watch(
  () => props.showSearchIcons,
  () => {
    finalColumns.value = normalizeColumns(props.columns)
  },
)

defineExpose({
  HighandleOpen,
  HiggetCondiName,
  clearSelection,
})
</script>

<style lang="scss" scoped>
/**
 * 表格容器样式
 * 相对定位，用于绝对定位的 loading 遮罩层
 */
.custom-table-container {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

/**
 * 表格主容器样式
 * 启用滚动功能，作为实际的滚动容器
 */
.custom-table {
  width: 100%;
  height: 100%;
  overflow: auto;
  position: relative;
}

/**
 * 表头区域样式
 * 使用 sticky 定位固定在顶部
 */
.table-header {
  display: block;
  position: sticky;
  top: 0;
  margin-bottom: 2px;
  flex: none;
  z-index: 50;
  width: var(--table-content-width, max-content);
  min-width: var(--table-content-width, max-content);
  max-width: var(--table-content-width, max-content);
}

.table-rowh {
  display: flex;
  width: var(--table-content-width, max-content);
  min-width: var(--table-content-width, max-content);
  max-width: var(--table-content-width, max-content);
  background-color: #3f444d;
  box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
    4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset, -4px -4px 10px 0px rgba(59, 68, 81, 0.5),
    6px 6px 10px 0px rgba(0, 0, 0, 0.5);
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
  height: 50px;
  color: #f4f4f4;
}

.header-cell {
  display: flex;
  align-items: center;
  position: relative;
  color: #fff;
  flex-shrink: 0;
  white-space: nowrap;
  font-weight: 600;
  cursor: move;
  user-select: none;
  height: 50px;
  box-sizing: border-box;
  overflow: visible;

  .header-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    height: 100%;
    padding: 0 12px;
    padding-right: 12px;
    box-sizing: border-box;

    .sort-icon {
      margin-right: 8px;
      cursor: pointer;
      color: #c0c4cc;
      transition: all 0.2s;
      display: flex;
      align-items: center;
      flex-shrink: 0;

      &:hover {
        color: #febf3b;
      }

      .el-icon {
        font-size: 16px;
      }
    }

    .search-master-icon img {
      width: 20px;
      height: 20px;
      display: block;
    }
  }

  .header-label {
    flex: 1;
    text-align: center;
    font-size: 16px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: #f4f4f4;
  }

  .filter-icon {
    cursor: pointer;
    margin-left: 8px;
    flex-shrink: 0;
    width: 18px;
    height: 18px;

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
      color: #febf3b;
    }
  }

  .icon-placeholder {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    visibility: hidden;
  }

  &:first-child {
    border-top-left-radius: 10px;
  }

  &:last-child {
    border-top-right-radius: 10px;
  }
}

/**
 * 表头搜索/筛选输入框（与 CustomTableE 一致）
 */
.filter-input-container {
  position: absolute;
  // top: 48px;
  right: 35px;
  width: 75%;
  padding: 4px;
  background: #fff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  border-radius: 4px;
  z-index: 100;
  border: 1px solid #e4e7ed;
}

.header-with-hint {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
}

/**
 * 列间分隔线（与 CustomTableE drag-hint-icon 一致）
 */
.drag-hint-icon {
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 1px;
  height: 16px;
  background: #3f444d;
  box-shadow: -1px 0 2px rgba(255, 255, 255, 0.3) inset,
    1px 0 2px rgba(0, 0, 0, 0.5) inset, -2px 0 4px rgba(59, 68, 81, 0.5),
    2px 0 4px rgba(0, 0, 0, 0.3);
  pointer-events: none;
  z-index: 1;
}

/**
 * 列宽调整手柄：透明热区，悬停不出现背景色
 */
.resize-handle {
  position: absolute;
  right: -3px;
  top: 0;
  bottom: 0;
  width: 6px;
  cursor: col-resize;
  z-index: 20;
  background: transparent;

  &:hover,
  &:active {
    background: transparent;
  }
}

/**
 * 复选框列样式
 * 使用 sticky 定位固定在左侧
 */
.checkbox-col {
  position: sticky;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #fcfefd;
  margin-bottom: 2px;
  box-shadow: 0px -2px 11px 0px rgba(0, 0, 0, 0.5) inset,
    0px 3px 30px 0px rgba(255, 255, 255, 0.5) inset, 0px 3px 6px -1px rgba(0, 0, 0, 0.2);
  flex-shrink: 0;
  width: 40px;
}

/**
 * 表格主体样式
 * 使用绝对定位，通过 transform 实现虚拟滚动
 */
.table-body {
  position: absolute;
  top: 0;
  left: 0;
  width: var(--table-content-width, max-content);
  min-width: var(--table-content-width, max-content);
  max-width: var(--table-content-width, max-content);
  padding-top: 50px;
  will-change: transform;

  // 自定义滚动条样式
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

  // 无数据提示样式
  .no-data {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100vw;
    height: 100vh;
    color: #999;
  }

  // 行容器样式
  .table-rows-container {
    position: relative;
  }

  // 数据行样式及各种状态
  .table-row {
    // 固定列悬停效果
    .table-cell.checkbox-col,
    .table-cell.fixed-left,
    .table-cell.fixed-right {
      &:hover {
        background-color: #92c6ea !important;
      }
    }

    // 行悬停效果
    &:hover {
      background-color: #92c6ea;
    }

    // 偶数行条纹样式
    &.row-stripe {
      background-color: #dfdfdf;
      .table-cell.checkbox-col,
      .table-cell.fixed-left,
      .table-cell.fixed-right {
        background-color: #dfdfdf;
      }

      &:hover {
        background-color: #92c6ea;
      }
    }

    // 当前选中行样式
    &.current-row {
      background-color: #469cd5 !important;
      color: #272f38;
      .table-cell.checkbox-col,
      .table-cell.fixed-left,
      .table-cell.fixed-right {
        background-color: #469cd5;
        color: #272f38;
      }
      .table-cell :deep(.el-input__inner),
      .table-cell :deep(.el-select__selected-item) {
        color: #000 !important;
        -webkit-text-fill-color: #000 !important;
      }
      &:hover {
        background-color: #469cd5;
      }

      td {
        background-color: transparent;
      }
    }

    // 选中行样式（复选框选中）
    &.row-selected {
      background-color: #2e83be;
      color: #ffffff;
      font-weight: 500;
      box-shadow: 0px -2px 11px 0px rgba(0, 0, 0, 0.65) inset,
        0px 3px 30px 0px rgba(46, 131, 190, 0.5) inset,
        0px 3px 6px -1px rgba(0, 0, 0, 0.3);
      .table-cell.checkbox-col,
      .table-cell.fixed-left,
      .table-cell.fixed-right {
        background-color: #2e83be;
        color: #ffffff;
      }
      .table-cell :deep(.el-input__inner),
      .table-cell :deep(.el-select__selected-item) {
        color: #000 !important;
        -webkit-text-fill-color: #000 !important;
      }
      &:hover {
        background-color: #2e83be;
      }
    }

    // 嵌套行样式（树形子节点）
    &.nested-row {
      padding-left: 0;
    }

    // 禁用行样式
    &.disabled {
      filter: grayscale(70%);
      opacity: 0.8;
      background-color: #f0f0f0;
      cursor: not-allowed;
    }

    // 同步时间黄色标记
    &.syncTimeY {
      background-color: rgb(246, 246, 205);
    }

    // 同步时间粉色标记
    &.syncTimeP {
      background-color: rgb(245, 206, 245);
    }

    // 同步时间灰色标记
    &.syncTimeG {
      background-color: rgb(138, 135, 138);
    }

    // 需求来源蓝色标记
    &.requirementSourceB {
      background-color: rgba(214, 175, 150, 0.8);
    }
  }
}

/**
 * 数据行基础样式
 * 圆角、阴影、过渡动画
 */
.table-row {
  display: flex;
  width: var(--table-content-width, max-content);
  min-width: var(--table-content-width, max-content);
  max-width: var(--table-content-width, max-content);
  height: v-bind('props.rowHeight + "px"');
  border-radius: 8px;
  background-color: #fcfefd;
  margin-bottom: 2px;
  box-shadow: 0px -2px 11px 0px rgba(0, 0, 0, 0.5) inset,
    0px 3px 30px 0px rgba(255, 255, 255, 0.5) inset, 0px 3px 6px -1px rgba(0, 0, 0, 0.2);
  color: #272f38;
  transition: background-color 0.2s ease;
  box-sizing: border-box;
}

/**
 * 单元格基础样式
 * 首尾列圆角处理
 */
.table-cell {
  color: #272f38;
  display: flex;
  align-items: center;
  padding: 0 12px;
  border-bottom: none;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  box-sizing: border-box;
  flex-shrink: 0;
  font-size: 16px;

  .cell-editor {
    width: 100%;
    min-width: 0;
    overflow: visible;
    white-space: normal;
  }

  :deep(.el-input),
  :deep(.el-select),
  :deep(.el-date-editor) {
    width: 100%;
    min-width: 0;
  }

  :deep(.no-border-input) {
    .el-input__wrapper {
      box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
        2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset !important;
      border: none !important;
      background-color: #f0f0f3;
      padding-left: 8px !important;
    }

    .el-input__inner {
      border: none !important;
      color: #000 !important;
      -webkit-text-fill-color: #000 !important;
      padding-left: 0 !important;
    }
  }

  :deep(.el-select) {
    .el-select__wrapper {
      padding-left: 8px !important;
    }

    .el-select__selected-item,
    .el-select__placeholder,
    .el-input__inner {
      color: #000 !important;
      -webkit-text-fill-color: #000 !important;
    }
  }

  :deep(.el-date-editor) {
    .el-input__wrapper {
      padding-left: 8px !important;
    }

    .el-input__inner {
      color: #000 !important;
      -webkit-text-fill-color: #000 !important;
      padding-left: 0 !important;
    }
  }

  :deep(.el-select__wrapper) {
    background-color: #f1f1f4 !important;
  }

  // 首列左圆角
  &:first-child {
    border-radius: 8px 0 0 8px;
  }

  // 末列右圆角
  &:last-child {
    border-radius: 0 8px 8px 0;
  }
}

/**
 * 固定列样式
 * 使用 sticky 定位，保持滚动时可见
 */
.fixed-left,
.fixed-right {
  position: sticky;
  background-color: #fcfefd;
  box-shadow: 0px -2px 11px 0px rgba(0, 0, 0, 0.5) inset,
    0px 3px 30px 0px rgba(255, 255, 255, 0.5) inset, 0px 3px 6px -1px rgba(0, 0, 0, 0.2);
  color: #272f38;
}

/**
 * 表头固定列样式
 */
.fixed-left_h,
.fixed-right_h {
  position: sticky;
  background-color: #3f444d;
  box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
    4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset, -4px -4px 10px 0px rgba(59, 68, 81, 0.5),
    6px 6px 10px 0px rgba(0, 0, 0, 0.5);
  height: 50px;
  color: #f4f4f4;
}

/**
 * 树形展开按钮样式
 */
.tree-expand {
  margin-right: 6px;
  cursor: pointer;
  color: #666;
  font-size: 12px;
}

.scroll-placeholder {
  min-width: var(--table-content-width, 100%);
}

/**
 * 表格滚动容器深层样式
 * 自定义滚动条样式和 scroll-padding
 */
:deep(.custom-table) {
  /* 隐藏滚动条但保持滚动功能 */
  scrollbar-width: none;
  scrollbar-color: rgba(0, 0, 0, 0.2) transparent;

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: rgba(0, 0, 0, 0.2);
    border-radius: 2px;

    &:hover {
      background-color: #4a4f58;
    }

    &:active {
      background-color: #555a63;
    }
  }

  &::-webkit-scrollbar-track {
    background-color: #272f38;
    border-radius: 4px;
  }

  /* 角落样式 */
  &::-webkit-scrollbar-corner {
    background-color: #272f38;
  }
}

/**
 * 表头横向滚动条样式
 */
:deep(.table-header) {
  scrollbar-width: thin;
  scrollbar-color: rgba(0, 0, 0, 0.2) transparent;

  &::-webkit-scrollbar {
    height: 8px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: rgba(0, 0, 0, 0.2);
    border-radius: 4px;

    &:hover {
      background-color: #4a4f58;
    }
  }

  &::-webkit-scrollbar-track {
    background-color: rgba(0, 0, 0, 0.2);
    border-radius: 4px;
  }
}

/**
 * 总条数显示样式
 * 固定在底部中央
 */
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
  z-index: 999999;

  .total-count {
    border-radius: 0px 0px 8px 8px;
    background: #fcfefd;
    line-height: 19px;
    font-size: 12px;
    color: #272f38;
    box-shadow: 0px -2px 11px 0px rgba(0, 0, 0, 0.5) inset,
      0px 3px 30px 0px rgba(255, 255, 255, 0.5) inset, 0px 3px 6px -1px rgba(0, 0, 0, 0.2);
    min-width: 66px;
    height: 17px;
    text-align: center;
  }
}

/**
 * 文本溢出样式
 * 单行省略号显示
 */
.cell-text-overflow {
  overflow: hidden;
  color: #272f38;
  text-overflow: ellipsis;
  white-space: nowrap;
  display: block;
  width: 100%;
}

/**
 * Loading 遮罩层样式
 * 半透明背景，模糊效果，居中显示
 */
.loading-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(255, 255, 255, 0.9);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  backdrop-filter: blur(2px);

  .loading-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
  }

  .loading-spinner {
    width: 40px;
    height: 40px;
    border: 4px solid #e4e7ed;
    border-top-color: #409eff;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  .loading-text {
    font-size: 14px;
    color: #606266;
    font-weight: 500;
  }
}

/**
 * 旋转动画
 * 用于 loading  spinner
 */
@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
