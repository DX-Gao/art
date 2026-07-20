<!-- 热处理工艺 -->
<template>
  <div id="part6" style="background-color: #000; overflow-y: auto">
    <div v-if="hasData(rclData)" class="content">
      <Report
        v-if="rclData.cpBz == '国标'"
        ref="GBReportRef"
        :is-add-mode="false"
        :cp-bz="rclData.cpBz"
        :document-no="rclData.documentNo"
        :detail="rclData"
        :editable="false"
      />
      <ReportUS
        v-else
        ref="USReportRef"
        :is-add-mode="false"
        :cp-bz="rclData.cpBz"
        :document-no="rclData.documentNo"
        :detail="rclData"
        :editable="false"
      />
    </div>
    <el-empty v-else class="section-empty" description="暂无数据" />
  </div>
</template>

<script setup>
import Report from "../../heatTreatment/component/Report.vue"
import ReportUS from "../../heatTreatment/component/ReportUS.vue"

// 父页面传入的热处理工艺数据，供组件后续渲染使用。
defineProps({
  pageData: {
    type: Object,
    required: true,
  },
  // 父页面传入的当前热处理工艺行数据。
  rclData: {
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
#part6 {
  width: 100%;
  height: 100%;
  .content {
    display: flex;
    justify-content: center;
    // background-color: #efefef;
  }
}
</style>
