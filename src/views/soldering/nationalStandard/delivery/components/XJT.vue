<template>
  <div id="part3">
    <!-- <div class="title">焊接接头细节图</div> -->
    <div class="body">
      <div
        v-if="hasData(pageData.detailDrawing)"
        class="img-area"
        v-for="(item, i) in pageData.detailDrawing"
        :key="i"
      >
        <el-image :src="item.url" fit="fill" lazy />
        <div class="name">{{ item.name }}</div>
      </div>
      <el-empty v-else class="section-empty" description="暂无数据" />
    </div>
  </div>
</template>

<script setup>
// 父页面传入的焊接接头细节图数据。
defineProps({
  pageData: {
    type: Object,
    required: true,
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
#part3 {
  width: 100%;
  height: 100%;
}
</style>
