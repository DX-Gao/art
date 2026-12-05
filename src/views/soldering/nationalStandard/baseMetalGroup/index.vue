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
        table-key="baseMetalGroup"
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
            v-if="isSelectColumn(column)"
            v-model="row[column.columnCode]"
            placeholder="请选择"
            filterable
            clearable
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

<script setup name="BaseMetalGroup">
import { nextTick, onMounted, ref } from "vue"
  import { ElMessage, ElMessageBox } from "element-plus"
  import PageHeader from "@/components/PageHeader/index.vue"
  import CustomTableE from "@/components/CustomTableE/index.vue"
  import {
   McZb_G01_get,
   McZb_G02_get,
  McZb_G03_post,
  McZb_G05_delete,
  McZb_G06_get,
  } from "@/api/baseMetalGroup/index.js"

  const pageHeaderRef = ref(null)
const dataListRef = ref(null)
  const loading = ref(false)
  const tableData = ref([])
  const tableColumns = ref([])
const allColumns = ref([])
const selectedRow = ref(null)
const searchValue = ref("")
const optionMap = ref({})
const saving = ref(false)

const ROW_ID_KEYS = ["MC_ZBKID", "mcZbKid", "id"]
const HIDDEN_COLUMN_CODES = ["MC_ZBKID", "mcZbKid", "id"]

function isIdField(key) {
  return ROW_ID_KEYS.includes(key) || /(id|kid)$/i.test(key)
}

function getRowId(row = {}) {
  for (const key of ROW_ID_KEYS) {
    const value = String(row?.[key] ?? "").trim()
    if (value) return value
  }
  for (const key of Object.keys(row)) {
    if (key.startsWith("__") || !isIdField(key)) continue
    const value = String(row[key] ?? "").trim()
    if (value) return value
  }
  return ""
}

function getTableRowKey(row = {}) {
  return getRowId(row) || row.__rowKey || ""
}

function isSelectColumn(column = {}) {
  if (["SELECT", "DICT", "TECHDICT"].includes(String(column?.columnSort ?? ""))) return true
  return getG06OptionKey(column) != null
}

function isDateColumn(column = {}) {
  return String(column?.columnSort ?? "") === "DATETIME"
}

function isVisibleColumn(column = {}) {
  if (column.isShow === 0 || column.isShow === "0") return false
  if (column.isHidden === 1 || column.isHidden === true || column.isHidden === "1") return false
  return !HIDDEN_COLUMN_CODES.includes(column.columnCode)
}

function getColumnMaxLength(column = {}) {
  const sort = String(column?.columnSort ?? "")
  if (sort === "INT") return 10
  if (sort === "LONG" || sort === "NUMBER") return 20
  return 255
}

function extractArray(data) {
  if (Array.isArray(data)) return data
  if (Array.isArray(data?.rows)) return data.rows
  if (Array.isArray(data?.list)) return data.list
  if (Array.isArray(data?.columns)) return data.columns
  return []
}

function normalizeOptions(list = []) {
  return (Array.isArray(list) ? list : [])
    .map(item => {
      if (item == null || item === "") return null
      if (typeof item === "string" || typeof item === "number") {
        const text = String(item).trim()
        return text ? { label: text, value: text } : null
      }
      const value = item?.value ?? item?.dictValue ?? item?.id ?? item?.code ?? ""
      const label = item?.label ?? item?.dictLabel ?? item?.name ?? item?.text ?? value
      const textValue = String(value ?? "").trim()
      const textLabel = String(label ?? "").trim()
      if (!textValue && !textLabel) return null
      return {
        label: textLabel || textValue,
        value: textValue || textLabel,
      }
    })
    .filter(Boolean)
}

function getMaterialAliasKey(column = {}) {
  const code = String(column.columnCode ?? "")
  const name = String(column.columnName ?? "")
  if (["materialNames", "materialName", "MC_MC", "MC_NAME", "MC_CZ"].includes(code)) {
    return "materialNames"
  }
  if (/材质|牌号|材料名称|母材名称|母材牌号/.test(`${code}${name}`)) {
    return "materialNames"
  }
  return ""
}

function getG06OptionKey(column = {}) {
  const keys = [
    column.isDataSource,
    column.columnCode,
    column.columnName,
    getMaterialAliasKey(column),
  ].filter(Boolean)
  return keys.find(key => Object.prototype.hasOwnProperty.call(optionMap.value, key)) || null
}

function getColumnOptions(column = {}) {
  const key = getG06OptionKey(column)
  if (key) {
    return normalizeOptions(optionMap.value[key])
  }
  if (Array.isArray(column.options) && column.options.length) {
    return normalizeOptions(column.options)
  }
  return []
}

function attachColumnOptions(columns = []) {
  allColumns.value = columns
  return columns.filter(isVisibleColumn).map(column => ({
    ...column,
    sortable: true,
    filterable: true,
    options: getColumnOptions(column),
  }))
}

function createEmptyRow() {
  const row = {
    __isNew: true,
    __rowKey: `new_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
  }
  allColumns.value.forEach(column => {
    if (column?.columnCode) {
      row[column.columnCode] = ""
    }
  })
  return row
}

function buildRowPayload(row = {}) {
  const payload = {}
  allColumns.value.forEach(column => {
    const key = column?.columnCode
    if (!key) return
    payload[key] = row[key] ?? ""
  })
  Object.keys(row).forEach(key => {
    if (key.startsWith("__") || !isIdField(key)) return
    if (row[key] != null && String(row[key]).trim() !== "") {
      payload[key] = row[key]
    }
  })
  return payload
}

function isNewRow(row = {}) {
  return Boolean(row.__isNew) || !getRowId(row)
}

function hasFilledValue(row = {}) {
  return Object.keys(row).some(key => {
    if (key.startsWith("__") || isIdField(key)) return false
    return String(row[key] ?? "").trim() !== ""
  })
}

function isDirtyRow(row = {}) {
  if (row.__isNew || isNewRow(row)) {
    return Boolean(row.__dirty) && hasFilledValue(row)
  }
  return Boolean(row.__dirty)
}

function getDirtyRows() {
  return tableData.value.filter(isDirtyRow)
}

function markEditingRow(row) {
  if (!row) return
  row.__dirty = true
  selectedRow.value = row
}

async function getOptionMap() {
  try {
    const res = await McZb_G06_get()
    optionMap.value =
      res?.data && typeof res.data === "object" && !Array.isArray(res.data) ? res.data : {}
  } catch {
    optionMap.value = {}
  }
}

async function getColumns() {
  const res = await McZb_G01_get()
  if (res?.code !== 200) {
    ElMessage.error(res?.msg || "获取列配置失败")
    return
  }
  tableColumns.value = attachColumnOptions(extractArray(res.data))
}

async function getList() {
  loading.value = true
  try {
    const res = await McZb_G02_get({
      searchValue: searchValue.value,
    })
    if (res?.code !== 200) {
      ElMessage.error(res?.msg || "获取列表失败")
      return
    }
    tableData.value = extractArray(res.data)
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
    const lastRow = table?.$el?.querySelector(".el-table__body-wrapper tbody tr:last-child")
    lastRow?.scrollIntoView?.({ block: "end" })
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

async function handleSave() {
  const dirtyRows = getDirtyRows()
  if (!dirtyRows.length) {
    ElMessage.warning("没有需要保存的数据")
    return
  }
  if (saving.value) return

  const payload = dirtyRows.map(row => buildRowPayload(row))
  saving.value = true
  try {
    const res = await McZb_G03_post(payload)
    if (res?.code !== 200) {
      ElMessage.error(res?.msg || "保存失败")
      return
    }
    ElMessage.success(res.msg || "保存成功")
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

  const id = getRowId(selectedRow.value)
  if (!id) {
    tableData.value = tableData.value.filter(item => item !== selectedRow.value)
    selectedRow.value = null
    return
  }

  try {
    await ElMessageBox.confirm("确认删除选中数据？", "提示", {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning",
    })
  } catch {
    return
  }

  const res = await McZb_G05_delete({
    MC_ZBKID: id,
  })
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
