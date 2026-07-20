<template>
  <div class="app-container">
    <!--面试-->
    <!-- <div class="line-test">
      <div class="left">
        <div
          v-for="m in testList"
          :key="m.id"
          @click="changeColor(m.id)"
          :class="isActive == m.id ? 'block' : 'block unactive'"
        >
          <div class="text">{{ m.value }}</div>
        </div>
      </div>
      <div class="right">
        <div class="text1">总定额:120</div>
        <div class="text1">
          已领:
          <div class="green">40</div>
        </div>
        <div class="text1">
          已领:
          <div class="green">80</div>
        </div>
      </div>
    </div> -->

    <div
      style="
        display: flex;
        align-items: start;
        background-color: #272f38;
        border-radius: 5px;
        box-shadow: 4px 0 10px 0 rgba(0, 8, 19, 0.35) inset,
          -4px 0 10px 0 rgba(0, 8, 19, 0.35) inset,
          2px 2px 10px 0 rgba(0, 18, 45, 0.35) inset,
          -2px -2px 10px 0 rgba(0, 18, 45, 0.35) inset;
      "
    >
      <div v-if="showStats" class="imageList">
        <div v-for="item of imageList" class="imageItem mt5 ml5">
          <div
            style="
              display: flex;
              border-radius: 8px;
              justify-content: space-between;
              align-items: center;
              color: #666666;
              padding: 6px 16px;
            "
            :style="{ background: item.color }"
          >
            <div class="img-list">
              <img :src="projectIcon" v-if="item.icon == '1'" class="icon" />
              <img :src="craftIcon" v-if="item.icon == '2'" class="icon" />
              <img :src="wpsIcon" v-if="item.icon == '3'" class="icon" />
              <img :src="welderIcon" v-if="item.icon == '4'" class="icon" />
              <img
                :src="certificationIcon"
                v-if="item.icon == '5'"
                class="icon"
              />
            </div>
            <div style="margin-left: 40px; text-align: center">
              <div style="font-size: 20px; color: #c0c0c0; font-weight: 500">
                {{ item.name }}
              </div>
              <div style="color: #fff">{{ item.value }}</div>
            </div>
          </div>
          <div
            style="
              display: flex;
              justify-content: space-around;
              font-size: 12px;
              margin-top: 5px;
            "
          >
            <span v-if="item.total !== '0'">今年：{{ item.total }}</span>
            <span>国标：{{ item.guo }}</span>
            <span>美标：{{ item.mei }}</span>
            <span>欧标：{{ item.ou }}</span>
            <span>船标：{{ item.chuan }}</span>
          </div>
        </div>
      </div>
      <div
        :style="{ width: showStats ? '80px' : '100%' }"
        class="toggle-header"
        @click="toggleStats"
      >
        <el-icon class="toggle-icon" :class="{ rotated: showStats }">
          <ArrowDown />
        </el-icon>
        <span class="toggle-text">{{ showStats ? "折叠" : "展开" }}</span>
      </div>
    </div>
    <!-- <page-header
      :show-import="true"
      :show-export="true"
      :has-selected="tableSelections.length > 0"
      :disabledIcons="{
        add: true,
        delete: true,
        export: true,
        file: true,
        searchBtn: false,
      }"
      @search="handleSearch"
      @reset="handleReset"
      @action="handleAction"
      @icon-click="handleIconClick"
    >
      <template #extra-buttons>
        <div class="icon-item" @click="handleRefresh">
          <el-icon><refresh /></el-icon>
        </div>
      </template>
      <template #after-search-button>
        <div style="margin: 0 5px" class="icon-item" @click="openSearch">
          <el-icon><refresh /></el-icon>
        </div>
      </template>
    </page-header> -->

    <div class="header-style mt5">
      <div style="display: flex; gap: 10px">
        <div class="btn-style" @click="addProject">新增</div>
        <div class="btn-style">刷新</div>
      </div>
      <!-- <div  style="color: red">项目管理/资质缺失/特殊焊材/备忘</div> -->
      <!-- <div class="trapezoid-breadcrumb">项目管理/资质缺失/特殊焊材/备忘</div>-->
      <div class="trapezoid-breadcrumb">
        <div
          v-for="item in breadcrumbList"
          class="breadcrumb-item"
          :class="{ active: activeTab === item.value }"
          @click="handleBreadcrumbClick(item)"
        >
          <div style="margin-top: 10px">
            {{ item.name }}
          </div>
        </div>
      </div>
      <div class="search">
        <el-input
          v-model="searchValue"
          :placeholder="searchPlaceholder"
          class="search-input"
          clearable
        >
          <template #suffix>
            <el-icon class="search-icon"><search /></el-icon>
          </template>
        </el-input>
      </div>
    </div>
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
        <div style="display: flex; height: calc(100%-180px)">
          <div style="width: 180px" class="mr5">
            <div class="card-box">
              <div class="list-container">
                <el-scrollbar>
                  <el-tree
                    @node-click="handleNodeClick"
                    :data="data"
                    :props="defaultProps"
                    :expand-on-click-node="false"
                    :filter-node-method="filterNode"
                    :default-expanded-keys="openTree"
                    node-key="id"
                    ref="tree"
                    class="filter-tree"
                  >
                    <template
                      class="custom-tree-node"
                      #default="{ node, data }"
                    >
                      <span>{{ node?.label || "" }}</span>
                    </template>
                  </el-tree>
                </el-scrollbar>
              </div>
            </div>
          </div>
          <CustomTable
            ref="dataListRef"
            :table-key="tableKey"
            :data="tableData"
            :columns="columns"
            :loading="loadingMore"
            :loadMoreData="true"
            :show-search-icons="showSearchIcons"
            style="width: calc(100%-180px); height: 100%"
            @row-click="handleRowClick"
            @load-more="handleLoadMore"
            @column-order-change="columnsChange"
          >
            <template #status="{ row }">
              <span
                v-if="row.status === '1'"
                style="
                  background-color: green;
                  padding: 4px;
                  border-radius: 4px;
                "
                >正常</span
              >
              <span
                v-if="row.status === '2'"
                style="
                  background-color: deepskyblue;
                  padding: 4px;
                  border-radius: 4px;
                "
                >暂停</span
              >
              <span
                v-if="row.status === '3'"
                style="
                  background-color: yellow;
                  padding: 4px;
                  border-radius: 4px;
                "
                >关闭</span
              >
            </template>
          </CustomTable>
        </div>

        <!-- <DraggableTable
          :data="tableData"
          :columns="columns"
          table-key="system-user-table"
          :show-drag-handle="false"
          :show-reset="true"
          @columns-change="handleColumnsChange"
        >
        </DraggableTable> -->
      </div>

      <!-- 右侧详情面板 -->
      <!-- <div class="right-panel">
        <detail-panel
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
        />
      </div> -->
    </div>
    <div class="bottom-style">
      <div class="btn-style">管理关注</div>
      <div class="list-style">
        <div>可视化</div>
        <div>PQR（10）</div>
        <div>WPS（10）</div>
        <div>焊工资质（10）</div>
        <div>焊材申购（5）</div>
        <div>焊材报检审核（5）</div>
        <div>NCR（5）</div>
      </div>
      <div style="width: 10%; text-align: right">
        <el-tooltip
          class="box-item"
          effect="light"
          placement="left"
          content="颜色说明"
        >
          <el-icon :size="20"><QuestionFilled /></el-icon>
        </el-tooltip>
      </div>
    </div>

    <!-- 进度条组件 -->
    <progress-bar ref="progressBarRef" @complete="onProgressComplete" />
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
</template>

<script setup>
import { ref, computed, onMounted, reactive } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import CustomTable from "@/components/CustomTableE/index.vue";
import AdvancedSearch from "@/components/AdvancedSearch/index.vue";
import ProgressBar from "@/components/ProgressBar/index.vue";
import printHtml from "@/utils/print.js";
// 导入SVG图标
import projectIcon from "@/assets/icons/icon/project.svg";
import certificationIcon from "@/assets/icons/icon/certification.svg";
import welderIcon from "@/assets/icons/icon/welder.svg";
import craftIcon from "@/assets/icons/icon/craft.svg";
import wpsIcon from "@/assets/icons/icon/wps.svg";
import {
  getColumnList,
  getCondiNameList,
  getColumnTestList,
} from "@/api/demo.js";
import { useI18n } from "vue-i18n";
import { useRoute, useRouter } from "vue-router";
const { t } = useI18n();

const route = useRoute();
const router = useRouter();

// 表格高度，动态计算
const tableHeight = computed(() => {
  return window.innerHeight - 200 + "px";
});

// 控制统计信息展开/折叠
const showStats = ref(true);

// 切换统计信息显示状态
const toggleStats = () => {
  showStats.value = !showStats.value;
};

const tableKey = ref("console");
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

// const unActiveClass = ref("");
const isActive = ref(1);
const testList = ref([
  { id: 1, value: "H10Mn2Φ4.0" },
  { id: 2, value: "ER50-Φ2.0" },
  { id: 3, value: "H641M9Φ3.5" },
]);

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

const imageList = ref([
  {
    name: "项目总数",
    value: "9400",
    icon: "1",
    color: "#3f444d",
    total: "1800",
    guo: "1200",
    mei: "300",
    ou: "100",
    chuan: "200",
  },
  {
    name: "工艺评定",
    value: "240",
    icon: "2",
    color: "#3f444d",
    total: "0",
    guo: "40",
    mei: "20",
    ou: "15",
    chuan: "5",
  },
  {
    name: "WPS",
    value: "1200",
    icon: "3",
    color: "#3f444d",
    total: "0",
    guo: "40",
    mei: "20",
    ou: "15",
    chuan: "5",
  },
  {
    name: "焊工数",
    value: "160",
    icon: "4",
    color: "#3f444d",
    total: "0",
    guo: "40",
    mei: "20",
    ou: "15",
    chuan: "5",
  },
  {
    name: "焊工资质",
    value: "1600",
    icon: "5",
    color: "#3f444d",
    total: "0",
    guo: "40",
    mei: "20",
    ou: "15",
    chuan: "5",
  },
]);

const openTree = ref([-1]);
// 业务数据
const data = [
  {
    label: "在制(66)",
    id: -1,
    children: [
      { label: "国标(40)", id: 1, deptId: 101 },
      { label: "美标(20)", id: 2, deptId: 102 },
      { label: "欧标(20)", id: 3, deptId: 103 },
      { label: "船标(20)", id: 4, deptId: 104 },
    ],
  },
  {
    label: "完工项目",
    id: -2,
    children: [
      { label: "国标(20)", id: 5, deptId: 201 },
      { label: "美标(10)", id: 6, deptId: 202 },
      { label: "欧标(20)", id: 7, deptId: 203 },
      { label: "船标(20)", id: 8, deptId: 204 },
    ],
  },
];

const activeTab = ref("1");
const breadcrumbList = ref([
  { name: "项目管理", value: "1" },
  { name: "资质缺失", value: "2" },
]);

const handleBreadcrumbClick = (item) => {
  activeTab.value = item.value;
};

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
const searchData1 = ref([
  {
    priority: "",
    name: "令号",
    label: "ORDER_NO",
    value: "",
    order: "",
    type: "input",
    option: [],
  },
  {
    priority: "",
    name: "容器位号",
    label: "CONTAINER_NUMBER",
    value: "",
    order: "",
    type: "input",
    option: [],
  },
  {
    priority: "",
    name: "体系",
    label: "STRUCTURE",
    value: "",
    order: "",
    type: "input",
    option: [],
  },
  {
    priority: "",
    name: "图号",
    label: "BILL_NO",
    value: "",
    order: "",
    type: "input", // select input 查询值类型
    option: [
      // { name: "开工", value: "1" },
      // { name: "报工", value: "2" },
      // { name: "完工", value: "3" },
      // { name: "关闭", value: "4" },
    ],
  },
  {
    priority: "",
    name: "产品名称",
    label: "PRODUCT_NAME",
    value: "",
    order: "",
    type: "input",
    option: [],
  },
  {
    priority: "",
    name: "容器类别",
    label: "CONTAINER_TYPE",
    value: "",
    order: "",
    type: "input",
    option: [],
  },
  {
    priority: "",
    name: "进度",
    label: "PROGRESS",
    value: "",
    order: "",
    type: "input",
    option: [],
  },
]);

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
    condiName: highSearch.value,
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

const addProject = () => {
  router.push({ path: "/soldering/project/busec/projectManagement" });
};

const changeColor = (id) => {
  // unActiveClass.value = "";
  isActive.value = id;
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
.app-container {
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
  .line-test {
    display: flex;
    justify-content: space-between;
    .left {
      display: flex;
      flex: 1;
      margin-right: 134px;
      .block {
        height: 57px;
        width: 134px;
        padding: 8px 24px;
        flex-direction: column;
        justify-content: center;
        align-items: flex-start;
        align-self: stretch;
        border-radius: 8px 0 0 8px;
        background: #469cd5;

        /* 激活状态 */
        box-shadow: 2px 2px 10px 0 rgba(0, 18, 45, 0.8) inset,
          -2px -2px 10px 0 rgba(225, 246, 255, 0.3) inset;
        .text {
          color: #272f38;
          font-family: "Alibaba PuHuiTi 3.0";
          font-size: 16px;
          font-style: normal;
          font-weight: 500;
          line-height: 24px; /* 150% */
          letter-spacing: 0.24px;
        }
      }
      .block2,
      .block3,
      .unactive {
        border-radius: 8px 0 0 0;
        background: #3f444d;
        box-shadow: -2px 2px 2px 0 rgba(255, 255, 255, 0.25) inset,
          -2px -2px 8.2px 0 rgba(59, 68, 81, 0.75),
          2px 2px 4px 0 rgba(0, 0, 0, 0.75);
        color: var(--Text-, var(--Color-7, #fcfefd));
        font-family: "Alibaba PuHuiTi 3.0";
        font-size: 18px;
        font-style: normal;
        font-weight: 500;
        line-height: normal;
        .text {
          color: white;
        }
      }
    }
    .right {
      display: flex;
      align-items: center;
      gap: 20px;
    }
  }
}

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
.imageList {
  width: calc(100% - 80px);
  display: flex;
  justify-content: space-between;
  gap: 20;
}
.imageItem {
  width: 19%;
  height: 90px;
}

.card-box {
  background-color: #272f38;
  border-radius: 12px;
  padding: 10px;
  margin-bottom: 10px;
  box-shadow: -2px -2px 10px 0px #00122d59 inset,
    2px 2px 10px 0px #00122d59 inset, -4px 0px 10px 0px #00081359 inset,
    4px 0px 10px 0px #00081359 inset;

  &.bottom-card {
    margin-bottom: 0;
  }

  .inner-card {
    background-color: #3f444d;
    height: 40px;
    border-radius: 8px;
    padding: 4px 6px 4px 6px;
    box-shadow: -2px -2px 10px 0px #00122d59 inset,
      2px 2px 10px 0px #00122d59 inset, -4px 0px 10px 0px #00081359 inset,
      4px 0px 10px 0px #00081359 inset;
    margin-bottom: 10px;

    .icon-container {
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 100%;

      .icon-item {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 30px;
        height: 30px;
        border-radius: 6px;
        cursor: pointer;
        transition: all 0.3s ease;

        img {
          width: 24px;
          height: 24px;
        }

        &:hover {
          background-color: rgba(255, 255, 255, 0.1);
        }

        &.active {
          background-color: rgba(248, 182, 45, 0.2);
          box-shadow: -1px -1px 4px 0px rgba(225, 246, 255, 0.3) inset,
            1px 1px 4px 0px rgba(0, 18, 45, 0.8) inset;
        }
      }
    }
  }

  .search-box-container {
    margin-bottom: 10px;

    .list-search {
      :deep(.el-input__wrapper) {
        background-color: #3f444d !important;
        box-shadow: none !important;
        border-radius: 6px !important;
        height: 30px !important;
        padding: 1px 11px !important;
      }
      :deep(.el-input__inner) {
        color: #ffffff !important;
        height: 28px !important;
        line-height: 28px !important;
        background-color: transparent !important;
        border: none !important;
        box-shadow: none !important;
        caret-color: #ffffff;

        &::placeholder {
          color: #a7abb1 !important;
        }
      }
    }
  }

  .list-container {
    .el-scrollbar {
      height: 100%;

      :deep(.el-scrollbar__bar) {
        opacity: 0.3;

        &:hover {
          opacity: 0.5;
        }
      }

      :deep(.el-scrollbar__bar.is-vertical) {
        width: 6px;
      }

      :deep(.el-scrollbar__thumb) {
        background-color: rgba(255, 255, 255, 0.5);
        border-radius: 3px;
      }
    }

    .filter-tree {
      background: transparent;

      :deep(.el-tree-node__content) {
        height: 40px;
        margin-bottom: 2px;
        padding-left: 10px !important;
        border-radius: 6px;
        font-family: PingFangSC-Semibold;
        font-size: 14px;
        font-weight: 700;
        line-height: 35px;
        color: #ffffff;
        // background: linear-gradient(
        //   180deg,
        //   #72727a 0%,
        //   #6b6b73 45%,
        //   #5d5d64 52%,
        //   #48494d 100%
        // );
        background-color: #3f444d;
        box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
          4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
          -4px -4px 10px 0px rgba(59, 68, 81, 0.5),
          6px 6px 10px 0px rgba(0, 0, 0, 0.5);
        // color: #ffffff;
        // box-shadow: inset 0px 1px 0px 0px rgba(255, 255, 255, 0.33);

        &:hover {
          filter: brightness(1.1);
        }
      }

      :deep(.el-tree-node.is-current > .el-tree-node__content) {
        background: #febf3b !important;
        color: #000000;
        font-weight: 500;
        box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
          -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
        // box-shadow: inset 0 2px 9px 4px #a55800;
        // color: #131415;
      }
    }
  }

  .menu-list {
    background: transparent;
    border: none;

    .list-item {
      background-color: #3f444d;
      color: #ffffff;
      border-radius: 8px;
      font-size: 14px;
      transition: all 0.3s ease;
      box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
        4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
        -4px -4px 10px 0px rgba(59, 68, 81, 0.5),
        6px 6px 10px 0px rgba(0, 0, 0, 0.5);

      // background-color: #3f444d;
      // color: #ffffff;
      // border-radius: 8px;
      // font-size: 14px;
      // transition: all 0.3s ease;
      // box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
      //   4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
      //   -4px -4px 10px 0px rgba(59, 68, 81, 0.5),
      //   6px 6px 10px 0px rgba(0, 0, 0, 0.5);
      height: 36px;
      margin-bottom: 4px;
      position: relative;

      &:hover {
        filter: brightness(1.1);
      }

      &.active {
        background-color: #febf3b;
        color: #000000;
        font-weight: 500;
        box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
          -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
        // background-color: #febf3b;
        // color: #000000;
        // font-weight: 500;
        // box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
        //   -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;

        .mana-opt::before {
          background: #000 !important;
        }
      }

      .mana-opt {
        display: block;
        padding: 0 15px;
        line-height: 36px;
        text-align: left;

        &::before {
          position: absolute;
          top: 16px;
          left: 25px;
          width: 5px;
          height: 5px;
          content: "";
          background-color: #fff;
          border-radius: 50%;
        }
      }
    }
  }
}
.bottom-style {
  height: 48px;
  padding: 6px;
  background-color: #3f444d;
  border-radius: 8px;
  box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
    4px 4px 18px 0px rgba(0, 0, 0, 0.75);
  margin-bottom: 6px;
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  .btn-style {
    background-color: #3f444d;
    border-color: transparent;
    color: #ffffff;
    margin-right: 8px;
    border-radius: 8px;
    box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
      -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
      2px 2px 4px 0px rgba(0, 0, 0, 0.75);
    padding: 6px 20px;
    height: 36px;
  }
  .list-style {
    margin-left: 10px;
    width: 80%;
    display: flex;
    gap: 10px;
    div {
      color: #60c5ff;
      // text-decoration: underline;
      border-bottom: 1px solid #60c5ff;
    }
  }
}
.header-style {
  height: 48px;
  padding: 6px;
  background-color: #3f444d;
  border-radius: 8px;
  box-shadow: -6px -6px 18px 0 rgba(59, 68, 81, 0.75),
    4px 4px 18px 0 rgba(0, 0, 0, 0.75);
  margin-bottom: 6px;
  display: flex;
  align-items: center;
  align-content: center;
  justify-content: space-between;
  .btn-style {
    background-color: #3f444d;
    border-color: transparent;
    color: #ffffff;
    // margin-right: 8px;
    border-radius: 8px;
    box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
      -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
      2px 2px 4px 0px rgba(0, 0, 0, 0.75);
    padding: 6px 20px;
    height: 36px;
  }
}

.toggle-header {
  display: flex;
  align-items: center;
  padding: 10px;
  cursor: pointer;
  user-select: none;
  justify-content: end;
  // position: fixed;
  // right: 10px;

  .toggle-icon {
    transition: transform 0.3s ease;
    margin-right: 10px;
    color: #ffffff;

    &.rotated {
      transform: rotate(180deg);
    }
  }

  .toggle-text {
    font-size: 16px;
    font-weight: 500;
    color: #ffffff;
  }
}
.search {
  width: 235px;
  :deep(.el-input__wrapper) {
    background-color: #ccd4db;
    border: none;
    border-radius: 8px;
    box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
      2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset;
    padding: 0 12px;
    height: 36px;
  }

  :deep(.el-input__inner) {
    color: #333333;
    height: 36px;
    font-size: 14px;

    &::placeholder {
      color: rgba(0, 0, 0, 0.4);
    }
  }

  :deep(.search-icon) {
    color: rgba(0, 0, 0, 0.5);
  }
}
/* 梯形面包屑样式 */
.trapezoid-breadcrumb {
  //   background-color: #eaeaea; /* 红色背景 */
  //   color: red;
  //   padding: 8px 20px;
  //   clip-path: polygon(10% 0%, 90% 0%, 100% 100%, 0% 100%); /* 梯形剪裁 */
  //   border: 2px solid #333333; /* 边框 */
  //   font-weight: 500;
  //   position: relative;
  //   display: flex;
  //   align-items: center;
  //   justify-content: center;
  //   min-width: 300px;
  display: flex;
  justify-content: center;
  align-items: center;
  align-content: center;
  .breadcrumb-item {
    width: 125px;
    height: 38px;
    // margin-top: 10px;
    // line-height: 38px;
    background-image: url("@/assets/tab/normal.png");
    text-align: center;
    font-family: "Alibaba PuHuiTi 3.0";
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    color: #fff;
    margin-top: 9px;
    &.active {
      background-image: url("@/assets/tab/active.png") !important;
      // fill: #272f38;
      // box-shadow: 4px 0 10px 0 rgba(0, 8, 19, 0.35) inset,
      //   -4px 0 10px 0 rgba(0, 8, 19, 0.35) inset,
      //   2px 2px 10px 0 rgba(0, 18, 45, 0.35) inset,
      //   -2px -2px 10px 0 rgba(0, 18, 45, 0.35) inset;
      filter: drop-shadow(-1px -3px 4px rgba(108, 255, 228, 0.25));
      color: #39cbdf;

      //   width: 125px;
      //   height: 38px;
      //   text-align: center;
    }
  }
}

.img-list {
  .icon {
    width: 36px;
    height: 36px;
  }
}
</style>
