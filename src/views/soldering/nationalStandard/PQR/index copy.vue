<template>
  <div class="dict-container">
    <!-- 使用栅栏布局组件 -->
    <GridLayout
      ref="gridLayoutRef"
      v-model:showRightPanel="showRightPanel"
      :showGridIcon="showGridIcon"
      :defaultRightPanelWidth="33"
      storageKey="dictDataRightPanelWidth"
      @panel-toggle="handlePanelToggle"
    >
      <!-- 左侧面板内容 -->
      <template #left-panel>
        <!-- 页面头部 -->
        <div class="header-container">
          <PageHeader
            ref="pageHeaderRef"
            searchPlaceholder="请输入标签"
            :showSearchBox="true"
            :showAddIcon="true"
            :showDeleteIcon="true"
            :showFileIcon="true"
            :showSearchIcon="false"
            :showRefreshIcon="true"
            :showImport="true"
            :showExport="true"
            :showPrint="false"
            :showApprovalIcon="false"
            :defaultActiveIcon="'add'"
            @search="handleSearch"
            @icon-click="handleIconClick"
            @clear="handleClear"
            class="custom-header"
          />
        </div>
        <div style="display: flex; gap: 5px">
          <div
            v-for="item in tabList"
            @click="changeActiveTab(item.value)"
            class="panel-title"
            :class="{ active: activeTab === item.value }"
          >
            {{ item.name }}
          </div>
        </div>
        <!-- 自定义表格 -->
        <div
          class="table-container"
          ref="tableContainerRef"
          @scroll="handleTableScroll"
        >
          <CustomTable
            ref="customTableRef"
            v-if="activeTab == 'nationalStandard'"
            :data="tableData"
            :columns="tableColumns"
            :loading="loading"
            height="100%"
            :showSelection="true"
            :showTotalCount="true"
            @selection-change="handleSelectionChange"
            @column-change="handleColumnChange"
            @row-click="handleRowClick"
            @sort-change="handleSortChange"
          />
          <CustomTable
            ref="customTableRef"
            v-else-if="activeTab == 'AmericanStandard'"
            :data="tableData"
            :columns="tableColumns1"
            :loading="loading"
            height="100%"
            :showSelection="true"
            :showTotalCount="true"
            @selection-change="handleSelectionChange"
            @column-change="handleColumnChange"
            @row-click="handleRowClick"
            @sort-change="handleSortChange"
          />
          <CustomTable
            ref="customTableRef"
            v-else
            :data="tableData"
            :columns="tableColumns2"
            :loading="loading"
            height="100%"
            :showSelection="true"
            :showTotalCount="true"
            @selection-change="handleSelectionChange"
            @column-change="handleColumnChange"
            @row-click="handleRowClick"
            @sort-change="handleSortChange"
          />
          <!-- 底部加载中状态 -->
          <div class="loading-more" v-show="isLoading">
            <span class="loading-icon"></span>
            <span>加载中...</span>
          </div>
        </div>
      </template>

      <!-- 右侧面板内容 -->
      <template #right-panel>
        <!-- <div class="right-content"></div> -->
      </template>
    </GridLayout>

    <!-- 进度条 -->
    <ProgressBar ref="progressBar" />
  </div>
</template>

<script setup name="DictData">
import { ref, computed, onMounted, reactive, nextTick } from "vue";
import useDictStore from "@/store/modules/dict";
import {
  listData,
  getData,
  delData,
  addData,
  updateData,
} from "@/api/system/dict/data";
import { optionselect as getDictOptionselect } from "@/api/system/dict/type";
import { ElMessage, ElMessageBox } from "element-plus";
import PageHeader from "@/components/PageHeader/index.vue";
import CustomTable from "@/components/CustomTableE/index.vue";
import ProgressBar from "@/components/ProgressBar/index.vue";
import GridLayout from "@/components/GridLayout/index.vue";
import { branchOfficeList } from "@/api/system/company";

const { proxy } = getCurrentInstance();
const { sys_normal_disable } = proxy.useDict("sys_normal_disable");
const route = useRoute();
const dictId = route.params.dictId;
const dictType = route.params.dictType;

// 组件引用
const progressBar = ref(null);
const gridLayoutRef = ref(null);
const customTableRef = ref(null);
const tableContainerRef = ref(null);
const pageHeaderRef = ref(null);
const dictFormRef = ref(null);

// 页面状态和数据
const loading = ref(false);
const tableData = ref([
  {
    id: 1,
    businessKey: "1",
    moduleName: "LMT817",
    billlName: "模板管理",
    tableName: "15CrMoR+15CrMo",
    fieldName: "Φ19*2",
    description: "SAW",
    originalValue: "ERNiMo-10(φ0.9/φ1.6)",
    modifiedValue: "板对接",
    mucai: "5≤T≤22",
    chongji: "-30℃",
    rechuli: "620℃*3h",
    yure: "55℃",
    fujian: "堆焊.docx",
    remark: "1G 深熔焊打底",
    createTime: "2025-11-11 10:50:31",
    createBy: "admin",
    userAgent: "内网",
    ipAddress: "5≤T≤26.4",
    errorMsg: "5≤T≤26.4",
    userId: 1,
    status: "已审核",
    weizhi: "",
    ai: "已审核",
  },
  {
    id: 1,
    businessKey: "1",
    moduleName: "LMT820",
    billlName: "模板管理",
    tableName: "15CrMoR+15CrMo",
    fieldName: "Φ19*2",
    description: "SAW",
    originalValue: "ERNiMo-10(φ0.9/φ1.6)",
    modifiedValue: "板对接",
    mucai: "5≤T≤22",
    chongji: "-80℃",
    rechuli: "620℃*5h",
    yure: "88℃",
    fujian: "堆焊.docx",
    remark: "1G 深熔焊打底",
    createTime: "2025-11-11 10:50:31",
    createBy: "admin",
    userAgent: "内网",
    ipAddress: "5≤T≤26.4",
    errorMsg: "5≤T≤26.4",
    userId: 1,
    status: "已审核",
    weizhi: "",
    ai: "已审核",
  },
  {
    id: 1,
    businessKey: "1",
    moduleName: "LMT819",
    billlName: "模板管理",
    tableName: "15CrMoR+15CrMo",
    fieldName: "Φ19*2",
    description: "SAW",
    originalValue: "ERNiMo-10(φ0.9/φ1.6)",
    modifiedValue: "板对接",
    mucai: "5≤T≤22",
    chongji: "-30℃",
    rechuli: "无",
    yure: "无",
    fujian: "堆焊.docx",
    remark: "1G",
    createTime: "2025-11-11 10:50:31",
    createBy: "admin",
    userAgent: "内网",
    ipAddress: "5≤T≤26.4",
    errorMsg: "5≤T≤26.4",
    userId: 1,
    status: "已审核",
    weizhi: "",
    ai: "已审核",
  },
  {
    id: 1,
    businessKey: "1",
    moduleName: "LMT817",
    billlName: "模板管理",
    tableName: "15CrMoR+15CrMo",
    fieldName: "Φ19*2",
    description: "SAW",
    originalValue: "ERNiMo-10(φ0.9/φ1.6)",
    modifiedValue: "板对接",
    mucai: "5≤T≤22",
    chongji: "-30℃",
    rechuli: "620℃*3h",
    yure: "55℃",
    fujian: "堆焊.docx",
    remark: "1G 深熔焊打底",
    createTime: "2025-11-11 10:50:31",
    createBy: "admin",
    userAgent: "内网",
    ipAddress: "5≤T≤26.4",
    errorMsg: "5≤T≤26.4",
    userId: 1,
    status: "新建",
    weizhi: "",
    ai: "已审核",
  },
  {
    id: 1,
    businessKey: "1",
    moduleName: "LMT817",
    billlName: "模板管理",
    tableName: "15CrMoR+15CrMo",
    fieldName: "Φ19*2",
    description: "EBW",
    originalValue: "ERNiMo-10(φ0.9/φ1.6)",
    modifiedValue: "板对接",
    mucai: "5≤T≤40",
    chongji: "-30℃",
    rechuli: "620℃*3h",
    yure: "55℃",
    fujian: "堆焊.docx",
    remark: "1G 深熔焊打底",
    createTime: "2025-11-11 10:50:31",
    createBy: "admin",
    userAgent: "内网",
    ipAddress: "5≤T≤26.4",
    errorMsg: "5≤T≤26.4",
    userId: 1,
    status: "已审核",
    weizhi: "",
    ai: "已审核",
  },
  {
    id: 1,
    businessKey: "1",
    moduleName: "LMT817",
    billlName: "模板管理",
    tableName: "15CrMoR+15CrMo",
    fieldName: "Φ19*2",
    description: "EBW",
    originalValue: "S F308L FB-S308L",
    modifiedValue: "板对接",
    mucai: "5≤T≤22",
    chongji: "-30℃",
    rechuli: "620℃*3h",
    yure: "55℃",
    fujian: "堆焊.docx",
    remark: "1G 深熔焊打底",
    createTime: "2025-11-11 10:50:31",
    createBy: "admin",
    userAgent: "内网",
    ipAddress: "5≤T≤26.4",
    errorMsg: "5≤T≤26.4",
    userId: 1,
    status: "已审核",
    weizhi: "",
    ai: "已审核",
  },
  {
    id: 1,
    businessKey: "1",
    moduleName: "LMT822",
    billlName: "模板管理",
    tableName: "15CrMoR+15CrMo",
    fieldName: "Φ19*2",
    description: "SAW",
    originalValue: "S F308L FB-S308L",
    modifiedValue: "板对接",
    mucai: "5≤T≤22",
    chongji: "-30℃",
    rechuli: "620℃*3h",
    yure: "55℃",
    fujian: "堆焊.docx",
    remark: "1G 深熔焊打底",
    createTime: "2025-11-11 10:50:31",
    createBy: "admin",
    userAgent: "内网",
    ipAddress: "5≤T≤26.4",
    errorMsg: "5≤T≤26.4",
    userId: 1,
    status: "已审核",
    weizhi: "",
    ai: "已审核",
  },
]);
const originalTableData = ref([]);
const dateRange = ref([]);
const activeTab = ref("nationalStandard");

// 选中行状态
const selectedRows = ref([]);
const currentRowIndex = ref(-1);
const currentDictCode = ref(null);

// 栅栏布局状态
const showRightPanel = ref(false);
const showGridIcon = ref(true);

// 右侧面板状态
const isAddMode = ref(false);
const dictDetail = ref(null);
const dictDetailLoading = ref(false);
const saveLoading = ref(false);

// 类型选项
const dictTypeOptions = ref([]);

// 回显样式选项
const listClassOptions = ref([
  { value: "default", label: "默认" },
  { value: "primary", label: "主要" },
  { value: "success", label: "成功" },
  { value: "info", label: "信息" },
  { value: "warning", label: "警告" },
  { value: "danger", label: "危险" },
]);

// 编辑表单
const editForm = ref({
  dictCode: undefined,
  dictType: undefined,
  dictLabel: undefined,
  dictValue: undefined,
  cssClass: undefined,
  listClass: "default",
  dictSort: 0,
  status: "0",
  remark: undefined,
  companyId: "",
});

// 懒加载相关状态
const isLoading = ref(false);
const hasMoreData = ref(true);
const currentSearchText = ref("");

// 分页参数(用于API请求)
const pagination = ref({
  pageNum: 1,
  pageSize: 20,
  total: 0,
});

// 查询参数
const queryParams = ref({
  dictLabel: "",
  dictType: undefined,
  status: undefined,
  pageNum: 1,
  pageSize: 20,
});

// 表单验证规则
const rules = reactive({
  dictLabel: [{ required: true, message: "数据标签不能为空", trigger: "blur" }],
  dictValue: [{ required: true, message: "数据键值不能为空", trigger: "blur" }],
  dictSort: [{ required: true, message: "显示排序不能为空", trigger: "blur" }],
  dictType: [{ required: true, message: "类型不能为空", trigger: "blur" }],
});

// 国标表格列配置
const tableColumns = ref([
  {
    billName: "summary",
    columnCode: "moduleName",
    columnDesc: "评定编号",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "评定编号",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "MODULE_NAME",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "tableName",
    columnDesc: "焊材牌号",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "母材",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "tableName",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "fieldName",
    columnDesc: "规格",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "规格",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "fieldName",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "description",
    columnDesc: "特殊属性",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "焊接方法",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "description",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "originalValue",
    columnDesc: "定额数量",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "焊接材料",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "originalValue",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "modifiedValue",
    columnDesc: "库存数量",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "接头形式",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "modifiedValue",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "mucai",
    columnDesc: "厂家/批次",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "母材厚度范围",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "mucai",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "ipAddress",
    columnDesc: "备注",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "接头金属范围",
    columnNameEn: "ipAddress",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "ipAddress",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "chongji",
    columnDesc: "冲击",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "冲击",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "userAgent",
    tableName: "",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "rechuli",
    columnDesc: "厂家/批次",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "热处理",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "userAgent",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "yure",
    columnDesc: "厂家/批次",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "预热",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "userAgent",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "status",
    columnDesc: "厂家/批次",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "状态",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "userAgent",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "fujian",
    columnDesc: "厂家/批次",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "附件",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "userAgent",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "remark",
    columnDesc: "厂家/批次",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "备注",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "userAgent",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
]);

const tableColumns1 = ref([
  {
    billName: "summary",
    columnCode: "moduleName",
    columnDesc: "评定编号",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "评定编号",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "MODULE_NAME",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "tableName",
    columnDesc: "评定编号",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "母材组别",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "MODULE_NAME",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "description",
    columnDesc: "评定编号",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "焊接方法",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "MODULE_NAME",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "originalValue",
    columnDesc: "评定编号",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "填充金属",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "MODULE_NAME",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "modifiedValue",
    columnDesc: "评定编号",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "接头类型",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "MODULE_NAME",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "mucai",
    columnDesc: "评定编号",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "母材厚度范围",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "mucai",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "ipAddress",
    columnDesc: "备注",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "接头金属范围",
    columnNameEn: "ipAddress",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "ipAddress",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "weizhi",
    columnDesc: "评定编号",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "焊接位置",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "MODULE_NAME",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "rechuli",
    columnDesc: "评定编号",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "热处理",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "MODULE_NAME",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "chongji",
    columnDesc: "评定编号",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "冲击",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "MODULE_NAME",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "yure",
    columnDesc: "备注",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "预热",
    columnNameEn: "ipAddress",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "ipAddress",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "ai",
    columnDesc: "备注",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "AI审核",
    columnNameEn: "ipAddress",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "ipAddress",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
]);

const tableColumns2 = ref([
  {
    billName: "summary",
    columnCode: "moduleName",
    columnDesc: "评定编号",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "评定编号",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "MODULE_NAME",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "tableName",
    columnDesc: "焊材牌号",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "母材",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 250,
    companyId: "000000004",
    fieldCode: "tableName",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "fieldName",
    columnDesc: "规格",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "尺寸",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "fieldName",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "description",
    columnDesc: "特殊属性",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "焊接方法",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "description",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "originalValue",
    columnDesc: "定额数量",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "填充金属组别",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 350,
    companyId: "000000004",
    fieldCode: "originalValue",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "modifiedValue",
    columnDesc: "库存数量",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "接头类型",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "modifiedValue",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "userAgent",
    columnDesc: "厂家/批次",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "覆盖范围",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 250,
    companyId: "000000004",
    fieldCode: "userAgent",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "rechuli",
    columnDesc: "备注",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "热处理",
    columnNameEn: "ipAddress",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "ipAddress",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "chongji",
    columnDesc: "厂家/批次",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "冲击",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "userAgent",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
]);

const tabList = ref([
  {
    name: "国标",
    value: "nationalStandard",
  },
  {
    name: "美标",
    value: "AmericanStandard",
  },
  {
    name: "PED",
    value: "PED",
  },
  {
    name: "船标",
    value: "shipBadge",
  },
]);
// 组件挂载时初始化
onMounted(() => {
  // 初始加载数据
  //   getDictList();
  // 加载类型选项
  //   getDictTypeOptions();
  //   getBranchOfficeList();
});
const changeActiveTab = (tabName) => {
  activeTab.value = tabName;
  changTableData();
};
const changTableData = () => {};
const companyOptions = ref([]);
// 获取分公司列表（用于下拉选择）
const getBranchOfficeList = async () => {
  try {
    progressBar.value?.start();

    const params = {
      pageNum: 1,
      pageSize: 100,
    };

    const res = await branchOfficeList(params);

    if (res && res.code === 200) {
      companyOptions.value = res.rows || [];
      console.log("获取分公司选项成功:", companyOptions.value);
    } else {
      console.error("获取分公司选项失败:", res.msg || "未知错误");
      companyOptions.value = [];
    }
  } catch (error) {
    console.error("获取分公司选项异常:", error);
    companyOptions.value = [];
  } finally {
    progressBar.value?.complete();
  }
};

/** 获取类型选项 */
const getDictTypeOptions = async () => {
  try {
    const response = await getDictOptionselect({ dictType: "0" }); // 添加查询参数
    if (response && response.data) {
      dictTypeOptions.value = response.data;
      // 设置默认类型
      if (dictTypeOptions.value.length > 0) {
        queryParams.value.dictType = dictTypeOptions.value[0].dictType;
        editForm.value.dictType = dictTypeOptions.value[0].dictType;
      }
    }
  } catch (error) {
    console.error("获取类型选项异常:", error);
    ElMessage.error("类型加载失败");
  }
};

/** 查询数据列表 */
const getDictList = async (isLoadMore = false) => {
  if (isLoading.value || (isLoadMore && !hasMoreData.value)) return;

  try {
    isLoading.value = true;
    loading.value = true;
    progressBar.value?.start();

    if (isLoadMore) {
      queryParams.value.pageNum++;
    }

    const params = {
      ...queryParams.value,
      dictType: dictType,
      dictLabel: currentSearchText.value,
    };

    const response = await listData(params);

    if (response && response.rows) {
      const rows = response.rows || [];
      hasMoreData.value = rows.length >= queryParams.value.pageSize;

      const processedRows = rows.map((row, index) => {
        return {
          ...row,
          id: isLoadMore ? originalTableData.value.length + index : index,
          dictCode: row.dictCode,
        };
      });

      if (isLoadMore) {
        originalTableData.value = [
          ...originalTableData.value,
          ...processedRows,
        ];
        tableData.value = [...tableData.value, ...processedRows];
      } else {
        originalTableData.value = processedRows;
        tableData.value = [...processedRows];
      }

      pagination.value.total = response.total || 0;

      if (
        currentRowIndex.value >= 0 &&
        currentRowIndex.value < tableData.value.length
      ) {
        const selectedRow = tableData.value[currentRowIndex.value];
        if (selectedRow && selectedRow.dictCode) {
          currentDictCode.value = selectedRow.dictCode;
        }
      }
    } else {
      if (!isLoadMore) {
        originalTableData.value = [];
        tableData.value = [];
      }
      hasMoreData.value = false;
    }
  } catch (error) {
    console.error("获取数据列表异常:", error);
    if (!isLoadMore) {
      originalTableData.value = [];
      tableData.value = [];
    }
    hasMoreData.value = false;
  } finally {
    isLoading.value = false;
    loading.value = false;
    progressBar.value?.complete();
  }
};

/** 获取数据详情 */
const getDictDetail = async (dictCode) => {
  if (!dictCode) {
    console.error("getDictDetail: 缺少dictCode参数");
    dictDetail.value = null;
    return;
  }

  try {
    dictDetailLoading.value = true;
    progressBar.value?.start();

    const response = await getData(dictCode);

    if (response && response.data) {
      dictDetail.value = response.data;

      editForm.value = {
        dictCode: response.data.dictCode,
        dictType: response.data.dictType || "",
        dictLabel: response.data.dictLabel || "",
        dictValue: response.data.dictValue || "",
        cssClass: response.data.cssClass || "",
        listClass: response.data.listClass || "default",
        dictSort: response.data.dictSort || 0,
        status: response.data.status || "0",
        remark: response.data.remark || "",
        companyId: response.data.companyId || "",
      };
    } else {
      dictDetail.value = null;
      ElMessage.error("获取数据详情失败");
    }
  } catch (error) {
    console.error("获取数据详情异常:", error);
    dictDetail.value = null;
    ElMessage.error("获取数据详情失败");
  } finally {
    dictDetailLoading.value = false;
    progressBar.value?.complete();
  }
};

// 表单重置
const resetForm = () => {
  editForm.value = {
    dictCode: undefined,
    dictType: queryParams.value.dictType,
    dictLabel: undefined,
    dictValue: undefined,
    cssClass: undefined,
    listClass: "default",
    dictSort: 0,
    status: "0",
    remark: undefined,
    companyId: "",
  };

  if (dictFormRef.value) {
    dictFormRef.value.resetFields();
  }
};

// 处理搜索
const handleSearch = (value) => {
  currentSearchText.value = value || "";
  queryParams.value.dictLabel = value || "";
  queryParams.value.pageNum = 1;
  hasMoreData.value = true;
  progressBar.value?.start();
  getDictList();
};

// 处理清空
const handleClear = () => {
  currentSearchText.value = "";
  queryParams.value.dictLabel = "";
  queryParams.value.pageNum = 1;
  hasMoreData.value = true;
  progressBar.value?.start();
  getDictList();
};

// 处理图标点击
const handleIconClick = (icon) => {
  if (icon === "add") {
    handleAdd();
  } else if (icon === "delete") {
    handleDelete();
  } else if (icon === "refresh") {
    handleRefresh();
  } else if (icon === "file") {
    submitForm();
  } else if (icon === "export") {
    handleExport();
  }
};

// 处理新增
const handleAdd = () => {
  isAddMode.value = true;
  currentRowIndex.value = -1;
  currentDictCode.value = null;

  if (customTableRef.value) {
    customTableRef.value.clearSelection();
  }

  resetForm();

  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }

  nextTick(() => {
    dictDetail.value = {};
    resetForm();
  });
};

// 处理删除
const handleDelete = () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning("请先选择要删除的数据");
    return;
  }

  const dictCodes = selectedRows.value.map((row) => row.dictCode);

  proxy.$modal
    .confirm(`是否确认删除编码为"${dictCodes.join(",")}"的数据项？`)
    .then(async () => {
      try {
        progressBar.value?.start();

        await delData(dictCodes);

        ElMessage.success("删除成功");

        selectedRows.value = [];
        currentRowIndex.value = -1;
        currentDictCode.value = null;
        dictDetail.value = null;

        if (customTableRef.value) {
          customTableRef.value.clearSelection();
        }

        //  showRightPanel.value = false

        queryParams.value.pageNum = 1;
        getDictList();

        // 刷新缓存
        useDictStore().removeDict(queryParams.value.dictType);
      } catch (error) {
        console.error("删除异常:", error);
      } finally {
        progressBar.value?.complete();
      }
    })
    .catch(() => {});
};

// 处理刷新
const handleRefresh = () => {
  if (pageHeaderRef.value) {
    nextTick(() => {
      const searchInput = pageHeaderRef.value.$el.querySelector(
        ".search-input input"
      );
      if (searchInput) {
        searchInput.value = "";
        const event = new Event("input", { bubbles: true });
        searchInput.dispatchEvent(event);
      }
    });
  }

  currentSearchText.value = "";
  queryParams.value = {
    dictLabel: "",
    dictType:
      dictTypeOptions.value.length > 0
        ? dictTypeOptions.value[0].dictType
        : undefined,
    status: undefined,
    pageNum: 1,
    pageSize: 20,
  };

  dateRange.value = [];
  hasMoreData.value = true;
  currentRowIndex.value = -1;
  currentDictCode.value = null;
  dictDetail.value = null;

  if (customTableRef.value) {
    customTableRef.value.clearSelection();
  }

  //  showRightPanel.value = false
  isAddMode.value = false;
  getDictList();
};

// 处理表格行点击
const handleRowClick = (row, rowIndex) => {
  isAddMode.value = false;
  currentRowIndex.value = rowIndex;

  if (!row) {
    console.error("行数据为空");
    return;
  }

  const code = row.dictCode;

  if (!code) {
    console.error("无法获取编码");
    return;
  }

  currentDictCode.value = code;

  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }

  nextTick(() => {
    getDictDetail(currentDictCode.value);
  });
};

// 处理表格选择变化
const handleSelectionChange = (selection) => {
  selectedRows.value = selection;
};

// 处理表格列顺序变化
const handleColumnChange = (newColumns) => {
  tableColumns.value = newColumns;
};

// 处理表格排序变化
const handleSortChange = (sortInfo) => {
  const { prop, order } = sortInfo;

  if (!originalTableData.value.length) {
    return;
  }

  if (!prop || !order) {
    tableData.value = [...originalTableData.value];
    return;
  }

  const sortedData = [...originalTableData.value];

  sortedData.sort((a, b) => {
    let valueA = a[prop];
    let valueB = b[prop];

    valueA = valueA === null || valueA === undefined ? "" : valueA;
    valueB = valueB === null || valueB === undefined ? "" : valueB;

    if (typeof valueA === "string" && typeof valueB === "string") {
      if (order === "ascending") {
        return valueA.localeCompare(valueB);
      }
      return valueB.localeCompare(valueA);
    } else if (typeof valueA === "number" && typeof valueB === "number") {
      if (order === "ascending") {
        return valueA - valueB;
      }
      return valueB - valueA;
    } else if (prop.includes("Time") || prop.includes("Date")) {
      const dateA = valueA ? new Date(valueA).getTime() : 0;
      const dateB = valueB ? new Date(valueB).getTime() : 0;

      if (order === "ascending") {
        return dateA - dateB;
      }
      return dateB - dateA;
    } else {
      if (order === "ascending") {
        return valueA > valueB ? 1 : -1;
      }
      return valueA < valueB ? 1 : -1;
    }
  });

  tableData.value = sortedData;
};

// 处理面板切换事件
const handlePanelToggle = (isOpen) => {
  showRightPanel.value = isOpen;

  if (!isOpen) {
    isAddMode.value = false;
  }

  if (isOpen && !isAddMode.value) {
    if (currentDictCode.value) {
      getDictDetail(currentDictCode.value);
    } else if (tableData.value.length > 0) {
      const firstRow = tableData.value[0];
      if (firstRow && firstRow.dictCode) {
        currentRowIndex.value = 0;
        currentDictCode.value = firstRow.dictCode;
        getDictDetail(currentDictCode.value);
      }
    }
  }
};

// 处理表格滚动
const handleTableScroll = (event) => {
  const { scrollTop, scrollHeight, clientHeight } = event.target;

  if (scrollTop + clientHeight >= scrollHeight - 30) {
    if (hasMoreData.value && !isLoading.value) {
      getDictList(true);
    }
  }
};

// 提交表单
const submitForm = () => {
  if (!dictFormRef.value) return;

  dictFormRef.value.validate(async (valid) => {
    if (!valid) {
      ElMessage.warning("请填写必填项");
      return;
    }

    try {
      progressBar.value?.start();

      let response;

      if (isAddMode.value) {
        response = await addData(editForm.value);
      } else {
        response = await updateData(editForm.value);
      }

      ElMessage.success(isAddMode.value ? "新增成功" : "修改成功");

      if (showRightPanel.value && gridLayoutRef.value) {
        gridLayoutRef.value.toggleRightPanel();
      }

      isAddMode.value = false;
      currentRowIndex.value = -1;
      currentDictCode.value = null;
      dictDetail.value = null;

      if (customTableRef.value) {
        customTableRef.value.clearSelection();
      }

      queryParams.value.pageNum = 1;
      getDictList();

      // 刷新缓存
      useDictStore().removeDict(editForm.value.dictType);
    } catch (error) {
      console.error(isAddMode.value ? "新增数据异常:" : "修改数据异常:", error);
    } finally {
      progressBar.value?.complete();
    }
  });
};

/** 导出按钮操作 */
const handleExport = () => {
  proxy.download(
    "system/dict/data/export",
    {
      ...queryParams.value,
    },
    `dict_data_${new Date().getTime()}.xlsx`
  );
};

// 处理取消
const handleCancel = () => {
  resetForm();

  if (showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }
};
</script>

<style lang="scss" scoped>
.dict-container {
  padding: 10px;
  background-color: #272f38;
  border-radius: 8px;
  height: calc(100vh - 123px); /* 调整为视口高度减去外部padding */
  box-sizing: border-box;
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin: 0;

  /* 添加以确保内容区域充满容器 */
  :deep(.grid-layout-container) {
    width: 100%;
    height: 100%;
  }

  /* 左侧面板内部样式 */
  :deep(.left-panel) {
    display: flex;
    flex-direction: column;
    overflow: hidden;

    /* 页眉容器，用于放置PageHeader和栅栏图标 */
    .header-container {
      position: relative;
      display: flex;
      align-items: center;
      width: 100%;
      flex-shrink: 0; /* 防止头部被压缩 */
    }

    /* 表格容器 */
    .table-container {
      flex: 1;
      overflow: auto; /* 修改为auto允许滚动 */
      position: relative;
      min-height: 0; /* 确保flex子项可以缩小 */

      /* 隐藏滚动条但保留滚动功能 */
      scrollbar-width: none; /* Firefox */
      -ms-overflow-style: none; /* IE/Edge */
      &::-webkit-scrollbar {
        display: none; /* Chrome/Safari/Opera */
      }

      /* 底部加载中状态 */
      .loading-more {
        padding: 15px 0;
        text-align: center;
        color: rgba(255, 255, 255, 0.7);
        font-size: 14px;
        background-color: transparent;
        position: sticky;
        bottom: 0;
        left: 0;
        right: 0;
        display: flex;
        align-items: center;
        justify-content: center;

        .loading-icon {
          display: inline-block;
          width: 16px;
          height: 16px;
          margin-right: 8px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: #febf3b;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      }
    }
  }

  /* 右侧面板内部样式 */
  :deep(.right-panel) {
    background: #272f38;
    border-radius: 8px;
    box-shadow: -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
      2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
      -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
    padding: 10px;

    .panel-title {
      display: flex;
      width: 100px;
      height: 35px;
      padding: 10px 16px;
      justify-content: center;
      align-items: center;
      border-radius: 8px;
      background: #469cd5;
      box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
        -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
      color: #272f38;
      margin: 0 0 6px 0;
      font-size: 14px;
      list-style: 35px;
    }

    .right-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      border-radius: 10px;
      background: #3f444d;
      box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
        4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
        -4px -4px 10px 0px rgba(59, 68, 81, 0.5),
        6px 6px 10px 0px rgba(0, 0, 0, 0.5);
      padding: 15px;
      overflow: hidden;

      .info-placeholder {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        color: rgba(255, 255, 255, 0.5);
        font-size: 14px;
        text-align: center;
        padding: 20px;
        background-color: rgba(0, 0, 0, 0.1);
        border-radius: 8px;
        overflow: auto;
      }

      .dict-detail {
        flex: 1;
        display: flex;
        flex-direction: column;
        overflow: auto; /* 确保可以滚动 */
        scrollbar-width: none; /* Firefox */
        -ms-overflow-style: none; /* IE/Edge */

        &::-webkit-scrollbar {
          display: none; /* Chrome/Safari/Opera */
        }

        .loading-indicator {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255, 255, 255, 0.7);
        }

        .detail-content {
          padding: 0 10px;

          .detail-section {
            // margin-bottom: 20px;
            display: flex;
            flex-direction: column;

            .section-title {
              color: rgba(255, 255, 255, 0.8);
              font-size: 16px;
              font-weight: 500;
              // margin-bottom: 8px;
              display: block;
              width: 100%;
              border-bottom: 1px solid rgba(255, 255, 255, 0.1);
              // padding-bottom: 4px;
            }

            .section-value {
              color: #f4f4f4;
              font-size: 14px;
              border-radius: 4px;
              // padding: 8px 10px;
              min-height: 30px;
              word-break: break-all;

              /* 添加新的输入包装样式 */
              .input-wrapper {
                display: flex;
                padding: 4px !important;
                flex-direction: column;
                justify-content: center;
                align-items: stretch; /* 确保子元素填充宽度 */
                border-radius: 8px !important;
                background: #272f38 !important;
                box-shadow: 4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
                  -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
                  2px 2px 10px 0px rgba(0, 18, 45, 0.35) inset,
                  -2px -2px 10px 0px rgba(0, 18, 45, 0.35) inset !important;
                border: none !important;
                width: 100% !important; /* 确保占据全部可用空间 */

                /* 确保子元素能完全填充容器 */
                :deep(.el-input),
                :deep(.el-textarea) {
                  width: 100% !important;
                }

                /* 确保表单项内容也是100%宽度 */
                :deep(.el-form-item__content) {
                  width: 100% !important;
                }

                /* 强制子元素宽度为100% */
                > * {
                  width: 100% !important;
                  max-width: 100% !important;
                }
              }

              /* 编辑模式样式 */
              :deep(.el-form-item) {
                margin-bottom: 0;

                .el-form-item__content {
                  margin-left: 0 !important;
                }

                /* 输入框和文本域样式 */
                .el-input__wrapper,
                .el-textarea__wrapper {
                  display: flex;
                  padding: 4px !important;
                  flex-direction: column;
                  justify-content: center;
                  align-items: center;
                  border-radius: 8px !important;
                  background: #272f38 !important;
                  box-shadow: 4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
                    -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
                    2px 2px 10px 0px rgba(0, 18, 45, 0.35) inset,
                    -2px -2px 10px 0px rgba(0, 18, 45, 0.35) inset !important;
                  border: none !important;
                }

                /* 只针对输入框内部元素 */
                .el-input .el-input__inner,
                .el-textarea .el-textarea__inner {
                  border-radius: 8px !important;
                  background: #fcfefd !important;
                  box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
                    4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
                  color: #333333 !important;
                  height: 36px !important;
                  font-size: 14px !important;
                  padding: 0 12px !important;
                }

                /* 文本域特殊样式 */
                .el-textarea .el-textarea__inner {
                  min-height: 100px !important;
                  resize: none !important;
                  padding: 10px 12px !important;
                }

                /* 单选框组样式 */
                .el-radio-group {
                  display: flex;
                  flex-wrap: wrap;
                  gap: 10px;

                  .el-radio {
                    margin-right: 0;
                    color: #333333;

                    .el-radio__input {
                      .el-radio__inner {
                        width: 18px;
                        height: 18px;
                        border-radius: 50% !important;
                        background: #fcfefd !important;
                        box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
                          -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
                        border-color: transparent !important;
                        border-width: 0 !important;

                        &::after {
                          width: 8px;
                          height: 8px;
                          background-color: #fcfefd;
                          transform: translate(-50%, -50%) scale(0);
                          border-radius: 50%;
                        }
                      }

                      &.is-checked {
                        .el-radio__inner {
                          background-color: #00558d !important;
                          background: #00558d !important;
                          border-color: transparent !important;

                          &::after {
                            transform: translate(-50%, -50%) scale(1);
                            background-color: #fcfefd;
                          }
                        }
                      }
                    }

                    .el-radio__label {
                      color: #333333;
                      padding-left: 6px;
                      font-size: 14px;
                    }

                    &.is-checked .el-radio__label {
                      color: #00558d;
                    }
                  }
                }
              }
            }
          }

          /* 编辑表单样式 */
          .edit-form {
            width: 100%;
          }
        }
      }
    }
  }
}

/* 确保整个应用容器也有正确的高度 */
:deep(#app) {
  height: 100vh;
  overflow: hidden;
}

/* 自定义样式覆盖，隐藏PageHeader右侧图标 */
.custom-header {
  flex: 1;

  //   :deep(.right-icons) {
  //     display: none !important;
  //   }

  /* 自定义搜索按钮样式，降低悬浮高度和减少阴影 */
  :deep(.search-btn) {
    border-radius: 8px;
    background: #3f444d;
    box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
      -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
      2px 2px 4px 0px rgba(0, 0, 0, 0.75);

    &:hover {
      transform: translateY(1px);
      background: #454a52;
    }

    &:active {
      background-color: #333a44;
      box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.15) inset,
        -1px -1px 4px 0px rgba(59, 68, 81, 0.5),
        1px 1px 2px 0px rgba(0, 0, 0, 0.5);
    }
  }
}

/* 链接样式 */
:deep(.link-type) {
  color: #febf3b;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
}

/* 表单操作按钮 */
.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
  padding: 0 10px;

  .el-button {
    height: 36px;
    border-radius: 8px;
    padding: 0 20px;
    font-size: 14px;
  }

  .el-button--primary {
    background-color: #469cd5;
    color: #bfbfbf;
    border-color: transparent;
    box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
      4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset;

    &:hover {
      background-color: #5aabde;
    }

    &:active {
      background-color: #3a8eca;
    }
  }

  .el-button--default {
    background-color: #3f444d;
    color: #f4f4f4;
    border-color: transparent;
    box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
      4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset;

    &:hover {
      background-color: #4d5360;
    }

    &:active {
      background-color: #353a42;
    }
  }
}

/* 添加下拉选择器相关样式 */
:deep(.el-select) {
  width: 100%;

  .el-input__wrapper {
    border-radius: 8px;
    background-color: #fcfefd !important;
    box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
      4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
    padding: 0 12px;
    height: 36px;
    line-height: 36px;
    width: 100% !important;
  }

  .el-input__inner {
    color: #333;
    height: 36px;
    line-height: 36px;
    width: 100% !important;
  }

  .el-select__placeholder {
    color: rgba(0, 0, 0, 0.4) !important;
  }

  .el-input__suffix {
    right: 10px;
  }
}

/* 确保下拉菜单样式匹配 */
:deep(.el-select-dropdown) {
  background-color: #fcfefd !important;
  border-radius: 8px !important;
  box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
    4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;

  .el-select-dropdown__item {
    color: #333;

    &.hover,
    &:hover {
      background-color: rgba(0, 85, 141, 0.1) !important;
    }

    &.selected {
      color: #00558d !important;
      font-weight: bold;
      background-color: rgba(0, 85, 141, 0.1) !important;
    }
  }
}

/* 全局复选框样式覆盖 */
:deep(.el-checkbox) {
  .el-checkbox__input {
    .el-checkbox__inner {
      border-radius: 4px !important;
      background: #fcfefd !important;
      box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
        -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
      border-color: transparent !important;
      border-width: 0 !important;
    }

    &.is-checked .el-checkbox__inner {
      background: #00558d !important;
      box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
        -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
      border-color: transparent !important;
    }
  }

  .el-checkbox__label {
    color: #333333;
  }

  &.is-checked .el-checkbox__label {
    color: #00558d;
  }
}

/* 强化单选框样式 - 添加类名和更高优先级选择器 */
html body .dict-container :deep(.el-radio) {
  margin-right: 10px !important;

  .el-radio__input {
    .el-radio__inner {
      width: 18px !important;
      height: 18px !important;
      border-radius: 4px !important;
      background: #fcfefd !important;
      box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
        -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
      border-color: transparent !important;
      border-width: 0 !important;

      &::after {
        width: 8px !important;
        height: 8px !important;
        background-color: #fcfefd !important;
        transform: translate(-50%, -50%) scale(0) !important;
        border-radius: 2px !important;
      }
    }

    &.is-checked {
      .el-radio__inner {
        background-color: #00558d !important;
        background: #00558d !important;
        border-color: transparent !important;
        box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
          -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;

        &::after {
          transform: translate(-50%, -50%) scale(1) !important;
          background-color: #fcfefd !important;
        }
      }
    }
  }

  .el-radio__label {
    color: #333333 !important;
    padding-left: 6px !important;
    font-size: 14px !important;
  }

  &.is-checked .el-radio__label {
    color: #00558d !important;
  }
}

/* 重置所有Element Plus样式默认值 - 优先使用自定义样式 */
.dict-container .dict-detail .el-radio-group .el-radio .el-radio__inner {
  border-radius: 4px !important;
  background: #fcfefd !important;
  box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
    -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
  border: none !important;
}

.dict-container
  .dict-detail
  .el-radio-group
  .el-radio.is-checked
  .el-radio__inner {
  background: #00558d !important;
  box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
    -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
}

/* 添加这些特定于右侧面板的样式 */
:deep(.right-panel) {
  .dict-detail {
    .el-input__wrapper {
      background-color: #272f38 !important;
      border: none !important;
      border-radius: 8px !important;
      box-shadow: 4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
        -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
        2px 2px 10px 0px rgba(0, 18, 45, 0.35) inset,
        -2px -2px 10px 0px rgba(0, 18, 45, 0.35) inset !important;
      padding: 4px !important;
    }

    .el-input__inner {
      background-color: #fcfefd !important;
      color: #333333 !important;
      height: 36px !important;
      font-size: 14px !important;
      padding: 0 12px !important;
      box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
        4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
      border-radius: 8px !important;
    }

    .el-textarea__wrapper {
      background-color: #272f38 !important;
      border: none !important;
      border-radius: 8px !important;
      box-shadow: 4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
        -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
        2px 2px 10px 0px rgba(0, 18, 45, 0.35) inset,
        -2px -2px 10px 0px rgba(0, 18, 45, 0.35) inset !important;
      padding: 4px !important;
    }

    .el-textarea__inner {
      background-color: #fcfefd !important;
      color: #333333 !important;
      min-height: 100px !important;
      resize: none !important;
      padding: 10px 12px !important;
      box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
        4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
      border-radius: 8px !important;
    }
  }
}
:deep(.el-form-item--default) {
  margin-bottom: 8px !important;
}
.panel-title {
  display: flex;
  width: 100px;
  height: 35px;
  padding: 10px 16px;
  justify-content: center;
  align-items: center;
  border-radius: 8px;
  // background: #469cd5;
  // box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
  //   -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
  //   2px 2px 4px 0px rgba(0, 0, 0, 0.75);
  background-color: #3f444d;
  color: #ffffff;
  box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
    -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
    2px 2px 4px 0px rgba(0, 0, 0, 0.75);

  // color: #272f38;
  margin: 0 0 6px 0;
  font-size: 14px;
  list-style: 35px;
}
.active {
  background-color: #469cd5;
  box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
    -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
  color: #272f38;
  font-size: 14px;
  border-color: transparent;
}
</style>
