<template>
  <div class="custom-table-container">
    <!-- :row-class-name="tableRowClassName" -->
    <el-table
      ref="tableRef"
      v-bind="$attrs"
      :data="sortedData"
      :height="height"
      :row-style="{ height: '54px', borderBottom: '3px solid' }"
      :header-row-style="{ height: '50px' }"
      :header-cell-style="headerCellStyle"
      :cell-style="cellStyle"
      highlight-current-row
      fit
      border
      table-layout="auto"
      class="custom-table"
      @sort-change="handleSortChange"
      @row-click="handleRowClick"
      @row-contextmenu="handleRowContextmenu"
      @cell-contextmenu="handleCellContextmenu"
    >
      <!-- 选择列 -->
      <el-table-column
        v-if="showSelectionColumn"
        type="selection"
        width="50"
        :reserve-selection="reserveSelection"
        :selectable="selectable"
        @selection-change="handleSelectionChange"
      />

      <!-- 数据列 -->
      <el-table-column
        v-for="(column, index) in internalColumns"
        :key="column.prop"
        :prop="column.prop"
        :label="column.label"
        :width="column.width"
        :min-width="column.minWidth ?? '150'"
        :fixed="column.fixed"
        :align="getColumnAlign(column)"
        resizable
      >
        <template #header="scope">
          <div
            class="header-with-hint"
            @dragstart="
              handleDragStart(index + (showIndexColumn ? 1 : 0), $event)
            "
            @dragover="
              handleDragOver(index + (showIndexColumn ? 1 : 0), $event)
            "
            @drop="handleDrop(index + (showIndexColumn ? 1 : 0), $event)"
            draggable="true"
            :class="{
              'drag-over':
                dragState.dragOverIndex === index + (showIndexColumn ? 1 : 0),
            }"
          >
            <div class="header-content">
              <!-- 添加排序图标在文字前面 -->
              <span
                v-if="column.sortable"
                class="sort-icon"
                @click.stop="handleSortClick(scope.column, column.prop)"
              >
                <el-icon v-if="sortState[column.prop] === 'ascending'">
                  <SortUp />
                </el-icon>
                <el-icon v-else-if="sortState[column.prop] === 'descending'">
                  <SortDown />
                </el-icon>
                <el-icon v-else>
                  <Sort />
                </el-icon>
              </span>
              <span class="header-label">{{ scope.column.label }}</span>
              <el-icon
                v-if="column.filterable"
                class="filter-icon"
                @click.stop="toggleFilterInput(column.prop)"
              >
                <Search />
              </el-icon>
              <!-- 筛选输入框 -->
              <div
                v-if="activeFilterProp === column.prop && column.filterable"
                class="filter-input-container"
              >
                <el-input
                  v-model="filters[column.prop]"
                  placeholder="输入筛选值"
                  clearable
                  @change="handleFilterChange(column.prop)"
                />
              </div>
            </div>
          </div>
          <div class="drag-hint-icon"></div>
        </template>

        <!-- 默认插槽允许自定义内容 -->
        <template #default="scope">
          <!-- 优先检查列定义的slot属性 -->
          <template v-if="column.slot">
            <slot
              :name="column.slot"
              :row="scope.row"
              :column="column"
              :$index="scope.$index"
            ></slot>
          </template>
          <template v-else>
            <div :class="getCellAlignmentClass(column)">
              <slot
                name="column"
                :row="scope.row"
                :column="column"
                :$index="scope.$index"
              >
                {{ scope.row[column.prop] }}
                <!-- 默认内容 -->
              </slot>
            </div>
          </template>
        </template>
      </el-table-column>
      <template #append>
        <div class="add-row-button">
          <!-- <el-button type="primary" circle size="small" @click="handleAddRow">
            <el-icon><Plus /></el-icon>
          </el-button> -->
          <img @click="handleAddRow" src="@/assets/tab/Plus1.png" />
        </div>
      </template>
    </el-table>
    <div v-if="loading" class="loading-more">正在加载更多数据...</div>
  </div>
</template>

<script setup>
import {
  ref,
  reactive,
  computed,
  nextTick,
  watch,
  onMounted,
  onUnmounted,
} from "vue";
import Sortable from "sortablejs";
import { Search, Sort, SortUp, SortDown } from "@element-plus/icons-vue";

const props = defineProps({
  data: {
    type: Array,
    default: () => [],
  },
  columns: {
    type: Array,
    required: true,
    validator: (value) => {
      return value.every((col) => {
        return (
          typeof col.prop === "string" &&
          typeof col.label === "string" &&
          (col.minWidth === undefined ||
            col.minWidth === null ||
            typeof col.minWidth === "string" ||
            typeof col.minWidth === "number") && // 添加 minWidth 验证
          (col.filterable === undefined ||
            typeof col.filterable === "boolean" ||
            typeof col.filterable === "object") &&
          (col.fixed === undefined || ["left", "right"].includes(col.fixed)) &&
          (col.align === undefined ||
            ["left", "center", "right"].includes(col.align))
        );
      });
    },
  },
  showIndexColumn: {
    type: Boolean,
    default: true,
  },
  currentRowKey: [String, Number],
  headerCellStyle: {
    type: Object,
    default: () => ({
      //         border-radius: 8px;
      // background: #E6E9EB;
      // box-shadow: -6px -6px 16px 0 rgba(59, 68, 81, 0.45), 4px 4px 18px 0 rgba(0, 0, 0, 0.75);
      textAlign: "center",
      boxShadow:
        "1px 16px 9px -9px rgba(255, 255, 255, 0.25) inset, 1px -6px 13px -7px rgba(0, 0, 0, 0.25) inset, -4px 8px 10px 0px rgba(59, 68, 81, 0.5)",
    }),
  },
  cellStyle: {
    type: Object,
    default: () => ({
      borderColor: "transparent",
      borderRight: "none",
      borderBottom: "2px solid #333",
    }),
  },
  indexMethod: {
    type: Function,
    default: (index) => index + 1,
  },
  // 新增固定表头相关props
  height: {
    type: [String, Number],
    default: null,
  },
  maxHeight: {
    type: [String, Number],
    default: null,
  },
  // 新增行拖拽控制属性
  rowDraggable: {
    type: Boolean,
    default: false,
  },
  // 控制是否显示选择列
  showSelectionColumn: {
    type: Boolean,
    default: false,
  },
  // 新增保留选择项
  reserveSelection: {
    type: Boolean,
    default: false,
  },
  // 新增控制行是否可选
  selectable: {
    type: Function,
    default: () => true,
  },
  // 选择列对齐方式
  selectionColumnAlign: {
    type: String,
    default: "left",
    validator: (value) => ["left", "center", "right"].includes(value),
  },
  rowKey: {
    type: [String, Function],
    default: () => "id",
  },
  // 是否加载更多
  loading: {
    type: Boolean,
    default: false,
  },
  // 用于判断是否要绑定加载更多事件
  loadMoreData: {
    type: Boolean,
    default: false,
  },
});

// 新增选择相关方法
const handleSelectionChange = (selection) => {
  emit("selection-change", selection);
};

// 获取列对齐方式
const getColumnAlign = (column) => {
  // 优先使用列配置中的 align
  if (column.align && ["left", "center", "right"].includes(column.align)) {
    return column.align;
  }

  // 默认居中
  return "left";
};

const emit = defineEmits([
  "row-click",
  "cell-dblclick",
  "sort-change",
  "column-order-change",
  "filter-change" /**筛选事件 */,
  "selection-change",
  "row-contextmenu",
  "cell-contextmenu",
  "load-more",
  "add-row",
]);
// 添加处理函数
const handleAddRow = () => {
  emit("add-row");
};

const tableRef = ref(null);
const dragState = reactive({
  dragging: false,
  dragIndex: -1,
  dragOverIndex: -1,
  dragElement: null,
});
const sortableInstance = ref(null);
const internalColumns = ref(
  props.columns.filter((column) => column.visible !== false)
); // 内部维护的列顺序

// 排序状态管理
const sortState = reactive({});
const currentSortProp = ref(null);
const currentSortOrder = ref(null);

// 筛选相关状态
const filters = reactive({});
const activeFilterProp = ref(null);

// 计算筛选后的数据
const filteredData = computed(() => {
  if (Object.keys(filters).length === 0) return props.data;

  return props.data.filter((row) => {
    return Object.entries(filters).every(([prop, value]) => {
      if (value === null || value === undefined || value === "") return true;

      const column = props.columns.find((col) => col.prop === prop);
      if (column?.filterMethod) {
        return column.filterMethod(value, row);
      }

      // 默认筛选逻辑
      return (
        row[prop] === value ||
        (typeof row[prop] === "string" && row[prop].includes(value)) ||
        (typeof value === "string" && value.includes(row[prop]))
      );
    });
  });
});

// 计算排序后的数据
const sortedData = computed(() => {
  if (!currentSortProp.value || !currentSortOrder.value) {
    return filteredData.value;
  }

  // 复制数组避免修改原数据
  return [...filteredData.value].sort((a, b) => {
    const valueA = a[currentSortProp.value];
    const valueB = b[currentSortProp.value];

    // 处理不同数据类型的排序
    if (typeof valueA === "string" && typeof valueB === "string") {
      return currentSortOrder.value === "ascending"
        ? valueA.localeCompare(valueB)
        : valueB.localeCompare(valueA);
    }

    if (typeof valueA === "number" && typeof valueB === "number") {
      return currentSortOrder.value === "ascending"
        ? valueA - valueB
        : valueB - valueA;
    }

    // 默认不排序
    return 0;
  });
});

// 暴露方法供父组件调用
defineExpose({
  getTableRef: () => tableRef.value,
  clearSelection: () => tableRef.value?.clearSelection(),
  toggleRowSelection: (row, selected) =>
    tableRef.value?.toggleRowSelection(row, selected),
  // 暴露方法：重置列顺序
  resetColumnOrder: () => {
    internalColumns.value = props.columns.filter(
      (column) => column.visible !== false
    );
    emit("column-order-change", internalColumns.value);
  },
  enableColumnDrag: () => initSortable(),
  disableColumnDrag: () => {
    const tableHeader = tableRef.value?.$el.querySelector(
      ".el-table__header-wrapper tr"
    );
    if (tableHeader) {
      Sortable.get(tableHeader)?.destroy();
    }
  },
  // 筛选相关方法
  setFilter: (prop, value) => {
    if (value === null || value === undefined || value === "") {
      delete filters[prop];
    } else {
      filters[prop] = value;
    }
  },
  clearFilters: () => {
    Object.keys(filters).forEach((key) => delete filters[key]);
  },
  getFilters: () => ({ ...filters }),
  // 高亮行方法
  setCurrentRow: (rowKey) => {
    tableRef.value?.setCurrentRow(rowKey);
  },
  clearSelection: () => tableRef.value?.clearSelection(),
  toggleRowSelection: (row, selected) =>
    tableRef.value?.toggleRowSelection(row, selected),
  toggleAllSelection: () => tableRef.value?.toggleAllSelection(),
  getSelectionRows: () => tableRef.value?.getSelectionRows(),
  // 暴露 scrollTo 方法
  scrollTo: (...args) => {
    if (tableRef.value) {
      // 直接调用 el-table 的 scrollTo 方法
      tableRef.value.scrollTo(...args);
    }
  },
});

// 监听外部columns变化
watch(
  () => props.columns,
  (newColumns) => {
    internalColumns.value = newColumns.filter(
      (column) => column.visible !== false
    );
  },
  { deep: true }
);

watch(
  () => props.data,
  () => {
    nextTick(() => {
      tableRef.value?.doLayout();
      // 强制重绘固定列
      const fixedElements = document.querySelectorAll(".el-table__fixed");
      fixedElements.forEach((el) => (el.style.display = "none"));
      nextTick(() => {
        fixedElements.forEach((el) => (el.style.display = ""));
      });
    });
  },
  { deep: true }
);

// 拖拽事件处理
const handleDragStart = (index, event) => {
  dragState.dragging = true;
  dragState.dragIndex = index;
  dragState.dragElement = event.target;

  // 设置拖拽数据
  event.dataTransfer.setData("text/plain", index.toString());

  // 添加拖拽样式
  nextTick(() => {
    const thElements = document.querySelectorAll(".custom-table th");
    if (thElements[index]) {
      thElements[index].classList.add("dragging");
    }
  });
};

const handleDragOver = (index, event) => {
  event.preventDefault();

  // 防止拖拽到自身位置
  if (index !== dragState.dragIndex) {
    dragState.dragOverIndex = index;
  }
};

const handleDrop = (index, event) => {
  event.preventDefault();

  // 重置拖拽状态
  dragState.dragging = false;
  dragState.dragOverIndex = -1;

  // 移除所有拖拽样式
  const thElements = document.querySelectorAll(".custom-table th");
  thElements.forEach((el) => {
    el.classList.remove("dragging");
  });

  // 如果拖拽到有效位置且不是自身位置
  if (index !== dragState.dragIndex) {
    // 调整列顺序
    const columnsCopy = [...internalColumns.value];

    // 计算实际列索引（排除索引列）
    let fromIndex = dragState.dragIndex - (props.showIndexColumn ? 1 : 0);
    let toIndex = index - (props.showIndexColumn ? 1 : 0);

    // 确保索引在有效范围内
    if (
      fromIndex >= 0 &&
      fromIndex < columnsCopy.length &&
      toIndex >= 0 &&
      toIndex < columnsCopy.length
    ) {
      // 移动列
      const draggedColumn = columnsCopy.splice(fromIndex, 1)[0];
      columnsCopy.splice(toIndex, 0, draggedColumn);

      // 更新内部列顺序
      internalColumns.value = columnsCopy;
      // 通知父组件列顺序变化
      emit("column-order-change", columnsCopy);
    }
  }
};

// 初始化拖拽 - 使用Sortable.js实现表头拖拽
const initSortable = () => {
  const tableHeader = tableRef.value?.$el.querySelector(
    ".el-table__header-wrapper tr"
  );
  if (!tableHeader) return;

  Sortable.create(tableHeader, {
    animation: 150,
    ghostClass: "sortable-ghost",
    filter: ".el-table__header-cell", // 只允许表头单元格拖拽
    onEnd: ({ oldIndex, newIndex }) => {
      // 调整索引以跳过序号列
      const adjOldIndex = oldIndex > 0 ? oldIndex - 1 : oldIndex;
      const adjNewIndex = newIndex > 0 ? newIndex - 1 : newIndex;

      // 确保索引在有效范围内
      if (
        adjOldIndex >= 0 &&
        adjOldIndex < internalColumns.value.length &&
        adjNewIndex >= 0 &&
        adjNewIndex < internalColumns.value.length
      ) {
        // 创建列的新顺序
        const newColumns = [...internalColumns.value];
        const [draggedColumn] = newColumns.splice(adjOldIndex, 1);
        newColumns.splice(adjNewIndex, 0, draggedColumn);

        // 更新列顺序
        internalColumns.value = newColumns;
        emit("column-order-change", newColumns);
      }
    },
  });
};

// 获取单元格对齐样式类
const getCellAlignmentClass = (column) => {
  const align = getColumnAlign(column);
  return {
    "cell-content": true, // 基础类
    "cell-left": align === "left",
    "cell-center": align === "center",
    "cell-right": align === "right",
  };
};

// 处理排序点击
const handleSortClick = (column, prop) => {
  // 如果点击的是不同的列，重置排序状态
  if (currentSortProp.value !== prop) {
    Object.keys(sortState).forEach((key) => {
      if (key !== prop) sortState[key] = null;
    });
    currentSortProp.value = prop;
  }

  // 循环切换排序状态: 无 -> 升序 -> 降序 -> 无
  if (!sortState[prop]) {
    sortState[prop] = "ascending";
  } else if (sortState[prop] === "ascending") {
    sortState[prop] = "descending";
  } else {
    sortState[prop] = null;
  }

  // 更新当前排序状态
  currentSortOrder.value = sortState[prop];

  // 触发排序事件
  emit("sort-change", {
    prop,
    order: sortState[prop],
  });

  // 更新表格排序状态
  tableRef.value?.sort(prop, sortState[prop]);
};

// 处理外部排序变化
const handleSortChange = ({ column, prop, order }) => {
  if (prop) {
    // 更新内部状态
    Object.keys(sortState).forEach((key) => {
      if (key !== prop) sortState[key] = null;
    });
    sortState[prop] = order;
    currentSortProp.value = prop;
    currentSortOrder.value = order;
  } else {
    // 清除所有排序
    Object.keys(sortState).forEach((key) => {
      sortState[key] = null;
    });
    currentSortProp.value = null;
    currentSortOrder.value = null;
  }
};

// 获取筛选选项
const getFilterOptions = (column) => {
  if (column.filterable && Array.isArray(column.filterable.options)) {
    return column.filterable.options;
  }

  // 自动生成选项（去重）
  const uniqueValues = [
    ...new Set(props.data.map((item) => item[column.prop])),
  ];
  return uniqueValues.map((value) => ({
    value,
    label: value,
  }));
};

// 获取筛选图标状态
const getFilterIcon = (prop) => {
  if (activeFilterProp.value === prop) return "el-icon-arrow-up";
  if (filters[prop]) return "el-icon-filter active-filter";
  return "el-icon-filter";
};

// 处理筛选命令
const handleFilterCommand = (command) => {
  const { prop, value } = command;

  if (value === null || value === undefined || value === "") {
    delete filters[prop];
  } else {
    filters[prop] = value;
  }

  emit("filter-change", { filters: { ...filters }, prop, value });
};

// 处理筛选框显示/隐藏
const handleFilterVisibleChange = (prop, visible) => {
  activeFilterProp.value = visible ? prop : null;
};

// 新增方法
const toggleFilterInput = (prop) => {
  if (activeFilterProp.value === prop) {
    activeFilterProp.value = null;
  } else {
    activeFilterProp.value = prop;
    // 初始化筛选值
    if (!filters[prop]) {
      filters[prop] = "";
    }
    // 自动聚焦输入框
    nextTick(() => {
      document.querySelector(`.filter-input-container input`)?.focus();
    });
  }
};

const handleFilterChange = (prop) => {
  emit("filter-change", {
    filters: { ...filters },
    prop,
    value: filters[prop],
  });
};

// 滚动事件处理
const handleScroll = (event) => {
  const { scrollTop, scrollHeight, clientHeight } = event.target;
  // 计算距离底部的距离
  const distanceToBottom = scrollHeight - scrollTop - clientHeight;
  // 设置触发阈值（20px）
  const threshold = 20;

  // 当滚动到底部附近且不在加载中时触发
  if (distanceToBottom <= threshold && !props.loading) {
    emit("load-more");
  }
};

const scrollContainer = ref(null); // 滚动容器引用
// 添加监听器引用
const scrollListenerRef = ref(null);

// 绑定滚动事件的方法
const bindScrollEvent = () => {
  // 确保当前是表格标签页
  if (tableRef.value) {
    // 获取新的滚动容器
    scrollContainer.value = tableRef.value.$el.querySelector(
      ".el-scrollbar__wrap"
    );

    if (scrollContainer.value) {
      // 移除旧监听器（如果存在）
      if (scrollListenerRef.value) {
        scrollContainer.value.removeEventListener(
          "scroll",
          scrollListenerRef.value
        );
      }

      // 创建新监听器
      scrollListenerRef.value = (event) => handleScroll(event);
      scrollContainer.value.addEventListener(
        "scroll",
        scrollListenerRef.value,
        {
          passive: true,
        }
      );
    }
  }
};

// 解绑滚动事件
const unbindScrollEvent = () => {
  if (scrollContainer.value && scrollListenerRef.value) {
    scrollContainer.value.removeEventListener(
      "scroll",
      scrollListenerRef.value
    );
    scrollListenerRef.value = null;
  }
};

//  { syncTimeY: row?.syncTime?.includes('_01') },
//         { syncTimeP: row?.syncTime?.includes('_02') },
//         { syncTimeG: row?.syncTime?.includes('_04') },
//         { requirementSourceB: row?.requirementSource == '1' },
const tableRowClassName = ({ row, rowIndex }) => {
  console.log(
    "row row.requirementSourcerow.requirementSource",
    // row.syncTime,
    // row.requirementSource,
    // row.isMatch
    row.isMatch
  );
  if (row.syncTime && row.syncTime.includes("_01")) {
    return "syncTimeY";
  } else if (row.syncTime && row.syncTime.includes("_02")) {
    return "syncTimeP";
  } else if (row.syncTime && row.syncTime.includes("_04")) {
    return "syncTimeG";
  } else if (row.requirementSource && row.requirementSource === "1") {
    return "requirementSourceB";
  } else if (Number(row.rowNum) % 2 === 0) {
    // if (Number(row.rowNum) % 2 === 0) {
    //   return { backgroundColor: "#f0f8ff" };
    // } else {
    //   return { backgroundColor: "#ffffff" };
    // }
    return "rowNumB";
  }
  // if (row.isMatch === "0") {
  //   console.log("row row.requirementSourcerow.requirementSource", 1111);
  //   // 不匹配
  //   return "non-match";
  // } else if (row.isMatch === "1") {
  //   // 部分匹配
  //   return "partial-match";
  // }
  return "";
};

// 组件挂载时初始化拖拽和滚动监听
onMounted(() => {
  initSortable();

  if (props.loadMoreData) {
    nextTick(() => {
      bindScrollEvent();
    });
  }
});

// 监听数据变化，重新设置滚动监听（因为表格可能会重新渲染）
watch(
  () => props.data,
  () => {
    if (props.loadMoreData) {
      nextTick(() => {
        bindScrollEvent();
      });
    }
  },
  { deep: true }
);

// 组件卸载时销毁实例
onUnmounted(() => {
  if (sortableInstance.value) {
    sortableInstance.value.destroy();
  }

  document.addEventListener("click", (e) => {
    if (
      !e.target.closest(".filter-input-container") &&
      !e.target.closest(".filter-icon")
    ) {
      activeFilterProp.value = null;
    }
  });

  const tableBody = tableRef.value?.$el.querySelector(
    ".el-table__body-wrapper tbody"
  );
  if (tableBody) {
    tableBody.removeEventListener("dragstart", handleBodyDragStart);
    tableBody.removeEventListener("dragend", handleBodyDragEnd);
  }

  // 移除滚动监听
  if (tableRef.value) {
    unbindScrollEvent();
  }
});

// 新的拖拽开始处理函数
const handleBodyDragStart = (event) => {
  // 只有启用行拖拽时才处理
  if (!props.rowDraggable) return;

  // 找到最近的行元素
  const rowElement = event.target.closest(".el-table__row");
  if (!rowElement) return;

  // 获取行索引
  const rowIndex = Array.from(rowElement.parentNode.children).indexOf(
    rowElement
  );

  // 获取行数据
  const rowData = props.data[rowIndex];

  console.log("拖拽开始 (替代方法):", rowData);

  // 原始处理逻辑
  handleRowDragStart(rowData, event);
};

// 新的拖拽结束处理函数
const handleBodyDragEnd = (event) => {
  if (!props.rowDraggable) return;

  const rowElement = event.target.closest(".el-table__row");
  if (rowElement) {
    rowElement.classList.remove("dragging-row");
  }
};

const handleRowClick = (row, column, event) => {
  emit("row-click", row, column, event); // 触发自定义事件
};

// 添加右键菜单处理方法
const handleRowContextmenu = (row, column, event) => {
  // 阻止默认右键菜单
  event.preventDefault();
  // 触发自定义右键事件
  emit("row-contextmenu", row, column, event);
};

const handleCellContextmenu = (row, column, cell, event) => {
  // 阻止默认右键菜单
  event.preventDefault();
  // 触发自定义单元格右键事件
  emit("cell-contextmenu", row, column, cell, event);
};
</script>

<style lang="scss" scoped>
.custom-table-container {
  width: 100%;
  overflow: hidden;
  z-index: 1;

  :deep(.el-table) {
    .el-scrollbar__wrap {
      border-radius: 12px !important;
    }
    .el-table__body-header {
      background-color: #e6e9eb !important;
      box-shadow: -6px -6px 16px 0 rgba(59, 68, 81, 0.45),
        4px 4px 18px 0 rgba(0, 0, 0, 0.75);
    }

    .thead tr {
      //   box-shadow: -6px -6px 16px 0 rgba(59, 68, 81, 0.45),
      //     4px 4px 18px 0 rgba(0, 0, 0, 0.75) !important;
      //   box-shadow: -4px 6px 4px 0 rgba(255, 255, 255, 0.3) inset,
      //     4px -4px 4px 0 rgba(0, 0, 0, 0.35) inset,
      //     -4px -4px 12px 0 rgba(59, 68, 81, 0.75),
      //     6px 6px 12px 0 rgba(0, 0, 0, 0.75);
    }
    .el-table__body-header th {
      overflow: hidden;
      //   box-shadow: 1px 16px 9px -9px rgba(255, 255, 255, 0.25) inset,
      //     1px -6px 13px -7px rgba(0, 0, 0, 0.25) inset,
      //     -4px 8px 10px 0px rgba(59, 68, 81, 0.5);
      background: #e6e9eb !important;
      box-shadow: none !important;
      //   textAlign: "center",
      //   box-shadow: 1px 16px 9px -9px rgba(59, 68, 81, 0.45),
      //     4px 4px 18px 0 rgba(0, 0, 0, 0.75) !important;
    }
    th.el-table__cell {
      &:first-child {
        border-top-left-radius: 10px !important;
      }
      &:last-child {
        border-top-right-radius: 10px !important;
      }
      &:nth-child(even),
      &:nth-child(odd) {
        // background-color: #3f444d !important;
        background-color: #e6e9eb !important;
      }
      .cell {
        font-size: 16px !important;
        justify-content: flex-start;
      }
    }
    .el-table__row {
      //   background-color: #fff;
      //   background: #e6e9eb;
      background: #e6e9eb !important;
      box-shadow: -6px -6px 16px 0 rgba(59, 68, 81, 0.45),
        4px 4px 18px 0 rgba(0, 0, 0, 0.75) !important;
    }
    td.el-table__cell {
      &:first-child {
        border-top-left-radius: 8px;
        border-bottom-left-radius: 8px;
      }
      &:last-child {
        border-top-right-radius: 8px;
        border-bottom-right-radius: 8px;
      }
      .cell {
        font-size: 16px !important;
        color: #333;
      }
    }
    /* 设置鼠标悬停时的行背景色 */
    .el-table__body tr:hover > td {
      background-color: #98c9eb !important;
    }
    td {
      vertical-align: middle;
    }

    // 表格阴影
    .el-table__row {
      //   border-radius: 10px;
      //   box-shadow: 0px -2px 11px 0px rgba(0, 0, 0, 0.5) inset,
      //     0px 3px 30px 0px rgba(255, 255, 255, 0.5) inset,
      //     0px 3px 6px -1px rgba(0, 0, 0, 0.2);

      // border-radius: 8px;
      background: #e6e9eb;
      box-shadow: -6px -6px 16px 0 rgba(59, 68, 81, 0.45),
        4px 4px 18px 0 rgba(0, 0, 0, 0.75);
    }

    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;

      /**排序图标样式*/
      .sort-icon {
        margin-right: 8px;
        cursor: pointer;
        color: #c0c4cc;
        transition: all 0.2s;
        display: flex;
        align-items: center;

        &:hover {
          color: #febf3b;
        }

        .el-icon {
          font-size: 16px;
        }

        &.active {
          color: #febf3b;
        }
      }

      .filter-input-container {
        background: white;
        border-radius: 4px;
        padding: 4px;
        width: 150px;
        z-index: 100;

        :deep(.el-input) {
          width: 100%;

          .el-input__wrapper {
            background: white !important;
            border: 1px solid #dcdfe6 !important;
            box-shadow: none !important;
            height: 36px;
            border-radius: 4px;

            .el-input__inner {
              font-size: 14px;
              font-weight: 500;

              &::placeholder {
                color: #999 !important;
              }
            }
          }

          .el-input__wrapper.is-focus,
          .el-input__wrapper:hover {
            box-shadow: none !important;
            border: none !important;
          }

          .el-input__wrapper.is-focus {
            box-shadow: none !important;
          }
        }
      }
    }

    .header-label {
      flex: 1;
      text-align: center;
    }

    .filter-icon {
      cursor: pointer;
      color: #c0c4cc;
      transition: all 0.2s;
      margin-left: 8px;
      font-size: 16px;

      &:hover {
        color: #febf3b;
      }

      i {
        font-size: 16px;

        &.active-filter {
          color: #febf3b;
        }
      }

      .cell {
        display: flex !important;
        justify-content: center !important;
      }
    }

    /* 以下是原 CustomTable.vue 的样式 */
    --el-table-border-color: transparent;
    --el-table-border: none;
    --el-table-text-color: #333;
    --el-table-header-text-color: white;
    --el-table-header-background-color: #3f444d !important;

    /* 拖拽样式 */
    th {
      transition: transform 0.2s ease;

      &.dragging {
        transform: none !important;
      }

      &.drag-over {
        background-color: transparent !important;
      }
    }

    /* 强制覆盖当前行高亮颜色 */
    .el-table__body {
      tr.current-row {
        > td {
          background-color: #469cd5 !important; // 移除rgba透明效果

          /* 保持圆角效果 */
          &:first-child {
            border-top-left-radius: 8px !important;
            border-bottom-left-radius: 8px !important;
          }
          &:last-child {
            border-top-right-radius: 8px !important;
            border-bottom-right-radius: 8px !important;
          }
        }
      }

      /* 悬停效果 */
      tr:hover > td {
        background-color: #98c9eb !important; // 移除rgba透明效果
      }
    }

    // 表格头部样式
    .el-table__header-wrapper {
      position: sticky;
      top: 0;
      z-index: 10;
      overflow: hidden;
      border-top-left-radius: 10px;
      border-top-right-radius: 10px;
      align-items: center;

      th {
        position: relative;
        background-color: #3f444d !important;
        border: none !important;

        &:first-child {
          border-top-left-radius: 10px !important;
        }

        &:last-child {
          border-top-right-radius: 10px !important;
        }

        .cell {
          font-size: 16px;
          display: flex;
        }
      }

      .el-table__header-cell {
        cursor: grab;

        &:active {
          cursor: grabbing;
          border: none !important;
          outline: none !important;
          box-shadow: none !important;
        }
      }

      // 全局去除表头边框
      th {
        border: none !important;
        outline: none !important;
      }

      .sortable-ghost {
        opacity: 0.7 !important;
        background-color: #3f444d !important;
        transition: opacity 0.2s ease;
      }
    }

    // 表格行样式
    .el-table__body {
      tr {
        background-color: #fff;

        td {
          &:first-child {
            border-top-left-radius: 8px;
            border-bottom-left-radius: 8px;
          }

          &:last-child {
            border-top-right-radius: 8px;
            border-bottom-right-radius: 8px;
          }

          .cell {
            font-size: 16px;
          }
        }
      }
    }

    // 隐藏默认边框
    &.el-table--border {
      .el-table__inner-wrapper::after,
      .el-table__border-left-patch,
      &::after,
      &::before,
      .el-table__inner-wrapper::before {
        display: none;
      }
    }

    .header-with-hint {
      position: relative;
      padding-right: 15px;
      cursor: move;

      &:active {
        cursor: grabbing;
      }
    }

    .drag-hint-icon {
      position: absolute;
      right: 0;
      top: 50%;
      transform: translateY(-50%);
      height: 42px;
      width: 1.2px;
      //   background: #8c8f94;
      background: #94a0b8;
      margin: 0;
    }

    .el-table__fixed,
    .el-table__fixed-right,
    .el-table__fixed-left {
      z-index: 2 !important;
    }

    /* 新增：修复固定列背景色问题 */
    :deep(.el-table__fixed, .el-table__fixed-left) {
      box-shadow: none;

      th,
      td {
        background-color: inherit !important;
        opacity: 1 !important;
      }

      /* 表头固定列背景色 */
      th {
        background-color: #3f444d !important;
      }

      /* 表格体固定列背景色 */
      td {
        background-color: #fff !important;
        border-radius: 10px !important;
        box-shadow: 0px -2px 11px 0px rgba(0, 0, 0, 0.5) inset,
          0px 3px 30px 0px rgba(255, 255, 255, 0.5) inset,
          0px 3px 6px -1px rgba(0, 0, 0, 0.2) !important;
      }

      /* 悬停状态 */
      .el-table__body tr:hover > td {
        background-color: #98c9eb !important;
      }

      /* 当前行高亮 */
      tr.current-row > td {
        background-color: #469cd5 !important; // 移除rgba透明效果
      }
    }
  }
}

:deep(.el-input) {
  .el-input__wrapper {
    border: 1px solid #dcdfe6 !important;
    &:hover {
      border-color: #c0c4cc !important;
    }
  }

  input {
    color: #000000 !important;
    &::placeholder {
      color: #999 !important;
    }
  }
}
// 自定义行样式
// 部分匹配 - 提高优先级
:deep(.el-table) {
  .el-table__row.partial-match {
    background-color: #ffffcc !important;
  }

  // 不匹配
  .el-table__row.non-match {
    background-color: #ffcccc !important;
  }
}
:deep(.el-table__row) {
  &.syncTimeY {
    background-color: rgb(246, 246, 205) !important;
  }
  &.syncTimeP {
    background-color: rgb(245, 206, 245) !important;
  }
  &.syncTimeG {
    background-color: rgb(138, 135, 138) !important;
  }
  &.requirementSourceB {
    background-color: rgba(214, 175, 150, 0.8) !important;
  }
  &.rowNumB {
    background-color: #f0f8ff !important; /* 浅蓝色 */
  }
}
// 悬浮黑色效果
/* 使用全局样式确保覆盖所有情况 */
:deep(.el-table) {
  .el-table__body tr:hover > td,
  .el-table__body tr.hover-row > td,
  .el-table__fixed .el-table__body tr:hover > td,
  .el-table__fixed .el-table__body tr.hover-row > td,
  .el-table__fixed-right .el-table__body tr:hover > td,
  .el-table__fixed-right .el-table__body tr.hover-row > td {
    background-color: #98c9eb !important;
    transition: none !important;
  }

  /* 确保所有td元素都有背景色 */
  .el-table__row {
    background-color: #fff !important;
  }
}
.add-row-button {
  text-align: center;
  padding: 10px;
  height: 54px;
  border: 1px dashed #1890ff;
  background: #e6e9eb;

  /* 背景状态 */
  box-shadow: -6px -6px 18px 0 rgba(59, 68, 81, 0.75),
    4px 4px 18px 0 rgba(0, 0, 0, 0.75);
}

// 在现有样式中添加或修改
:deep(.el-table) {
  // 表头和表格体的分割线
  .el-table__header-wrapper,
  .el-table__body-wrapper {
    .el-table__row {
      th,
      td {
        position: relative;

        &:not(:last-child)::after {
          content: "";
          position: absolute;
          right: 0;
          top: 8px;
          bottom: 8px;
          width: 1px;
          background: #94a0b8; // 使用与你现有设计一致的颜色
          opacity: 1;
        }
      }
    }
  }
}
</style>
