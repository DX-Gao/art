<template>
  <div class="table-wrapper common-scroll">

    <table class="repair-table">
      <tr>
        <td class="table-title"><b>LMT</b></td>
        <td colspan="7" class="table-title"><b>焊 缝 返 修 单</b></td>
      </tr>

      <tr>
        <td colspan="2" class="label-col">工作令号</td>
        <td colspan="2" class="">
          <el-input v-model="formData.LH" class="cell-input" />
        </td>
        <td colspan="2" class="label-col">产品名称</td>
        <td colspan="2" class="">
          <el-input v-model="formData.productName" class="cell-input" />
        </td>
      </tr>

      <tr class="label-col">
        <td>焊缝代号</td>
        <td>片号</td>
        <td>焊接方法</td>
        <td>缺陷部位</td>
        <td>缺陷性质</td>
        <td>返修长度</td>
        <td>返修次数</td>
        <td>焊工</td>
      </tr>

      <tr
        v-for="(item, index) in formData.repairDetailList"
        :key="index"
        :class="{ 'empty-row': index > 0 }"
      >
        <td>
          <el-input v-model="item.weldCode" readonly class="cell-input" />
        </td>
        <td>
          {{ item.ppjlno }}
          <!-- <el-select
            v-model="item.filmNo"
            clearable
            placeholder=""
            class="cell-select"
            @change="handleFilmNoChange(item)"
          >
            <el-option
              v-for="option in repairTableDict.filmNoOptions"
              :key="option.value"
              :label="option.label"
              :value="option.value"
            />
          </el-select> -->
        </td>
        <td>
          {{ item.weldingMethod }}
          <!-- <el-select
            v-model="item.weldingMethod"
            clearable
            placeholder=""
            class="cell-select"
            @change="handleWeldingMethodChange(item)"
          >
            <el-option
              v-for="option in repairTableDict.weldingMethodOptions"
              :key="option.value"
              :label="option.label"
              :value="option.value"
            />
          </el-select> -->
        </td>
        <td>
          {{ item.defectPosition }}
          <!-- <el-select
            v-model="item.defectPosition"
            clearable
            placeholder=""
            class="cell-select"
          >
            <el-option
              v-for="option in getDefectPositionOptions(item)"
              :key="option.value"
              :label="option.label"
              :value="option.value"
            />
          </el-select> -->
        </td>
        <td>
          {{ item.defectNature }}
          <!-- <el-select
            v-model="item.defectNature"
            clearable
            placeholder=""
            class="cell-select"
          >
            <el-option
              v-for="option in getDefectNatureOptions(item)"
              :key="option.value"
              :label="option.label"
              :value="option.value"
            />
          </el-select> -->
        </td>
        <td>
          <el-input v-model="item.repairLength" class="cell-input" />
        </td>
        <td>
          <el-input v-model="item.repairCount" class="cell-input" />
        </td>
        <td>
          <el-input v-model="item.welder" readonly class="cell-input" />
        </td>
      </tr>

      <tr>

        <td class="label-col">签发</td>
        <td class="">
          <el-input v-model="formData.issue" class="cell-input" />
        </td>
        <td class="label-col">复评</td>
        <td class="">
          <el-input v-model="formData.reviewBy" class="cell-input" />
        </td>
        <td class="label-col">日期</td>
        <td colspan="3">
          <el-date-picker
            v-model="formData.signDate"
            type="datetime"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
            :prefix-icon="EmptyIcon"
            :clearable="false"
            placeholder=""
            style="
              --el-input-border-color: transparent;
              --el-input-hover-border-color: transparent;
              --el-input-focus-border-color: transparent;
              --el-border-color: transparent;
            "
            class="cell-input cell-datetime"
          />
        </td>
      </tr>

      <tr>
        <td rowspan="9" class="vertical-text">返修工艺</td>
        <td colspan="7" class="cell-top">
          <div class="section-title label-col">缺陷原因分析</div>
          <el-input
            v-model="formData.defectCauseAnalysis"
            type="textarea"
            :rows="4"
            resize="none"
            class="cell-textarea"
          />
        </td>
      </tr>
      <tr>
        <td colspan="2" class="label-col">返修焊工</td>
        <td>
          <el-input v-model="formData.repairWelder" class="cell-input" />
        </td>
        <td colspan="2" class="label-col">指定焊工</td>
        <td colspan="2">
          <el-checkbox-group
            v-model="assignWelderValues"
            :max="1"
            @change="handleAssignWelderChange"
          >
            <el-checkbox value="1" size="large">是</el-checkbox>
            <el-checkbox value="0" size="large">否</el-checkbox>
          </el-checkbox-group>
        </td>
      </tr>
      <tr>
        <td colspan="2" class="label-col">焊接工艺编号/版本</td>
        <td>
          <el-input v-model="formData.weldingProcedureNoVersion" class="cell-input" />
        </td>
        <td colspan="2" class="label-col">焊接方法</td>
        <td colspan="2">
          <el-input v-model="formData.weldingMethod" class="cell-input" />
        </td>
      </tr>
      <tr>
        <td rowspan="3" class="label-col">焊接层次</td>
        <td rowspan="3">
          <el-input
            v-model="formData.weldingLayer"
            type="textarea"
            :rows="3"
            resize="none"
            class="cell-textarea compact-textarea"
          />
        </td>
        <td rowspan="3" class="label-col">焊材牌号</td>
        <td class="half-row">
          <el-input v-model="formData.weldingMaterialGrade[0]" class="cell-input" />
        </td>
        <td rowspan="3" class="label-col">焊材规格</td>
        <td colspan="2" class="half-row">
          <el-input v-model="formData.weldingMaterialSpec[0]" class="cell-input" />
        </td>
      </tr>
      <tr>
        <td class="half-row">
          <el-input v-model="formData.weldingMaterialGrade[1]" class="cell-input" />
        </td>
        <td colspan="2" class="half-row">
          <el-input v-model="formData.weldingMaterialSpec[1]" class="cell-input" />
        </td>
      </tr>
      <tr>
        <td class="half-row">
          <el-input v-model="formData.weldingMaterialGrade[2]" class="cell-input" />
        </td>
        <td colspan="2" class="half-row">
          <el-input v-model="formData.weldingMaterialSpec[2]" class="cell-input" />
        </td>
      </tr>
      <tr class="label-col">
        <td colspan="3">返修要求</td>
        <td colspan="4">注意事项</td>
      </tr>
      <tr>
        <td colspan="3" class="tall-box-medium">
          <el-input
            v-model="formData.repairRequirement"
            type="textarea"
            :rows="5"
            resize="none"
            class="cell-textarea"
          />
        </td>
        <td colspan="4" class="tall-box-medium">
          <el-input
            v-model="formData.notice"
            type="textarea"
            :rows="5"
            resize="none"
            class="cell-textarea"
          />
        </td>
      </tr>
      <tr>
        <td class="label-col">编制</td>
        <td>
          <el-input v-model="formData.prepareBy" class="cell-input" />
        </td>
        <td class="label-col">审核</td>
        <td colspan="2">
          <el-input v-model="formData.reviewBy" class="cell-input" />
        </td>
        <td class="label-col">批准</td>
        <td>
          <el-input v-model="formData.approveBy" class="cell-input" />
        </td>
      </tr>

      <tr class="record-equal-row">
        <td rowspan="3" class="vertical-text">返修记录</td>
        <td colspan="3" class="label-col">返修长度及深度</td>
        <td colspan="2" class="label-col">焊材编号</td>
        <td colspan="2" class="record-row">
          <el-input v-model="formData.weldingMaterialNo" class="cell-input" />
        </td>
      </tr>
      <tr class="record-equal-row">
        <td colspan="3" rowspan="2" class="tall-box-small">
          <el-input
            v-model="formData.repairLengthDepth"
            type="textarea"
            :rows="3"
            resize="none"
            class="cell-textarea compact-textarea"
          />
        </td>
        <td colspan="2" class="label-col">外观检查</td>
        <td colspan="2" class="record-row">
          <el-input v-model="formData.appearanceInspection" class="cell-input" />
        </td>
      </tr>
      <tr class="record-equal-row">
        <td colspan="2" class="label-col">检验员</td>
        <td colspan="2" class="record-row">
          <el-input v-model="formData.inspector" class="cell-input" />
        </td>
      </tr>

      <tr>
        <td class="vertical-text">复评结果</td>
        <td colspan="7" class="tall-box-medium">
          <el-input
            v-model="formData.reEvaluationResult"
            type="textarea"
            :rows="5"
            resize="none"
            class="cell-textarea"
          />
        </td>
      </tr>

      <tr>
        <td>评片</td>
        <td class="bg-white">
          <el-input v-model="formData.filmReview" class="cell-input" />
        </td>
        <td>复评</td>
        <td class="bg-white">
          <el-input v-model="formData.reReview" class="cell-input" />
        </td>
        <td>日期</td>
        <td colspan="3" class="bg-white">
          <el-date-picker
            v-model="formData.reviewDate"
            type="datetime"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
            :prefix-icon="EmptyIcon"
            :clearable="false"
            placeholder=""
            style="
              --el-input-border-color: transparent;
              --el-input-hover-border-color: transparent;
              --el-input-focus-border-color: transparent;
              --el-border-color: transparent;
            "
            class="cell-input cell-datetime"
          />
        </td>
      </tr>
    </table>
  </div>
  <div class="btn-area">
    <el-button type="primary" @click="handleSave">保存</el-button>
    <el-button v-show="canSubmit" type="primary" @click="handleSubmit" v-if="chkStatus==1">受理</el-button>
    <el-button v-show="canCancelSubmit" v-if="chkStatus==2" type="primary" @click="handleCancelSubmit"
      >取消受理</el-button
    >


    <!-- <el-button  type="primary" @click="SubmitTable" v-if="chkStatus==1">保存</el-button> -->
  </div>
</template>

<script setup>
import { reactive, ref } from "vue"
import { ElMessage } from "element-plus"
// import { WSRWGL009_G07_get } from "@/api/WSRWGL/index9.js"
import { GYHJXM009_G12_get } from "@/api/GYHJXM009"
import useUserStore from "@/store/modules/user"

const userStore = useUserStore()

const props = defineProps({
  hfNo: {
    type: String,
    default: "",
  },
  ncrNo: {
    type: String,
    default: "",
  },
  chkStatus: {
    type: String,
    default: "",
  },
})

const EmptyIcon = () => null

// 单据明细行默认结构
const createRepairDetailItem = () => ({
  // 焊缝代号
  weldCode: "",
  // 片号
  filmNo: "",
  // 焊接方法
  weldingMethod: "",
  // 缺陷部位
  defectPosition: "",
  // 缺陷性质
  defectNature: "",
  // 返修长度
  repairLength: "",
  // 返修次数
  repairCount: "1",
  // 焊工
  welder: "",
})

// 单据表单默认结构，用于切换行时清理上一行残留数据
const createForm = () => ({
  // 工作令号
  LH: "",
  // 产品名称
  productName: "",
  // 签发
  issue: "",
  // 复评
  reviewBy: "",
  // 日期
  signDate: "",
  // 缺陷明细列表，对应表格上方 5 行明细
  repairDetailList: Array.from({ length: 1 }, () => createRepairDetailItem()),
  // 缺陷原因分析
  defectCauseAnalysis: "",
  // 返修焊工
  repairWelder: "",
  // 指定焊工
  assignWelder: "",
  // 焊接工艺编号/版本
  weldingProcedureNoVersion: "",
  // 返修工艺中的焊接方法
  weldingMethod: "",
  // 焊接层次
  weldingLayer: "",
  // 三行焊材牌号
  weldingMaterialGrade: ["", "", ""],
  // 三行焊材规格
  weldingMaterialSpec: ["", "", ""],
  // 返修要求
  repairRequirement: "",
  // 注意事项
  notice: "",
  // 编制人
  prepareBy: "",
  // 审核人
  reviewBy: "",
  // 批准人
  approveBy: "",
  // 返修记录-焊材编号
  weldingMaterialNo: "",
  // 返修记录-返修长度及深度
  repairLengthDepth: "",
  // 返修记录-外观检查
  appearanceInspection: "",
  // 返修记录-检验员
  inspector: "",
  // 复评结果内容
  reEvaluationResult: "",
  // 评片
  filmReview: "",
  // 复评
  reReview: "",
  // 复评日期
  reviewDate: "",
})

// 组件内部维护的当前 NCR 表单数据
const formData = reactive(createForm())
// 当前 NCR 单号，不属于返修单表单数据
const currentNcrNo = ref(null)
// 当前记录是否允许提交
const canSubmit = ref(false)
// 当前记录是否允许取消提交，字段名遵循后端接口定义
const canCancelSubmit = ref(false)
// 指定焊工复选组绑定值，允许单选或不选，提交前会同步为字符串
const assignWelderValues = ref([])
// NCR 明细表格下拉字典，仅用于表格内选项和带入值，不进入表单体
const repairTableDict = reactive({
  filmNoOptions: [],
  weldingMethodOptions: [],
  defectOptionsMap: {},
})
// 字典请求序号，用于避免快速切换 NCR 行时旧请求覆盖新行选项
const repairDictRequestNo = ref(0)

const emit = defineEmits(["save", "submit", "cancel-submit"])

/** 将接口返回的指定焊工字符串转换为复选组数组值 */
function parseAssignWelderValues(value) {
  if (Array.isArray(value)) {
    return value
      .filter(item => item !== null && item !== undefined)
      .map(String)
      .slice(0, 1)
  }
  if (value === null || value === undefined || value === "") {
    return []
  }
  return [String(value)]
}

/** 将指定焊工复选组数组值转换为接口需要的字符串 */
function stringifyAssignWelderValues(values) {
  if (!Array.isArray(values) || values.length === 0) {
    return ""
  }
  return String(values[0])
}

/** 同步指定焊工复选组值，确保表单体内始终保留字符串 */
function handleAssignWelderChange(values) {
  formData.assignWelder = stringifyAssignWelderValues(values)
}

/** 将接口权限字段统一转换为真正的布尔值 */
function normalizePermissionFlag(value) {
  return value === true || value === "true" || value === 1 || value === "1"
}

/** 更新当前 NCR 行按钮权限，兼容后端取消提交字段的新旧拼写 */
function setActionState(row = {}) {
  console.log("setActionState", row)

  currentNcrNo.value = row.ncrNo ?? null
  canSubmit.value = normalizePermissionFlag(row.canSubmit)
  canCancelSubmit.value = normalizePermissionFlag(
    row.canCancelSubmit ?? row.canCanelSubmit,
  )
}

/** 重置 NCR 明细表格下拉字典 */
function resetRepairTableDict() {
  repairTableDict.filmNoOptions = []
  repairTableDict.weldingMethodOptions = []
  repairTableDict.defectOptionsMap = {}
}

/** 获取当前片号对应的缺陷部位下拉项 */
function getDefectPositionOptions(item) {
  return repairTableDict.defectOptionsMap[item?.filmNo]?.defectPositionOptions || []
}

/** 获取当前片号对应的缺陷性质下拉项 */
function getDefectNatureOptions(item) {
  return repairTableDict.defectOptionsMap[item?.filmNo]?.defectNatureOptions || []
}

/** 根据当前片号刷新缺陷部位/性质，避免保留不属于该片号的旧值 */
function handleFilmNoChange(item) {
  const positionOptions = getDefectPositionOptions(item)
  const natureOptions = getDefectNatureOptions(item)
  const hasPosition = positionOptions.some(option => {
    return option.value === item.defectPosition
  })
  const hasNature = natureOptions.some(option => {
    return option.value === item.defectNature
  })

  if (!hasPosition) {
    item.defectPosition = ""
  }
  if (!hasNature) {
    item.defectNature = ""
  }
}

/** 根据焊接方法下拉项自动带入焊工 */
function handleWeldingMethodChange(item) {
  const current = repairTableDict.weldingMethodOptions.find(option => {
    return option.value === item.weldingMethod
  })

  item.welder = current?.welder || ""
}

/** 为没有焊缝代号的明细行带入当前 NCR 行焊缝代号 */
function fillRepairDetailWeldCode(weldCode) {
  if (!weldCode) {
    return
  }
  formData.repairDetailList.forEach(item => {
    if (!item.weldCode) {
      item.weldCode = weldCode
    }
  })
}

/** 根据已选焊接方法补齐未填写的焊工 */
function fillRepairDetailWelder() {
  formData.repairDetailList.forEach(item => {
    if (item.welder || !item.weldingMethod) {
      return
    }
    handleWeldingMethodChange(item)
  })
}

/** 查询并写入 NCR 明细表格字典数据 */
async function loadRepairTableDict(rowData = {}) {
  console.log(rowData, "rowData")

  const requestNo = repairDictRequestNo.value + 1
  repairDictRequestNo.value = requestNo
  resetRepairTableDict()
  try {
    const res = await GYHJXM009_G12_get({
      LH: rowData.LH,
      userId: userStore.id,
      ncrNo: props.ncrNo,
      hfNo: props.hfNo,
    })
    if (requestNo !== repairDictRequestNo.value) {
      return
    }
    if (res.code !== 200) {
      ElMessage.error(res.msg || res.message || "NCR 表格字典查询失败")
      return
    }
    const dictData = res.data || {}
    repairTableDict.filmNoOptions = dictData.filmNoOptions || []
    repairTableDict.weldingMethodOptions = dictData.weldingMethodOptions || []
    repairTableDict.defectOptionsMap = dictData.defectOptionsMap || {}
    fillRepairDetailWeldCode(dictData.weldCode)
    fillRepairDetailWelder()
  } catch {
    if (requestNo === repairDictRequestNo.value) {
      ElMessage.error("NCR 表格字典查询失败")
    }
  }
}

/** 将当前表格行完整载入组件内部表单 */
function setFormData(row = {}, details = {}) {
  const rowData = JSON.parse(JSON.stringify(row || {}))
  const defaultForm = createForm()

  const nextFormData = {}
  const detailList = Array.isArray(rowData.repairDetailList)
    ? rowData.repairDetailList
    : []

  setActionState(rowData)

  Object.keys(defaultForm).forEach(key => {
    nextFormData[key] = rowData[key] ?? defaultForm[key]
  })
  assignWelderValues.value = parseAssignWelderValues(nextFormData.assignWelder)
  nextFormData.assignWelder = stringifyAssignWelderValues(assignWelderValues.value)
  // 焊材牌号和规格固定补齐为三行，避免接口缺项导致输入框无绑定值
  ;["weldingMaterialGrade", "weldingMaterialSpec"].forEach(field => {
    const values = Array.isArray(rowData[field]) ? rowData[field] : []
    nextFormData[field] = defaultForm[field].map((defaultValue, index) => {
      return values[index] ?? defaultValue
    })
  })
  nextFormData.repairDetailList = details.repairDetailListJson.map(
    (defaultItem, index) => ({
      ...defaultItem,
      ...(detailList[index] || {}),
    }),
  )

  Object.keys(formData).forEach(key => {
    delete formData[key]
  })
 Object.assign(formData, nextFormData, details)
  loadRepairTableDict(rowData)
}

/** 获取表单快照，避免接口处理期间继续编辑导致参数变化 */
function getFormDataSnapshot() {
  const snapshot = JSON.parse(JSON.stringify(formData))
  snapshot.assignWelder = stringifyAssignWelderValues(assignWelderValues.value)
  return snapshot

  // {
  //   hfNo: "A1",
  //   filmNo: ["1",'2','3'], // 片号
  //   weldingMethod: ["GTAW", "SAW"], // 焊接方法
  //   defectPosition: "1", // 缺陷部位
  //   defectNature: "1", // 缺陷性质
  //   repairLength: "1", // 返修长度
  //   repairCount: "1", // 返修次数
  //   welder: "张三", // 焊工
  // }
}

/** 通知父组件保存当前表单 */
function handleSave() {
  emit("save", getFormDataSnapshot())
}

/** 通知父组件提交当前表单 */
function handleSubmit() {
  emit("submit", getFormDataSnapshot())
}

/** 通知父组件取消提交当前表单 */
function handleCancelSubmit() {
  emit("cancel-submit", getFormDataSnapshot())
}

defineExpose({
  setFormData,
  setActionState,
})
</script>

<style lang="scss" scoped>
.table-wrapper {
  width: 210mm;
  height: 297mm;
  max-width: 900px;
  margin: 10px auto;
  font-family: "Microsoft YaHei", sans-serif;
  color: #333;

  .text-red {
    color: red;
  }

  .bg-white {
    background-color: #fff !important;
  }

  .repair-table {
    width: 100%;
    height: 100%;
    border-collapse: collapse;
    table-layout: fixed;
    font-size: 13px;
    text-align: center;

    th,
    td {
      border: 1px solid #000;
      padding: 6px 4px;
      vertical-align: middle;
      word-wrap: break-word;
    }

    .table-title {
      font-size: 18px;
      font-weight: bold;
      letter-spacing: 2px;
      padding: 12px 0 !important;
    }

    .vertical-text {
      writing-mode: vertical-rl;
      letter-spacing: 12px;
      text-align: center;
      width: 40px;
      padding-top: 20px;
      padding-bottom: 20px;
    }

    .empty-row {
      td {
        height: 22px;
      }
    }

    .cell-top {
      vertical-align: top;
      padding: 0 !important;

      .section-title {
        border-bottom: 1px solid #000;
        padding: 4px;
      }
    }

    .tall-box {
      height: 80px;

      &-medium {
        height: 100px;
      }

      &-small {
        height: 72px;
      }
    }

    .half-row {
      height: 30px;
      padding: 0 !important;
    }

    .record-equal-row {
      td {
        height: 36px;
        padding-top: 0 !important;
        padding-bottom: 0 !important;
      }
    }

    .record-row {
      height: 36px;
      padding-top: 0 !important;
      padding-bottom: 0 !important;
    }

    .cell-input {
      display: block;
      width: 100%;
      max-width: 100%;

      :deep(.el-input__wrapper) {
        box-shadow: none !important;
        border-radius: 0 !important;
        background: #fff !important;
        padding: 0 6px !important;
        border: none !important;
      }

      :deep(.el-date-editor.el-input),
      :deep(.el-date-editor.el-input__wrapper),
      :deep(.el-date-editor) {
        width: 100%;
        max-width: 100%;
      }

      :deep(.el-input__inner) {
        height: 28px;
        text-align: center;
        color: #333;
      }

      :deep(.el-range__icon),
      :deep(.el-input__prefix),
      :deep(.el-input__suffix),
      :deep(.el-input__icon),
      :deep(.el-date-editor .el-input__prefix),
      :deep(.el-date-editor .el-input__suffix) {
        display: none !important;
      }

      :deep(.el-date-editor .el-input__wrapper) {
        padding-left: 6px !important;
        padding-right: 6px !important;
      }

      :deep(.el-date-editor .el-input__inner) {
        padding-left: 0 !important;
        padding-right: 0 !important;
        text-align: center !important;
      }
    }

    .cell-select {
      display: block;
      width: 100%;

      :deep(.el-select__wrapper) {
        min-height: 28px;
        border: none !important;
        border-radius: 0 !important;
        box-shadow: none !important;
        background: #fff !important;
        padding: 0 6px !important;
      }

      :deep(.el-select__selected-item) {
        justify-content: center;
        color: #333;
      }

      :deep(.el-select__placeholder) {
        justify-content: center;
      }
    }

    .cell-datetime {
      display: block;
      width: 100% !important;
      max-width: 100% !important;
      border: none !important;
      box-shadow: none !important;

      :deep(.el-input),
      :deep(.el-date-editor),
      :deep(.el-date-editor.el-input),
      :deep(.el-input__wrapper) {
        border: none !important;
        box-shadow: none !important;
        background: transparent !important;
        padding: 0 4px !important;
        outline: none !important;
      }

      :deep(.el-input__prefix),
      :deep(.el-input__suffix),
      :deep(.el-input__prefix-inner),
      :deep(.el-input__suffix-inner),
      :deep(.el-input__icon),
      :deep(.el-icon),
      :deep(svg),
      :deep(.el-date-editor .el-input__prefix),
      :deep(.el-date-editor .el-input__prefix-inner),
      :deep(.el-date-editor .el-input__suffix),
      :deep(.el-date-editor .el-input__suffix-inner) {
        display: none !important;
        width: 0 !important;
        margin: 0 !important;
        padding: 0 !important;
      }

      :deep(.el-input__prefix),
      :deep(.el-input__prefix-inner),
      :deep(.el-date-editor .el-input__prefix),
      :deep(.el-date-editor .el-input__prefix-inner) {
        flex: 0 0 0 !important;
        min-width: 0 !important;
        width: 0 !important;
        overflow: hidden !important;
      }

      :deep(.el-input__inner) {
        width: 100% !important;
        padding: 0 !important;
        margin: 0 !important;
        text-align: center !important;
        border: none !important;
        box-shadow: none !important;
        outline: none !important;
      }
    }

    .cell-textarea {
      width: 100%;
      height: 100%;

      :deep(.el-textarea__inner) {
        min-height: 100% !important;
        height: 100% !important;
        border: none !important;
        border-radius: 0 !important;
        box-shadow: none !important;
        resize: none !important;
        padding: 8px !important;
        color: #333;
      }
    }

    .compact-textarea {
      :deep(.el-textarea__inner) {
        padding: 4px 6px !important;
      }
    }
  }
}

.btn-area {
  display: flex;
  justify-content: center;
  align-items: center;
}

:deep(.el-date-editor--datetime) {
  width: 100% !important;
  max-width: 100% !important;
  border: none !important;
  box-shadow: none !important;
  outline: none !important;
  .el-input__wrapper {
    .el-input__prefix {
      display: none !important;
    }
    .el-input__inner {
      color: #333;
    }
  }
}

:deep(.el-checkbox) {
  .el-checkbox__label {
    color: #000;
  }
  .el-checkbox__input.is-checked + .el-checkbox__label {
    color: #000 !important;
  }
}
</style>
