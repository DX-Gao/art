<template>
  <el-dialog
    v-model="codeType"
    title="查看二维码"
    width="420px"
    @close="handleCloseDialog"
    style="background-color: #1d1e1f"
    class="qr-dialog"
  >
    <div v-loading="uploading" class="qr-content">
      <div class="qr-card">
        <canvas ref="qrCanvasRef" class="qr-canvas" />
        <!-- <template v-if="hgEmpNo">
          <div class="qr-emp-no">{{ hgEmpNo }}</div>
          <div v-if="hgName" class="qr-emp-name">{{ hgName }}</div>
        </template> -->
        <!-- <div v-else class="qr-empty">暂无工号</div> -->
      </div>
      <div class="qr-footer">
        <el-button
          type="primary"
          :disabled="!hgEmpNo || uploading"
          @click="downloadQrCode"
        >
          下载二维码
        </el-button>
      </div>
    </div>
  </el-dialog>
</template>

<script setup>
import { nextTick, ref } from "vue"
import { ElMessage } from "element-plus"
import { upload } from "@/api/GYHJZC003/index.js"
import {
  createExportImageBlob,
  getEmpNo,
  sanitizeFileName,
} from "./qrExport.js"

const emit = defineEmits(["uploadok"])

const codeType = ref(false)
const hgEmpNo = ref("")
const hgName = ref("")
const qrCanvasRef = ref(null)
const uploading = ref(false)

const blobToUpload = async (blob, empNo) => {
  const formData = new FormData()
  formData.append("file", blob, `${empNo}_二维码.png`)
  formData.append("pathName", "hgzz")
  return upload(formData)
}

/** 生成并上传二维码；不依赖弹窗是否打开 */
const generateAndUpload = async row => {
  const empNo = getEmpNo(row)
  if (!empNo) return null

  const blob = await createExportImageBlob(row)
  const res = await blobToUpload(blob, empNo)
  if (res?.code === 200) {
    emit("uploadok", res)
    return res
  }
  throw new Error(res?.msg || "二维码上传失败")
}

const drawPreview = async row => {
  if (!qrCanvasRef.value) return
  const blob = await createExportImageBlob(row)
  if (!blob) return

  const bitmap = await createImageBitmap(blob)
  const canvas = qrCanvasRef.value
  canvas.width = bitmap.width
  canvas.height = bitmap.height
  const ctx = canvas.getContext("2d")
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(bitmap, 0, 0)
  bitmap.close()
}

const renderQrCode = async row => {
  if (!getEmpNo(row) || !qrCanvasRef.value) return false

  uploading.value = true
  try {
    await drawPreview(row)
    const res = await generateAndUpload(row)
    if (res?.code !== 200) {
      ElMessage.error(res?.msg || "二维码上传失败")
      return false
    }
    return true
  } catch (error) {
    console.error("二维码生成或上传失败:", error)
    ElMessage.error(error?.message || "二维码生成或上传失败")
    return false
  } finally {
    uploading.value = false
  }
}

const open = async row => {
  hgEmpNo.value = getEmpNo(row)
  hgName.value = row?.hgName ? String(row.hgName) : ""
  codeType.value = true
  await nextTick()
  return renderQrCode(row)
}

const downloadQrCode = async () => {
  if (!hgEmpNo.value) return
  try {
    const blob = await createExportImageBlob({
      hgEmpNo: hgEmpNo.value,
      hgName: hgName.value,
    })
    if (!blob) return

    const link = document.createElement("a")
    link.download = `${sanitizeFileName(hgEmpNo.value)}_二维码.png`
    link.href = URL.createObjectURL(blob)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(link.href)
  } catch (error) {
    ElMessage.error(error?.message || "二维码下载失败")
  }
}

const handleCloseDialog = () => {
  codeType.value = false
}

defineExpose({
  open,
  generateAndUpload,
  createExportImageBlob,
})
</script>

<style lang="scss" scoped>
.qr-content {
  display: flex;
  flex-direction: column;
  min-height: 320px;
}

.qr-card {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 16px 0 8px;
}

.qr-canvas {
  display: block;
  max-width: 100%;
  height: auto;
  background: #fff;
  border-radius: 4px;
}

.qr-emp-no {
  margin-top: 12px;
  font-size: 16px;
  font-weight: 600;
  color: #fff;
  letter-spacing: 1px;
}

.qr-emp-name {
  margin-top: 6px;
  font-size: 14px;
  color: #dcdfe6;
}

.qr-empty {
  margin-top: 12px;
  color: #909399;
}

.qr-footer {
  display: flex;
  justify-content: flex-end;
  padding-top: 12px;
}
</style>

<style lang="scss">
.qr-dialog .el-dialog__body {
  padding-top: 8px;
}
</style>
