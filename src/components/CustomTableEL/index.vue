<template>
  <div class="custom-table-el-container">
    <CustomTableE
      ref="tableRef"
      v-bind="attrs"
      :load-more-data="true"
      :loading="loading"
      @load-more="handleLoadMore"
     @handleHeaderClick="handleHeaderClick"
    >
      <template v-for="(_, name) in slots" #[name]="slotData">
        <slot :name="name" v-bind="slotData || {}" />
      </template>
    </CustomTableE>
    <div v-if="loading" class="loading-more">正在加载更多数据...</div>
  </div>
</template>

<script setup>
import { ref, useAttrs, useSlots } from "vue";
import CustomTableE from "@/components/CustomTableE/index.vue";

defineOptions({
  inheritAttrs: false,
});

const props = defineProps({
  /** 当前页码，滚动到底部时自动 +1 */
  pageNum: {
    type: Number,
    default: 1,
  },
  /** 是否还有更多数据可加载 */
  hasMore: {
    type: Boolean,
    default: true,
  },
  /** 加载中状态，防止重复触发 */
  loading: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits([
  "update:pageNum",
  "load-more",
  "row-click",
  "cell-dblclick",
  "sort-change",
  "column-order-change",
  "filter-change",
  "selection-change",
  "handleHeaderClick",
  "row-contextmenu",
  "cell-contextmenu",
]);

const attrs = useAttrs();
const slots = useSlots();
const tableRef = ref(null);

const handleLoadMore = () => {
  if (!props.hasMore || props.loading) return;

  const nextPage = props.pageNum + 1;
  emit("update:pageNum", nextPage);
  emit("load-more", nextPage);
};

const handleHeaderClick = (row)=>{
  emit("handleHeaderClick", row);
}

defineExpose({
  getTableRef: () => tableRef.value?.getTableRef?.(),
  clearSelection: (...args) => tableRef.value?.clearSelection?.(...args),
  toggleRowSelection: (...args) =>
    tableRef.value?.toggleRowSelection?.(...args),
  resetColumnOrder: (...args) => tableRef.value?.resetColumnOrder?.(...args),
  enableColumnDrag: (...args) => tableRef.value?.enableColumnDrag?.(...args),
  disableColumnDrag: (...args) => tableRef.value?.disableColumnDrag?.(...args),
  setFilter: (...args) => tableRef.value?.setFilter?.(...args),
  clearFilters: (...args) => tableRef.value?.clearFilters?.(...args),
  getFilters: (...args) => tableRef.value?.getFilters?.(...args),
  setCurrentRow: (...args) => tableRef.value?.setCurrentRow?.(...args),
  toggleAllSelection: (...args) =>
    tableRef.value?.toggleAllSelection?.(...args),
  getSelectionRows: (...args) => tableRef.value?.getSelectionRows?.(...args),
  scrollTo: (...args) => tableRef.value?.scrollTo?.(...args),
});
</script>

<style lang="scss" scoped>
.custom-table-el-container {
  width: 100%;
}

.loading-more {
  text-align: center;
  padding: 8px 0;
  color: #909399;
  font-size: 14px;
}
</style>
