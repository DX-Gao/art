const SPEC_TOKEN_REG = /^([\d.]+)(?:(od|id|d)([\d.]+))?$/i
const STORED_SPEC_REG = /^(.+?)\s+T=([\d.]+)(?:\s+([a-zA-Z]+)=([\d.]+))?$/i
const STORED_SPEC_ONLY_REG = /^T=([\d.]+)(?:\s+([a-zA-Z]+)=([\d.]+))?$/i

const SEMICOLON_CHARS = /[\uFF1B\uFF1B]+/g
const COMMA_CHARS = /[\uFF0C\u3001\uFE51\uFE52\uFF0C\u3001,]+/g

const BASE_MATERIAL_FORMAT_HINT =
  "格式如 Q315/12d1、Q315/12OD1、Q315/12id2、张三 (A1)/3.5d4、Q315,Q316/3.5d4、Q315/3.5,4.5d2 或 Q315/3.5d5 ; Q316/3.7d6"

/** 牌号（/ 前）允许任意非空内容，含空格、点号及特殊字符 */
function isValidGradePart(grade = "") {
  return Boolean(String(grade ?? "").trim())
}

/** 牌号与规格分隔符：优先 /，兼容旧数据中的空格 */
function splitGradeAndSpec(group = "") {
  const text = String(group ?? "").trim()
  if (!text) return null

  const slashMatch = text.match(/^(.+?)\/([\d].*)$/)
  if (slashMatch) {
    return { gradePart: slashMatch[1].trim(), specPart: slashMatch[2].trim() }
  }

  const spaceMatch = text.match(/^(.+?)\s+([\d].*)$/)
  if (spaceMatch) {
    return { gradePart: spaceMatch[1].trim(), specPart: spaceMatch[2].trim() }
  }

  return null
}

export function normalizeBaseMaterialInput(raw = "") {
  return String(raw ?? "")
    .replace(SEMICOLON_CHARS, ";")
    .replace(COMMA_CHARS, ",")
    .replace(/\s+/g, " ")
    .trim()
}

/** 从母材输入中提取当前正在编辑的牌号，供左侧待选区筛选（仅牌号阶段筛选，输入 / 规格后不再筛选） */
export function extractBaseMaterialGradeFilterKeyword(raw = "") {
  const normalized = normalizeBaseMaterialInput(raw)
  if (!normalized) return ""

  const segments = normalized.split(";").map(segment => segment.trim())
  let currentSegment = segments[segments.length - 1] ?? ""

  // 刚输入分号准备填写下一条母材时，暂不做筛选
  if (!currentSegment && normalized.includes(";")) {
    return ""
  }

  currentSegment = currentSegment.trim()
  if (!currentSegment) return ""

  // 已进入规格输入（含 /），左侧待选区展示全部
  if (currentSegment.includes("/")) {
    return ""
  }

  const gradePart = currentSegment
  if (!gradePart) return ""

  if (gradePart.includes(",")) {
    const grades = gradePart
      .split(",")
      .map(item => item.trim())
      .filter(Boolean)
    const lastGrade = grades[grades.length - 1] ?? ""
    if (/^[\d.]/.test(lastGrade) && grades.length > 1) {
      return grades[grades.length - 2] ?? grades[0] ?? ""
    }
    return lastGrade
  }

  if (/^[\d.]/.test(gradePart)) {
    return ""
  }

  return gradePart
}

function getDiameterLabelType(label = "") {
  const text = String(label ?? "").trim().toLowerCase()
  if (text === "od") return "od"
  if (text === "id") return "id"
  if (text === "d") return "d"
  return "d"
}

function isValidDiameterLabel(label = "") {
  const text = String(label ?? "").trim().toLowerCase()
  return text === "od" || text === "id" || text === "d"
}

function resolveDiameterLabels(specs = []) {
  const withDiameter = specs.filter(
    spec => spec?.diameter != null && spec.diameter !== "",
  )
  if (!withDiameter.length) return "d"

  const types = withDiameter.map(spec => getDiameterLabelType(spec.diameterLabel))
  const uniqueTypes = [...new Set(types)]
  if (uniqueTypes.length !== 1) return "d"

  return String(withDiameter[0]?.diameterLabel ?? "d").trim() || "d"
}

function parseSpecToken(token = "") {
  const text = String(token ?? "").trim()
  if (!text) return null

  const match = text.match(SPEC_TOKEN_REG)
  if (!match) return null

  const thickness = match[1]
  const diameter = match[3]
  if (!thickness) return null

  if (diameter != null && diameter !== "") {
    const diameterLabel = match[2]
    if (!isValidDiameterLabel(diameterLabel)) return null
    return {
      thickness,
      diameter,
      diameterLabel,
    }
  }

  return { thickness, diameter: null, diameterLabel: "d" }
}

function formatSpecToken(spec, diameterLabelOverride = null) {
  if (!spec) return ""
  if (spec.diameter != null && spec.diameter !== "") {
    const label = String(diameterLabelOverride ?? spec.diameterLabel ?? "d").trim() || "d"
    return `T=${spec.thickness} ${label}=${spec.diameter}`
  }
  return `T=${spec.thickness}`
}

function parseStoredSpecLine(clean = "") {
  const gradeSpecMatch = clean.match(STORED_SPEC_REG)
  if (!gradeSpecMatch) return null

  const diameter = gradeSpecMatch[4] ?? null
  let diameterLabel = "d"
  if (diameter != null && diameter !== "") {
    const rawLabel = gradeSpecMatch[3]
    diameterLabel = isValidDiameterLabel(rawLabel) ? rawLabel : "d"
  }

  return {
    grade: gradeSpecMatch[1].trim(),
    thickness: gradeSpecMatch[2],
    diameter,
    diameterLabel,
  }
}

function parseStoredSpecOnlyLine(clean = "") {
  const specOnlyMatch = clean.match(STORED_SPEC_ONLY_REG)
  if (!specOnlyMatch) return null

  const diameter = specOnlyMatch[3] ?? null
  let diameterLabel = "d"
  if (diameter != null && diameter !== "") {
    const rawLabel = specOnlyMatch[2]
    diameterLabel = isValidDiameterLabel(rawLabel) ? rawLabel : "d"
  }

  return {
    grade: null,
    thickness: specOnlyMatch[1],
    diameter,
    diameterLabel,
  }
}

function isValidAggregatedGrade(grade = "") {
  const text = String(grade ?? "").trim()
  if (!text) return false
  if (/^T=/i.test(text)) return false
  return true
}

function splitStoredMaterialSegments(text = "") {
  return String(text ?? "")
    .split("\n")
    .flatMap(line => String(line ?? "").split(/[;；]/))
    .map(segment => segment.trim().replace(/[\uFF1B;]+$/g, "").trim())
    .filter(Boolean)
}

function parseStoredSpecSegment(clean = "") {
  const text = String(clean ?? "").trim()
  if (!text) return null

  const specOnly = parseStoredSpecOnlyLine(text)
  if (specOnly) return specOnly

  return parseStoredSpecLine(text)
}

function resolveAggregateDiameterLabel(labels = []) {
  const validLabels = labels
    .map(label => String(label ?? "").trim())
    .filter(Boolean)
  if (!validLabels.length) return "d"

  const types = validLabels.map(label => getDiameterLabelType(label))
  const uniqueTypes = [...new Set(types)]
  if (uniqueTypes.length !== 1) return "d"

  return validLabels[0]
}

function collectStoredMaterialEntryParts(entry = "") {
  const grades = []
  const gradeSet = new Set()
  const thicknesses = []
  const diameters = []
  const diameterLabels = []

  const appendGrade = grade => {
    const text = String(grade ?? "").trim()
    if (!isValidAggregatedGrade(text) || gradeSet.has(text)) return
    gradeSet.add(text)
    grades.push(text)
  }

  const appendSpec = spec => {
    if (!spec?.thickness) return
    const thickness = Number(spec.thickness)
    if (Number.isFinite(thickness)) thicknesses.push(thickness)
    if (spec.diameter != null && spec.diameter !== "") {
      const diameter = Number(spec.diameter)
      if (Number.isFinite(diameter)) {
        diameters.push(diameter)
        diameterLabels.push(String(spec.diameterLabel ?? "d").trim() || "d")
      }
    }
  }

  const text = String(entry ?? "").trim()
  if (!text) {
    return { grades, thicknesses, diameters, diameterLabels }
  }

  if (!text.includes("T=")) {
    const parsedGroups = parseGradeSpecGroup(text)
    parsedGroups.forEach(group => {
      const groupText = String(group ?? "").trim()
      const parsed = parseStoredSpecSegment(groupText)
      if (parsed) {
        if (parsed.grade) appendGrade(parsed.grade)
        appendSpec(parsed)
        return
      }
      if (isValidAggregatedGrade(groupText)) {
        appendGrade(groupText.split(/\s+/)[0] || groupText)
      }
    })
    return { grades, thicknesses, diameters, diameterLabels }
  }

  splitStoredMaterialSegments(text).forEach(segment => {
    const parsed = parseStoredSpecSegment(segment)
    if (parsed) {
      if (parsed.grade) appendGrade(parsed.grade)
      appendSpec(parsed)
      return
    }

    if (isValidAggregatedGrade(segment)) {
      appendGrade(segment.split(/\s+/)[0] || segment)
    }
  })

  return { grades, thicknesses, diameters, diameterLabels }
}

function parseStoredMaterialEntry(entry = "") {
  return collectStoredMaterialEntryParts(entry)
}

function formatNumericRange(values = []) {
  const valid = values.filter(value => Number.isFinite(value))
  if (!valid.length) return ""
  const min = Math.min(...valid)
  const max = Math.max(...valid)
  return min === max ? String(min) : `${min}~${max}`
}

/** 母行母材汇总：材料1，材料2...;T=Tmin~Tmax,Label=dmin~dmax */
export function aggregateParentBaseMaterialFromChildren(children = []) {
  const gradeOrder = []
  const gradeSet = new Set()
  const thicknesses = []
  const diameters = []
  const diameterLabels = []

  ;(Array.isArray(children) ? children : []).forEach(child => {
    const materials = Array.isArray(child?.baseMaterial) ? child.baseMaterial : []
    materials.forEach(material => {
      const parsed = parseStoredMaterialEntry(material)
      parsed.grades.forEach(grade => {
        if (!grade || gradeSet.has(grade)) return
        gradeSet.add(grade)
        gradeOrder.push(grade)
      })
      thicknesses.push(...parsed.thicknesses)
      diameters.push(...parsed.diameters)
      diameterLabels.push(...parsed.diameterLabels)
    })
  })

  if (!gradeOrder.length && !thicknesses.length && !diameters.length) {
    return ""
  }

  const gradePart = gradeOrder.join("，")
  const tRange = formatNumericRange(thicknesses)
  const dRange = formatNumericRange(diameters)
  const dLabel = resolveAggregateDiameterLabel(diameterLabels)

  const specParts = []
  if (tRange) specParts.push(`T=${tRange}`)
  if (dRange) specParts.push(`${dLabel}=${dRange}`)
  const specPart = specParts.join(",")

  if (!gradePart) return specPart
  if (!specPart) return gradePart
  return `${gradePart};${specPart}`
}

function formatSingleGradeGroup(grade, specs = []) {
  const gradeText = String(grade ?? "").trim()
  if (!gradeText) return []

  const validSpecs = specs.filter(Boolean)
  if (!validSpecs.length) return [gradeText]

  const diameterLabel = resolveDiameterLabels(validSpecs)
  const formatSpec = spec => formatSpecToken(spec, diameterLabel)

  if (validSpecs.length === 1) {
    return [`${gradeText}   ${formatSpec(validSpecs[0])}`.trim()]
  }

  const hasDiameter = validSpecs.some(spec => spec.diameter != null && spec.diameter !== "")
  if (!hasDiameter) {
    return [
      `${gradeText}   ${validSpecs.map(formatSpec).join(" \uFF1B ")}\uFF1B`.trim(),
    ]
  }

  const lines = [`${gradeText}   ${formatSpec(validSpecs[0])}\uFF1B`]
  for (let index = 1; index < validSpecs.length; index += 1) {
    lines.push(`           ${formatSpec(validSpecs[index])}\uFF1B`)
  }

  return [lines.join("\n")]
}

function parseGradeSpecGroup(group = "") {
  const text = String(group ?? "").trim()
  if (!text) return []

  const gradeSpec = splitGradeAndSpec(text)
  if (!gradeSpec) {
    return [text]
  }

  const grades = gradeSpec.gradePart
    .split(",")
    .map(item => item.trim())
    .filter(Boolean)
  const specTokens = gradeSpec.specPart
    .split(",")
    .map(item => item.trim())
    .filter(Boolean)
  const specs = specTokens.map(parseSpecToken).filter(Boolean)

  if (!specs.length) {
    return grades.length ? grades : [text]
  }

  if (grades.length > 1) {
    return grades.flatMap(grade => formatSingleGradeGroup(grade, specs))
  }

  return formatSingleGradeGroup(grades[0], specs)
}

export function getBaseMaterialInputValidationError(raw = "") {
  const normalized = normalizeBaseMaterialInput(raw)
  if (!normalized) return ""

  const groups = normalized
    .split(";")
    .map(group => group.trim())
    .filter(Boolean)

  for (const group of groups) {
    const gradeSpec = splitGradeAndSpec(group)

    if (!gradeSpec) {
      if (/^[\d.]/.test(group)) {
        return `缺少牌号，${BASE_MATERIAL_FORMAT_HINT}`
      }

      const gradeTokens = group
        .split(",")
        .map(item => item.trim())
        .filter(Boolean)

      if (!gradeTokens.length) {
        return `母材格式不正确，${BASE_MATERIAL_FORMAT_HINT}`
      }

      for (const grade of gradeTokens) {
        if (!isValidGradePart(grade)) {
          return `牌号不能为空，${BASE_MATERIAL_FORMAT_HINT}`
        }
      }

      continue
    }

    const grades = gradeSpec.gradePart
      .split(",")
      .map(item => item.trim())
      .filter(Boolean)

    if (!grades.length) {
      return `请填写母材牌号，${BASE_MATERIAL_FORMAT_HINT}`
    }

    for (const grade of grades) {
      if (!isValidGradePart(grade)) {
        return `牌号不能为空，${BASE_MATERIAL_FORMAT_HINT}`
      }
    }

    const specTokens = gradeSpec.specPart
      .split(",")
      .map(item => item.trim())
      .filter(Boolean)

    if (!specTokens.length) {
      return `请填写规格，${BASE_MATERIAL_FORMAT_HINT}`
    }

    for (const token of specTokens) {
      if (!parseSpecToken(token)) {
        return `规格格式不正确：${token}，请使用如 12、12d1、12OD1、12id2、3.5,4.5d2 的格式`
      }
    }
  }

  return ""
}

export function parseBaseMaterialInput(raw = "") {
  const normalized = normalizeBaseMaterialInput(raw)
  if (!normalized) return []

  return normalized
    .split(";")
    .map(group => group.trim())
    .filter(Boolean)
    .flatMap(group => parseGradeSpecGroup(group))
    .map(item => String(item ?? "").trim())
    .filter(Boolean)
}

export function mergeBaseMaterialSelections(existing = [], incoming = []) {
  const result = []
  const seen = new Set()

  const append = item => {
    const key = String(item ?? "").trim()
    if (!key || seen.has(key)) return
    seen.add(key)
    result.push(key)
  }

  ;(Array.isArray(existing) ? existing : []).forEach(append)
  ;(Array.isArray(incoming) ? incoming : []).forEach(append)
  return result
}

export function flattenBaseMaterialPreviewLines(materials = []) {
  return (Array.isArray(materials) ? materials : [])
    .flatMap(item =>
      String(item ?? "")
        .split("\n")
        .map(line => line.trim())
        .filter(Boolean),
    )
}

function formattedSpecToToken(part = "") {
  const text = String(part ?? "").trim()
  const withDiameter = text.match(/^T=([\d.]+)\s+([a-zA-Z]+)=([\d.]+)$/)
  if (withDiameter && isValidDiameterLabel(withDiameter[2])) {
    return `${withDiameter[1]}${withDiameter[2]}${withDiameter[3]}`
  }
  const thicknessOnly = text.match(/^T=([\d.]+)$/)
  if (thicknessOnly) return thicknessOnly[1]
  return text
}

/** 将已选母材格式化回 input 可编辑文本，牌号与规格之间使用 / */
export function formatBaseMaterialForInput(material = "") {
  const raw = String(material ?? "").trim()
  if (!raw) return ""
  if (!raw.includes("T=")) {
    const firstLine = raw.split("\n")[0]?.trim() ?? ""
    return firstLine.split(/\s+/)[0] || firstLine || raw
  }

  const lines = raw
    .split("\n")
    .map(line => line.trim())
    .filter(Boolean)
  const firstLine = lines[0] ?? ""
  const gradeMatch = firstLine.match(/^(.+?)\s+(T=.*)$/)
  if (!gradeMatch) {
    return raw.replace(/\s+/g, " ").trim()
  }

  const grade = gradeMatch[1].trim()
  const specs = []
  let firstRest = gradeMatch[2].replace(/[\uFF1B;]+$/g, "").trim()

  if (firstRest.includes("\uFF1B")) {
    firstRest
      .split(/\s*\uFF1B\s*/)
      .map(part => part.trim())
      .filter(Boolean)
      .forEach(part => {
        const token = formattedSpecToToken(part)
        if (token) specs.push(token)
      })
  } else if (firstRest) {
    const token = formattedSpecToToken(firstRest)
    if (token) specs.push(token)
  }

  for (let index = 1; index < lines.length; index += 1) {
    const token = formattedSpecToToken(
      lines[index].replace(/[\uFF1B;]+$/g, "").trim(),
    )
    if (token) specs.push(token)
  }

  if (!specs.length) return grade
  return `${grade}/${specs.join(",")}`
}
