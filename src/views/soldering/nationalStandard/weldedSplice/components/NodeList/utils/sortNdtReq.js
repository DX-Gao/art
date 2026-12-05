const NDT_REQ_SORT_ORDER = ["VT", "RT", "UT", "MT", "PT"]
const NDT_REQ_METHOD_PATTERN = /(?:^|[^A-Z])(VT|RT|UT|MT|PT)(?=[^A-Z]|$)/i

function getNdtReqSortRank(value) {
  const method = String(value ?? "").toUpperCase().match(NDT_REQ_METHOD_PATTERN)?.[1] || ""
  const order = NDT_REQ_SORT_ORDER.indexOf(method)
  return order === -1 ? NDT_REQ_SORT_ORDER.length : order
}

/** VT、RT、UT、MT、PT 在前，其余保持原有相对顺序排在后面 */
export function sortNdtReqItems(list = []) {
  return list
    .map((item, index) => ({
      item,
      index,
      order: getNdtReqSortRank(item),
    }))
    .sort((a, b) => a.order - b.order || a.index - b.index)
    .map(({ item }) => item)
}
