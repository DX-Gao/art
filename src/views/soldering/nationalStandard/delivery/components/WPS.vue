<template>
  <div class="wps-page">
    <PreviewView v-if="hasData(wpsInfo?.pdfPath)" :wps-info="wpsInfo" />
    <el-empty v-else description="暂无数据" />
  </div>
</template>

<script setup>
import PreviewView from "../../wpsProject/components/preview.vue"

defineProps({
  pageData: {
    type: Object,
    required: true,
  },
  // 父页面传入的 WPS 或 PQR PDF 预览数据。
  wpsInfo: {
    type: Object,
    default: () => ({}),
  },
})

function hasData(value) {
  if (Array.isArray(value)) {
    return value.length > 0
  }

  if (value && typeof value === "object") {
    return Object.keys(value).length > 0
  }

  return value !== null && value !== undefined && value !== ""
}
</script>

<style lang="scss" scoped>
.wps-page {
  width: 100%;
  height: 100%;
}
</style>
