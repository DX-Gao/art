<template>
  <div class="detail-drawing-panel">
    <div ref="sortableContainer" class="detail-drawing-scroll">
      <VueDraggable
        animation="450"
        ghostClass="ghost"
        group="people"
        v-model="fitss"
        handle=".image-drag-handle"
        filter=".image-name-field, .image-name-field *"
        :prevent-on-filter="false"
        @end="handleDragEnd"
      >
        <div
          v-for="(fit, index) in fitss"
          :key="index"
          class="image-list sortable-item mb10"
          style="width: 19.5%; margin-right: 0.5%"
          @contextmenu.prevent="e => handleRowContextMenu(e, fit, index)"
        >
          <div class="image-drag-handle" @click="changeImg(fit, index)">
            <div v-if="fit.url" :class="active == fit.id ? 'active' : 'activeClass'"  style="display: flex;align-items: center;justify-content: center;">
              <el-image

              :src="fit.url"

              @dblclick="dblclickImg(fit)"
              style="width:auto; height: 290px;"
            />
            </div>
            <image-upload
              :class="active == fit.id ? 'active' : 'activeClass'"
              v-if="fit.url == '' && !fit.type"
              v-model="fit.url"
              :limit="1"
              :fileSize="2"
              :fileType="['png', 'jpg', 'jpeg']"
              :isShowTip="false"
              listType="edit"
              @update:modelValue="getModifyImg($event, index)"
              pathName="logo"
            >
            </image-upload>

            <div
              v-if="fit.type == 'add'"
              class="paste-upload-box"
              :class="{ active: active === PASTE_BOX_ID, 'is-uploading': pasteUploading }"
              @click.stop="activatePasteBox"
            >
              <el-icon v-if="pasteUploading" class="is-loading paste-icon">
                <Loading />
              </el-icon>
              <el-icon v-else class="paste-icon">
                <Picture />
              </el-icon>
              <span class="paste-title">
                {{ pasteUploading ? "上传中..." : "Ctrl+V 粘贴图片" }}
              </span>
              <span class="paste-hint">贴完自动新增下一个粘贴框</span>
            </div>
          </div>

          <div
            v-if="!fit.type"
            class="image-name-field"
            :class="fit.borderHighlight ? 'highlight' : 'text_name'"
            @mousedown.stop
            @pointerdown.stop
            @click.stop
          >
            <el-input
              v-model="fit.name"
              :class="fit.rule ? 'onInput' : ''"
              :border="false"
              @mousedown.stop
              @click.stop
              @focus="changeImg(fit, index)"
              @blur="textBlur(fit.name, index)"
            ></el-input>
          </div>
        </div>
      </VueDraggable>

      <!-- 图片预览 -->
      <el-dialog
        v-model="preview"
        title="图片预览"
        width="40%"
        @close="handleCloseDialog"
        style="background-color: #1d1e1f"
      >
        <el-image :src="previewImg" style="width: 100%; height: 'auto'" />
      </el-dialog>

      <!-- 右键功能 -->
      <div v-show="contextMenuVisible" class="context-menu" :style="contextMenuStyle">
        <image-upload
          v-if="contextType == 'add'"
          v-model="contextImg"
          :limit="1"
          :fileSize="2"
          :fileType="['png', 'jpg', 'jpeg']"
          :isShowTip="false"
          listType="false"
          imgType="上传图片"
          pathName="logo"
          @update:modelValue="getImg"
        >
        </image-upload>

        <div class="context-menu-item" v-else @click="delImg">删除图片</div>
      </div>
    </div>
  </div>
</template>
<script setup name="JDT">
import { ElMessage, ElMessageBox, ElLoading } from "element-plus"
import { VueDraggable } from "vue-draggable-plus"
import { GYHJXM012_G01, GYHJXM012_G02, GYHJXM012_G03 } from "./index.js"
import f12 from "@/assets/node/12.jpeg"
import { isHttp, isEmpty } from "@/utils/validate"
import request from "@/utils/request"
const { proxy } = getCurrentInstance()
const addUpload = ref(null)
import useUserStore from "@/store/modules/user"

// vuex
const userStore = useUserStore()
import { useRoute } from "vue-router"
const route = useRoute()
const active = ref(null)
const fitss = ref([])
const originFitss = ref([]) //原数据
const addImg = ref("")
const borderHighlight = ref(false)
const emit = defineEmits(["textClose", "searchCriteria","setOpen","setClose"])
const PASTE_BOX_ID = "detail-drawing-paste-box"

// 添加响应式变量来跟踪当前激活的图片索引
const activeImageIndex = ref(0)
const carouse = ref()
const preview = ref(false)
const previewImg = ref("")

// 新增：右键菜单状态
const contextMenuVisible = ref(false)
const contextMenuRow = ref(null)
const contextMenuStyle = ref({
  left: "0px",
  top: "0px",
})
const contextType = ref("")
const contextImg = ref("")
const contextIndex = ref(null)
const selectIndex = ref(null)
const pasteUploading = ref(false)

const createPasteBox = () => ({
  id: PASTE_BOX_ID,
  url: "",
  type: "add",
})

const ensureSinglePasteBox = list => {
  const realImages = (list || []).filter(item => item.type !== "add")
  return [...realImages, createPasteBox()]
}

// 是否为空
const isBlank = value => String(value ?? "").trim() === ""

// 校验数组，
const prepareDetailDrawingListForSave = list => {
  return (
    (Array.isArray(list) ? list : [])
      // 过滤掉类型为 "add" 的项，
      .filter(item => item?.type !== "add")
      // 过滤掉 url 和 name 均为空的无效数据项
      .filter(item => !(isBlank(item?.url) && isBlank(item?.name)))
      .map(item => ({ ...item }))
  )
}

const toDisplayImageUrl = url => {
  if (isEmpty(url)) return ""
  if (String(url).startsWith("data:") || isHttp(url)) return url
  if (String(url).startsWith(import.meta.env.VITE_APP_BASE_API)) return url
  return import.meta.env.VITE_APP_BASE_API + url
}

const syncImageList = list => {
  originFitss.value = ensureSinglePasteBox(list)
  fitss.value = JSON.parse(JSON.stringify(originFitss.value))
}

const handleDragEnd = () => {
  syncImageList(fitss.value)
}

const activatePasteBox = () => {
  active.value = PASTE_BOX_ID
  selectIndex.value = PASTE_BOX_ID
  ElMessage.info("已选中待粘贴框，请按 Ctrl+V 粘贴图片")
}

const appendImageBeforePasteBox = url => {
  if (isEmpty(url)) return
  const displayUrl = toDisplayImageUrl(url)
  const realImages = originFitss.value.filter(item => item.type !== "add")
  const emptyImageIndex = realImages.findIndex(item => !item.type && !item.url)
  if (emptyImageIndex !== -1) {
    const reusedItem = {
      ...realImages[emptyImageIndex],
      url: displayUrl,
    }
    realImages[emptyImageIndex] = reusedItem
    syncImageList(realImages)
    active.value = reusedItem.id
    selectIndex.value = reusedItem.id
    return
  }

  const newItem = {
    id: generateUniqueId(),
    url: displayUrl,
    name: "",
    orderBy: "",
    borderHighlight: false,
    rule: false,
  }
  syncImageList([...realImages, newItem])
  active.value = newItem.id
  selectIndex.value = newItem.id
}

const getClipboardImageFile = event => {
  const clipboardData = event.clipboardData || window.clipboardData
  const items = clipboardData?.items
  if (!items || items.length === 0) return null

  for (let i = 0; i < items.length; i++) {
    if (items[i].type?.includes("image")) {
      return items[i].getAsFile()
    }
  }
  return null
}

const uploadPastedImage = async file => {
  const formData = new FormData()
  formData.append("file", file)
  formData.append("pathName", "logo")

  const res = await request({
    url: "/common/upload",
    method: "post",
    data: formData,
    headers: {
      "Content-Type": "multipart/form-data",
      repeatSubmit: false,
    },
  })

  if (res.code !== 200) {
    throw new Error(res.msg || "图片上传失败")
  }

  return res.fileName || res.url || res.newFileName
}

const handleGlobalPaste = async event => {
  if (pasteUploading.value) return

  const imageFile = getClipboardImageFile(event)
  if (!imageFile) return

  const validFormats = ["image/jpeg", "image/jpg", "image/png", "image/webp"]
  if (!validFormats.includes(imageFile.type)) {
    ElMessage.error("只支持 JPG、PNG、WebP 格式的图片")
    return
  }

  const isLt50M = imageFile.size / 1024 / 1024 < 50
  if (!isLt50M) {
    ElMessage.error("图片大小不能超过 50MB")
    return
  }

  event.preventDefault()
  active.value = PASTE_BOX_ID
  selectIndex.value = PASTE_BOX_ID
  pasteUploading.value = true

  try {
    const uploadedUrl = await uploadPastedImage(imageFile)
    appendImageBeforePasteBox(uploadedUrl)
    ElMessage.success("图片已粘贴")
  } catch (error) {
    console.error("粘贴图片上传失败：", error)
    ElMessage.error(error?.message || "粘贴图片上传失败")
  } finally {
    pasteUploading.value = false
  }
}

const hideContextMenu = () => {
  contextMenuVisible.value = false
}

// 页面初始化获取系统信息
onMounted(() => {
  window.addEventListener("click", hideContextMenu)
  document.addEventListener("paste", handleGlobalPaste)
  getList()
})

onUnmounted(() => {
  window.removeEventListener("click", hideContextMenu)
  document.removeEventListener("paste", handleGlobalPaste)
})

// 获取数据
const getList = async searchValue => {
  try {
    emit('setOpen')

    let params = {
      LH: route.query.orderNumber,
    }
    let res = await GYHJXM012_G01(params)
    let list = (Array.isArray(res.data) ? res.data : []).map(item => {
      return {
        ...item,
        url: toDisplayImageUrl(item.url),
      }
    })
    if (res.code === 200) {
      // proxy.$modal.msgSuccess("数据加载成功")
      syncImageList(list)
      active.value = fitss.value[0]?.id || PASTE_BOX_ID
    } else {
      console.error("获取数据失败：", res.msg || "接口返回异常")
    }
  } catch (error) {
    console.error("获取数据出错：", error)
    syncImageList([])
  } finally{
    emit('setClose')
  }
}

// 节点细节图片替换
const getModifyImg = (row, index) => {
  originFitss.value[index].url = toDisplayImageUrl(row)
  console.log(originFitss.value[index], "originFitss.value[index].url")
  fitss.value[index].url = toDisplayImageUrl(row)
  // originFitss.value[index].url = (isEmpty(row)) ? '': import.meta.env.VITE_APP_BASE_API + row

  // fitss.value[index].url = (isEmpty(row)) ? '' : import.meta.env.VITE_APP_BASE_API + row
}

// 右键菜单
const handleRowContextMenu = (event, row, index) => {
  contextIndex.value = index
  console.log(row, event, index)
  if (row.type === "add") {
    activatePasteBox()
    return
  }
  if (row.url) {
    contextType.value = "del"
  } else {
    contextType.value = "add"
  }
  // event.preventDefault(); // 阻止默认右键行为

  // // 设置菜单位置
  contextMenuStyle.value = {
    left: `${event.clientX}px`,
    top: `${event.clientY}px`,
  }
  contextMenuVisible.value = true
}
// 上传图片
const getImg = row => {
  contextImg.value = toDisplayImageUrl(row)
  originFitss.value[contextIndex.value].url = contextImg.value
  fitss.value[contextIndex.value].url = contextImg.value
  contextImg.value = ""
}
// 删除
const delImg = () => {
  originFitss.value[contextIndex.value].url = ""
  fitss.value[contextIndex.value].url = ""
  contextImg.value = ""
}
// 生成唯一 ID（永不重复）
const generateUniqueId = () => {
  return Date.now() + Math.random().toString(36).substr(2, 6)
}

const getAddImg = row => {
  // 拼写错误修复：new data() → new Date()
  console.log("唯一ID：", generateUniqueId(), row)

  if (row) {
    appendImageBeforePasteBox(row)
  }

  addImg.value = ""
}

// 图片预览
const dblclickImg = row => {
  if (row.url) {
    previewImg.value = row.url

    preview.value = true
  }
}
const handleCloseDialog = () => {
  preview.value = false
  previewImg.value = ""
}
// 修改 changeImg 方法
const changeImg = (fit, index) => {
  active.value = fit.id
  selectIndex.value = fit.id
}

// 文本校验
const textBlur = (row, index) => {
  const compressed = compressIDs_V26(row)

  // 如果返回错误
  if (compressed.startsWith("错误：")) {
    ElMessage.info(compressed)
    return
  } else {
    console.log(compressed, "compressed,compressed,compressed,compressedcompressed")
    fitss.value[index].name = compressed
  }

  let type = checkWeldCodeValid(row)
  originFitss.value[index].name = row
  if (type) {
    fitss.value[index].rule = false
  } else {
    fitss.value[index].rule = true
  }

  submitForm()
}
// 接头编号正则校验（兼容中英文逗号，支持多编号 + 中文，禁止小写英文开头）
function isValidWeldCodeWithParen(item = "") {
  const text = String(item ?? "").trim()
  const match = text.match(/^(.+)\(([^)]+)\)$/)
  if (!match) return false
  const base = match[1].trim()
  const suffix = match[2].trim()
  return Boolean(base) && Boolean(suffix) && !/[(),~]/.test(base)
}

function checkWeldCodeValid(code) {
  // 🔥 已修复：支持 - ~ + / 所有格式
  const singleWeldRegex =
    /^[\u4e00-\u9fa5A-Z][\u4e00-\u9fa5A-Za-z0-9\-()]*([~+/][\u4e00-\u9fa5A-Za-z0-9\-()]+)*$/

  // 空值判断
  if (!code || code.trim() === "") {
    ElMessage.info("接头编号不能为空")
    return false
  }

  const trimCode = code.trim()

  // 统一把【中文逗号、全角括号】替换成英文符号
  const normalized = trimCode
    .replace(/，/g, ",")
    .replace(/（/g, "(")
    .replace(/）/g, ")")

  // 按英文逗号分割并去空格
  const codeList = normalized
    .split(",")
    .map(item => item.trim())
    .filter(Boolean)

  // 逐个校验
  for (let item of codeList) {
    // 单独判断：是否以小写字母开头
    if (/^[a-z]/.test(item)) {
      ElMessage.info(`接头编号不能以小写英文开头：${item}`)
      return false
    }
    if (!isValidWeldCodeWithParen(item) && !singleWeldRegex.test(item)) {
      ElMessage.info(
        `接头编号格式错误：${item}（支持：中文/大写英文/数字开头，格式如 A1、接头1、张三(Q1)、A1(任意备注)、A1+S1、A1/S2、A1~A10，多编号用逗号分隔）`,
      )
      return false
    }
  }

  return true
}

// -----------------------------------------------------------------
// 搜索
const searchList = row => {
  // 1. 处理搜索值
  const searchValue = row ? (typeof row === "string" ? row.trim() : "") : ""

  // 2. 空值：全部取消高亮
  if (!searchValue) {
    fitss.value = originFitss.value.map(item => ({
      ...item,
      borderHighlight: false,
    }))
    borderHighlight.value = false // 外部控制整体高亮
    return
  }

  // 辅助函数
  const formatNumToDCode = numStr => {
    const num = parseInt(numStr)
    if (isNaN(num)) return numStr
    return `D${num.toString().padStart(2, "0")}`
  }
  const getNumFromDCode = dCode => {
    const match = dCode.match(/^d(\d+)$/i)
    return match ? parseInt(match[1]) : NaN
  }
  const parseRangeKeyword = keyword => {
    const rangeMatch = keyword.match(/^d(\d+)-d(\d+)$/i)
    if (rangeMatch) {
      const startNum = parseInt(rangeMatch[1])
      const endNum = parseInt(rangeMatch[2])
      return !isNaN(startNum) && !isNaN(endNum) ? [startNum, endNum] : null
    }
    return null
  }

  const keyword = searchValue.toLowerCase()
  const rangeInfo = parseRangeKeyword(keyword)

  // 处理关键词（多值/单值/数字转D码）
  let preciseKeywords = []
  let fuzzyKeyword = keyword
  if (!rangeInfo) {
    preciseKeywords = keyword
      .split(",")
      .map(k => k.trim())
      .filter(k => k)
      .map(k => (/^\d+$/.test(k) ? formatNumToDCode(k).toLowerCase() : k))
    fuzzyKeyword = /^\d+$/.test(keyword)
      ? formatNumToDCode(keyword).toLowerCase()
      : keyword
  }

  // 核心：给每一项添加/更新 borderHighlight 属性
  const result = originFitss.value.map(item => {
    const itemName = (item.name || "").toLowerCase()
    const itemUrl = (item.url || "").toLowerCase()
    let isMatch = false

    // 1. 范围匹配
    if (rangeInfo) {
      const [startNum, endNum] = rangeInfo
      const itemNum = getNumFromDCode(itemName)
      isMatch = !isNaN(itemNum) && itemNum >= startNum && itemNum <= endNum
    }
    // 2. 多值精准匹配
    else if (preciseKeywords.length > 1) {
      isMatch = preciseKeywords.some(k => itemName === k || itemUrl === k)
    }
    // 3. 单值模糊匹配
    else {
      isMatch = itemName.includes(fuzzyKeyword) || itemUrl.includes(fuzzyKeyword)
    }

    // 返回原对象 + borderHighlight 标记
    return {
      ...item,
      borderHighlight: isMatch,
    }
  })

  // 赋值给表格绑定的数组
  fitss.value = result

  // 外部控制：只要有一个匹配，就开启整体高亮（可选）
  borderHighlight.value = result.some(item => item.borderHighlight)
}

// 清空搜索
const clearSearch = () => {
  getList("")
}
// 处理图标点击
const handleIconClick = (icon, row) => {
  if (icon === "add") {
    handleAdd(row)
  } else if (icon === "file") {
    // 处理保存操作（编辑或新增）
    submitForm()
  } else if (icon === "export") {
    handleExport()
  } else if (icon === "print") {
    handlePrint()
  } else if (icon === "refresh") {
    handleRefresh()
  } else if (icon === "delete") {
    handleDelete()
  }
}

// 添加
const handleAdd = row => {
  if (row) {
    let list = row.split(",")
    list.forEach(res => {
      getAddImg(res)
    })
  }
}

// ==========================
// 工具函数：提取 前缀+主数字
// A3    → { prefix: 'A', num: 3 }
// A3-10 → { prefix: 'A', num: 3 }
// J1-2  → { prefix: 'J', num: 1 }
// ==========================
function parseWeldCode(code) {
  let mainCode = code.split("-")[0]
  const reg = /^([A-Za-z]+)(\d+)/
  const match = mainCode.match(reg)
  if (!match) return null

  return {
    prefix: match[1].toUpperCase(),
    num: parseInt(match[2], 10),
  }
}

function parseWeldRange(code) {
  const reg = /^([A-Za-z]+)(\d+)~([A-Za-z]+)(\d+)$/
  const match = code.match(reg)
  if (!match) return null

  const p1 = match[1].toUpperCase()
  const p2 = match[3].toUpperCase()
  if (p1 !== p2) return null

  return {
    prefix: p1,
    start: parseInt(match[2], 10),
    end: parseInt(match[4], 10),
  }
}

// ==========================
// 提交函数（已修复 A1~A20）
// ==========================
const submitForm = async () => {
  // 提交之前校验
  const realImageCount = fitss.value.filter(item => item.type !== "add").length
  let listData = prepareDetailDrawingListForSave(fitss.value)
  if (listData.length !== realImageCount) {
    syncImageList(listData)
    if (!fitss.value.some(item => item.id === active.value)) {
      active.value = fitss.value[0]?.id || PASTE_BOX_ID
    }
  }
  let list = listData.filter(res => res.rule == true)

  // ====================== ✅ 终极正则：支持所有格式 + 中文 + 禁止数字开头 ======================
  const singleWeldRegex = /^[A-Za-z\u4e00-\u9fa5][A-Za-z0-9\u4e00-\u9fa5\-~+\/()]*$/

  for (let i = 0; i < listData.length; i++) {
    const item = listData[i]
    const weldNo = (item.name || "").trim()
    if (!weldNo) continue

    const normalized = weldNo
      .replace(/，/g, ",")
      .replace(/（/g, "(")
      .replace(/）/g, ")")
    const codeArr = normalized
      .split(",")
      .map(i => i.trim())
      .filter(Boolean)

    for (const code of codeArr) {
      if (!isValidWeldCodeWithParen(code) && !singleWeldRegex.test(code)) {
        ElMessage.info(`接头编号格式错误：${code}`)
        active.value = item.id
        return
      }
    }
  }

  // ====================== ✅ 重复拦截 ======================
  const codeMap = new Map()

  for (const item of listData) {
    const weldNo = (item.name || "").trim()
    if (!weldNo) continue

    const normalized = weldNo
      .replace(/，/g, ",")
      .replace(/（/g, "(")
      .replace(/）/g, ")")
    const codeArr = normalized
      .split(",")
      .map(c => c.trim())
      .filter(Boolean)

    for (const code of codeArr) {
      if (code.includes("+") || code.includes("/")) continue

      if (code.includes("~")) {
        const range = parseWeldRange(code)
        if (!range) continue

        for (let n = range.start; n <= range.end; n++) {
          const key = `${range.prefix}${n}`
          if (codeMap.has(key)) {
            ElMessage.error(`禁止提交：${key} 重复！`)
            active.value = item.id
            return
          }
          codeMap.set(key, item)
        }
      } else {
        const parsed = parseWeldCode(code)
        if (!parsed) continue

        const key = `${parsed.prefix}${parsed.num}`
        if (codeMap.has(key)) {
          ElMessage.error(`禁止提交：${key} 重复！`)
          active.value = item.id
          return
        }
        codeMap.set(key, item)
      }
    }
  }

  const result = validateUniqueNameAndUrl(listData)

  if (result.type == "img") {
    listData.forEach(res => {
      res.rule = false
    })
    active.value = listData[result.errorIndex].id
    ElMessage.info(result.errorMsg)
    return
  }
  if (result.type == "name") {
    active.value = listData[result.errorIndex].id
    ElMessage.info(result.errorMsg)
    return
  }
  if (result.type == "repeat") {
    if (result.content) {
      searchList(result.content)
      emit("searchCriteria", result.content)
    }
    return
  }
  if (!result.isValid) {
    ElMessage.info(result.errorMsg)
    return
  }
  if (list.length > 0) {
    ElMessage.info("文本格式错位！")
    return
  }

  const loading = ElLoading.service({
    lock: true,
    text: "Loading",
    background: "rgba(0, 0, 0, 0.7)",
  })

  try {
    let fitssList = listData.map((item, index) => {
      let url = item.url || ""
      const profileIndex = url.indexOf("/profile")
      if (profileIndex !== -1) url = url.substring(profileIndex)

      const ext = (url.split(".").pop() || "").toLowerCase()
      const imgTypes = ["png", "jpg", "jpeg", "gif", "bmp", "svg", "webp"]
      const urlType = imgTypes.includes(ext) ? 2 : 1

      return { ...item, url, urlType, orderBy: index + 1 }
    })

    let params = {
      LH: route.query.orderNumber,
      user_id: userStore.id,
      list: fitssList,
    }

    let res = await GYHJXM012_G02(params)
    if (res.code === 200) {
      ElMessage.success("保存成功！")
      fitss.value = originFitss.value
      getList()
      emit("textClose")
    }
  } catch (err) {
  } finally {
    loading.close()
  }
}

// 保存校验
// 保存校验（支持中英文逗号 + 拆分后去重校验）
function validateUniqueNameAndUrl(list) {
  // 存储结构：
  // nameMap: { 完整name: 首次下标 }
  // nameSegments: Set(所有解析出的独立编号)
  const nameMap = {}
  const nameSegments = new Set()
  const urlMap = {}

  // 解析复杂name为独立编号数组（支持 + - / , ，）
  function parseNameSegments(name) {
    if (!name) return []
    let cleanedName = name.replace(/[()]/g, "") // 移除()

    // 🔥 关键：统一把 中文逗号 → 英文逗号
    cleanedName = cleanedName.replace(/，/g, ",")

    // 🔥 先按逗号拆分多个编号，再对每个编号按 + - / 拆分
    const allSegments = []
    const commaParts = cleanedName
      .split(",")
      .map(s => s.trim())
      .filter(Boolean)

    for (let part of commaParts) {
      const segs = part.split(/[+\-\/]/).filter(s => s.trim() !== "")
      allSegments.push(...segs)
    }

    // 去重返回
    return [...new Set(allSegments)]
  }

  // 遍历数组时记录下标
  for (let index = 0; index < list.length; index++) {
    const item = list[index]

    // 跳过type为add的对象
    if (item.type === "add") continue

    // 1. 校验name不能为空
    if (isBlank(item.name)) {
      return {
        isValid: false,
        errorMsg: `接头编号不能为空！`,
        type: "name",
        errorIndex: index,
      }
    }

    // 2. 校验url不能为空
    if (isBlank(item.url)) {
      return {
        isValid: false,
        errorMsg: `图片不能为空！`,
        type: "img",
        errorIndex: index,
      }
    }

    // 3. 复杂name重复校验
    const currentName = String(item.name ?? "").trim()
    const currentSegments = parseNameSegments(currentName)

    // 🔥 检查：当前拆分出来的每一个编号 是否已经存在
    for (const seg of currentSegments) {
      if (nameSegments.has(seg)) {
        return {
          isValid: false,
          errorMsg: `接头编号不能重复！(${seg})`,
          type: "repeat",
          content: seg,
          errorIndex: index, // 重复位置
        }
      }
    }

    // 检查完整名称重复
    if (nameMap.hasOwnProperty(currentName)) {
      return {
        isValid: false,
        errorMsg: `接头编号不能重复！(${currentName})`,
        type: "repeat",
        content: currentName,
        errorIndex: nameMap[currentName],
      }
    }

    // 记录所有编号
    nameMap[currentName] = index
    currentSegments.forEach(seg => nameSegments.add(seg))

    // 4. 校验url是否重复
    const currentUrl = String(item.url ?? "").trim()
    if (urlMap.hasOwnProperty(currentUrl)) {
      return {
        isValid: false,
        errorMsg: `图片不能重复！`,
        type: "repeat",
        content: currentUrl,
        errorIndex: urlMap[currentUrl],
      }
    }
    urlMap[currentUrl] = index
  }

  // 所有校验通过
  return {
    isValid: true,
    errorMsg: "",
    errorIndex: -1,
  }
}

// 导出
const handleExport = async () => {
  let params = {
    LH: route.query.orderNumber, //项目令号
  }
  const res = await GYHJXM012_G03(params)
  const url = URL.createObjectURL(res)
  const a = document.createElement("a")
  a.href = url
  a.download = `${new Date().getTime()}.xlsx`
  a.click()
  URL.revokeObjectURL(url)
  ElMessage.success("导出成功！")
  // originFitss.value.splice(index, 1);
}

// 打印
const handlePrint = () => {
  ElMessage.success("打印成功！")
}
// 刷新
const handleRefresh = () => {
  ElMessage.success("刷新成功！")
  getList()
  emit("textClose")
}
// 删除
const handleDelete = () => {
  if (selectIndex.value === PASTE_BOX_ID) {
    ElMessage.info("待粘贴框不可删除")
    return false
  }
  if (selectIndex.value) {
    setTimeout(() => {
      let indexRow = originFitss.value.findIndex(item => item.id === selectIndex.value)
      if (indexRow === -1) {
        ElMessage.info("请选择对应数据！")
        return
      }
      originFitss.value.splice(indexRow, 1)
      syncImageList(originFitss.value)
      ElMessage.success("删除成功！")

      selectIndex.value = null
    }, 10)
  } else {
    ElMessage.info("请选择对应数据！")
  }
}

const compressIDs_V26 = inputStr => {
  if (inputStr == null || inputStr.trim() === "") return ""

  let s = inputStr.replace(/ /g, "")
  s = s.replace(/（/g, "(").replace(/）/g, ")")

  // 按逗号拆分
  const items = s
    .split(",")
    .map(x => x.trim())
    .filter(Boolean)

  // ✅ 支持：字母 / 中文 / - ~ + / / 括号后缀如 张三(Q1)
  const checkItem = item => {
    if (isValidWeldCodeWithParen(item)) return true
    const reg = /^[A-Za-z\u4e00-\u9fa5][A-Za-z0-9\u4e00-\u9fa5\-~+\/()]*$/
    return reg.test(item)
  }

  // 遍历校验
  for (const item of items) {
    if (!checkItem(item)) {
      return `错误：格式无效 -> ${item}`
    }
  }

  // 原样返回，不做任何处理
  return s
}

// const compressIDs_V26 = (inputStr) => {
//   if (inputStr == null || inputStr.trim() === '') return ''

//   let s = inputStr.replace(/ /g, '')
//   s = s.replace(/（/g, '(').replace(/）/g, ')')

//   // ====================
//   // 展开 ~ 区间
//   // ====================
//   const expandRange = (str) => {
//     const regex = /^([A-Z]+)(\d+)~([A-Z]+)(\d+)$/i
//     const match = str.match(regex)
//     if (!match) return [str]

//     const prefix = match[1]
//     const start = parseInt(match[2], 10)
//     const end = parseInt(match[4], 10)
//     if (prefix.toUpperCase() !== match[3].toUpperCase()) return [str]

//     const list = []
//     for (let i = start; i <= end; i++) {
//       list.push(prefix + i)
//     }
//     return list
//   }

//   // 先按逗号拆分 → 展开 ~
//   const tempItems = s.split(',').map(x => x.trim()).filter(Boolean)
//   const items = []
//   for (const it of tempItems) {
//     items.push(...expandRange(it))
//   }

//   // ====================
//   // 🔥 格式校验：支持 J1-4、A1-10、+、/
//   // ====================
//   const checkItem = (item) => {
//     // 支持：
//     // 字母+数字     A1
//     // 字母+数字+N   A1N
//     // 字母+数字-数字  J1-4、A1-10
//     // 字母+数字+字母+数字  B1+A2、S1/D3
//     if (/^[A-Z]+\d+$/i.test(item)) return false
//     if (/^[A-Z]+\d+N$/i.test(item)) return false
//     if (/^[A-Z]+\d+-\d+$/i.test(item)) return false    // ✅ 支持 J1-4
//     if (/^[A-Z]+\d+-S\d+$/i.test(item)) return false
//     if (/^[A-Z]+\d+[+/][A-Z]+\d+$/i.test(item)) return false // ✅ 支持 + /
//     return true
//   }

//   for (const item of items) {
//     if (checkItem(item)) {
//       return `错误：格式无效 -> ${item}`
//     }
//   }

//   // ====================
//   // 解析：支持 J1-4 取前面的 J1
//   // ====================
//   const parsed = items.map(item => {
//     if (/[+/]/.test(item)) {
//       return { isCombo: true, origin: item }
//     }

//     // 处理 J1-4 → 取 J1
//     let main = item.split('-')[0]

//     // 普通项解析
//     const match = main.match(/^([A-Z]+)(\d+)(N?)$/i)
//     if (!match) return { isCombo: true, origin: item }

//     return {
//       isCombo: false,
//       prefix: match[1].toUpperCase(),
//       num: parseInt(match[2], 10),
//       suffix: match[3] || '',
//       origin: item
//     }
//   })

//   // ====================
//   // 分组压缩（只压缩普通项）
//   // ====================
//   const groups = {}
//   const comboItems = []

//   for (const p of parsed) {
//     if (p.isCombo) {
//       comboItems.push(p.origin)
//       continue
//     }
//     const key = `${p.prefix}${p.suffix}`
//     if (!groups[key]) groups[key] = []
//     groups[key].push(p.num)
//   }

//   // 生成普通项压缩结果
//   const result = []
//   for (const key of Object.keys(groups).sort()) {
//     const nums = [...new Set(groups[key])].sort((a, b) => a - b)
//     const prefix = key.replace(/N$/, '')
//     const suffix = key.endsWith('N') ? 'N' : ''

//     let i = 0
//     while (i < nums.length) {
//       let start = nums[i]
//       let end = start
//       while (i + 1 < nums.length && nums[i + 1] === end + 1) {
//         end = nums[++i]
//       }
//       if (start === end) {
//         result.push(`${prefix}${start}${suffix}`)
//       } else {
//         result.push(`${prefix}${start}~${prefix}${end}${suffix}`)
//       }
//       i++
//     }
//   }

//   // 最后把组合项加回去
//   const final = [...new Set([...result, ...comboItems])].sort((a, b) => a.localeCompare(b))
//   return final.join(',')
// }

defineExpose({
  searchList,
  handleIconClick,
})
</script>

<style lang="scss" scoped>
.detail-drawing-panel {
  flex: 1 1 0;
  min-height: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.detail-drawing-scroll {
  flex: 1 1 0;
  min-height: 0;
  width: 100%;
  overflow-x: hidden;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: thin;
  scrollbar-color: rgba(70, 156, 213, 0.45) transparent;
  padding-bottom: 20px;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    border-radius: 3px;
    background: rgba(70, 156, 213, 0.45);
  }

  :deep(> *) {
    width: 100%;
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    align-content: flex-start;
  }
}

:deep(.image-list) {
  .el-image {
    margin-right: 10px;
  }
  &:nth-child(5n) {
    margin-right: 0 !important;
    .el-image {
      margin-right: 0px;
    }
  }
}

.image-drag-handle {
  cursor: grab;
  user-select: none;

  &:active {
    cursor: grabbing;
  }
}

.image-name-field {
  cursor: text;
  position: relative;
  z-index: 2;
  user-select: text;
}

.image-list .el-image {
  min-width: 200px;
}

.paste-upload-box {
  width: 100%;
  height: 290px;
  min-width: 200px;
  margin-right: 10px;
  border: 2px dashed rgba(70, 156, 213, 0.6);
  border-radius: 4px;
  background: rgba(70, 156, 213, 0.06);
  color: #469cd5;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover,
  &.active {
    border-color: #409eff;
    background: rgba(64, 158, 255, 0.1);
    box-shadow: 0 0 10px rgba(64, 158, 255, 0.35);
  }

  &.is-uploading {
    cursor: wait;
    opacity: 0.85;
  }
}

.paste-icon {
  font-size: 42px;
}

.paste-title {
  font-size: 14px;
  font-weight: 600;
}

.paste-hint {
  font-size: 12px;
  color: rgba(70, 156, 213, 0.8);
}

/* 为选中的图片添加高亮样式 */
.image-list.active {
  border: 2px solid #409eff;
  border-radius: 4px;
}

.active {
  border: 4px solid #409eff;
  border-radius: 4px;
}

.activeClass {
  border: 4px solid none;
  border: 4px solid rgba($color: #000000, $alpha: 0);
}

.text_name,
.highlight {
  border-bottom: 1px solid #000;
  margin-right: 10px;
  width: 100%;
}

.highlight {
  border-bottom: 1px solid #409eff !important;
}

:deep(.el-input__wrapper) {
  outline: none !important;
  box-shadow: none !important;
  background: transparent !important;
}

.context-menu {
  position: fixed;
  z-index: 9999; // 高于其他组件
  max-width: 150px;
  background: white;
  border-radius: 4px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  overflow: hidden;
  z-index: 3000;

  .context-menu-item {
    padding: 10px 15px;
    cursor: pointer;
    color: #272f38;
    transition: background-color 0.2s;

    &:hover {
      background-color: #f5f5f5;
      color: #00558d;
    }
  }
}

:deep(.onInput .el-input__inner) {
  color: red !important;
}

:deep(.el-upload) {
  width: 100%;
}

:deep(.el-upload--picture-card) {
  width: 100% !important;

  height: 290px;
}

:deep(.component-upload-image) {
  max-height: 294px !important;
}
</style>
