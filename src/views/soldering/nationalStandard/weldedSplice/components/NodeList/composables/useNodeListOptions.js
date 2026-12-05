import { computed, ref } from "vue"
import {
  aggregateParentBaseMaterialFromChildren,
  formatBaseMaterialForInput,
  replaceLastBaseMaterialInInput,
} from "../utils/parseBaseMaterialInput"
import { sortNdtReqItems } from "../utils/sortNdtReq.js"

const MAX_BASE_MATERIAL_COUNT = 3
const MAX_HC_MATERIAL_COUNT = 4

function createOptionsLoader(getCacheKey, loadFn) {
  const cache = {
    key: "",
    loaded: false,
    promise: null,
  }

  const run = async (force = false) => {
    const key = String(getCacheKey() ?? "")
    if (!force && cache.loaded && cache.key === key) {
      return
    }
    if (!force && cache.promise && cache.key === key) {
      return cache.promise
    }

    cache.key = key
    cache.promise = Promise.resolve()
      .then(() => loadFn())
      .then(() => {
        cache.loaded = true
      })
      .finally(() => {
        cache.promise = null
      })
    return cache.promise
  }

  run.reset = () => {
    cache.key = ""
    cache.loaded = false
    cache.promise = null
  }

  return run
}

// Collect left-panel state and behaviors in one module to slim the page component.
export function useNodeListOptions({
  LH,
  EditActive,
  editRowType,
  tableData,
  BaseModel,
  selectBaseModel,
  selectbaseType,
  selectBaseMaterial,
  selectHcMaterial,
  selectNdtReq,
  hjList,
  hjactive,
  getBaseMaterialOptions,
  getWeldMethodOptions,
  getWeldMaterialOptions,
  getNdtReqOptions,
  ElMessage,
  syncNodeFamilyFields,
  clearBaseMaterialInput,
  getBaseMaterialInput,
  setBaseMaterialInput,
  commitBaseMaterialFromSidebar,
}) {
  // 焊材、无损检测要求、焊接方法的待选列表。
  const hcMaterialList = ref([])
  const ndtList = ref([])
  const weldProcessList = ref([])

  // 当前是否处于焊材编辑态。
  const isEditHcMaterial = computed(() => editRowType.value.name === "hcMaterial")

  // 当前是否处于无损检测要求编辑态。
  const isEditNdtReq = computed(() => editRowType.value.name === "ndtReq")

  // 当前是否处于焊接方法编辑态。
  const isEditWeldProcess = computed(() => editRowType.value.name === "weldProcess")

  // 根据当前编辑字段返回数组型单元格的配置，便于统一复用逻辑。
  function getOptionCellConfig(field = editRowType.value.name) {
    const optionCellConfigMap = {
      hcMaterial: {
        field: "hcMaterial",
        selectedRef: selectHcMaterial,
        optionsRef: hcMaterialList,
        fetchOptions: getHcMaterialOptions,
      },
      ndtReq: {
        field: "ndtReq",
        selectedRef: selectNdtReq,
        optionsRef: ndtList,
        fetchOptions: getNdtList,
      },
      weldProcess: {
        field: "weldProcess",
        selectedRef: hjactive,
        optionsRef: weldProcessList,
        fetchOptions: loadWeldProcessOptionsForRow,
      },
    }

    return optionCellConfigMap[field] || null
  }

  // 当前编辑字段对应的已选列表。无损检测按 VT、RT、UT、MT、PT 排在前面。
  const currentSelectedOptionList = computed(() => {
    const config = getOptionCellConfig()
    const list = config ? config.selectedRef.value : []
    return config?.field === "ndtReq" ? sortNdtReqItems(list) : list
  })

  // 当前编辑字段对应的待选列表。无损检测按 VT、RT、UT、MT、PT 排在前面。
  const currentOptionList = computed(() => {
    const config = getOptionCellConfig()
    const list = config ? config.optionsRef.value : []
    return config?.field === "ndtReq" ? sortNdtReqItems(list) : list
  })

  // 切换编辑单元格时清空数组型字段的已选状态，避免串数据。
  function clearOptionSelections() {
    selectHcMaterial.value = []
    selectNdtReq.value = []
    hjactive.value = []
  }

  // 打开数组型字段编辑态时，初始化已选值并重新拉取待选数据。
  async function openOptionCellEditor(field, row) {
    const config = getOptionCellConfig(field)
    if (!config) return

    EditActive.value = 2
    const selected = Array.isArray(row?.[field]) ? [...row[field]] : []
    config.selectedRef.value = field === "ndtReq" ? sortNdtReqItems(selected) : selected
    await config.fetchOptions(row)
  }

  // 获取母材待选数据，并拆分成常用规格和其余规格两组。
  async function loadBaseMaterialOptions() {
    const { data } = await getBaseMaterialOptions({
      LH: LH?.value,
    })
    const materialOptions = Array.isArray(data)
      ? data.map(item => ({
          grade: String(item?.grade ?? "").trim(),
          specs: Array.isArray(item?.specs)
            ? item.specs.map(spec => String(spec ?? "").trim()).filter(Boolean)
            : [],
        }))
      : []
    const grade = materialOptions.map(item => item.grade).filter(Boolean)

    BaseModel.value = {
      data: materialOptions,
      grade,
      specsTop: [],
      specsRest: [],
    }
  }

  const getBaseMaterial = createOptionsLoader(
    () => LH?.value,
    loadBaseMaterialOptions,
  )

  // 根据当前选中的母材牌号刷新规格列表。
  function syncBaseSpecsByGrade(gradeValue = selectBaseModel.value) {
    const currentGrade = String(gradeValue ?? "").trim()
    const materialOptions = Array.isArray(BaseModel.value?.data)
      ? BaseModel.value.data
      : []
    const matchedItem =
      materialOptions.find(item => String(item?.grade ?? "").trim() === currentGrade) ||
      null
    const specs = Array.isArray(matchedItem?.specs) ? matchedItem.specs : []

    BaseModel.value.specsTop = specs.slice(0, 15)
    BaseModel.value.specsRest = specs.slice(15)
  }

  // 根据令号/工艺规程获取焊接方法列表，并区分前端展示名称与提交名称。
  async function loadWeldProcessOptions(wpsNo = "") {
    const currentLH = String(LH?.value ?? "").trim()
    if (!currentLH) {
      hjList.value = []
      weldProcessList.value = []
      return
    }

    const params = { LH: currentLH }
    const normalizedWpsNo = String(wpsNo ?? "").trim()
    if (normalizedWpsNo) {
      params.wpsNo = normalizedWpsNo
    }

    const { data } = await getWeldMethodOptions(params)
    hjList.value = Array.isArray(data)
      ? data.map(item => ({
          label: item?.hjEName || item?.hjName || "",
          value: item?.hjName || "",
        }))
      : []
    weldProcessList.value = hjList.value
      .map(item => String(item?.value ?? "").trim())
      .filter(Boolean)
    removeSelectedCurrentOptionsFromList(getOptionCellConfig("weldProcess"))
  }

  async function loadWeldProcessOptionsForRow(row) {
    await loadWeldProcessOptions(String(row?.wpsNo ?? "").trim())
  }

  const getWeldMethodList = createOptionsLoader(
    () => LH?.value,
    () => loadWeldProcessOptions(),
  )

  // 根据令号获取焊材待选项，并剔除当前已选值。
  async function loadHcMaterialOptions() {
    const currentLH = String(LH?.value ?? "").trim()
    if (!currentLH) {
      hcMaterialList.value = []
      return
    }

    const { data } = await getWeldMaterialOptions({ LH: currentLH })
    hcMaterialList.value = Array.isArray(data) ? data : []
    removeSelectedCurrentOptionsFromList(getOptionCellConfig("hcMaterial"))
  }

  const getHcMaterialOptions = createOptionsLoader(
    () => LH?.value,
    loadHcMaterialOptions,
  )

  // 获取无损检测要求待选项，并剔除当前已选值。
  async function loadNdtOptions() {
    const { data } = await getNdtReqOptions({
      LH: LH?.value,
    })
    ndtList.value = sortNdtReqItems(Array.isArray(data) ? data : [])
    removeSelectedCurrentOptionsFromList(getOptionCellConfig("ndtReq"))
  }

  const getNdtList = createOptionsLoader(
    () => LH?.value,
    loadNdtOptions,
  )

  function resetOptionsFetchCache() {
    getBaseMaterial.reset()
    getWeldMethodList.reset()
    getHcMaterialOptions.reset()
    getNdtList.reset()
  }

  // 将数组型字段的已选数据同步回当前父行，保证表格展示即时更新。
  function syncCurrentOptionToRow(config = getOptionCellConfig()) {
    if (!config) return

    const { index, name } = editRowType.value
    if (index === undefined || index < 0 || name !== config.field) return
    if (!tableData.value[index]) return

    tableData.value[index][name] = [...config.selectedRef.value]
    syncNodeFamilyFields?.(tableData.value[index])
  }

  // 从待选列表里批量剔除已选项，避免左右区域重复显示。
  function removeSelectedCurrentOptionsFromList(config = getOptionCellConfig()) {
    if (!config) return

    const selectedSet = new Set(
      config.selectedRef.value.map(item => String(item ?? "").trim()),
    )

    config.optionsRef.value = config.optionsRef.value.filter(
      item => !selectedSet.has(String(item ?? "").trim()),
    )
  }

  // 双击待选项后加入已选区，并同步到表格当前编辑行。
  function addCurrentOptionItem(value, config = getOptionCellConfig()) {
    if (!config) return

    const optionText = String(value ?? "").trim()
    if (!optionText) return

    if (config.selectedRef.value.includes(optionText)) {
      return
    }

    if (
      config.field === "hcMaterial" &&
      config.selectedRef.value.length >= MAX_HC_MATERIAL_COUNT
    ) {
      ElMessage.warning(`焊接材料最多选择${MAX_HC_MATERIAL_COUNT}个`)
      return
    }

    config.selectedRef.value.push(optionText)
    if (config.field === "ndtReq") {
      config.selectedRef.value = sortNdtReqItems(config.selectedRef.value)
    }
    config.optionsRef.value = config.optionsRef.value.filter(
      item => String(item ?? "").trim() !== optionText,
    )
    syncCurrentOptionToRow(config)
  }

  // 双击已选项后移除，并回填到待选列表顶部。
  function removeCurrentOption(value, config = getOptionCellConfig()) {
    if (!config) return

    const optionText = String(value ?? "").trim()
    if (!optionText) return

    config.selectedRef.value = config.selectedRef.value.filter(
      item => String(item ?? "").trim() !== optionText,
    )

    const exists = config.optionsRef.value.some(
      item => String(item ?? "").trim() === optionText,
    )
    if (!exists) {
      config.optionsRef.value.unshift(optionText)
    }
    if (config.field === "ndtReq") {
      config.selectedRef.value = sortNdtReqItems(config.selectedRef.value)
      config.optionsRef.value = sortNdtReqItems(config.optionsRef.value)
    }

    syncCurrentOptionToRow(config)
  }

  // 已选区统一删除入口，交给 removeCurrentOption 处理。
  function removeCurrentOptionItem(value) {
    removeCurrentOption(value)
  }

  // 子行母材变更后刷新母行汇总，不波及其他子行。
  function refreshParentBaseMaterialSummary(targetRow) {
    if (!targetRow) return
    const parentRow = tableData.value.find(
      row =>
        Array.isArray(row?.children) &&
        row.children.some(child => String(child?.id ?? "") === String(targetRow?.id ?? "")),
    )
    if (!parentRow) return
    const aggregated = aggregateParentBaseMaterialFromChildren(parentRow.children)
    parentRow.baseMaterial = aggregated ? [aggregated] : []
  }

  // 当前编辑目标行：母材编辑时优先取子行。
  function getEditTargetRow() {
    const { index, name, childId } = editRowType.value
    if (index === undefined || index < 0 || !name) return null
    const parentRow = tableData.value[index]
    if (!parentRow) return null
    if (name === "baseMaterial" && childId) {
      return (
        parentRow.children?.find(
          child => String(child?.id ?? "") === String(childId),
        ) ?? null
      )
    }
    return parentRow
  }

  // 左侧点选母材：末尾有逗号就拼接；已有多条且末尾无逗号时只替换最后一条。
  function selectbase(val) {
    if (getOptionCellConfig()) {
      addCurrentOptionItem(val)
      return
    }

    const grade = String(val ?? "").trim()
    selectBaseModel.value = grade
    selectbaseType.value = ""
    syncBaseSpecsByGrade(grade)
    if (!grade) return

    setBaseMaterialInput?.(
      replaceLastBaseMaterialInInput(getBaseMaterialInput?.(), grade),
    )
  }

  // 选择规格后与牌号拼成完整母材，写入编辑框并自动提交，可继续选下一条规格。
  function changeJtModel(val) {
    const spec = String(val ?? "").trim()
    selectbaseType.value = spec
    if (!selectBaseModel.value) {
      return ElMessage.warning("请先选择母材牌号")
    }
    if (!spec) return

    const formatted = formatBaseMaterialForInput(
      `${selectBaseModel.value ?? ""} ${spec}`.trim(),
    )
    setBaseMaterialInput?.(
      replaceLastBaseMaterialInInput(getBaseMaterialInput?.(), formatted),
    )

    commitBaseMaterialFromSidebar?.()
  }

  // 双击删除已选母材，并同步回当前编辑行。
  function delhanderbase(val) {
    selectBaseMaterial.value = selectBaseMaterial.value.filter(
      item => String(item ?? "").trim() !== String(val ?? "").trim(),
    )
    clearBaseMaterialInput?.()
    const { name } = editRowType.value
    const targetRow = getEditTargetRow()
    if (targetRow && name) {
      targetRow[name] = selectBaseMaterial.value
      if (name === "baseMaterial") {
        refreshParentBaseMaterialSummary(targetRow)
      } else {
        syncNodeFamilyFields?.(targetRow)
      }
    }
    clearBaseMaterialSelection()
  }

  // 清空母材牌号与规格的当前选中态。
  function clearBaseMaterialSelection() {
    selectbaseType.value = ""
    selectBaseModel.value = ""
    syncBaseSpecsByGrade("")
  }

  // 双击焊接方法待选项时加入已选（与焊材/无损检测一致，由 selectbase 统一入口处理）。
  function selectHj(val) {
    if (getOptionCellConfig("weldProcess")) {
      addCurrentOptionItem(val, getOptionCellConfig("weldProcess"))
      return
    }

    const weldName = String(val ?? "").trim()
    if (!weldName) return

    const nameIndex = hjactive.value.findIndex(name => name === weldName)
    if (nameIndex !== -1) {
      hjactive.value.splice(nameIndex, 1)
    } else {
      hjactive.value.push(weldName)
    }

    const { index, name } = editRowType.value
    if (index !== undefined && index > -1 && name === "weldProcess") {
      tableData.value[index][name] = [...hjactive.value]
      syncNodeFamilyFields?.(tableData.value[index])
    }
  }

  // 统一导出左侧选择区需要的状态与操作。
  return {
    hcMaterialList,
    ndtList,
    weldProcessList,
    isEditHcMaterial,
    isEditNdtReq,
    isEditWeldProcess,
    currentSelectedOptionList,
    currentOptionList,
    getOptionCellConfig,
    clearOptionSelections,
    openOptionCellEditor,
    getBaseMaterial,
    syncBaseSpecsByGrade,
    getWeldMethodList,
    getHcMaterialOptions,
    getNdtList,
    loadWeldProcessOptionsForRow,
    resetOptionsFetchCache,
    syncCurrentOptionToRow,
    addCurrentOptionItem,
    removeCurrentOptionItem,
    selectbase,
    changeJtModel,
    delhanderbase,
    selectHj,
  }
}
