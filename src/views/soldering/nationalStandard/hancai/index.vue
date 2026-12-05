<template>
  <div class="app-container">
    <PageHeader
      :search-input-value="currentSearchText"
      search-placeholder="请输入搜索内容"
      :show-search-box="true"
      :show-add-icon="true"
      :show-delete-icon="true"
      :show-file-icon="true"
      :show-search-icon="false"
      :show-refresh-icon="true"
      :show-import="false"
      :show-export="false"
      :show-print="false"
      :show-print-icon="false"
      :show-approval-icon="false"

      @icon-click="handleIconClick"
      @search="handleQuery"
      @clear="handleClear"
    />
    <!-- 使用栅栏布局组件 -->
    <GridLayout
      ref="gridLayoutRef"
      v-model:showRightPanel="showRightPanel"
      :showGridIcon="showGridIcon"
      :defaultRightPanelWidth="50"
      storageKey="HCXXKRightPanelWidth"
      @panel-toggle="handlePanelToggle"
    >
      <!-- 左侧面板内容 -->
      <template #left-panel>
        <!-- 自定义表格 -->
        <div class="table-container" ref="tableContainerRef">
          <CustomTableV
            ref="customTableRef"
            :data="tableData"
            :columns="tableColumns"
            :row-key="getJointRowKey"
            :current-row-key="currentEditingRowKey"
            :showSelection="false"
            @row-click="handleRowClick"
            @row-dblclick="handleRowDblClick"
          >
          </CustomTableV>
        </div>
      </template>

      <!-- 右侧面板内容 -->
      <template #right-panel>
        <div class="right-content">
          <rightPanelFrom
            v-if="showRightPanel"
            ref="rightPanelRef"
            :is-add-mode="isAddMode"
            :btn-loading="btnLoading"
            :column-data="detailColumnData"
            @save="handleSave"
          ></rightPanelFrom>
        </div>
      </template>
    </GridLayout>

    <!-- 进度条 -->
    <ProgressBar ref="progressBarRef" />
  </div>
</template>

<script setup>
// 组件导入
import PageHeader from "@/components/PageHeader/index.vue"
import ProgressBar from "@/components/ProgressBar/index.vue"
import CustomTableV from "@/components/CustomTableE/index.vue";
import GridLayout from "@/components/GridLayout/index.vue"
import rightPanelFrom from "./components/Form.vue"
import { ElMessage } from "element-plus"
import { ref, onMounted, getCurrentInstance, nextTick, computed } from "vue"
import { checkPermi } from "@/utils/permission"
const { proxy } = getCurrentInstance()
import {
  HCXXK_G01_get,
  HCXXK_G02_get,
  HCXXK_G03_get,
  HCXXK_G04_post,
  HCXXK_G05_post,
  HCXXK_G13_get,
} from "@/api/HCXXK02/index"

const showRightPanel = ref(false)
const showGridIcon = ref(true)
const gridLayoutRef = ref(null)
// 虚拟表格实例，用于清除表头列筛选条件。
const customTableRef = ref(null)
const selectRow = ref({})
const editingRow = ref({})
// 标识当前右侧表单是否处于新增状态，用于控制保存接口。
const isAddMode = ref(false)
/** 保存请求进行中的状态，用于锁定详情表单保存按钮并阻止重复提交。 */
const btnLoading = ref(false)
const currentSearchText = ref("")
const tableData = ref([])
const tableColumns = ref([])

/** 根据权限和保存状态控制焊材信息库页头操作，保存中禁用保存图标。 */
const pageTopDisabledIcons = computed(() => {
  const canAdd = checkPermi(["resource:hcxxk:add"])
  const canEdit = checkPermi(["resource:hcxxk:edit"])
  const canDelete = checkPermi(["resource:hcxxk:delete"])

  return {
    add: !canAdd,
    file: btnLoading.value || (isAddMode.value ? !canAdd : !canEdit),
    delete: !canDelete,
  }
})
/** 右侧三个子表共用的表头配置，只在页面初始化时通过 G13 加载一次。 */
const detailColumnData = ref({})

// 右侧接头信息表单实例，用于保存前校验填写内容。
const rightPanelRef = ref(null)

// 需要使用自定义插槽渲染的列
const columnSlotMap = {
  // jtNo: "jtNo",
}
// 获取表格列配置，并为展示名称与存储字段不同的列设置本地筛选规则
const searchColumnList = {
  hcName: "hcName",
  hcType: "hcType",
  hcOName: "hcOName",
  hcBk: "hcBk",
  createBy: "createBy",
  createTime: "createTime",
  updateBy: "updateBy",
  updateTime: "updateTime",
}

async function getColumnList() {
  const res = await HCXXK_G01_get()
  if (res.code == 200) {
    tableColumns.value = res.data || []
    if (res.data?.length) {
      res.data.forEach(column => {
        if (searchColumnList[column.columnCode]) {
          column.sortable = true
          column.searchable = true
        }
      })
      tableColumns.value = res.data.map(column => ({
        ...column,
        slot: columnSlotMap[column.columnCode],
      }))
    }
  }
}

/** 获取右侧子表表头配置，避免每次打开详情面板重复调用 G13。 */
async function getDetailColumnData() {
  const res = await HCXXK_G13_get()
  if (res.code !== 200) return
  detailColumnData.value = res.data || {}
}

const progressBarRef = ref(null)

/** 获取列表；刷新时可按编号和序号恢复当前高亮行。 */
async function getList({ preserveActiveRow = false } = {}) {
  const activeRowKey = preserveActiveRow ? getJointRowKey(selectRow.value) : null
  // 启动进度条
  progressBarRef.value?.start()
  try {
    let params = {
      searchValue: currentSearchText.value,
    }
    const res = await HCXXK_G02_get(params)
    if (res.code == 200) {
      tableData.value = Array.isArray(res.rows) ? res.rows : []
      const activeRow = activeRowKey
        ? tableData.value.find(row => getJointRowKey(row) === activeRowKey)
        : null
      if (preserveActiveRow && activeRow) {
        selectRow.value = activeRow
      } else {
        selectRow.value = {}
      }
    }
  } finally {
    progressBarRef.value?.complete()
  }
}

/** 按搜索条件重新加载焊材列表。 */
async function handleQuery(value) {
  if (value !== undefined) {
    currentSearchText.value = value || ""
  }
  await getList()
}

// 重置右侧表单，避免切换新增或修改时保留上一条记录的字段。
function resetForm(data) {
  rightPanelRef.value?.resetForm()
}

/** 打开右侧详情面板；新增时等待新增状态传递给子表单后再重置默认数据。 */
async function openRightPanel(type) {
  showRightPanel.value = true
  if (type === "isAdd") {
    await nextTick()
    rightPanelRef.value?.resetForm(true)
  }
}

// 处理工具栏操作，分发新增、保存与刷新功能。
async function handleIconClick(action) {
  switch (action) {
    case "add":
      await handleAdd()
      break
    case "delete":
      await handleDelete()
      break
    case "refresh":
      await handleRefresh()
      break
    case "file":
      await handleSave()
      break
    case "clear":
      await handleClear()
      break
  }
}

/** 刷新图库列表但保留当前高亮行及右侧面板编辑内容。 */
const handleRefresh = async () => {
  await getList({ preserveActiveRow: true })
}

// 清空虚拟表格中所有表头列的本地查询条件。
async function handleClear() {
  currentSearchText.value = ""
  customTableRef.value?.clearFilters()
  getList()
}

// 初始化空白表单并以新增标识打开右侧面板。
async function handleAdd() {
  isAddMode.value = true
  const newJointRow = {
    __uiRowKey: `new-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    // 标记该行尚未落库，删除时仅移除本地占位行。
    __uiLocalNew: true,
  }
  tableData.value.push(newJointRow)
  selectRow.value = newJointRow
  editingRow.value = newJointRow
  await openRightPanel("isAdd")
}

/** 获取删除接头记录后应激活的相邻行，优先返回下一行。 */
function getAdjacentJointRow(row) {
  const rowKey = getJointRowKey(row)
  const rowIndex = tableData.value.findIndex(item => getJointRowKey(item) === rowKey)
  if (rowIndex === -1) return null
  return tableData.value[rowIndex + 1] ?? tableData.value[rowIndex - 1] ?? null
}

/** 回填指定接头行的右侧表单数据。 */
const detailInfo = ref({})
async function renderJointDetail(row) {
  isAddMode.value = false
  editingRow.value = row
  const res = await HCXXK_G03_get({
    hcId: row.hcId,
  })
  if (res.code == 200) {
    detailInfo.value = res.data || {}
    await rightPanelRef.value?.setForm(detailInfo.value)
  }
}

/** 激活接头行，并在右侧面板打开时等待详情回显完成。 */
async function activateJointRow(row) {
  selectRow.value = row || {}
  if (row && showRightPanel.value) {
    await renderJointDetail(row)
  } else if (!row) {
    editingRow.value = null
    resetForm()
  }
}

/** 删除当前选中的母材记录；本地新增行直接移除，已保存行经确认后调用 G05。 */
async function handleDelete() {
  const selectedMaterial = selectRow.value
  const adjacentRow = getAdjacentJointRow(selectedMaterial)
  if (selectedMaterial?.__uiLocalNew) {
    const localRowIndex = tableData.value.findIndex(
      item => getJointRowKey(item) === getJointRowKey(selectedMaterial),
    )
    if (localRowIndex !== -1) {
      tableData.value.splice(localRowIndex, 1)
    }
    isAddMode.value = false
    await nextTick()
    await activateJointRow(adjacentRow)
    ElMessage.success("已移除未保存的新增母材")
    return
  }

  const hcId = selectedMaterial?.hcId
  if (!hcId) {
    ElMessage.warning("请先选择要删除的母材记录")
    return
  }

  try {
    await proxy.$modal.confirm(`是否确认删除数据项？`)
  } catch {
    return
  }

  try {
    const res = await HCXXK_G05_post({ hcId })
    if (res.code !== 200) {
      ElMessage.error(res.msg || "删除失败")
      return
    }

    ElMessage.success(res.msg || "删除成功")
    const rowIndex = tableData.value.findIndex(item => item.hcId == hcId)
    if (rowIndex !== -1) {
      tableData.value.splice(rowIndex, 1)
    }
    await nextTick()
    await activateJointRow(adjacentRow)
  } catch (error) {
    ElMessage.error(error?.message || "删除失败，请稍后重试")
  }
}

/** 保存焊材详情；接口失败恢复当前行初始数据，校验失败保留输入。 */
async function handleSave() {
  if (btnLoading.value) return false
  btnLoading.value = true

  try {
    const valid = await rightPanelRef.value?.validate().catch(() => false)
    const formData = await rightPanelRef.value?.getForm()
    if (!valid || !formData) return false

    const isNewMaterial = !formData.hc.hcId

    // 保存焊材及子表数据。
    const res = await HCXXK_G04_post(formData)
    if (res.code !== 200 || !res.data) {
      ElMessage.error(res.msg || "保存失败")
      return false
    }

    const savedMaterial = res.data

    if (isNewMaterial) {
      const newRowIndex = tableData.value.length - 1
      const newRow = tableData.value[newRowIndex]
      if (newRow?.__uiLocalNew) {
        Object.assign(newRow, savedMaterial)
        delete newRow.__uiLocalNew
        selectRow.value = newRow
      } else {
        tableData.value.push(savedMaterial)
        selectRow.value = savedMaterial
      }
    } else {
      const rowIndex = tableData.value.findIndex(
        item => String(item.hcId) === String(savedMaterial.hcId),
      )
      if (rowIndex === -1) {
        ElMessage.warning("未找到需要更新的母材记录")
        return false
      }
      Object.assign(tableData.value[rowIndex], savedMaterial)
      selectRow.value = tableData.value[rowIndex]
    }

    /** 主表返回的正式主键同步到子表单，后续保存按修改处理。 */
    Object.assign(formData.hc, savedMaterial)
    isAddMode.value = false
    editingRow.value = selectRow.value
    ElMessage.success(res.msg || "保存成功")
    return true
  } catch (error) {
    ElMessage.error(error?.message || "保存失败，请稍后重试")
    return false
  } finally {
    btnLoading.value = false
  }
}

// 处理面板切换
const handlePanelToggle = isOpen => {
  showRightPanel.value = isOpen
}

/** 单击只选中行；右侧已打开时切换当前详情。 */
async function handleRowClick(row) {
  if (!row) return
  selectRow.value = row
  if (!showRightPanel.value || row.__uiLocalNew) return
  await renderJointDetail(row)
}

/** 双击打开右侧区域并回填当前行。 */
async function handleRowDblClick(row) {
  if (!row) return
  selectRow.value = row
  customTableRef.value?.setCurrentRow?.(row)
  if (!showRightPanel.value) {
    gridLayoutRef.value?.toggleRightPanel("table")
    await nextTick()
  }
  if (row.__uiLocalNew) {
    isAddMode.value = true
    editingRow.value = row
    await openRightPanel("isAdd")
    return
  }
  await renderJointDetail(row)
}

// 接头编号与序号共同构成图库记录的稳定业务键。
function getJointRowKey(row) {
  const hcId = String(row?.hcId ?? "").trim()
  return hcId || String(row?.__uiRowKey ?? "").trim()
}

/** 当前表格操作行键，用于刷新及删除后恢复行高亮。 */
const currentEditingRowKey = computed(() => getJointRowKey(selectRow.value))

onMounted(() => {
  // 获取列配置
  getColumnList()
  getDetailColumnData()
  getList()
})
</script>

<style lang="scss" scoped>
@import "./index.scss";
</style>
