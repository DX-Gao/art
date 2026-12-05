<template>
  <el-autocomplete
    ref="autocompleteRef"
    :placeholder="placeholder"
    :model-value="modelValue"
    :type="type"
    class="autocompleteClass"
    :rows="type === 'textarea' ? 1 : undefined"
    :autosize="autosize"
    :clearable="clearable"
    :trigger-on-focus="triggerOnFocus"
    popper-class="gb-gas-autocomplete-popper"
    :fetch-suggestions="querySuggestions"
    style="width: 100%;box-shadow: none !important;"
    :style="wrapperStyle"
    :input-style="nativeInputStyle"
    @update:model-value="handleTyping"
    @change="commitValue"
    @select="handleSelect"
  >
    <template v-if="$slots.append" #append>
      <slot name="append" />
    </template>
    <template #default="{ item }">
      <div class="gb-gas-suggest-item">
        <span
          class="gb-gas-suggest-text"
          @mousedown.prevent="selectSuggestion(item.value)"
        >
          {{ item.value }}
        </span>
        <span
          v-if="!usesExternalOptions"
          class="gb-gas-suggest-delete"
          :title="deleteBtnTitle"
          @mousedown.stop.prevent="removeSuggestion(item.value, $event)"
          @click.stop.prevent
        />
      </div>
    </template>
  </el-autocomplete>
</template>

<script setup>
import { computed, nextTick, ref, toRef } from "vue"
import { useGasLocalStore } from "./useGasLocalStore"

const NA_NOT_APPLICABLE = "N/A \u4E0D\u9002\u7528"
const DELETE_BTN_TITLE = "\u5220\u9664"

const props = defineProps({
  /** v-model ???? */
  modelValue: {
    type: String,
    default: "",
  },
  /** localStorage 记忆 key；使用 externalOptions 时可省略 */
  storageKey: {
    type: String,
    default: "",
  },
  /** gas=?????��???mixture=???????? */
  fieldType: {
    type: String,
    default: "gas",
    validator: value => ["gas", "mixture"].includes(value),
  },
  /** fieldType=mixture ?????????????????????? */
  parentGas: {
    type: String,
    default: "",
  },
  /** fieldType=gas ?????????????? 99.99%Ar -> N/A?? */
  linkedValue: {
    type: String,
    default: "",
  },
  /** ???????????????????? */
  autoFillMap: {
    type: Object,
    default: () => ({ "99.99%Ar": NA_NOT_APPLICABLE }),
  },
  placeholder: {
    type: String,
    default: "",
  },
  clearable: {
    type: Boolean,
    default: false,
  },
  triggerOnFocus: {
    type: Boolean,
    default: true,
  },
  inputStyle: {
    type: Object,
    default: () => ({}),
  },
  /** ?? el-autocomplete??text / textarea??textarea ??????? */
  type: {
    type: String,
    default: "text",
  },
  autosize: {
    type: [Boolean, Object],
    default: false,
  },
  /** 外部下拉数据源；传入后优先于 localStorage，且不写入本地记忆 */
  externalOptions: {
    type: Array,
    default: undefined,
  },
})

const emit = defineEmits(["update:modelValue", "update:linkedValue", "change"])

const deleteBtnTitle = DELETE_BTN_TITLE
const autocompleteRef = ref(null)

const wrapperStyle = computed(() => {
  const style = props.inputStyle || {}
  const wrapper = {}
  for (const [key, value] of Object.entries(style)) {
    if (key.startsWith("--")) {
      wrapper[key] = value
    }
  }
  return wrapper
})

const nativeInputStyle = computed(() => ({ ...(props.inputStyle || {}) }))
const deleteLock = ref(false)
const usesExternalOptions = computed(() => Array.isArray(props.externalOptions))
const store = props.storageKey ? useGasLocalStore(props.storageKey) : null
const parentGasRef = toRef(props, "parentGas")

const filterSuggestionList = (list = [], queryString = "") => {
  const keyword = String(queryString ?? "")
    .trim()
    .toLowerCase()
  return list
    .filter(item => {
      if (!keyword) return true
      return String(item).toLowerCase().includes(keyword)
    })
    .map(item => ({ value: item }))
}

const querySuggestions = (queryString, cb) => {
  if (usesExternalOptions.value) {
    cb(filterSuggestionList(props.externalOptions, queryString))
    return
  }
  if (!store) {
    cb([])
    return
  }
  const source =
    props.fieldType === "gas"
      ? store.getGasOptions()
      : store.getMixtureOptions(parentGasRef.value)
  cb(filterSuggestionList(source, queryString))
}

const getSuggestionList = () => {
  const raw = autocompleteRef.value?.suggestions
  if (Array.isArray(raw)) return raw
  if (raw && Array.isArray(raw.value)) return raw.value
  return []
}

const setSuggestionList = nextList => {
  const raw = autocompleteRef.value?.suggestions
  if (Array.isArray(raw)) {
    raw.splice(0, raw.length, ...nextList)
    return
  }
  if (raw && Array.isArray(raw.value)) {
    raw.value = nextList
  }
}

const closeDropdown = () => {
  nextTick(() => {
    autocompleteRef.value?.close?.()
    autocompleteRef.value?.inputRef?.blur?.()
  })
}

const keepDropdownOpen = () => {
  const reopen = () => {
    const instance = autocompleteRef.value
    if (!instance) return

    instance.activated = true
    instance.focus?.()
  }

  // Element Plus ?? onClickOutside ?????????? mousedown ?????????????????????
  nextTick(reopen)
  window.setTimeout(reopen, 0)
}

const patchSuggestions = removedValue => {
  const target = String(removedValue ?? "").trim()
  if (!target) return

  const list = getSuggestionList()
  if (!list.length) return

  setSuggestionList(list.filter(item => item?.value !== target))
}

const rememberCurrent = (value, linked = undefined) => {
  if (!store || usesExternalOptions.value) return
  if (props.fieldType === "gas") {
    store.remember(value, linked ?? "")
    return
  }
  store.remember(parentGasRef.value, value)
}

const applyGasSideEffects = normalizedGas => {
  if (usesExternalOptions.value) return
  const autoFill = props.autoFillMap?.[normalizedGas]
  if (autoFill !== undefined) {
    emit("update:linkedValue", autoFill)
    store.remember(normalizedGas, autoFill)
    return
  }

  const mixtureOptions = store.getMixtureOptions(normalizedGas)
  if (mixtureOptions.length === 1) {
    emit("update:linkedValue", mixtureOptions[0])
    store.remember(normalizedGas, mixtureOptions[0])
    return
  }

  if (!mixtureOptions.includes(props.linkedValue)) {
    emit("update:linkedValue", "")
  }
}

const normalizeValue = value => String(value ?? "").trim()

const handleTyping = value => {
  if (deleteLock.value) return
  emit("update:modelValue", value ?? "")
}

const commitValue = value => {
  if (deleteLock.value) return

  const normalized = normalizeValue(value ?? props.modelValue)
  emit("update:modelValue", normalized)
  emit("change", normalized)

  if (!normalized) {
    if (props.fieldType === "gas") {
      emit("update:linkedValue", "")
    }
    return
  }

  rememberCurrent(normalized)

  if (props.fieldType === "gas") {
    applyGasSideEffects(normalized)
  }
}

const handleSelect = item => {
  if (deleteLock.value) return
  commitValue(item?.value)
  closeDropdown()
}

const selectSuggestion = value => {
  if (deleteLock.value) return
  commitValue(value)
  closeDropdown()
}

const removeSuggestion = (value, event) => {
  if (!store || usesExternalOptions.value) return
  event?.stopPropagation?.()
  event?.preventDefault?.()

  const target = String(value ?? "").trim()
  if (!target) return

  deleteLock.value = true

  if (props.fieldType === "gas") {
    store.removeGas(target)
    if (props.modelValue === target) {
      emit("update:modelValue", "")
      emit("update:linkedValue", "")
      emit("change", "")
    }
  } else {
    store.removeMixture(target)
    if (props.modelValue === target) {
      emit("update:modelValue", "")
      emit("change", "")
    }
  }

  patchSuggestions(target)

  const remainingCount = getSuggestionList().length

  if (remainingCount > 0) {
    keepDropdownOpen()
  } else {
    closeDropdown()
  }

  window.setTimeout(() => {
    deleteLock.value = false
  }, 200)
}

defineExpose({
  remember: (gas, mixture) => store?.remember(gas, mixture),
})
</script>

<style>
.gb-gas-autocomplete-popper .gb-gas-suggest-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  line-height: 1.4;
}

.gb-gas-autocomplete-popper .gb-gas-suggest-text {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
}

.gb-gas-autocomplete-popper .gb-gas-suggest-delete {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  line-height: 16px;
  text-align: center;
  border-radius: 50%;
  color: #999;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.2s;
}

.gb-gas-autocomplete-popper .gb-gas-suggest-delete::before {
  content: "\00D7";
}

.gb-gas-autocomplete-popper .gb-gas-suggest-delete:hover {
  color: #fff;
  background-color: #f56c6c;
}
</style>
