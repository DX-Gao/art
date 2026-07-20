<template>
  <div class="log-container">
    <page-header
      :has-selected="tableSelections.length > 0"
      :disabledIcons="{
        add: true,
        delete: true,
        searchBtn: false,
      }"
      @search="handleSearch"
      @reset="handleReset"
      @action="handleAction"
      @icon-click="handleIconClick"
      :show-import="true"
      :show-export="true"
      :showHighIcon="true"
    >
      <!-- <template #extra-buttons>
        <div class="icon-item" @click="handleRefresh">
          <el-icon><refresh /></el-icon>
        </div>
      </template> -->
      <!-- <template #after-search-button>
        <div style="margin: 0 5px" class="icon-item" @click="openSearch">
          <el-icon><refresh /></el-icon>
        </div>
      </template> -->
    </page-header>

    <!-- 添加栅栏布局容器 -->
    <div class="grid-layout" :class="{ 'hide-right': !showDetailPanel }">
      <!-- 左侧表格 -->
      <div class="left-panel">
        <!-- <custom-table
          :data="tableData"
          :columns="columns"
          :loading="loading"
          :show-selection="true"
          :height="tableHeight"
          :enable-dropdown-history="true"
          @selection-change="handleSelectionChange"
          @view="handleView"
          @edit="handleEdit"
          @load-more="loadMoreData"
          @column-change="handleColumnChange"
          @row-click="handleRowClick"
          @row-insert-above="handleInsertRowAbove"
          @row-insert-below="handleInsertRowBelow"
          ref="customTableRef"
        /> -->
        <CustomTable
          ref="dataListRef"
          :table-key="tableKey"
          :data="tableData"
          :columns="columns"
          :loading="loadingMore"
          :loadMoreData="true"
          :show-search-icons="showSearchIcons"
          style="width: 100%; height: 100%"
          @row-click="handleRowClick"
          @load-more="handleLoadMore"
          @column-order-change="columnsChange"
        >
        </CustomTable>
      </div>

      <!-- 右侧详情面板 -->
      <!-- <div class="right-panel"> -->
      <!-- <detail-panel
          :title="currentItem ? $t('test.detail') : '新增数据'"
          :loading="detailLoading"
          :form-model="detailForm"
          :form-rules="formRules"
          :fields="formFields"
          :save-loading="saveLoading"
          :show-action-buttons="false"
          :show-panel="showDetailPanel"
          @save="handleSaveDetail"
          @cancel="handleCancelEdit"
          @toggle="toggleDetailPanel"
        /> -->
      <!-- </div> -->
    </div>

    <!-- 进度条组件 -->
    <progress-bar ref="progressBarRef" @complete="onProgressComplete" />
    <div class="log">
      <AdvancedSearch
        :data="searchData"
        :showDialog="showDialog"
        @handleClose="handleClose"
        @handleSearch="advancedSearch"
        @getCondiName="getCondiName"
        :searchkey="tableKey"
        :options="options"
      ></AdvancedSearch>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, reactive } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import { Refresh } from "@element-plus/icons-vue";
import PageHeader from "@/components/PageHeader/index.vue";
import CustomTable from "@/components/CustomTableE/index.vue";
import AdvancedSearch from "@/components/AdvancedSearch/index.vue";
// import CustomTable from "/src/views/taskExecution/reportingWorkInspection/CustomTable.vue";
import ProgressBar from "@/components/ProgressBar/index.vue";
import printHtml from "@/utils/print.js";
import {
  getColumnList,
  getCondiNameList,
  getColumnTestList,
} from "@/api/demo.js";
import { reverseQueryCondition } from "@/components/AdvancedSearch/index.js";
import { useI18n } from "vue-i18n";
const { t } = useI18n();

// 表格高度，动态计算
const tableHeight = computed(() => {
  return window.innerHeight - 200 + "px";
});

const tableKey = ref("operationLog");
const options = ref([]);

// 是否显示详情面板
const showDetailPanel = ref(true);

// 详情面板加载状态
const detailLoading = ref(false);

// 保存按钮加载状态
const saveLoading = ref(false);

// 是否显搜索列
const showSearchIcons = ref(true);

// 当前选中项
const currentItem = ref(null);

// 详情表单数据
const detailForm = reactive({
  id: "",
  name: "",
  desc: "",
  createTime: "",
});

// 表单验证规则
const formRules = {
  name: [
    { required: true, message: "请输入名称", trigger: "blur" },
    { max: 50, message: "长度不能超过50个字符", trigger: "blur" },
  ],
  desc: [{ max: 200, message: "长度不能超过200个字符", trigger: "blur" }],
};

// 表单字段配置
const formFields = [
  {
    label: "ID",
    prop: "id",
    type: "input",
    disabled: true,
  },
  {
    label: t("test.name"),
    prop: "name",
    type: "input",
    placeholder: "请输入名称",
  },
  {
    label: t("test.description"),
    prop: "desc",
    type: "textarea",
    rows: 4,
    placeholder: "请输入描述",
  },
  {
    label: t("test.createTime"),
    prop: "createTime",
    type: "input",
    disabled: true,
  },
];

// 进度条引用
const progressBarRef = ref(null);

// 进度条完成回调
const onProgressComplete = () => {
  console.log("进度条加载完成");
};

// 表格列定义
const columns = ref([
  // { prop: "id", label: "ID", width: 100, align: "center" },
  // {
  //   prop: "name",
  //   label: t("test.name"),
  //   align: "left",
  //   sortable: true,
  //   filterable: true,
  //   editable: true,
  //   contentMode: "wrap",
  // },
  // {
  //   prop: "desc",
  //   label: t("test.description"),
  //   align: "left",
  //   editable: true,
  //   contentMode: "ellipsis",
  // },
  // {
  //   prop: "createTime",
  //   label: t("test.createTime"),
  //   width: 180,
  //   align: "center",
  //   contentMode: "shrink",
  // },
  // {
  //   type: "action",
  //   label: t("common.operation"),
  //   width: 200,
  //   align: "center",
  //   fixed: "right",
  //   showView: true,
  //   showEdit: true,
  // },
  // {
  //   prop: "status",
  //   label: t("common.status"),
  //   width: 180,
  //   align: "center",
  //   slot: "status",
  // },
]);

// 表格数据
const tableData = ref([
  {
    id: 1,
    BILL_NO: "示例数据1",
    ORDER_NO: "这是一条示例数据",
    PRODUCT_NAME: "2023-01-01 12:00:00",
    STRUCTURE: "2STRUCTURE",
    CONTAINER_TYPE: "2CONTAINER_TYPE",
    CONTAINER_NUMBER: "CONTAINER_NUMBER",
    PROGRESS: "PROGRESS",
  },
  {
    id: 2,
    BILL_NO: "示例数据1",
    ORDER_NO: "这是一条示例数据",
    PRODUCT_NAME: "2023-01-01 12:00:00",
    STRUCTURE: "2STRUCTURE",
    CONTAINER_TYPE: "2CONTAINER_TYPE",
    CONTAINER_NUMBER: "CONTAINER_NUMBER",
    PROGRESS: "PROGRESS",
  },
  {
    id: 3,
    BILL_NO: "示例数据1",
    ORDER_NO: "这是一条示例数据",
    PRODUCT_NAME: "2023-01-01 12:00:00",
    STRUCTURE: "2STRUCTURE",
    CONTAINER_TYPE: "2CONTAINER_TYPE",
    CONTAINER_NUMBER: "CONTAINER_NUMBER",
    PROGRESS: "PROGRESS",
  },
  // 新增的数据行
  {
    id: 4,
    BILL_NO: "示例数据1",
    ORDER_NO: "这是一条示例数据",
    PRODUCT_NAME: "2023-01-01 12:00:00",
    STRUCTURE: "2STRUCTURE",
    CONTAINER_TYPE: "2CONTAINER_TYPE",
    CONTAINER_NUMBER: "CONTAINER_NUMBER",
    PROGRESS: "PROGRESS",
  },
]);

// 加载状态
const loading = ref(false);
// 表格选中项
const tableSelections = ref([]);

// 表格引用
const customTableRef = ref(null);

// 当前页码
const currentPage = ref(1);

// 总数据条数（模拟）
const totalItems = ref(20);

const showDialog = ref(false);

// 高级搜索框数据
const searchData = ref([]);
// const searchData1 = ref([
//   {
//     priority: "",
//     name: "令号",
//     label: "ORDER_NO",
//     value: "",
//     order: "",
//     type: "input",
//     option: [],
//   },
//   {
//     priority: "",
//     name: "容器位号",
//     label: "CONTAINER_NUMBER",
//     value: "",
//     order: "",
//     type: "input",
//     option: [],
//   },
//   {
//     priority: "",
//     name: "体系",
//     label: "STRUCTURE",
//     value: "",
//     order: "",
//     type: "input",
//     option: [],
//   },
//   {
//     priority: "",
//     name: "图号",
//     label: "BILL_NO",
//     value: "",
//     order: "",
//     type: "input", // select input 查询值类型
//     option: [
//       // { name: "开工", value: "1" },
//       // { name: "报工", value: "2" },
//       // { name: "完工", value: "3" },
//       // { name: "关闭", value: "4" },
//     ],
//   },
//   {
//     priority: "",
//     name: "产品名称",
//     label: "PRODUCT_NAME",
//     value: "",
//     order: "",
//     type: "input",
//     option: [],
//   },
//   {
//     priority: "",
//     name: "容器类别",
//     label: "CONTAINER_TYPE",
//     value: "",
//     order: "",
//     type: "input",
//     option: [],
//   },
//   {
//     priority: "",
//     name: "进度",
//     label: "PROGRESS",
//     value: "",
//     order: "",
//     type: "input",
//     option: [],
//   },
// ]);

// 模拟生成表格数据
const generateMoreData = (count = 5, startIndex = 3) => {
  const result = [];

  for (let i = 0; i < count; i++) {
    const index = startIndex + i;
    result.push({
      id: index + 1,
      BILL_NO: "示例数据1",
      ORDER_NO: "这是一条示例数据",
      PRODUCT_NAME: "2023-01-01 12:00:00",
      STRUCTURE: "2STRUCTURE",
      CONTAINER_TYPE: "2CONTAINER_TYPE",
      CONTAINER_NUMBER: "CONTAINER_NUMBER",
      PROGRESS: "PROGRESS",
    });
  }

  return result;
};

const getCondiName = () => {
  const data = {
    billName: tableKey.value,
  };
  getCondiNameList(data).then((res) => {
    if (res.code === 200) {
      options.value = res.data;
      // console.log(options.value.columnCondi, searchData.value, "1111");
      // reverseQueryCondition(options.value.columnCondi, searchData.value);
    }
    // console.log(props.options, "搜索框下拉数组");
  });
};
// getCondiName();

// 获取表格列
const getColumns = async () => {
  const data = {
    billName: tableKey.value,
  };
  const res = await getColumnList(data);
  if (res.code == 200) {
    columns.value = res.data;
    generateSearchDataFromColumns(res.data);
  }
};

// 根据列数据生成搜索配置
const generateSearchDataFromColumns = (columnsData) => {
  const newSearchData = [];

  // 遍历配置中的字段
  columnsData.forEach((configItem, index) => {
    // 在获取的列数据中查找匹配的列
    // const matchedColumn = columnsData.find(column => column.prop === configItem.label);

    // if (matchedColumn) {
    // 构造搜索项
    newSearchData.push({
      priority: "",
      name: configItem.columnName, // 使用列定义中的label
      label: configItem.columnCode,
      value: "",
      order: index === 0 ? "asc" : "",
      type: "input",
      option: [],
      fieldCode: configItem.fieldCode,
    });
    // }
  });

  searchData.value = newSearchData;
};
// 处理表格选择变化
const handleSelectionChange = (selection) => {
  tableSelections.value = selection;
};

// 处理在行上方插入行
const handleInsertRowAbove = (row) => {
  // 启动进度条
  progressBarRef.value?.start();

  // 找到当前行的索引
  const index = tableData.value.findIndex((item) => item.id === row.id);
  if (index === -1) {
    ElMessage.error("找不到目标行");
    progressBarRef.value?.complete();
    return;
  }

  // 生成新行数据
  const newId =
    tableData.value.length > 0
      ? Math.max(...tableData.value.map((item) => item.id)) + 1
      : 1;
  const newItem = {
    id: newId,
    name: "新插入的行",
    desc: "这是一条通过在上方插入功能添加的数据",
    createTime: new Date().toLocaleString(),
  };

  // 在指定位置插入新行
  tableData.value.splice(index, 0, newItem);

  // 显示成功消息
  ElMessage.success("成功在上方插入新行");
  progressBarRef.value?.complete();

  // 选中新插入的行
  setTimeout(() => {
    if (customTableRef.value) {
      customTableRef.value.setCurrentRow(newItem);
    }
  }, 100);
};

// 处理在行下方插入行
const handleInsertRowBelow = (row) => {
  // 启动进度条
  progressBarRef.value?.start();

  // 找到当前行的索引
  const index = tableData.value.findIndex((item) => item.id === row.id);
  if (index === -1) {
    ElMessage.error("找不到目标行");
    progressBarRef.value?.complete();
    return;
  }

  // 生成新行数据
  const newId =
    tableData.value.length > 0
      ? Math.max(...tableData.value.map((item) => item.id)) + 1
      : 1;
  const newItem = {
    id: newId,
    name: "新插入的行",
    desc: "这是一条通过在下方插入功能添加的数据",
    createTime: new Date().toLocaleString(),
  };

  // 在指定位置插入新行
  tableData.value.splice(index + 1, 0, newItem);

  // 显示成功消息
  ElMessage.success("成功在下方插入新行");
  progressBarRef.value?.complete();

  // 选中新插入的行
  setTimeout(() => {
    if (customTableRef.value) {
      customTableRef.value.setCurrentRow(newItem);
    }
  }, 100);
};

// 切换详情面板显示/隐藏
const toggleDetailPanel = () => {
  console.log("点击切换详情面板按钮，当前状态:", showDetailPanel.value);
  showDetailPanel.value = !showDetailPanel.value;
  console.log("切换后详情面板状态:", showDetailPanel.value);
};

// 处理行点击
const handleRowClick = (row) => {
  // 打开详情面板
  showDetailPanel.value = true;

  // 设置当前选中项
  currentItem.value = row;

  // 加载详情数据
  loadItemDetail(row);
};

// 加载详情数据
const loadItemDetail = (item) => {
  if (!item) {
    console.error("loadItemDetail: 没有提供数据项");
    return;
  }

  console.log("加载详情数据:", item);
  detailLoading.value = true;
  progressBarRef.value?.start();

  // 模拟API请求
  setTimeout(() => {
    // 填充表单数据
    Object.keys(detailForm).forEach((key) => {
      detailForm[key] = item[key] || "";
    });

    console.log("详情表单数据加载完成:", detailForm);
    detailLoading.value = false;
    progressBarRef.value?.complete();
  }, 500);
};

// 处理保存详情
const handleSaveDetail = () => {
  saveLoading.value = true;
  progressBarRef.value.start();

  // 模拟API请求
  setTimeout(() => {
    // 如果有ID，则是编辑
    if (detailForm.id) {
      // 更新表格数据
      const index = tableData.value.findIndex(
        (item) => item.id === detailForm.id
      );
      if (index !== -1) {
        tableData.value[index] = { ...tableData.value[index], ...detailForm };
      }
      ElMessage.success("修改成功");
    } else {
      // 否则是新增
      const newId =
        tableData.value.length > 0
          ? Math.max(...tableData.value.map((item) => item.id)) + 1
          : 1;
      const newItem = {
        ...detailForm,
        id: newId,
        createTime: new Date().toLocaleString(),
      };
      tableData.value.unshift(newItem);
      ElMessage.success("新增成功");
    }

    // 重置状态
    saveLoading.value = false;
    showDetailPanel.value = false;
    progressBarRef.value.complete();
  }, 800);
};

// 处理取消编辑
const handleCancelEdit = () => {
  showDetailPanel.value = false;
  currentItem.value = null;

  // 清空表单
  Object.keys(detailForm).forEach((key) => {
    detailForm[key] = "";
  });
};

// 处理查看操作
const handleView = (row) => {
  progressBarRef.value.start();
  ElMessage.success(`查看ID为${row.id}的数据`);

  // 打开详情面板
  showDetailPanel.value = true;

  // 设置当前选中项
  currentItem.value = row;

  // 加载详情数据
  loadItemDetail(row);

  setTimeout(() => {
    progressBarRef.value.complete();
  }, 500);
};

// 处理编辑操作
const handleEdit = (row) => {
  progressBarRef.value.start();
  ElMessage.success(`编辑ID为${row.id}的数据`);

  // 打开详情面板
  showDetailPanel.value = true;

  // 设置当前选中项
  currentItem.value = row;

  // 加载详情数据
  loadItemDetail(row);

  setTimeout(() => {
    progressBarRef.value.complete();
  }, 1000);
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

  // 启动进度条
  progressBarRef.value.start();

  // 模拟API请求
  setTimeout(() => {
    const newData = generateMoreData(5, tableData.value.length);
    tableData.value = [...tableData.value, ...newData];
    loading.value = false;

    // 完成进度条
    progressBarRef.value.complete();
  }, 800);
};

// 处理左侧图标点击
const handleIconClick = (icon) => {
  console.log("点击图标:", icon);

  progressBarRef.value.start();

  setTimeout(() => {
    switch (icon) {
      case "add":
        // 打开详情面板，进入新增模式
        showDetailPanel.value = true;
        currentItem.value = null;

        // 清空表单
        Object.keys(detailForm).forEach((key) => {
          detailForm[key] = "";
        });

        ElMessage.info("添加模式");
        break;
      case "delete":
        if (tableSelections.value.length === 0) {
          ElMessage.warning("请至少选择一条记录");
          progressBarRef.value.complete();
          return;
        }

        ElMessageBox.confirm(
          `是否确认删除选中的 ${tableSelections.value.length} 条数据?`,
          "警告",
          {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning",
          }
        )
          .then(() => {
            // 模拟删除操作
            const ids = tableSelections.value.map((item) => item.id);
            tableData.value = tableData.value.filter(
              (item) => !ids.includes(item.id)
            );

            // 如果当前详情面板显示的是被删除的项，则关闭详情面板
            if (currentItem.value && ids.includes(currentItem.value.id)) {
              showDetailPanel.value = false;
              currentItem.value = null;
            }

            ElMessage.success("删除成功");
            progressBarRef.value.complete();
          })
          .catch(() => {
            progressBarRef.value.complete();
          });
        break;
      case "file":
        ElMessage.info("文件模式");
        break;
      case "search":
        ElMessage.info("搜索模式");
        break;
      case "print":
        if (customTableRef.value && customTableRef.value.$el) {
          const tableHtml = customTableRef.value.$el.outerHTML;
          printHtml(tableHtml);
          ElMessage.success("正在准备打印预览");
        } else {
          ElMessage.error("无法获取表格内容进行打印");
        }
        break;
      case "high":
        // ElMessage.info("搜索模式");
        openSearch();
        break;
      default:
        ElMessage.info(`切换到${icon}模式`);
    }
    progressBarRef.value.complete();
  }, 1000);
};

// 处理搜索
const handleSearch = (searchValue) => {
  console.log("搜索内容:", searchValue);
  loading.value = true;

  // 启动进度条
  progressBarRef.value.start();

  // 模拟API请求
  setTimeout(() => {
    // 假设这是过滤后的数据
    if (searchValue) {
      tableData.value = tableData.value.filter(
        (item) =>
          item.name.includes(searchValue) || item.desc.includes(searchValue)
      );
    }
    loading.value = false;

    // 完成进度条
    progressBarRef.value.complete();
  }, 500);
};

// 处理重置
const handleReset = () => {
  console.log("重置搜索");

  // 启动进度条
  progressBarRef.value.start();

  // 重置数据为初始状态
  setTimeout(() => {
    tableData.value = [
      {
        id: 1,
        BILL_NO: "示例数据1",
        ORDER_NO: "这是一条示例数据",
        PRODUCT_NAME: "2023-01-01 12:00:00",
        STRUCTURE: "2STRUCTURE",
        CONTAINER_TYPE: "2CONTAINER_TYPE",
        CONTAINER_NUMBER: "CONTAINER_NUMBER",
        PROGRESS: "PROGRESS",
      },
      {
        id: 2,
        BILL_NO: "示例数据1",
        ORDER_NO: "这是一条示例数据",
        PRODUCT_NAME: "2023-01-01 12:00:00",
        STRUCTURE: "2STRUCTURE",
        CONTAINER_TYPE: "2CONTAINER_TYPE",
        CONTAINER_NUMBER: "CONTAINER_NUMBER",
        PROGRESS: "PROGRESS",
      },
      {
        id: 3,
        BILL_NO: "示例数据1",
        ORDER_NO: "这是一条示例数据",
        PRODUCT_NAME: "2023-01-01 12:00:00",
        STRUCTURE: "2STRUCTURE",
        CONTAINER_TYPE: "2CONTAINER_TYPE",
        CONTAINER_NUMBER: "CONTAINER_NUMBER",
        PROGRESS: "PROGRESS",
      },
    ];

    // 清除选择
    if (customTableRef.value) {
      customTableRef.value.clearSelection();
    }

    // 关闭详情面板
    showDetailPanel.value = false;
    currentItem.value = null;

    // 完成进度条
    progressBarRef.value.complete();
  }, 500);
};

// 处理刷新
const handleRefresh = () => {
  console.log("刷新数据");
  loading.value = true;

  // 启动进度条
  progressBarRef.value.start();

  // 模拟API请求
  setTimeout(() => {
    handleReset();
    loading.value = false;
    ElMessage.success("数据已刷新");

    // 完成进度条
    progressBarRef.value.complete();
  }, 500);
};

// 处理操作按钮
const handleAction = (actionInfo) => {
  const { type, searchValue } = actionInfo;
  console.log("操作类型:", type, "搜索内容:", searchValue);

  // 启动进度条
  progressBarRef.value.start();

  setTimeout(() => {
    switch (type) {
      case "add":
        // 打开详情面板，进入新增模式
        showDetailPanel.value = true;
        currentItem.value = null;

        // 清空表单
        Object.keys(detailForm).forEach((key) => {
          detailForm[key] = "";
        });

        ElMessage.success("点击了新增按钮");
        progressBarRef.value.complete();
        break;
      case "edit":
        if (tableSelections.value.length !== 1) {
          ElMessage.warning("请选择一条记录进行修改");
          progressBarRef.value.complete();
          return;
        }

        // 打开详情面板
        showDetailPanel.value = true;

        // 设置当前选中项
        currentItem.value = tableSelections.value[0];

        // 加载详情数据
        loadItemDetail(tableSelections.value[0]);

        ElMessage.success(`正在修改ID为${tableSelections.value[0].id}的记录`);
        progressBarRef.value.complete();
        break;
      case "delete":
        if (tableSelections.value.length === 0) {
          ElMessage.warning("请至少选择一条记录");
          progressBarRef.value.complete();
          return;
        }
        ElMessageBox.confirm(
          `是否确认删除选中的 ${tableSelections.value.length} 条数据?`,
          "警告",
          {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning",
          }
        )
          .then(() => {
            // 模拟删除操作
            const ids = tableSelections.value.map((item) => item.id);
            tableData.value = tableData.value.filter(
              (item) => !ids.includes(item.id)
            );

            // 如果当前详情面板显示的是被删除的项，则关闭详情面板
            if (currentItem.value && ids.includes(currentItem.value.id)) {
              showDetailPanel.value = false;
              currentItem.value = null;
            }

            ElMessage.success("删除成功");
            progressBarRef.value.complete();
          })
          .catch(() => {
            progressBarRef.value.complete();
          });
        break;
      case "import":
        ElMessage.success("点击了导入按钮");
        progressBarRef.value.complete();
        break;
      case "export":
        ElMessage.success("点击了导出按钮");
        progressBarRef.value.complete();
        break;
      default:
        progressBarRef.value.complete();
        break;
    }
  }, 300);
};

// 添加一个标志来防止无限循环
let isHandlingColumnsChange = false;

// 处理列顺序变化
const handleColumnsChange = (newColumns) => {
  // 防止无限循环
  if (isHandlingColumnsChange) return;

  console.log("接收到新的列配置:", newColumns);

  // 确保 newColumns 是有效数组
  if (!newColumns || !Array.isArray(newColumns)) {
    console.warn("无效的列配置数据");
    return;
  }

  try {
    isHandlingColumnsChange = true;
    // 使用深拷贝避免引用问题
    // 比较新旧列配置，只有在真正不同时才更新
    const oldColumns = columns.value;
    const newColumnsStr = JSON.stringify(
      newColumns.map((col) => ({ prop: col.prop, label: col.label }))
    );
    const oldColumnsStr = JSON.stringify(
      oldColumns.map((col) => ({ prop: col.prop, label: col.label }))
    );

    if (newColumnsStr !== oldColumnsStr) {
      // 使用深拷贝避免引用问题
      const clonedColumns = JSON.parse(JSON.stringify(newColumns));
      columns.value = clonedColumns;
      console.log("更新后的列配置:", columns.value);
    } else {
      console.log("列配置无变化，跳过更新");
    }
  } catch (error) {
    console.error("处理列配置时出错:", error);
  } finally {
    // 在下一个事件循环重置标志
    setTimeout(() => {
      isHandlingColumnsChange = false;
    }, 0);
  }
};

// 列发生变化
const columnsChange = (newColumns) => {
  console.log(newColumns, searchData.value, "fffffff");
  // searchData.value = [];
  const newSearchData = [];
  if (newColumns && newColumns.length > 0) {
    newColumns.forEach((ele, index) => {
      searchData.value.forEach((item) => {
        console.log(ele.columnCode, item.label);
        if (ele.columnCode === item.label) {
          if (ele.columnOrderBy === 1) {
            item.order = "asc";
          } else {
            item.order = "";
          }
          newSearchData.push(item);
        }
      });
    });
  }
  searchData.value = newSearchData;
  console.log(searchData.value, "gggggggggg");
  // if (searchData.value.length > 0) {
  //   searchData.value.sort((a, b) => a.columnOrderBy - b.columnOrderBy);
  // }
  // console.log(searchData.value, "22222222222222222");
};

// 关闭高级组件弹框
const handleClose = () => {
  showDialog.value = false;
};

const highSearch = ref("");
// 高级搜索
const advancedSearch = async (data) => {
  console.log(searchData.value, "searchData.value");
  console.log(data, "拼装好的搜索语句");
  highSearch.value = data;
  const params = {
    billName: tableKey.value,
    // condiName: highSearch.value,
    columnCondi: highSearch.value,
  };
  const res = await getColumnTestList(params);
  if (res.code == 200) {
    tableData.value = res.data;
  }
};

// 获取列表数据
const getList = async () => {
  const params = {
    billName: tableKey.value,
    condiName: highSearch.value,
  };
  const res = await getColumnTestList(params);
  if (res.code == 200) {
    tableData.value = res.data;
  }
};

// 组件挂载时的初始化
onMounted(() => {
  // 初始化时详情面板为显示状态
  showDetailPanel.value = true;
  console.log("初始化详情面板状态:", showDetailPanel.value);
  // searchData.value = searchData1.value;
  getColumns();
  getCondiName();
  getList();
  // 初始化时加载第一条数据作为默认详情数据
  // if (tableData.value.length > 0) {
  //   currentItem.value = tableData.value[0];
  //   loadItemDetail(tableData.value[0]);
  // }
});

const openSearch = () => {
  showDialog.value = true;
};
</script>

<style lang="scss" scoped>
.log-container {
  padding-top: 10px !important;
  padding: 10px;
  height: calc(100vh - 123px);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  // background-color: #272f38;
  padding: 0px 10px 0px 10px;
  border-radius: 8px;
  // 栅栏布局容器
  .grid-layout {
    display: flex;
    flex: 1;
    min-height: 0; /* 确保flex子项可以缩小 */
    gap: 10px;
    position: relative;
    transition: all 0.3s ease;
    overflow: visible; /* 修改为visible确保图标可以超出容器 */

    /* 隐藏右侧面板时的样式 */
    &.hide-right {
      .right-panel {
        width: 0;
        max-width: 0;
        flex: 0 0 0;
        padding: 0;
        margin: 0;

        /* 但保持控制图标可见及可点击 */
        .grid-control-icon {
          opacity: 1;
          left: 0; /* 收起时移动到边缘 */
          width: 30px;
          pointer-events: all; /* 确保可以点击 */
          position: fixed; /* 使用固定定位 */
          right: 10px; /* 从右侧固定定位 */
          top: 50%; /* 垂直居中 */
          z-index: 10000; /* 确保在最顶层 */
        }
      }

      .left-panel {
        flex: 1;
        width: 100%;
      }
    }

    /* 左侧面板 */
    .left-panel {
      flex: 1; /* 当右侧隐藏时占据所有空间 */
      transition: all 0.3s ease;
      min-height: 0; /* 确保flex子项可以缩小 */
      overflow: hidden; /* 防止内容溢出 */
    }

    /* 右侧面板 */
    .right-panel {
      flex: 0 0 33%; /* 初始占比，显示时的宽度 */
      max-width: 33%;
      padding: 0 10px;
      transition: all 0.3s ease;
      min-height: 0; /* 确保flex子项可以缩小 */
      overflow: visible; /* 修改为visible确保图标可以超出容器 */
      position: relative; /* 确保控制图标位置正确 */
    }
  }

  /* 右侧面板隐藏时的图标样式 */
  .grid-layout.hide-right + .grid-control-icon {
    right: 10px;
  }

  /* 隐藏PageHeader右侧图标区域 */
  :deep(.page-header .search-section .right-icons) {
    display: none !important;
  }
}

// 操作列样式
// :deep(.el-table) {
//   .el-table__fixed-right {
//     box-shadow: -4px 0 10px rgba(0, 0, 0, 0.2);
//     background-color: white;

//     .el-table__fixed-header-wrapper,
//     .el-table__fixed-body-wrapper {
//       background-color: white;
//     }

//     .el-table__cell {
//       color: #00558d;
//       background-color: white;
//     }
//   }
// }

// 确保表头和表格单元格宽度一致
// :deep(.el-table) {
//   .el-table__header-wrapper {
//     .el-table__header {
//       .el-table__cell {
//         background-color: #272f38;
//         color: #fff;
//       }
//     }
//   }

//   .el-table__body-wrapper {
//     .el-table__body {
//       .el-table__cell {
//         background-color: #272f38;
//         color: #fff;
//       }
//     }
//   }

//   // 确保列宽度正确
//   .el-table__header .el-table__cell[data-column-key="id"],
//   .el-table__body .el-table__cell[data-column-key="id"] {
//     width: 200px !important;
//   }

//   .el-table__header .el-table__cell[data-column-key="createTime"],
//   .el-table__body .el-table__cell[data-column-key="createTime"] {
//     width: 180px !important;
//   }
// }

// 确保固定列宽度正确
// :deep(.el-table__fixed-right) {
//   width: 130px !important;

//   .el-table__fixed-header-wrapper,
//   .el-table__fixed-body-wrapper {
//     width: 130px !important;
//   }
// }
</style>
