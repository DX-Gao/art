const SEMICOLON_CHARS = /[\uFF1B;]+/g
// 焊材规格直径符号 Φ（U+03A6），用转义避免文件编码损坏
const DIAMETER_SYMBOL = "\u03A6"

/** 规范焊材输入：统一分号，/ 转为 Φ */
export function normalizeHcMaterialInput(raw = "") {
  return String(raw ?? "")
    .replace(/\//g, ` ${DIAMETER_SYMBOL}`)
    .replace(SEMICOLON_CHARS, ";")
}

/** 提取当前正在编辑的焊材片段，供左侧待选区筛选（分号后重新开始筛选） */
export function extractHcMaterialFilterKeyword(raw = "") {
  const normalized = normalizeHcMaterialInput(raw)
  if (!normalized) return ""

  const segments = normalized.split(";").map(segment => segment.trim())
  const currentSegment = segments[segments.length - 1] ?? ""

  // 刚输入分号准备写下一条焊材时，暂不做筛选
  if (!currentSegment && normalized.includes(";")) {
    return ""
  }

  return currentSegment.trim()
}

/** 按分号拆分为多条焊材（去空） */
export function splitHcMaterialInputSegments(raw = "") {
  return normalizeHcMaterialInput(raw)
    .split(";")
    .map(segment => segment.trim())
    .filter(Boolean)
}
