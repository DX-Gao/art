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
            :max-collapse-tags="2"
            scrollbar-always-on
            popper-class="x-scroll-select-v2-popper"
            multiple
            filterable
            clearable
            collapse-tags
            collapse-tags-tooltip
            tag-tooltip
            placeholder="母材类别"
            :key="selectAliveKey.baseMaterial"
            @visible-change="visible => handleSelectVisible(visible, 'baseMaterial')"
          >
            <template #default="{ item }">
              <div class="option-item">
                <el-checkbox
                  :model-value="isOptionChecked(form.baseMaterial, item.value)"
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
            :max-collapse-tags="3"
            scrollbar-always-on
            popper-class="x-scroll-select-v2-popper"
            multiple
            filterable
            clearable
            collapse-tags
            collapse-tags-tooltip
            tag-tooltip

            placeholder="焊接方法"
            :key="selectAliveKey.weldProcess"
            @visible-change="visible => handleSelectVisible(visible, 'weldProcess')"
          >
            <template #default="{ item }">
              <div class="option-item">
                <el-checkbox
                  :model-value="isOptionChecked(form.weldProcess, item.value)"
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
            :max-collapse-tags="2"
            :fit-input-width="false"
            scrollbar-always-on
            popper-class="x-scroll-select-v2-popper"
            multiple
            filterable
            clearable
            collapse-tags
            collapse-tags-tooltip
            placeholder="填充金属"
            :key="selectAliveKey.fillerMetal"
            @visible-change="visible => handleSelectVisible(visible, 'fillerMetal')"
          >
            <template #default="{ item }">
              <div class="option-item">
                <el-checkbox
                  :model-value="isOptionChecked(form.fillerMetal, item.value)"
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

            filterable
            clearable
            collapse-tags
            collapse-tags-tooltip
            placeholder="母材厚度"
            :key="selectAliveKey.baseMaterialThickness"
            @visible-change="visible => handleSelectVisible(visible, 'baseMaterialThickness')"
          >
            <template #default="{ item }">
              <div class="option-item">
                <el-checkbox
                  :model-value="isOptionChecked(form.baseMaterialThickness, item.value)"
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

            filterable
            clearable
            collapse-tags
            collapse-tags-tooltip
            placeholder="焊缝金属厚度"
            :key="selectAliveKey.weldMetalThickness"
            @visible-change="visible => handleSelectVisible(visible, 'weldMetalThickness')"
          >
            <template #default="{ item }">
              <div class="option-item">
                <el-checkbox
                  :model-value="isOptionChecked(form.weldMetalThickness, item.value)"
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
            :key="selectAliveKey.impact"
            @visible-change="visible => handleSelectVisible(visible, 'impact')"
          >
            <template #default="{ item }">
              <div class="option-item">
                <el-checkbox
                  :model-value="isOptionChecked(form.impact, item.value)"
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

            filterable
            clearable
            collapse-tags
            collapse-tags-tooltip
            placeholder="焊后热处理"
            :key="selectAliveKey.heatTreatment"
            @visible-change="visible => handleSelectVisible(visible, 'heatTreatment')"
          >
            <template #default="{ item }">
              <div class="option-item">
                <el-checkbox
                  :model-value="isOptionChecked(form.heatTreatment, item.value)"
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
              v-if="row.imgPath"
              :src="row.imgPath"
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
import { nextTick, reactive, ref, watch } from "vue"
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

function splitCompareTokens(value) {
  if (Array.isArray(value)) {
    return value.map(item => String(item ?? "").trim()).filter(Boolean)
  }

  return String(value ?? "")
    .split(/[,，+]/)
    .map(item => item.trim())
    .filter(Boolean)
}

function normalizeWeldProcessForJoint(value) {
  return splitCompareTokens(value)
}

/** 填入接头时使用 weldProcessCompare 作为父页焊接方法 */
function buildWpsRowForJoint(row) {
  if (!row) return null

  const rowList = JSON.parse(JSON.stringify(row))
  const compareWeldProcess = row.weldProcessCompare ?? row.weldProcess
  rowList.weldProcess = normalizeWeldProcessForJoint(compareWeldProcess)
  return rowList
}

function applyWpsChoice(row) {
  const rowList = buildWpsRowForJoint(row)
  selectedWpsRow.value = rowList
  wpsNo.value = getFormattedWpsNo(rowList)
  saveCurrentWpsSelection(rowList)
  handleFillToJoint()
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
  const currentWpsNo = String(wpsNo.value ?? "").trim()
  if (!currentWpsNo) {
    selectedWpsRow.value = null
    wpsNo.value = ""
    await nextTick()
    customTableRef.value?.setCurrentRow?.(null)
    return
  }

  const matchedTableRow = findWpsRowByNodeWpsNo(currentWpsNo)
  if (!matchedTableRow) {
    await nextTick()
    customTableRef.value?.setCurrentRow?.(null)
    return
  }

  selectedWpsRow.value = buildWpsRowForJoint(matchedTableRow)
  wpsNo.value = getFormattedWpsNo(matchedTableRow) || currentWpsNo
  await nextTick()
  customTableRef.value?.setCurrentRow?.(matchedTableRow)
}

const columns = [
  {
    columnName: "操作",
    columnCode: "operation",
    slot: "operation",
    columnWidth: 75,
  },
  { columnName: "WPS编号", columnCode: "wpsNo", slot: "wpsNo", columnWidth: 160 },
  { columnName: "版本", columnCode: "revisionNo", columnWidth: 75 },
  // { columnName: "工艺评定编号", columnCode: "pqrNo", columnWidth: 170 },
  { columnName: "母材", columnCode: "baseMaterial" },
  // { columnName: "是否冲击", columnCode: "impact" },
  {
    columnName: "母材厚度范围",
    columnCode: "baseMaterialThickness",
    columnWidth: 100,
  },
  // { columnName: "接头类型", columnCode: "jointType", columnWidth: 140 },
  { columnName: "焊接方法", columnCode: "weldProcess", columnWidth: 100 },
  { columnName: "填充金属", columnCode: "fillerMetal", columnWidth: 110 },
  {
    columnName: "焊缝金属厚度",
    columnCode: "weldMetalThickness",
    columnWidth: 90,
  },
  // { columnName: "冲击", columnCode: "impact", columnWidth: 90 },
  { columnName: "热处理", columnCode: "heatTreatment", columnWidth: 95 },
]

function getOptionValues(values) {
  if (!Array.isArray(values)) {
    return []
  }
  return values.map(value => String(value ?? "").trim()).filter(Boolean)
}

function normalizeFieldValues(value, type) {
  // const normalizeValue = item => {
  //   const text = String(item ?? "").trim()
  //   if (type == "baseMaterial") {
  //     console.log('text1111111111111',text)
  //     return text.split(",") || []
  //   }
  //   return text
  // }
  // 先判断value[0]，不存在则为空数组
  const list = value?.[0]?.split(";") ?? []
  const mcList = list?.[0]?.split(",") ?? []
  return mcList.map(item => String(item ?? "").trim()).filter(Boolean)




  // return normalizeValue

  // if (Array.isArray(value)) {
  //   return value.map(normalizeValue).filter(Boolean)
  // }
  // if (typeof value === "string") {
  //   return value.split(",").map(normalizeValue).filter(Boolean)
  // }
  // if (value === null || value === undefined || value === "") {
  //   return []
  // }
  // return [normalizeValue(value)].filter(Boolean)
}


function normalizeFieldValuesH(value, type) {
  console.log(value, type,'value, type,value, type,value, type,value, type,value, type');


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

let panelApplySeq = 0
let muCaiTask = null
let muCaiKey = ""

async function applyPanelRowDataToForm() {
  const seq = ++panelApplySeq
  const rowData = props.panelRowData || {}
  LH.value = String(rowData.LH ?? route.query?.orderNumber ?? "").trim()
  const baseMaterial = await getMuCai()
  if (seq !== panelApplySeq) return
  form.baseMaterial = baseMaterial
  mergeBaseMaterialOptions(baseMaterial)
  form.weldProcess = rowData.weldProcess
  // syncBaseMaterialThicknessFromCategories()
  // syncWeldMetalThicknessFromHfNo()
  console.log(rowData.baseMaterial);



  form.baseMaterialThickness = setMuHd()
//   console.log(props.panelRowData.hcMaterial
// ,'props.panelRowDataprops.panelRowDataprops.panelRowData');

  // extractTValuesbase(rowData.baseMaterial).t
  form.weldMetalThickness = setJsHd()
  form.fillerMetal = props.panelRowData.hcMaterial
  // extractTValuesbase(rowData.baseMaterial).d
  // form.wpsNo = String(rowData.wpsNo ?? "").trim()
  fetchWpsList()
}

const setMuHd = ()=>{
   let arr= props.panelRowData?.baseMaterial
  let list = []
  if (Array.isArray(arr) && arr.length > 0) {
    const parts = arr[0].split(';')
    // 取分号后内容，没有就用整个字符串
    const target = parts[1]?.trim() || parts[0].trim()

    if (target) {
      list = [target]
    }
  }

  return list[0]

}

const setJsHd = ()=>{
  let arr= props.panelRowData?.baseMaterial
  let list = []
  if (Array.isArray(arr) && arr.length > 0) {
    const s = arr[0]
    // 匹配 T= 后面的 x~y
    const res = s.match(/T=(\d+(?:\.\d+)?(?:~\d+(?:\.\d+)?)?)/)
    if (res) {
      list = [res[1]]
    }
  }

  return list[0]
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
    baseMaterialThickness: form.baseMaterialThickness, // 母材厚度value，多个逗号拼接
    weldMetalThickness:form.weldMetalThickness, // 焊缝金属厚度value，多个逗号拼接
    impact: form.impact, // 冲击value，多个逗号拼接
    heatTreatment: form.heatTreatment, // 热处理value，多个逗号拼接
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
    const str = params.baseMaterial
    const arr = str.split(';')
    params.baseMaterial = arr[0]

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
  const panelWeldProcess = splitCompareTokens(props.panelRowData?.weldProcess)
  const panelHcMaterial = splitCompareTokens(props.panelRowData?.hcMaterial)
  const weldProcessMatched = isSameWeldingMethods(
    row.weldProcessCompare,
    panelWeldProcess,
  )
  const hcMaterialMatched = isSameWeldingMethods(row.hcMaterial, panelHcMaterial)

  if (!weldProcessMatched || !hcMaterialMatched) {
    const confirmed = await confirmUnknownHfTags()
    if (!confirmed) return
  }

  applyWpsChoice(row)
}

function isSameWeldingMethods(str1, str2) {
  const arr1 = splitCompareTokens(str1)
  const arr2 = splitCompareTokens(str2)

  if (arr1.length !== arr2.length) return false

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
  const rowForJoint = buildWpsRowForJoint(selectedWpsRow.value)
  const selectedWpsNo = String(
    getFormattedWpsNo(rowForJoint) || wpsNo.value,
  ).trim()
  if (!selectedWpsNo) {
    ElMessage.warning("请先选中WPS行")
    return
  }
  if (!props.panelRowData?.id) {
    ElMessage.warning("未找到当前接头行")
    return
  }

  emits("fill-joint", {
    rowId: props.panelRowData.id,
    targetRow: props.panelRowData,
    wpsRow: rowForJoint,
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

const selectAliveKey = reactive({
  baseMaterial: 0,
  baseMaterialThickness: 0,
  fillerMetal: 0,
  heatTreatment: 0,
  impact: 0,
  weldMetalThickness: 0,
  weldProcess: 0,
})

function isOptionChecked(selected, value) {
  if (Array.isArray(selected)) return selected.includes(value)
  if (selected === null || selected === undefined || selected === "") return false
  return String(selected).includes(String(value ?? ""))
}

function handleSelectVisible(visible, key) {
  if (!visible) return
  if (!formOptions[key]?.length) {
    getSelectOptions()
    return
  }
  const current = formOptions[key].slice()
  formOptions[key] = []
  nextTick(() => {
    formOptions[key] = current
  })
}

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

function extractMaterialClassList(payload) {
  let source = Array.isArray(payload)
    ? payload
    : payload?.baseMaterial ?? payload?.list ?? payload?.rows ?? payload?.records
  if (!Array.isArray(source) && payload && typeof payload === "object") {
    source = Object.values(payload).find(value => Array.isArray(value))
  }
  const list = Array.isArray(source) ? source : []
  return [
    ...new Set(
      list
        .map(item => {
          if (item == null) return ""
          if (typeof item === "string" || typeof item === "number") return String(item).trim()
          return String(
            item.materialClass ?? item.grade ?? item.baseMaterial ?? item.label ?? item.value ?? "",
          ).trim()
        })
        .filter(Boolean),
    ),
  ]
}

function mergeBaseMaterialOptions(values) {
  const selected = (Array.isArray(values) ? values : [])
    .map(value => String(value ?? "").trim())
    .filter(Boolean)
  if (!selected.length) return
  const optionValues = new Set(formOptions.baseMaterial.map(item => String(item.value)))
  const extra = selected
    .filter(value => !optionValues.has(value))
    .map(value => ({ label: value, value }))
  if (!extra.length) return
  formOptions.baseMaterial = [...extra, ...formOptions.baseMaterial]
}

function normalizeSelectOptionsMc(values) {
  if (!Array.isArray(values)) {
    return []
  }

  return values.map(value => ({
    label: value,
    value,
  }))
}


// 获取下拉选项。没有令号或请求失败时保留已有选项，避免切走再回来下拉被清空。
async function getSelectOptions() {
  const currentLH = String(
    props.panelRowData?.LH ?? route.query?.orderNumber ?? LH.value ?? "",
  ).trim()
  if (!currentLH) return
  LH.value = currentLH

  try {
    const res = await getWpsOptions({
      LH: currentLH,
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
    mergeBaseMaterialOptions(form.baseMaterial)
  } catch (error) {
    console.error("Error fetching WPS select options:", error)
  }
}

const getMuCai = async () => {
  const rowData = props.panelRowData || {}
  const mucai = normalizeFieldValues(rowData.baseMaterial, "baseMaterial")
  if (!mucai.length) {
    return []
  }

  const requestKey = JSON.stringify({ LH: LH.value, mucai })
  if (muCaiTask && muCaiKey === requestKey) return muCaiTask

  muCaiKey = requestKey
  const task = (async () => {
    try {
      const res = await GYHJXM013_G33_get({
        LH: LH.value,
        mucai,
      })
      return extractMaterialClassList(res?.data)
    } catch (error) {
      console.error("Error fetching material class:", error)
      return []
    } finally {
      if (muCaiTask === task) muCaiTask = null
    }
  })()
  muCaiTask = task
  return muCaiTask
}

watch(
  () => getPanelRowMatchKey(props.panelRowData),
  () => {
    wpsNo.value = ""
    selectedWpsRow.value = null
  },
)

watch(
  () => props.panelRowData,
  () => {
    isClickResetBtn.value = false
    applyPanelRowDataToForm()
    getSelectOptions()
  },
  { deep: true, immediate: true },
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
  min-width: 100% !important;
}

.x-scroll-select-v2-popper .el-select-dropdown__item,
.x-scroll-select-v2-popper.el-select-dropdown .el-select-dropdown__item {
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
