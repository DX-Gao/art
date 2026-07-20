<template>
  <div class="custom-table-container" ref="tableContainer">
    <div v-if="loading" class="loading-overlay">
      <div class="loading-content">
        <div class="loading-spinner"></div>
        <span class="loading-text">{{ loadingText }}</span>
      </div>
    </div>

    <div class="custom-table" :style="{ height }" ref="containerRef">
      <div class="table-header" ref="tableHeader">
        <div class="table-rowh">
          <div v-if="showIndex" class="header-cell index-col" :style="auxColumnStyle()">
            <span class="header-label">序</span>
          </div>

          <div
            v-if="showSelectionColumn"
            class="header-cell checkbox-col"
            :style="{
              left: getAuxLeftOffset(showIndex ? 1 : 0) + 'px',
              zIndex: 3,
              ...auxColumnStyle(),
            }"
          >
            <el-checkbox
              v-model="allChecked"
              :indeterminate="isIndeterminate"
              @change="handleAllCheck"
            />
          </div>

          <div
            v-if="showSearchIcons"
            class="header-cell search-toggle-col"
            :style="auxColumnStyle()"
          >
            <img
              v-if="searchIcon"
              style="width: 20px; cursor: pointer"
              src="@/assets/left_icons/search_activ.svg"
              @click="searchIcon = false"
            />
            <img
              v-else
              style="width: 20px; cursor: pointer"
              src="@/assets/left_icons/search.svg"
              @click="searchIcon = true"
            />
          </div>

          <div
            v-if="showExpandColumn"
            class="header-cell expand-col"
            :style="auxColumnStyle()"
          ></div>

          <div
            v-for="(element, index) in internalColumns"
            :key="element.columnCode || index"
            class="header-cell"
            :class="{
              dragging: dragSrcIndex === index,
              'fixed-left_h': getColumnFixed(element) === 'left',
              'fixed-right_h': getColumnFixed(element) === 'right',
            }"
            :style="getColumnStyle(element, index)"
            @dragstart="handleDragStart(index, $event)"
            @dragover.prevent="handleDragOver(index)"
            @dragenter.prevent="handleDragEnter(index)"
            @drop="handleDrop(index)"
            @dragend="handleDragEnd"
          >
            <div class="header-content">
              <span
                v-if="element.sortable"
                class="sort-icon"
                @click.stop="handleSortClick(element.columnCode)"
              >
                <el-icon v-if="sortState[element.columnCode] === 'ascending'"
                  ><SortUp
                /></el-icon>
                <el-icon v-else-if="sortState[element.columnCode] === 'descending'"
                  ><SortDown
                /></el-icon>
                <el-icon v-else><Sort /></el-icon>
              </span>

              <div
                draggable="true"
                class="header-label"
                @click.stop="handleHeaderLabelClick(element, index)"
              >
                {{ element.columnName }}
              </div>

              <div
                v-if="element.filterable && searchIcon"
                class="filter-icon"
                @click.stop="toggleFilterInput(element.columnCode)"
              >
                <i class="icon-filter"></i>
              </div>
              <span v-else class="icon-placeholder"></span>
            </div>

            <div
              v-if="activeFilterProp === element.columnCode && element.filterable"
              class="filter-input-container"
            >
              <el-input
                v-model="filters[element.columnCode]"
                placeholder="输入筛选值"
                size="small"
                clearable
                @change="handleFilterChange(element.columnCode)"
                @click.stop
              />
            </div>

            <div
              class="resize-handle"
              @mousedown.stop="e => startResize(e, element)"
            ></div>
          </div>
        </div>
      </div>

      <div class="scroll-placeholder" :style="placeholderStyle"></div>

      <div class="table-body" ref="tableBody" :style="{ transform: bodyTransform }">
        <div v-if="visibleData.length === 0 && !loading" class="no-data">
          <span>暂无数据</span>
        </div>

        <div class="table-rows-container">
          <template v-for="(item, rowIndex) in visibleData" :key="getRowKey(item)">
            <div
              :class="getRowClassList(item, rowIndex)"
              @click="handleRowClick(item, rowIndex)"
            >
              <div
                v-if="showIndex"
                class="table-cell index-col"
                :style="auxColumnStyle()"
              >
                {{ getDisplayIndex(item, rowIndex) }}
              </div>

              <div
                v-if="showSelectionColumn"
                class="table-cell checkbox-col"
                :style="{
                  left: getAuxLeftOffset(showIndex ? 1 : 0) + 'px',
                  zIndex: 2,
                  ...auxColumnStyle(),
                }"
              >
                <el-checkbox
                  :model-value="item.checked"
                  :disabled="!selectable(item, rowIndex)"
                  @change="val => handleItemCheck(item, val)"
                />
              </div>

              <div
                v-if="showSearchIcons"
                class="table-cell search-toggle-col"
                :style="auxColumnStyle()"
              ></div>

              <div
                v-if="showExpandColumn"
                class="table-cell expand-col"
                :style="auxColumnStyle()"
                @click.stop
              >
                <span
                  class="tree-expand expand-toggle"
                  @click.stop="toggleRowExpand(item)"
                >
                  {{ isRowExpanded(item) ? "▼" : "▶" }}
                </span>
              </div>

              <div
                v-for="(col, colIndex) in internalColumns"
                :key="col.columnCode"
                class="table-cell"
                :class="{
                  'fixed-left': getColumnFixed(col) === 'left',
                  'fixed-right': getColumnFixed(col) === 'right',
                  'tree-first-cell': colIndex === 0 && isTreeTable,
                }"
                :style="getCellStyle(col, colIndex, item)"
                @click="handleCellClick(item, col, $event, rowIndex)"
              >
                <span
                  v-if="colIndex === 0 && hasTreeChildren(item)"
                  class="tree-expand"
                  @click.stop="toggleTreeRowExpansion(item)"
                >
                  {{ isTreeRowExpanded(item) ? "▼" : "▶" }}
                </span>
                <span
                  v-else-if="colIndex === 0 && isTreeTable && item.level > 0"
                  class="tree-expand tree-expand-placeholder"
                ></span>

                <slot
                  v-if="col.slot && $slots[col.slot]"
                  :name="col.slot"
                  :row="item"
                  :column="col"
                  :$index="rowIndex"
                ></slot>

                <slot
                  v-else-if="$slots[col.columnCode]"
                  :name="col.columnCode"
                  :row="item"
                  :column="col"
                  :$index="rowIndex"
                ></slot>

                <slot
                  v-else-if="$slots.column"
                  name="column"
                  :row="item"
                  :column="col"
                  :$index="rowIndex"
                >
                  <div :class="getCellAlignmentClass(col)">
                    {{ item[col.columnCode] }}
                  </div>
                </slot>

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

            <div
              v-if="showExpandColumn && isRowExpanded(item)"
              class="table-expand-row"
              :style="{ width: totalTableWidth + 'px' }"
            >
              <slot name="expand" :row="item" :$index="rowIndex"></slot>
            </div>
          </template>
        </div>
      </div>
    </div>

    <div v-if="showTotalCount !== false" class="total-count-container">
      <div class="total-count">N: {{ originData.length }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted, watch, nextTick } from "vue"
import cloneDeep from "lodash-es/cloneDeep"
import debounce from "lodash-es/debounce"
import { Sort, SortUp, SortDown } from "@element-plus/icons-vue"
import {
  getStoredColumns,
  saveColumns,
  applyColumnOrder,
} from "@/utils/tableColumnManager"
import { saveColumnList } from "@/api/demo.js"

const AUX_COL_WIDTH = 50
const DEFAULT_COLUMN_MIN_WIDTH = 150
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

const props = defineProps({
  loading: { type: Boolean, default: false },
  loadingText: { type: String, default: "加载中..." },
  tableKey: { type: String, required: true },
  data: { type: Array, default: () => [] },
  columns: { type: Array, default: () => [] },
  rowHeight: { type: Number, default: 54 },
  showTotalCount: { type: [Number, Boolean], default: 15 },
  showSelectionColumn: { type: Boolean, default: false },
  showSelection: { type: Boolean, default: undefined },
  showIndex: { type: Boolean, default: false },
  showSearchIcons: { type: Boolean, default: false },
  showExpandColumn: { type: Boolean, default: false },
  expandKeys: { type: Array, default: () => [] },
  treeProp: { type: String, default: "name" },
  treeProps: { type: Object, default: () => ({ children: "children" }) },
  rowKey: { type: [String, Function], default: "id" },
  height: { type: [String, Number], default: "720px" },
  editable: { type: Boolean, default: false },
  loadMoreData: { type: Boolean, default: false },
  selectable: { type: Function, default: () => true },
  tableRowClassName: { type: Function, default: null },
})

const emit = defineEmits([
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
  "handleHeaderClick",
  "expand-change",
])

const currentRow = ref(null)
const containerRef = ref(null)
const tableHeader = ref(null)
const tableBody = ref(null)
const internalColumns = ref([])
const originData = ref([])
const flatData = ref([])
const offsetY = ref(0)
const scrollTop = ref(0)
const visibleData = ref([])
const allChecked = ref(false)
const isIndeterminate = ref(false)
const columnWidths = ref({})
const activeFilterProp = ref(null)
const sortState = reactive({})
const currentSortProp = ref(null)
const currentSortOrder = ref(null)
const filters = reactive({})
const searchIcon = ref(false)
const selectedRows = ref([])
const expandedRows = ref(new Set())

let resizingColumn = null
let startX = 0
let startWidth = 0
let dragSrcIndex = null
let dragOverIndex = null
let rowUidSeed = 0

const showSelectionColumn = computed(() => {
  if (props.showSelection !== undefined) return props.showSelection
  return props.showSelectionColumn
})

const treeChildrenKey = computed(() => props.treeProps?.children || "children")

const isTreeTable = computed(() => {
  if (!Array.isArray(props.data)) return false
  return props.data.some(item => {
    const children = item?.[treeChildrenKey.value]
    return Array.isArray(children) && children.length > 0
  })
})

const visibleRowCount = computed(() => {
  if (props.showTotalCount === false) return 20
  if (typeof props.showTotalCount === "number") return props.showTotalCount
  return 15
})

const mapColumns = columns => {
  return cloneDeep(columns)
    .filter(col => col.columnState !== 0 && col.columnState !== "0")
    .sort((a, b) => (a.columnOrderBy || 0) - (b.columnOrderBy || 0))
    .map(col => ({
      ...col,
      filterable:
        col.filterable ?? (col.columnIsQuery === 1 || col.columnIsQuery === "1"),
      sortable: col.sortable ?? (col.columnIsOrdery === 1 || col.columnIsOrdery === "1"),
    }))
}

const getColumnWidthValue = col => {
  if (col.columnWidth == null || col.columnWidth === "") return null
  const width =
    typeof col.columnWidth === "number" ? col.columnWidth : parseInt(col.columnWidth, 10)
  return isNaN(width) ? null : width
}

const getEffectiveColumnWidth = col =>
  getColumnWidthValue(col) ?? DEFAULT_COLUMN_MIN_WIDTH

const buildColumnWidthStyle = col => {
  const width = getColumnWidthValue(col)
  if (width != null) {
    return {
      width: `${width}px`,
      minWidth: `${width}px`,
      maxWidth: `${width}px`,
      flex: `0 0 ${width}px`,
    }
  }
  return {
    minWidth: `${DEFAULT_COLUMN_MIN_WIDTH}px`,
    flex: "1 1 0",
    width: "auto",
  }
}

const getColumnFixed = col => {
  if (col.columnStatic && col.columnStatic !== "none") return col.columnStatic
  return col.fixed || false
}

const auxColumnStyle = (width = AUX_COL_WIDTH) => ({
  width: `${width}px`,
  minWidth: `${width}px`,
  maxWidth: `${width}px`,
  flex: `0 0 ${width}px`,
})

const getAuxLeftOffset = auxIndex => auxIndex * AUX_COL_WIDTH

const getLeftAuxWidth = () => {
  let width = 0
  if (props.showIndex) width += AUX_COL_WIDTH
  if (showSelectionColumn.value) width += AUX_COL_WIDTH
  if (props.showSearchIcons) width += AUX_COL_WIDTH
  if (props.showExpandColumn) width += AUX_COL_WIDTH
  return width
}

const hasTreeChildren = row => {
  if (!row) return false
  const children = row[treeChildrenKey.value]
  return Array.isArray(children) && children.length > 0
}

const normalizeRowKey = row => String(getRowKey(row))

const isTreeRowExpanded = row => {
  if (!row) return false
  return expandedRows.value.has(normalizeRowKey(row))
}

const toggleTreeRowExpansion = row => {
  if (!row || !hasTreeChildren(row)) return

  const rowKey = normalizeRowKey(row)
  const nextExpanded = !expandedRows.value.has(rowKey)
  const nextExpandedRows = new Set(expandedRows.value)
  if (nextExpanded) nextExpandedRows.add(rowKey)
  else nextExpandedRows.delete(rowKey)
  expandedRows.value = nextExpandedRows

  flattenTree(originData.value)
  emit("expand-change", row, nextExpanded)
}

const getColumnAlign = column => {
  if (column.align && ["left", "center", "right"].includes(column.align))
    return column.align
  return "left"
}

const getCellAlignmentClass = column => {
  const align = getColumnAlign(column)
  return {
    "cell-content": true,
    "cell-left": align === "left",
    "cell-center": align === "center",
    "cell-right": align === "right",
  }
}

const getRowClassList = (item, rowIndex) => {
  const classes = [
    "table-row",
    { "row-selected": isRowSelected(item) || item.checked },
    { "row-stripe": rowIndex % 2 === 0 },
    { "current-row": isSameRow(currentRow.value, item) },
    { "nested-row": item.level > 0 },
    item.level ? `tree-level-${item.level}` : "",
  ]
  if (props.tableRowClassName) {
    const customClass = props.tableRowClassName({ row: item, rowIndex })
    if (customClass) classes.push(customClass)
  }
  return classes
}

const getDisplayIndex = (item, rowIndex) => {
  const globalIndex = flatData.value.findIndex(row => isSameRow(row, item))
  return globalIndex >= 0 ? globalIndex + 1 : rowIndex + 1
}

const isRowExpanded = row => {
  const key = getRowKey(row)
  return props.expandKeys.includes(key) || props.expandKeys.includes(row.id)
}

const toggleRowExpand = row => {
  emit("expand-change", row, !isRowExpanded(row))
}

const handleHeaderLabelClick = (element, index) => {
  emit("handleHeaderClick", { label: element.columnName, no: index + 1, column: element })
}

const applyFilters = rows => {
  const filterEntries = Object.entries(filters).filter(
    ([, value]) => value !== null && value !== undefined && value !== "",
  )
  if (!filterEntries.length) return rows

  return rows.filter(row =>
    filterEntries.every(([prop, value]) => {
      const column = internalColumns.value.find(col => col.columnCode === prop)
      if (column?.filterMethod) return column.filterMethod(value, row)
      return (
        row[prop] === value ||
        (typeof row[prop] === "string" && row[prop].includes(value)) ||
        (typeof value === "string" && String(row[prop] ?? "").includes(value))
      )
    }),
  )
}

const applySortToRows = rows => {
  if (!currentSortProp.value || !currentSortOrder.value) return rows
  return [...rows].sort((a, b) => {
    const valueA = a[currentSortProp.value]
    const valueB = b[currentSortProp.value]
    if (typeof valueA === "string" && typeof valueB === "string") {
      return currentSortOrder.value === "ascending"
        ? valueA.localeCompare(valueB)
        : valueB.localeCompare(valueA)
    }
    if (typeof valueA === "number" && typeof valueB === "number") {
      return currentSortOrder.value === "ascending" ? valueA - valueB : valueB - valueA
    }
    return 0
  })
}

const getProcessedData = () => applySortToRows(applyFilters(cloneDeep(props.data)))

const initColumns = (columns = props.columns) => {
  const mapped = mapColumns(columns)
  if (props.tableKey) {
    const storedColumns = getStoredColumns(props.tableKey)
    internalColumns.value = storedColumns?.length
      ? applyColumnOrder(mapped, storedColumns)
      : mapped
    emit("column-order-change", internalColumns.value)
  } else {
    internalColumns.value = mapped
  }
}

const saveColumnOrder = () => {
  saveColumns(props.tableKey, internalColumns.value)
  saveColumn()
}

const saveColumn = async () => {
  const data = JSON.parse(
    JSON.stringify(
      internalColumns.value.map((col, index) => {
        col.columnOrderBy = index + 1
        return col
      }),
    ),
  )
  const res = await saveColumnList({ vdSysColumnUserinfoDto: data })
  if (res.code !== 200) console.error(res.message)
}

const toggleFilterInput = prop => {
  if (activeFilterProp.value === prop) activeFilterProp.value = null
  else {
    activeFilterProp.value = prop
    if (!filters[prop]) filters[prop] = ""
    nextTick(() => document.querySelector(".filter-input-container input")?.focus())
  }
}

const handleFilterChange = prop => {
  emit("filter-change", { filters: { ...filters }, prop, value: filters[prop] })
  initData()
}

const handleSortClick = prop => {
  if (currentSortProp.value !== prop) {
    Object.keys(sortState).forEach(key => {
      if (key !== prop) sortState[key] = null
    })
    currentSortProp.value = prop
  }

  if (!sortState[prop]) sortState[prop] = "ascending"
  else if (sortState[prop] === "ascending") sortState[prop] = "descending"
  else sortState[prop] = null

  currentSortOrder.value = sortState[prop]
  emit("sort-change", { prop, order: sortState[prop] })
  initData()
}

const isEditableColumn = col =>
  props.editable && EDITABLE_COLUMN_SORTS.includes(col.columnSort)

const handleCellValueChange = (value, row, column) =>
  emit("cell-change", value, row, column)
const handleSelectVisibleChange = (visible, row, column) =>
  emit("select-visible-change", visible, row, column)

const clearSelection = () => {
  selectedRows.value = []
  flatData.value.forEach(item => {
    item.checked = false
  })
  allChecked.value = false
  isIndeterminate.value = false
  currentRow.value = null
}

const isTextOverflow = (columnCode, value) => {
  if (!value && value !== 0) return false
  return String(value).length > 10
}

const resolveRowKeyValue = row => {
  if (typeof props.rowKey === "function") return props.rowKey(row)
  return row?.[props.rowKey]
}

const isSameRow = (a, b) => {
  if (!a || !b) return false
  if (a === b) return true

  const keyA = resolveRowKeyValue(a)
  const keyB = resolveRowKeyValue(b)
  if (keyA !== undefined && keyA !== null && keyB !== undefined && keyB !== null) {
    return keyA === keyB
  }

  if (a.id !== undefined && a.id !== null && b.id !== undefined && b.id !== null) {
    return a.id === b.id
  }

  return false
}

const getRowKey = row => {
  if (!row) return "undefined_row"

  const keyValue = resolveRowKeyValue(row)
  if (keyValue !== undefined && keyValue !== null && keyValue !== "") return keyValue

  if (row.id !== undefined && row.id !== null) return row.id
  if (row.__rowUid != null) return row.__rowUid

  row.__rowUid = `__uid_${++rowUidSeed}`
  return row.__rowUid
}

const isRowSelected = row =>
  selectedRows.value.some(selectedRow => isSameRow(selectedRow, row))

const handleRowClick = (row, rowIndex) => {
  currentRow.value = row
  emit("row-click", row, rowIndex)
}

const handleCellClick = (row, column, event, rowIndex) => {
  currentRow.value = row
  emit("cell-click", { row, column, event, rowIndex })
}

const flattenTree = (list, level = 0, parentItem = null) => {
  const result = []
  if (!Array.isArray(list)) return result

  list.forEach(item => {
    if (item.__rowUid == null) {
      const keyValue = resolveRowKeyValue(item)
      if (
        (keyValue === undefined || keyValue === null || keyValue === "") &&
        (item.id === undefined || item.id === null)
      ) {
        item.__rowUid = `__uid_${++rowUidSeed}`
      }
    }

    const row = { ...item }
    if (row.__rowUid == null) row.__rowUid = item.__rowUid
    row.level = level
    row.parent = parentItem

    if (
      !isTreeTable.value ||
      level === 0 ||
      (parentItem && isTreeRowExpanded(parentItem))
    ) {
      result.push(row)
    }

    const children = item[treeChildrenKey.value]
    if (
      Array.isArray(children) &&
      children.length > 0 &&
      (!isTreeTable.value || isTreeRowExpanded(item))
    ) {
      result.push(...flattenTree(children, level + 1, item))
    }
  })

  flatData.value = result
  computeVisibleData()
  updateAllChecked()
  return result
}

const getColumnStyle = (col, index) => {
  const style = buildColumnWidthStyle(col)

  if (getColumnFixed(col) === "left") {
    let leftOffset = getLeftAuxWidth()
    for (let i = 0; i < index; i++) {
      if (getColumnFixed(internalColumns.value[i]) === "left") {
        leftOffset += getEffectiveColumnWidth(internalColumns.value[i])
      }
    }
    style.left = `${leftOffset}px`
    style.zIndex = 2
  } else if (getColumnFixed(col) === "right") {
    let rightOffset = 0
    for (let i = internalColumns.value.length - 1; i > index; i--) {
      if (getColumnFixed(internalColumns.value[i]) === "right") {
        rightOffset += getEffectiveColumnWidth(internalColumns.value[i])
      }
    }
    style.right = `${rightOffset}px`
    style.zIndex = 2
  }

  return style
}

const getCellStyle = (col, index, item) => {
  const align = getColumnAlign(col)
  const style = {
    ...buildColumnWidthStyle(col),
    justifyContent:
      align === "left" ? "flex-start" : align === "right" ? "flex-end" : "center",
  }

  if (index === 0 && !getColumnFixed(col)) {
    style.paddingLeft = `${item.level * 20 + 12}px`
  }

  if (getColumnFixed(col) === "left") {
    let leftOffset = getLeftAuxWidth()
    for (let i = 0; i < index; i++) {
      if (getColumnFixed(internalColumns.value[i]) === "left") {
        leftOffset += getEffectiveColumnWidth(internalColumns.value[i])
      }
    }
    style.left = `${leftOffset}px`
    style.zIndex = 1
  } else if (getColumnFixed(col) === "right") {
    let rightOffset = 0
    for (let i = internalColumns.value.length - 1; i > index; i--) {
      if (getColumnFixed(internalColumns.value[i]) === "right") {
        rightOffset += getEffectiveColumnWidth(internalColumns.value[i])
      }
    }
    style.right = `${rightOffset}px`
    style.zIndex = 1
  }

  return style
}

const initData = () => {
  originData.value = getProcessedData()
  expandedRows.value = new Set()
  flattenTree(originData.value)
}

const computeVisibleData = () => {
  const start = Math.floor(scrollTop.value / props.rowHeight)
  const end = start + visibleRowCount.value
  visibleData.value = flatData.value.slice(start, end)
  offsetY.value = start * props.rowHeight
}

const handleScroll = () => {
  if (!containerRef.value) return
  scrollTop.value = containerRef.value.scrollTop
  computeVisibleData()

  if (props.loadMoreData) {
    const { scrollTop: top, scrollHeight, clientHeight } = containerRef.value
    if (scrollHeight - top - clientHeight <= 20 && !props.loading) emit("load-more")
  }
}

const totalHeight = computed(() => flatData.value.length * props.rowHeight)

const totalTableWidth = computed(() => {
  let width = getLeftAuxWidth()
  internalColumns.value.forEach(col => {
    width += getEffectiveColumnWidth(col)
  })
  return width
})

const placeholderStyle = computed(() => ({
  height: `${totalHeight.value}px`,
  width: `${Math.max(totalTableWidth.value, containerRef.value?.clientWidth || 0)}px`,
}))

const bodyTransform = computed(() => `translateY(${offsetY.value}px)`)

const handleItemCheck = (row, val) => {
  row.checked = val
  updateAllChecked()
  emit(
    "selection-change",
    flatData.value.filter(i => i.checked),
  )
}

const handleAllCheck = val => {
  flatData.value.forEach(item => {
    item.checked = val
  })
  updateAllChecked()
  emit("selection-change", val ? flatData.value : [])
}

const updateAllChecked = () => {
  const checked = flatData.value.filter(i => i.checked)
  isIndeterminate.value = checked.length > 0 && checked.length < flatData.value.length
  allChecked.value = checked.length === flatData.value.length && flatData.value.length > 0
}

const handleDragStart = (index, event) => {
  dragSrcIndex = index
  event.dataTransfer.effectAllowed = "move"
  event.dataTransfer.setData("text/plain", index)
}

const handleDragOver = () => {}
const handleDragEnter = index => {
  dragOverIndex = index
}

const handleDrop = dropIndex => {
  if (dragSrcIndex === null || dragSrcIndex === dropIndex) return
  const newColumns = cloneDeep(internalColumns.value)
  const [movedItem] = newColumns.splice(dragSrcIndex, 1)
  newColumns.splice(dropIndex, 0, movedItem)
  internalColumns.value = newColumns
  saveColumnOrder()
  emit("column-order-change", newColumns)
  dragSrcIndex = null
  dragOverIndex = null
}

const handleDragEnd = () => {
  dragSrcIndex = null
  dragOverIndex = null
}

const startResize = (e, column) => {
  e.preventDefault()
  document.body.style.cursor = "col-resize"
  resizingColumn = column
  startX = e.clientX
  startWidth = getEffectiveColumnWidth(column)
  document.addEventListener("mousemove", onResizeMouseMove)
  document.addEventListener("mouseup", stopResize)
}

const onResizeMouseMove = e => {
  if (!resizingColumn) return
  const newWidth = Math.max(80, startWidth + (e.clientX - startX))
  resizingColumn.columnWidth = newWidth
  if (resizingColumn.columnCode) columnWidths.value[resizingColumn.columnCode] = newWidth
}

const stopResize = () => {
  document.body.style.cursor = ""
  resizingColumn = null
  document.removeEventListener("mousemove", onResizeMouseMove)
  document.removeEventListener("mouseup", stopResize)
}

const updateTableLayout = () => {
  if (tableBody.value && tableHeader.value && containerRef.value) {
    containerRef.value.addEventListener("scroll", handleScroll)
  }
}

onMounted(() => {
  initColumns()
  initData()
  computeVisibleData()

  nextTick(() => {
    updateTableLayout()
    props.columns.forEach(column => {
      if (column.columnWidth) {
        const width =
          typeof column.columnWidth === "number"
            ? column.columnWidth
            : parseInt(column.columnWidth, 10)
        if (!isNaN(width)) columnWidths.value[column.columnCode] = width
      }
    })
    window.addEventListener(
      "resize",
      debounce(() => updateTableLayout(), 200),
    )
  })
})

onUnmounted(() => {
  document.removeEventListener("mousemove", onResizeMouseMove)
  document.removeEventListener("mouseup", stopResize)
  if (containerRef.value) containerRef.value.removeEventListener("scroll", handleScroll)
})

watch(
  () => props.data,
  () => initData(),
)
watch(
  () => props.data.length,
  () => initData(),
)
watch(
  () => props.columns,
  newColumns => initColumns(newColumns),
  { deep: true },
)
watch(
  () => props.showSearchIcons,
  () => initColumns(props.columns),
)

defineExpose({
  getTableRef: () => ({
    setCurrentRow: row => {
      currentRow.value = row
    },
    clearSelection,
  }),
  clearSelection,
  expandRow: row => {
    if (!row || !hasTreeChildren(row)) return
    expandedRows.value = new Set([...expandedRows.value, normalizeRowKey(row)])
    flattenTree(originData.value)
  },
  collapseRow: row => {
    if (!row) return
    const nextExpandedRows = new Set(expandedRows.value)
    nextExpandedRows.delete(normalizeRowKey(row))
    expandedRows.value = nextExpandedRows
    flattenTree(originData.value)
  },
  resetColumnOrder: () => {
    internalColumns.value = mapColumns(props.columns)
    emit("column-order-change", internalColumns.value)
  },
  setFilter: (prop, value) => {
    if (value === null || value === undefined || value === "") delete filters[prop]
    else filters[prop] = value
    initData()
  },
  clearFilters: () => {
    Object.keys(filters).forEach(key => delete filters[key])
    initData()
  },
  getFilters: () => ({ ...filters }),
  setCurrentRow: row => {
    currentRow.value = row
  },
  scrollTo: top => {
    if (containerRef.value) containerRef.value.scrollTop = top
  },
})
</script>

<style lang="scss" scoped>
.custom-table-container {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.custom-table {
  width: 100%;
  height: 100%;
  overflow: auto;
  position: relative;
}

.table-header {
  display: block;
  position: sticky;
  top: 0;
  margin-bottom: 2px;
  flex: none;
  z-index: 50;
  width: max-content;
  min-width: 100%;
}

.table-rowh {
  display: flex;
  width: max-content;
  min-width: 100%;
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
    padding-right: 10px;
    box-sizing: border-box;
  }

  .header-label {
    flex: 1;
    text-align: center;
    font-size: 16px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: #c0c0c0;
    font-weight: 600;
    cursor: pointer;
  }

  .icon-placeholder {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    visibility: hidden;
  }
}

.filter-icon {
  position: relative;
  cursor: pointer;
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
  }

  &:hover .icon-filter {
    opacity: 1;
  }
}

.filter-input-container,
.header-search-popover {
  position: absolute;
  top: 48px;
  right: 0;
  width: 180px;
  padding: 4px;
  background: #fff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  border-radius: 4px;
  z-index: 100;
  border: 1px solid #e4e7ed;
}

.checkbox-col,
.index-col,
.search-toggle-col,
.expand-col {
  position: sticky;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #fcfefd;
  flex-shrink: 0;
  box-shadow: 0px -2px 11px 0px rgba(0, 0, 0, 0.5) inset,
    0px 3px 30px 0px rgba(255, 255, 255, 0.5) inset, 0px 3px 6px -1px rgba(0, 0, 0, 0.2);
}

.header-cell.index-col,
.header-cell.search-toggle-col,
.header-cell.expand-col {
  background-color: #3f444d;
  box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
    4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset, -4px -4px 10px 0px rgba(59, 68, 81, 0.5),
    6px 6px 10px 0px rgba(0, 0, 0, 0.5);
}

.table-body {
  position: absolute;
  top: 0;
  left: 0;
  width: max-content;
  padding-top: 50px;

  .no-data {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100vw;
    height: 100vh;
    color: #999;
  }

  .table-rows-container {
    position: relative;
  }

  .table-row {
    .table-cell.checkbox-col,
    .table-cell.fixed-left,
    .table-cell.fixed-right,
    .table-cell.index-col,
    .table-cell.search-toggle-col,
    .table-cell.expand-col {
      &:hover {
        background-color: #b7dafa !important;
      }
    }

    &:hover {
      background-color: #b7dafa;
    }

    &.row-stripe {
      // background-color: #dfdfdf;

      .table-cell.checkbox-col,
      .table-cell.fixed-left,
      .table-cell.fixed-right,
      .table-cell.index-col,
      .table-cell.search-toggle-col,
      .table-cell.expand-col {
        // background-color: #dfdfdf;
      }
    }

    &.current-row {
      background-color: #b7dafa !important;
      color: #272f38;

      .table-cell.checkbox-col,
      .table-cell.fixed-left,
      .table-cell.fixed-right,
      .table-cell.index-col,
      .table-cell.search-toggle-col,
      .table-cell.expand-col {
        background-color: #b7dafa;
      }
    }

    &.row-selected {
      background-color: #b7dafa;
      color: #fff;
    }

    &.hjsvoidClass {
      opacity: 0.45;
    }

    &.syncTimeY {
      background-color: rgb(246, 246, 205);
    }

    &.syncTimeP {
      background-color: rgb(245, 206, 245);
    }

    &.syncTimeG {
      background-color: rgb(138, 135, 138);
    }

    &.requirementSourceB {
      background-color: rgba(214, 175, 150, 0.8);
    }
  }
}

.table-row {
  display: flex;
  width: max-content;
  min-width: 100%;
  height: v-bind('props.rowHeight + "px"');
  border-radius: 8px;
  background-color: #fcfefd;
  margin-bottom: 2px;
  // box-shadow: 0px -2px 35px 0px rgba(0, 0, 0, 0.9) inset,
  //   0px 3px 30px 0px rgba(255, 255, 255, 0.5) inset,
  //   0px 3px 6px -1px rgba(0, 0, 0, 0.2);
  filter: drop-shadow(-6px -6px 18px rgba(59, 68, 81, 0.75))
    drop-shadow(4px 4px 18px rgba(0, 0, 0, 0.75));
  color: #272f38;
  transition: background-color 0.2s ease;
  box-sizing: border-box;
}

.table-expand-row {
  margin-bottom: 2px;
}

.table-cell {
  color: #272f38;
  display: flex;
  align-items: center;
  padding: 0 12px;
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
    }
  }
}

.fixed-left,
.fixed-right {
  position: sticky;
  background-color: #fcfefd;
}

.fixed-left_h,
.fixed-right_h {
  position: sticky;
  background-color: #3f444d;
  height: 50px;
  color: #f4f4f4;
}

.tree-expand {
  margin-right: 6px;
  cursor: pointer;
  color: #666;
  font-size: 12px;
  flex-shrink: 0;
}

.tree-expand-placeholder {
  display: inline-block;
  width: 12px;
}

.table-cell.tree-first-cell {
  .cell-content,
  .cell-text-overflow,
  .cell-editor {
    min-width: 0;
    flex: 1;
  }
}

.header-cell-divider,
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

.resize-handle {
  position: absolute;
  right: -3px;
  top: calc(50% - 8px);
  bottom: 0;
  width: 3px;
  cursor: col-resize;
  z-index: 20;
  background: transparent;
  height: 16px;

  width: 3px;
  background: linear-gradient(
    to bottom,
    rgba(255, 255, 255, 0.2) 0%,
    rgba(0, 0, 0, 0.2) 100%
  );
  border-radius: 2px;

  &:hover,
  &:active {
    background: transparent;
  }
}

.scroll-placeholder {
  width: 100%;
}

:deep(.custom-table) {
  scrollbar-width: none;

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: rgba(0, 0, 0, 0.2);
    border-radius: 2px;
  }

  &::-webkit-scrollbar-track {
    background-color: #272f38;
  }
}

.total-count-container {
  position: fixed;
  bottom: -10px;
  left: 50%;
  transform: translateX(-17%);
  z-index: 999999;

  .total-count {
    border-radius: 0 0 8px 8px;
    background: #fcfefd;
    font-size: 12px;
    color: #272f38;
    min-width: 66px;
    text-align: center;
  }
}

.cell-text-overflow {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  display: block;
  width: 100%;
}

.loading-overlay {
  position: absolute;
  inset: 0;
  background-color: rgba(255, 255, 255, 0.9);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;

  .loading-spinner {
    width: 40px;
    height: 40px;
    border: 4px solid #e4e7ed;
    border-top-color: #409eff;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
