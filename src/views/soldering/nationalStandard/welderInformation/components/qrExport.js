import QRCodeLib from "qrcode"

const QR_OPTIONS = {
  width: 360,
  margin: 2,
  errorCorrectionLevel: "M",
  color: {
    dark: "#000000",
    light: "#ffffff",
  },
}

const EXPORT_PADDING = 28
const EXPORT_GAP = 16
const EMP_NO_LINE_HEIGHT = 28
const NAME_LINE_HEIGHT = 24

export const getEmpNo = row => String(row?.hgEmpNo ?? "").trim()

export const getEmpName = row => String(row?.hgName ?? "").trim()

export const sanitizeFileName = name =>
  String(name ?? "焊工").replace(/[\\/:*?"<>|\s]+/g, "_")

/** 导出/上传用：白底卡片 + 二维码 + 工号 + 姓名 */
export const createExportImageBlob = async row => {
  const empNo = getEmpNo(row)
  if (!empNo) return null

  const name = getEmpName(row)
  const qrCanvas = document.createElement("canvas")
  await QRCodeLib.toCanvas(qrCanvas, empNo, QR_OPTIONS)

  const qrSize = QR_OPTIONS.width
  const nameBlockHeight = name ? NAME_LINE_HEIGHT : 0
  const canvas = document.createElement("canvas")
  canvas.width = qrSize + EXPORT_PADDING * 2
  canvas.height =
    EXPORT_PADDING * 2 +
    qrSize +
    EXPORT_GAP +
    EMP_NO_LINE_HEIGHT +
    nameBlockHeight +
    EXPORT_PADDING

  const ctx = canvas.getContext("2d")
  ctx.fillStyle = "#ffffff"
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  ctx.drawImage(qrCanvas, EXPORT_PADDING, EXPORT_PADDING, qrSize, qrSize)

  const textX = canvas.width / 2
  let textY = EXPORT_PADDING + qrSize + EXPORT_GAP

  ctx.fillStyle = "#111111"
  ctx.textAlign = "center"
  ctx.textBaseline = "top"
  ctx.font = "bold 22px Microsoft YaHei, Arial, sans-serif"
  ctx.fillText(empNo, textX, textY)

  if (name) {
    textY += EMP_NO_LINE_HEIGHT
    ctx.font = "18px Microsoft YaHei, Arial, sans-serif"
    ctx.fillText(name, textX, textY)
  }

  return canvasToBlob(canvas)
}

const canvasToBlob = canvas =>
  new Promise((resolve, reject) => {
    canvas.toBlob(blob => {
      if (blob) {
        resolve(blob)
        return
      }
      reject(new Error("二维码图片生成失败"))
    }, "image/png")
  })
