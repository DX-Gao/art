import {
  getHfParenMatch,
  getHfRangeMatch,
  isValidHfCompound,
  normalizeHfSymbols,
} from "./validateHfNo.js"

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

    const width = Math.max(startNum.length, endNum.length)
    const result = []
    for (let i = start; i <= end; i += 1) {
      result.push(`${startPrefix}${String(i).padStart(width, "0")}`)
    }

    return result
  }

  return [str]
}

function expandHfItem(str) {
  const normalized = normalizeHfSymbols(str).trim()

  if (isValidHfCompound(normalized)) {
    const [baseCode, suffixText] = normalized.split("+")
    return suffixText
      .split("/")
      .map(suffix => suffix.trim())
      .filter(Boolean)
      .map(suffix => `${baseCode}+${suffix}`)
  }

  if (getHfParenMatch(normalized)) {
    return [normalized]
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
