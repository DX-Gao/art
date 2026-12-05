import { expandHfNoItems } from "../NodeList/utils/expandHfNo.js"

function normalizeSignaturePart(value) {
  return String(value ?? "").trim()
}

function normalizeWpsNoKey(value = "") {
  return String(value ?? "")
    .trim()
    .split(/[/,]/)
    .map(item => item.trim())
    .filter(Boolean)[0]
    .toLowerCase()
}

function pickFirstQuotaNumber(...values) {
  for (const raw of values) {
    if (raw === null || raw === undefined || raw === "") continue
    const numberValue = Number(raw)
    if (Number.isFinite(numberValue)) {
      return Number(numberValue.toFixed(2))
    }
  }
  return 0
}

export function extractQuotaComputedNum(item = {}) {
  if (item === null || item === undefined) return 0
  if (typeof item !== "object") {
    return pickFirstQuotaNumber(item)
  }

  return pickFirstQuotaNumber(
    item?.computedNum,
    item?.deNum,
    item?.yl,
    item?.YL,
    item?.weight,
    item?.num,
    item?.value,
  )
}

export function normalizeQuotaResultFields(item = {}) {
  return {
    ...item,
    LH: item.LH ?? item.lh ?? "",
    hfNo: String(item.hfNo ?? "").trim(),
    hfVer: String(item.hfVer ?? item.revStatus ?? "")
      .trim()
      .replace(/^Rev\.?/i, ""),
    wpsNo: item.wpsNo,
    weldProcess: item.weldProcess ?? item.hjFf ?? "",
    mname: item.mname ?? item.hcHjPh ?? "",
    packagestd: item.packagestd ?? item.hcGg ?? "",
    computedNum: extractQuotaComputedNum(item),
  }
}

export function getQuotaResultSignature(item = {}) {
  return [
    item.weldProcess ?? item.hjFf,
    item.mname ?? item.hcHjPh,
    item.packagestd ?? item.hcGg,
  ]
    .map(normalizeSignaturePart)
    .join("|")
}

function getQuotaResultPrefix(item = {}) {
  return [item.weldProcess ?? item.hjFf, item.mname ?? item.hcHjPh]
    .map(normalizeSignaturePart)
    .join("|")
}

export function isQuotaHfNoMatched(itemHfNo, targetHfNo) {
  const target = String(targetHfNo ?? "").trim()
  if (!target) return true

  const source = String(itemHfNo ?? "").trim()
  if (!source) return true
  if (source === target) return true

  const sourceNodes = expandHfNoItems(source)
  if (sourceNodes.includes(target)) return true

  const targetNodes = expandHfNoItems(target)
  if (targetNodes.some(node => sourceNodes.includes(node))) return true

  return source
    .split(",")
    .map(item => item.trim())
    .filter(Boolean)
    .includes(target)
}

export function isQuotaWpsNoMatched(itemWpsNo, targetWpsNo) {
  const target = String(targetWpsNo ?? "").trim()
  if (!target) return true

  const source = String(itemWpsNo ?? "").trim()
  if (!source) return true
  if (source === target) return true

  const sourceBase = normalizeWpsNoKey(source)
  const targetBase = normalizeWpsNoKey(target)
  if (sourceBase && targetBase && sourceBase === targetBase) return true

  const splitValues = value =>
    String(value ?? "")
      .split(",")
      .map(item => item.trim())
      .filter(Boolean)

  const sourceList = splitValues(source)
  const targetList = splitValues(target)
  return (
    sourceList.some(item => targetList.includes(item)) ||
    targetList.some(item => sourceList.includes(item)) ||
    sourceList.some(item => normalizeWpsNoKey(item) === targetBase) ||
    targetList.some(item => normalizeWpsNoKey(item) === sourceBase)
  )
}

function isQuotaSignatureMatched(item, column) {
  const signature = column?.signature ?? getQuotaResultSignature(column)
  return getQuotaResultSignature(item) === signature
}

function pickBestQuotaResultItem(items = []) {
  if (!items.length) return null
  return items.reduce((best, item) => {
    if (!best) return item
    return extractQuotaComputedNum(item) >= extractQuotaComputedNum(best) ? item : best
  }, null)
}

export function findQuotaResultItemForCell(normalizedList, hfNo, column, wpsNo = "") {
  const normalizedHfNo = String(hfNo ?? "").trim()
  const normalizedWpsNo = String(wpsNo ?? "").trim()

  const signatureMatches = normalizedList.filter(item => isQuotaSignatureMatched(item, column))
  if (!signatureMatches.length) return null

  const exactMatches = signatureMatches.filter(item => {
    if (!isQuotaHfNoMatched(item?.hfNo, normalizedHfNo)) return false
    if (!isQuotaWpsNoMatched(item?.wpsNo, normalizedWpsNo)) return false
    return true
  })

  if (exactMatches.length) {
    return pickBestQuotaResultItem(exactMatches)
  }

  const hfMatches = signatureMatches.filter(item =>
    isQuotaHfNoMatched(item?.hfNo, normalizedHfNo),
  )
  if (hfMatches.length) {
    return pickBestQuotaResultItem(hfMatches)
  }

  if (signatureMatches.length === 1) {
    return signatureMatches[0]
  }

  return null
}

function findMatchedColumns(columns = [], result = {}) {
  const normalizedResult = normalizeQuotaResultFields(result)
  const resultSpecification = normalizeSignaturePart(normalizedResult.packagestd)

  let matchedColumns = resultSpecification
    ? columns.filter(
        column => getQuotaResultSignature(column) === getQuotaResultSignature(normalizedResult),
      )
    : columns.filter(
        column => getQuotaResultPrefix(column) === getQuotaResultPrefix(normalizedResult),
      )

  if (!matchedColumns.length && resultSpecification) {
    matchedColumns = columns.filter(
      column => getQuotaResultPrefix(column) === getQuotaResultPrefix(normalizedResult),
    )
  }

  return matchedColumns
}

export function distributeQuotaResultsToGrid({
  columns = [],
  rows = [],
  results = [],
} = {}) {
  let matchedCount = 0

  results.forEach(result => {
    const normalizedResult = normalizeQuotaResultFields(result)
    const matchedColumns = findMatchedColumns(columns, normalizedResult)

    matchedColumns.forEach(matchedColumn => {
      const cells = rows
        .map(row => row?.cells?.find(cell => cell.columnKey === matchedColumn.columnKey))
        .filter(Boolean)
      if (!cells.length) return

      const targetWeight = extractQuotaComputedNum(normalizedResult)
      const averageWeight = extractQuotaComputedNum(targetWeight / cells.length)

      cells.forEach((cell, index) => {
        const isLastCell = index === cells.length - 1
        cell.computedNum = isLastCell
          ? extractQuotaComputedNum(targetWeight - averageWeight * (cells.length - 1))
          : averageWeight
      })
      matchedCount += 1
    })
  })

  return matchedCount
}
