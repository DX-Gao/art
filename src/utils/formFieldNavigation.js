const FIELD_TAGS = new Set(["INPUT", "TEXTAREA", "SELECT"])

function isFieldElement(element) {
  return FIELD_TAGS.has(element?.tagName)
}

function fieldType(element) {
  return String(element?.getAttribute?.("type") || "").toLowerCase()
}

function isChoiceField(element) {
  const type = fieldType(element)
  return type === "checkbox" || type === "radio"
}

function isSkippedField(element) {
  if (!element || element.disabled) return true
  const type = fieldType(element)
  if (["hidden", "file", "button", "submit", "reset"].includes(type)) return true
  if (element.tabIndex < 0) return true
  const style = window.getComputedStyle(element)
  if (style.display === "none" || style.visibility === "hidden") return true
  return false
}

function markChoiceFocus(container, field) {
  container.querySelectorAll(".form-field-nav-active").forEach(element => {
    element.classList.remove("form-field-nav-active")
  })
  field?.closest?.(".el-checkbox, .el-radio")?.classList.add("form-field-nav-active")
}

function focusField(container, field) {
  field.focus()
  markChoiceFocus(container, field)
}

function selectChoiceField(field) {
  if (!isChoiceField(field) || field.checked || field.disabled) return
  field.click()
}

/** 下拉或自动完成正在展开时，回车留给选项确认。 */
export function isFormSuggestionOpen(target) {
  if (target?.getAttribute?.("aria-expanded") === "true") return true
  const owner = target?.closest?.(".el-select, .el-autocomplete, .el-cascader")
  if (!owner) return false
  return owner.querySelector("input, textarea")?.getAttribute("aria-expanded") === "true"
}

/** 按页面顺序取出容器里可录入的输入框和复选框、单选框。 */
export function getFormFocusableFields(container) {
  if (!container) return []
  return Array.from(container.querySelectorAll("input, textarea, select")).filter(
    element => !isSkippedField(element),
  )
}

/** 从当前输入框向前或向后移动焦点。step 为 1 是下一项，-1 是上一项。 */
export function moveFormFieldFocus(container, current, step = 1) {
  const fields = getFormFocusableFields(container)
  if (!fields.length) return false

  const active = isFieldElement(current) ? current : current?.closest?.("input, textarea, select")
  const index = fields.indexOf(active)
  if (index < 0) return false

  const nextField = fields[index + step]
  if (!nextField) return false
  focusField(container, nextField)
  return nextField
}

/**
 * 在表单容器上处理回车和 Tab。
 * 回车、Tab 进入下一项，Shift+Tab 回到上一项。
 * 下一项是复选框或单选框时，回车会先选中它并停在该项。
 * 返回 true 表示这次按键已经处理。
 */
export function handleFormFieldNavigationKeydown(event, container) {
  if (!container || (event.key !== "Enter" && event.key !== "Tab")) return false
  if (event.isComposing || event.altKey || event.ctrlKey || event.metaKey) return false
  if (!container.contains(event.target) || !isFieldElement(event.target)) return false
  if (event.key === "Enter" && isFormSuggestionOpen(event.target)) return false

  const step = event.key === "Tab" && event.shiftKey ? -1 : 1
  const fields = getFormFocusableFields(container)
  const index = fields.indexOf(event.target)
  const nextField = index >= 0 ? fields[index + step] : null

  if (event.key === "Enter" && nextField && isChoiceField(nextField)) {
    selectChoiceField(nextField)
    focusField(container, nextField)
    event.preventDefault()
    event.stopPropagation()
    return true
  }

  const moved = moveFormFieldFocus(container, event.target, step)
  if (event.key === "Enter") {
    event.preventDefault()
    event.stopPropagation()
    return true
  }
  if (!moved) return false
  event.preventDefault()
  event.stopPropagation()
  return true
}
