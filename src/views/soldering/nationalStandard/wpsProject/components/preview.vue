<template>
  <!-- <div v-if="typeName == 'image'" style="width: 100%; height: 100%">
      <img :src="srcList" alt="" class="imgClass" />
    </div> -->
  <div class="pdf-container">
    <VuePdfApp
      v-if="pdfSrc"
      :pdf="pdfSrc"
      :page-scale="100"
      @loaded="onPdfLoaded"
      @page-change="onPageChange"
      style="width: 100%; height: 700px"
    />
    <el-empty v-else description="暂无记录" />
  </div>
</template>
<script setup name="previewPDF">
import { ref, reactive, onMounted, nextTick, computed } from "vue"
import VuePdfApp from "vue3-pdf-app"
import "vue3-pdf-app/dist/icons/main.css"
const typeName = ref("")
const srcList = ref("")

const props = defineProps({
  wpsInfo: {
    type: Object,
    default: () => {},
  },
})

const pdfSrc = computed(() => {
  if (!props.wpsInfo) return ""
  if (!props?.wpsInfo?.pdfPath) return ""
  return import.meta.env.VITE_APP_BASE_API + props.wpsInfo.pdfPath
})

// 可选：监听页面加载事件
const onPdfLoaded = pdf => {
  console.log("PDF 加载完成", pdf)
}

// 可选：监听翻页事件
const onPageChange = pageNum => {
  console.log("当前页码", pageNum)
}

const getDetails = row => {
  if (row && row.wpsId) {
    srcList.value = row.url
    typeName.value = judgeFileTypeByUrl(row.url)
  } else {
    srcList.value = ""
    typeName.value = ""
  }
}

const judgeFileTypeByUrl = fileUrl => {
  // 边界处理：地址为空/非字符串时返回未知类型
  if (!fileUrl || typeof fileUrl !== "string") {
    return "unknown"
  }
  // 提取文件后缀（转小写，兼容大写后缀如 .PDF/.JPG）
  const suffix = fileUrl.split(".").pop().toLowerCase()

  // 定义图片/PDF 后缀白名单
  const imageSuffix = ["jpg", "jpeg", "png", "gif", "bmp", "webp"]
  const pdfSuffix = ["pdf"]

  // 判断类型并返回
  if (imageSuffix.includes(suffix)) {
    return "image" // 图片类型
  } else if (pdfSuffix.includes(suffix)) {
    return "pdf" // PDF 格式
  } else {
    return "unknown" // 未知类型
  }
}

defineExpose({
  getDetails,
})
</script>

<style scoped lang="scss">
.pdf-container {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
}
.imgClass {
  width: 100%;
  height: 100%;
}
</style>
