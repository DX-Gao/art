<template>
  <div ref="reportRef" class="heat-treatment-card">
    <el-form :disabled="!isEditable">
      <table class="process-table">
        <colgroup>
          <col class="col-side" />
          <col class="col-main" />
          <col class="col-main" />
          <col class="col-main" />
          <col class="col-main" />
          <col class="col-main" />
          <col class="col-main" />
          <col class="col-main" />
          <col class="col-main" />
          <col class="col-main" />
          <col class="col-main" />
          <col class="col-main" />
          <col class="col-main" />
        </colgroup>
        <!-- ================= thead：标题 ================= -->
        <thead>
        <tr>
          <th colspan="13" class="main-title">热处理工艺卡</th>
        </tr>
        </thead>

        <!-- ================= tbody：表单主体 ================= -->
        <tbody>
        <!-- ================= 基础信息区域 ================= -->
        <tr>
          <td class="label-cell">产品名称</td>
          <td colspan="2">
            <el-input v-model="formData.cpName" />
          </td>

          <td class="label-cell">产品编号</td>
          <td colspan="2">
            <el-input v-model="formData.cpNo" />
          </td>

          <td colspan="2" class="label-cell">工艺卡编号</td>
          <td colspan="2">
            <el-input v-model="formData.documentNo" />
          </td>

          <td class="label-cell">版 次</td>
          <td colspan="2">
            <el-input v-model="formData.revNo" disabled />
          </td>
        </tr>

        <tr>
          <td class="label-cell">零件名称</td>
          <td colspan="2">
            <el-input v-model="formData.partName" />
          </td>

          <td class="label-cell">材料牌号</td>
          <td colspan="2">
            <el-input v-model="formData.clName" />
          </td>

          <td class="label-cell">规 格</td>
          <td colspan="2">
            <el-input v-model="formData.clSize" />
          </td>

          <td class="label-cell">件 号</td>
          <td colspan="3">
            <el-input v-model="formData.partNo" />
          </td>
        </tr>

        <!-- ================= 多选参数区域 ================= -->
        <tr>
          <td colspan="3" class="label-cell">热处理方法</td>
          <td colspan="3" class="label-cell">热处理方式</td>
          <td colspan="2" class="label-cell">热处理设备</td>
          <td colspan="2" class="label-cell">随炉试板</td>
          <td colspan="3" class="label-cell">备 注</td>
        </tr>
        <tr>
          <td colspan="3" class="checkbox-cell">
            <el-form-item class="checkbox-list" style="margin-bottom: 0">
              <el-checkbox
                v-for="item in dictData.heatMethod"
                :key="item.dictValue"
                :model-value="isMultiCheckboxChecked('heatMethod', item.dictValue)"
                @change="
                    checked => toggleMultiCheckbox('heatMethod', item.dictValue, checked)
                  "
              >
                {{ item.dictLabel }}
              </el-checkbox>
              <div class="other-checkbox-row">
                <el-checkbox
                  :model-value="otherCheckboxState.heatMethodOther"
                  @change="checked => toggleOtherCheckbox('heatMethodOther', checked)"
                >
                  其他
                </el-checkbox>
                <el-input
                  v-if="otherCheckboxState.heatMethodOther"
                  v-model="formData.heatMethodOther"
                />
              </div>
            </el-form-item>
          </td>

          <td colspan="3" class="checkbox-cell">
            <el-form-item class="checkbox-list" style="margin-bottom: 0">
              <el-checkbox
                v-for="item in dictData.heatMode"
                :key="item.dictValue"
                :model-value="isMultiCheckboxChecked('heatMode', item.dictValue)"
                @change="
                    checked => toggleMultiCheckbox('heatMode', item.dictValue, checked)
                  "
              >
                {{ item.dictLabel }}
              </el-checkbox>
              <div class="other-checkbox-row">
                <el-checkbox
                  :model-value="otherCheckboxState.heatModeOther"
                  @change="checked => toggleOtherCheckbox('heatModeOther', checked)"
                >
                  其他
                </el-checkbox>
                <el-input
                  v-if="otherCheckboxState.heatModeOther"
                  v-model="formData.heatModeOther"
                />
              </div>
            </el-form-item>
          </td>

          <td colspan="2" class="checkbox-cell">
            <el-form-item class="checkbox-list" style="margin-bottom: 0">
              <el-checkbox
                v-for="item in dictData.eqpName"
                :key="item.dictValue"
                :model-value="isMultiCheckboxChecked('eqpName', item.dictValue)"
                @change="
                    checked => toggleMultiCheckbox('eqpName', item.dictValue, checked)
                  "
              >
                {{ item.dictLabel }}
              </el-checkbox>
              <div class="other-checkbox-row">
                <el-checkbox
                  :model-value="otherCheckboxState.eqpNameOther"
                  @change="checked => toggleOtherCheckbox('eqpNameOther', checked)"
                >
                  其他
                </el-checkbox>
                <el-input
                  v-if="otherCheckboxState.eqpNameOther"
                  v-model="formData.eqpNameOther"
                />
              </div>
            </el-form-item>
          </td>

          <td colspan="2" class="checkbox-cell">
            <el-form-item class="checkbox-list" style="margin-bottom: 0">
              <div class="coupon-quantity-row">
                <el-checkbox
                  :model-value="isMultiCheckboxChecked('withCoupon', 'impactTestPlate')"
                  @change="
                      checked =>
                        toggleMultiCheckbox('withCoupon', 'impactTestPlate', checked)
                    "
                >
                  焊接试板
                </el-checkbox>
              </div>
              <div class="coupon-quantity-row">
                <span class="quantity-label">数量</span>
                <el-input v-model="formData.weldingCouponQuantity" />
              </div>
              <div class="coupon-quantity-row">
                <el-checkbox
                  :model-value="
                      isMultiCheckboxChecked('withCoupon', 'preservedTestPlate')
                    "
                  @change="
                      checked =>
                        toggleMultiCheckbox('withCoupon', 'preservedTestPlate', checked)
                    "
                >
                  母材试板
                </el-checkbox>
              </div>
              <div class="coupon-quantity-row">
                <span class="quantity-label">数量</span>
                <el-input v-model="formData.baseMaterialCouponQuantity" />
              </div>
            </el-form-item>
          </td>

          <td colspan="3">
            <el-input v-model="formData.rclBk" type="textarea" :rows="5" />
          </td>
        </tr>

        <!-- ================= 热处理参数表头 ================= -->
        <tr>
          <td class="vertical-title" rowspan="3">热处理工艺参数、曲线图及说明</td>

          <td colspan="2" class="param-label">
            热处理厚度<br />
            δ<sub>PWHT</sub>
          </td>
          <td class="param-label">
            入炉温度<br />
            ℃
          </td>
          <td class="param-label">
            加热速度<br />
            ℃/小时
          </td>
          <td colspan="2" class="param-label">
            保温温度<br />
            ℃
          </td>
          <td colspan="2" class="param-label">保温时间小时h</td>
          <td class="param-label">
            冷却速度<br />
            ℃/小时h
          </td>
          <td class="param-label">
            出炉温度<br />
            ℃
          </td>
          <td class="param-label" colspan="2">冷却方式</td>
        </tr>

        <!-- ================= 热处理参数输入 ================= -->
        <tr>
          <td colspan="2">
            <el-input v-model="formData.nominalThickness" />
          </td>
          <td>
            <el-input v-model="formData.furnaceTemp" />
          </td>
          <td>
            <el-input v-model="formData.heatingSped" />
          </td>
          <td colspan="2">
            <el-input v-model="formData.holdingTemp" />
          </td>
          <td colspan="2">
            <el-input v-model="formData.holdingTime" />
          </td>
          <td>
            <el-input v-model="formData.coolingSped" />
          </td>
          <td>
            <el-input v-model="formData.outletTemp" />
          </td>
          <td colspan="2">
            <el-input v-model="formData.coolingMethod" />
          </td>
        </tr>

        <!-- ================= 曲线图 + 说明区域 ================= -->
        <tr>
          <td colspan="6" class="description-cell">
            <div class="desc-title">曲线图：</div>
            <div class="curve-placeholder">
              <div
                class="image-upload-container"
                :class="{ 'is-disabled': !isEditable }"
                :style="{
                    backgroundColor: formData.tempCurveImage ? '#f5f5f5' : '#e0e0e0',
                  }"
                tabindex="0"
                @click="triggerCurveUpload"
                @paste="handlePaste"
                @mouseenter="event => event.currentTarget.focus()"
                @keydown="handleAutoPaste"
                @contextmenu.prevent="showImageContextMenu($event)"
              >
                <input
                  ref="curveFileInput"
                  type="file"
                  accept="image/*"
                  style="display: none"
                  @change="handleImageUpload"
                />
                <el-image
                  v-if="formData.tempCurveImage"
                  style="width: 100%; height: 100%; object-fit: fill"
                  :src="url + formData.tempCurveImage"
                  fit="contain"
                />
                <!-- <div v-if="formData.tempCurveImage" class="image-delete-btn" @click.stop="deleteCurveImage">
                  <svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
                    <path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm240.2 632.2c-15.6 15.6-40.9 15.6-56.6 0L512 512.6 328.4 696.2c-15.6 15.6-40.9 15.6-56.6 0-15.6-15.6-15.6-40.9 0-56.6L455.4 456 271.8 272.4c-15.6-15.6-15.6-40.9 0-56.6 15.6-15.6 40.9-15.6 56.6 0L512 399.4l183.6-183.6c15.6-15.6 40.9-15.6 56.6 0 15.6 15.6 15.6 40.9 0 56.6L568.6 456l183.6 183.6c15.6 15.6 15.6 40.9 0 56.6z" fill="#ff4d4f"/>
                  </svg>
                </div> -->
                <div v-else class="upload-placeholder">
                  <span>点击上传图片或按Ctrl+V粘贴</span>
                </div>
              </div>
            </div>
          </td>

          <td colspan="6" class="description-cell">
            <div class="desc-title">说明：</div>
            <div class="desc-content">
              <el-input v-model="formData.describe" type="textarea" autosize />
            </div>
          </td>
        </tr>

        <!-- ================= 签字日期区域 ================= -->
        <tr>
          <td class="label-cell">编制人</td>
          <td colspan="2">
            <el-input v-model="formData.createBy" disabled />
          </td>

          <td class="label-cell">日期</td>
          <td colspan="2">
            <el-date-picker
              v-model="formData.createTime"
              type="date"
              value-format="YYYY-MM-DD"
              format="YYYY.MM.DD"
              placeholder="选择日期"
              disabled
            />
          </td>

          <td class="label-cell">审核人</td>
          <td colspan="2">
            <el-input v-model="formData.checker" disabled />
          </td>

          <td class="label-cell">日期</td>
          <td colspan="3">
            <el-date-picker
              v-model="formData.chkTime"
              type="date"
              value-format="YYYY-MM-DD"
              format="YYYY.MM.DD"
              placeholder="选择日期"
              disabled
            />
          </td>
        </tr>
        </tbody>
      </table>
    </el-form>

    <!-- 图片右键菜单 -->
    <div v-if="contextMenuVisible"
      class="image-context-menu"
      :style="{ left: contextMenuPosition.x + 'px', top: contextMenuPosition.y + 'px' }">
      <div class="menu-item delete-item" @click="deleteImageFromContext">删除图片</div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref, watch } from "vue"
import { ElMessage, ElMessageBox } from "element-plus"
import {
  GYHJXM006_G02_post,
  GYHJXM006_G03_post,
  GYHJXM006_G13_get,
} from "@/api/GYHJXM006"
import request from "@/utils/request"

const emit = defineEmits(["created"])

const props = defineProps({
  isAddMode: {
    type: Boolean,
    default: true,
  },
  LH: {
    type: String,
    default: "",
  },
  cpBz: {
    type: String,
    default: "",
  },
  documentNo: {
    type: String,
    default: "",
  },
  detail: {
    type: Object,
    default: null,
  },
  editable: {
    type: Boolean,
    default: true,
  },
})

const isEditable = computed(() => props.editable)

// 当前 Report 根节点，用于生成独立打印副本。
const reportRef = ref(null)

// 后端图片资源访问前缀。
const url = import.meta.env.VITE_APP_BASE_API
// 曲线图隐藏文件选择框引用。
const curveFileInput = ref(null)
// 曲线图图片上传锁，避免重复粘贴或连续提交。
const isUploadingCurveImage = ref(false)

// 右键菜单相关状态
const contextMenuVisible = ref(false)
const contextMenuPosition = ref({ x: 0, y: 0 })

/**
 * 热处理工艺卡表单数据
 */
function createDefaultFormData() {
  return {
    // ================= 基础信息 =================
    cpName: "",
    cpNo: "",
    documentNo: "",
    revNo: "",
    partName: "",
    clName: "",
    clSize: "",
    partNo: "",

    // ================= 热处理方法，多选，可为空 =================
    heatMethod: "",
    // 热处理方法选择“其他”时填写的内容。
    heatMethodOther: "",

    // ================= 热处理方式，多选，可为空 =================
    heatMode: "",
    // 热处理方式选择“其他”时填写的内容。
    heatModeOther: "",

    // ================= 热处理设备，多选，可为空 =================
    eqpName: "",
    // 热处理设备选择“其他”时填写的内容。
    eqpNameOther: "",

    // ================= 随炉试板，多选，可为空 =================
    withCoupon: "",
    // 焊接试板数量。
    weldingCouponQuantity: "",
    // 母材试板数量。
    baseMaterialCouponQuantity: "",

    // ================= 备注 =================
    rclBk: "",

    // ================= 热处理工艺参数 =================
    nominalThickness: "",
    furnaceTemp: "",
    heatingSped: "",
    holdingTemp: "",
    holdingTime: "",
    coolingSped: "",
    outletTemp: "",
    coolingMethod: "",

    // ================= 曲线图 =================
    tempCurveImage: "",
    describe:
      "1. 工件热处理范围：工件焊缝过渡层和隔离层。\n2.每件装入封闭的有鼓风热风内整体加热。\n3.每块工件设置固定两个保温热电偶，分别置于工件最厚和最薄处。\n4.试板设置固定一根热电偶。\n5.热电偶固定可采用金属绑扎焊或电容储能点焊方式。\n6.在热处理过程中应防止热电偶与焊件接触短路、脱落。\n7.升温期间，加热区内任意长度为4600mm内的温差不得大于120℃。\n8.保温期间，加热区内最高与最低温差值不得大于80℃。\n9.升温和保温期间监控加热区气氛，防止焊件表面过度氧化。\n10.热处理结束后打磨去除点焊焊疤，不得损伤母材。",

    // ================= 编制 / 审核 =================
    createBy: "",
    createTime: "",
    checker: "",
    chkTime: "",
  }
}

const formData = reactive(createDefaultFormData())
// 三组热处理复选框中“其他”选项的显示状态。
const otherCheckboxState = reactive({
  heatMethodOther: false,
  heatModeOther: false,
  eqpNameOther: false,
})

/**
 * 打开曲线图图片选择框。
 */
function triggerCurveUpload() {
  if (!isEditable.value) return
  curveFileInput.value?.click()
}

/**
 * 校验文件选择框中的图片并上传。
 */
async function handleImageUpload(event) {
  if (!isEditable.value) return
  const file = event.target.files?.[0]
  if (!file) return
  if (!file.type.startsWith("image/")) {
    ElMessage.error("请上传图片文件")
    event.target.value = ""
    return
  }
  await uploadCurveImage(file)
  event.target.value = ""
}

/**
 * 通过 Ctrl+V 或 Command+V 读取剪贴板图片。
 */
async function handleAutoPaste(event) {
  if (!isEditable.value) return
  const isPasteShortcut =
    (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "v"
  if (!isPasteShortcut || !navigator.clipboard?.read) return

  event.preventDefault()
  if (isUploadingCurveImage.value) {
    ElMessage.warning("正在上传，请稍候")
    return
  }

  try {
    const clipboardItems = await navigator.clipboard.read()
    const clipboardItem = clipboardItems.find(item =>
      item.types.some(type => type.startsWith("image/")),
    )
    const imageType = clipboardItem?.types.find(type => type.startsWith("image/"))
    if (!clipboardItem || !imageType) {
      ElMessage.warning("剪贴板中没有图片")
      return
    }
    const blob = await clipboardItem.getType(imageType)
    await uploadCurveImage(new File([blob], "clipboard-image.png", { type: imageType }))
  } catch (error) {
    // 浏览器拒绝读取剪贴板时保留原页面状态。
  }
}

/**
 * 处理上传区域收到的图片粘贴事件。
 */
async function handlePaste(event) {
  if (!isEditable.value) return
  event.preventDefault()
  const imageItem = Array.from(event.clipboardData?.items || []).find(item =>
    item.type.startsWith("image/"),
  )
  const imageFile = imageItem?.getAsFile()
  if (!imageFile) {
    ElMessage.warning("剪贴板中没有图片")
    return
  }
  await uploadCurveImage(imageFile)
}

/**
 * 上传曲线图图片并保存后台返回的文件路径。
 */
async function uploadCurveImage(file) {
  if (isUploadingCurveImage.value) {
    ElMessage.warning("正在上传，请稍候")
    return
  }

  isUploadingCurveImage.value = true
  try {
    const uploadData = new FormData()
    uploadData.append("file", file)
    uploadData.append("pathName", "heatTreatment")
    const result = await request({
      url: "/common/upload",
      method: "post",
      data: uploadData,
      headers: { "Content-Type": "multipart/form-data" },
    })
    if (result.code === 200) {
      formData.tempCurveImage = result.fileName
      return
    }
    ElMessage.error(`${file.name} 上传失败：${result.msg}`)
  } catch (error) {
    ElMessage.error("上传失败，请稍后重试")
  } finally {
    isUploadingCurveImage.value = false
  }
}

/**
 * 删除曲线图图片
 */
function deleteCurveImage() {
  if (!isEditable.value) return
  ElMessageBox.confirm('确定要删除这张图片吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    formData.tempCurveImage = ''
    ElMessage.success('删除成功')
  }).catch(() => {
    // 用户取消
  })
}

// 显示图片右键菜单
const showImageContextMenu = (event) => {
  if (!isEditable.value) return
  if (!formData.tempCurveImage) return

  event.preventDefault()
  contextMenuPosition.value = { x: event.clientX, y: event.clientY }
  contextMenuVisible.value = true

  // 点击其他地方关闭菜单
  setTimeout(() => {
    document.addEventListener('click', hideImageContextMenu, { once: true })
  }, 0)
}

// 隐藏右键菜单
const hideImageContextMenu = () => {
  contextMenuVisible.value = false
}

// 从右键菜单删除图片
const deleteImageFromContext = () => {
  deleteCurveImage()
  hideImageContextMenu()
}

/**
 * 将指定多选字段解析为去重前的有效选项列表。
 */
function getMultiCheckboxValues(field) {
  const value = formData[field]
  const values = Array.isArray(value) ? value : String(value || "").split(",")
  return values.map(item => item.trim()).filter(Boolean)
}

/**
 * 判断指定多选字段是否包含目标选项。
 */
function isMultiCheckboxChecked(field, value) {
  return getMultiCheckboxValues(field).includes(value)
}

/**
 * 根据复选框状态更新逗号分隔的多选字段值。
 */
function toggleMultiCheckbox(field, value, checked) {
  const values = getMultiCheckboxValues(field)
  const nextValues = checked
    ? [...new Set([...values, value])]
    : values.filter(item => item !== value)
  formData[field] = nextValues.join(",")
}

/**
 * 切换“其他”选项并在取消选择时清空对应输入值。
 */
function toggleOtherCheckbox(field, checked) {
  otherCheckboxState[field] = checked
  if (!checked) {
    formData[field] = ""
  }
}

/**
 * 重置新增表单，并同步清空“其他”选项状态。
 */
function resetFormData() {
  Object.assign(formData, createDefaultFormData(), {
    documentNo: props.documentNo,
    revNo: "0",
  })
  Object.keys(otherCheckboxState).forEach(field => {
    otherCheckboxState[field] = false
  })
}

/**
 * 加载详情并兼容旧版数组格式的多选字段。
 */
function setDetail(detail) {
  Object.assign(formData, createDefaultFormData(), detail, {
    heatMethod: Array.isArray(detail.heatMethod)
      ? detail.heatMethod.join(",")
      : detail.heatMethod || "",
    heatMode: Array.isArray(detail.heatMode)
      ? detail.heatMode.join(",")
      : detail.heatMode || "",
    eqpName: Array.isArray(detail.eqpName)
      ? detail.eqpName.join(",")
      : detail.eqpName || "",
    withCoupon: Array.isArray(detail.withCoupon)
      ? detail.withCoupon.join(",")
      : detail.withCoupon || "",
  })
  Object.keys(otherCheckboxState).forEach(field => {
    otherCheckboxState[field] = Boolean(formData[field])
  })
}

watch(
  () => props.isAddMode,
  isAddMode => {
    if (isAddMode) {
      resetFormData()
    }
  },
  { immediate: true },
)

watch(
  () => props.documentNo,
  value => {
    if (props.isAddMode) {
      formData.documentNo = value
    }
  },
)

watch(
  () => props.detail,
  detail => {
    if (!props.isAddMode && detail) {
      setDetail(detail)
    }
  },
  { immediate: true },
)

/**
 * 提交热处理工艺卡表单数据。
 */
async function submitForm() {
  if (!isEditable.value) {
    ElMessage.warning("当前状态不允许编辑")
    return
  }

  console.log("formData:", formData)
  let params = {
    lh: props.LH,
    cpBz: props.cpBz,
    ...formData,
  }
  if (props.isAddMode) {
    const res = await GYHJXM006_G02_post(params)
    if (res.code == 200) {
      ElMessage.success("操作成功")
      emit("created")
    }
  } else {
    const res = await GYHJXM006_G03_post(params)
    if (res.code == 200) {
      ElMessage.success("修改成功")
    }
  }
}

// 热处理方法、方式和设备的复选框字典数据。
const dictData = ref({
  heatMethod: [],
  heatMode: [],
  eqpName: [],
})

/**
 * 获取热处理复选框字典数据。
 */
async function getDictData() {
  const res = await GYHJXM006_G13_get()
  if (res.code == 200) {
    dictData.value = {
      heatMethod: res.data?.heatMethod || [],
      heatMode: res.data?.heatMode || [],
      eqpName: res.data?.eqpName || [],
    }
  }
}

/**
 * 将打印副本中的 Element Plus 表单控件转换为稳定的普通 HTML。
 */
function replaceFormControlsForPrint(source, clone) {
  const sourceInputs = source.querySelectorAll(".el-input")
  const cloneInputs = clone.querySelectorAll(".el-input")
  sourceInputs.forEach((sourceInput, index) => {
    const cloneInput = cloneInputs[index]
    if (!cloneInput) return
    const value = sourceInput.querySelector("input")?.value || ""
    const valueElement = document.createElement("span")
    valueElement.className = "print-input-value"
    valueElement.textContent = value || "\u00a0"
    cloneInput.replaceWith(valueElement)
  })

  const sourceTextareas = source.querySelectorAll(".el-textarea")
  const cloneTextareas = clone.querySelectorAll(".el-textarea")
  sourceTextareas.forEach((sourceTextarea, index) => {
    const cloneTextarea = cloneTextareas[index]
    if (!cloneTextarea) return
    const value = sourceTextarea.querySelector("textarea")?.value || ""
    const valueElement = document.createElement("div")
    valueElement.className = "print-textarea-value"
    valueElement.textContent = value || "\u00a0"
    cloneTextarea.replaceWith(valueElement)
  })

  const sourceCheckboxes = source.querySelectorAll(".el-checkbox")
  const cloneCheckboxes = clone.querySelectorAll(".el-checkbox")
  sourceCheckboxes.forEach((sourceCheckbox, index) => {
    const cloneCheckbox = cloneCheckboxes[index]
    if (!cloneCheckbox) return
    const checked = sourceCheckbox
      .querySelector(".el-checkbox__input")
      ?.classList.contains("is-checked")
    const checkboxElement = document.createElement("span")
    checkboxElement.className = "print-checkbox"
    const boxElement = document.createElement("span")
    boxElement.className = checked ? "print-checkbox-box is-checked" : "print-checkbox-box"
    boxElement.textContent = checked ? "✓" : ""
    const labelElement = document.createElement("span")
    labelElement.textContent =
      sourceCheckbox.querySelector(".el-checkbox__label")?.textContent?.trim() || ""
    checkboxElement.append(boxElement, labelElement)
    cloneCheckbox.replaceWith(checkboxElement)
  })

  clone.querySelectorAll('input[type="file"]').forEach(input => input.remove())
  const sourceImages = source.querySelectorAll("img")
  const cloneImages = clone.querySelectorAll("img")
  sourceImages.forEach((image, index) => {
    if (cloneImages[index]) cloneImages[index].src = image.src
  })
}

/**
 * 在独立窗口中打印当前国标热处理报告。
 */
function printReport() {
  if (!reportRef.value) {
    ElMessage.warning("未找到可打印的热处理报告")
    return
  }

  const clone = reportRef.value.cloneNode(true)
  replaceFormControlsForPrint(reportRef.value, clone)
  const printWindow = window.open("", "_blank", "width=1000,height=800")
  if (!printWindow) {
    ElMessage.warning("请允许浏览器打开打印窗口")
    return
  }

  printWindow.document.write(`<!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8" />
        <title>热处理工艺卡</title>
        <style>
          * { box-sizing: border-box; }
          @page { size: A4 portrait; margin: 8mm; }
          html, body { margin: 0; padding: 0; background: #fff; color: #000; }
          .heat-treatment-card { width: 194mm; margin: 0 auto; background: #fff; }
          .process-table { width: 100%; table-layout: fixed; border-collapse: collapse; border: 1px solid #222; font-family: SimSun, "宋体", serif; }
          .col-side { width: 8%; }
          .col-main { width: calc(92% / 12); }
          th, td { border: 1px solid #222; padding: 2px 4px; text-align: center; vertical-align: middle; font-size: 13px; line-height: 1.25; font-weight: normal; }
          .main-title { height: 32px; font-size: 18px; font-weight: 600; letter-spacing: 2px; }
          .label-cell { white-space: nowrap; font-weight: 500; }
          .param-label { height: 46px; font-size: 12px; line-height: 1.3; }
          .checkbox-cell { padding: 3px 6px; text-align: left; vertical-align: top; }
          .checkbox-list, .checkbox-list .el-form-item__content { width: 100%; margin: 0; }
          .checkbox-list .el-form-item__content { display: flex; flex-direction: column; align-items: flex-start; flex-wrap: nowrap; padding-bottom: 5px; }
          .print-checkbox { display: inline-flex; align-items: center; min-height: 20px; gap: 4px; white-space: nowrap; font-size: 12px; }
          .print-checkbox-box { display: inline-flex; align-items: center; justify-content: center; width: 12px; height: 12px; flex: 0 0 12px; border: 1px solid #888; border-radius: 3px; color: #fff; font-size: 9px; line-height: 1; }
          .print-checkbox-box.is-checked { border-color: #888; background: linear-gradient(#cdd2d6, #7e878e); }
          .other-checkbox-row, .coupon-quantity-row { display: flex; align-items: center; flex-wrap: nowrap; width: 100%; min-height: 24px; gap: 3px; }
          .other-checkbox-row { min-height: 28px; padding-bottom: 4px; }
          .quantity-label { flex: 0 0 auto; white-space: nowrap; font-size: 12px; }
          .print-input-value { display: block; width: 100%; min-height: 22px; padding: 0 2px; border-bottom: 0.5px solid #666; line-height: 22px; text-align: center; font-size: 13px; }
          .other-checkbox-row .print-input-value, .coupon-quantity-row .print-input-value { flex: 1 1 auto; width: auto; min-width: 0; text-align: left; }
          .print-textarea-value { width: 100%; min-height: 100%; padding: 2px 4px; white-space: pre-wrap; text-align: left; font-size: 13px; line-height: 1.45; }
          .vertical-title { width: 36px; writing-mode: vertical-rl; letter-spacing: 2px; font-size: 14px; font-weight: 500; }
          .description-cell { height: 245px; padding: 4px; text-align: left; vertical-align: top; }
          .desc-title { margin-bottom: 2px; text-align: left; font-size: 13px; }
          .curve-placeholder { width: 100%; height: calc(100% - 20px); }
          .image-upload-container { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; overflow: hidden; background: #fff !important; }
          .image-upload-container .el-image, .image-upload-container img { width: 100%; height: 100%; object-fit: contain; }
          .upload-placeholder { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; color: #666; font-size: 13px; }
          .el-input__prefix, .el-input__suffix { display: none; }
        </style>
      </head>
      <body>${clone.outerHTML}</body>
    </html>`)
  printWindow.document.close()
  setTimeout(() => printWindow.print(), 300)
}

onMounted(() => {
  getDictData()
})

defineExpose({
  submitForm,
  printReport,
})
</script>

<style lang="scss" scoped>
.heat-treatment-card {
  width: 210mm;
  min-height: 297mm;
  padding: 16px;
  background: #f5f5f5;
  box-sizing: border-box;
  overflow: auto;

  .process-table {
    width: 100%;
    margin: 0 auto;
    table-layout: fixed;
    border-collapse: collapse;
    background: #fff;
    border: 1px solid #222;
    font-family: "SimSun", "宋体", serif;
    color: #000;

    .col-side {
      width: 8%;
    }

    .col-main {
      width: calc(92% / 12);
    }

    th,
    td {
      border: 1px solid #222;
      padding: 2px 4px;
      box-sizing: border-box;
      text-align: center;
      vertical-align: middle;
      font-size: 13px;
      line-height: 1.25;
      font-weight: normal;
    }

    .main-title {
      height: 32px;
      font-size: 18px;
      font-weight: 600;
      letter-spacing: 2px;
    }

    .label-cell {
      background: #fff;
      font-weight: 500;
      white-space: nowrap;
    }

    .param-label {
      height: 46px;
      font-size: 12px;
      line-height: 1.3;
    }

    .checkbox-cell {
      text-align: left;
      vertical-align: top;
      padding: 3px 6px;

      .checkbox-list {
        width: 100%;

        :deep(.el-form-item__content) {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          line-height: 1;
        }
      }

      :deep(.el-checkbox) {
        display: inline-flex;
        align-items: center;
        height: 24px;
        margin-right: 0;
        color: #000;

        .el-checkbox__label {
          padding-left: 4px;
          font-size: 12px;
          line-height: 20px;
          color: #000 !important;
          font-family: "SimSun", "宋体", serif;
        }
      }

      .other-checkbox-row {
        display: flex;
        align-items: center;
        width: 100%;
        gap: 4px;

        :deep(.el-checkbox) {
          flex-shrink: 0;
        }

        :deep(.el-input) {
          flex: 1;
          min-width: 0;
          height: 22px;
          // border-bottom: 1px solid #333;

          .el-input__wrapper {
            min-height: 20px;
            padding: 0 2px;
            box-shadow: none !important;
          }

          .el-input__inner {
            height: 22px;
            line-height: 22px;
            text-align: left;
            font-size: 12px;
          }
        }
      }

      .coupon-quantity-row {
        display: flex;
        align-items: center;
        width: 100%;
        gap: 3px;

        :deep(.el-checkbox) {
          flex-shrink: 0;
        }

        .quantity-label {
          flex-shrink: 0;
          font-size: 12px;
        }

        :deep(.el-input) {
          flex: 1;
          min-width: 0;
          height: 22px;
          // border-bottom: 1px solid #333;

          .el-input__wrapper {
            min-height: 20px;
            padding: 0 2px;
            // border-bottom: 1px solid #222;
            box-shadow: none !important;
          }

          .el-input__inner {
            height: 22px;
            line-height: 22px;
            font-size: 12px;
          }
        }
      }
    }

    .vertical-title {
      width: 36px;
      writing-mode: vertical-rl;
      letter-spacing: 2px;
      font-size: 14px;
      font-weight: 500;
    }

    .description-cell {
      height: 245px;
      padding: 4px;
      text-align: left;
      vertical-align: top;

      .desc-title {
        text-align: left;
        margin-bottom: 2px;
        font-size: 13px;
      }

      .curve-placeholder {
        width: 100%;
        height: calc(100% - 20px);
      }
    }

    .image-upload-container {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
      overflow: hidden;
      box-sizing: border-box;
      cursor: pointer;
      outline: none;
      position: relative;

      &:hover,
      &:focus {
        box-shadow: inset 0 0 0 1px #409eff;
      }

      &.is-disabled {
        cursor: not-allowed;
        box-shadow: none;
      }

      :deep(.el-image),
      :deep(.el-image__wrapper),
      :deep(img) {
        width: 100%;
        height: 100%;
      }
    }

    .upload-placeholder {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
      color: #666;
      font-size: 13px;
    }

    // 图片删除按钮
    .image-delete-btn {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 40px;
      height: 40px;
      background-color: rgba(255, 255, 255, 0.9);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      opacity: 0;
      transition: opacity 0.3s ease;
      z-index: 10;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);

      &:hover {
        background-color: rgba(255, 255, 255, 1);
        transform: translate(-50%, -50%) scale(1.1);
      }
    }

    .image-upload-container:hover .image-delete-btn {
      opacity: 1;
    }

    // 图片右键菜单样式
    .image-context-menu {
      position: fixed;
      background: white;
      border-radius: 4px;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);
      z-index: 9999;
      min-width: 120px;
      padding: 4px 0;

      .menu-item {
        padding: 8px 16px;
        cursor: pointer;
        font-size: 14px;
        color: #333;
        transition: background-color 0.2s;

        &:hover {
          background-color: #f5f7fa;
        }
      }

      .delete-item {
        color: #ff4d4f;

        &:hover {
          background-color: #fff1f0;
        }
      }
    }

    // ================= Element Plus input 高保真重置 =================
    :deep(.el-input) {
      width: 100%;
      height: 100%;

      .el-input__wrapper {
        width: 100%;
        min-height: 20px;
        padding: 0 2px;
        box-shadow: none;
        border-radius: 0;
        background: transparent;
        box-shadow: none !important;
      }

      .el-input__inner {
        height: 26px;
        line-height: 26px;
        text-align: center;
        font-size: 13px;
        font-family: "SimSun", "宋体", serif;
        color: #000;
      }
    }

    // ================= textarea 高保真重置 =================
    :deep(.el-textarea) {
      width: 100%;
      box-shadow: none !important;

      .el-textarea__inner {
        min-height: 100%;
        padding: 2px 4px;
        box-shadow: none;
        border-radius: 0;
        // resize: none;
        border: none;
        background: transparent;
        font-size: 13px;
        line-height: 1.45;
        font-family: "SimSun", "宋体", serif;
        color: #000;
      }
    }

    // ================= 日期选择器单元格样式 =================
    :deep(.el-date-editor) {
      width: 100%;

      .el-input__wrapper {
        box-shadow: none;
        background: transparent;
      }

      .el-input__prefix {
        display: none;
      }

      .el-input__suffix {
        display: none;
      }
    }
  }
}
</style>
