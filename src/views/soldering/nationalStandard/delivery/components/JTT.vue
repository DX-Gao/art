<template>
  <div id="part2">
    <!-- <div class="title">焊接接头图</div> -->
    <div class="body">
      <el-image
        v-if="hasData(pageData.zt)"
        v-for="(item, i) in pageData.zt"
        :key="i"
        style="width: 33%; margin-bottom: 5px"
        :src="item.picUrl"
        fit="fill"
        lazy
      />
      <el-empty v-else class="section-empty" description="暂无数据" />
    </div>
  </div>
</template>

<script setup>
// 父页面传入的焊接接头图数据。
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
#part2 {
  width: 100%;
  height: 100%;
  :deep(.body) {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 5px;
    padding: 5px 0;
    // background-color: #fff;
    .img-area {
      width: 33%;
      margin-bottom: 5px;
      .name {
        text-align: center;
      }
    }
    .el-image {
      margin: 0px 2px;
      width: 100%;
      height: 480px;
      .el-image__inner {
        width: 100%;
        height: 100%;
      }
    }
    .invalid {
      display: inline-block;
      background-color: rgb(210, 150, 148);
      padding: 4px 8px;
      border-radius: 4px;
      color: #fff;
      cursor: pointer;
    }
    .effective {
      display: inline-block;
      background-color: rgb(0, 176, 80);
      padding: 4px 8px;
      border-radius: 4px;
      color: #fff;
      cursor: pointer;
    }
    .center {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
    }
    .section-empty {
      width: 100%;
      min-height: 180px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
}
</style>
