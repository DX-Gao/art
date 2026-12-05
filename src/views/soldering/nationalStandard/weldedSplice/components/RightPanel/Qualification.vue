<template>
  <div class="quota-content">
    <div class="top">
      <div class="right-title">推荐资质结果：</div>
      <div class="qualified-box">
        <div
          v-for="item in displayQualificationItems"
          :key="`${item.type}-${item.value}`"
          class="qualified-item"
          :class="{ active: activeQualifiedItem === item.value }"
          @click="toggleActiveQualifiedItem(item.value)"
        >
          <span class="qualified-text">
            <span class="qualification-name">{{ item.value }}</span>
            <span v-if="item.specified" class="specified-text">指定</span>
            <span v-if="item.welderNamesText" class="welder-text">{{
              item.welderNamesText
            }}</span>
          </span>
          <button
            type="button"
            class="qualified-item__remove"
            title="删除"
            aria-label="删除"
            @click.stop="removeQualifiedItem(item.value)"
          />
        </div>
        <div v-if="!displayQualificationItems.length" class="qualified-empty">
          暂无选择
        </div>
      </div>
    </div>
    <div class="quota-form-card">
      <div class="left">
        <el-button
          v-for="(item, i) in weldMethodOptions"
          :key="i"
          :class="[activeMethods == item ? 'method-btn-active' : 'method-btn']"
          @click="handleMethodClick(item)"
        >
          {{ item }}
        </el-button>
      </div>
      <div class="right">
        <el-form
          ref="quotaFormRef"
          :model="form"
          label-position="left"
          class="quota-form"
        >
          <div class="form-grid">
            <el-form-item label="" prop="baseMaterial">
<!--              <el-input v-model="form.baseMaterial" placeholder="母材" />-->
              <el-select-v2
                v-model="form.baseMaterial"
                :options="baseMaterialposition"
                :teleported="true"
                popper-class="x-scroll-select-v2-popper"
                multiple
                filterable
                clearable
                collapse-tags
                collapse-tags-tooltip
                tag-tooltip
                placeholder="母材"
              >
                <template #default="{ item }">
                  <div class="option-item">
                    <el-checkbox :model-value="form.baseMaterial.includes(item.value)" />
                    <span>{{ item.label }}</span>
                  </div>
                </template>
              </el-select-v2>
            </el-form-item>

            <el-form-item label="" prop="materialType">
<!--              <el-input v-model="form.materialType" placeholder="焊材" />-->
              <el-select-v2
                v-model="form.materialType"
                :options="materialTypeposition"
                :teleported="true"
                popper-class="x-scroll-select-v2-popper"
                multiple
                filterable
                clearable
                collapse-tags
                collapse-tags-tooltip
                tag-tooltip
                placeholder="焊材"
              >
                <template #default="{ item }">
                  <div class="option-item">
                    <el-checkbox :model-value="form.materialType.includes(item.value)" />
                    <span>{{ item.label }}</span>
                  </div>
                </template>
              </el-select-v2>
            </el-form-item>

            <el-form-item label="" prop="testPosition">
              <el-select-v2
                v-model="form.testPosition"
                :options="weldingposition"
                :teleported="true"
                placement="bottom-start"
                :fit-input-width="false"
                scrollbar-always-on
                popper-class="x-scroll-select-v2-popper"

                filterable
                clearable
                collapse-tags
                collapse-tags-tooltip
                tag-tooltip
                placeholder="焊接位置"
              >
                <template #default="{ item }">
                  <div class="option-item">
                    <el-checkbox :model-value="form.testPosition.includes(item.value)" />
                    <span>{{ item.label }}</span>
                  </div>
                </template>
              </el-select-v2>
            </el-form-item>
          </div>
          <div class="btns">
            <el-input v-model="searchValue" placeholder="请输入关键词检索"></el-input>
            <el-button class="btn" :loading="loading" @click="handleSearch">
              筛选
            </el-button>
            <el-button class="btn" @click="handleReset">清空</el-button>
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
            <template #operation="{ row }">
              <div class="operation-cell">
                <button
                  class="select-btn"
                  :class="{
                    selected: isQualificationSelected(row),
                    disabled: isOperationDisabled(row),
                  }"
                  type="button"
                  :disabled="isOperationDisabled(row)"
                  @click.stop="handleOperationClick(row)"
                >
                  {{ isQualificationSelected(row) ? "取消选择" : "选择" }}
                </button>
              </div>
            </template>
            <template #specifiedCertificate="{ row }">
              <div class="certificate-cell">
                <el-checkbox
                  :model-value="isQualificationSpecified(row)"
                  @change="value => handleCertificateChange(row, value)"
                />
              </div>
            </template>
            <template #welderCount="{ row }">
              <div class="welder-cell">
                <button
                  class="welder-link"
                  type="button"
                  @click.stop="handleWelderClick(row)"
                >
                  {{ row.welderCount }}
                </button>
              </div>
            </template>
          </CustomTableE>
        </div>
      </div>
    </div>

    <el-dialog
      v-model="welderDialogVisible"
      title="选择焊工"
      width="720px"
      append-to-body
    >
      <div class="welder-dialog-title">
        当前资质项：{{ currentWelderQualificationItem || "-" }}
      </div>
      <div class="welder-dialog-table">
        <CustomTableE
          ref="welderTableRef"
          :data="welderTableData"
          :saveType="true"
          :columns="welderColumns"
          :loading="welderLoading"
          :showSelectionColumn="true"
          @selection-change="handleWelderSelectionChange"
          height="360px"
        />
      </div>
      <template #footer>
        <div class="welder-dialog-footer">
          <el-button @click="welderDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleWelderConfirm">确定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup name="Qualification">
import {
  computed,
  getCurrentInstance,
  nextTick,
  onMounted,
  reactive,
  ref,
  watch,
} from "vue"
import { ElMessage } from "element-plus"
import CustomTableE from "@/components/CustomTableE/index.vue"
import {
  getQuotaList,
  getQuotaWelderList,
  getHJPositionOptions,
  GYHJXM013_G34_get,
  GYHJXM013_G35_post
} from "@/api/GYHJXM013/index.js"

const props = defineProps({
  panelRowData: {
    type: Object,
    default: null,
  },
})
const emits = defineEmits(["fill-qualification", "remove-qualification"])

const { proxy } = getCurrentInstance()
// const { gy_weldingposition } = proxy.useDict("gy_weldingposition")
const createInitialForm = () => ({
  weldMethod: "", // 焊接方法
  baseMaterial: [],
  materialType: [],
  testPosition: '',
})

const quotaFormRef = ref(null)
const customTableRef = ref(null)
const welderTableRef = ref(null)
const form = reactive(createInitialForm())
const loading = ref(false)
const tableData = ref([])
const allTableData = ref([])
const welderLoading = ref(false)
const welderDialogVisible = ref(false)
const welderTableData = ref([])
const currentWelderQualificationItem = ref("")
const currentWelderSelectedRows = ref([])
const selectedQualificationItems = ref([])
const activeQualifiedItem = ref("")
const selectedWeldersMap = reactive({})
const specifiedCertificateMap = reactive({})
const searchValue = ref("")
import { useRoute } from "vue-router"
const route = useRoute()
const LH = ref("")

// 在 applyPanelRowDataToForm 中赋值：
LH.value = String(route.query?.orderNumber ?? "").trim()

const weldMethodOptions = computed(() => {
  const raw = props.panelRowData?.weldProcess || []
  const list = Array.isArray(raw) ? raw : [raw]
  const seen = new Set()
  return list.reduce((result, item) => {
    const text = String(item ?? "").trim()
    if (!text) return result
    const method = text.includes("-") ? text.split("-")[0].trim() : text
    if (!method || seen.has(method)) return result
    seen.add(method)
    result.push(method)
    return result
  }, [])
})

function normalizeListResponse(res) {
  const payload = res?.data ?? res
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.rows)) return payload.rows
  if (Array.isArray(payload?.records)) return payload.records
  if (Array.isArray(payload?.list)) return payload.list
  if (Array.isArray(payload?.data)) return payload.data
  return []
}

const columns = [
  {
    columnName: "操作",
    columnCode: "operation",
    slot: "operation",
    columnWidth: 90,
  },
  { columnName: "资质项", columnCode: "qualificationItem" },
  {
    columnName: "指定证书",
    columnCode: "specifiedCertificate",
    slot: "specifiedCertificate",
    columnWidth: 110,
  },
  {
    columnName: "焊工",
    columnCode: "welderCount",
    slot: "welderCount",
    columnWidth: 90,
  },
  {
    columnName: "焊工名",
    columnCode: "HG_NAME",
    slot: "",
    columnWidth: 90,
  },
]

const welderColumns = [
  { columnName: "焊工钢印号", columnCode: "welderNo" },
  { columnName: "焊工姓名", columnCode: "welderName" },
  { columnName: "取证日期", columnCode: "qzDate" },
  { columnName: "有效日期", columnCode: "sxDate" },
]

const qualifiedWelderItemsText = computed(() =>
  selectedQualificationItems.value.join(", "),
)
const displayQualificationItems = computed(() => {
  return selectedQualificationItems.value.map(item => ({
    type: "selected",
    value: item,
    specified: Boolean(specifiedCertificateMap[item]),
    welderNamesText: (selectedWeldersMap[item] || [])
      .map(welder => String(welder?.welderName ?? welder?.welderNo ?? "").trim())
      .filter(Boolean)
      .join("，"),
  }))
})

function clearSpecifiedCertificateMap() {
  Object.keys(specifiedCertificateMap).forEach(key => {
    delete specifiedCertificateMap[key]
  })
}

function syncSpecifiedCertificateMap(rows = []) {
  clearSpecifiedCertificateMap()
  rows.forEach(item => {
    const qualificationItem = String(item?.qualificationItem ?? "").trim()
    if (!qualificationItem) return
    specifiedCertificateMap[qualificationItem] = Boolean(item?.specifiedCertificate)
  })
}

function normalizeRowText(value) {
  if (Array.isArray(value)) {
    return value.filter(Boolean).join(",")
  }
  return String(value ?? "").trim()
}

function normalizeBaseMaterialList(value) {
  if (Array.isArray(value)) {
    return value.map(item => String(item ?? "").trim()).filter(Boolean)
  }
  return String(value ?? "")
    .split(/[,，]/)
    .map(item => item.trim())
    .filter(Boolean)
}

function normalizeRecWpqValue(value) {
  if (Array.isArray(value)) {
    return value.map(item => String(item ?? "").trim()).filter(Boolean)
  }
  return String(value ?? "")
    .split(",")
    .map(item => item.trim())
    .filter(Boolean)
}

function syncSelectedQualificationItemsFromRow(row) {
  selectedQualificationItems.value = normalizeRecWpqValue(row?.recWpq)
}

function filterTableDataByQualification() {
  const keyword = String(searchValue.value ?? "")
    .trim()
    .toLowerCase()
  if (!keyword) {
    tableData.value = [...allTableData.value]
    return
  }

  tableData.value = allTableData.value.filter(item =>
    String(item?.qualificationItem ?? "")
      .trim()
      .toLowerCase()
      .includes(keyword),
  )
}

function buildQueryParams() {
  const testPositionValues =form.testPosition?? '' // Array.isArray(form.testPosition) ? form.testPosition : []
  // 处理weldMethod，若存在+号，则将其分割两块
  let weldMethodValues = form.weldMethod
  return {
    keyWord: searchValue.value,
    weldMethod: weldMethodValues.includes('-') ? weldMethodValues.split('-')[0] : weldMethodValues,
    baseMaterial: normalizeBaseMaterialList(form.baseMaterial),
    materialType: form.materialType,
    testPosition: testPositionValues
    //testPositionValues
      // .map(value => String(value ?? "").trim())
      // .filter(Boolean)
      // .join(","),
  }
}

async function fetchQuotaList() {
  loading.value = true


  try {
    let params = {
      ...buildQueryParams(),
      lh: LH.value,
    }
    const res = await getQuotaList(params)
    const rows = normalizeListResponse(res)
    allTableData.value = rows.map((item, index) => ({
      ...item,
      specifiedCertificate:false, //Boolean(item?.specifiedCertificate),
      welderCount: Number(
        item?.welderCount ?? item?.welderNum ?? item?.welderTotal ?? (index % 5) + 1,
      ),
    }))
    syncSpecifiedCertificateMap(allTableData.value)
    filterTableDataByQualification()
  } catch (error) {
    console.error("Error fetching quota list:", error)
    allTableData.value = []
    tableData.value = []
    clearSpecifiedCertificateMap()
  } finally {
    loading.value = false
  }
}

async function fetchWelderList(qualificationItem) {
  welderLoading.value = true
  try {
    const res = await getQuotaWelderList({ qualificationItem })
    welderTableData.value = normalizeListResponse(res)
  } catch (error) {
    console.error("Error fetching welder list:", error)
    welderTableData.value = []
  } finally {
    welderLoading.value = false
  }
}

function syncQualifiedItemsToForm() {
  quotaFormRef.value?.clearValidate?.()
}

function clearSelectedWeldersMap() {
  Object.keys(selectedWeldersMap).forEach(key => {
    delete selectedWeldersMap[key]
  })
}

function appendQualifiedItem(item) {
  if (!item) return
  if (!selectedQualificationItems.value.includes(item)) {
    selectedQualificationItems.value.push(item)
  }
  syncQualifiedItemsToForm()
}

function isQualificationSelected(row) {
  const qualificationItem = String(row?.qualificationItem ?? "").trim()
  if (!qualificationItem) return false
  return selectedQualificationItems.value.includes(qualificationItem)
}
function toggleActiveQualifiedItem(value) {
  activeQualifiedItem.value = value
}

function isOperationDisabled(row) {
  const qualificationItem = String(row?.qualificationItem ?? "").trim()
  if (!activeQualifiedItem.value) return false
  return qualificationItem !== String(activeQualifiedItem.value ?? "").trim()
}

function isQualificationSpecified(row) {
  const qualificationItem = String(row?.qualificationItem ?? "").trim()
  if (!qualificationItem) return false
  return Boolean(specifiedCertificateMap[qualificationItem])
}

function selectQualificationItem(row) {
  const qualificationItem = String(row?.qualificationItem ?? "").trim()
  if (!qualificationItem) return

  appendQualifiedItem(qualificationItem)
  emits("fill-qualification", {
    targetRow: props.panelRowData,
    qualificationItem,
  })
}

function handleOperationClick(row) {
  if (isOperationDisabled(row)) return
  if (isQualificationSelected(row)) {
    removeQualifiedItem(String(row?.qualificationItem ?? "").trim())
    return
  }
  selectQualificationItem(row)
}

function handleCertificateChange(row, checked) {
  const qualificationItem = String(row?.qualificationItem ?? "").trim()
  if (!qualificationItem) return

  specifiedCertificateMap[qualificationItem] = Boolean(checked)
  const targetRow = allTableData.value.find(
    item => String(item?.qualificationItem ?? "").trim() === qualificationItem,
  )
  if (targetRow) {
    targetRow.specifiedCertificate = Boolean(checked)
  }
}

function handleRowClick(row) {
  customTableRef.value?.setCurrentRow?.(row)
}

function handleWelderSelectionChange(selection) {
  currentWelderSelectedRows.value = Array.isArray(selection) ? selection : []
  console.log("111111111111111111111111111111", selection)
}

async function handleWelderClick(row) {
  console.log(row,'aaaaaaaaaaaaaaaaaaaaa')
  const qualificationItem = String(row?.qualificationItem ?? "").trim()
  if (!qualificationItem) {
    ElMessage.warning("未找到资质项")
    return
  }

  currentWelderQualificationItem.value = qualificationItem
  currentWelderSelectedRows.value = []
  welderDialogVisible.value = true
  await fetchWelderList(qualificationItem)
  await nextTick()

  welderTableRef.value?.clearSelection?.()
  const savedRows = selectedWeldersMap[qualificationItem] || []
  currentWelderSelectedRows.value = [...savedRows]
  savedRows.forEach(item => {
    const targetRow = welderTableData.value.find(
      row => String(row.id) === String(item.id),
    )
    // if (targetRow) {
    //   welderTableRef.value?.toggleRowSelection?.(targetRow, true)
    // }
  })
}

function handleWelderConfirm() {
  const qualificationItem = String(currentWelderQualificationItem.value ?? "").trim()
  if (!qualificationItem) {
    welderDialogVisible.value = false
    return
  }

  selectedWeldersMap[qualificationItem] = [...currentWelderSelectedRows.value]
  const targetRow = allTableData.value.find(
    item => String(item?.qualificationItem ?? "").trim() === qualificationItem,
  )
  if (targetRow) {
    targetRow.welderCount = currentWelderSelectedRows.value.length
  }


  if (targetRow) {
    targetRow.HG_NAME = currentWelderSelectedRows.value.map(item => item.welderName).join(",")
  }



  filterTableDataByQualification()
  welderDialogVisible.value = false
}

function removeQualifiedItem(item) {
  const targetItem = String(item ?? "").trim()
  if (!targetItem) return

  selectedQualificationItems.value = selectedQualificationItems.value.filter(
    current => current !== targetItem,
  )
  if (activeQualifiedItem.value === targetItem) {
    activeQualifiedItem.value = ""
  }
  delete selectedWeldersMap[targetItem]
  delete specifiedCertificateMap[targetItem]
  syncQualifiedItemsToForm()
  emits("remove-qualification", {
    targetRow: props.panelRowData,
    qualificationItem: targetItem,
  })
}

async function handleSearch() {
  await fetchQuotaList()
}

function handleReset() {
  Object.assign(form, createInitialForm())
  quotaFormRef.value?.clearValidate?.()
  selectedQualificationItems.value = []
  clearSelectedWeldersMap()
  clearSpecifiedCertificateMap()
  activeQualifiedItem.value = ""
  searchValue.value = ""
  if (activeMethods.value) {
    form.weldMethod = activeMethods.value
  }
  fetchQuotaList()
}

const activeMethods = ref("")
async function handleMethodClick(name) {
  activeMethods.value = name
  form.weldMethod = name
  await getGYHJXM013_G35_post()
  await fetchQuotaList()

}

watch(
  [
    () => props.panelRowData?.id,
    () => normalizeRecWpqValue(props.panelRowData?.recWpq).join(","),
    () => normalizeRowText(props.panelRowData?.weldProcess),
    () => normalizeRowText(props.panelRowData?.baseMaterial),
    () => normalizeRowText(props.panelRowData?.hcMaterial),
  ],
  () => {
    const row = props.panelRowData

    if (!row?.id) {
      selectedQualificationItems.value = []
      clearSelectedWeldersMap()
      clearSpecifiedCertificateMap()
      activeQualifiedItem.value = ""
      activeMethods.value = ""
      welderTableData.value = []
      currentWelderSelectedRows.value = []
      currentWelderQualificationItem.value = ""
      return
    }

    const weldMethodText = normalizeRowText(row.weldProcess)
    const baseMaterialList = normalizeBaseMaterialList(row.baseMaterial)
    const materialTypeText = normalizeRowText(row.hcMaterial)
    // 截取焊材前半段，并去重
    let materialTypeTextVal = [
      ...new Set(
        materialTypeText
          .split(",")
          .map(item => item.split(" ")[0])
          .filter(Boolean),
      ),
    ].join(",")
    syncSelectedQualificationItemsFromRow(row)
    clearSelectedWeldersMap()
    clearSpecifiedCertificateMap()
    activeQualifiedItem.value = ""
    welderTableData.value = []
    currentWelderSelectedRows.value = []
    currentWelderQualificationItem.value = ""

    if (weldMethodText) {
      const firstWeldMethod = Array.isArray(row.weldProcess)
        ? row.weldProcess[0] || weldMethodText
        : weldMethodText
      form.weldMethod = firstWeldMethod
      activeMethods.value = firstWeldMethod.includes('-') ? firstWeldMethod.split('-')[0] : firstWeldMethod
    }

    if (baseMaterialList.length) {
      form.baseMaterial = baseMaterialList
    }

    if (materialTypeTextVal) {
      // form.materialType = materialTypeTextVal
    }
  },
  { immediate: true },
)
const baseMaterialposition = ref([])
const materialTypeposition = ref([])
const weldingposition = ref([])
async function getPositionDataWithUnit() {
  const res = await getHJPositionOptions()
  if (res.code === 200) {
    weldingposition.value = res.data.map(item => ({
      label: item,
      value: item,
    }))
  }
}
//等接口，对接
async function getGYHJXM013_G34_get() {
  const res = await GYHJXM013_G34_get({LH:LH.value})
  if (res.code === 200) {
    baseMaterialposition.value = res.data.baseMaterial.map(item => ({
      label: item,
      value: item,
    }))

    materialTypeposition.value= res.data.weldMaterial.map(item => ({
      label: item,
      value: item,
    }))

  }
}

async function getGYHJXM013_G35_post() {
  const arr = props.panelRowData.baseMaterial

let list = []

if (arr.length > 0 && arr[0]) {
  // 先按 ; 分割，取前面 Q 开头部分
  const qStr = arr[0].split(';')[0]
  // 按中英文逗号分割
  list = qStr.split(/[,，]/).map(s => s.trim())
}
let wpsData = props.panelRowData.wpsNo.split('/')

  let params = {
    LH:LH.value,
    "mucai": list,
    "hancai":  props.panelRowData.hcMaterial,
    "wpsNo":wpsData[0],
    "wpsRev":wpsData[1],
    "weldProc":activeMethods.value
  }
  console.log(params,props.panelRowData,'props.panelRowData,props.panelRowData,props.panelRowDataprops.panelRowData,props.panelRowData')
  let res = await GYHJXM013_G35_post(params)
  if(res.code==200){
    form.baseMaterial = res.data.baseMaterial.map(item => item.materialClass?? item.grade)
    form.materialType = res.data.weldMaterial.map(item => item.materialClass?? item.grade)
  }

  console.log('panelRowData,panelRowData',res)
}

onMounted(async() => {

  await getPositionDataWithUnit()
  await getGYHJXM013_G34_get()
  await getGYHJXM013_G35_post()
  await fetchQuotaList()
})
</script>

<style lang="scss" scoped>
@use "@/styles/common.scss" as *;

.quota-content {
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow: hidden;
  .top {
    height: 63px;
    display: flex;
    align-items: center;
  }
}

.quota-form-card {
  // height: calc(100% - 45px - 10px);
  flex: 1;
  display: flex;
  gap: 10px;
  overflow: hidden;
  .left {
    margin-top: 155px;
    width: 150px;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
    overflow-x: auto;
    &::-webkit-scrollbar {
      width: 6px;
      height: 6px;
    }

    &::-webkit-scrollbar-thumb {
      background-color: #c1c1c1;
      border-radius: 3px;
    }
    .el-button + .el-button {
      margin-left: 0;
    }
  }
  .right {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
}

:deep(.quota-form) {
  .form-grid {
    display: flex;
    align-items: stretch;
    gap: 10px;
  }
  .el-form-item {
    width: 33%;
    .el-form-item__label {
      color: #fff !important;
      font-size: 13px;
    }
  }

  .el-input__wrapper,
  .el-textarea__wrapper {
    background: #f7f9fc !important;
    border-radius: 6px !important;
    box-shadow: none !important;
    border: 1px solid #d8dee8 !important;
  }

  .el-input__inner,
  .el-textarea__inner {
    color: #3b4451 !important;
  }
}

.weld-method-list {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  flex-wrap: nowrap;
  padding-bottom: 5px;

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

.method-btn-active {
  // min-width: 60px;
  width: 150px;
  border: none;
  color: #3f444d;
  background: linear-gradient(180deg, #f4ba36 0%, #d57a00 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35);

  &.active {
    color: #1f2329;
    background: linear-gradient(180deg, #ffbf3a 0%, #d97706 100%);
  }
}
.method-btn {
  // min-width: 60px;
  width: 150px;
  border: none;
  color: #3f444d;
  background: #eee;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35);

  &.active {
    color: #1f2329;
    background: linear-gradient(180deg, #ffbf3a 0%, #d97706 100%);
  }
}

.option-item {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
}

:deep(.x-scroll-select-v2-popper .el-select-dropdown__wrap) {
  overflow-x: auto !important;
}

:deep(.x-scroll-select-v2-popper .el-select-dropdown) {
  width: max-content !important;
  min-width: 100% !important;
  max-width: 80vw;
}

:deep(.x-scroll-select-v2-popper .el-select-dropdown__list) {
  min-width: max-content;
}

:deep(.x-scroll-select-v2-popper .el-select-dropdown__item) {
  width: max-content !important;
  min-width: 100%;
  overflow: visible !important;
  text-overflow: clip !important;
  padding-right: 20px;
}

.right-title {
  width: 150px;
  color: #fff;
  font-size: 18px;
}

.qualified-box {
  margin-left: 10px;
  flex: 1;
  height: 63px;
  min-height: 0;
  padding: 12px;
  border-radius: 6px;
  border: 1px solid #d8dee8;
  background: #f7f9fc;
  overflow-y: auto;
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
}

.qualified-item {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 5px;
  cursor: pointer;

  &.active {
    .qualified-text {
      color: #2f86ff;
      font-weight: 600;
    }
  }
}

.qualified-item__remove {
  position: relative;
  flex-shrink: 0;
  width: 14px;
  height: 14px;
  margin-top: 2px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.06);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: background-color 0.15s ease, transform 0.15s ease;

  &::before,
  &::after {
    content: "";
    position: absolute;
    top: 50%;
    left: 50%;
    width: 7px;
    height: 1.5px;
    background: #909399;
    border-radius: 1px;
  }

  &::before {
    transform: translate(-50%, -50%) rotate(45deg);
  }

  &::after {
    transform: translate(-50%, -50%) rotate(-45deg);
  }

  &:hover {
    background: rgba(245, 108, 108, 0.12);
    transform: scale(1.06);

    &::before,
    &::after {
      background: #f56c6c;
    }
  }

  &:active {
    transform: scale(0.94);
  }
}

.qualified-text {
  display: flex;
  flex: 1;
  min-width: 0;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 14px;
  color: #3b4451;
  word-break: break-all;
}

.qualification-name {
  color: inherit;
}

.qualified-item:last-child {
  margin-bottom: 0;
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

.specified-text {
  color: #2f86ff;
}

.welder-text {
  color: #3b4451;
}

.qualified-empty {
  color: #98a2b3;
  font-size: 13px;
}

.btns {
  margin-bottom: 10px;
  display: flex;
  gap: 10px;

  .btn {
    @include common-box-shadow;
    min-width: 68px;
  }
}

.table-wrapper {
  flex: 1;
  min-height: 0;
  min-width: 0;
  display: flex;
  overflow: auto;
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

:deep(.table-wrapper .el-scrollbar__wrap) {
  overflow: auto !important;
}

:deep(.table-wrapper .el-table__body-wrapper .el-scrollbar__wrap) {
  overflow: auto !important;
}

:deep(.table-wrapper .el-scrollbar__bar.is-horizontal) {
  display: block !important;
}

:deep(.table-wrapper .el-scrollbar__bar.is-vertical) {
  display: block !important;
}
:deep(.quota-form) {
  .el-select {
    height: 100% !important;
  }
}
:deep(.quota-form .el-select__selection) {
  flex-wrap: nowrap !important;
  overflow: hidden;
  min-width: 0;
}

:deep(.quota-form .el-select__selected-item) {
  min-width: 0;
  max-width: 100%;
  white-space: nowrap;
}

:deep(.quota-form .el-select__tags) {
  flex-wrap: nowrap !important;
  overflow: hidden;
  max-width: calc(100% - 28px);
}

:deep(.quota-form .el-select__tags .el-tag) {
  flex-shrink: 1;
  min-width: 0;
  max-width: 100%;
}

:deep(.quota-form .el-select__tags .el-tag__content) {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

:deep(.quota-form .el-select__wrapper) {
  overflow: hidden;
}

.operation-cell {
  display: flex;
  align-items: center;
  justify-content: center;
}

.certificate-cell,
.welder-cell {
  display: flex;
  align-items: center;
  justify-content: center;
}

.welder-link {
  padding: 0;
  border: none;
  background: transparent;
  color: #2f86ff;
  cursor: pointer;
  font-size: 13px;
}

.welder-dialog-title {
  margin-bottom: 12px;
  color: #fff;
}

.welder-dialog-table {
  min-height: 0;
}

.welder-dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>
