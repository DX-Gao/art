<template>
  <div class="main-left" v-if="!collapsed && editActive === 1">
    <el-input
      v-model="textareaModel"
      class="search-area"
      :rows="3"
      type="textarea"
      placeholder="请输入接头编号"
      @compositionstart="isHfNoComposing = true"
      @compositionend="isHfNoComposing = false"
      @keydown.enter.exact="handleSidebarEnter"
    />
    <div class="number-btn">已选</div>
    <div class="tags-container">
      <div
        v-for="(value, key) in selectTags"
        :key="key"
        class="tags"
        @click="emit('tag-dblclick', value)"
      >
        {{ value }}
      </div>
    </div>
    <div class="number-btn">待选</div>
    <div class="undetermined">
      <div v-for="(value, vi) in unTags" :key="vi" class="tags-lists">
        <div
          v-for="val in value.codeArr"
          :key="`${val.hfNo}`"
          class="tags-names"
          @click="emit('undetermined-dblclick', val)"
          @contextmenu.prevent="openUndeterminedMenu($event, val)"
        >
          {{ val.hfNo }}
        </div>
      </div>
    </div>
  </div>

  <div class="main-left main-base-left" v-else-if="!collapsed && editActive === 2">
    <!-- <el-input
      v-if="!isEditHcMaterial && !isEditNdtReq"
      v-model="baseMaterialInputModel"
      class="search-area base-material-input"
      :rows="2"
      type="textarea"
      placeholder="如 Q315/12d1,12OD2 或 Q315,Q316/3.5d4"
      @keydown.enter.exact.prevent="emit('base-material-enter')"
    /> -->
    <div class="sidebar-filter" style="display: flex">
      <el-input
        v-model="queryValueModel"
        class="search-input"
        placeholder="筛选信息"
        clearable
        @clear="applyFilter"
        @keyup.enter="applyFilter"
      />
      <el-button type="primary" class="search-btn" @click="applyFilter"> 查询 </el-button>
    </div>
    <div class="operation">
      <!-- <div v-if="!isOptionArrayEditor" class="bar-box">
        <div
          v-for="item in baseModel.specsTop"
          :key="item"
          class="navrow"
          :class="{ navrowActive: item === selectbaseType }"
          @click="emit('change-jt-model', item)"
        >
          {{ item }}
        </div>
      </div> -->
      <div class="right-box">
        <div class="title">已选</div>
        <div v-if="isOptionArrayEditor" class="selected-used">
          <div
            v-for="(value, key) in currentSelectedOptionList"
            :key="key"
            class="navrow"
            :class="{
              navrowActive: isSelectedOptionItemEditing(value),
            }"
            @click="emitEditCurrentOption(value)"
            @dblclick="emit('remove-current-option', value)"
          >
            {{ formatOptionListText(value) }}
          </div>
        </div>
        <div v-else class="selected-used">
          <div
            v-for="(value, key) in selectBaseMaterial"
            :key="key"
            class="navrow"
            :class="{
              navrowActive: isSelectedBaseMaterialEditing(value),
            }"
            @click="emit('edit-base-material', value)"
            @dblclick="emit('delete-base-material', value)"
          >
            {{ value }}
          </div>
        </div>
        <div class="title">待选</div>
        <div class="commonly-used">
          <template v-if="isOptionArrayEditor">
            <div
              v-for="(value, key) in filteredCurrentOptionList"
              :key="key"
              class="navrow"
              :class="{
                navrowActive: currentSelectedOptionList.includes(value),
              }"
              @click="emit('select-base', value)"
            >
              {{ formatOptionListText(value) }}
            </div>
          </template>
          <template v-else>
            <div
              v-for="(value, key) in filteredBaseGradeList"
              :key="key"
              class="navrow"
              :class="{ navrowActive: selectBaseModel === value }"
              @click="emit('select-base', value)"
            >
              {{ value }}
            </div>
          </template>
        </div>
      </div>
    </div>
    <div v-if="!isOptionArrayEditor" class="less-commonly-used">
      <div
        v-for="item in baseModel.specsRest"
        :key="item"
        class="tags"
        :class="{ navrowActive: item === selectbaseType }"
        @click="emit('change-jt-model', item)"
      >
        {{ item }}
      </div>
    </div>
  </div>

  <div
    v-if="undeterminedMenu.visible"
    class="undetermined-context-menu"
    :style="{ left: `${undeterminedMenu.x}px`, top: `${undeterminedMenu.y}px` }"
    @click.stop
  >
    <div class="menu-item delete-item" @click="confirmDeleteUndetermined">删除</div>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue"
import { extractHcMaterialFilterKeyword } from "../utils/parseHcMaterialInput"
import { extractWeldProcessFilterKeyword } from "../utils/parseWeldProcessInput"

// Left panel is parent-driven. This component only renders UI and emits actions.
const props = defineProps({
  collapsed: { type: Boolean, default: false },
  editActive: { type: Number, default: 1 },
  textarea: { type: String, default: "" },
  selectTags: { type: Array, default: () => [] },
  unTags: { type: Array, default: () => [] },
  isEditHcMaterial: { type: Boolean, default: false },
  isEditNdtReq: { type: Boolean, default: false },
  isEditWeldProcess: { type: Boolean, default: false },
  baseModel: {
    type: Object,
    default: () => ({
      data: [],
      grade: [],
      specsTop: [],
      specsRest: [],
    }),
  },
  selectbaseType: { type: String, default: "" },
  currentSelectedOptionList: { type: Array, default: () => [] },
  selectBaseMaterial: { type: Array, default: () => [] },
  currentOptionList: { type: Array, default: () => [] },
  selectBaseModel: { type: String, default: "" },
  hjList: { type: Array, default: () => [] },
  hjactive: { type: Array, default: () => [] },
  editingBaseMaterialKey: { type: String, default: "" },
  baseMaterialInput: { type: String, default: "" },
  hcMaterialInput: { type: String, default: "" },
  weldProcessInput: { type: String, default: "" },
  editingHcMaterialKey: { type: String, default: "" },
  editingWeldProcessKey: { type: String, default: "" },
})

// All user interactions are sent back to the parent for business handling.
const emit = defineEmits([
  "update:textarea",
  "enter",
  "tag-dblclick",
  "undetermined-dblclick",
  "delete-undetermined",
  "change-jt-model",
  "remove-current-option",
  "delete-base-material",
  "edit-base-material",
  "select-base",
  "select-hj",
  "update:baseMaterialInput",
  "base-material-enter",
  "edit-hc-material",
  "edit-weld-process",
])

const isOptionArrayEditor = computed(
  () => props.isEditHcMaterial || props.isEditNdtReq || props.isEditWeldProcess,
)

function getWeldProcessDisplayLabel(value) {
  const text = String(value ?? "").trim()
  if (!text) return ""
  const matched = (Array.isArray(props.hjList) ? props.hjList : []).find(
    item => String(item?.value ?? "").trim() === text,
  )
  return matched?.label || text
}

function formatOptionListText(value) {
  if (props.isEditWeldProcess) {
    return getWeldProcessDisplayLabel(value)
  }
  return String(value ?? "")
}

// Proxy textarea v-model without storing business state locally.
const textareaModel = computed({
  get: () => props.textarea,
  set: value => emit("update:textarea", value),
})

const isHfNoComposing = ref(false)

const undeterminedMenu = ref({
  visible: false,
  x: 0,
  y: 0,
  item: null,
})

function closeUndeterminedMenu() {
  undeterminedMenu.value.visible = false
  undeterminedMenu.value.item = null
}

function openUndeterminedMenu(event, item) {
  undeterminedMenu.value = {
    visible: true,
    x: event.clientX,
    y: event.clientY,
    item,
  }
}

function confirmDeleteUndetermined() {
  const item = undeterminedMenu.value.item
  closeUndeterminedMenu()
  if (!item) return
  emit("delete-undetermined", item)
}

function handleSidebarEnter(event) {
  if (event?.isComposing || isHfNoComposing.value || event?.keyCode === 229) return
  event?.preventDefault?.()
  emit("enter")
}

const baseMaterialInputModel = computed({
  get: () => props.baseMaterialInput,
  set: value => emit("update:baseMaterialInput", value),
})

// 本地输入值和已应用筛选值分离，保持“点击查询后再过滤”的交互。
const queryValueModel = ref("")
const appliedQueryValue = ref("")

function applyFilter() {
  appliedQueryValue.value = queryValueModel.value
}

watch(
  () =>
    `${props.isEditHcMaterial}-${props.isEditNdtReq}-${props.isEditWeldProcess}`,
  () => {
    queryValueModel.value = ""
    appliedQueryValue.value = ""
  },
)

const effectiveFilterKeyword = computed(() =>
  String(appliedQueryValue.value ?? "")
    .trim()
    .toLowerCase(),
)

function isSelectedBaseMaterialEditing(material = "") {
  const key = String(material ?? "").trim()
  const editingKey = String(props.editingBaseMaterialKey ?? "").trim()
  return Boolean(key && editingKey && key === editingKey)
}

function isSelectedOptionItemEditing(value = "") {
  const key = String(value ?? "").trim()
  if (!key) return false
  if (props.isEditHcMaterial) {
    return key === String(props.editingHcMaterialKey ?? "").trim()
  }
  if (props.isEditWeldProcess) {
    return key === String(props.editingWeldProcessKey ?? "").trim()
  }
  return false
}

function emitEditCurrentOption(value) {
  if (props.isEditHcMaterial) {
    emit("edit-hc-material", value)
    return
  }
  if (props.isEditWeldProcess) {
    emit("edit-weld-process", value)
  }
}

const filteredBaseGradeList = computed(() => {
  const gradeList = Array.isArray(props.baseModel?.grade) ? props.baseModel.grade : []
  const keyword = effectiveFilterKeyword.value
  if (!keyword) return gradeList
  return filterOptionListByKeyword(gradeList, keyword)
})

/** 焊材编辑：按当前输入片段（分号后重新开始）筛选，无匹配则展示全部 */
function filterHcMaterialOptionList(optionList, rawInput = "") {
  const keyword = extractHcMaterialFilterKeyword(rawInput).toLowerCase()
  if (!keyword) return optionList

  const matched = optionList.filter(item =>
    String(item ?? "")
      .toLowerCase()
      .includes(keyword),
  )
  return matched.length > 0 ? matched : optionList
}

/** 焊接方法编辑：按当前输入片段（逗号后重新开始）筛选，无匹配则展示全部 */
function filterWeldProcessOptionList(optionList, rawInput = "") {
  const keyword = extractWeldProcessFilterKeyword(rawInput).toLowerCase()
  if (!keyword) return optionList

  const matched = optionList.filter(item => {
    const rawText = String(item ?? "").toLowerCase()
    const displayText = getWeldProcessDisplayLabel(item).toLowerCase()
    return rawText.includes(keyword) || displayText.includes(keyword)
  })
  return matched.length > 0 ? matched : optionList
}

function normalizeOptionFilterText(value) {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[φΦфФøØ]/g, "φ")
    .replace(/\s+/g, "")
}

function filterOptionListByKeyword(optionList, keyword) {
  const normalizedKeyword = normalizeOptionFilterText(keyword)
  if (!normalizedKeyword) return optionList

  return optionList.filter(item => {
    const displayText = normalizeOptionFilterText(formatOptionListText(item))
    const rawText = normalizeOptionFilterText(item)
    return displayText.includes(normalizedKeyword) || rawText.includes(normalizedKeyword)
  })
}

const filteredCurrentOptionList = computed(() => {
  const optionList = Array.isArray(props.currentOptionList) ? props.currentOptionList : []
  const keyword = effectiveFilterKeyword.value

  // 查询框优先。焊接材料、焊接方法原先只看单元格输入，点查询不会收窄待选列表。
  if (keyword) {
    return filterOptionListByKeyword(optionList, keyword)
  }

  if (props.isEditHcMaterial) {
    return filterHcMaterialOptionList(optionList, props.hcMaterialInput)
  }

  if (props.isEditWeldProcess) {
    return filterWeldProcessOptionList(optionList, props.weldProcessInput)
  }

  return optionList
})

onMounted(() => {
  document.addEventListener("click", closeUndeterminedMenu)
})

onBeforeUnmount(() => {
  document.removeEventListener("click", closeUndeterminedMenu)
})
</script>

<style scoped lang="scss">
.main-left {
  width: 200px;
  height: 100%;
  display: flex;
  margin-right: 8px;
  flex-direction: column;
  overflow: hidden;

  .number-btn {
    line-height: 36px;
  }
}

.base-material-input {
  width: 200px;
  margin-bottom: 8px;
}

.search-area {
  width: 200px;
  background-color: #ccd4db;

  :deep(.el-textarea__inner) {
    background-color: #ccd4db;
    border: none;
    border-radius: 8px;
    box-shadow: -2px -2px 5px 0 rgba(255, 255, 255, 0.5) inset,
      2px 2px 5px 0 rgba(0, 0, 0, 0.2) inset;
    padding: 0 12px;
    color: #333;
    font-size: 14px;

    &::placeholder {
      color: rgba(0, 0, 0, 0.4);
    }
  }
}

.tags-container {
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  gap: 8px;
  background-color: #ccd4db;
  color: #333;
  box-sizing: border-box;
  padding: 6px;
  -ms-overflow-style: none;
  scrollbar-width: none;
  height: 200px;
  overflow-y: auto;
  border-radius: 8px;

  .tags {
    color: #fff;
    background-color: rgb(79, 128, 189);
    padding: 4px 8px;
    border-radius: 4px;
    border: 2px solid rgba(0, 0, 0, 0.6);
    cursor: pointer;
  }
}

.undetermined {
  display: flex;
  align-content: flex-start;
  flex-direction: column;
  background-color: #ccd4db;
  flex: 1;
  overflow-y: auto;
  max-height: 100%;
  -ms-overflow-style: none;
  scrollbar-width: none;
  border-radius: 8px;
  padding: 6px;
  gap: 8px;

  .tags-lists {
    color: #fff;
    border-bottom: 1px dashed rgba(0, 0, 0, 0.4);
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding-bottom: 8px;

    .tags-names {
      background-color: rgb(210, 150, 148);
      padding: 4px 8px;
      border-radius: 4px;
      border: 2px solid rgba(0, 0, 0, 0.6);
      cursor: pointer;
    }
  }
}

.main-base-left {
  gap: 8px;
}

.search-input {
  width: 130px;
  margin-right: 8px;

  :deep(.el-input__wrapper) {
    background-color: #ccd4db;
    border: none;
    border-radius: 8px;
    box-shadow: -2px -2px 5px 0 rgba(255, 255, 255, 0.5) inset,
      2px 2px 5px 0 rgba(0, 0, 0, 0.2) inset;
    padding: 0 12px;
    height: 36px;
  }

  :deep(.el-input__inner) {
    color: #333;
    height: 36px;
    font-size: 14px;

    &::placeholder {
      color: rgba(0, 0, 0, 0.4);
    }
  }
}

.search-btn {
  background-color: #3f444d;
  border-color: transparent;
  color: #fff;
  border-radius: 8px;
  box-shadow: -2px 2px 2px 0 rgba(255, 255, 255, 0.25) inset,
    -2px -2px 8.2px 0 rgba(59, 68, 81, 0.75), 2px 2px 4px 0 rgba(0, 0, 0, 0.75);
  padding: 9px 20px;
  height: 36px;
  font-size: 14px;

  &:hover:not(.is-disabled) {
    background-color: #4a4f58;
    border-color: transparent;
    color: #fff;
  }

  &:active:not(.is-disabled) {
    background-color: #333a44;
    box-shadow: -2px 2px 2px 0 rgba(255, 255, 255, 0.15) inset,
      -1px -1px 4px 0 rgba(59, 68, 81, 0.5), 1px 1px 2px 0 rgba(0, 0, 0, 0.5);
  }

  &.is-disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
}

.operation {
  display: flex;
  flex: 1;
  font-size: 12px;
  overflow-y: auto;
  background-color: #ccd4db;
  max-height: 100%;
  -ms-overflow-style: none;
  scrollbar-width: none;
  border-radius: 8px;
  gap: 8px;
  padding: 8px;

  .title {
    color: #333;
    font-size: 16px;
  }

  .bar-box {
    display: flex;
    flex-direction: column;
    height: 100%;
    width: 50px;
    overflow-y: auto;
    -ms-overflow-style: none;
    gap: 2px;

    .navrow {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 4px 8px;
      background-color: rgb(79, 128, 189);
      border-radius: 4px;
      overflow: hidden;
      border: 2px solid rgba(56, 93, 138, 1);
      cursor: pointer;

      &:hover {
        background-color: rgb(196, 181, 151);
      }
    }

    .navrowActive {
      background-color: rgb(255, 192, 144);
    }
  }
}

.right-box {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  overflow-y: auto;
}

.selected-used {
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-height: 200px;
  overflow-y: scroll;
  -ms-overflow-style: none;
  scrollbar-width: none;

  .navrow {
    display: flex;
    width: 100%;
    background-color: rgb(79, 128, 189);
    padding: 4px 8px;
    border-radius: 4px;
    border: 2px solid rgba(56, 93, 138, 1);
    cursor: pointer;
    white-space: pre-line;

    &:hover {
      background-color: rgb(196, 181, 151);
    }
  }

  .navrow.navrowActive {
    background-color: rgb(255, 192, 144);
  }
}

.commonly-used {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
  overflow-y: auto;
  -ms-overflow-style: none;
  scrollbar-width: none;

  .navrow {
    display: flex;
    width: 100%;
    background-color: rgb(79, 128, 189);
    padding: 4px 8px;
    border-radius: 4px;
    border: 2px solid rgba(56, 93, 138, 1);
    cursor: pointer;

    &:hover {
      background-color: rgb(196, 181, 151);
    }
  }

  .navrow.navrowActive {
    background-color: rgb(255, 192, 144);
  }
}

.less-commonly-used {
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  gap: 8px;
  background-color: #ccd4db;
  color: #333;
  -ms-overflow-style: none;
  scrollbar-width: none;
  box-sizing: border-box;
  padding: 6px;
  height: 200px;
  overflow-y: auto;
  border-radius: 8px;

  .tags {
    display: flex;
    overflow-x: auto;
    -ms-overflow-style: none;
    scrollbar-width: none;
    color: #fff;
    font-size: 14px;
    background-color: rgb(79, 128, 189);
    padding: 4px 8px;
    border-radius: 4px;
    border: 2px solid rgba(56, 93, 138, 1);
    cursor: pointer;

    &:hover {
      background-color: rgb(196, 181, 151);
    }
  }

  .tags.navrowActive {
    background-color: rgb(255, 192, 144);
  }
}

.hj-box {
  height: 100%;
  overflow-y: auto;
  -ms-overflow-style: none;
  scrollbar-width: none;

  .hj-card {
    display: flex;
    font-size: 14px;
    text-align: center;
    padding: 4px 8px;
    background-color: rgb(79, 128, 189);
    border: 2px solid rgba(56, 93, 138, 1);
    cursor: pointer;

    &:hover {
      background-color: rgb(196, 181, 151);
    }
  }

  .hj-active {
    background-color: rgb(255, 192, 0);
  }
}

.undetermined-context-menu {
  position: fixed;
  z-index: 9999;
  min-width: 88px;
  padding: 4px 0;
  background: #fff;
  border-radius: 4px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);
}

.undetermined-context-menu .menu-item {
  padding: 6px 16px;
  font-size: 13px;
  color: #333;
  cursor: pointer;
}

.undetermined-context-menu .menu-item:hover {
  background-color: #f5f7fa;
}

.undetermined-context-menu .delete-item {
  color: #ff4d4f;
}

.undetermined-context-menu .delete-item:hover {
  background-color: #fff1f0;
}
</style>
