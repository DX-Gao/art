<template>
  <div class="heat-treatment-page">
    <el-form :disabled="!isEditable">
      <table class="heat-treatment-table">
        <colgroup>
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
        <!-- ================= 表头区域 ================= -->
        <thead>
          <tr>
            <th colspan="12" class="top-title">
              <div class="cn-title">热处理工艺卡</div>
              <div class="en-title">HEAT TREATMENT INSTRUCTION CARD</div>
            </th>
          </tr>
        </thead>

        <!-- ================= 表单主体区域 ================= -->
        <tbody>
          <!-- 第一行：产品名称 / 产品编号 / 文件号 / 版本号 -->
          <tr>
            <td class="label-cell">
              <div>产品名称：</div>
              <div>WORK NAME</div>
            </td>
            <td colspan="2">
              <el-input v-model="formData.cpName" />
            </td>

            <td class="label-cell">
              <div>产品编号：</div>
              <div>WORK NO.</div>
            </td>
            <td colspan="2">
              <el-input v-model="formData.workNo" />
            </td>

            <td class="label-cell">
              <div>文件号：</div>
              <div>HTP No.</div>
            </td>
            <td colspan="2">
              <el-input v-model="formData.documentNo" />
            </td>

            <td class="label-cell">
              <div>版本号：</div>
              <div>REV No.</div>
            </td>
            <td colspan="2">
              <el-input v-model="formData.revNo" disabled />
            </td>
          </tr>

          <!-- 第二行：工艺类别 / 件号 -->
          <tr>
            <td colspan="2" class="label-cell">
              <div>工艺类别：</div>
              <div>TECH TYPE:</div>
            </td>

            <td colspan="4" class="checkbox-cell">
              <el-input v-model="formData.processType" placeholder="请输入内容" />
            </td>

            <td colspan="2" class="label-cell">
              <div>件号：</div>
              <div>PART No:</div>
            </td>
            <td colspan="4">
              <el-input v-model="formData.partNo" />
            </td>
          </tr>

          <!-- 第三行：材料牌号 / 数量 -->
          <tr>
            <td colspan="2" class="label-cell">
              <div>材料牌号</div>
              <div>MATERIAL</div>
            </td>
            <td colspan="4">
              <el-input v-model="formData.material" type="textarea" :rows="3" />
            </td>

            <td colspan="2" class="label-cell">
              <div>数量</div>
              <div>QUANTITY</div>
            </td>
            <td colspan="4">
              <el-input v-model="formData.quantity" />
            </td>
          </tr>

          <!-- 第四行：公称厚度 / 使用设备 -->
          <tr>
            <td colspan="2" class="label-cell">
              <div>公称厚度</div>
              <div>NOMINAL THICKNESS</div>
            </td>
            <td colspan="4">
              <el-input v-model="formData.nominalThickness" />
            </td>

            <td colspan="2" class="label-cell">
              <div>使用设备</div>
              <div>eqpName</div>
            </td>
            <td colspan="4">
              <el-input v-model="formData.eqpName" />
            </td>
          </tr>

          <!-- 第五行：图纸区域 -->
          <tr>
            <td colspan="12" class="chart-cell">
              <div class="section-title">
                <div>热电偶位置（对焊后热处理）或零件图</div>
                <div>LOCATION OF THERMOCOUPLE（FOR PWHT）OR PART CHART</div>
              </div>
              <div class="chart-placeholder">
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
                  <!-- <div
                    v-if="formData.tempCurveImage"
                    class="image-delete-btn"
                    @click.stop="deleteCurveImage"
                  >
                    <svg
                      viewBox="0 0 1024 1024"
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                    >
                      <path
                        d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm240.2 632.2c-15.6 15.6-40.9 15.6-56.6 0L512 512.6 328.4 696.2c-15.6 15.6-40.9 15.6-56.6 0-15.6-15.6-15.6-40.9 0-56.6L455.4 456 271.8 272.4c-15.6-15.6-15.6-40.9 0-56.6 15.6-15.6 40.9-15.6 56.6 0L512 399.4l183.6-183.6c15.6-15.6 40.9-15.6 56.6 0 15.6 15.6 15.6 40.9 0 56.6L568.6 456l183.6 183.6c15.6 15.6 15.6 40.9 0 56.6z"
                        fill="#ff4d4f"
                      />
                    </svg>
                  </div> -->
                  <div v-else class="upload-placeholder">
                    <span>点击上传图片或按Ctrl+V粘贴</span>
                  </div>
                </div>
              </div>
            </td>
          </tr>

          <!-- 第六行：编制 / 审核 / 批准日期，日期使用 el-date-picker -->
          <tr>
            <td class="label-cell">
              <div>编制人</div>
              <div>PREPARED BY</div>
            </td>
            <td colspan="2">
              <el-input v-model="formData.createBy" disabled />
            </td>

            <td class="label-cell">
              <div>日期</div>
              <div>DATE</div>
            </td>
            <td colspan="2">
              <el-date-picker
                v-model="formData.createTime"
                type="date"
                format="YYYY.MM.DD"
                value-format="YYYY-MM-DD"
                placeholder="选择日期"
                disabled
              />
            </td>

            <td class="label-cell">
              <div>审核人</div>
              <div>REVIEWED BY</div>
            </td>
            <td colspan="2">
              <el-input v-model="formData.checker" disabled />
            </td>

            <td class="label-cell">
              <div>日期</div>
              <div>DATE</div>
            </td>
            <td colspan="2">
              <el-date-picker
                v-model="formData.chkTime"
                type="date"
                format="YYYY.MM.DD"
                value-format="YYYY-MM-DD"
                placeholder="选择日期"
                disabled
              />
            </td>
          </tr>
        </tbody>
      </table>
    </el-form>

    <!-- 图片右键菜单 -->
    <div
      v-if="contextMenuVisible"
      class="image-context-menu"
      :style="{ left: contextMenuPosition.x + 'px', top: contextMenuPosition.y + 'px' }"
    >
      <div class="menu-item delete-item" @click="deleteImageFromContext">删除图片</div>
    </div>
  </div>
</template>

<script setup>
import { computed, reactive, ref, watch } from "vue"
import { ElMessage, ElMessageBox } from "element-plus"
import { GYHJXM006_G02_post, GYHJXM006_G03_post } from "@/api/GYHJXM006"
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
    cpName: "除雾器 HDF1100\nMIST ELIMINATOR HDF1100",
    workNo: "23A322",
    documentNo: "23A322-HTIC",
    revNo: "0",

    // ================= 工艺类别 =================
    processType: "pwht",

    // ================= 件号 =================
    partNo: "整体\nWhole",

    // ================= 材料与数量 =================
    material: "SA-516M Gr.485\nSA-333M Gr.6\nSA-105M",
    quantity: "1",

    // ================= 厚度与设备 =================
    nominalThickness: "8mm",
    eqpName: "燃气炉\nNature Gas Furnace",

    // ================= 图 =================
    tempCurveImage: "",

    // ================= 签字日期 =================
    createBy: "",
    createTime: "",
    checker: "",
    chkTime: "",
  }
}

const formData = reactive(createDefaultFormData())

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

function resetFormData() {
  Object.assign(formData, createDefaultFormData(), {
    documentNo: props.documentNo,
    revNo: "0",
  })
}

function setDetail(detail) {
  Object.assign(formData, createDefaultFormData(), detail)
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

async function submitForm() {
  if (!isEditable.value) {
    ElMessage.warning("当前状态不允许编辑")
    return
  }

  const params = {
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

/**
 * 删除曲线图图片
 */
function deleteCurveImage() {
  if (!isEditable.value) return
  ElMessageBox.confirm("确定要删除这张图片吗？", "提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  })
    .then(() => {
      formData.tempCurveImage = ""
      ElMessage.success("删除成功")
    })
    .catch(() => {
      // 用户取消
    })
}

// 显示图片右键菜单
const showImageContextMenu = event => {
  if (!isEditable.value) return
  if (!formData.tempCurveImage) return

  event.preventDefault()
  contextMenuPosition.value = { x: event.clientX, y: event.clientY }
  contextMenuVisible.value = true

  setTimeout(() => {
    document.addEventListener("click", hideImageContextMenu, { once: true })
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

defineExpose({
  submitForm,
})
</script>

<style lang="scss" scoped>
.heat-treatment-page {
  width: 210mm;
  min-height: 297mm;
  padding: 16px;
  background: #f5f5f5;
  box-sizing: border-box;
  overflow: auto;

  .heat-treatment-table {
    width: 100%;
    margin: 0 auto;
    table-layout: fixed;
    border-collapse: collapse;
    border: 2px solid #222;
    background: #fff;
    color: #000;

    .col-main {
      width: calc(100% / 12);
    }

    th,
    td {
      border: 1px solid #222;
      padding: 2px 4px;
      box-sizing: border-box;
      vertical-align: middle;
      text-align: left;
      font-size: 12px;
      line-height: 1.2;
      font-weight: normal;
    }

    // ================= 标题区域 =================
    .top-title {
      height: 58px;
      text-align: center;
      border-left: none;
      border-right: none;
      border-top: none;

      .cn-title {
        font-size: 18px;

        line-height: 26px;
      }

      .en-title {
        font-size: 15px;

        line-height: 24px;
      }
    }

    // ================= 左侧字段名称单元格 =================
    .label-cell {
      background: #fff;

      div {
        min-height: 17px;
      }
    }

    // ================= 多选框单元格 =================
    .checkbox-cell {
      padding: 2px 6px;

      :deep(.el-checkbox-group) {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 4px 14px;
      }

      :deep(.el-checkbox) {
        height: 24px;
        margin-right: 0;
        color: #000;

        .el-checkbox__label {
          padding-left: 4px;
          font-size: 12px;
          color: #000 !important;
          font-family: Arial, "SimSun", "宋体", sans-serif;
        }

        .el-checkbox__input {
          .el-checkbox__inner {
            width: 12px;
            height: 12px;
            border-radius: 0;
            border-color: #222;
            background-color: transparent;
          }

          &.is-checked {
            .el-checkbox__inner {
              background-color: #000;
              border-color: #000;

              &::after {
                display: none;
              }
            }
          }
        }
      }
    }

    // ================= 图纸标题区域 =================
    .section-title {
      height: 42px;
      padding: 5px;

      text-align: left;

      div {
        line-height: 18px;
      }
    }

    // ================= 图纸区域，暂时留空 =================
    .chart-cell {
      height: 300px;
      padding: 0;

      .chart-placeholder {
        width: 100%;
        height: 300px;
        background: #fff;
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
      font-size: 12px;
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

    // ================= Element Plus 输入框重置 =================
    :deep(.el-input) {
      width: 100%;

      .el-input__wrapper {
        width: 100%;
        min-height: 28px;
        padding: 0 2px;
        box-shadow: none;
        border-radius: 0;
        background: transparent;
      }

      .el-input__inner {
        height: 28px;
        line-height: 28px;
        text-align: left;
        font-size: 12px;

        color: #000;
        font-family: Arial, "SimSun", "宋体", sans-serif;
      }
    }

    // ================= textarea 重置 =================
    :deep(.el-textarea) {
      width: 100%;
      box-shadow: none !important;

      .el-textarea__inner {
        min-height: 100%;
        padding: 2px;
        border: none;
        box-shadow: none;
        border-radius: 0;
        resize: none;
        background: transparent;
        text-align: left;
        font-size: 12px;

        line-height: 1.35;
        color: #000;
        font-family: Arial, "SimSun", "宋体", sans-serif;
      }
    }

    // ================= 日期选择器重置 =================
    :deep(.el-date-editor) {
      width: 100%;

      .el-input__wrapper {
        box-shadow: none;
        background: transparent;
      }

      .el-input__prefix,
      .el-input__suffix {
        display: none;
      }

      .el-input__inner {
        text-align: center;
      }
    }
  }
}
</style>
