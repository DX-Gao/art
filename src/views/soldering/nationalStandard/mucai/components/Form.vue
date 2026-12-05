<template>
  <div class="material-detail-layout">
    <el-form ref="formRef" :model="form.mc" class="material-form">
      <section class="material-section basic-section">
        <div class="section-title-row">
          <span class="section-title">母材信息</span>
          <el-button type="primary" :loading="btnLoading" @click="handleSave"
            >保存</el-button
          >
        </div>
        <!--  :disabled="!isAddMode" -->

        <div class="basic-form-grid">
          <el-form-item label="牌号">
            <el-input
              v-model="form.mc.mcName"


            />
          </el-form-item>
          <el-form-item label="密度">
            <el-autocomplete
              v-model="form.mc.mcDensity"
              :fetch-suggestions="queryDensitySuggestions"
              placeholder="请输入或选择密度"
              clearable
            />
          </el-form-item>
          <el-form-item label="描述">
            <el-input v-model="form.mc.mcOName" clearable />
          </el-form-item>
          <el-form-item label="备注" class="remark-item">
            <el-input v-model="form.mc.mcBz" clearable />
          </el-form-item>
        </div>
      </section>
    </el-form>

    <div class="material-tables-panel">
      <section class="material-section">
        <div class="section-title-row">
          <span class="section-title">材料组别</span>
          <el-button type="primary" @click="addMaterialGroup">添加</el-button>
        </div>
        <CustomTableV
          :data="form.zbLbList"
          :columns="zbLbColumns"
          row-key="__uiRowKey"
          :show-index="false"
          :saveType="true"
          :show-selection="false"
          :rowHeight="45"
          :show-total-count="false"
          height="auto"
        >
          <template #zbTx="{ row }">
            <el-select
              v-model="row.zbTx"
              placeholder="请选择体系"
              :disabled="isFixedMaterialGroup(row)"
              @change="handleMaterialGroupBaseChange(row, 'zbTx')"
            >
              <el-option
                v-for="item in materialGroupOptions.txList"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </template>
          <template #zbBz="{ row }">
            <el-select
              v-model="row.zbBz"
              placeholder="请选择标准"
              :disabled="isFixedMaterialGroup(row)"
              @change="handleMaterialGroupBaseChange(row, 'zbBz')"
            >
              <el-option
                v-for="item in materialGroupOptions.bzList"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </template>
          <template #zbLb="{ row }">
            <el-select
              v-model="row.zbLb"
              placeholder="请选择类别"
              @change="handleMaterialGroupCategoryChange(row)"
              @focus="loadMaterialGroupLinkedOptions(row)"
            >
              <el-option
                v-for="item in row.__zbLbOptions || []"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </template>
          <template #zb="{ row }">
            <el-select
              v-model="row.zb"
              placeholder="请选择组别"
              @focus="loadMaterialGroupLinkedOptions(row)"
            >
              <el-option
                v-for="item in row.__zbOptions || []"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </template>
          <template #action="{ row, $index }">
            <el-button
              v-if="!isFixedMaterialGroup(row)"
              link
              type="primary"
              @click="removeMaterialGroup($index)"
              >删除</el-button
            >
          </template>

        </CustomTableV>
      </section>
      <section class="material-section">
        <div class="section-title-row">
          <span class="section-title">材料规格</span>
          <el-button type="primary" @click="addSpecification">添加</el-button>
        </div>
        <CustomTableV
          :data="form.specList"
          :columns="specColumns"
          row-key="__uiRowKey"
          :show-index="false"
          :show-selection="false"
          :saveType="true"
          :rowHeight="45"
          :show-total-count="false"
          height="auto"
        >
          <template #gzPh="{ row }">
            <el-input v-model="row.gzPh" placeholder="请输入规格" />
          </template>
          <template #action="{ $index }">
            <el-button link type="primary" @click="removeSpecification($index)"
              >删除</el-button
            >
          </template>
        </CustomTableV>
      </section>

      <section class="material-section">
        <div class="section-title-row">
          <span class="section-title">等同材料牌号</span>
          <el-button type="primary" @click="addEquivalentMaterial">添加</el-button>
        </div>
        <CustomTableV
          :data="form.tdmcList"
          :columns="tdmcColumns"
          row-key="__uiRowKey"
          :show-index="false"
          :show-selection="false"
          :rowHeight="45"
          :show-total-count="false"
          height="auto"
        >
          <template #mcName="{ row }">
            <el-input
              v-model="row.mcName"
              placeholder="请输入牌号"
              @blur="handleDTBlur(row)"
            />
          </template>
          <template #action="{ $index }">
            <el-button link type="primary" @click="removeEquivalentMaterial($index)"
              >删除</el-button
            >
          </template>
        </CustomTableV>
      </section>
    </div>
  </div>

  <!-- 进度条 -->
  <ProgressBar ref="progressBarRef" />
</template>

<script setup>
import { onMounted, reactive, ref, getCurrentInstance } from "vue"
import CustomTableV from "@/components/CustomTableE/index.vue";
import ProgressBar from "@/components/ProgressBar/index.vue"
import {
  MCXXK_G07_get,
  MCXXK_G08_get,
  MCXXK_G09_get,
  MCXXK_G10_get,
  MCXXK_G13_get,
} from "@/api/MCXXK01/index"
const { proxy } = getCurrentInstance()

const props = defineProps({
  isAddMode: {
    type: Boolean,
    default: false,
  },
  btnLoading: {
    type: Boolean,
    default: false,
  },
})
const emit = defineEmits(["save"])
/** 子表前端行键的递增序号，避免 VXE 向业务数据写入默认 id。 */
let detailRowKeySeed = 0

const progressBarRef = ref(null)

/** 母材详情表单实例，用于对外提供校验能力。 */
const formRef = ref(null)
/** 母材详情及三个子表的数据源。 */
const form = reactive({
  mc: {
    mcId: "",
    mcName: "",
    mcDensity: "",
    mcOName: "",
    mcBz: "",
  },
  specList: [createEmptySpecification()],
  zbLbList: [],
  tdmcList: [createEmptyEquivalentMaterial()],
})
/** 材料组别的体系、标准共享下拉选项。 */
const materialGroupOptions = reactive({
  txList: [], // 体系
  bzList: [], // 标准
})
/** 密度自动完成候选项，由 G09 接口加载。 */
const densityOptions = ref([])

const columnSlotMap = {
  gzPh: "gzPh",
  zbTx: "zbTx",
  zbBz: "zbBz",
  zbLb: "zbLb",
  zb: "zb",
  mcName: "mcName",
  action: "action",
}
/** 材料规格表的本地固定列配置。 */
const specColumns = ref([])
/** 材料组别表的本地固定列配置。 */
const zbLbColumns = ref([])
/** 等同材料牌号表的本地固定列配置。 */
const tdmcColumns = ref([])

/** 为子表行补充仅供 VXE 使用的不可枚举行键，不参与保存和脏数据比较。 */
function ensureDetailRowKey(row) {
  if (!Object.prototype.hasOwnProperty.call(row, "__uiRowKey")) {
    Object.defineProperty(row, "__uiRowKey", {
      value: `detail-row-${++detailRowKeySeed}`,
      enumerable: false,
    })
  }
  return row
}

/** 复制详情子表行并补充前端行键，避免修改接口返回的原始数据。 */
function createDetailTableRows(rows) {
  return rows.map(row => ensureDetailRowKey({ ...row }))
}

/** 创建一条待填写的材料规格记录。 */
function createEmptySpecification() {
  return ensureDetailRowKey({ gzPh: "" })
}

/** 创建一条待填写的等同材料牌号记录。 */
function createEmptyEquivalentMaterial() {
  return ensureDetailRowKey({ mcName: "" })
}

/** 创建一条待填写的材料组别记录。 */
function createEmptyMaterialGroup() {
  return ensureDetailRowKey({ zbTx: "", zbBz: "", zbLb: "", zb: "" })
}

/** 判断材料组别行是否为后端固定行，固定行仅允许维护类别和组别。 */
function isFixedMaterialGroup(row) {
  return String(row?.fixFlg ?? "") === "1"
}

/** 创建新增母材时默认展示的四条体系和标准材料组别记录。 */
function createDefaultMaterialGroupRows() {
  return createDetailTableRows([
    {
      zblbId: null,
      mcId: null,
      zbTx: "国标",
      zbBz: "TSG Z6002",
      zbLb: null,
      fixFlg: 1,
      companyId: null,
      createBy: null,
      createTime: null,
      updateBy: null,
      updateTime: null,
      delFlg: null,
    },
    {
      zblbId: null,
      mcId: null,
      zbTx: "国标",
      zbBz: "NB/T 47014",
      zbLb: null,
      fixFlg: 1,
      companyId: null,
      createBy: null,
      createTime: null,
      updateBy: null,
      updateTime: null,
      delFlg: null,
    },
    {
      zblbId: null,
      mcId: null,
      zbTx: "美标",
      zbBz: "ASME IX",
      zbLb: null,
      fixFlg: 1,
      companyId: null,
      createBy: null,
      createTime: null,
      updateBy: null,
      updateTime: null,
      delFlg: null,
    },
    {
      zblbId: null,
      mcId: null,
      zbTx: "欧标",
      zbBz: "ISO 15608",
      zbLb: null,
      fixFlg: 1,
      companyId: null,
      createBy: null,
      createTime: null,
      updateBy: null,
      updateTime: null,
      delFlg: null,
    },
  ])
}

/** 将详情接口返回的数据转换为页面表单和三个子表的数据结构，并记录详情回填完成后的保存快照。 */
async function setForm(data = {}) {
  const material = data.mc || data
  Object.assign(form, {
    mc: {
      mcId: material.mcId ?? "",
      mcName: material.mcName || "",
      mcDensity: material.mcDensity ?? material.mcMd ?? "",
      mcOName: material.mcOName || "",
      mcBz: material.mcBz || "",
    },
    specList:
      Array.isArray(data.specList) && data.specList.length
        ? createDetailTableRows(data.specList)
        : [createEmptySpecification()],

    zbLbList: Array.isArray(data.zbLbList) ? createDetailTableRows(data.zbLbList) : [],

    tdmcList:
      Array.isArray(data.tdmcList) && data.tdmcList.length
        ? createDetailTableRows(data.tdmcList)
        : [createEmptyEquivalentMaterial()],
  })
}

/** 判断子表全部行的指定字段是否均未填写，用于移除仅供页面展示的空白占位行。 */
function isEmptyDetailTable(rows, fields) {
  return rows.every(row =>
    fields.every(field => {
      const value = row?.[field]
      return value == null || String(value).trim() === ""
    }),
  )
}

/** 获取保存参数；空白的规格和等同牌号占位行不提交给后端。 */
function getForm() {
  return {
    ...form,
    specList: isEmptyDetailTable(form.specList, ["gzPh"]) ? [] : form.specList,
    tdmcList: isEmptyDetailTable(form.tdmcList, ["mcName"]) ? [] : form.tdmcList,
  }
}

/** 获取材料组别各字段的下拉选项，供表格新增行直接选择。 */
async function getMaterialGroupOptions() {
  const res = await MCXXK_G07_get()
  if (res.code !== 200) return
  if (res.data) {
    res.data.txList = res.data.txList.map(item => ({
      value: item,
      label: item,
    }))
    res.data.bzList = res.data.bzList.map(item => ({
      value: item,
      label: item,
    }))
  }
  Object.assign(materialGroupOptions, res.data || {})
}

/** 将 G08 返回的类别或组别值转换为下拉组件选项。 */
function createMaterialGroupSelectOptions(values) {
  return [...new Set(values.filter(Boolean))].map(value => ({ value, label: value }))
}

/** 根据当前行已选类别，从 G08 原始数据生成对应组别选项。 */
function updateMaterialGroupOptionsByCategory(row) {
  const groupData = row.__zbGroupData || []
  row.__zbOptions = createMaterialGroupSelectOptions(
    groupData.filter(item => item.MC_LB === row.zbLb).map(item => item.MC_ZB),
  )
}

/** 用户聚焦当前行的类别或组别时，使用该行的体系和标准调用 G08 加载联动数据。 */
async function loadMaterialGroupLinkedOptions(row) {
  const { zbTx, zbBz } = row
  if (!zbTx || !zbBz) {
    row.__zbLbOptions = []
    row.__zbOptions = []
    return
  }

  const res = await MCXXK_G08_get({ zbTx, zbBz })
  if (res.code !== 200 || row.zbTx !== zbTx || row.zbBz !== zbBz) return

  row.__zbGroupData = res.data || []
  row.__zbLbOptions = createMaterialGroupSelectOptions(
    row.__zbGroupData.map(item => item.MC_LB),
  )
  updateMaterialGroupOptionsByCategory(row)
}

/** 体系或标准变化时清空下游选择，待用户聚焦类别或组别时再请求 G08。 */
function handleMaterialGroupBaseChange(row, changedField) {
  if (changedField === "zbTx") row.zbBz = ""
  row.zbLb = ""
  row.zb = ""
}

/** 类别变化时只根据已加载的 G08 数据刷新组别下拉。 */
function handleMaterialGroupCategoryChange(row) {
  row.zb = ""
  updateMaterialGroupOptionsByCategory(row)
}

/** 获取固定字符串结构的密度候选项，并转换为 el-autocomplete 所需结构。 */
async function getDensityOptions() {
  const res = await MCXXK_G09_get()
  if (res.code !== 200) return

  densityOptions.value = res.data.map(value => ({ value }))
}

/** 按输入关键字筛选已加载的密度候选项。 */
function queryDensitySuggestions(queryString, callback) {
  const keyword = queryString.trim().toLowerCase()
  callback(
    densityOptions.value.filter(
      item => !keyword || item.value.toLowerCase().includes(keyword),
    ),
  )
}

/** 清空母材详情；仅父组件新增本地空行时初始化四条默认材料组别记录。 */
function resetForm(withDefaultMaterialGroups = false) {
  Object.assign(form, {
    mc: {
      mcId: "",
      mcName: "",
      mcDensity: "",
      mcOName: "",
      mcBz: "",
    },
    specList: [createEmptySpecification()],
    zbLbList: withDefaultMaterialGroups ? createDefaultMaterialGroupRows() : [],
    tdmcList: [createEmptyEquivalentMaterial()],
  })
  formRef.value?.clearValidate()
}

/** 返回表单校验结果，供父页面保存前统一判断。 */
function validate() {
  return formRef.value?.validate?.() ?? Promise.resolve(true)
}

/** 将已清理空白占位行的母材详情通知父页面执行保存。 */
function handleSave() {
  emit("save", getForm())
}

/** 在规格表增加一行待编辑记录。 */
function addSpecification() {
  form.specList.push(createEmptySpecification())
}

/** 从页面数据中移除指定的材料规格记录。 */
function removeSpecification(index) {
  form.specList.splice(index, 1)
}

/** 在材料组别表增加一行待编辑记录。 */
function addMaterialGroup() {
  form.zbLbList.push(createEmptyMaterialGroup())
}

/** 从页面数据中移除指定的材料组别记录。 */
function removeMaterialGroup(index) {
  form.zbLbList.splice(index, 1)
}

/** 在等同材料牌号表增加一行待编辑记录。 */
function addEquivalentMaterial() {
  form.tdmcList.push(createEmptyEquivalentMaterial())
}

/** 从页面数据中移除指定的等同材料牌号记录。 */
function removeEquivalentMaterial(index) {
  form.tdmcList.splice(index, 1)
}

/** 母材牌号失焦时处理与等同材料牌号冲突及已有牌号校验。 */
async function handleBlur() {
  const mcName = form.mc.mcName.trim()
  const duplicateEquivalentMaterials = form.tdmcList.filter(
    row => row.mcName?.trim() === mcName,
  )
  if (mcName && duplicateEquivalentMaterials.length > 0) {
    try {
      await proxy.$modal.confirm("牌号与等同材料牌号重复，是否覆盖？")
      duplicateEquivalentMaterials.forEach(row => {
        row.mcName = ""
      })
    } catch {
      form.mc.mcName = ""
    }
    return
  }

  if (!mcName) return
  const { data } = await MCXXK_G10_get({ mcName })
  if (data) {
    proxy.$message.error(`母材牌号${mcName}已存在，请重新输入`)
    form.mc.mcName = ""
  }
}

/** 等同材料牌号失焦时清空与母材牌号重复的输入。 */
function handleDTBlur(row) {
  const value = row.mcName?.trim()
  if (value && value === form.mc.mcName.trim()) {
    row.mcName = ""
    proxy.$message.error(`等同材料牌号${value}与母材牌号相同，请重新输入`)
  }
}

async function getColumnList() {
  const res = await MCXXK_G13_get()
  if (res.code == 200) {
    res.data?.specColumns.forEach(item => {
      item.slot = columnSlotMap[item.columnCode]
    })
    res.data?.zbLbColumns.forEach(item => {
      item.slot = columnSlotMap[item.columnCode]
    })
    res.data?.tdmcColumns.forEach(item => {
      item.slot = columnSlotMap[item.columnCode]
    })
  }
  specColumns.value = Array.isArray(res.data.specColumns) ? res.data.specColumns : []
  zbLbColumns.value = Array.isArray(res.data.zbLbColumns) ? res.data.zbLbColumns : []
  tdmcColumns.value = Array.isArray(res.data.tdmcColumns) ? res.data.tdmcColumns : []
}

onMounted(() => {
  // 启动进度条
  progressBarRef.value?.start()
  getColumnList()
  getMaterialGroupOptions()
  getDensityOptions()
  progressBarRef.value?.complete()
})

defineExpose({
  getForm,
  setForm,
  resetForm,
  validate,
})
</script>

<style lang="scss" scoped>
.material-detail-layout {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
}

.material-form {
  flex: none;
  width: 100%;
  color: #333;
}

.material-tables-panel {
  flex: 1;
  min-height: 0;
  margin-top: 10px;
  overflow-y: auto;
  overflow-x: hidden;
}

.material-section + .material-section {
  margin-top: 10px;
}

.section-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 24px;
  margin-bottom: 4px;
}

.section-title {
  color: #fff;
  font-weight: 700;
}

.section-title-row :deep(.el-button) {
  min-width: 40px;
  height: 26px;
  padding: 1px 10px;
}

.basic-form-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(80px, 0.6fr) minmax(0, 1.3fr);
  gap: 4px 8px;
}

.basic-form-grid :deep(.el-form-item) {
  display: flex;
  align-items: center;
  margin-bottom: 0;
}

.basic-form-grid :deep(.el-form-item__label) {
  width: auto;
  padding-right: 6px;
  line-height: 24px;
}

.basic-form-grid :deep(.el-form-item__content) {
  flex: 1;
  min-width: 0;
  margin-left: 0 !important;
}

.remark-item {
  grid-column: 1 / -1;
}

:deep(.el-input) {
  .el-input__wrapper {
    background-color: #fcfdfe;
    box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
      2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset;
    .el-input__inner {
      color: #333;
    }
  }
}
</style>
