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
    <div class="custom-table" :style="{ height }" ref="containerRef">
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
            <!-- 排序图标容器：点击触发排序，显示升序/降序状态 -->
            <div class="title-container" @click.stop="handleSort(element)">
              <div v-if="element.sortable" class="sort-icons">
                <el-icon
                  :class="[
                    'arrow-up',
                    {
                      active:
                        sortProp === element.columnCode && sortOrder === 'ascending',
                    },
                  ]"
                >
                  <caret-top />
                </el-icon>
                <el-icon
                  :class="[
                    'arrow-down',
                    {
                      active:
                        sortProp === element.columnCode && sortOrder === 'descending',
                    },
                  ]"
                >
                  <caret-bottom />
                </el-icon>
              </div>
            </div>

            <!-- 列标题文本 -->
            <div draggable="true" class="title">{{ element.columnName }}</div>

            <!-- 搜索图标：点击切换搜索框显示/隐藏 -->
            <el-icon
              v-if="element.searchable"
              class="search-icon"
              @click.stop="toggleSearch(element.columnCode)"
            >
              <Search />
            </el-icon>
            <div v-else></div>

            <!-- 搜索输入框：仅在当前列激活搜索时显示 -->
            <div
              v-if="activeSearchProp === element.columnCode"
              class="header-search-popover"
            >
              <el-input
                v-model="searchMap[element.columnCode]"
                placeholder="搜索..."
                size="small"
                clearable
                @input="handleSearch"
                @click.stop
              />
            </div>

            <!-- 列宽调整手柄：鼠标拖动可调整列宽 -->
            <div
              class="resize-handle"
              @mousedown.stop="e => startResize(e, element)"
            ></div>
          </div>
        </div>
      </div>

      <!-- 滚动占位符：设置总高度以启用垂直滚动条 -->
      <div class="scroll-placeholder" :style="{ height: totalHeight + 'px' }"></div>

      <!-- 表格主体：使用虚拟滚动技术，仅渲染可见行以提升性能 -->
      <div
        class="table-body"
        ref="tableBody"
        @scroll="handleScroll"
        :style="{ transform: `translateY(${offsetY}px)` }"
      >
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
                { 'row-selected': isRowSelected(item) || item.checked },
                { 'row-stripe': rowIndex % 2 === 0 },
                { 'current-row': currentRow && currentRow.id === item.id },
                { 'nested-row': item.level > 0 },
                item.level ? `tree-level-${item.level}` : '',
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
                  :model-value="item.checked"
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
                  {{ item.expanded ? "▼" : "▶" }}
                </span>

                <!-- 文本溢出提示：当内容超出单元格宽度时显示 tooltip -->
                <el-tooltip
                  v-if="
                    col.showOverflowTooltip &&
                    isTextOverflow(col.columnCode, item[col.columnCode])
                  "
                  :content="String(item[col.columnCode] ?? '')"
                  placement="top"
                  effect="light"
                  :disabled="!col.showOverflowTooltip"
                >
                  <slot
                    v-if="$slots[col.columnCode]"
                    :name="col.columnCode"
                    :row="item"
                  ></slot>
                  <span v-else class="cell-text-overflow">{{
                    item[col.columnCode]
                  }}</span>
                </el-tooltip>

                <!-- 正常显示内容：支持自定义插槽 -->
                <template v-else>
                  <slot
                    v-if="$slots[col.columnCode]"
                    :name="col.columnCode"
                    :row="item"
                  ></slot>
                  <span v-else>{{ item[col.columnCode] }}</span>
                </template>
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
      :searchkey="tablekey"
      :options="options"
    ></AdvancedSearch>
  </div>
</template>

<script setup>
import {
  ref,
  computed,
  onMounted,
  onUnmounted,
  onBeforeMount,
  watch,
  nextTick,
} from "vue"
import cloneDeep from "lodash-es/cloneDeep"
import debounce from "lodash-es/debounce"
import AdvancedSearch from "@/components/AdvancedSearch/index.vue"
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
  /** 表格数据源（支持树形结构） */
  data: { type: Array, default: () => [] },
  /** 列配置数组 */
  columns: { type: Array, default: () => [] },
  /** 每行高度（像素），用于虚拟滚动计算 */
  rowHeight: { type: Number, default: 48 },
  /** 可视区域内显示的行数，影响性能 */
  showTotalCount: { type: Number, default: 15 },
  /** 是否显示复选框列 */
  showCheckbox: { type: Boolean, default: false },
  /** 树形结构的标识字段名 */
  treeProp: { type: String, default: "name" },
  /** 表格高度，支持字符串（如 '720px'）或数字 */
  height: {
    type: [String, Number],
    default: "720px",
  },
})

/**
 * 组件事件定义
 * @event HigadvancedSearch - 高级搜索
 * @event selection-change - 选中项变化时触发
 * @event column-order-change - 列顺序变化时触发
 * @event load-more - 加载更多数据时触发
 * @event sort-change - 排序变化时触发
 * @event row-click - 行点击时触发
 * @event cell-click - 单元格点击时触发
 * @event filter-change - 筛选条件变化时触发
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

/**
 * 组件挂载前：设置加载状态
 */
onBeforeMount(() => {
  props.loading = true
})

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
 * 获取行的唯一键
 * @param {Object} row - 行数据
 * @returns {string|number} 行的唯一标识
 */
const getRowKey = row => {
  // 如果row没有定义或为null，返回一个默认值防止出错
  if (!row) return "undefined_row"

  // 优先使用rowKey属性指定的字段
  const keyValue = row[props.rowKey]

  // 如果指定的字段存在值，则使用该值
  if (keyValue !== undefined && keyValue !== null) {
    return keyValue
  }

  // 如果指定字段没有值但有id字段，则使用id
  if (row.id !== undefined && row.id !== null) {
    return row.id
  }

  // 最后的兜底，返回整个对象的字符串表示（不推荐，但作为后备方案）
  console.warn("Row is missing both rowKey and id fields, using object reference as key")
  return JSON.stringify(row)
}

/**
 * 判断行是否被选中
 * @param {Object} row - 行数据
 * @returns {boolean} 是否被选中
 */
const isRowSelected = row => {
  // 只检查 id 字段，不再检查 userId
  if (row.id !== undefined) {
    return selectedRows.value.some(selectedRow => selectedRow.id === row.id)
  } else {
    // 在没有id字段时，使用对象引用比较（不太理想但可作为后备）
    return selectedRows.value.includes(row)
  }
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
  // 设置当前选中行
  currentRow.value = row

  // 触发row-click事件，将行数据和索引传递给父组件
  console.log("当前选中行：", rowIndex, row, "111111111111111")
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
    const row = { ...item }
    row.level = level
    row.parent = parent
    if (typeof row.expanded === "undefined") row.expanded = false
    result.push(row)

    // 如果节点已展开且有子节点，递归处理子节点
    if (row.children?.length && row.expanded) {
      result.push(...flattenTree(row.children, level + 1, row))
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
  const align = col.align || "center"
  let style = {
    width: width + "px",
    justifyContent:
      align === "left"
        ? "space-between"
        : align === "right"
        ? "flex-end"
        : "space-between",
  }

  // 计算左侧固定列的偏移量
  if (col.fixed === "left") {
    let leftOffset = props.showCheckbox ? 40 : 0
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
    justifyContent:
      align === "left" ? "flex-start" : align === "right" ? "flex-end" : "center",
  }

  // 第一列且未固定时，根据层级添加左边距（树形缩进）
  if (index === 0 && !col.fixed) {
    style.paddingLeft = item.level * 20 + "px"
  }

  // 计算左侧固定列的偏移量
  if (col.fixed === "left") {
    let leftOffset = props.showCheckbox ? 40 : 0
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
  originData.value = cloneDeep(props.data)
  finalColumns.value = cloneDeep(props.columns).map(col => ({
    ...col,
    width: col.columnWidth || 120,
  }))
  flattenTree(originData.value)
}

/**
 * 切换树形节点展开/收起
 * @param {Object} row - 行数据
 */
const toggleExpand = row => {
  const findAndToggle = items => {
    for (let item of items) {
      if (item.id === row.id) {
        item.expanded = !item.expanded
        return true
      }
      if (item.children?.length && findAndToggle(item.children)) return true
    }
    return false
  }

  findAndToggle(originData.value)
  flattenTree(originData.value)
}

/**
 * 计算可见数据（虚拟滚动核心逻辑）
 * 根据滚动位置计算应该渲染哪些行
 */
const computeVisibleData = () => {
  const start = Math.floor(scrollTop.value / props.rowHeight)
  const end = start + props.showTotalCount
  visibleData.value = flatData.value.slice(start, end)
  offsetY.value = start * props.rowHeight
}

/**
 * 处理滚动事件
 * 更新滚动位置并重新计算可见数据
 */
const handleScroll = () => {
  scrollTop.value = containerRef.value.scrollTop
  computeVisibleData()
}

/**
 * 计算总高度
 * 用于设置滚动占位符的高度，启用滚动条
 */
const totalHeight = computed(() => flatData.value.length * props.rowHeight)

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
  row.checked = val
  updateAllChecked()
  emit(
    "selection-change",
    flatData.value.filter(i => i.checked),
  )
}

/**
 * 处理全选/取消全选
 * @param {boolean} val - 全选状态
 */
const handleAllCheck = val => {
  flatData.value.forEach(item => (item.checked = val))
  updateAllChecked()
  emit("selection-change", val ? flatData.value : [])
}

/**
 * 更新全选状态
 * 根据当前选中情况更新全选和半选状态
 */
const updateAllChecked = () => {
  const checked = flatData.value.filter(i => i.checked)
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
  if (tableBody.value && tableHeader.value && containerRef.value) {
    const tableWidth = containerRef.value.offsetWidth

    // 同步表头和表体的水平滚动
    containerRef.value.addEventListener("scroll", handleScroll)
  }
}

/**
 * 组件挂载时初始化
 * 初始化数据、计算可见区域、设置事件监听
 */
onMounted(() => {
  initData()
  computeVisibleData()

  nextTick(() => {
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

  if (containerRef.value) {
    containerRef.value.removeEventListener("scroll", handleScroll)
  }
})

/**
 * 监听数据变化
 * 当 props.data 变化时重新初始化数据
 */
watch(
  () => props.data,
  () => {
    initData()
  },
  { deep: true },
)

/**
 * 监听列配置变化
 * 当 props.columns 变化时更新列配置
 */
watch(
  () => props.columns,
  () => {
    finalColumns.value = cloneDeep(props.columns).map(col => ({
      ...col,
      width: col.columnWidth || 120,
    }))
  },
  { deep: true },
)

defineExpose({
  HighandleOpen,
  HiggetCondiName,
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
  display: table-header-group;
  vertical-align: middle;
  unicode-bidi: isolate;
  border-color: inherit;
  position: sticky;
  top: 0;
  margin-bottom: 2px;
  flex: none;
  z-index: 50;
}

/**
 * 表头行样式
 * 深色背景，圆角，阴影效果
 */
.table-rowh {
  display: flex;
  width: max-content;
  background-color: #3f444d;
  box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
    4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset, -4px -4px 10px 0px rgba(59, 68, 81, 0.5),
    6px 6px 10px 0px rgba(0, 0, 0, 0.5);
  border-top-left-radius: 18px;
  border-top-right-radius: 18px;
  height: 50px;
  color: #f4f4f4;
}

/**
 * 表头单元格样式
 * 支持拖拽、固定列、首尾列特殊样式
 */
.header-cell {
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
  color: #fff;
  flex-shrink: 0;
  white-space: nowrap;
  font-weight: 600;
  cursor: move;
  user-select: none;
  padding: 0 12px;
  height: 50px;

  // 首列圆角样式
  &:first-child {
    /* background-color: #3F444D;
    box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset, 4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset, -4px -4px 10px 0px rgba(59, 68, 81, 0.5), 6px 6px 10px 0px rgba(0, 0, 0, 0.5);*/
    border-top-left-radius: 18px;
  }

  // 末列圆角样式
  &:last-child {
    /* background-color: #3F444D;
    box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset, 4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset, -4px -4px 10px 0px rgba(59, 68, 81, 0.5), 6px 6px 10px 0px rgba(0, 0, 0, 0.5);*/
    border-top-right-radius: 18px;
  }
}

/**
 * 搜索图标样式
 */
.search-icon {
  margin-left: 8px;
  cursor: pointer;
  font-size: 16px;
  color: #ccc;
  transition: color 0.2s;
}

.search-icon:hover {
  color: #409eff;
}

/**
 * 表头搜索框弹出层样式
 */
.header-search-popover {
  position: absolute;
  top: 48px;
  right: 0;
  width: 180px;
  padding: 8px;
  background: #fff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  border-radius: 4px;
  z-index: 100;
  border: 1px solid #e4e7ed;
}

/**
 * 复选框列样式
 * 使用 sticky 定位固定在左侧
 */
.checkbox-col {
  position: sticky;
  display: flex;
  justify-content: center;
  background-color: #fcfefd;
  margin-bottom: 2px;
  box-shadow: 0px -2px 11px 0px rgba(0, 0, 0, 0.5) inset,
    0px 3px 30px 0px rgba(255, 255, 255, 0.5) inset, 0px 3px 6px -1px rgba(0, 0, 0, 0.2);
  width: 40px;
  flex-shrink: 0;
}

/**
 * 表格主体样式
 * 使用绝对定位，通过 transform 实现虚拟滚动
 */
.table-body {
  position: absolute;
  top: 0;
  left: 0;
  width: max-content;
  padding-top: 50px;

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
  width: 100%;
  height: v-bind('props.rowHeight + "px"');
  border-radius: 8px;
  background-color: #fcfefd;
  margin-bottom: 2px;
  box-shadow: 0px -2px 11px 0px rgba(0, 0, 0, 0.5) inset,
    0px 3px 30px 0px rgba(255, 255, 255, 0.5) inset, 0px 3px 6px -1px rgba(0, 0, 0, 0.2);
  color: #272f38;
  transition: background-color 0.2s ease;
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

/**
 * 列宽调整手柄样式
 */
.resize-handle {
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  width: 8px;
  cursor: col-resize;
}

.resize-handle:hover {
  background-color: rgba(245, 154, 35, 0.4);
}

.resize-handle::before {
  content: "";
  position: absolute;
  top: 30%;
  bottom: 30%;
  left: 3px;
  width: 2px;
  background-color: rgba(255, 255, 255, 0.4);
}

/**
 * 拖拽手柄样式（已注释）
 */
.drag-handle {
  margin-right: 6px;
  cursor: move;
  color: #ccc;
}

/**
 * 滚动占位符样式
 */
.scroll-placeholder {
  width: 100%;
}

/**
 * 排序图标容器样式
 */
.title-container {
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
}

/**
 * 排序图标样式
 */
.sort-icons {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-left: 4px;
}

.sort-icons .el-icon {
  font-size: 10px;
  color: #666;
  transition: color 0.2s;
  line-height: 0.6;
}

.sort-icons .el-icon.active {
  color: #febf3b;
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
