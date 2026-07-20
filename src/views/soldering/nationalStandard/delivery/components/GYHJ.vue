<!-- 焊接工艺清单 -->
<template>
  <div id="part4">
    <div class="body">
      <CustomTableE
        v-if="tableData.length"
        :data="tableData"
        :columns="tableColumnsList"
        height="100%"
        table-key="delivery_gyhj"
        :show-selection-column="false"
        :show-search-icons="false"
        :show-expand-column="false"
        class="node-table"
      />
      <el-empty v-else class="section-empty" description="暂无数据" />
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue"
import CustomTableE from "@/components/CustomTableE/index_g.vue"
import { columnsList } from "@/api/GYHJXM013"

const props = defineProps({
  // 父页面传入的交付资料业务数据。
  pageData: {
    type: Object,
    required: true,
  },
})

/** 将数组字段转换为只读表格可直接展示的逗号分隔文本。 */
function formatArrayValue(value) {
  return value
    .map(item => {
      if (item === null || item === undefined) return ""
      if (typeof item !== "object") return String(item)
      return item.name ?? item.label ?? item.value ?? JSON.stringify(item)
    })
    .filter(Boolean)
    .join(",")
}

// 焊接工艺清单只读表格数据，数组字段在副本中格式化后展示。
const tableData = computed(() => {
  const list = Array.isArray(props.pageData?.gyhjList) ? props.pageData.gyhjList : []
  return list.map(row =>
    Object.fromEntries(
      Object.entries(row).map(([key, value]) => [
        key,
        Array.isArray(value) ? formatArrayValue(value) : value,
      ]),
    ),
  )
})

// NodeList 表格列配置。
const tableColumnsList = ref([])
/** 获取 NodeList 使用的表格列配置。 */
async function getColumnList() {
  const res = await columnsList()
  if (res.code === 200) {
    tableColumnsList.value = res.data
  }
}

onMounted(() => {
  getColumnList()
})
</script>

<style lang="scss" scoped>
#part4,
.body,
.node-table {
  width: 100%;
  height: 100%;
}
</style>
