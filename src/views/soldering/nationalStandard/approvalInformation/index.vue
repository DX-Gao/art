<template>
  <div class="dict-container">
    <div class="header-container">
      <PageHeader
        ref="pageHeaderRef"
        searchPlaceholder="请输入搜索内容"
        :showSearchBox="true"
        :showAddIcon="true"
        :showDeleteIcon="true"
        :showFileIcon="true"
        :showSearchIcon="false"
        :showRefreshIcon="true"
        :showImport="false"
        :showExport="false"
        :showPrint="false"
        :showPrintIcon="false"
        :showApprovalIcon="false"
        @search="handleSearch"
        @icon-click="handleIconClick"
        @clear="handleClear"
        class="custom-header"
      />
    </div>

    <div class="table-container">
      <CustomTableE
        ref="dataListRef"
        table-key="approvalInformation"
        :data="tableData"
        :columns="tableColumns"
        :loading="loading"
        :row-key="getTableRowKey"
        :show-search-icons="false"
        height="calc(100vh - 200px)"
        @row-click="handleRowClick"
      >
        <template #column="{ row, column }">
          <el-select
            v-if="isSelectColumn(column) || isMultiNameColumn(column)"
            v-model="row[column.columnCode]"
            placeholder="请选择"
            filterable
            clearable
            :multiple="isMultiNameColumn(column)"
            collapse-tags
            collapse-tags-tooltip
            popper-class="approval-multi-select-popper"
            @change="markEditingRow(row)"
          >
            <el-option
              v-for="item in column.options || []"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
          <el-date-picker
            v-else-if="isDateColumn(column)"
            v-model="row[column.columnCode]"
            class="no-border-input"
            type="date"
            value-format="YYYY-MM-DD"
            placeholder="选择日期"
            @change="markEditingRow(row)"
          />
          <el-input
            v-else
            v-model="row[column.columnCode]"
            class="no-border-input"
            :maxlength="getColumnMaxLength(column)"
            @input="markEditingRow(row)"
            @change="markEditingRow(row)"
          />
        </template>
      </CustomTableE>
    </div>
  </div>
</template>

<script setup name="ApprovalInformation">
import { nextTick, onMounted, ref } from "vue"
import { ElMessage, ElMessageBox } from "element-plus"
import PageHeader from "@/components/PageHeader/index.vue"
import CustomTableE from "@/components/CustomTableE/index.vue"
import {
  getColumnList,
  Splc_G02_get,
  Splc_G03_post,
  Splc_G04_get,
  Splc_G05_post,
} from "@/api/approvalInformation/index.js"

const MULTI_NAME_LABELS = ["编制人姓名", "审核人姓名", "批准人姓名"]
const pageHeaderRef = ref(null)
const dataListRef = ref(null)
const loading = ref(false)
const saving = ref(false)
const tableData = ref([])
const tableColumns = ref([])
const allColumns = ref([])
const selectedRow = ref(null)
const searchValue = ref("")
const keyName = ref("")
const optionMap = ref({})
const listModuleId = ref("")

function readModuleId(source) {
  if (source == null || typeof source !== "object" || Array.isArray(source)) return ""
  const value =
    source.moduleId ??
    source.moduleID ??
    source.ModuleId ??
    source.modulId ??
    source.modul ??
    source.MODULE_ID ??
    source.module_id
  if (value == null || value === "") return ""
  return value
}

function extractArray(data) {
  if (Array.isArray(data)) return data
  if (Array.isArray(data?.rows)) return data.rows
  if (Array.isArray(data?.list)) return data.list
  return []
}

function isIdField(key) {
  if (/^moduleId$/i.test(key) || key === "modulId" || key === "modul" || key === "module_id") {
    return false
  }
  return key === "id" || /(Id|_ID|_id)$/.test(key)
}

function resolveKeyName(columns = [], rows = []) {
  const flagged = columns.find(column => {
    const code = column?.columnCode
    if (!code) return false
    return (
      column.isPk == 1 ||
      column.isPrimary == 1 ||
      column.primaryKey == 1 ||
      column.isKey == 1 ||
      column.columnSort === "PK"
    )
  })
  if (flagged?.columnCode) return flagged.columnCode

  const sample = rows.find(row => row && typeof row === "object") || {}
  const rowKey = Object.keys(sample).find(key => isIdField(key) && key !== "companyId")
  if (rowKey) return rowKey

  const columnKey = columns.find(column => isIdField(column.columnCode || ""))
  return columnKey?.columnCode || "id"
}

function getRowId(row = {}) {
  const key = keyName.value
  const value = String(row?.[key] ?? "").trim()
  return value
}

function getTableRowKey(row = {}) {
  return getRowId(row) || row.__rowKey || ""
}

function isSelectColumn(column = {}) {
  if (isMultiNameColumn(column)) return false
  if (["SELECT", "DICT", "TECHDICT"].includes(String(column.columnSort || ""))) return true
  return getOptionKey(column) != null
}

function isMultiNameColumn(column = {}) {
  const text = [column.columnName, column.columnDesc, column.columnCode]
    .map(item => String(item ?? "").trim())
    .filter(Boolean)
    .join("")
  return MULTI_NAME_LABELS.some(label => text.includes(label))
}

function isDateColumn(column = {}) {
  return String(column.columnSort || "") === "DATETIME"
}

function isVisibleColumn(column = {}) {
  if (column.isShow === 0 || column.isShow === "0") return false
  if (column.isHidden === 1 || column.isHidden === true || column.isHidden === "1") return false
  return column.columnCode !== keyName.value
}

function getColumnMaxLength(column = {}) {
  const sort = String(column.columnSort || "")
  if (sort === "INT") return 10
  if (sort === "LONG" || sort === "NUMBER") return 20
  return 255
}

function normalizeOptions(list = []) {
  return (Array.isArray(list) ? list : [])
    .map(item => {
      if (item == null || item === "") return null
      if (typeof item === "string" || typeof item === "number") {
        const text = String(item).trim()
        return text ? { label: text, value: text, id: text, name: text } : null
      }
      const id = String(
        item.userId ?? item.id ?? item.value ?? item.dictValue ?? item.code ?? "",
      ).trim()
      const name = String(
        item.userName ?? item.nickName ?? item.name ?? item.label ?? item.dictLabel ?? item.text ?? "",
      ).trim()
      if (!id && !name) return null
      return {
        label: name || id,
        value: id || name,
        id: id || name,
        name: name || id,
      }
    })
    .filter(Boolean)
}

function isEmptyValue(value) {
  if (Array.isArray(value)) return value.length === 0
  return value == null || String(value).trim() === ""
}

function normalizeMultiNameValue(value) {
  if (Array.isArray(value)) {
    return value.map(item => String(item ?? "").trim()).filter(Boolean)
  }
  return String(value ?? "")
    .split(/[,，]/)
    .map(item => item.trim())
    .filter(Boolean)
}

function getOptionKey(column = {}) {
  const keys = [column.columnCode, column.columnName, column.columnDesc, column.isDataSource].filter(
    Boolean,
  )
  return keys.find(key => Object.prototype.hasOwnProperty.call(optionMap.value, key)) || null
}

function getColumnOptions(column = {}) {
  const key = getOptionKey(column)
  if (key) return normalizeOptions(optionMap.value[key])
  if (isMultiNameColumn(column) && Array.isArray(optionMap.value.__default)) {
    return normalizeOptions(optionMap.value.__default)
  }
  return normalizeOptions(column.options)
}

function attachColumns(columns) {
  allColumns.value = columns
  tableColumns.value = columns.filter(isVisibleColumn).map(column => ({
    ...column,
    sortable: true,
    filterable: true,
    options: getColumnOptions(column),
  }))
}

async function getOptionMap() {
  try {
    const res = await Splc_G05_post({})
    const data = res?.data
    if (Array.isArray(data)) {
      optionMap.value = { __default: data }
      return
    }
    optionMap.value = data && typeof data === "object" ? data : {}
  } catch {
    optionMap.value = {}
  }
}

async function getColumns() {
  const res = await getColumnList()
  if (res?.code !== 200) {
    ElMessage.error(res?.msg || "获取列配置失败")
    return
  }
  const columns = extractArray(res.data)
  keyName.value = resolveKeyName(columns, tableData.value)
  attachColumns(columns)
}

function columnText(column = {}) {
  return [column.columnName, column.columnDesc, column.columnCode]
    .map(item => String(item ?? "").trim())
    .filter(Boolean)
    .join("")
}

function getPersonRole(column = {}) {
  const text = columnText(column)
  if (text.includes("编制人") && text.includes("姓名")) return "编制人"
  if (text.includes("审核人") && text.includes("姓名")) return "审核人"
  if (text.includes("批准人") && text.includes("姓名")) return "批准人"
  return ""
}

function isPersonIdColumn(column = {}) {
  const text = columnText(column)
  if (!text || text.includes("姓名")) return false
  return ["编制人", "审核人", "批准人"].some(role => text.includes(role) && /id/i.test(text))
}

function findPersonIdColumn(nameColumn = {}) {
  const role = getPersonRole(nameColumn)
  if (!role) return null
  return (
    allColumns.value.find(column => {
      if (column.columnCode === nameColumn.columnCode) return false
      return isPersonIdColumn(column) && columnText(column).includes(role)
    }) || null
  )
}

function findPersonIdKey(nameColumn = {}, row = {}) {
  const column = findPersonIdColumn(nameColumn)
  if (column?.columnCode) return column.columnCode
  const role = getPersonRole(nameColumn)
  if (!role) return ""
  return (
    Object.keys(row).find(key => {
      if (key.startsWith("__")) return false
      return key.includes(role) && /id/i.test(key) && !key.includes("姓名")
    }) || ""
  )
}

function normalizeTableRows(rows = []) {
  const multiColumns = allColumns.value.filter(isMultiNameColumn)
  return rows.map(row => {
    const next = { ...row }
    multiColumns.forEach(column => {
      const idColumn = findPersonIdColumn(column)
      const ids = idColumn ? normalizeMultiNameValue(row?.[idColumn.columnCode]) : []
      const names = normalizeMultiNameValue(row?.[column.columnCode])
      next[column.columnCode] = ids.length ? ids : names
    })
    return next
  })
}

async function getList() {
  loading.value = true
  try {
    const res = await Splc_G02_get({
      searchValue: searchValue.value,
    })
    if (res?.code !== 200) {
      ElMessage.error(res?.msg || "获取列表失败")
      return
    }
    const responseData = res?.data
    const rows = extractArray(responseData)
    const responseModuleId =
      readModuleId(responseData) ||
      readModuleId(responseData?.data) ||
      rows.map(item => readModuleId(item)).find(value => value !== "") ||
      ""
    if (responseModuleId !== "") {
      listModuleId.value = responseModuleId
    }
    tableData.value = normalizeTableRows(rows).map(row => {
      const moduleId = readModuleId(row) || listModuleId.value
      if (moduleId != null && moduleId !== "") {
        row.moduleId = moduleId
      }
      return row
    })
    if (!keyName.value) {
      keyName.value = resolveKeyName(allColumns.value, tableData.value)
      attachColumns(allColumns.value)
    }
    selectedRow.value = null
  } finally {
    loading.value = false
  }
}

function handleSearch(value) {
  searchValue.value = String(value ?? "").trim()
  getList()
}

function handleClear() {
  searchValue.value = ""
  getList()
}

function handleRowClick(row) {
  selectedRow.value = row
}

function markEditingRow(row) {
  if (!row) return
  row.__dirty = true
  selectedRow.value = row
}

function createEmptyRow() {
  const row = {
    __isNew: true,
    __dirty: true,
    __rowKey: `new_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
  }
  allColumns.value.forEach(column => {
    if (!column?.columnCode) return
    row[column.columnCode] = isMultiNameColumn(column) ? [] : ""
  })
  return row
}

function scrollToLastRow(row) {
  const tableComp = dataListRef.value
  tableComp?.setCurrentRow?.(row)
  nextTick(() => {
    const table = tableComp?.getTableRef?.()
    const wrap =
      table?.$el?.querySelector(".el-scrollbar__wrap") ||
      table?.$el?.querySelector(".el-table__body-wrapper")
    if (wrap) {
      wrap.scrollTop = wrap.scrollHeight
    }
  })
}

function handleAdd() {
  const emptyRow = createEmptyRow()
  tableData.value = [...tableData.value, emptyRow]
  selectedRow.value = emptyRow
  nextTick(() => {
    scrollToLastRow(emptyRow)
  })
}

function resolveSelectedPeople(column = {}, selectedValues) {
  const options = getColumnOptions(column)
  return normalizeMultiNameValue(selectedValues).map(value => {
    const option = options.find(
      item => item.value === value || item.id === value || item.name === value || item.label === value,
    )
    return {
      id: option?.id || value,
      name: option?.name || option?.label || value,
    }
  })
}

function buildRowPayload(row = {}) {
  const payload = {}
  const handledIdKeys = new Set()
  allColumns.value.forEach(column => {
    const key = column?.columnCode
    if (!key || handledIdKeys.has(key) || isPersonIdColumn(column)) return
    if (isMultiNameColumn(column)) {
      const people = resolveSelectedPeople(column, row[key])
      payload[key] = people.map(item => item.name)
      const idKey = findPersonIdKey(column, row)
      if (idKey) {
        payload[idKey] = people.map(item => item.id)
        handledIdKeys.add(idKey)
      }
      return
    }
    const value = row[key]
    payload[key] = Array.isArray(value) ? [...value] : value ?? ""
  })
  const idKey = keyName.value
  if (idKey && row[idKey] != null && String(row[idKey]).trim() !== "") {
    payload[idKey] = row[idKey]
  }
  if (!row.__isNew) {
    const moduleId = readModuleId(row) || listModuleId.value
    if (moduleId != null && moduleId !== "") {
      payload.moduleId = moduleId
    }
  }
  return payload
}

function getColumnLabel(column = {}) {
  return column.columnDesc || column.columnName || column.columnCode || "字段"
}

function isRequiredColumn(column = {}) {
  return column.isRequired == 0 || column.isRequired === "0"
}

function validateRow(row) {
  for (const column of allColumns.value) {
    const value = row[column.columnCode]
    const empty = isEmptyValue(value)
    if (isRequiredColumn(column) && empty) {
      ElMessage.warning(`${getColumnLabel(column)}不能为空`)
      return false
    }
    if (!empty && column.rexFomart) {
      try {
        const regex = new RegExp(column.rexFomart)
        const text = Array.isArray(value) ? value.join(",") : String(value)
        if (!regex.test(text)) {
          ElMessage.warning(`${getColumnLabel(column)}格式不符合要求`)
          return false
        }
      } catch {
        ElMessage.warning(`${getColumnLabel(column)}校验规则配置错误`)
        return false
      }
    }
  }
  return true
}

function hasFilledValue(row = {}) {
  return Object.keys(row).some(key => {
    if (key.startsWith("__") || isIdField(key)) return false
    return !isEmptyValue(row[key])
  })
}

function isDirtyRow(row = {}) {
  if (row.__isNew || !getRowId(row)) {
    return Boolean(row.__dirty) && hasFilledValue(row)
  }
  return Boolean(row.__dirty)
}

function getDirtyRows() {
  return tableData.value.filter(isDirtyRow)
}

async function handleSave() {
  const dirtyRows = getDirtyRows()
  if (!dirtyRows.length) {
    ElMessage.warning("没有需要保存的数据")
    return
  }
  if (dirtyRows.some(row => !validateRow(row))) return
  if (saving.value) return

  const payload = dirtyRows.map(row => buildRowPayload(row))
  saving.value = true
  try {
    const res = await Splc_G03_post(payload)
    if (res?.code !== 200) {
      ElMessage.error(res?.msg || "保存失败")
      return
    }
    ElMessage.success(payload.length > 1 ? `成功保存 ${payload.length} 条` : "保存成功")
    await getList()
  } finally {
    saving.value = false
  }
}

async function handleDelete() {
  if (!selectedRow.value) {
    ElMessage.warning("请先选择要删除的数据")
    return
  }

  try {
    await ElMessageBox.confirm("确认删除选中的审批信息？", "提示", {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning",
    })
  } catch {
    return
  }



  let params = {
    moduleId:selectedRow.value.moduleId
  }

  const res = await Splc_G04_get(params)
  if (res?.code !== 200) {
    ElMessage.error(res?.msg || "删除失败")
    return
  }
  ElMessage.success("删除成功")
  selectedRow.value = null
  await getList()
}

function handleRefresh() {
  selectedRow.value = null
  searchValue.value = ""
  pageHeaderRef.value?.clearSearchInput?.()
  getList()
}

function handleIconClick(icon) {
  if (icon === "add") {
    handleAdd()
    return
  }
  if (icon === "delete") {
    handleDelete()
    return
  }
  if (icon === "file") {
    handleSave()
    return
  }
  if (icon === "refresh") {
    handleRefresh()
  }
}

onMounted(async () => {
  await getOptionMap()
  await getColumns()
  await getList()
})
</script>

<style lang="scss" scoped src="./index.scss"></style>
<style lang="scss">
.approval-multi-select-popper {
  .el-select-dropdown__item.is-selected,
  .el-select-dropdown__item.selected {
    background-color: #e8eaf0 !important;
    color: #303133 !important;
    font-weight: 600;
  }

  .el-select-dropdown__item.is-hovering,
  .el-select-dropdown__item:hover {
    background-color: #f2f3f5 !important;
    color: #303133 !important;
  }
}
</style>
