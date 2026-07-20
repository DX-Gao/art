<template>
  <div class="app-container">
    <page-header
      ref="pageHeaderRef"
      searchPlaceholder="请输入"
      :showAddIcon="true"
      :showDeleteIcon="true"
      :showRefreshIcon="true"
      :showSearchIcon="false"
      :showFileIcon="true"
      :showSearchBox="true"
      :showImport="false"
      :showExport="false"
      :showPrint="false"
      :isCompactMode="true"
      :searchInputValue="queryFormParams.searchValue"
      :has-selected="selectedRows.length > 0"
      @search="handleSearch"
      @reset="handleReset"
      @icon-click="handleIconClick"
    >
      <template #after-search-button>
        <div class="icon-item" style="display: flex; align-items: center">
          <div style="width: 40px"></div>
          <!-- 空白间隔 -->
          <el-button
            type="primary"
            class="preset-shift-btn"
            @click="handlePreviewShiftSetting"
            >预置班次</el-button
          >
          <div style="width: 20px"></div>
          <!-- 空白间隔 -->
          <el-checkbox
            v-model="queryFormParams.showHistory"
            label="历史版本"
            size="large"
          />
        </div>
      </template>
    </page-header>

    <!-- 使用自定义表格组件 -->
    <custom-table
      :data="tableData"
      :columns="columns"
      :loading="loading"
      :show-selection="true"
      :showTotalCount="true"
      :height="tableHeight"
      @handleCellClick="handleCellClick"
      @cell-update="handleCellUpdate"
      @selection-change="handleSelectionChange"
      @current-change="handleCurrentChange"
      @column-change="handleColumnChange"
      @row-click="handleRowClick"
      @load-more="loadMoreData"
      :row-class-name="tableRowClassName"
      :row-style="tableRowStyle"
      :selectable="(row) => !row.disabled && !isHistoricalRecord(row)"
      ref="customTableRef"
      class="history-table"
    >
      <template #shiftTypeDropdown="{ row }">
        <el-select
          v-model="row.shiftTypeName"
          placeholder="请选择班制类型"
          :disabled="row.disabled || isHistoricalRecord(row)"
          @change="(value) => handleStatusChange(row, value)"
        >
          <el-option
            v-for="(item, index) in shiftTypeOptions"
            :key="index"
            :label="item.label"
            :value="item.value"
          >
          </el-option>
        </el-select>
      </template>
    </custom-table>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import { Refresh } from "@element-plus/icons-vue";
import PageHeader from "@/components/PageHeader/index.vue";
import CustomTable from "@/components/CustomTable/index.vue";
import {
  listClassTypeSet,
  addClassTypeSet,
  updateClassTypeSet,
  deleteClassTypeSet,
  presetClassType,
} from "@/api/workshop/classTypeSet";

// 表格高度，动态计算
const tableHeight = computed(() => {
  return window.innerHeight - 200 + "px";
});

// 班制类型,可配置到字典与后端统一
const shiftTypeOptions = ref([
  { label: "白", value: "白" },
  { label: "夜", value: "夜" },
]);

const isAddHideOptions = new Map([
  ["1", "否"],
  ["0", "是"],
]);

const types = ["0", "1"];
const operators = ["张师傅", "李师傅", "练师傅", "王师傅"];
const startWorkTimes = ["0800", "0900", "1000"];
const endWorkTimes = ["1630", "1700", "1800"];
const startTimes = ["1000", "1100"];
const endTimes = ["1600", "1700"];

// 格式化日期时间
const formatDateTime = (dateTimeStr) => {
  if (!dateTimeStr) return "—";
  const date = new Date(dateTimeStr);
  const year = String(date.getFullYear()).slice(-2); // 只取年份的后两位
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
};

// 判断是否是历史记录
const isHistoricalRecord = (row) => {
  if (!row || !row.effectiveTo) return false;
  const nowDay = getNowDayFormatted();
  const effectiveTo = row.effectiveTo?.toString()?.replace(/['"]/g, "") || "";
  return effectiveTo && Number(effectiveTo) < nowDay;
};

// 表格行样式
const tableRowClassName = ({ row }) => {
  if (row.disabled || isHistoricalRecord(row)) {
    return "historical-record";
  }
  return "";
};

// 直接设置行样式
const tableRowStyle = ({ row }) => {
  const isHistorical = isHistoricalRecord(row);
  if (isHistorical) {
    return {
      backgroundColor: "#f5f7fa",
      color: "#909399",
      "--el-table-tr-bg-color": "#f5f7fa",
      "--el-table-tr-hover-bg-color": "#f5f7fa",
    };
  }
  return {};
};

// 表格列定义
const columns = ref([
  {
    prop: "effectiveFrom",
    label: "班制有效期始",
    align: "center",
    editable: true,
    width: 140,
    editDisabled: (row) => row.disabled || isHistoricalRecord(row),
  },
  {
    prop: "effectiveTo",
    label: "班制有效期至",
    align: "center",
    editable: true,
    width: 140,
    editDisabled: (row) => row.disabled || isHistoricalRecord(row),
  },
  {
    prop: "shiftTypeName",
    label: "班制类型",
    width: 100,
    align: "center",
    editable: true,
    slot: "shiftTypeDropdown",
    editDisabled: (row) => row.disabled || isHistoricalRecord(row),
  },
  {
    prop: "startTime",
    label: "上班时间",
    width: 110,
    align: "center",
    editable: true,
    editDisabled: (row) => row.disabled || isHistoricalRecord(row),
  },
  {
    prop: "endTime",
    label: "下班时间",
    width: 110,
    align: "center",
    editable: true,
    editDisabled: (row) => row.disabled || isHistoricalRecord(row),
  },
  {
    prop: "dispatchStart",
    label: "派工开始时间",
    width: 130,
    align: "center",
    editable: true,
    editDisabled: (row) => row.disabled || isHistoricalRecord(row),
  },
  {
    prop: "dispatchEnd",
    label: "派工截止时间",
    width: 130,
    align: "center",
    editable: true,
    editDisabled: (row) => row.disabled || isHistoricalRecord(row),
  },
  {
    prop: "remark",
    label: "备注",
    minWidth: 150,
    align: "center",
    editable: true,
    editDisabled: (row) => row.disabled || isHistoricalRecord(row),
  },
  {
    prop: "updateBy",
    label: "操作人",
    width: 120,
    align: "center",
    editable: false,
  },
  {
    prop: "updateTime",
    label: "操作时间",
    width: 180,
    align: "center",
    editable: false,
    formatter: (row, column, cellValue) => {
      return formatDateTime(cellValue);
    },
  },
  // 隐藏字段不在表格中显示
]);

// 处理列顺序变更
const handleColumnChange = (newColumns) => {
  columns.value = newColumns;
  ElMessage.success("列顺序已更新");

  // 可选：保存列顺序到localStorage
  localStorage.setItem(
    "exampleTableColumns",
    JSON.stringify(
      newColumns.map((col) => ({ prop: col.prop, label: col.label }))
    )
  );
};

// 初始化
onMounted(() => {
  queryFormParams.value.effectiveFromHide = getNowDayFormatted();
  // 加载数据
  loadData();

  // 确保右侧图标不显示
  setTimeout(() => {
    const rightIcons = document.querySelector(".page-header .right-icons");
    if (rightIcons) {
      rightIcons.style.display = "none";
    }

    // 初始化时加载第一条数据作为默认详情数据
    firstRowHighLight();
  }, 200);
});

// 获取当前日期后一天的格式化数字
const getNextDayFormatted = () => {
  const currentDate = new Date();
  const nextDay = new Date(currentDate);
  nextDay.setDate(currentDate.getDate() + 1);

  const year = nextDay.getFullYear();
  const month = String(nextDay.getMonth() + 1).padStart(2, "0");
  const day = String(nextDay.getDate()).padStart(2, "0");

  return Number(`${year}${month}${day}`);
};

// 获取当前日期的格式化数字
const getNowDayFormatted = () => {
  const currentDate = new Date();
  const year = currentDate.getFullYear();
  const month = String(currentDate.getMonth() + 1).padStart(2, "0");
  const day = String(currentDate.getDate()).padStart(2, "0");
  return Number(`${year}${month}${day}`);
};
const pageHeaderRef = ref(null);
// 是否处于紧凑模式（基于宽度检测）
const isCompactMode = ref(false);
// 表格数据
const tableData = ref([]);
// 加载状态
const loading = ref(false);
// 已选择的行
const selectedRows = ref([]);
// 当前页码
const currentPage = ref(1);
// 总数据条数
const totalItems = ref(100);
// 每页显示条数
const pageSize = ref(20);
// 表格引用
const customTableRef = ref(null);
// 修改行
const updateRows = ref([]);

const state = reactive({
  // 查询表单
  queryFormParams: {
    searchValue: "",
    // 是否勾选历史版本
    showHistory: false,
    effectiveFromHide: undefined,
    // 是否新增，默认否
    isAddHide: "1",
  },
});

const { queryFormParams } = toRefs(state);

// 添加模式标识
const isAddMode = ref(false);

// 添加组件属性默认值
const props = defineProps({
  // ... 其他属性
  isCompactMode: {
    type: Boolean,
    default: false,
  },
});

// 加载数据
const loadData = async () => {
  loading.value = true;
  try {
    const params = {
      pageNum: currentPage.value,
      pageSize: pageSize.value,
      searchValue: queryFormParams.value.searchValue,
      showHistory: queryFormParams.value.showHistory,
    };

    const response = await listClassTypeSet(params);
    if (response && response.rows) {
      tableData.value = response.rows.map((row) => {
        // 确保日期字段是字符串类型
        const effectiveFromValue =
          row.effectiveFrom?.toString()?.replace(/['"]/g, "") || "";
        const effectiveToValue =
          row.effectiveTo?.toString()?.replace(/['"]/g, "") || "";

        const cleanRow = {
          ...row,
          effectiveFrom: effectiveFromValue,
          effectiveTo: effectiveToValue,
          // 确保effectiveFromHide和effectiveFrom保持相同的值
          effectiveFromHide: row.effectiveFromHide || effectiveFromValue,
        };
        const isHistorical = isHistoricalRecord(cleanRow);
        return {
          ...cleanRow,
          _isHistorical: isHistorical,
          disabled: isHistorical, // 添加disabled属性，用于禁用历史记录
        };
      });
      totalItems.value = response.total || 0;
    } else {
      tableData.value = [];
      totalItems.value = 0;
    }
  } catch (error) {
    console.error("加载数据失败:", error);
    ElMessage.error("加载数据失败");
    tableData.value = [];
    totalItems.value = 0;
  } finally {
    loading.value = false;
    setTimeout(() => {
      firstRowHighLight();
    }, 100);
  }
};

// 判断是否是历史数据
const checkIsHistory = (item) => {
  let flag = false;
  let nowDate = getNowDayFormatted();
  if (item.effectiveFromHide < nowDate) {
    flag = true;
  }
  return flag;
};

// 加载更多数据
const loadMoreData = () => {
  // 检查是否已加载所有数据
  if (tableData.value.length >= totalItems.value) {
    ElMessage.info("已加载所有数据");
    return;
  }

  loading.value = true;
  currentPage.value++;
  loadData();
};

// 处理表格行点击
const handleRowClick = (row, rowIndex) => {
  console.log("handleRowClick", row, rowIndex);
};

const handleStatusChange = (row, value) => {
  let nowDay = getNowDayFormatted();
  if (row.effectiveFromHide && row.effectiveFromHide < nowDay) {
    if ("白" == value) {
      row.shiftTypeName = "白";
    }
    if ("夜" == value) {
      row.shiftTypeName = "夜";
    }
  }
};

const handlePreviewShiftSetting = async () => {
  const res = await presetClassType();
  if (res && res.code === 200) {
    ElMessage.success("预置班次成功");
    loadData();
  } else {
    ElMessage.error("预置班次失败");
  }
};

const validHHMM = (input) => {
  if (input == undefined || input == null || input == "") {
    return false;
  }
  // 正则匹配 hhmm 格式（00-23小时，00-59分钟）
  const regex = /^([01]?\d|2[0-3])([0-5]\d)$/;
  return regex.test(input);
};

// 校验年月日
const validYYYYMMDD = (input) => {
  // 如果输入为undefined或空，直接返回false
  if (input === undefined || input === null || input === "") {
    return false;
  }

  // 如果输入是字符串，尝试转换为数字
  let numInput = input;
  if (typeof input === "string") {
    // 移除所有非数字字符
    const cleanInput = input.replace(/\D/g, "");
    numInput = parseInt(cleanInput, 10);
  }

  // 检查是否为有效的整数数字
  if (isNaN(numInput)) {
    return false;
  }

  const strInput = numInput.toString();

  // 检查是否为8位纯数字字符串
  if (!/^\d{8}$/.test(strInput)) {
    return false;
  }

  // 提取年、月、日
  const year = parseInt(strInput.substring(0, 4), 10);
  const month = parseInt(strInput.substring(4, 6), 10);
  const day = parseInt(strInput.substring(6, 8), 10);

  // 检查月份是否合法
  if (month < 1 || month > 12) {
    return false;
  }

  // 使用 UTC 时间计算该月的最后一天
  const lastDayOfMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();

  // 检查日期是否合法
  return day >= 1 && day <= lastDayOfMonth;
};

const saveFunction = async () => {
  if (updateRows.value.length <= 0) {
    return;
  }

  // 验证所有需要保存的行
  for (const updateObject of updateRows.value) {
    let errCount = 0;

    // 校验单个对象
    if (!validYYYYMMDD(updateObject.effectiveFrom)) {
      errCount++;
      ElMessage.warning("班制有效期始格式错误 格式必须 YYYYMMDD");
      return;
    }
    if (!validYYYYMMDD(updateObject.effectiveTo)) {
      errCount++;
      ElMessage.warning("班制有效期至格式错误 格式必须 YYYYMMDD");
      return;
    }
    if (
      Number(updateObject.effectiveTo) <= Number(updateObject.effectiveFrom)
    ) {
      errCount++;
      ElMessage.warning("班制有效期至必须大于班制有效期始");
      return;
    }
    if (!updateObject.shiftTypeName) {
      errCount++;
      ElMessage.warning("班制类型不可为空");
      return;
    }
    if (!validHHMM(updateObject.startTime)) {
      errCount++;
      ElMessage.warning("上班时间格式错误 格式必须 hhmm");
      return;
    }
    if (!validHHMM(updateObject.endTime)) {
      errCount++;
      ElMessage.warning("下班时间格式错误 格式必须 hhmm");
      return;
    }
    if (!validHHMM(updateObject.dispatchStart)) {
      errCount++;
      ElMessage.warning("派工开始时间格式错误 格式必须 hhmm");
      return;
    }
    if (!validHHMM(updateObject.dispatchEnd)) {
      errCount++;
      ElMessage.warning("派工截止时间格式错误 格式必须 hhmm");
      return;
    }
    if (Number(updateObject.startTime) >= Number(updateObject.endTime)) {
      errCount++;
      ElMessage.warning("上班时间必须早于下班时间");
      return;
    }
    if (
      Number(updateObject.dispatchStart) >= Number(updateObject.dispatchEnd)
    ) {
      errCount++;
      ElMessage.warning("派工开始时间必须早于派工截止时间");
      return;
    }

    if (errCount > 0) {
      return;
    }
  }

  try {
    loading.value = true;

    // 处理所有需要保存的数据
    const saveDataArray = updateRows.value.map((row) => ({
      ...row,
      effectiveFrom: Number(row.effectiveFrom),
      effectiveTo: Number(row.effectiveTo),
      // 确保effectiveFromHide与effectiveFrom保持一致
      effectiveFromHide: Number(row.effectiveFrom),
      startTime: row.startTime?.toString(),
      endTime: row.endTime?.toString(),
      dispatchStart: row.dispatchStart?.toString(),
      dispatchEnd: row.dispatchEnd?.toString(),
      // 设置isAddHide
      isAddHide: row.isAddHide || "1", // 默认为'1'表示否
    }));

    let response;
    if (isAddMode.value) {
      // 新增模式调用新增接口
      // 设置新增行的isAddHide为'0'表示是
      saveDataArray.forEach((item) => {
        item.isAddHide = "0";
      });
      response = await addClassTypeSet(saveDataArray);
    } else {
      // 编辑模式调用更新接口
      response = await updateClassTypeSet(saveDataArray[0]); // 编辑模式只发送单个对象
    }

    if (response && response.code === 200) {
      ElMessage.success(isAddMode.value ? "新增成功" : "保存设定成功");
      updateRows.value = [];
      isAddMode.value = false;
      // 重新加载数据
      await loadData();
    } else {
      ElMessage.error(isAddMode.value ? "新增失败" : "保存设定失败");
    }
  } catch (error) {
    console.error("保存失败:", error);
    ElMessage.error(isAddMode.value ? "新增失败" : "保存设定失败");
  } finally {
    loading.value = false;
  }
};

const deleteFunction = async () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning("请至少选择一条记录");
    loading.value = false;
    return;
  }

  // D. 检查是否选中了不允许删除的行
  const nowDay = getNowDayFormatted();
  const hasUnDeletableRow = selectedRows.value.some(
    (row) => row.effectiveFromHide && Number(row.effectiveFromHide) < nowDay
  );

  if (hasUnDeletableRow) {
    ElMessage.warning("此行不允许删除！");
    return;
  }

  // 再次检查是否选中了历史版本
  const hasHistorical = selectedRows.value.some(
    (row) => row.disabled || isHistoricalRecord(row)
  );
  if (hasHistorical) {
    ElMessage.warning("历史版本数据不允许删除");
    return;
  }

  try {
    await ElMessageBox.confirm(
      `是否确认删除选中的 ${selectedRows.value.length} 条数据?`,
      "警告",
      {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }
    );

    loading.value = true;

    // 只发送第一个选中的行对象
    const deleteParam = selectedRows.value[0];

    // 最后一次检查确保不是历史记录
    if (isHistoricalRecord(deleteParam)) {
      ElMessage.warning("历史版本数据不允许删除");
      loading.value = false;
      return;
    }

    const response = await deleteClassTypeSet(deleteParam);

    if (response && response.code === 200) {
      ElMessage.success("删除成功");
      selectedRows.value = [];
      await loadData();
    } else {
      ElMessage.error("删除失败");
    }
  } catch (error) {
    if (error !== "cancel") {
      console.error("删除失败:", error);
      ElMessage.error("删除失败");
    }
  } finally {
    loading.value = false;
  }
};

// 创建新的班制记录
const createNewShiftRecord = (shiftType, beginDate) => {
  // 计算默认的结束日期（开始日期加一天）
  const endDate = (() => {
    const date = new Date();
    date.setFullYear(Math.floor(beginDate / 10000));
    date.setMonth(Math.floor((beginDate % 10000) / 100) - 1);
    date.setDate(beginDate % 100);
    date.setDate(date.getDate() + 1); // 只加一天
    return (
      date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate()
    );
  })();

  // 根据班制类型设置不同的默认时间
  let times = {
    白: {
      startTime: "0800", // 上班时间 8:00
      endTime: "1700", // 下班时间 17:00
      dispatchStart: "0700", // 派工开始 7:00
      dispatchEnd: "1800", // 派工结束 18:00
    },
    夜: {
      startTime: "1600", // 上班时间 16:00
      endTime: "2300", // 下班时间 23:00
      dispatchStart: "1500", // 派工开始 15:00
      dispatchEnd: "2359", // 派工结束 23:59
    },
  };

  const defaultTimes = times[shiftType];

  return {
    effectiveFrom: beginDate,
    effectiveTo: endDate,
    shiftTypeName: shiftType,
    startTime: defaultTimes.startTime,
    endTime: defaultTimes.endTime,
    dispatchStart: defaultTimes.dispatchStart,
    dispatchEnd: defaultTimes.dispatchEnd,
    remark: "",
    updateBy: "",
    updateTime: "",
    showHistory: false,
    id: "",
  };
};

const addFunction = async () => {
  // 检查是否处于新增模式
  if (isAddMode.value) {
    ElMessage.warning("请先保存当前新增的数据");
    return;
  }

  try {
    loading.value = true;
    const beginDate = getNextDayFormatted();

    const dayShift = createNewShiftRecord("白", beginDate);
    const nightShift = createNewShiftRecord("夜", beginDate);

    // 清空之前的updateRows
    updateRows.value = [];

    // 将新数据添加到表格
    tableData.value.unshift(nightShift);
    tableData.value.unshift(dayShift);

    // 添加到待更新行，使用深拷贝确保数据独立
    updateRows.value = [
      JSON.parse(JSON.stringify(dayShift)),
      JSON.parse(JSON.stringify(nightShift)),
    ];

    // 设置新增模式
    isAddMode.value = true;

    // 更新查询框内容，添加新增行的有效期始日值
    if (queryFormParams.value.searchValue) {
      queryFormParams.value.searchValue += " " + beginDate;
    } else {
      queryFormParams.value.searchValue = beginDate.toString();
    }

    // 高亮显示第一行
    setTimeout(() => {
      firstRowHighLight();
    }, 100);
  } catch (error) {
    console.error("新增失败:", error);
    ElMessage.error("新增失败");
  } finally {
    loading.value = false;
  }
};

// 处理表格选择变化
const handleSelectionChange = (selection) => {
  // 过滤掉历史版本记录
  selectedRows.value = selection.filter(
    (row) => !row.disabled && !isHistoricalRecord(row)
  );
};

// 处理左侧图标点击
const handleIconClick = (icon) => {
  console.log("点击图标:", icon);
  loading.value = true;
  switch (icon) {
    case "add":
      addFunction();
      firstRowHighLight();
      break;
    case "delete":
      deleteFunction();
      break;
    case "file":
      saveFunction();
      setTimeout(() => {
        // 初始化时加载第一条数据作为默认详情数据
        firstRowHighLight();
      }, 200);
      break;
    case "search":
      setTimeout(() => {
        // 初始化时加载第一条数据作为默认详情数据
        firstRowHighLight();
      }, 200);
      break;
    case "refresh":
      // 刷新图标用于刷新表单
      handleRefresh();
      break;
  }
  loading.value = false;
};

// 处理搜索
const handleSearch = async (searchValue) => {
  queryFormParams.value.searchValue = searchValue;
  loading.value = true;
  updateRows.value = [];
  isAddMode.value = false; // 重置新增模式

  try {
    // 保留查询框中的字符串
    const params = {
      pageNum: currentPage.value,
      pageSize: pageSize.value,
      searchValue: queryFormParams.value.searchValue,
      showHistory: queryFormParams.value.showHistory,
    };

    const response = await listClassTypeSet(params);
    if (response && response.rows) {
      tableData.value = response.rows.map((row) => {
        // 确保日期字段是字符串类型
        const cleanRow = {
          ...row,
          effectiveFrom:
            row.effectiveFrom?.toString()?.replace(/['"]/g, "") || "",
          effectiveTo: row.effectiveTo?.toString()?.replace(/['"]/g, "") || "",
        };
        const isHistorical = isHistoricalRecord(cleanRow);
        return {
          ...cleanRow,
          _isHistorical: isHistorical,
          disabled: isHistorical, // 添加disabled属性，用于禁用历史记录
        };
      });
      totalItems.value = response.total || 0;
    } else {
      tableData.value = [];
      totalItems.value = 0;
    }

    // 清除选择
    customTableRef.value?.clearSelection();

    // 查询后首行选中
    setTimeout(() => {
      firstRowHighLight();
    }, 100);
  } catch (error) {
    console.error("搜索失败:", error);
    ElMessage.error("搜索失败");
  } finally {
    loading.value = false;
  }
};

// 处理重置
const handleReset = () => {
  console.log("重置搜索");
  // 重置所有条件和状态
  queryFormParams.value.searchValue = "";
  queryFormParams.value.showHistory = false;
  currentPage.value = 1;
  updateRows.value = [];
  isAddMode.value = false;

  // 清除选择
  if (customTableRef.value) {
    customTableRef.value.clearSelection();
  }

  // 重新加载数据
  loadData();
};

// 处理刷新
const handleRefresh = async () => {
  console.log("刷新数据");
  // 不清空查询条件，只清空新增和选择状态
  updateRows.value = [];
  isAddMode.value = false;

  // 清除选择
  if (customTableRef.value) {
    customTableRef.value.clearSelection();
  }

  // 使用当前搜索条件进行查询
  await handleSearch(queryFormParams.value.searchValue);

  setTimeout(() => {
    // 初始化时加载第一条数据作为默认详情数据
    firstRowHighLight();
  }, 200);
};

// 处理表格单元格点击
const handleCellClick = (row, column) => {
  console.log("点击单元格", row, column);
};

// 处理单元格编辑更新
const handleCellUpdate = async (updateData) => {
  // 获取更新数据
  const { row, prop, newValue } = updateData;

  // 如果是历史记录，不允许编辑
  if (row.disabled || isHistoricalRecord(row)) {
    ElMessage.warning("历史版本数据不允许修改");
    return;
  }

  // C. 有效期禁止更新校验 - 当行班制有效期始（隐）的值早于当前系统日期，不允许更新班制有效期始字段的值
  if (prop === "effectiveFrom") {
    const nowDay = getNowDayFormatted();
    // 检查effectiveFromHide是否存在且早于当前日期
    if (row.effectiveFromHide && Number(row.effectiveFromHide) < nowDay) {
      ElMessage.warning("该班制有效期始，不允许更新！");
      return;
    }

    // 检查是否将日期改为早于当前系统日期
    if (Number(newValue) <= nowDay) {
      ElMessage.warning("班制有效期始不能早于或等于当前系统日期！");
      return;
    }
  }

  // 检查是否为空值
  if (!newValue && prop !== "remark") {
    ElMessage.warning(
      `${columns.value.find((col) => col.prop === prop).label}不可为空`
    );
    return;
  }

  // A. 格式校验
  let errCount = 0;
  if ("effectiveFrom" === prop) {
    if (!validYYYYMMDD(newValue)) {
      errCount++;
      ElMessage.warning("班制有效期始格式错误 格式必须 YYYYMMDD");
      return;
    }
  }

  if ("effectiveTo" === prop) {
    if (!validYYYYMMDD(newValue)) {
      errCount++;
      ElMessage.warning("班制有效期至格式错误 格式必须 YYYYMMDD");
      return;
    }
  }

  if (
    "startTime" === prop ||
    "endTime" === prop ||
    "dispatchStart" === prop ||
    "dispatchEnd" === prop
  ) {
    if (!validHHMM(newValue)) {
      errCount++;
      ElMessage.warning(
        `${
          columns.value.find((col) => col.prop === prop).label
        }格式错误 格式必须 hhmm`
      );
      return;
    }
  }

  // B. 时间先后合理性校验
  if ("effectiveFrom" === prop || "effectiveTo" === prop) {
    const effectiveFrom =
      prop === "effectiveFrom" ? Number(newValue) : Number(row.effectiveFrom);
    const effectiveTo =
      prop === "effectiveTo" ? Number(newValue) : Number(row.effectiveTo);
    if (effectiveTo <= effectiveFrom) {
      ElMessage.warning("班制有效期至必须晚于有效期始");
      return;
    }
  }

  if (
    "startTime" === prop ||
    "endTime" === prop ||
    "dispatchStart" === prop ||
    "dispatchEnd" === prop
  ) {
    const startTime =
      prop === "startTime" ? Number(newValue) : Number(row.startTime);
    const endTime = prop === "endTime" ? Number(newValue) : Number(row.endTime);
    const dispatchStart =
      prop === "dispatchStart" ? Number(newValue) : Number(row.dispatchStart);
    const dispatchEnd =
      prop === "dispatchEnd" ? Number(newValue) : Number(row.dispatchEnd);

    // 上班时间相关校验
    if (prop === "startTime") {
      if (startTime >= endTime) {
        ElMessage.warning("上班时间必须早于下班时间");
        return;
      }
      if (startTime < dispatchStart) {
        ElMessage.warning("上班时间必须晚于或等于派工开始时间");
        return;
      }
    }

    // 下班时间相关校验
    if (prop === "endTime") {
      if (endTime <= startTime) {
        ElMessage.warning("下班时间必须晚于上班时间");
        return;
      }
      if (endTime > dispatchEnd) {
        ElMessage.warning("下班时间必须早于或等于派工截止时间");
        return;
      }
    }

    // 派工开始时间相关校验
    if (prop === "dispatchStart") {
      if (dispatchStart >= dispatchEnd) {
        ElMessage.warning("派工开始时间必须早于派工截止时间");
        return;
      }
      if (dispatchStart > startTime) {
        ElMessage.warning("派工开始时间必须早于或等于上班时间");
        return;
      }
    }

    // 派工截止时间相关校验
    if (prop === "dispatchEnd") {
      if (dispatchEnd <= dispatchStart) {
        ElMessage.warning("派工截止时间必须晚于派工开始时间");
        return;
      }
      if (dispatchEnd < endTime) {
        ElMessage.warning("派工截止时间必须晚于或等于下班时间");
        return;
      }
    }
  }

  if (errCount > 0) {
    return;
  }

  // 先更新本地数据
  row[prop] = newValue;

  // 如果更新的是effectiveFrom，同时更新effectiveFromHide
  if (prop === "effectiveFrom") {
    row.effectiveFromHide = newValue;
  }

  // 如果是新增模式，需要特殊处理
  if (isAddMode.value) {
    // 找到对应的另一条记录
    const pairedRow = tableData.value.find(
      (item) =>
        item.effectiveFrom === row.effectiveFrom &&
        item.shiftTypeName !== row.shiftTypeName
    );

    // 如果是修改effectiveFrom或effectiveTo，需要同步更新配对记录
    if ((prop === "effectiveFrom" || prop === "effectiveTo") && pairedRow) {
      pairedRow[prop] = newValue;
      // 同步更新effectiveFromHide
      if (prop === "effectiveFrom") {
        pairedRow.effectiveFromHide = newValue;
      }
    }

    // 更新或添加当前记录到updateRows
    const currentIndex = updateRows.value.findIndex(
      (item) =>
        item.effectiveFrom === row.effectiveFrom &&
        item.shiftTypeName === row.shiftTypeName
    );

    if (currentIndex === -1) {
      updateRows.value.push({ ...row });
    } else {
      updateRows.value[currentIndex] = { ...row };
    }

    // 更新或添加配对记录到updateRows
    if (pairedRow) {
      const pairedIndex = updateRows.value.findIndex(
        (item) =>
          item.effectiveFrom === pairedRow.effectiveFrom &&
          item.shiftTypeName === pairedRow.shiftTypeName
      );

      if (pairedIndex === -1) {
        updateRows.value.push({ ...pairedRow });
      } else {
        updateRows.value[pairedIndex] = { ...pairedRow };
      }
    }
  } else {
    // 非新增模式的处理
    const index = updateRows.value.findIndex(
      (item) =>
        item.effectiveFrom === row.effectiveFrom &&
        item.shiftTypeName === row.shiftTypeName
    );

    if (index === -1) {
      updateRows.value.push({ ...row });
    } else {
      updateRows.value[index] = { ...row };
    }
  }

  // 自动保存
  await saveFunction();
};

const handleCurrentChange = (currentRow, oldCurrentRow) => {
  console.log("handleCurrentChange", currentRow, oldCurrentRow);

  if (currentRow) {
    // 提取关键数据并打印
    const {
      effectiveFrom,
      effectiveTo,
      shiftTypeName,
      startTime,
      endTime,
      _isHistorical,
    } = currentRow;
    console.log("当前行数据:", {
      effectiveFrom,
      effectiveTo,
      shiftTypeName,
      startTime,
      endTime,
      isHistorical: _isHistorical,
    });

    // 检查历史记录状态
    const nowDay = getNowDayFormatted();
    console.log("当前日期:", nowDay);
    console.log("有效期至:", Number(effectiveTo));
    console.log("是否历史记录:", Number(effectiveTo) < nowDay);
  }
};

// 第一行高亮
const firstRowHighLight = () => {
  if (customTableRef.value && tableData.value.length > 0) {
    customTableRef.value.setCurrentRow(tableData.value[0]);
  }
};

// 监听历史版本复选框变化
watch(
  () => queryFormParams.value.showHistory,
  (newValue) => {
    loading.value = true;
    updateRows.value = [];
    loadData();
  }
);
</script>

<style>
/* 全局样式，确保右侧图标容器不显示 */
.page-header .right-icons {
  display: none !important;
}

.page-header .search-section .right-icons {
  display: none !important;
}

.page-header .more-dropdown {
  display: none !important;
}
</style>

<style lang="scss">
.app-container {
  padding: 10px;
  background-color: #272f38;
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
}

.custom-table-container .context-menu {
  display: none !important;
}

// 历史记录样式
:deep(.el-table) {
  .el-table__row {
    &.historical-record,
    &.disabled-row {
      background-color: #f5f7fa !important;

      td {
        background-color: #f5f7fa !important;
        color: #909399 !important;
        cursor: not-allowed !important;
      }

      .el-input,
      .el-select {
        pointer-events: none;
        opacity: 0.8;
      }
    }
  }
}

// 顶部按钮间距
.icon-item {
  .el-button {
    margin-left: 10px;
  }

  .el-checkbox {
    margin-left: 20px;
  }
}

// 预置班次按钮样式
.preset-shift-btn {
  background-color: #3f444d !important;
  border-color: transparent !important;
  color: #ffffff !important;
  border-radius: 8px !important;
  box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
    -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
    2px 2px 4px 0px rgba(0, 0, 0, 0.75) !important;
  padding: 9px 20px !important;
  height: 36px !important;
  font-size: 14px !important;

  &:hover {
    background-color: #4a4f58 !important;
    border-color: transparent !important;
    color: #ffffff !important;
  }

  &:active {
    background-color: #333a44 !important;
    box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.15) inset,
      -1px -1px 4px 0px rgba(59, 68, 81, 0.5),
      1px 1px 2px 0px rgba(0, 0, 0, 0.5) !important;
  }
}
</style>
