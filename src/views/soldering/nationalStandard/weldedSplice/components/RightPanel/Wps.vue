<template>
  <div class="content">
    <el-form :model="form" ref="userRef" class="wps-form">
      <div class="line-item first-line">
        <div class="btns">
          <el-button class="btn" @click="handleReset">重置</el-button>
        </div>
        <el-form-item prop="wpsNo">
          <el-input
            v-model="form.wpsNo"
            clearable
            placeholder="请输入关键字并回车搜索"
            @keyup.enter="handleSearch"
          />
        </el-form-item>
        <div class="btns">
          <el-button class="btn" @click="handleSearch">筛选</el-button>
        </div>
        <el-form-item label="">
          <el-input v-model="wpsNo" disabled placeholder="选择结果项" />
        </el-form-item>
        <div class="btns">
          <el-button class="btn" @click="handleFillToJoint">填入接头</el-button>
        </div>
      </div>

      <div class="line-item">
        <el-form-item prop="baseMaterial">
          <el-select-v2
            v-model="form.baseMaterial"
            :options="formOptions.baseMaterial"
            :teleported="true"
            placement="bottom-start"
            :fit-input-width="false"
            scrollbar-always-on
            popper-class="x-scroll-select-v2-popper"
            multiple
            filterable
            clearable
            collapse-tags
            collapse-tags-tooltip
            tag-tooltip
            placeholder="母材类别"
          >
            <template #default="{ item }">
              <div class="option-item">
                <el-checkbox
                  :model-value="form.baseMaterial.includes(item.value)"
                  class="my-checkbox"
                />
                <span>{{ item.label }}</span>
              </div>
            </template>
          </el-select-v2>
        </el-form-item>
        <el-form-item prop="weldProcess">
          <el-select-v2
            v-model="form.weldProcess"
            :options="formOptions.weldProcess"
            :teleported="true"
            placement="bottom-start"
            :fit-input-width="false"
            scrollbar-always-on
            popper-class="x-scroll-select-v2-popper"
            multiple
            filterable
            clearable
            collapse-tags
            collapse-tags-tooltip
            tag-tooltip

            placeholder="焊接方法"
          >
            <template #default="{ item }">
              <div class="option-item">
                <el-checkbox
                  :model-value="form.weldProcess.includes(item.value)"
                  class="my-checkbox"
                />
                <span>{{ item.label }}</span>
              </div>
            </template>
          </el-select-v2>
        </el-form-item>
        <el-form-item prop="fillerMetal">
          <el-select-v2
            v-model="form.fillerMetal"
            :options="formOptions.fillerMetal"
            :teleported="true"
            placement="bottom-start"
            :fit-input-width="false"
            scrollbar-always-on
            popper-class="x-scroll-select-v2-popper"
            multiple
            filterable
            clearable
            collapse-tags
            collapse-tags-tooltip
            placeholder="填充金属"
          >
            <template #default="{ item }">
              <div class="option-item">
                <el-checkbox
                  :model-value="form.fillerMetal.includes(item.value)"
                  class="my-checkbox"
                />
                <span>{{ item.label }}</span>
              </div>
            </template>
          </el-select-v2>
        </el-form-item>
      </div>

      <div class="line-item">
        <el-form-item prop="baseMaterialThickness">
          <el-select-v2
            v-model="form.baseMaterialThickness"
            :options="formOptions.baseMaterialThickness"
            :teleported="true"
            placement="bottom-start"
            :fit-input-width="false"
            scrollbar-always-on
            popper-class="x-scroll-select-v2-popper"
            multiple
            filterable
            clearable
            collapse-tags
            collapse-tags-tooltip
            placeholder="母材厚度"
          >
            <template #default="{ item }">
              <div class="option-item">
                <el-checkbox
                  :model-value="form.baseMaterialThickness.includes(item.value)"
                  class="my-checkbox"
                />
                <span class="option-label">{{ item.label }}</span>
              </div>
            </template>
          </el-select-v2>
        </el-form-item>
        <el-form-item prop="weldMetalThickness">
          <el-select-v2
            v-model="form.weldMetalThickness"
            :options="formOptions.weldMetalThickness"
            :teleported="true"
            placement="bottom-start"
            :fit-input-width="false"
            scrollbar-always-on
            popper-class="x-scroll-select-v2-popper"
            multiple
            filterable
            clearable
            collapse-tags
            collapse-tags-tooltip
            placeholder="焊缝金属厚度"
          >
            <template #default="{ item }">
              <div class="option-item">
                <el-checkbox
                  :model-value="form.weldMetalThickness.includes(item.value)"
                  class="my-checkbox"
                />
                <span>{{ item.label }}</span>
              </div>
            </template>
          </el-select-v2>
        </el-form-item>
        <el-form-item prop="impact">
          <el-select-v2
            v-model="form.impact"
            :options="formOptions.impact"
            :teleported="true"
            placement="bottom-start"
            :fit-input-width="false"
            scrollbar-always-on
            popper-class="x-scroll-select-v2-popper"

            filterable
            clearable
            collapse-tags
            collapse-tags-tooltip
            placeholder="冲击"
          >
            <template #default="{ item }">
              <div class="option-item">
                <el-checkbox
                  :model-value="form.impact.includes(item.value)"
                  class="my-checkbox"
                />
                <span>{{ item.label }}</span>
              </div>
            </template>
          </el-select-v2>
        </el-form-item>
        <el-form-item prop="heatTreatment">
          <el-select-v2
            v-model="form.heatTreatment"
            :options="formOptions.heatTreatment"
            :teleported="true"
            placement="bottom-start"
            :fit-input-width="false"
            scrollbar-always-on
            popper-class="x-scroll-select-v2-popper"
            multiple
            filterable
            clearable
            collapse-tags
            collapse-tags-tooltip
            placeholder="焊后热处理"
          >
            <template #default="{ item }">
              <div class="option-item">
                <el-checkbox
                  :model-value="form.heatTreatment.includes(item.value)"
                  class="my-checkbox"
                />
                <span>{{ item.label }}</span>
              </div>
            </template>
          </el-select-v2>
        </el-form-item>
      </div>
    </el-form>

    <div class="table-wrapper">
      <CustomTableE
        ref="customTableRef"
        :data="tableData"
        :columns="columns"
        :saveType="true"
        :loading="loading"
        @row-click="handleRowClick"
        height="100%"
      >
        <template #wpsNo="{ row }">
          <div style="display: flex; align-items: center">
            <ImagePreview
              v-if="row.imageUrl"
              :src="row.imageUrl"
              width="18px"
              height="18px"
              class="wps-preview-trigger"
            />
            <el-icon
              v-else
              color="#1890ff"
              style="margin-right: 5px; color: #1890ff; font-size: 16px"
            >
              <Picture />
            </el-icon>
            <span>{{ row.wpsNo }}</span>
          </div>
        </template>

        <!-- @click.stop="handleOperationClick(row) -->

        <template #operation="{ row }">
          <div class="operation-cell">
            <button class="select-btn" type="button" @click.stop="setChoice(row)">
              选择
            </button>
          </div>
        </template>
      </CustomTableE>
    </div>
  </div>
</template>

<script setup name="Wps">
import { ElMessage, ElMessageBox } from "element-plus"
import { nextTick, reactive, ref, onMounted, watch } from "vue"
import CustomTableE from "@/components/CustomTableE/index.vue"
import { getWpsList, getWpsOptions, GYHJXM013_G33_get } from "@/api/GYHJXM013/index.js"
import { countExpandedHfNo } from "../NodeList/utils/expandHfNo.js"
import { useRoute } from "vue-router"
const route = useRoute()

const props = defineProps({
  panelRowData: {
    type: Object,
    default: () => null,
  },
})

const emits = defineEmits(["fill-joint"])

const LH = ref("")
const isClickResetBtn = ref(false)
const createInitialForm = () => ({
  wpsNo: "",
  // classifyId: "",
  // remark: [],
  baseMaterial: [],
  weldProcess: [],
  fillerMetal: [],
  baseMaterialThickness: [],
  weldMetalThickness: [],
  impact: [],
  heatTreatment: [],
  // insulationTemperature: [],
})

const form = reactive(createInitialForm())
const userRef = ref(null)
const customTableRef = ref(null)
const wpsNo = ref("")
const selectedWpsRow = ref(null)
const tableData = ref([])
const loading = ref(false)
const WPS_SELECT_STORAGE_KEY = "wpsSelect"

// 格式化wps编号，若任一为空则直接返回wpsNo，工艺规程列wpsNo = "wpsNo/revisionNo"
function getFormattedWpsNo(row = {}) {
  const rawWpsNo = String(row?.wpsNo ?? "").trim()
  const revisionNo = String(row?.revisionNo ?? "").trim()
  if (!rawWpsNo || !revisionNo) return rawWpsNo

  return `${rawWpsNo}/${revisionNo}`
}

function getPanelRowMatchKey(rowData = props.panelRowData) {
  const hfNo = String(rowData?.hfNo ?? "").trim()
  const gNo = String(rowData?.gNo ?? "").trim()
  if (!hfNo && !gNo) return ""
  return `${hfNo}__${gNo}`
}

function getStoredWpsSelectList() {
  try {
    const value = localStorage.getItem(WPS_SELECT_STORAGE_KEY)
    const list = JSON.parse(value || "[]")
    return Array.isArray(list) ? list : []
  } catch (error) {
    return []
  }
}

function setStoredWpsSelectList(list = []) {
  try {
    localStorage.setItem(WPS_SELECT_STORAGE_KEY, JSON.stringify(list))
  } catch (error) {
    console.error("Error saving WPS selection:", error)
  }
}

function saveCurrentWpsSelection(row) {
  const matchKey = getPanelRowMatchKey()
  if (!matchKey || !row) return

  const list = getStoredWpsSelectList()
  const nextItem = {
    key: matchKey,
    hfNo: String(props.panelRowData?.hfNo ?? "").trim(),
    gNo: String(props.panelRowData?.gNo ?? "").trim(),
    wpsNo: getFormattedWpsNo(row),
    rawWpsNo: String(row?.wpsNo ?? "").trim(),
    revisionNo: row?.revisionNo || "",
    wpsRow: { ...row },
  }
  const index = list.findIndex(item => item?.key === matchKey)
  if (index > -1) {
    list.splice(index, 1, nextItem)
  } else {
    list.push(nextItem)
  }

  setStoredWpsSelectList(list)
}

function removeCurrentWpsSelection() {
  const matchKey = getPanelRowMatchKey()
  if (!matchKey) return
  setStoredWpsSelectList(getStoredWpsSelectList().filter(item => item?.key !== matchKey))
}

function findWpsRowByNodeWpsNo(nodeWpsNo = "") {
  const text = String(nodeWpsNo ?? "").trim()
  if (!text) return null

  return (
    tableData.value.find(row => getFormattedWpsNo(row) === text) ||
    tableData.value.find(row => String(row?.wpsNo ?? "").trim() === text) ||
    tableData.value.find(row => {
      const rawWpsNo = String(row?.wpsNo ?? "").trim()
      if (!rawWpsNo) return false
      return text === rawWpsNo || text.startsWith(`${rawWpsNo}/`)
    }) ||
    null
  )
}

async function restoreCurrentWpsSelection() {
  // 当前接头用“接头编号 + 序号”做本地存储 key，避免不同接头的 WPS 选择互相覆盖。
  const matchKey = getPanelRowMatchKey()
  if (!matchKey) {
    selectedWpsRow.value = null
    wpsNo.value = ""
    return
  }

  const rowAssignedWpsNo = String(props.panelRowData?.wpsNo ?? "").trim()
  if (rowAssignedWpsNo) {
    const matchedByAssignment = findWpsRowByNodeWpsNo(rowAssignedWpsNo)
    selectedWpsRow.value = matchedByAssignment
    wpsNo.value = matchedByAssignment
      ? getFormattedWpsNo(matchedByAssignment)
      : rowAssignedWpsNo
    await nextTick()
    if (matchedByAssignment && tableData.value.includes(matchedByAssignment)) {
      customTableRef.value?.setCurrentRow?.(matchedByAssignment)
    } else {
      customTableRef.value?.setCurrentRow?.(null)
    }
    return
  }

  // 从 localStorage 中找回当前接头上次选择的 WPS 记录。
  const storedItem = getStoredWpsSelectList().find(item => item?.key === matchKey)
  const storedFormattedWpsNo = storedItem?.wpsNo || getFormattedWpsNo(storedItem?.wpsRow)
  if (!storedFormattedWpsNo) {
    // 没有缓存记录时清空右侧“选择结果项”和表格当前行高亮。
    selectedWpsRow.value = null
    wpsNo.value = ""
    customTableRef.value?.setCurrentRow?.(null)
    return
  }

  // 优先用当前接口返回的 tableData 匹配缓存的 WPS。
  // 这样列表刷新后会使用最新行数据；如果当前筛选结果里找不到，再回退到缓存中的 wpsRow。
  const matchedTableRow =
    // 1. 优先匹配展示格式：wpsNo/revisionNo。
    tableData.value.find(row => getFormattedWpsNo(row) === storedFormattedWpsNo) ||
    // 2. 兼容旧缓存或单独保存的 wpsNo。
    tableData.value.find(
      row => String(row?.wpsNo ?? "").trim() === String(storedItem?.wpsNo ?? "").trim(),
    ) ||
    // 3. 用原始 WPS 编号 + 版本号精确匹配，避免同编号不同版本误选。
    tableData.value.find(
      row =>
        String(row?.wpsNo ?? "").trim() === String(storedItem?.rawWpsNo ?? "").trim() &&
        String(row?.revisionNo) === String(storedItem?.revisionNo ?? "").trim(),
    ) ||
    // 4. 当前筛选列表没有这条数据时，仍保留缓存行，避免用户选择结果丢失。
    storedItem.wpsRow

  // 恢复内部选中对象和输入框显示值。
  selectedWpsRow.value = matchedTableRow || null
  wpsNo.value = getFormattedWpsNo(matchedTableRow) || storedFormattedWpsNo

  // 等表格 DOM 和数据刷新完成后，再恢复表格当前行高亮。
  await nextTick()
  if (matchedTableRow && tableData.value.includes(matchedTableRow)) {
    customTableRef.value?.setCurrentRow?.(matchedTableRow)
  }
}

const columns = [
  {
    columnName: "操作",
    columnCode: "operation",
    slot: "operation",
    columnWidth: 90,
  },
  { columnName: "WPS编号", columnCode: "wpsNo", slot: "wpsNo", columnWidth: 180 },
  { columnName: "版本", columnCode: "revisionNo", columnWidth: 90 },
  // { columnName: "工艺评定编号", columnCode: "pqrNo", columnWidth: 170 },
  { columnName: "母材", columnCode: "baseMaterial" },
  { columnName: "是否冲击", columnCode: "impact" },
  {
    columnName: "母材厚度范围",
    columnCode: "baseMaterialThickness",
    columnWidth: 160,
  },
  { columnName: "接头类型", columnCode: "jointType", columnWidth: 140 },
  { columnName: "焊接方法", columnCode: "weldProcess", columnWidth: 150 },
  { columnName: "填充金属", columnCode: "fillerMetal", columnWidth: 150 },
  {
    columnName: "焊缝金属厚度",
    columnCode: "weldMetalThickness",
    columnWidth: 90,
  },
  { columnName: "冲击", columnCode: "impact", columnWidth: 90 },
  { columnName: "热处理", columnCode: "heatTreatment", columnWidth: 120 },
]

function getOptionValues(values) {
  if (!Array.isArray(values)) {
    return []
  }
  return values.map(value => String(value ?? "").trim()).filter(Boolean)
}

function normalizeFieldValues(value, type) {
  const normalizeValue = item => {
    const text = String(item ?? "").trim()
    if (type == "baseMaterial") {
      return text.split(" ")[0] || ""
    }
    return text
  }

  if (Array.isArray(value)) {
    return value.map(normalizeValue).filter(Boolean)
  }
  if (typeof value === "string") {
    return value.split(",").map(normalizeValue).filter(Boolean)
  }
  if (value === null || value === undefined || value === "") {
    return []
  }
  return [normalizeValue(value)].filter(Boolean)
}

function buildThicknessByCount(count) {
  if (!count) return []
  return [Array(count).fill("10").join("/")]
}

function syncBaseMaterialThicknessFromCategories() {
  const categoryCount = getOptionValues(form.baseMaterial).length
  form.baseMaterialThickness = buildThicknessByCount(categoryCount)
}

function syncWeldMetalThicknessFromHfNo() {
  const hfNo = String(props.panelRowData?.hfNo ?? "").trim()
  form.weldMetalThickness = buildThicknessByCount(countExpandedHfNo(hfNo))
}

async function applyPanelRowDataToForm() {
  const rowData = props.panelRowData || {}
  LH.value = String(rowData.LH ?? route.query?.orderNumber ?? "").trim()
  form.baseMaterial = await getMuCai()
  form.weldProcess = normalizeFieldValues(rowData.weldProcess)
  // syncBaseMaterialThicknessFromCategories()
  // syncWeldMetalThicknessFromHfNo()
  console.log(rowData.baseMaterial);
  form.baseMaterialThickness = extractTValuesbase(rowData.baseMaterial).t
  form.weldMetalThickness = extractTValuesbase(rowData.baseMaterial).d
  // form.wpsNo = String(rowData.wpsNo ?? "").trim()
  fetchWpsList()
}
// ... existing code ...
function extractTValuesbase(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return []

  const str = arr.join(" ")

  const tMatches = []
  const dMatches = []

  const tRegex = /T=([\d.]+(?:~[\d.]+)?)/g
  let match
  while ((match = tRegex.exec(str)) !== null) {
    tMatches.push(match[1])
  }

  const dRegex = /d=([\d.]+(?:~[\d.]+)?)/g
  while ((match = dRegex.exec(str)) !== null) {
    dMatches.push(match[1])
  }

  const tResult = tMatches.join("/")
  const dResult = dMatches.join("/")

  return {
    t: tResult ? [tResult] : [],
    d: dResult ? [dResult] : [],
  }
}
/*function extractTValues(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return []

  const str = arr.join(" ")
  // 只匹配，不取全局g，避免只拿到最后一个
  const regex = /T=(\d+(\.\d+)?)/g
  const tMatches = []
  let match

  while ((match = regex.exec(str)) !== null) {
    tMatches.push(match[1])
  }

  // 不去重、不排序，直接拼接
  const result = tMatches.join("/")

  // 有值返回 [拼接字符串]，无值返回 []
  return result ? [result] : []
}*/

// 处理参数
function normalizeParams() {
  return {
    wpsNo: form.wpsNo, // WPS编号关键字
    // classifyId: form.classifyId, // WPS分类value
    // remark: getOptionValues(form.remark).join(","), // 备注value，多个逗号拼接
    baseMaterial: getOptionValues(form.baseMaterial).join(","), // 母材类别value，多个逗号拼接
    weldProcess: getOptionValues(form.weldProcess).join(","), // 焊接方法value，多个逗号拼接
    fillerMetal: getOptionValues(form.fillerMetal).join(","), // 填充金属value，多个逗号拼接
    baseMaterialThickness: getOptionValues(form.baseMaterialThickness).join(","), // 母材厚度value，多个逗号拼接
    weldMetalThickness: getOptionValues(form.weldMetalThickness).join(","), // 焊缝金属厚度value，多个逗号拼接
    impact: getOptionValues(form.impact).join(","), // 冲击value，多个逗号拼接
    heatTreatment: getOptionValues(form.heatTreatment).join(","), // 热处理value，多个逗号拼接
    // insulationTemperature: getOptionValues(form.insulationTemperature).join(","), // 保温温度value，多个逗号拼接
  }
}
async function fetchWpsList() {
  LH.value = String(props.panelRowData?.LH ?? route.query?.orderNumber ?? "").trim()

  if (!LH.value) {
    tableData.value = []
    selectedWpsRow.value = null
    wpsNo.value = ""
    loading.value = false
    return
  }

  loading.value = true
  try {
    let params = {
      ...normalizeParams(),
    }
    params.LH = LH.value
    // 焊接材料参数处理
    if (!isClickResetBtn.value) {
      params.hcMaterial = props.panelRowData?.hcMaterial.join(",") || "" // 焊接材料value，多个逗号拼接
    }
    const res = await getWpsList(params)
    tableData.value = res.data || []
    await restoreCurrentWpsSelection()
  } catch (error) {
    console.error("Error fetching WPS list:", error)
    tableData.value = []
  } finally {
    loading.value = false
  }
}

function handleRowClick(row) {
  selectedWpsRow.value = row || null
  wpsNo.value = getFormattedWpsNo(row)
  saveCurrentWpsSelection(row)
}
async function setChoice(row) {
  let weldProcessList = props.panelRowData.weldProcess.join(",")
  let hcMaterialList = props.panelRowData.hcMaterial.join(",")
  let type = isSameWeldingMethods(row.weldProcess, weldProcessList)
  let muCaiType = isSameWeldingMethods(row.hcMaterial, hcMaterialList)

  if (type == false || muCaiType == false) {
    let type = await confirmUnknownHfTags()
    if (type) {
      selectedWpsRow.value = row || null
      wpsNo.value = getFormattedWpsNo(row)
      saveCurrentWpsSelection(row)
      handleFillToJoint()
    }
    // else{
    //   selectedWpsRow.value = row || null
    //   wpsNo.value = getFormattedWpsNo(row)
    //   saveCurrentWpsSelection(row)
    //   selectedWpsRow.value.weldProcess = weldProcessList
    //   selectedWpsRow.value.hcMaterial = hcMaterialList
    //   handleFillToJoint()

    // }

    return
  }

  selectedWpsRow.value = row || null
  wpsNo.value = getFormattedWpsNo(row)
  saveCurrentWpsSelection(row)
  handleFillToJoint()
}

function isSameWeldingMethods(str1, str2) {
  // 按逗号分割并去空格
  const arr1 = str1.split(",").map(s => s.trim())
  const arr2 = str2.split(",").map(s => s.trim())

  // 长度不同直接不相等
  if (arr1.length !== arr2.length) return false

  // 排序后转字符串比较
  return arr1.sort().join(",") === arr2.sort().join(",")
}

async function confirmUnknownHfTags() {
  try {
    await ElMessageBox.confirm(
      `焊接方法/焊接材料不一致，是否继续？`,
      "焊接方法/焊接材料校验提醒",
      {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      },
    )
    return true
  } catch {
    return false
  }
}

function handleFillToJoint() {
  const selectedWpsNo = String(
    getFormattedWpsNo(selectedWpsRow.value) || wpsNo.value,
  ).trim()
  if (!selectedWpsNo) {
    ElMessage.warning("请先选中WPS行")
    return
  }
  if (!props.panelRowData?.id) {
    ElMessage.warning("未找到当前接头行")
    return
  }
  let list = {
    rowId: props.panelRowData.id,
    targetRow: props.panelRowData,
    wpsRow: selectedWpsRow.value,
    wpsNo: selectedWpsNo,
  }

  emits("fill-joint", {
    rowId: props.panelRowData.id,
    targetRow: props.panelRowData,
    wpsRow: selectedWpsRow.value,
    wpsNo: selectedWpsNo,
  })
}

function handleSearch() {
  fetchWpsList()
}

// 重置查询条件
function handleReset() {
  isClickResetBtn.value = true
  Object.assign(form, createInitialForm())
  userRef.value?.resetFields?.()
  wpsNo.value = ""
  selectedWpsRow.value = null
  removeCurrentWpsSelection()
  fetchWpsList()
}

const formOptions = reactive({
  baseMaterial: [], // 母材类别选项
  baseMaterialThickness: [], // 母材厚度选项
  fillerMetal: [], // 填料金属类别选项
  heatTreatment: [], // 热处理选项
  impact: [], //  冲击选项
  weldMetalThickness: [], // 焊缝金属厚度选项
  weldProcess: [], // 焊接方法选项
})

function normalizeSelectOptions(values) {
  if (!Array.isArray(values)) {
    return []
  }

  return values
    .map(value => String(value ?? "").trim())
    .filter(Boolean)
    .map(value => ({
      label: value,
      value,
    }))
}

function normalizeSelectOptionsMc(values) {
  if (!Array.isArray(values)) {
    return []
  }

  return values.map(value => ({
      label: value.grade,
      value:value.groupNo,
    }))
}


// 获取下拉选项
async function getSelectOptions() {
  if (!LH.value) {
    Object.keys(formOptions).forEach(key => {
      formOptions[key] = []
    })
    return
  }

  try {
    const res = await getWpsOptions({
      LH: LH.value,
    })
    const data = res?.data || {}

    formOptions.baseMaterial = normalizeSelectOptionsMc(data.baseMaterial)
    formOptions.baseMaterialThickness = normalizeSelectOptions(data.baseMaterialThickness)
    formOptions.fillerMetal = normalizeSelectOptions(data.fillerMetal)
    formOptions.heatTreatment = normalizeSelectOptions(data.heatTreatment)
    formOptions.impact = [
      {
        label: "无",
        value: "无",

      },{
        label: "有",
        value: "有",
      }
    ]
    formOptions.weldMetalThickness = normalizeSelectOptions(data.weldMetalThickness)
    formOptions.weldProcess = normalizeSelectOptions(data.weldProcess)
  } catch (error) {
    console.error("Error fetching WPS select options:", error)
    Object.keys(formOptions).forEach(key => {
      formOptions[key] = []
    })
  }
}

const getMuCai = async () => {
  const rowData = props.panelRowData || {}
  let params = {
    LH: LH.value,
    mucai: normalizeFieldValues(rowData.baseMaterial, "baseMaterial"),
  }
  let res = await GYHJXM013_G33_get(params)
  const materialClassArr = res.data.map(item => item.materialClass || item.baseMaterial)
  console.log(
    res.data,
    "111111111111111111111111111111111111111111111111111111111111111",
    materialClassArr,
  )
  return materialClassArr
}

onMounted(() => {
  applyPanelRowDataToForm()
  getSelectOptions()
})

watch(
  () => props.panelRowData,
  () => {
    isClickResetBtn.value = false
    applyPanelRowDataToForm()
    getSelectOptions()
  },
  { deep: true },
)

// watch(
//   () => form.baseMaterial,
//   () => {
//     if (isClickResetBtn.value) return
//     syncBaseMaterialThicknessFromCategories()
//   },
//   { deep: true },
// )
</script>

<style lang="scss" scoped>
@use "@/styles/common.scss" as *;

.content {
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

:deep(.wps-form) {
  flex: none;
  min-width: 0;

  .line-item {
    display: flex;
    gap: 10px;

    .el-form-item {
      flex: 1;

      .el-form-item__label {
        color: #fff;
      }

      .el-form-item__content {
        min-width: 0;
      }
    }
  }

  .btns {
    display: flex;
    align-items: flex-start;
    gap: 10px;

    .btn {
      @include common-box-shadow;
    }
  }
}

.option-item {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  .option-label {
    width: calc(100% - 14px - 5px);
    display: inline-block;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
    font-size: 14px;
  }
}

:deep(.my-checkbox) {
  width: 14px;
  margin-right: 5px !important;
}

.table-wrapper {
  flex: 1;
  min-height: 0;
  min-width: 0;
  display: flex;
  overflow: auto;
}

.wps-preview-trigger {
  margin-right: 5px;
  flex: none;
}

:deep(.table-wrapper .custom-table-container) {
  flex: 1;
  height: 100%;
  min-height: 0;
  overflow: auto;
}

:deep(.table-wrapper .el-table) {
  min-width: max-content;
}

:deep(.wps-form .el-select__tags-text) {
  max-width: 180px;
}

:deep(.wps-form .el-select__selection) {
  flex-wrap: nowrap !important;
  overflow: hidden;
  min-width: 0;
  width: 100%;
}

:deep(.wps-form .el-select__selected-item) {
  min-width: 0;
  max-width: 100%;
  white-space: nowrap;
}

:deep(.wps-form .el-select__tags) {
  flex-wrap: nowrap !important;
  overflow: hidden;
  max-width: calc(100% - 28px);
}

:deep(.wps-form .el-select__tags .el-tag) {
  flex-shrink: 1;
  min-width: 0;
  max-width: 100%;
}

:deep(.wps-form .el-select__tags .el-tag__content) {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

:deep(.wps-form .el-select__wrapper) {
  overflow: hidden;
  width: 100%;
  min-width: 0;
}

:deep(.wps-form .el-select) {
  width: 100%;
  min-width: 0;
}

:deep(.wps-form .el-input),
:deep(.wps-form .el-input__wrapper) {
  width: 100%;
  min-width: 0;
}

.select-btn {
  color: #2f86ff;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
  font-size: 13px;

  &.selected {
    color: #f56c6c;
  }

  &.disabled {
    color: #c0c4cc;
    cursor: not-allowed;
  }
}
</style>

<style lang="scss">
// .x-scroll-select-v2-popper,
// .x-scroll-select-v2-popper.el-select-dropdown,
// .x-scroll-select-v2-popper .el-select-dropdown {
//   width: 200px;
// }

.x-scroll-select-v2-popper.el-select-dropdown,
.x-scroll-select-v2-popper .el-select-dropdown {
  // width: max-content !important;
  min-width: 100% !important;
}

// .x-scroll-select-v2-popper,
// .x-scroll-select-v2-popper.el-select-dropdown,
// .x-scroll-select-v2-popper .el-select-dropdown {
//   overflow-x: auto !important;
// }

.x-scroll-select-v2-popper .el-select-dropdown__wrap,
.x-scroll-select-v2-popper.el-select-dropdown .el-select-dropdown__wrap {
  overflow-x: auto !important;
  overflow-y: auto !important;
}

.x-scroll-select-v2-popper .el-select-dropdown__list,
.x-scroll-select-v2-popper .el-select-dropdown__list.el-vl__window,
.x-scroll-select-v2-popper.el-select-dropdown .el-select-dropdown__list,
.x-scroll-select-v2-popper.el-select-dropdown .el-select-dropdown__list.el-vl__window {
  min-width: max-content !important;
}

.x-scroll-select-v2-popper .el-vl__window,
.x-scroll-select-v2-popper.el-select-dropdown .el-vl__window {
  overflow-x: auto !important;
  overflow-y: auto !important;
  scrollbar-width: thin !important;

  &::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: #c1c1c1;
    border-radius: 3px;
  }

  &::-webkit-scrollbar-track {
    background-color: #f5f5f5;
  }
}

// .x-scroll-select-v2-popper .el-vl__window::-webkit-scrollbar,
// .x-scroll-select-v2-popper.el-select-dropdown .el-vl__window::-webkit-scrollbar {
//   display: block !important;
//   height: 8px !important;
//   width: 8px !important;
// }

.x-scroll-select-v2-popper .el-vl__window > div,
.x-scroll-select-v2-popper.el-select-dropdown .el-vl__window > div {
  width: max-content !important;
  min-width: 100% !important;
}

.x-scroll-select-v2-popper .el-select-dropdown__item,
.x-scroll-select-v2-popper.el-select-dropdown .el-select-dropdown__item {
  width: max-content !important;
  min-width: 100% !important;
  overflow: visible !important;
  text-overflow: clip !important;
  white-space: nowrap !important;
  padding-right: 20px !important;
}

.x-scroll-select-v2-popper .option-item {
  display: inline-flex !important;
  align-items: center;
  gap: 8px;
  white-space: nowrap !important;
}
</style>
