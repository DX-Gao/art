<template>
    <div class="app-container">
      <div class="header-style mt5">
        <div class="inner-card">
          <!-- <div class="icon-container">
            <div class="icon-item" @click="handleIconClick('add')">
              <img src="@/assets/left_icons/add.svg" alt="Add" />
            </div>
            <div class="icon-item" @click="handleIconClick('file')">
              <img src="@/assets/left_icons/file.svg" alt="file" />
            </div>
            审核 A可编辑态 〉B待审核态 〉C已审核态〉D等批准态〉E已批准态
            <div class="icon-item" @click="handleIconClick('refresh')">
              <img src="@/assets/header_icons/refresh.svg" alt="refresh" />
            </div>
            驳回
            <div class="icon-item" @click="handleIconClick('delete')">
              <img src="@/assets/left_icons/delete.svg" alt="delete" />
            </div>

          </div> -->
        </div>
        <div class="search">
          <el-input v-model="data.queryParams.searchValue" maxlength="200" @input="handleSearch()" class="search-input"
            clearable>
            <template #prefix>
              <el-icon class="search-icon">
                <search />
              </el-icon>
            </template>
          </el-input>
          <el-button class="btn-style" style="width: 95px; margin-left: 10px" @click="handleSearch()">
            搜索
          </el-button>
        </div>
        <div class="inner-card ml-10px">
          <div class="icon-container">
            <div style="margin-left: 20px" class="icon-item" @click="handleIconClick('submit')">
              <img src="@/assets/header_icons/submit.svg" alt="提交审核" />
            </div>
            <!-- 导出 -->
            <div class="icon-item" @click="handleIconClick('export')">
              <img src="@/assets/header_icons/export.svg" alt="导出" />
            </div>
            <div class="icon-item" @click="handleIconClick('import')">
              <img src="@/assets/header_icons/import.svg" alt="导入" />
            </div>
            <!-- 打印 -->
            <!--  @click="handleIconClick('print')" -->
            <div class="icon-item" v-print="printObj">
              <img src="@/assets/header_icons/print.svg" alt="打印" />
            </div>


          </div>
        </div>
      </div>
      <!-- <PageHeader ref="pageHeaderRef" :search-input-value="currentSearchText" searchPlaceholder="请输入查询信息"
        :showSearchBox="true" :showAddIcon="true" :showDeleteIcon="true" :showFileIcon="true" :showSearchIcon="false"
        :showRefreshIcon="true" :showImport="false" :showExport="false" :showPrint="false" @search="handleSearch"
        @icon-click="handleIconClick" @clear="handleClear" class="custom-header" /> -->

      <!-- 使用栅栏布局组件 -->
      <GridLayout ref="gridLayoutRef" v-model:showRightPanel="showRightPanel" :showGridIcon="showGridIcon"
        :defaultRightPanelWidth="73" :minRightPanelWidth="25" :maxRightPanelWidth="80" storageKey="wpssRightPanelWidth"
        @panel-toggle="handlePanelToggle">
        <!-- 左侧面板内容 -->
        <template #left-panel>
          <!--tab切换-->
          <div style="display: flex; align-items: center; margin-bottom: 4px">
            <div v-for="item in tabList" :key="item.value" class="tab-item" :class="{ active: activeTab === item.value }"
              @click="changeActiveTab(item.value)">
              {{ item.name }}
            </div>
          </div>
          <!-- 自定义表格 -->
          <div class="table-container" ref="tableContainerRef" @scroll="handleTableScroll">
            <!--国标-->
            <CustomTable v-if="activeTab === '0'" ref="customTableRef" :data="tableData" :columns="tableColumns"
              :loading="loading" height="100%" :showSelection="false" :showSearchIcons="false" :showTotalCount="false"
              @selection-change="handleSelectionChange" @column-change="handleColumnChange" @row-click="handleRowClick"
              @cell-update="handleCellUpdate" @sort-change="handleSortChange">
              <!-- 自定义操作列 -->
              <template #action="{ row }">
                <button v-if="row.roleId !== 1" class="action-button assign-button" @click.stop="handleAssignUser(row)">
                  {{ $t("role.assignUser") }}
                </button>
              </template>
            </CustomTable>

            <!--美标-->
            <CustomTable v-if="activeTab === '1'" ref="customTableRef" :data="tableData1" :columns="tableColumns1"
              :loading="loading" height="100%" :showSelection="false" :showSearchIcons="false" :showTotalCount="false"
              @selection-change="handleSelectionChange" @column-change="handleColumnChange" @row-click="handleRowClick"
              @cell-update="handleCellUpdate" @sort-change="handleSortChange">
              <!-- 自定义操作列 -->
              <template #action="{ row }">
                <button v-if="row.roleId !== 1" class="action-button assign-button" @click.stop="handleAssignUser(row)">
                  {{ $t("role.assignUser") }}
                </button>
              </template>
            </CustomTable>

            <!--欧标-->
            <CustomTable v-if="activeTab === '2'" ref="customTableRef" :data="tableData2" :columns="tableColumns2"
              :loading="loading" height="100%" :showSelection="false" :showSearchIcons="false" :showTotalCount="false"
              @selection-change="handleSelectionChange" @column-change="handleColumnChange" @row-click="handleRowClick"
              @cell-update="handleCellUpdate" @sort-change="handleSortChange">
              <!-- 自定义操作列 -->
              <template #action="{ row }">
                <button v-if="row.roleId !== 1" class="action-button assign-button" @click.stop="handleAssignUser(row)">
                  {{ $t("role.assignUser") }}
                </button>
              </template>
            </CustomTable>
            <!--船标-->
            <CustomTable v-if="activeTab === '3'" ref="customTableRef" :data="tableData3" :columns="tableColumns3"
              :loading="loading" height="100%" :showSelection="false" :showSearchIcons="false" :showTotalCount="false"
              @selection-change="handleSelectionChange" @column-change="handleColumnChange" @row-click="handleRowClick"
              @cell-update="handleCellUpdate" @sort-change="handleSortChange">
              <!-- 自定义操作列 -->
              <template #action="{ row }">
                <button v-if="row.roleId !== 1" class="action-button assign-button" @click.stop="handleAssignUser(row)">
                  {{ $t("role.assignUser") }}
                </button>
              </template>
            </CustomTable>
            <!-- 底部加载中状态 -->
            <div class="loading-more" v-show="isLoading">
              <span class="loading-icon"></span>
              <span>{{ $t("common.loading") }}</span>
            </div>
          </div>
        </template>

        <!-- 右侧面板内容 -->
        <template #right-panel>
          <!-- <h3 class="panel-title">新增</h3> -->
          <div class="right-content">
            <wpss v-if="activeTab == 0" ref="wpssRef"></wpss>
            <wps v-else-if="activeTab == 1"></wps>
            <ped v-else></ped>
            <!-- <test></test> -->
          </div>
        </template>
      </GridLayout>

      <!-- 进度条 -->
      <ProgressBar ref="progressBar" />
    </div>
  </template>

  <script setup name="Notice">
  import {
    listNotice,
    getNotice,
    delNotice,
    addNotice,
    updateNotice,
    saveWpsForm
  } from "@/api/system/notice";
  import PageHeader from "@/components/PageHeader";
  // 引入进度条组件
  import ProgressBar from "@/components/ProgressBar/index.vue";
  // 引入自定义表格组件
  // import CustomTable from "@/components/CustomTable/index.vue";
  import CustomTable from "@/components/CustomTableE/index.vue";
  import CustomTableE from "@/views/taskExecution/reportingWorkInspection/CustomTable.vue";
  import GridLayout from "@/components/GridLayout/index.vue";
  // import wps from "../../components/aps/index.vue";
  import wps from "../components/aps/index.vue";
  import ped from "../components/ped/index.vue";
  import wpss from "../components/wpss/index.vue";
  // import test from "../components/test/index.vue";
  const { proxy } = getCurrentInstance();
  const { sys_notice_status, sys_notice_type } = proxy.useDict(
    "sys_notice_status",
    "sys_notice_type"
  );
  // 当前搜索文本
  const currentSearchText = ref("");
  import { useI18n } from "vue-i18n";
  import { ref } from "vue";
  const { t } = useI18n();

  const noticeList = ref([]);
  const open = ref(false);
  const loading = ref(false);
  const showSearch = ref(true);
  const ids = ref([]);
  const single = ref(true);
  const multiple = ref(true);
  const total = ref(0);
  const title = ref("");

  // 组件引用
  const pageHeaderRef = ref(null);
  const progressBar = ref(null);
  const customTableRef = ref(null);
  const editFormRef = ref(null);
  const menuRef = ref(null);
  const dataRef = ref(null);
  const deptRef = ref(null);
  const columnRef = ref(null);
  const gridLayoutRef = ref(null);
  const wpssRef = ref(null)

  const isAddMode = ref(false);
  const showRightPanel = ref(false);
  const showGridIcon = ref(true);
  const roleDetail = ref(null);
  const roleDetailLoading = ref(false);
  const currentRoleId = ref(null);
  const selectedRows = ref([]);
  const currentRowIndex = ref(-1);
  const isLoading = ref(false);
  const hasMoreData = ref(true);
  const menuExpand = ref(false); // 角色展开
  const menuNodeAll = ref(false); // 角色全选
  const dataExpand = ref(false); // 数据展开
  const dataNodeAll = ref(false); // 数据全选
  const columnExpand = ref(false); // 列展开
  const columnNodeAll = ref(false); // 列全选
  const deptExpand = ref(false);
  const deptNodeAll = ref(false);
  const openDataScope = ref(false);
  const activeTab = ref("0");
  const tabList = ref([
    {
      name: "国标",
      value: "0",
    },
    {
      name: "美标",
      value: "1",
    },
    {
      name: "欧标",
      value: "2",
    },
    {
      name: "船标",
      value: "3",
    },
  ]);

  const changeActiveTab = (tab) => {
    activeTab.value = tab;
    queryParams.value.pageNum = 1;
    //   hasMoreData.value = true;
    // if (activeTab.value == 0) {
    //   checkRow.value = tableData.value[0];
    // }
    // getList();
  };

  // 表单数据
  const editForm = ref({
    roleId: null,
    roleName: "",
    roleKey: "",
    roleNumber: "",
    roleSort: 0,
    status: "0",
    menuIds: [],
    columnMenuIds: [],
    deptIds: [],
    remark: "",
    companyId: "",
    menuCheckStrictly: true,
    deptCheckStrictly: true,
  });

  const data = reactive({
    form: {},
    queryParams: {
      pageNum: 1,
      pageSize: 500,
      searchValue: "",
    },
    rules: {
      noticeTitle: [
        { required: true, message: "公告标题不能为空", trigger: "blur" },
      ],
      noticeType: [
        { required: true, message: "公告类型不能为空", trigger: "change" },
      ],
    },
  });

  // 国标数据状态
  const tableData = ref([
    {
      WPS: "SPPVWWI0210024 REV.4",
      xiudingNo: "A",
      status: "新建",
      attachment: "焊接数据.docx",
      gongyiNo: "ZS390,1653",
      baseMaterial: "Ni-5+Ni-5",
      connection: "对接;角接",
      welding: "SAWS",
      fillerMetal: "ERNiCr-3",
      thickness: "对接Butt:1.5~200mm",
      weldMetal: "管壁厚TK:0.8~3.0",
      impact: "无",
      heatTreatment: "无 None",
    },
    {
      WPS: "SPPVWWI0210024 REV.2",
      xiudingNo: "B",
      status: "新建",
      attachment: "焊接数据.docx",
      gongyiNo: "1559",
      baseMaterial: "N08020",
      connection: "对接;角接",
      welding: "SAWS",
      fillerMetal: "E320LR-16",
      thickness: "对接Butt:1.5~200mm",
      weldMetal: "管壁厚TK:0.8~3.0",
      impact: "无",
      heatTreatment: "消应力热处理 Stress Relief",
    },
    {
      WPS: "SPPVWWI0210024 REV.11",
      xiudingNo: "C",
      status: "新建",
      attachment: "焊接数据.docx",
      gongyiNo: "1496,ZS021",
      baseMaterial: "Fe-8/Fe-8-1+ Fe-8/Fe-8-1",
      connection: "对接;角接",
      welding: "SAWS",
      fillerMetal: "E320LR-16",
      thickness: "对接Butt:1.5~200mm",
      weldMetal: "管壁厚TK:0.8~3.0",
      impact: "-40℃",
      heatTreatment: "消应力热处理 Stress Relief",
    },
    {
      WPS: "SPPVWWI0210024 REV.21",
      xiudingNo: "A",
      status: "新建",
      attachment: "焊接数据.docx",
      gongyiNo: "1496,ZS021",
      baseMaterial: "Fe-10H+Fe-10H",
      connection: "对接;角接",
      welding: "SAWS",
      fillerMetal: "E320LR-16",
      thickness: "对接Butt:1.5~200mm",
      weldMetal: "管壁厚TK:0.8~3.0",
      impact: "无",
      heatTreatment: "无 None",
    },
    {
      WPS: "SPPVWWI0210024 REV.1",
      xiudingNo: "A",
      status: "新建",
      attachment: "焊接数据.docx",
      gongyiNo: "1496,ZS021",
      baseMaterial: "Fe-10H+Fe-10H",
      connection: "对接;角接",
      welding: "SAWS",
      fillerMetal: "ERNiCr-3",
      thickness: "对接Butt:1.5~200mm",
      weldMetal: "管壁厚TK:0.8~3.0",
      impact: "-20℃",
      heatTreatment: "无 None",
    },
  ]);

  // 美标数据状态
  const tableData1 = ref([
    {
      WPS: "SPPVWWI0210024 REV.4",
      xiudingNo: "B",
      status: "新建",
      attachment: "焊接数据.docx",
      PQR: "PF003",
      gongyiNo: "1456,1696",
      baseMaterial: "Fe-8/Fe-8-1+ Fe-8/Fe-8-1",
      welding: "SAWS",
      fillerMetal: "ERNiCr-3",
      thickness: "对接Butt:1.5~200mm",
      weldMetal: "管壁厚TK:0.8~3.0",
      impact: "无",
      preheat: "100",
      heatTreatment: "消应力热处理 Stress Relief",
      AI: "通过",
    },
    {
      WPS: "SPPVWWI0210024 REV.3",
      xiudingNo: "B",
      status: "新建",
      attachment: "焊接数据.docx",
      PQR: "PF003",
      gongyiNo: "1456,1696",
      baseMaterial: "Fe-1-1+Fe-1-2",
      welding: "SAWS",
      fillerMetal: "ERNi-1",
      thickness: "对接Butt:1.5~200mm",
      weldMetal: "管壁厚TK:0.8~3.0",
      impact: "无",
      preheat: "100",
      heatTreatment: "消应力热处理 Stress Relief",
      AI: "通过",
    },
    {
      WPS: "SPPVWWI0210024 REV.1",
      xiudingNo: "A",
      status: "新建",
      attachment: "焊接数据.docx",
      PQR: "PF003",
      gongyiNo: "FT0003",
      baseMaterial: "Fe-1-1+Fe-1-2",
      welding: "SAWS",
      fillerMetal: "ERNiCr-3",
      thickness: "对接Butt:1.5~200mm",
      weldMetal: "管壁厚TK:0.8~3.0",
      impact: "无",
      preheat: "100",
      heatTreatment: "消应力热处理 Stress Relief",
      AI: "通过",
    },
    {
      WPS: "SPPVWWI0210024 REV.1",
      xiudingNo: "A",
      status: "新建",
      attachment: "焊接数据.docx",
      PQR: "PF003",
      gongyiNo: "FT0003",
      baseMaterial: "Fe-1 (基层Base metal)",
      welding: "SAWS",
      fillerMetal: "ERNiCr-3",
      thickness: "对接Butt:1.5~200mm",
      weldMetal: "管壁厚TK:0.8~3.0",
      impact: "无",
      preheat: "100",
      heatTreatment: "消应力热处理 Stress Relief",
      AI: "通过",
    },
  ]);
  // 欧标数据状态
  const tableData2 = ref([
    {
      WPS: "SPPVWWI0210024 REV.5",
      xiudingNo: "A",
      status: "新建",
      attachment: "焊接数据.docx",
      gongyiNo: "FT0003",
      baseMaterial: "Fe-1 (基层Base metal)",
      connection: "对接;角接",
      welding: "SAWS",
      fillerMetal: "ERNi-1",
      thickness: "对接Butt:1.5~200mm",
      weldMetal: "≥12mm",
      impact: "无",
      heatTreatment: "消应力热处理 Stress Relief",
    },
    {
      WPS: "SPPVWWI0210024 REV.4",
      xiudingNo: "A",
      status: "新建",
      attachment: "焊接数据.docx",
      gongyiNo: "FT0003",
      baseMaterial: "Fe-8/Fe-8-1+ Fe-8/Fe-8-1",
      connection: "对接;角接",
      welding: "SAWS",
      fillerMetal: "ERNiCr-3",
      thickness: "对接Butt:1.5~200mm",
      weldMetal: "管壁厚TK:0.8~3.0",
      impact: "无",
      heatTreatment: "消应力热处理 Stress Relief",
    },
    {
      WPS: "SPPVWWI0210024 REV.3",
      xiudingNo: "A",
      status: "新建",
      attachment: "焊接数据.docx",
      gongyiNo: "FT0003",
      baseMaterial: "Fe-8/Fe-8-1+ Fe-8/Fe-8-1",
      connection: "对接;角接",
      welding: "SAWS",
      fillerMetal: "ERNiCr-3",
      thickness: "对接Butt:1.5~200mm",
      weldMetal: "管壁厚TK:0.8~3.0",
      impact: "无",
      heatTreatment: "消应力热处理 Stress Relief",
    },
    {
      WPS: "SPPVWWI0210024 REV.2",
      xiudingNo: "B",
      status: "新建",
      attachment: "焊接数据.docx",
      gongyiNo: "FT0003",
      baseMaterial: "Fe-8/Fe-8-1+ Fe-8/Fe-8-1",
      connection: "对接;角接",
      welding: "SAWS",
      fillerMetal: "ERNiCr-3",
      thickness: "对接Butt:1.5~200mm",
      weldMetal: "≥12mm",
      impact: "无",
      heatTreatment: "消应力热处理 Stress Relief",
    },
    {
      WPS: "SPPVWWI0210024 REV.1",
      xiudingNo: "B",
      status: "新建",
      attachment: "焊接数据.docx",
      gongyiNo: "FT0003",
      baseMaterial: "Ti-1+Ti-1",
      connection: "对接;角接",
      welding: "SAWS",
      fillerMetal: "ERNiCr-3",
      thickness: "对接Butt:1.5~200mm",
      weldMetal: "管壁厚TK:0.8~3.0",
      impact: "-40℃",
      heatTreatment: "消应力热处理 Stress Relief",
    },
  ]);
  // 船标数据状态
  const tableData3 = ref([
    {
      WPS: "SPPVWWI0210024 REV.5",
      xiudingNo: "A",
      status: "新建",
      attachment: "焊接数据.docx",
      gongyiNo: "FT0003",
      baseMaterial: "Ti-1+Ti-1",
      connection: "对接;角接",
      welding: "SAWS",
      fillerMetal: "ERNiCr-3",
      thickness: "对接Butt:1.5~200mm",
      weldMetal: "管壁厚TK:0.8~3.0",
      impact: "无",
      heatTreatment: "消应力热处理 Stress Relief",
    },
    {
      WPS: "SPPVWWI0210024 REV.4",
      xiudingNo: "B",
      status: "新建",
      attachment: "焊接数据.docx",
      gongyiNo: "FT0003",
      baseMaterial: "Ti-1+Ti-1",
      connection: "对接;角接",
      welding: "SAWS",
      fillerMetal: "ERNiCr-3",
      thickness: "对接Butt:1.5~200mm",
      weldMetal: "管壁厚TK:0.8~3.0",
      impact: "无",
      heatTreatment: "消应力热处理 Stress Relief",
    },
    {
      WPS: "SPPVWWI0210024 REV.2",
      xiudingNo: "B",
      status: "新建",
      attachment: "焊接数据.docx",
      gongyiNo: "FT0003",
      baseMaterial: "Fe-8/Fe-8-1+ Fe-8/Fe-8-1",
      connection: "对接;角接",
      welding: "SAWS",
      fillerMetal: "ERNiCr-3",
      thickness: "对接Butt:1.5~200mm",
      weldMetal: "管壁厚TK:0.8~3.0",
      impact: "-40℃",
      heatTreatment: "消应力热处理 Stress Relief",
    },
    {
      WPS: "SPPVWWI0210024 REV.3",
      xiudingNo: "A",
      status: "新建",
      attachment: "焊接数据.docx",
      gongyiNo: "FT0003",
      baseMaterial: "Fe-8/Fe-8-1+ Fe-8/Fe-8-1",
      connection: "对接;角接",
      welding: "SAWS",
      fillerMetal: "ERNiCr-3",
      thickness: "对接Butt:1.5~200mm",
      weldMetal: "管壁厚TK:0.8~3.0",
      impact: "-20℃",
      heatTreatment: "消应力热处理 Stress Relief",
    },
    {
      WPS: "SPPVWWI0210024 REV.1",
      xiudingNo: "A",
      status: "新建",
      attachment: "焊接数据.docx",
      gongyiNo: "FT0003",
      baseMaterial: "Ni-5+Ni-5",
      connection: "对接;角接",
      welding: "SAWS",
      fillerMetal: "ERNiCr-3",
      thickness: "对接Butt:1.5~200mm",
      weldMetal: "管壁厚TK:0.8~3.0",
      impact: "无",
      heatTreatment: "消应力热处理 Stress Relief",
    },
  ]);

  // 国标表格列配置
  const tableColumns = ref([
    {
      billName: "",
      columnCode: "WPS",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "WPS号",
      columnNameEn: "WPS",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnWidth: 180,
      companyId: "000000004",
      fieldCode: "WPS",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "xiudingNo",
      columnDesc: "修订号",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "修订号",
      columnNameEn: "xiudingNo",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      columnWidth: 180,
      companyId: "000000004",
      fieldCode: "xiudingNo",
      updateId: null,
    },
    {
      billName: "",
      columnCode: "status",
      columnDesc: "状态",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "状态",
      columnNameEn: "status",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      columnWidth: 220,
      companyId: "000000004",
      fieldCode: "status",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "",
      columnCode: "attachment",
      columnDesc: "附件",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "附件",
      columnNameEn: "attachment",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      columnWidth: 180,
      companyId: "000000004",
      fieldCode: "attachment",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "gongyiNo",
      columnDesc: "工艺评定号",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "工艺评定号",
      columnNameEn: "gongyiNo",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      columnWidth: 180,
      companyId: "000000004",
      fieldCode: "gongyiNo",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "baseMaterial",
      columnDesc: "母材",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "母材",
      columnNameEn: "baseMaterial",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      columnWidth: 180,
      companyId: "000000004",
      fieldCode: "baseMaterial",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "connection",
      columnDesc: "接头类型",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "接头类型",
      columnNameEn: "connection",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      columnWidth: 320,
      companyId: "000000004",
      fieldCode: "connection",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "welding",
      columnDesc: "焊接方法",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "焊接方法",
      columnNameEn: "welding",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      // columnWidth: 180,
      companyId: "000000004",
      fieldCode: "welding",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "fillerMetal",
      columnDesc: "填充金属",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "填充金属",
      columnNameEn: "fillerMetal",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      // columnWidth: 180,
      companyId: "000000004",
      fieldCode: "fillerMetal",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "thickness",
      columnDesc: "母材厚度范围",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "母材厚度范围",
      columnNameEn: "thickness",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      // columnWidth: 180,
      companyId: "000000004",
      fieldCode: "thickness",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "weldMetal",
      columnDesc: "接头金属范围",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "接头金属范围",
      columnNameEn: "weldMetal",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      // columnWidth: 180,
      companyId: "000000004",
      fieldCode: "weldMetal",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "impact",
      columnDesc: "冲击",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "冲击",
      columnNameEn: "impact",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      // columnWidth: 180,
      companyId: "000000004",
      fieldCode: "impact",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "heatTreatment",
      columnDesc: "热处理",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "热处理",
      columnNameEn: "heatTreatment",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      // columnWidth: 180,
      companyId: "000000004",
      fieldCode: "heatTreatment",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
  ]);
  // 美标表格列配置
  const tableColumns1 = ref([
    {
      billName: "",
      columnCode: "WPS",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "WPS号",
      columnNameEn: "WPS",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnWidth: 180,
      companyId: "000000004",
      fieldCode: "WPS",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "xiudingNo",
      columnDesc: "修订号",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "修订号",
      columnNameEn: "xiudingNo",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      columnWidth: 180,
      companyId: "000000004",
      fieldCode: "xiudingNo",
      updateId: null,
    },
    {
      billName: "",
      columnCode: "status",
      columnDesc: "状态",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "状态",
      columnNameEn: "status",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      columnWidth: 220,
      companyId: "000000004",
      fieldCode: "status",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "",
      columnCode: "attachment",
      columnDesc: "附件",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "附件",
      columnNameEn: "attachment",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      columnWidth: 180,
      companyId: "000000004",
      fieldCode: "attachment",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "PQR",
      columnDesc: "PQR号",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "PQR号",
      columnNameEn: "PQR",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      columnWidth: 180,
      companyId: "000000004",
      fieldCode: "PQR",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "baseMaterial",
      columnDesc: "母材组别",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "母材组别",
      columnNameEn: "baseMaterial",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      columnWidth: 180,
      companyId: "000000004",
      fieldCode: "baseMaterial",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "thickness",
      columnDesc: "母材厚度范围",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "母材厚度范围",
      columnNameEn: "thickness",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      // columnWidth: 180,
      companyId: "000000004",
      fieldCode: "thickness",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },

    {
      billName: "summary",
      columnCode: "welding",
      columnDesc: "焊接方法",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "焊接方法",
      columnNameEn: "welding",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      // columnWidth: 180,
      companyId: "000000004",
      fieldCode: "welding",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "preheat",
      columnDesc: "焊后预热",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "焊后预热",
      columnNameEn: "preheat",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      // columnWidth: 180,
      companyId: "000000004",
      fieldCode: "preheat",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },

    {
      billName: "summary",
      columnCode: "weldMetal",
      columnDesc: "焊材",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "焊材",
      columnNameEn: "weldMetal",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      // columnWidth: 180,
      companyId: "000000004",
      fieldCode: "weldMetal",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "impact",
      columnDesc: "冲击",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "冲击",
      columnNameEn: "impact",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      // columnWidth: 180,
      companyId: "000000004",
      fieldCode: "impact",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "AI",
      columnDesc: "AI审核",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "AI审核",
      columnNameEn: "AI",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      // columnWidth: 180,
      companyId: "000000004",
      fieldCode: "AI",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
  ]);
  // 欧标表格列配置
  const tableColumns2 = ref([
    {
      billName: "",
      columnCode: "WPS",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "WPS号",
      columnNameEn: "WPS",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnWidth: 180,
      companyId: "000000004",
      fieldCode: "WPS",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "xiudingNo",
      columnDesc: "修订号",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "修订号",
      columnNameEn: "xiudingNo",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      columnWidth: 180,
      companyId: "000000004",
      fieldCode: "xiudingNo",
      updateId: null,
    },
    {
      billName: "",
      columnCode: "status",
      columnDesc: "状态",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "状态",
      columnNameEn: "status",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      columnWidth: 220,
      companyId: "000000004",
      fieldCode: "status",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "",
      columnCode: "attachment",
      columnDesc: "附件",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "附件",
      columnNameEn: "attachment",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      columnWidth: 180,
      companyId: "000000004",
      fieldCode: "attachment",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "gongyiNo",
      columnDesc: "工艺评定编号",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "工艺评定编号",
      columnNameEn: "gongyiNo",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      columnWidth: 180,
      companyId: "000000004",
      fieldCode: "gongyiNo",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "baseMaterial",
      columnDesc: "母材组别",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "母材组别",
      columnNameEn: "baseMaterial",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      columnWidth: 180,
      companyId: "000000004",
      fieldCode: "baseMaterial",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "connection",
      columnDesc: "接头类型",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "接头类型",
      columnNameEn: "connection",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      columnWidth: 320,
      companyId: "000000004",
      fieldCode: "connection",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "welding",
      columnDesc: "焊接方法",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "焊接方法",
      columnNameEn: "welding",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      // columnWidth: 180,
      companyId: "000000004",
      fieldCode: "welding",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "fillerMetal",
      columnDesc: "填充金属",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "填充金属",
      columnNameEn: "fillerMetal",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      // columnWidth: 180,
      companyId: "000000004",
      fieldCode: "fillerMetal",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },

    {
      billName: "summary",
      columnCode: "thickness",
      columnDesc: "母材厚度范围",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "母材厚度范围",
      columnNameEn: "thickness",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      // columnWidth: 180,
      companyId: "000000004",
      fieldCode: "thickness",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "weldMetal",
      columnDesc: "接头金属范围",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "接头金属范围",
      columnNameEn: "weldMetal",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      // columnWidth: 180,
      companyId: "000000004",
      fieldCode: "weldMetal",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
  ]);
  // 船标表格列配置
  const tableColumns3 = ref([
    {
      billName: "",
      columnCode: "WPS",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "WPS号",
      columnNameEn: "WPS",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnWidth: 180,
      companyId: "000000004",
      fieldCode: "WPS",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "xiudingNo",
      columnDesc: "修订号",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "修订号",
      columnNameEn: "xiudingNo",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      columnWidth: 180,
      companyId: "000000004",
      fieldCode: "xiudingNo",
      updateId: null,
    },
    {
      billName: "",
      columnCode: "status",
      columnDesc: "状态",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "状态",
      columnNameEn: "status",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      columnWidth: 220,
      companyId: "000000004",
      fieldCode: "status",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "",
      columnCode: "attachment",
      columnDesc: "附件",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "附件",
      columnNameEn: "attachment",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      columnWidth: 180,
      companyId: "000000004",
      fieldCode: "attachment",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "gongyiNo",
      columnDesc: "工艺评定编号",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "工艺评定编号",
      columnNameEn: "gongyiNo",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      columnWidth: 180,
      companyId: "000000004",
      fieldCode: "gongyiNo",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "baseMaterial",
      columnDesc: "母材组别",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "母材组别",
      columnNameEn: "baseMaterial",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      columnWidth: 180,
      companyId: "000000004",
      fieldCode: "baseMaterial",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "connection",
      columnDesc: "接头类型",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "接头类型",
      columnNameEn: "connection",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      columnWidth: 320,
      companyId: "000000004",
      fieldCode: "connection",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "welding",
      columnDesc: "焊接方法",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "焊接方法",
      columnNameEn: "welding",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      // columnWidth: 180,
      companyId: "000000004",
      fieldCode: "welding",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "fillerMetal",
      columnDesc: "填充金属",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "填充金属",
      columnNameEn: "fillerMetal",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      // columnWidth: 180,
      companyId: "000000004",
      fieldCode: "fillerMetal",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },

    {
      billName: "summary",
      columnCode: "thickness",
      columnDesc: "母材厚度范围",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "母材厚度范围",
      columnNameEn: "thickness",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      // columnWidth: 180,
      companyId: "000000004",
      fieldCode: "thickness",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
    {
      billName: "summary",
      columnCode: "weldMetal",
      columnDesc: "接头金属范围",
      columnId: 10,
      columnIsOrdery: 0,
      columnIsQuery: 0,
      columnName: "接头金属范围",
      columnNameEn: "weldMetal",
      columnOrderBy: 3,
      columnSort: "STRING",
      columnState: 1,
      columnStatic: "none",
      columnUserId: null,
      // columnWidth: 180,
      companyId: "000000004",
      fieldCode: "weldMetal",
      tableName: "VD_SYS_DATA_LOG",
      updateId: null,
    },
  ]);

  const { queryParams, form, rules } = toRefs(data);

  /** 查询列表 */
  function getList() {
    loading.value = true;
    listNotice(queryParams.value).then((response) => {
      tableData.value = response.rows;
      total.value = response.total;
      loading.value = false;
    });
  }

  /** 取消按钮 */
  function cancel() {
    open.value = false;
    reset();
  }

  /** 表单重置 */
  function reset() {
    form.value = {
      noticeId: undefined,
      noticeTitle: undefined,
      noticeType: undefined,
      noticeContent: undefined,
      status: "0",
    };
    proxy.resetForm("noticeRef");
  }

  /** 搜索按钮操作 */
  function handleQuery() {
    queryParams.value.pageNum = 1;
    getList();
  }

  /** 重置按钮操作 */
  function resetQuery() {
    proxy.resetForm("queryRef");
    handleQuery();
  }

  /** 新增按钮操作 */
  function handleAdd() {
    isAddMode.value = true;
    form.value = {
      noticeTitle: "",
      noticeContent: "",
      status: "",
      noticeType: "",
    };
    if (!showRightPanel.value && gridLayoutRef.value) {
      gridLayoutRef.value.toggleRightPanel();
    }
  }

  /**修改按钮操作 */
  function handleUpdate(row) {
    reset();
    const noticeId = row.noticeId || ids.value;
    getNotice(noticeId).then((response) => {
      form.value = response.data;
      open.value = true;
      title.value = "修改公告";
    });
  }

  // 处理面板切换事件
  const handlePanelToggle = (isOpen) => {
    showRightPanel.value = isOpen;

    // 如果关闭右侧面板，重置新增模式
    if (!isOpen) {
      isAddMode.value = false;
    }

    // 如果打开右侧面板且不是新增模式，才加载数据
    if (isOpen && !isAddMode.value) {
      //     if (currentRoleId.value) {
      //       // 如果已经有选中的角色ID，设置相应的表单数据
      //       if (roleDetail.value) {
      //         editForm.value = {
      //           ...JSON.parse(JSON.stringify(roleDetail.value)),
      //           menuCheckStrictly: true,
      //         };
      //         // 设置菜单树选中状态
      //         nextTick(() => {
      //           if (menuRef.value && roleDetail.value.menuIds) {
      //             menuRef.value.setCheckedKeys(roleDetail.value.menuIds);
      //           }
      //         });
      //       }
      //     } else if (tableData.value.length > 0) {
      //       // 如果没有选中行但有数据，默认选中当前显示的第一行
      //       const firstRow = tableData.value[0];
      //       if (firstRow && firstRow.roleId) {
      //         currentRowIndex.value = 0;
      //         currentRoleId.value = firstRow.roleId;
      //         // 使用深拷贝确保数据独立性
      //         roleDetail.value = JSON.parse(JSON.stringify(firstRow));
      //         editForm.value = {
      //           ...JSON.parse(JSON.stringify(firstRow)),
      //           menuCheckStrictly: true,
      //         };
      //         // 设置菜单树选中状态
      //         nextTick(() => {
      //           if (menuRef.value && firstRow.menuIds) {
      //             menuRef.value.setCheckedKeys(firstRow.menuIds);
      //           }
      //         });
      //       }
      //     }
    }
  };
  // 处理表格选择变化
  const handleSelectionChange = (selection) => {
    console.log("选中行:", selection);
    selectedRows.value = selection;
  };

  /** 提交按钮 */
  const submitForm = async () => {
    debugger
    // proxy.$refs["noticeRef"].validate((valid) => {
    //   if (valid) {
    //     debugger
    //     if (form.value.noticeId != undefined) {
    //       updateNotice(form.value).then((response) => {
    //         if (response.code == 200) {
    //           proxy.$modal.msgSuccess("修改成功");
    //           getList();
    //         }
    //       });
    //     } else {
    //       addNotice(form.value).then((response) => {
    //         if (response.code == 200) {
    //           proxy.$modal.msgSuccess("新增成功");
    //           getList();
    //         }
    //       });
    //     }
    //   }
    // });
    const wpssFormData = wpssRef.value.getFormData()
    console.log("wpssFormData", wpssFormData)
    proxy.$refs["wpssRef"]["wpsGbRef"].validate((valid) => {
      if (valid) {
        saveWpsForm(wpssFormData).then((res) => {
          if (res.code = 200) {
            proxy.$modal.msgSuccess("保存成功");
          }
        })
      }
    });
  }


  /** 删除按钮操作 */
  function handleDelete(row) {
    //   const noticeIds = row.noticeId || ids.value;
    // 检查是否有选中的行
    if (selectedRows.value.length === 0) {
      ElMessage.warning("无选中数据");
      return;
    }

    // 获取选中行的roleId数组
    const noticeIds = selectedRows.value.map((row) => row.noticeId);
    proxy.$modal
      .confirm("是否确认删除数据项？")
      .then(function () {
        return delNotice({ noticeIds: noticeIds });
      })
      .then(() => {
        getList();
        proxy.$modal.msgSuccess("删除成功");
        // 重置选中状态
        selectedRows.value = [];

        // 重置表格组件的选中状态
        if (customTableRef.value) {
          customTableRef.value.clearSelection();
        }
      })
      .catch(() => { });
  }

  // 处理搜索
  const handleSearch = (value) => {
    currentSearchText.value = value || "";
    queryParams.value.searchValue = currentSearchText.value; // Assign to roleName
    queryParams.value.pageNum = 1; // Reset page number
    hasMoreData.value = true;
    getList();
  };

  // 处理清空
  const handleClear = () => {
    currentSearchText.value = "";
    queryParams.value.pageNum = 1;
    queryParams.value.searchValue = ""; // Ensure text search criteria is cleared
    hasMoreData.value = true;
    getList();
  };

  // 修改handleRowClick方法，初始化权限数据
  const handleRowClick = (row, rowIndex) => {
    isAddMode.value = false;
    currentRowIndex.value = rowIndex;
    currentRoleId.value = row.roleId;

    // 使用深拷贝确保数据独立性
    //   roleDetail.value = JSON.parse(JSON.stringify(row));
    form.value = {
      ...JSON.parse(JSON.stringify(row)),
    };

    if (!showRightPanel.value && gridLayoutRef.value) {
      gridLayoutRef.value.toggleRightPanel();
    }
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
      // 处理保存操作（编辑或新增）
      submitForm();
    }
  };

  // 刷新
  const handleRefresh = () => {
    currentSearchText.value = "";
    queryParams.value = {
      roleName: "",
      pageNum: 1,
      pageSize: 200,
    };
    // 关闭右侧面板
    if (showRightPanel.value && gridLayoutRef.value) {
      gridLayoutRef.value.toggleRightPanel();
    }
    isAddMode.value = false;
    getList();
  };

  // 生命周期钩子
  onMounted(() => {
    //   getList();
  });
  </script>

  <style lang="scss" scoped>
  /* 可以根据需要添加自定义样式 */
  .app-container {
    padding: 10px;
    height: calc(100vh - 123px);
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;

    //header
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
        cursor: pointer;
      }

      .btn-style.disabled {
        opacity: 0.5;
        cursor: not-allowed;
        pointer-events: none;
      }
    }

    .inner-card {
      background-color: #3f444d;
      height: 36px;
      border-radius: 8px;
      padding: 4px 6px 4px 6px;
      box-shadow: -2px -2px 10px 0px rgba(0, 18, 45, 0.35) inset,
        2px 2px 10px 0px rgba(0, 18, 45, 0.35) inset,
        -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
        4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset;
      width: auto;
      display: inline-flex;

      .icon-container {
        display: flex;
        gap: 6px;
        align-items: center;
        height: 100%;
      }
    }

    .icon-item {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 30px;
      height: 30px;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.3s ease;
      color: #ffffff;

      .el-icon {
        font-size: 18px;
      }

      img {
        width: 24px;
        height: 24px;
      }

      &:hover:not(.disabled) {
        background-color: rgba(255, 255, 255, 0.1);
      }

      &.active:not(.disabled) {
        background-color: rgba(248, 182, 45, 0.2);
        box-shadow: -1px -1px 4px 0px rgba(225, 246, 255, 0.3) inset,
          1px 1px 4px 0px rgba(0, 18, 45, 0.8) inset;
      }

      &.active:not(.disabled) .el-icon {
        color: #febf3b;
      }

      &.disabled {
        opacity: 0.5;
        cursor: not-allowed;
        pointer-events: none;

        &:hover {
          background-color: transparent;
        }
      }

      // 置灰效果
      &.disabled img {
        filter: grayscale(100%) brightness(0.6);
        opacity: 0.6;
      }

      &.grayscale img {
        filter: grayscale(100%);
        opacity: 0.6;
      }
    }

    .search {
      flex: 1;
      max-width: 300px;
      display: flex;
      margin-left: 10px;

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



    /* 栅栏布局相关样式 */
    .grid-layout {
      display: flex;
      flex: 1;
      //  gap: 10px;
      position: relative;
      transition: all 0.3s ease;
      min-height: 0;
      margin-top: 10px;
      overflow: hidden;

      /* 隐藏右侧面板时的样式 */
      &.hide-right {
        .right-panel {
          max-width: 0;
          flex: 0;
          padding: 0;
          margin: 0;
          opacity: 0;
          overflow: hidden;
          pointer-events: none;
          /* 禁用鼠标事件 */
        }

        .left-panel {
          flex: 1;
          width: 100%;
        }
      }

      /* 左侧面板 */
      .left-panel {
        flex: 1;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        transition: all 0.3s ease;
        min-height: 0;
        background-color: #272f38;
        border-radius: 8px;
        box-shadow: -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
          2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
          -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
        padding: 10px;
      }
    }

    :deep(.right-panel) {
      background: #272f38;
      border-radius: 8px;
      box-shadow: -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
        2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
        -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
      padding: 10px;
      transition: all 0.3s ease;
      min-height: 0;
      display: flex;
      flex-direction: column;
      overflow: hidden;

      .panel-title {
        display: flex;
        width: 140px;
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
        line-height: 35px;
      }

      .right-content {
        flex: 1;
        display: flex;
        flex-direction: column;
        border-radius: 10px;
        // background: #3f444d;
        box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
          4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
          -4px -4px 10px 0px rgba(59, 68, 81, 0.5),
          6px 6px 10px 0px rgba(0, 0, 0, 0.5);
        padding: 15px;
        overflow: auto;
        color: #333;
        background-color: #ffffff;

        &::-webkit-scrollbar {
          display: none;
          /* 隐藏滚动条 */
          width: 0 !important;
          /* 确保没有滚动条宽度 */
        }

        /* 隐藏 Firefox 浏览器的滚动条 */
        scrollbar-width: none;
        /* Firefox */

        /* 隐藏 IE/Edge 浏览器的滚动条 */
        -ms-overflow-style: none;
        /* IE and Edge */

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
        }

        .menu-form {
          flex: 1;
          overflow: auto;
          scrollbar-width: none;
          /* Firefox */
          -ms-overflow-style: none;
          /* IE/Edge */
          max-height: calc(100vh - 235px);
          /* 限制最大高度，防止内容溢出 */

          &::-webkit-scrollbar {
            display: none;
            /* Chrome/Safari/Opera */
          }

          /* 表单样式，适配右侧面板 */
          :deep(.el-form) {
            padding: 5px;
            height: 100%;
            overflow: hidden;
            display: flex;
            flex-direction: column;

            .el-form-item {
              margin-bottom: 0px;

              .el-form-item__label {
                color: #ffffff;
                font-weight: 500;
                font-size: 13px;
              }

              .el-input__wrapper,
              .el-textarea__wrapper {
                background-color: #fcfefd !important;
                border-radius: 8px !important;
                box-shadow: 0px 0px 0px 0px rgba(59, 68, 81, 0.75),
                  0px 0px 0px 0px rgba(0, 0, 0, 0.75) !important;
                border: none !important;
              }

              .el-input__inner,
              .el-textarea__inner {
                color: #3f444d !important;
                // border: 1px solid #333;
              }
            }

            .el-select__wrapper {
              background-color: rgba(0, 0, 0, 0) !important;
              border-radius: 0px !important;
              box-shadow: 0px 0px 0px 0px rgba(59, 68, 81, 0.75),
                0px 0px 0px 0px rgba(0, 0, 0, 0.75) !important;
              border: none !important;
            }


            /* 树选择器样式 */
            .el-tree-select {
              width: 100% !important;

              .el-select__wrapper {
                background-color: #fcfefd !important;
                border-radius: 0px !important;
                box-shadow: 0px 0px 0px 0px rgba(59, 68, 81, 0.75),
                  0px 0px 0px 0px rgba(0, 0, 0, 0.75) !important;
                border: none !important;
              }
            }

            /* 单选按钮样式 */
            .el-radio-group {
              .el-radio {
                // margin-right: 15px;
                // margin-bottom: 8px;

                .el-radio__label {
                  color: #ffffff;
                  font-size: 13px;
                }

                .el-radio__inner {
                  width: 16px !important;
                  height: 16px !important;
                  border-radius: 4px !important;
                  background: #fcfefd !important;
                  border-color: transparent !important;
                  box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
                    -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
                }

                &.is-checked .el-radio__inner {
                  background-color: #00558d !important;
                }
              }
            }

            /* 数字输入框样式 */
            .el-input-number {
              width: 100%;

              .el-input-number__decrease,
              .el-input-number__increase {
                background-color: #fcfefd !important;
                border-color: transparent !important;
                color: #272f38 !important;
                border-radius: 8px !important;
                box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
                  -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
              }
            }

            /* 表单操作按钮 */
            .form-actions {
              display: flex;
              justify-content: flex-end;
              margin-top: 20px;
              gap: 10px;
              margin-bottom: 5px;

              .el-button {
                height: 36px;
                font-size: 14px;

                &.el-button--primary {
                  background-color: #00558d;
                  border-color: #00558d;
                  color: #ffffff;
                  box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
                    4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset;

                  &:hover {
                    background-color: #006bb4;
                  }
                }

                &.el-button--default {
                  background-color: #3f444d;
                  border-color: #3f444d;
                  color: #ffffff;
                  box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
                    4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset;

                  &:hover {
                    background-color: #4a5058;
                  }
                }
              }
            }
          }
        }
      }
    }

    :deep(.el-form-item) {
      margin-bottom: 0px;

      .el-form-item__label {
        color: #ffffff;
        font-weight: 500;
        font-size: 13px;
      }

      .el-input {
        font-size: 11px;
      }

      .el-input__wrapper,
      .el-textarea__wrapper {
        background-color: #fcfefd !important;
        border-radius: 8px !important;
        box-shadow: 0px 0px 0px 0px rgba(59, 68, 81, 0.75),
          0px 0px 0px 0px rgba(0, 0, 0, 0.75) !important;
        border: none !important;
      }

      .el-input__inner,
      .el-textarea__inner {
        color: #3f444d !important;
        // border: 1px solid #333;
      }
    }

    :deep(.el-textarea) {
      background-color: #fcfefd !important;
      border-radius: 8px !important;
      box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
        4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
      border: none !important;
    }

    /* 单选按钮样式 */
    :deep(.el-radio-group) {
      .el-radio {
        margin-right: 5px;
        // margin-bottom: 8px;

        .el-radio__label {
          color: #333;
          font-size: 12px;
        }

        .el-radio__inner {
          width: 16px !important;
          height: 16px !important;
          border-radius: 4px !important;
          background: #fcfefd !important;
          border-color: transparent !important;
          box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
            -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
        }

        &.is-checked .el-radio__inner {
          background-color: #00558d !important;
        }
      }
    }

    /* 栅栏控制图标样式 */
    .grid-control-icon {
      position: absolute;
      right: 33.5%;
      top: 50%;
      transform: translateY(-50%);
      width: 36px;
      height: 120px;
      // background-color: #3F444D;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      z-index: 100;
      transition: all 0.3s ease;

      img {
        width: 100%;
        height: 100%;
      }

      &.active {
        background-color: rgba(248, 182, 45, 0.1);
      }
    }

    /* 右侧面板隐藏时的图标样式 */
    .grid-layout.hide-right+.grid-control-icon {
      right: 10px;
    }

    /* 隐藏PageHeader右侧图标区域 */
    :deep(.page-header .search-section .right-icons) {
      display: none !important;
    }

    /* 自定义操作按钮样式 */
    :deep(.operation-buttons) {
      display: flex;
      justify-content: center;
      gap: 10px;
      width: 100%;
      padding: 5px;

      .operation-btn {
        background-color: white !important;
        color: #00558d;
        border: none;
        border-radius: 4px;
        padding: 4px 10px;
        cursor: pointer;
        font-size: 14px;
        margin: 0 2px;
      }
    }

    /* 自定义图标样式 */
    :deep(svg.icon) {
      color: #febf3b;
    }
  }

  .table-scroll-area {
    flex: 1;
    min-height: 0;
    overflow: auto;
    scrollbar-width: none;
    /* Firefox */
    -ms-overflow-style: none;
    /* IE/Edge */
  }

  .table-scroll-area::-webkit-scrollbar {
    display: none;
    /* Chrome/Safari/Opera */
  }

  .tab-item {
    display: inline-block;
    width: 100px;
    height: 36px;
    line-height: 36px;
    text-align: center;
    cursor: pointer;
    color: #ffffff;
    font-size: 14px;
    border-radius: 8px;
    background-color: #3f444d;
    border-color: transparent;
    transition: all 0.3s ease;
    margin-right: 3px;
    box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
      -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
      2px 2px 4px 0px rgba(0, 0, 0, 0.75);

    &.active {
      background-color: #469cd5;
      box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
        -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
      color: #272f38;
      font-size: 14px;
      border-color: transparent;
    }
  }
  </style>
