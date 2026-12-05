export const HF_NO_ERROR_TIP =
  "支持：中文/大写英文，格式如 A1、A1-1、接头1、张三(Q1)、A1+S1、A1-1+S1/2/3、A1~A10，多编号用逗号分隔"

const HF_CODE_WITH_DIGIT_REG = /^[\u4e00-\u9fa5A-Z]+\d+(?:-\d+)*$/
const HF_PURE_CHINESE_REG = /^[\u4e00-\u9fa5]+$/
const HF_PAREN_BASE_FORBIDDEN_REG = /[(),~]/

/** 与细节图 compressIDs_V26 / checkWeldCodeValid 保持一致 */
export const HF_GENERAL_WELD_REG =
  /^[A-Za-z\u4e00-\u9fa5][A-Za-z0-9\u4e00-\u9fa5\-~+\/()]*$/

export function normalizeHfSymbols(raw) {
  return String(raw ?? "")
    .replace(/[\uFF0C\u3001]/g, ",")
    .replace(/\uFF0B/g, "+")
    .replace(/\uFF0F/g, "/")
    .replace(/[\uFF5E\u301C]/g, "~")
    .replace(/\uFF08/g, "(")
    .replace(/\uFF09/g, ")")
}

/** S1/2/3 → S1,S2,S3；A3-1/2 → A3-1,A3-2 */
export function expandSlashSeries(token = "") {
  const parts = String(token ?? "")
    .split("/")
    .map(item => item.trim())
    .filter(Boolean)
  if (parts.length <= 1) return parts

  const first = parts[0]
  const prefixMatch = first.match(/^(.*?)(\d+)$/)
  if (!prefixMatch) return parts

  const prefix = prefixMatch[1]
  return parts.map((part, index) => {
    if (index === 0) return part
    if (/^\d+$/.test(part)) return `${prefix}${part}`
    return part
  })
}

export function getHfParenMatch(item) {
  const text = String(item ?? "").trim()
  const match = text.match(/^(.+)\(([^)]+)\)$/)
  if (!match) return null
  return {
    base: match[1].trim(),
    suffix: match[2].trim(),
  }
}

export function isValidHfCode(value) {
  const text = String(value ?? "").trim()
  if (!text) return false
  return HF_CODE_WITH_DIGIT_REG.test(text) || HF_PURE_CHINESE_REG.test(text)
}

export function isValidHfParenBase(base) {
  const text = String(base ?? "").trim()
  return Boolean(text) && !HF_PAREN_BASE_FORBIDDEN_REG.test(text)
}

export function isValidHfParenSuffix(suffix) {
  return Boolean(String(suffix ?? "").trim())
}

/** 括号写法：张三(Q1)、焊缝(01)、A1(任意备注) */
export function isValidHfWithParen(item) {
  const parsed = getHfParenMatch(item)
  if (!parsed) return false
  return isValidHfParenBase(parsed.base) && isValidHfParenSuffix(parsed.suffix)
}

export function isValidHfBaseCode(value) {
  return isValidHfCode(value) || isValidHfWithParen(value)
}

export function getHfRangeMatch(item) {
  return String(item ?? "")
    .trim()
    .match(/^([\u4e00-\u9fa5A-Z]+)(\d+)~([\u4e00-\u9fa5A-Z]+)(\d+)$/)
}

export function isValidHfRange(item) {
  const match = getHfRangeMatch(item)
  if (!match) return false

  const [, startPrefix, startNum, endPrefix, endNum] = match
  const start = Number(startNum)
  const end = Number(endNum)
  return startPrefix === endPrefix && start <= end && end - start <= 1000
}

export function isValidHfGeneral(value) {
  const text = String(value ?? "").trim()
  if (!text) return false
  if (/^[a-z]/.test(text)) return false
  return HF_GENERAL_WELD_REG.test(text)
}

function isValidHfSuffixToken(value = "") {
  const text = String(value ?? "").trim()
  return isValidHfCode(text) || isValidHfWithParen(text) || isValidHfGeneral(text)
}

export function isValidHfCompound(item) {
  const parts = String(item ?? "")
    .trim()
    .split("+")
  if (parts.length !== 2) return false

  const [baseCode, suffixText] = parts
  const suffixList = expandSlashSeries(suffixText)
  return (
    isValidHfBaseCode(baseCode) &&
    suffixList.length > 0 &&
    suffixList.every(suffix => isValidHfSuffixToken(suffix))
  )
}

export function isValidHfItem(item) {
  const text = String(item ?? "").trim()
  if (!text) return true

  return (
    isValidHfWithParen(text) ||
    isValidHfCode(text) ||
    isValidHfCompound(text) ||
    isValidHfRange(text) ||
    isValidHfGeneral(text)
  )
}

export function getInvalidHfItem(raw) {
  const normalized = normalizeHfSymbols(raw)
  const items = normalized
    .split(",")
    .map(item => item.trim())
    .filter(Boolean)

  return items.find(item => !isValidHfItem(item)) || ""
}
