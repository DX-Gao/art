const COMMA_CHARS = /[\uFF0C,]+/g

/** 规范焊接方法输入：统一为英文逗号 */
export function normalizeWeldProcessInput(raw = "") {
  return String(raw ?? "").replace(COMMA_CHARS, ",")
}

/** 提取当前正在编辑的片段，供左侧待选区筛选（逗号后重新开始筛选） */
export function extractWeldProcessFilterKeyword(raw = "") {
  const normalized = normalizeWeldProcessInput(raw)
  if (!normalized) return ""

  const segments = normalized.split(",").map(segment => segment.trim())
  const currentSegment = segments[segments.length - 1] ?? ""

  if (!currentSegment && normalized.includes(",")) {
    return ""
  }

  return currentSegment.trim()
}

/** 按逗号拆分为多条焊接方法（去空） */
export function splitWeldProcessInputSegments(raw = "") {
  return normalizeWeldProcessInput(raw)
    .split(",")
    .map(segment => segment.trim())
    .filter(Boolean)
}
