<template>
  <div class="material-detail-layout">
    <el-form ref="formRef" :model="form.hc" class="material-form">
      <section class="material-section basic-section">
        <div class="section-title-row">
          <span class="section-title">焊材信息</span>
          <el-button type="primary" :loading="btnLoading" @click="handleSave">保存</el-button>
        </div>
        <div class="basic-form-grid">
          <!-- :disabled="!isAddMode" -->
          <el-form-item label="牌号">
            <el-input
              v-model="form.hc.hcName"
            />
          </el-form-item>
          <el-form-item label="类型">

            <el-select v-model="form.hc.hcType" placeholder="请选择类型" clearable>
              <el-option
                v-for="item in typeOptions"
                :key="item.dictValue"
                :label="item.dictLabel"
                :value="item.dictValue"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="密度">
            <el-autocomplete
              v-model="form.hc.hcDensity"
              :fetch-suggestions="queryDensitySuggestions"
              placeholder="请输入或选择密度"
              clearable
            />
          </el-form-item>
          <el-form-item label="烘烤温度℃">
            <el-input
              v-model="form.hc.hcHgWd"
              placeholder="请输入烘烤温度"
              clearable
              @input="handleIntegerFieldInput('hcHgWd')"
              @blur="handleIntegerFieldInput('hcHgWd')"
            />
          </el-form-item>
          <el-form-item label="烘烤时间(min)">
            <el-input
              v-model="form.hc.hcHgSj"
              placeholder="请输入烘烤时间"
              clearable
              @input="handleIntegerFieldInput('hcHgSj')"
              @blur="handleIntegerFieldInput('hcHgSj')"
            />
          </el-form-item>
          <el-form-item label="保温温度℃">
            <el-input
              v-model="form.hc.hcBwWd"
              placeholder="请输入保温温度"
              clearable
              @input="handleIntegerFieldInput('hcBwWd')"
              @blur="handleIntegerFieldInput('hcBwWd')"
            />
          </el-form-item>
          <!-- <el-form-item label="安全库存">
            <el-input v-model="form.hc.hcAqKc" clearable />
          </el-form-item> -->
          <el-form-item label="描述">
            <el-input v-model="form.hc.hcOName" clearable />
          </el-form-item>
          <el-form-item label="备注">
            <el-input v-model="form.hc.hcBk" clearable />
          </el-form-item>
        </div>
        <div class="basic-form-grid2"></div>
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
          :show-selection="false"
          :rowHeight="45"
          :show-total-count="false"
          :saveType="true"
          height="auto"
          :max-height="tableMaxHeight"
        >
          <template #zbTx="{ row }">
            <el-select
              v-model="row.zbTx"
              size="small"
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
              size="small"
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
              size="small"
              placeholder="请选择类别"
              @change="handleMaterialGroupCategoryChange(row)"
              @focus="loadMaterialGroupLinkedOptions(row)"
            >
              <el-option
                v-for="item in getMaterialGroupCategoryOptions(row)"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </template>
          <template #zb="{ row }">
            <el-select
              v-model="row.zb"
              size="small"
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
          <span class="section-title">材料及换算关系</span>
          <el-button type="primary" @click="addSpecification">添加</el-button>
        </div>
        <CustomTableV
          :data="form.specList"
          :columns="specColumns"
          row-key="__uiRowKey"
          :show-index="false"
          :show-selection="false"
          :rowHeight="45"
          :saveType="true"
          :show-total-count="false"
          height="auto"
          :max-height="tableMaxHeight"
        >
          <template #gzGg="{ row }">
            <el-input v-model="row.gzGg" size="small" placeholder="请输入规格" />
          </template>
          <template #gzZjl="{ row }">
            <el-select v-model="row.gzZjl" size="small" placeholder="请选择主计量单位">
              <el-option
                v-for="item in measurementUnitOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </template>
          <template #gzHsz="{ row }">
            <el-input v-model="row.gzHsz" size="small" placeholder="请输入换算率" />
          </template>
          <template #gzCjl="{ row }">
            <el-select v-model="row.gzCjl" size="small" placeholder="请选择次计量单位">
              <el-option
                v-for="item in measurementUnitOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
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
          <span class="section-title">等同焊材牌号</span>
          <el-button type="primary" @click="addEquivalentMaterial">添加</el-button>
        </div>
        <CustomTableV
          :data="form.phList"
          :columns="tdmcColumns"
          row-key="__uiRowKey"
          :show-index="false"
          :show-selection="false"
          :rowHeight="45"
          :show-total-count="false"
          height="auto"
          :max-height="tableMaxHeight"
        >
          <template #ph="{ row }">
            <el-input
              v-model="row.ph"
              size="small"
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
</template>

<script setup>
import { computed, onMounted, reactive, ref, getCurrentInstance } from "vue"
import CustomTableV from "@/components/CustomTableE/index.vue";
import {
  HCXXK_G07_get,
  HCXXK_G08_get,
  HCXXK_G09_get,
  HCXXK_G10_get,
  HCXXK_G11_get,
  HCXXK_G12_get,
} from "@/api/HCXXK02/index"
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
  columnData: {
    type: Object,
    default: () => ({}),
  },
})
const emit = defineEmits(["save"])
/** 子表前端行键的递增序号，避免 VXE 向业务数据写入默认 id。 */
let detailRowKeySeed = 0

/** 母材详情表单实例，用于对外提供校验能力。 */
const formRef = ref(null)
/** 母材详情及三个子表的数据源。 */
const form = reactive({
  hc: {
    hcId: "",
    hcName: "",
    hcType: "",
    hcDensity: "",
    hcOName: "",
    hcBk: "",
    hcBwWd: "",
    hcHgSj: "",
    hcHgWd: "",
    hcAqKc: "",
  },
  specList: [createEmptySpecification()],
  zbLbList: [],
  phList: [createEmptyEquivalentMaterial()],
})
/** 材料组别的体系、标准共享下拉选项。 */
const materialGroupOptions = reactive({
  txList: [], // 体系
  bzList: [], // 标准
})
/** 按体系和标准缓存的材料类别下拉选项，避免写入表格行数据。 */
const materialGroupCategoryOptions = reactive({})
/** 密度自动完成候选项，由 G09 接口加载。 */
const densityOptions = ref([])
/** 焊材类型下拉选项，由 G10 接口加载。 */
const typeOptions = ref([])
/** 主、次计量单位下拉选项，由 G11 接口加载。 */
const measurementUnitOptions = ref([])
/** 三个子表最多显示 50 行，超过后使用表内虚拟滚动。 */
const tableMaxHeight = 50 * 45 + 66

const columnSlotMap = {
  gzGg: "gzGg",
  gzZjl: "gzZjl",
  gzHsz: "gzHsz",
  gzCjl: "gzCjl",
  zbTx: "zbTx",
  zbBz: "zbBz",
  zbLb: "zbLb",
  zb: "zb",
  ph: "ph",
  action: "action",
}
/** 为父组件传入的表头配置附加对应插槽名，避免修改原始 G13 数据。 */
function createTableColumns(columns) {
  return Array.isArray(columns)
    ? columns.map(column => ({
        ...column,
        slot: columnSlotMap[column.columnCode],
      }))
    : []
}

/** 材料规格表的表头配置，由父组件加载的 G13 数据生成。 */
const specColumns = computed(() => createTableColumns(props.columnData.specColumns))
/** 材料组别表的表头配置，由父组件加载的 G13 数据生成。 */
const zbLbColumns = computed(() => createTableColumns(props.columnData.zbLbColumns))
/** 等同材料牌号表的表头配置，由父组件加载的 G13 数据生成。 */
const tdmcColumns = computed(() => createTableColumns(props.columnData.phColumns))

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

/** 创建一条待填写的材料及换算关系记录。 */
function createEmptySpecification() {
  return ensureDetailRowKey({ gzGg: "", gzZjl: "", gzHsz: "", gzCjl: "" })
}

/** 创建一条待填写的等同焊材牌号记录。 */
function createEmptyEquivalentMaterial() {
  return ensureDetailRowKey({ ph: "" })
}

/** 创建一条待填写的材料组别记录。 */
function createEmptyMaterialGroup() {
  return ensureDetailRowKey({ zbTx: "", zbBz: "", zbLb: "", zb: "" })
}

/** 判断材料组别行是否为后端固定行，固定行仅允许维护类别和组别。 */
function isFixedMaterialGroup(row) {
  return String(row?.fixFlg ?? "") === "1"
}

/** 创建新增焊材时默认展示的四条体系和标准材料组别记录。 */
function createDefaultMaterialGroupRows() {
  return createDetailTableRows([
    {
      zblbId: null,
      hcId: null,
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
      hcId: null,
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
      hcId: null,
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
      hcId: null,
      zbTx: "欧标",
      zbBz: "ISO 9606-1",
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
  const material = data.hc || data
  Object.assign(form, {
    hc: {
      hcId: material.hcId ?? "",
      hcName: material.hcName || "",
      hcType: material.hcType || "",
      hcDensity: material.hcDensity ?? material.hcMd ?? "",
      hcOName: material.hcOName || "",
      hcBk: material.hcBk || "",
      hcBwWd: toIntegerText(material.hcBwWd),
      hcHgSj: toIntegerText(material.hcHgSj),
      hcHgWd: toIntegerText(material.hcHgWd),
      hcAqKc: material.hcAqKc || "",
    },
    specList:
      Array.isArray(data.specList) && data.specList.length
        ? createDetailTableRows(data.specList)
        : [createEmptySpecification()],

    zbLbList: Array.isArray(data.zbLbList) ? createDetailTableRows(data.zbLbList) : [],

    phList:
      Array.isArray(data.phList) && data.phList.length
        ? createDetailTableRows(data.phList)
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

/** 去掉数值小数部分，范围值两端同样只保留整数。 */
function toIntegerText(value) {
  if (value == null || value === "") return ""
  return String(value).replace(/(\d+)\.\d+/g, "$1")
}

function handleIntegerFieldInput(field) {
  form.hc[field] = toIntegerText(form.hc[field])
}

/** 获取保存参数；空白的规格和等同牌号占位行不提交给后端。 */
function getForm() {
  form.hc.hcHgWd = toIntegerText(form.hc.hcHgWd)
  form.hc.hcHgSj = toIntegerText(form.hc.hcHgSj)
  form.hc.hcBwWd = toIntegerText(form.hc.hcBwWd)
  return {
    ...form,
    specList: isEmptyDetailTable(form.specList, ["gzGg", "gzZjl", "gzHsz", "gzCjl"])
      ? []
      : form.specList,
    phList: isEmptyDetailTable(form.phList, ["ph"]) ? [] : form.phList,
  }
}

/** 获取材料组别各字段的下拉选项，供表格新增行直接选择。 */
async function getMaterialGroupOptions() {
  const res = await HCXXK_G07_get()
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

/** 生成体系和标准对应的类别缓存键，确保多行联动互不影响。 */
function getMaterialGroupCategoryKey(zbTx, zbBz) {
  return `${zbTx}__${zbBz}`
}

/** 获取当前行体系和标准对应的材料类别下拉选项。 */
function getMaterialGroupCategoryOptions(row) {
  if (!row.zbTx || !row.zbBz) return []
  return (
    materialGroupCategoryOptions[getMaterialGroupCategoryKey(row.zbTx, row.zbBz)] || []
  )
}

/** 根据当前行已选类别，从 G08 原始数据生成对应组别选项。 */
function updateMaterialGroupOptionsByCategory(row) {
  const groupData = row.__zbGroupData || []
  row.__zbOptions = createMaterialGroupSelectOptions(
    groupData.filter(item => item.HC_LB === row.zbLb).map(item => item.HC_ZB),
  )
}

/** 用户聚焦当前行的类别或组别时，使用该行的体系和标准调用 G08 加载联动数据。 */
async function loadMaterialGroupLinkedOptions(row) {
  const { zbTx, zbBz } = row
  if (!zbTx || !zbBz) {
    row.__zbOptions = []
    return
  }

  const res = await HCXXK_G08_get({ hcTx: zbTx, hcBz: zbBz })
  if (res.code !== 200 || row.zbTx !== zbTx || row.zbBz !== zbBz) return

  row.__zbGroupData = res.data || []
  materialGroupCategoryOptions[getMaterialGroupCategoryKey(zbTx, zbBz)] =
    createMaterialGroupSelectOptions(row.__zbGroupData.map(item => item.HC_LB))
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
  const res = await HCXXK_G09_get({
    fieldCode: "hcDensity",
  })
  if (res.code !== 200) return

  densityOptions.value = res.data.map(value => ({ value }))
}

/** 获取 G10 焊材类型数据，并转换为下拉组件所需的选项结构。 */
async function getTypeOptions() {
  const res = await HCXXK_G10_get()
  if (res.code !== 200 || !Array.isArray(res.data)) return

  const values = res.data.map(item => item)
  typeOptions.value = values
}

/** 获取 G11 主次计量单位数据，并转换为下拉组件所需的选项结构。 */
async function getMeasurementUnitOptions() {
  const res = await HCXXK_G11_get()
  if (res.code !== 200 || !Array.isArray(res.data)) return

  measurementUnitOptions.value = res.data.map(value => ({ value, label: value }))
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

/** 清空焊材详情；仅父组件新增本地空行时初始化四条默认材料组别记录。 */
function resetForm(withDefaultMaterialGroups = false) {
  Object.assign(form, {
    hc: {
      hcId: "",
      hcName: "",
      hcType: "",
      hcDensity: "",
      hcOName: "",
      hcBk: "",
      hcBwWd: "",
      hcHgSj: "",
      hcHgWd: "",
      hcAqKc: "",
    },
    specList: [createEmptySpecification()],
    zbLbList: withDefaultMaterialGroups ? createDefaultMaterialGroupRows() : [],
    phList: [createEmptyEquivalentMaterial()],
  })
  formRef.value?.clearValidate()
}

/** 返回表单校验结果，供父页面保存前统一判断。 */
function validate() {
  return formRef.value?.validate?.() ?? Promise.resolve(true)
}

/** 将已清理空白占位行的焊材详情通知父页面执行保存。 */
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
  form.phList.push(createEmptyEquivalentMaterial())
}

/** 从页面数据中移除指定的等同材料牌号记录。 */
function removeEquivalentMaterial(index) {
  form.phList.splice(index, 1)
}

/** 母材牌号失焦时处理与等同材料牌号冲突及已有牌号校验。 */
async function handleBlur() {
  const hcName = form.hc.hcName.trim()
  const duplicateEquivalentMaterials = form.phList.filter(
    row => row.ph?.trim() === hcName,
  )
  if (hcName && duplicateEquivalentMaterials.length > 0) {
    try {
      await proxy.$modal.confirm("牌号与等同材料牌号重复，是否覆盖？")
      duplicateEquivalentMaterials.forEach(row => {
        row.ph = ""
      })
    } catch {
      form.hc.hcName = ""
    }
    return
  }

  if (!hcName) return
  const { data } = await HCXXK_G12_get({ hcName })
  if (data) {
    proxy.$message.error(`母材牌号${hcName}已存在，请重新输入`)
    form.hc.hcName = ""
  }
}

/** 等同材料牌号失焦时清空与母材牌号重复的输入。 */
function handleDTBlur(row) {
  const value = row.ph?.trim()
  if (value && value === form.hc.hcName.trim()) {
    row.ph = ""
    proxy.$message.error(`等同材料牌号${value}与母材牌号相同，请重新输入`)
  }
}
onMounted(() => {
  getMaterialGroupOptions()
  getTypeOptions()
  getMeasurementUnitOptions()
  getDensityOptions()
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
  grid-template-columns: repeat(3, 1fr);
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
