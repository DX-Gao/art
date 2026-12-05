import {
  expandSlashSeries,
  getHfParenMatch,
  getHfRangeMatch,
  isValidHfCode,
  isValidHfCompound,
  isValidHfGeneral,
  normalizeHfSymbols,
} from "./validateHfNo.js"

/** 仅当起始编号本身带前导 0（如 A01）时才补零；A1~A10 应得到 A1…A10，而不是 A01 */
function formatHfSeqNumber(num, templateNumStr = "") {
  const text = String(num)
  const template = String(templateNumStr ?? "")
  if (template.length > 1 && template.startsWith("0")) {
    return text.padStart(template.length, "0")
  }
  return text
}

function expandRange(str) {
  const normalized = String(str ?? "").trim()
  const rangeMatch = getHfRangeMatch(normalized)

  if (rangeMatch) {
    const [, startPrefix = "", startNum, endPrefix = "", endNum] = rangeMatch

    if (startPrefix !== endPrefix) {
      return [str]
    }

    const start = parseInt(startNum, 10)
    const end = parseInt(endNum, 10)

    if (isNaN(start) || isNaN(end) || start > end) {
      return [str]
    }

    if (end - start > 1000) {
      return [str]
    }

    const result = []
    for (let i = start; i <= end; i += 1) {
      result.push(`${startPrefix}${formatHfSeqNumber(i, startNum)}`)
    }

    return result
  }

  return [str]
}

export function expandHfItem(str) {
  const normalized = normalizeHfSymbols(str).trim()

  if (isValidHfCompound(normalized)) {
    const plusIndex = normalized.indexOf("+")
    const baseCode = normalized.slice(0, plusIndex)
    const suffixText = normalized.slice(plusIndex + 1)
    return expandSlashSeries(suffixText).map(suffix => `${baseCode}+${suffix}`)
  }

  if (getHfParenMatch(normalized)) {
    return [normalized]
  }

  const slashExpanded = expandSlashSeries(normalized)
  if (
    slashExpanded.length > 1 &&
    slashExpanded.every(item => isValidHfCode(item) || isValidHfGeneral(item))
  ) {
    return slashExpanded.flatMap(item => expandRange(item))
  }

  return expandRange(normalized)
}

export function expandHfNoItems(raw = "") {
  const normalized = normalizeHfSymbols(raw).trim()
  if (!normalized) return []

  return normalized
    .split(",")
    .map(item => item.trim())
    .filter(Boolean)
    .flatMap(part => expandHfItem(part))
    .map(item => String(item).trim())
    .filter(Boolean)
}

export function countExpandedHfNo(raw = "") {
  return expandHfNoItems(raw).length
}
