<template>
  <div class="draggable-table">
    <div class="table-actions">
      <el-button
        type="primary"
        link
        icon="Refresh"
        @click="resetColumns"
        v-if="showReset"
      >
        重置列顺序
      </el-button>
    </div>

    <el-table
      ref="tableRef"
      v-bind="$attrs"
      :data="tableData"
      :row-key="rowKey"
    >
      <!-- 拖拽手柄列 -->
      <el-table-column
        v-if="showDragHandle"
        width="50"
        align="center"
        fixed="left"
        class-name="drag-column"
      >
        <template #header>
          <el-icon class="drag-handle">
            <Rank />
          </el-icon>
        </template>
        <template #default>
          <el-icon class="drag-handle">
            <Rank />
          </el-icon>
        </template>
      </el-table-column>

      <!-- 动态列 -->
      <template
        v-for="column in displayColumns"
        :key="column.prop || column.label"
      >
        <el-table-column
          v-bind="column"
          :class-name="showDragHandle ? '' : 'draggable-column'"
        >
          <template v-if="column.slots" #default="scope">
            <slot :name="column.slots" v-bind="scope"></slot>
          </template>
        </el-table-column>
      </template>
    </el-table>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from "vue";
import { ElMessage } from "element-plus";
import { Rank } from "@element-plus/icons-vue";
import {
  getStoredColumns,
  saveColumns,
  applyColumnOrder,
  clearColumns,
} from "@/utils/tableColumnManager";

// 添加 SortableJS 支持
import Sortable from "sortablejs";

const props = defineProps({
  // 表格数据
  data: {
    type: Array,
    default: () => [],
  },
  // 列配置
  columns: {
    type: Array,
    required: true,
  },
  // 表格唯一标识
  tableKey: {
    type: String,
    required: true,
  },
  // 是否显示拖拽手柄
  showDragHandle: {
    type: Boolean,
    default: true,
  },
  // 是否显示重置按钮
  showReset: {
    type: Boolean,
    default: true,
  },
});

const emit = defineEmits(["columns-change"]);

const tableRef = ref();
const tableData = ref([...props.data]);
const displayColumns = ref([]);

// 行的唯一键
const rowKey = computed(() => {
  // 查找主键列
  const idColumn = props.columns.find(
    (col) =>
      col.prop === "id" ||
      col.prop === "ID" ||
      col.prop?.toLowerCase().includes("id")
  );
  return idColumn ? idColumn.prop : "id";
});

// 初始化列配置
const initColumns = (columns = props.columns) => {
  const storedColumns = getStoredColumns(props.tableKey);
  if (storedColumns && storedColumns.length > 0) {
    displayColumns.value = applyColumnOrder(columns, storedColumns);
    // displayColumns.value = storedColumns;
  } else {
    displayColumns.value = [...columns];
  }
  emitColumnsChange();
};

// 发射列变化事件
const emitColumnsChange = () => {
  setTimeout(() => {
    emit("columns-change", [...displayColumns.value]);
  }, 0);
};

// 保存列顺序
const saveColumnOrder = () => {
  const columnProps = displayColumns.value.map((col) => col.prop);
  //   const columnProps = displayColumns.value;
  saveColumns(props.tableKey, columnProps);
};

// 重置列顺序
const resetColumns = () => {
  clearColumns(props.tableKey);
  displayColumns.value = [...props.columns];
  emitColumnsChange();
  ElMessage.success("列顺序已重置");
};

// 初始化拖拽功能
const initDraggable = () => {
  // 等待 DOM 更新
  nextTick(() => {
    if (!tableRef.value) return;

    const tableEl = tableRef.value.$el;
    const headerWrapper = tableEl.querySelector(".el-table__header-wrapper");

    if (headerWrapper) {
      const headers = headerWrapper.querySelectorAll(".el-table__header th");

      // 如果显示拖拽手柄，只对拖拽手柄列启用拖拽
      if (props.showDragHandle) {
        // 这里可以实现基于手柄的拖拽
        // 具体实现取决于你的需求
      } else {
        // 如果不显示拖拽手柄，对整个表头启用拖拽
        new Sortable(headerWrapper.querySelector(".el-table__header tr"), {
          animation: 150,
          onEnd: (evt) => {
            const { oldIndex, newIndex } = evt;
            if (oldIndex !== newIndex) {
              const newColumns = [...displayColumns.value];
              const [movedItem] = newColumns.splice(oldIndex, 1);
              newColumns.splice(newIndex, 0, movedItem);

              displayColumns.value = newColumns;
              saveColumnOrder();
              emitColumnsChange();
            }
          },
        });
      }
    }
  });
};

onMounted(() => {
  initColumns();
  // 初始化拖拽功能
  setTimeout(() => {
    initDraggable();
  }, 100);
});

// 监听数据变化
watch(
  () => props.data,
  (newData) => {
    tableData.value = [...newData];
  },
  { deep: true }
);

// 监听列配置变化
watch(
  () => props.columns,
  (newColumns) => {
    initColumns(newColumns);
  },
  { deep: true, immediate: true }
);

// 暴露方法
defineExpose({
  resetColumns,
});
</script>

<style scoped>
.draggable-table {
  position: relative;
}

.table-actions {
  margin-bottom: 10px;
  display: flex;
  justify-content: flex-end;
}

.drag-handle {
  cursor: move;
  color: #909399;
}

.drag-handle:hover {
  color: #409eff;
}

/* 使整个列头可拖拽 */
.draggable-column {
  cursor: move;
}

/* Sortable.js 样式 */
.sortable-ghost {
  opacity: 0.5;
  background: #c8ebfb;
}

.sortable-chosen {
  background: #f4f4f5;
}

.sortable-drag {
  opacity: 1 !important;
  background: #fff;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}
</style>
