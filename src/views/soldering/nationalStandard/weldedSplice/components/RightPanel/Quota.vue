<template>
  <div class="content">
    <div class="line">
      <div class="left">
        <div class="select-wrapper">

          <p class="title">计算类型</p>
          <el-select
            v-model="computeTypeSelect"
            :teleported="false"
            popper-class="quota-select-popper"
            filterable
            clearable
            placeholder="请选择"
            @change="handleClassifyIdChange"
            @clear="clearClassifyId"
          >
            <el-option
              v-for="item in computeType"
              :key="item.label"
              :label="item.label"
              :value="item.label"
            >
              <div class="option-item">
                <el-checkbox :model-value="computeTypeSelect === item.label" />
                <span>{{ item.label }}</span>
              </div>
            </el-option>
          </el-select>
        </div>
        <div class="btns">
          <el-button
            class="btn"
            :loading="loading"
            @click="handleActionClick('calculate')"
          >
            计算
          </el-button>
          <el-button class="btn" @click="handleActionClick('average')"> 均分 </el-button>
          <!-- <el-button class="btn" @click="handleActionClick('save')"> 保存结果 </el-button> -->
        </div>
      </div>
      <div class="total">
        总重量:
        <el-input-number
          v-model="totalWeight"
          :min="0"
          @change="totalWeightChange"
        ></el-input-number>
        kg
      </div>
    </div>

    <div class="middle">
      <!-- 前端获取图片方式 -->
      <!-- <img :src="computeTypeImageUrl2" alt="计算类型示意图" class="compute-type-image" /> -->
      <img :src="imageUrl" alt="计算类型示意图" class="compute-type-image" />
      <el-form ref="quaFormRef" :model="form" :rules="rules" class="qualification-form">
        <template v-if="isPipeType">
          <div class="line-form">
            <el-form-item
              prop="pipeDiameter"
              label="管径(mm)"
              label-width="110px"
              label-position="right"
            >
              <el-input-number
                v-model="form.pipeDiameter"
                controls-position="right"
                :min="1"
                class="common-input-number"
              />
            </el-form-item>
            <el-form-item
              prop="tubeCount"
              label="换热管数(个)"
              label-width="120px"
              label-position="right"
            >
              <el-input-number
                v-model="form.tubeCount"
                controls-position="right"
                :min="1"
                class="common-input-number"
              />
            </el-form-item>
          </div>
          <div class="line-form">
            <el-form-item
              prop="sideLength"
              label="角边长s(mm)"
              label-width="110px"
              label-position="right"
            >
              <el-input-number
                v-model="form.sideLength"
                controls-position="right"
                :min="1"
                class="common-input-number"
              />
            </el-form-item>
            <el-form-item
              prop="sideHeightSum"
              label="角边长h1+h2(mm)"
              label-width="140px"
              label-position="right"
            >
              <el-input-number
                v-model="form.sideHeightSum"
                controls-position="right"
                :min="1"
                class="common-input-number"
              />
            </el-form-item>
          </div>
        </template>
        <template v-else-if="isSurfacingType">
          <div class="line-form">
            <el-form-item
              prop="surfacingOuterDiameter"
              label="堆焊外径(mm)"
              label-width="120px"
              label-position="right"
            >
              <el-input-number
                v-model="form.surfacingOuterDiameter"
                controls-position="right"
                :min="1"
                class="common-input-number"
              />
            </el-form-item>
            <el-form-item
              prop="surfacingInnerDiameter"
              label="堆焊内径(mm)"
              label-width="120px"
              label-position="right"
            >
              <el-input-number
                v-model="form.surfacingInnerDiameter"
                controls-position="right"
                :min="1"
                class="common-input-number"
              />
            </el-form-item>
          </div>
          <div class="line-form">
            <el-form-item
              prop="surfacingHeightLength"
              label="堆焊高度/长度(mm)"
              label-width="140px"
              label-position="right"
            >
              <el-input-number
                v-model="form.surfacingHeightLength"
                controls-position="right"
                :min="1"
                class="common-input-number"
              />
            </el-form-item>
            <div class="form-placeholder"></div>
          </div>
        </template>
        <template v-else-if="isFilletType">
          <div class="line-form">
            <el-form-item
              prop="filletSideOne"
              label="角边长1(mm)"
              label-width="120px"
              label-position="right"
            >
              <el-input-number
                v-model="form.filletSideOne"
                controls-position="right"
                :min="1"
                class="common-input-number"
              />
            </el-form-item>
            <el-form-item
              prop="filletSideTwo"
              label="角边长2(mm)"
              label-width="120px"
              label-position="right"
            >
              <el-input-number
                v-model="form.filletSideTwo"
                controls-position="right"
                :min="1"
                class="common-input-number"
              />
            </el-form-item>
          </div>
          <div class="line-form">
            <el-form-item
              prop="filletLength"
              label="长度(cm)"
              label-width="120px"
              label-position="right"
            >
              <el-input-number
                v-model="form.filletLength"
                controls-position="right"
                :min="1"
                class="common-input-number"
              />
            </el-form-item>
            <div class="form-placeholder"></div>
          </div>
        </template>
        <template v-else-if="isDType">
          <div class="line-form">
            <el-form-item
              prop="method"
              label="焊接方法"
              label-width="110px"
              label-position="right"
            >
              <el-select
                v-model="form.method"
                :teleported="false"
                popper-class="quota-select-popper"
                filterable
                clearable
                placeholder="请选择"
                @change="handleMethodChange"
              >
                <el-option
                  v-for="item in methodOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.label"
                >
                  <div class="option-item">
                    <el-checkbox :model-value="form.method === item.label" />
                    <span>{{ item.label }}</span>
                  </div>
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item
              prop="reinforcementType"
              label="内伸管/补强圈"
              label-width="140px"
              label-position="right"
            >
              <el-select
                v-model="form.reinforcementType"
                :teleported="false"
                popper-class="quota-select-popper"
                filterable
                clearable
                placeholder="请选择"
              >
                <el-option
                  v-for="item in reinforcementTypeOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                >
                  <div class="option-item">
                    <el-checkbox :model-value="form.reinforcementType === item.value" />
                    <span>{{ item.label }}</span>
                  </div>
                </el-option>
              </el-select>
            </el-form-item>
          </div>
          <div class="line-form">
            <el-form-item
              prop="nozzleCount"
              label="管口数量"
              label-width="110px"
              label-position="right"
            >
              <el-input-number
                v-model="form.nozzleCount"
                controls-position="right"
                :min="1"
                class="common-input-number"
              />
            </el-form-item>
            <el-form-item
              prop="shellThickness"
              label="筒体厚度T(mm)"
              label-width="140px"
              label-position="right"
            >
              <el-input-number
                v-model="form.shellThickness"
                controls-position="right"
                :min="1"
                class="common-input-number"
              />
            </el-form-item>
          </div>
          <div class="line-form">
            <el-form-item
              prop="jointOuterDiameter"
              label="接管外径D(mm)"
              label-width="140px"
              label-position="right"
            >
              <el-input-number
                v-model="form.jointOuterDiameter"
                controls-position="right"
                :min="1"
                class="common-input-number"
              />
            </el-form-item>
            <div class="d-k-group">
              <el-form-item
                prop="k1"
                label="K1"
                label-width="40px"
                label-position="right"
              >
                <el-input-number
                  v-model="form.k1"
                  controls-position="right"
                  :min="0"
                  class="common-input-number"
                />
              </el-form-item>
              <el-form-item
                prop="k2"
                label="K2"
                label-width="40px"
                label-position="right"
              >
                <el-input-number
                  v-model="form.k2"
                  controls-position="right"
                  :min="0"
                  class="common-input-number"
                />
              </el-form-item>
            </div>
          </div>
        </template>
        <template v-else>

          <div class="line-form">
            <el-form-item
              prop="method"
              label="方法(坡口形式)"
              label-width="110px"
              label-position="right"
              v-if="shouldShowMethodSelect"
            >
              <el-select
                v-model="form.method"
                :teleported="false"
                popper-class="quota-select-popper"
                filterable
                clearable
                placeholder="请选择"
                @change="handleMethodChange"
              >
                <el-option
                  v-for="item in methodOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.label"
                >
                  <div class="option-item">
                    <el-checkbox :model-value="form.method === item.label" />
                    <span>{{ item.label }}</span>
                  </div>
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item
              prop="thickness"
              label="厚度(mm)"
              label-width="110px"
              label-position="right"
            >
              <el-input-number
                v-model="form.thickness"
                controls-position="right"
                :min="1"
                class="common-input-number"
              />
            </el-form-item>
          </div>
          <div class="line-form">
            <el-form-item
              prop="length"
              label="长度(mm)"
              label-width="110px"
              label-position="right"
            >
              <el-input-number
                v-model="form.length"
                controls-position="right"
                :min="1"
                class="common-input-number"
              />
            </el-form-item>
            <el-form-item
              prop="weldingMaterialUsage"
              label="每平方米焊材使用量(推荐)"
              label-width="170px"
              label-position="right"
            >
              <el-input-number
                v-model="form.weldingMaterialUsage"
                controls-position="right"
                :min="0"
                class="common-input-number"
              />
            </el-form-item>
          </div>
        </template>
      </el-form>
    </div>

    <div class="result-preview">
      <CustomTableE
        :data="resultGridRows"
        :columns="resultTableColumns"
        height="100%"
        :saveType="true"
        :show-index-column="false"
        row-key="hfNo"
        class="result-grid-table"
      >
        <template #node="{ row }">
          <div class="node-cell">{{ row.hfNo }}</div>
        </template>
        <template
          v-for="column in resultMethodColumns"
          :key="column.columnKey"
          #[column.slot]="{ row }"
        >
          <div
            v-if="row[column.columnKey]"
            class="result-cell"
            :class="{ active: isActiveGridCell(row[column.columnKey]) }"
            @click="setActiveGridCell(row[column.columnKey])"
          >
            <el-input-number
              :key="`${resultGridVersion}-${row[column.columnKey].cellKey}`"
              v-model="row[column.columnKey].computedNum"
              controls-position="right"
              class="common-input-number"
              @click.stop="setActiveGridCell(row[column.columnKey])"
              @blur="handleComputedNumBlur(row[column.columnKey])"
            />
          </div>
        </template>
      </CustomTableE>
    </div>
    <div class="btns btnList">
       <el-button
          class="btn"
          @click="setSave()"
        >
          保存
        </el-button>
    </div>
  </div>
</template>

<script setup name="Quota">
import { computed, getCurrentInstance, onMounted, reactive, ref, watch } from "vue"
import { ElMessage } from "element-plus"
import {
  getQuotaResultList,
  calculateQuotaResult,
  getQuotaComputeImage,
  saveQuotaResult,
  saveComputedRes,
  GYHJXM013_G32_post,
  GYHJXM013_G22_get
} from "@/api/GYHJXM013/index.js"
import CustomTableE from "@/components/CustomTableE/index.vue"
import { useRoute } from "vue-router"
import {
  distributeQuotaResultsToGrid,
  extractQuotaComputedNum,
  findQuotaResultItemForCell,
  getQuotaResultSignature,
  normalizeQuotaResultFields,
} from "./quotaResultDistribution.js"
import { expandHfNoItems } from "../NodeList/utils/expandHfNo.js"
import computeTypeButtImage from "../NodeList/assets/1.png"
import computeTypePipeImage from "../NodeList/assets/2.png"
import computeTypeSurfacingImage from "../NodeList/assets/3.png"
import computeTypeFilletImage from "../NodeList/assets/4.png"
import dGTAWVOuterImage from "../NodeList/assets/D类焊缝1.GTAW V型外婆口.png"
import dGTAWVInnerImage from "../NodeList/assets/D类焊缝2.GTAW V型内坡口.png"
import dGTAWXImage from "../NodeList/assets/D类焊缝3.GTAW X型内坡口.png"
import dSMAWVInnerImage from "../NodeList/assets/D类焊缝4.SMAW  V型内坡口.png"
import dSMAWXImage from "../NodeList/assets/D类焊缝4.SMAW  X型内坡口.png"
import dGTAWSMAWVOuterImage from "../NodeList/assets/D类焊缝4.GTAW+SMAW  V型外坡口.png"
import dGTAWSMAWVInnerImage from "../NodeList/assets/D类焊缝4.GTAW+SMAW  V型内坡口.png"
import dGTAWSMAWXImage from "../NodeList/assets/D类焊缝4.GTAW+SMAW  X型坡口.png"
const route = useRoute()
const { proxy } = getCurrentInstance()
const {
  gy_calculationtype,
  gy_methodgroovetype,
  gy_internalsleevereinforcementring,
  gy_weldingmethodfordehc,
} = proxy.useDict(
  "gy_calculationtype",
  "gy_methodgroovetype",
  "gy_internalsleevereinforcementring",
  "gy_weldingmethodfordehc",
)
// 导入静态资源

const props = defineProps({
  panelRowData: {
    type: Object,
    default: () => ({
      hfNo: "A11",
      weldProcess: ["GTAW"],
    }),
  },
})
const emits = defineEmits(["save-quota-result", "refresh-joint-list"])
const COMPUTE_TYPE = {
  BUTT: "1",
  PIPE: "2",
  SURFACING: "3",
  FILLET: "4",
  D: "5",
}
const COMPUTE_TYPE_IMAGE_MAP = {
  [COMPUTE_TYPE.BUTT]: computeTypeButtImage,
  [COMPUTE_TYPE.PIPE]: computeTypePipeImage,
  [COMPUTE_TYPE.SURFACING]: computeTypeSurfacingImage,
  [COMPUTE_TYPE.FILLET]: computeTypeFilletImage,
}
const D_METHOD_IMAGE_MAP = {
  1: dGTAWVOuterImage,
  2: dGTAWVInnerImage,
  3: dGTAWXImage,
  4: dSMAWVInnerImage,
  5: dSMAWXImage,
  6: dGTAWSMAWVOuterImage,
  7: dGTAWSMAWVInnerImage,
  8: dGTAWSMAWXImage,
}
const D_METHOD_LABEL_IMAGE_MATCHERS = [
  { keywords: ["GTAW+SMAW", "V型外"], image: dGTAWSMAWVOuterImage },
  { keywords: ["GTAW+SMAW", "V型内"], image: dGTAWSMAWVInnerImage },
  { keywords: ["GTAW+SMAW", "X型"], image: dGTAWSMAWXImage },
  { keywords: ["SMAW", "V型内"], image: dSMAWVInnerImage },
  { keywords: ["SMAW", "X型"], image: dSMAWXImage },
  { keywords: ["GTAW", "V型外"], image: dGTAWVOuterImage },
  { keywords: ["GTAW", "V型内"], image: dGTAWVInnerImage },
  { keywords: ["GTAW", "X型"], image: dGTAWXImage },
]

const quaFormRef = ref(null)
const form = reactive({
  method: "", // 方法(坡口形式) / 焊接方法
  thickness: "", // 厚度(mm)
  length: "", // 长度(m)
  weldingMaterialUsage: "", // 每平方米焊材使用量(推荐)
  pipeDiameter: "", // 管径(mm)
  tubeCount: "", // 换热管数(个)
  sideLength: "", // 角边长s(mm)
  sideHeightSum: "", // 角边长h1+h2(mm)
  surfacingOuterDiameter: "", // 堆焊外径(mm)
  surfacingInnerDiameter: "", // 堆焊内径(mm)
  surfacingHeightLength: "", // 堆焊高度/长度(mm)
  filletSideOne: "", // 角边长1(mm)
  filletSideTwo: "", // 角边长2(mm)
  filletLength: "", // 长度(cm)
  reinforcementType: "", // 内伸管/补强圈
  nozzleCount: "", // 管口数量
  shellThickness: "", // 筒体厚度T(mm)
  jointOuterDiameter: "", // 接管外径D(mm)
  k1: "", // K1
  k2: "", // K2
})

const rules = reactive({
  length: [{ required: true, message: "请输入长度", trigger: "blur" }],
  method: [{ required: true, message: "请输入方法", trigger: "blur" }],
  thickness: [{ required: true, message: "请输入厚度", trigger: "blur" }],
  pipeDiameter: [{ required: true, message: "请输入管径", trigger: "blur" }],
  tubeCount: [{ required: true, message: "请输入换热管数", trigger: "blur" }],
  sideLength: [{ required: true, message: "请输入角边长s", trigger: "blur" }],
  sideHeightSum: [{ required: true, message: "请输入角边长h1+h2", trigger: "blur" }],
  surfacingOuterDiameter: [
    { required: true, message: "请输入堆焊外径", trigger: "blur" },
  ],
  surfacingInnerDiameter: [
    { required: true, message: "请输入堆焊内径", trigger: "blur" },
  ],
  surfacingHeightLength: [
    { required: true, message: "请输入堆焊高度/长度", trigger: "blur" },
  ],
  filletSideOne: [{ required: true, message: "请输入角边长1", trigger: "blur" }],
  filletSideTwo: [{ required: true, message: "请输入角边长2", trigger: "blur" }],
  filletLength: [{ required: true, message: "请输入长度", trigger: "blur" }],
  nozzleCount: [{ required: true, message: "请输入管口数量", trigger: "blur" }],
  shellThickness: [{ required: true, message: "请输入筒体厚度T", trigger: "blur" }],
  jointOuterDiameter: [{ required: true, message: "请输入接管外径D", trigger: "blur" }],
  k1: [{ required: true, message: "请输入K1", trigger: "blur" }],
})

const computeTypeSelect = ref("")
const loading = ref(false)
const computeType = ref([])
const methodOptions = ref([])
const reinforcementTypeOptions = ref([])
const baseMethodOptions = ref([])
const dMethodOptions = ref([])
const dReinforcementTypeOptions = ref([])
const resultsList = ref([])
const computeTypeImageUrl = ref("")
const resultColumns = ref([])
const resultGridRows = ref([])
const resultGridVersion = ref(0)
const activeGridCellKey = ref("")
const totalWeight = ref(0) // 总重量

function normalizeListResponse(res) {
  const payload = res?.data ?? res
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.rows)) return payload.rows
  if (Array.isArray(payload?.records)) return payload.records
  if (Array.isArray(payload?.list)) return payload.list
  if (Array.isArray(payload?.data)) return payload.data
  if (Array.isArray(payload?.dedata)) return payload.dedata
  if (Array.isArray(payload?.resultItems)) return payload.resultItems
  if (Array.isArray(payload?.resultList)) return payload.resultList
  return payload ? [payload] : []
}

function toQuotaNumber(value) {
  const numberValue = Number(value)
  return Number.isFinite(numberValue) ? Number(numberValue.toFixed(2)) : 0
}

function normalizeQuotaResultItem(item = {}) {
  return normalizeQuotaResultFields(item)
}

// 提取结果列的唯一标识，便于将接口结果转换成表格列。
function getResultColumnSignature(item = {}) {
  return getQuotaResultSignature(item)
}

const resultMethodColumns = computed(() => resultColumns.value)
const resultTableColumns = computed(() => [
  {
    columnCode: "hfNo",
    columnName: "接头编号",
    slot: "node",
    columnWidth: 110,
  },
  ...resultMethodColumns.value.map(column => ({
    columnCode: column.columnKey,
    columnName: `${column.displayText}`,
    slot: column.slot,
    columnWidth: 180,
  })),
])

function findMatchedQuotaResultItem(normalizedList, hfNo, column, wpsNo = "") {
  return findQuotaResultItemForCell(normalizedList, hfNo, column, wpsNo)
}

// 获取当前选中的计算类型
const selectedComputeTypeValue = computed(() => {
  const selectedLabel = String(computeTypeSelect.value ?? "").trim()
  const selectedItem = computeType.value.find(
    item => String(item?.label ?? "").trim() === selectedLabel,
  )
  return String(selectedItem?.value ?? "").trim()
})
const shouldShowMethodSelect = computed(
  () => selectedComputeTypeValue.value === COMPUTE_TYPE.BUTT,
)
const isPipeType = computed(() => selectedComputeTypeValue.value === COMPUTE_TYPE.PIPE)
const isSurfacingType = computed(
  () => selectedComputeTypeValue.value === COMPUTE_TYPE.SURFACING,
)
const isFilletType = computed(
  () => selectedComputeTypeValue.value === COMPUTE_TYPE.FILLET,
)
const isDType = computed(() => selectedComputeTypeValue.value === COMPUTE_TYPE.D)
const computeTypeImageUrl2 = computed(() => {
  const currentComputeType = selectedComputeTypeValue.value

  if (currentComputeType === COMPUTE_TYPE.D) {
    return getDMethodImageUrl()
  }

  return COMPUTE_TYPE_IMAGE_MAP[currentComputeType] || ""
})

function getDMethodImageUrl() {
  const methodLabel = String(form.method ?? "").trim()
  const methodValue = getSelectedMethodValue()
  if (D_METHOD_IMAGE_MAP[methodValue]) {
    return D_METHOD_IMAGE_MAP[methodValue]
  }

  const selectedMethod = dMethodOptions.value.find(
    item => String(item?.label ?? "").trim() === methodLabel,
  )
  const methodText = `${methodLabel} ${selectedMethod?.label ?? ""}`
    .replace(/[()（）]/g, " ")
    .replace(/\s+/g, "")

  return (
    D_METHOD_LABEL_IMAGE_MATCHERS.find(({ keywords }) =>
      keywords.every(keyword => methodText.includes(keyword)),
    )?.image || ""
  )
}

// 重置计算表单中的动态字段值。
function resetQuotaFormFields() {
  form.method = ""
  form.thickness = ""
  form.length = ""
  form.weldingMaterialUsage = ""
  form.pipeDiameter = ""
  form.tubeCount = ""
  form.sideLength = ""
  form.sideHeightSum = ""
  form.surfacingOuterDiameter = ""
  form.surfacingInnerDiameter = ""
  form.surfacingHeightLength = ""
  form.filletSideOne = ""
  form.filletSideTwo = ""
  form.filletLength = ""
  form.reinforcementType = ""
  form.nozzleCount = ""
  form.shellThickness = ""
  form.jointOuterDiameter = ""
  form.k1 = ""
  form.k2 = ""
}

function applyQuotaFormData(formData = {}) {
  resetQuotaFormFields()
  if (!formData || typeof formData !== "object") return

  Object.keys(form).forEach(key => {
    if (Object.prototype.hasOwnProperty.call(formData, key)) {
      form[key] = formData[key] ?? ""
    }
  })

  normalizeQuotaSelectFields()
}

function resolveOptionLabel(options = [], rawValue = "") {
  const text = String(rawValue ?? "").trim()
  if (!text) return ""

  const optionsList = Array.isArray(options) ? options : []
  if (optionsList.some(item => String(item?.label ?? "").trim() === text)) {
    return text
  }

  const matchedByValue = optionsList.find(
    item => String(item?.value ?? "").trim() === text,
  )
  return String(matchedByValue?.label ?? "").trim()
}

function resolveOptionValue(options = [], rawValue = "") {
  const text = String(rawValue ?? "").trim()
  if (!text) return ""

  const optionsList = Array.isArray(options) ? options : []
  if (optionsList.some(item => String(item?.value ?? "").trim() === text)) {
    return text
  }

  const matchedByLabel = optionsList.find(
    item => String(item?.label ?? "").trim() === text,
  )
  return String(matchedByLabel?.value ?? "").trim()
}

function normalizeQuotaSelectFields() {
  if (form.method) {
    form.method = resolveOptionLabel(methodOptions.value, form.method)
  }
  if (form.reinforcementType) {
    form.reinforcementType = resolveOptionValue(
      reinforcementTypeOptions.value,
      form.reinforcementType,
    )
  }
}

// 根据当前计算类型同步动态下拉选项。
function syncDynamicOptions() {
  methodOptions.value = isDType.value
    ? [...dMethodOptions.value]
    : [...baseMethodOptions.value]
  reinforcementTypeOptions.value = isDType.value
    ? [...dReinforcementTypeOptions.value]
    : []
}

function syncMethodTypeByComputeType() {
  if (!shouldShowMethodSelect.value && !isDType.value) {
    form.method = ""
    return
  }

  const currentMethod = String(form.method ?? "").trim()
  const matchedLabel = resolveOptionLabel(methodOptions.value, currentMethod)

  if (matchedLabel) {
    form.method = matchedLabel
    return
  }

  if (isDType.value && methodOptions.value.length) {
    form.method = String(methodOptions.value[0]?.label ?? "").trim()
    return
  }

  if (!currentMethod) return

  form.method = ""
}

// 获取当前选中的方法
function getSelectedMethodValue() {
  const currentMethodLabel = String(form.method ?? "").trim()
  const selectedMethod = methodOptions.value.find(
    item => String(item?.label ?? "").trim() === currentMethodLabel,
  )
  return String(selectedMethod?.value ?? "").trim()
}

// 从全局字典同步计算类型及动态下拉项。
function syncQuotaComputeDictOptions() {
  computeType.value = Array.isArray(gy_calculationtype?.value)
    ? gy_calculationtype.value.map(item => ({
        label: item.label,
        value: item.value,
      }))
    : []
  baseMethodOptions.value = Array.isArray(gy_methodgroovetype?.value)
    ? gy_methodgroovetype.value.map(item => ({
        label: item.label,
        value: item.value,
      }))
    : []
  dMethodOptions.value = Array.isArray(gy_weldingmethodfordehc?.value)
    ? gy_weldingmethodfordehc.value.map(item => ({
        label: item.label,
        value: item.value,
      }))
    : []
  dReinforcementTypeOptions.value = Array.isArray(
    gy_internalsleevereinforcementring?.value,
  )
    ? gy_internalsleevereinforcementring.value.map(item => ({
        label: item.label,
        value: item.value,
      }))
    : []

  if (!computeTypeSelect.value && computeType.value.length) {
    computeTypeSelect.value = computeType.value[0].label
  }

  syncDynamicOptions()
  syncMethodTypeByComputeType()
  if (!isDType.value) {
    form.reinforcementType = ""
  }
  quaFormRef.value?.clearValidate?.()
}

const LH = ref("")

function clearQuotaResultList() {
  resultsList.value = []
  resultColumns.value = []
  resultGridRows.value = []
  activeGridCellKey.value = ""
  totalWeight.value = 0
}

// 获取定额计算结果列表，并转换成结果网格。
async function fetchQuotaResultList() {
  const hfNo = getExpandedPanelHfNoText()
  if (!LH.value || !hfNo) {
    clearQuotaResultList()
    return
  }
  try {
    const res = await getQuotaResultList({
      LH: LH.value,
      hfNo,
      wpsNo: props.panelRowData?.wpsNo || "",
    })

    const normalizedList = normalizeListResponse(res)
    const list = normalizedList.map(item => normalizeQuotaResultItem(item))

    resultsList.value = list
    buildResultGrid(list)
  } catch (error) {
    console.error("Error fetching quota result list:", error)
    clearQuotaResultList()
  }
}

// 获取填写详情
async function getDetailData() {
  if (!LH.value || !getExpandedPanelHfNoText()) return

  try {
    const res = await GYHJXM013_G22_get({
      lh: LH.value,
      seamClt: getExpandedPanelHfNoText(),
    })
    if (res.code === 200) {
      computeTypeSelect.value = resolveOptionLabel(
        computeType.value,
        res.data?.computeTypeSelect,
      )
      syncDynamicOptions()
      applyQuotaFormData(res.data?.formData)
      syncMethodTypeByComputeType()
      await fetchQuotaComputeImage()
    }
  } catch (error) {
    console.error("Error fetching quota detail data:", error)
  }
}

// 根据当前计算类型获取示意图地址。
async function fetchQuotaComputeImage() {
  if (!computeTypeSelect.value) {
    computeTypeImageUrl.value = ""
    return
  }

  try {
    const { data } = await getQuotaComputeImage({
      computeType: selectedComputeTypeValue.value,
      methodType: isDType.value ? getSelectedMethodValue() : "",
      hfNo: props.panelRowData?.hfNo ?? "",    // ----------------PY  2026/10/18   增加焊缝输入；
    })
    computeTypeImageUrl.value = String(data?.imageUrl ?? "").trim()
  } catch (error) {
    console.error("Error fetching quota compute image:", error)
    computeTypeImageUrl.value = ""
  }
}

// 提取当前面板需要展示的节点编号列表（支持 A1~A5 展开为 A1,A2,...）。
function getNodeList() {
  const panelNodes = expandHfNoItems(props.panelRowData?.hfNo ?? "")
  if (panelNodes.length) {
    return panelNodes
  }

  return [
    ...new Set(
      resultsList.value.flatMap(item =>
        expandHfNoItems(String(item?.hfNo ?? "")),
      ),
    ),
  ]
}

function getExpandedPanelHfNoText() {
  const expanded = expandHfNoItems(props.panelRowData?.hfNo ?? "")
  if (expanded.length) {
    return expanded.join(",")
  }
  return String(props.panelRowData?.hfNo ?? "").trim()
}

function normalizeHfVer(value = "") {
  return String(value ?? "")
    .trim()
    .replace(/^Rev\.?/i, "")
}

function getHfVerByHfNo(hfNo = "") {
  const target = String(hfNo ?? "").trim()
  const row = props.panelRowData || {}
  const children = Array.isArray(row.children) ? row.children : []
  const matchedChild = children.find(
    child => String(child?.hfNo ?? "").trim() === target,
  )

  if (matchedChild) {
    return (
      String(matchedChild.hfVer ?? "").trim() ||
      normalizeHfVer(matchedChild.revStatus)
    )
  }

  return String(row.hfVer ?? "").trim() || normalizeHfVer(row.revStatus)
}

// 将结果列表转换成“节点 x 焊接方法列”的表格结构。
function buildResultGrid(list = []) {
  const columnMap = new Map()
  const normalizedList = list.map(item => normalizeQuotaResultItem(item))

  normalizedList.forEach(item => {
    const signature = getResultColumnSignature(item)

    if (!columnMap.has(signature)) {
      const columnIndex = columnMap.size
      columnMap.set(signature, {
        ...item,
        signature,
        columnKey: `result-column-${columnIndex}`,
        slot: `result-column-slot-${columnIndex}`,
        displayText: `${item.weldProcess}\n${item.mname}\n${item.packagestd}`,
      })
    }
  })

  resultColumns.value = Array.from(columnMap.values())

  const nodeList = getNodeList()
  const panelWpsNoList = String(props.panelRowData?.wpsNo ?? "")
    .split(",")
    .map(item => item.trim())
    .filter(Boolean)
  resultGridRows.value = nodeList.map((hfNo, rowIndex) => {
    const rowWpsNo = panelWpsNoList[rowIndex] || panelWpsNoList[0] || ""
    const cells = resultColumns.value.map(column => {
      const matchedItem = findMatchedQuotaResultItem(
        normalizedList,
        hfNo,
        column,
        rowWpsNo,
      )

      return {
        cellKey: `${hfNo}-${column.columnKey}`,
        columnKey: column.columnKey,
        id: matchedItem?.id || `${hfNo}-${column.signature}`,
        resultId: matchedItem?.id || "",
        LH: matchedItem?.LH || LH.value,
        hfNo,
        hfVer: matchedItem?.hfVer || getHfVerByHfNo(hfNo),
        wpsNo: matchedItem?.wpsNo || rowWpsNo || "",
        weldProcess: column.weldProcess,
        mname: column.mname,
        packagestd: column.packagestd,
        computedNum: extractQuotaComputedNum(matchedItem),
      }
    })

    return {
      hfNo,
      cells,
      ...Object.fromEntries(cells.map(cell => [cell.columnKey, cell])),
    }
  })

  resultGridVersion.value += 1
  activeGridCellKey.value = resultGridRows.value[0]?.cells?.[0]?.cellKey || ""
  syncTotalWeightFromActiveColumn()
}

// 判断结果单元格是否处于激活状态。
function isActiveGridCell(cell) {
  return String(activeGridCellKey.value) === String(cell?.cellKey ?? "")
}

// 设置当前激活的结果单元格。
function setActiveGridCell(cell) {
  activeGridCellKey.value = String(cell?.cellKey ?? "")
  syncTotalWeightFromActiveColumn()
}

const activeGridCell = computed(() => {
  return (
    resultGridRows.value
      .flatMap(row => row.cells)
      .find(cell => cell.cellKey === activeGridCellKey.value) || null
  )
})

const activeColumnKey = computed(() => {
  return activeGridCell.value?.columnKey || resultColumns.value[0]?.columnKey || ""
})

function getActiveColumnCells() {
  const columnKey = activeColumnKey.value
  if (!columnKey) return []
  return resultGridRows.value
    .map(row => row.cells.find(cell => cell.columnKey === columnKey))
    .filter(Boolean)
}

function syncTotalWeightFromActiveColumn() {
  totalWeight.value = toQuotaNumber(
    getActiveColumnCells().reduce((sum, cell) => sum + Number(cell.computedNum || 0), 0),
  )
}

function averageTotalWeightToActiveColumn(value) {
  const cells = getActiveColumnCells()
  if (!cells.length) return

  const targetWeight = toQuotaNumber(value)
  const averageWeight = toQuotaNumber(targetWeight / cells.length)

  cells.forEach((cell, index) => {
    const isLastCell = index === cells.length - 1
    cell.computedNum = isLastCell
      ? toQuotaNumber(targetWeight - averageWeight * (cells.length - 1))
      : averageWeight
  })
  totalWeight.value = targetWeight
}

async function saveComputedResultItems() {
  try {
    const res = await saveComputedRes({
      list:getFlatResultItems(),
      formList:form,
      computeTypeSelect:computeTypeSelect.value
    })
    if (res?.code !== 200) {
      ElMessage.error(res?.msg || "保存计算结果失败")
      return false
    }
    return true
  } catch (error) {
    ElMessage.error("保存计算结果失败")
    return false
  }
}

async function handleComputedNumBlur(cell) {
  setActiveGridCell(cell)
  syncTotalWeightFromActiveColumn()
  await saveComputedResultItems()
}

// 将二维结果网格拍平成保存接口需要的一维数据。
function getFlatResultItems() {
  console.log(resultGridRows.value,'resultGridRows.value,resultGridRows.value')
  return resultGridRows.value.flatMap(row =>
    row.cells.map(cell => ({
      id: cell.id,
      LH: cell.LH,
      hfNo: cell.hfNo,
      hfVer: cell.hfVer,
      wpsNo: cell.wpsNo,
      weldProcess: cell.weldProcess,
      mname: cell.mname,
      packagestd: cell.packagestd,
      computedNum: toQuotaNumber(cell.computedNum),
    })),
  )
}

// 切换计算类型时重置表单并刷新示意图。
async function handleClassifyIdChange() {
  resetQuotaFormFields()
  syncDynamicOptions()
  syncMethodTypeByComputeType()
  quaFormRef.value?.clearValidate?.()
  await fetchQuotaComputeImage()
}

async function handleMethodChange() {
  if (!computeTypeSelect.value) return
  await fetchQuotaComputeImage()
}

// 组装计算/均分接口所需的请求体。
function buildQuotaActionPayload(selectedItem) {
  const currentItemId = String(selectedItem?.id ?? "")
  const sortedResultItems = getFlatResultItems().sort((a, b) => {
    if (String(a?.id ?? "") === currentItemId) return -1
    if (String(b?.id ?? "") === currentItemId) return 1
    return 0
  })

  return {
    LH: LH.value,
    computeType: selectedComputeTypeValue.value,
    formData: {
      ...form,
      method:
        getSelectedMethodValue() ||
        resolveOptionValue(methodOptions.value, form.method),
    },
    resultItems: sortedResultItems,
    list: sortedResultItems,
  }
}

async function validateQuotaForm() {
  if (!quaFormRef.value?.validate) return true

  try {
    await quaFormRef.value.validate()
    return true
  } catch (fields) {
    console.log("error submit!", fields)
    return false
  }
}

// 执行计算、均分和保存结果动作。
async function handleActionClick(type) {
  if (type === "save") {
    try {
      const res = await saveQuotaResult({
        LH: LH.value,
        wpsNo: props.panelRowData?.wpsNo || "",
        dedata: getFlatResultItems(),
      })
      if (res?.code !== 200) {
        ElMessage.error(res?.msg || "保存结果失败")
        return
      }
      emits("save-quota-result", {
        targetRow: props.panelRowData,
        deStatus: res?.data || "1",
      })
      ElMessage.success("保存结果成功")

      await saveComputedResultItems()
    } catch (error) {
      ElMessage.error("保存结果失败")
    }
    return
  }

  const isFormValid = await validateQuotaForm()
  if (!isFormValid) return

  const selectedItem = activeGridCell.value
  if (!selectedItem) {
    ElMessage.warning("请先选择一个结果单元格")
    return
  }

  try {
    const res = await calculateQuotaResult({
      ...buildQuotaActionPayload(selectedItem),
      type: type === "average" ? 2 : 1,
    })
    if (res?.code !== 200) {
      ElMessage.error(res?.msg || "计算失败")
      return
    }
    if (Array.isArray(res?.data)) {
      distributeQuotaResultsToGrid({
        columns: resultColumns.value,
        rows: resultGridRows.value,
        results: res.data,
      })
      syncTotalWeightFromActiveColumn()

    } else {
      selectedItem.computedNum = toQuotaNumber(res?.data)
      syncTotalWeightFromActiveColumn()
    }
    ElMessage.success(type === "average" ? "均分成功" : "计算成功")
    const saved = await saveComputedResultItems()
    if (saved) {
      emits("refresh-joint-list", {
        targetRow: props.panelRowData,
      })
    }
  } catch (error) {
    ElMessage.error(type === "average" ? "均分失败" : "计算失败")
  }
}

function clearClassifyId() {
  handleClassifyIdChange()
}

// 总重量是一列的总和；默认激活第一列，总重量改变均分给第一列；若点击到第n列,总重量对应n列的总重量
async function totalWeightChange(value) {
  averageTotalWeightToActiveColumn(value)
  await saveComputedResultItems()
}

// 获取计算类型的图片
const imageUrl = ref("")
async function getComputedImg() {
  if (!props.panelRowData?.hfNo) return
  const res = await GYHJXM013_G32_post({
    hfNo: getExpandedPanelHfNoText(),
  })
  if (res?.code === 200) {
    imageUrl.value = import.meta.env.VITE_APP_BASE_API + res?.data || ""
  }
}

onMounted(() => {
  LH.value = route.query?.orderNumber ?? ""
  syncQuotaComputeDictOptions()
  fetchQuotaResultList()
  getComputedImg()
  getDetailData()
})

watch(
  () => computeTypeSelect.value,
  value => {
    if (!value) {
      computeTypeImageUrl.value = ""
      return
    }
    fetchQuotaComputeImage()
  },
)

watch(
  () => [
    gy_calculationtype?.value,
    gy_methodgroovetype?.value,
    gy_internalsleevereinforcementring?.value,
    gy_weldingmethodfordehc?.value,
  ],
  () => {
    syncQuotaComputeDictOptions()
  },
  { deep: true },
)

watch(
  () => [props.panelRowData?.id, props.panelRowData?.hfNo, props.panelRowData?.wpsNo],
  () => {
    resetQuotaFormFields()
    computeTypeSelect.value = ""
    syncDynamicOptions()
    fetchQuotaComputeImage()
    fetchQuotaResultList()
    getDetailData()
  },
)

watch(
  resultGridRows,
  () => {
    syncTotalWeightFromActiveColumn()
  },
  { deep: true },
)



// 保存
const setSave = async()=>{
await saveComputedResultItems()
}
</script>

<style lang="scss" scoped>
@use "@/styles/common.scss" as *;

.content {
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;

  .line {
    flex: none;
    display: flex;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 20px;

    .left {
      display: flex;
      gap: 20px;
      .select-wrapper {
        display: flex;
        align-items: baseline;
        width: 260px;

        .title {
          margin-right: 10px;
        }

        .el-select {
          flex: 1;
        }
      }

      .btns {
        display: flex;
        gap: 10px;

        .btn {
          @include common-box-shadow;
        }
      }
    }

    :deep(.total) {
      font-size: 18px;
      font-weight: 700;
      .el-input__wrapper {
        background-color: #fff;

        .el-input__inner {
          color: #272f38;
        }
      }
    }
  }

  .middle {
    flex: none;
    display: flex;
    gap: 20px;
    align-items: center;
  }
}

.option-item {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
}

.compute-type-image {
  width: 280px;
  height: 157.5px;
  object-fit: contain;
  flex: none;
  background-color: #fff;
}

.result-preview {
  flex: 1;
  min-height: 0;
  margin-top: 22px;
  overflow-x: auto;
  display: flex;
}

:deep(.result-preview .custom-table-container) {
  flex: 1;
  height: 100%;
  min-height: 0;
}

.node-cell {
  width: 84px;
  text-align: center;
}

.result-cell {
  padding: 4px 0;
  cursor: pointer;
}

.result-grid-table {
  min-width: 720px;
}

:deep(.result-grid-table .el-table__header-wrapper th) {
  white-space: pre-line;
}

:deep(.result-grid-table .el-table__body-wrapper td),
:deep(.result-grid-table .el-table__header-wrapper th) {
  text-align: center;
}

:deep(.result-grid-table .el-table__body-wrapper td .cell),
:deep(.result-grid-table .el-table__header-wrapper th .cell) {
  white-space: pre-line;
}

:deep(.result-grid-table .el-table__body-wrapper td .cell) {
  padding: 0 8px;
}

.result-empty {
  padding: 24px 0;
  color: #909399;
  text-align: center;
}

:deep(.qualification-form) {
  .line-form {
    display: flex;
    gap: 20px;
    align-items: flex-start;

    .el-form-item {
      flex: 1;

      .el-form-item__label {
        color: #fff;
        font-size: 13px;
        white-space: nowrap;
      }
    }

    .form-placeholder {
      flex: 1;
    }

    .d-k-group {
      flex: 1;
      display: flex;
      gap: 12px;

      .el-form-item {
        flex: 1;
      }
    }
  }

  .el-select,
  .el-input-number,
  .common-input-number {
    width: 100%;
  }
}

.btns {
        display: flex;
        gap: 10px;

        .btn {
          @include common-box-shadow;
        }
      }

      .btnList{
        display: flex;
        align-items: center;
        justify-content: right;
      }
</style>
