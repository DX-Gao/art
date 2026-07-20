function normalizeSignaturePart(value) {
  return String(value ?? "").trim()
}

function toQuotaNumber(value) {
  const numberValue = Number(value)
  return Number.isFinite(numberValue) ? Number(numberValue.toFixed(2)) : 0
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
  return [
    item.weldProcess ?? item.hjFf,
    item.mname ?? item.hcHjPh,
  ]
    .map(normalizeSignaturePart)
    .join("|")
}

export function distributeQuotaResultsToGrid({
  columns = [],
  rows = [],
  results = [],
} = {}) {
  let matchedCount = 0

  results.forEach(result => {
    const resultSpecification = normalizeSignaturePart(
      result.packagestd ?? result.hcGg,
    )
    const matchedColumns = resultSpecification
      ? columns.filter(
          column =>
            getQuotaResultSignature(column) === getQuotaResultSignature(result),
        )
      : columns.filter(
          column => getQuotaResultPrefix(column) === getQuotaResultPrefix(result),
        )

    matchedColumns.forEach(matchedColumn => {
      const cells = rows
        .map(row => row?.cells?.find(cell => cell.columnKey === matchedColumn.columnKey))
        .filter(Boolean)
      if (!cells.length) return

      const targetWeight = toQuotaNumber(result.yl ?? result.computedNum)
      const averageWeight = toQuotaNumber(targetWeight / cells.length)

      cells.forEach((cell, index) => {
        const isLastCell = index === cells.length - 1
        cell.computedNum = isLastCell
          ? toQuotaNumber(targetWeight - averageWeight * (cells.length - 1))
          : averageWeight
      })
      matchedCount += 1
    })
  })

  return matchedCount
}
