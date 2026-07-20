<template>
  <div id="part8">
    <!-- <div class="title">焊工证书</div> -->
    <div class="body">
      <CustomTableE
        v-if="hasData(pageData.wpqList)"
        ref="customTableRef"
        table-key="examination"
        :data="pageData.wpqList"
        :columns="wpqTableColumns"
        :showSelection="false"
        :showSearchIcons="false"
        :showTotalCount="false"
        :showSelectionColumn="true"
      >
        <!-- 时效性 -->
        <template #validity="{ row }">
          <div>
            <div v-if="row.validity == '有效'" class="effective">有效</div>
            <div v-else class="invalid">无效</div>
          </div>
        </template>
      </CustomTableE>
      <el-empty v-else class="section-empty" description="暂无数据" />
    </div>
  </div>
</template>

<script setup>
import CustomTableE from "@/components/CustomTableE/index.vue"
import { GYHJXM005_G06_get } from "../../wpsProject"
import { onMounted } from "vue"

// 父页面传入的焊工资格数据及表格列配置。
defineProps({
  pageData: {
    type: Object,
    required: true,
  },
})

const wpqTableColumns = ref([])
async function getColumnList() {
  const res = await GYHJXM005_G06_get()
  if (res.code == 200) {
    if (res?.data?.length) {
      res.data.forEach(item => {
        item.slot = item.columnCode == "validity" ? item.columnCode : ""
      })
    }
    wpqTableColumns.value = res.data || []
  }
}

function hasData(value) {
  if (Array.isArray(value)) {
    return value.length > 0
  }

  if (value && typeof value === "object") {
    return Object.keys(value).length > 0
  }

  return value !== null && value !== undefined && value !== ""
}

onMounted(() => {
  getColumnList()
})
</script>

<style lang="scss" scoped>
#part8 {
  width: 100%;
  height: 100%;
}
</style>
