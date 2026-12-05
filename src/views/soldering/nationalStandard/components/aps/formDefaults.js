export function normalizeWeldingMethod(value) {
  if (Array.isArray(value)) {
    return value.map(item => String(item ?? "").trim()).filter(Boolean)
  }
  if (value == null || value === "") {
    return []
  }
  const str = String(value).trim()
  if (!str) return []
  if (str.startsWith("[") && str.endsWith("]")) {
    try {
      const parsed = JSON.parse(str)
      if (Array.isArray(parsed)) {
        return normalizeWeldingMethod(parsed)
      }
    } catch {
      // ignore invalid json
    }
  }
  return str
    .split(/[+,&|、/]+/)
    .map(item => item.trim())
    .filter(Boolean)
}

export function formatWeldingMethodDisplay(value) {
  return normalizeWeldingMethod(value).join("+")
}

export const FILLER_METALS_HEADER_NAME = "*FILLER METALS (QW-404) 填充金属"

export function createFillerMetalsHeaderRow() {
  return {
    name: FILLER_METALS_HEADER_NAME,
    value1: "",
    value2: "",
    value3: "",
  }
}

export function createDefaultFillerMetals() {
  return [
    FILLER_METALS_HEADER_NAME,
    "Spec. No. (SFA)",
    "AWS No. (Class)",
    "F-No.",
    "A-No.",
    "Size of Filler Metals 填充金属尺寸",
    "Filler Metal Product Form 填充金属产品形式",
    "Supplemental Filler Metal 附加填充金属",
    "Weld Metal 接头金属",
    "Deposited Thickness 熔敷厚度",
    "Groove 坡口接头",
    "Fillet 角接头",
    "Electrode-Flux (Class) 焊丝-焊剂（分类号）",
    "Flux Type 焊剂类型",
    "Flux Trade Name 焊剂商标名称",
    "Consumable Insert 可熔化嵌条",
  ].map(name => ({
    name,
    value1: "",
    value2: "",
    value3: "",
  }))
}

export function ensureFillerMetalsHeader(fillerMetals) {
  const metals = Array.isArray(fillerMetals) ? [...fillerMetals] : []
  if (metals.length === 0) {
    return createDefaultFillerMetals()
  }
  const hasHeader = metals.some(item => item?.name === FILLER_METALS_HEADER_NAME)
  if (!hasHeader) {
    metals.unshift(createFillerMetalsHeaderRow())
  }
  return metals
}

/**
 * 创建美标 WPS 电特性表格的默认三行数据。
 * @returns {Array} 默认电特性明细行。
 */
export function normalizeDataSourceRow(item = {}) {
  const volts = item.detailVoltsRange ?? item.voltage ?? ""
  const speed = item.detailTravelSpeedRange ?? item.travelSpeed ?? ""
  return {
    ...item,
    types: item.types ?? item.detailMechanization ?? "",
    detailAmpsRange: item.detailAmpsRange ?? item.amperage ?? "",
    voltage0: String(volts).split("~")[0] || "",
    voltage1: String(volts).split("~")[1] || "",
    travelSpeed0: String(speed).split("~")[0] || "",
    travelSpeed1: String(speed).split("~")[1] || "",
  }
}

export function serializeDataSourceRow(item = {}) {
  const { voltage0, voltage1, travelSpeed0, travelSpeed1, ...rest } = item
  return {
    ...rest,
    detailVoltsRange: `${voltage0 ?? ""}~${voltage1 ?? ""}`,
    detailTravelSpeedRange: `${travelSpeed0 ?? ""}~${travelSpeed1 ?? ""}`,
  }
}

export function createDefaultDataSource() {
  return Array.from({ length: 3 }, () =>
    normalizeDataSourceRow({
      weldPass: "",
      detailProcess: "",
      types: "",
      detailClassification: "",
      detailDiameter: "Φ",
      detailCurrentType: "",
      detailAmpsRange: "",
      detailVoltsRange: "",
      detailTravelSpeedRange: "",
      detailOtherRemark: "",
    }),
  )
}

/**
 * 补齐 APS 表单的默认结构，并规范化后端返回的字段值。
 * @param {Object} formValue - 后端返回或待编辑的 APS 表单数据。
 * @returns {Object} 可直接绑定到 APS 表单的数据。
 */
export function withApsArrayDefaults(formValue = {}) {
  return {
    ...formValue,
    // 未勾选冲击的记录必须覆盖上一条记录的勾选状态。
    impact: formValue.impact === "冲击" ? "冲击" : "",
    weldingMethod: normalizeWeldingMethod(formValue.weldingMethod),
    fillerMetals: ensureFillerMetalsHeader(formValue.fillerMetals),
    dataSource:
      Array.isArray(formValue.dataSource) && formValue.dataSource.length > 0
        ? formValue.dataSource.map(normalizeDataSourceRow)
        : createDefaultDataSource(),
  }
}
