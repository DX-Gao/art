<template>
  <div class="app-container">
    <div class="header-style mt5">
      <div class="inner-card">
        <div class="icon-container">
          <div class="icon-item">
            <img src="@/assets/left_icons/add.svg" alt="Add" />
          </div>
          <div class="icon-item">
            <img src="@/assets/left_icons/file.svg" alt="Add" />
          </div>
          <div class="icon-item">
            <img src="@/assets/header_icons/refresh.svg" alt="Add" />
          </div>
          <div class="icon-item">
            <img src="@/assets/left_icons/delete.svg" alt="Add" />
          </div>
        </div>
      </div>
      <!-- <div class="trapezoid-breadcrumb">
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
      </div> -->
      <div class="search">
        <el-input
          v-model="searchValue"
          :placeholder="searchPlaceholder"
          class="search-input"
          clearable
        >
          <template #prefix>
            <el-icon class="search-icon"><search /></el-icon>
          </template>
        </el-input>
        <div class="btn-style" style="width: 90px; margin-left: 10px">搜索</div>
      </div>
    </div>

    <!-- 使用栅栏布局组件 -->
    <GridLayout
      ref="gridLayoutRef"
      v-model:showRightPanel="showRightPanel"
      :showGridIcon="showGridIcon"
      :defaultRightPanelWidth="33"
      storageKey="roleRightPanelWidth"
      @panel-toggle="handlePanelToggle"
    >
      <!-- 左侧面板内容 -->
      <template #left-panel>
        <!--tab切换-->
        <div style="display: flex; align-items: center; margin-bottom: 4px">
          <div
            v-for="item in tabList"
            :key="item.value"
            class="tab-item"
            :class="{ active: activeTab === item.value }"
            @click="changeActiveTab(item.value)"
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
          <!--上面表格 height="100%" -->
          <CustomTable
            ref="customTableRef"
            :data="tableData"
            :columns="tableColumns"
            :loading="loading"
            :showSelection="false"
            :showSearchIcons="false"
            :showTotalCount="false"
            @selection-change="handleSelectionChange"
            @column-change="handleColumnChange"
            @row-click="handleRowClick"
            @cell-update="handleCellUpdate"
            @sort-change="handleSortChange"
          >
            <template #rizhi="{ row }">
              <img src="@/assets/tab/detail.png" />
            </template>
            <template #shengchanjindu="{ row }">
              <div v-if="row.shengchanjindu" style="display: flex; gap: 10px">
                <div
                  v-for="item in row.shengchanjindu"
                  class="process-item"
                  :style="{
                    backgroundColor: getWusunColor(item.status),
                    border: item.status == 4 ? '3px solid #002762' : '',
                  }"
                >
                  {{ item.name }}
                  <!-- <img
                    v-if="item.status == 2"
                    style="
                      position: absolute;
                      right: -5px;
                      top: -5px;
                      z-index: 9999;
                    "
                    src="@/assets/tab/error.png"
                  />
                  <img
                    v-if="item.status == 1"
                    style="position: absolute"
                    src="@/assets/tab/ok.png"
                  /> -->
                </div>
              </div>
            </template>
            <template #lingquren="{ row }">
              <el-button type="primary" @click="choose">领取人</el-button>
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
      <!-- <template #right-panel>
        <div class="right-content">
          <el-form
            ref="noticeRef"
            :model="form"
            :rules="rules"
            label-width="100px"
          >
            <el-row>
              <el-col :span="24">
                <el-form-item prop="noticeType" label="焊材编号">
                  <el-select v-model="form.kucun">
                    <el-option
                      v-for="item in typeOptions"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="一级库库批次">
                  <el-select v-model="form.noticeType">
                    <el-option
                      v-for="item in typeOptions"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="牌号">
                  <el-input v-model="form.paihao" placeholder="" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="规格">
                  <el-input v-model="form.guige" placeholder="" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="类型">
                  <el-input v-model="form.leixing" placeholder="" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="特殊属性">
                  <el-input v-model="form.teshu" placeholder="" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="指定令号">
                  <el-input v-model="form.linghao" placeholder="" />
                </el-form-item>
              </el-col>

              <el-col :span="24">
                <el-form-item label="厂家">
                  <el-select v-model="form.changjia">
                    <el-option
                      v-for="item in typeOptions"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="厂家批号">
                  <el-input v-model="form.pihao" placeholder="" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="入库数量" prop="noticeTitle">
                  <el-input v-model="form.xingtai" placeholder="" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="二级库库位">
                  <el-select v-model="form.kuwei" placeholder="">
                    <el-option
                      v-for="item in typeOptions"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="备注">
                  <el-input
                    v-model="form.beizhu"
                    row="3"
                    type="textarea"
                    placeholder="请输入备注"
                  />
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </template> -->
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
// import wps from "../components/aps/index.vue";
// import ped from "../components/ped/index.vue";
// import wpss from "../components/wpss/index.vue";
// import test from "../components/test/index.vue";
const { proxy } = getCurrentInstance();
const { sys_notice_status, sys_notice_type } = proxy.useDict(
  "sys_notice_status",
  "sys_notice_type"
);
// 当前搜索文本
const currentSearchText = ref("");
import { useI18n } from "vue-i18n";
import { status } from "nprogress";
import { translate } from "element-plus";
import { sl } from "element-plus/es/locales.mjs";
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

const isAddMode = ref(false);
const showRightPanel = ref(false);
const showGridIcon = ref(false);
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
    name: "待检任务",
    value: "0",
  },
  {
    name: "已检任务",
    value: "1",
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
    noticeTitle: [{ required: true, message: "不能为空", trigger: "blur" }],
    noticeType: [{ required: true, message: "不能为空", trigger: "change" }],
  },
});

// 上方数据状态
const tableData = ref([
  {
    linghao: "25LHJ001",
    hanfengbianhao: "A1",
    shengchanjindu: [
      {
        name: "电焊",
        status: "1",
      },
      {
        name: "GTAW",
        status: "4",
      },
      {
        name: "SMAW",
        status: "1",
      },
      {
        name: "SAW",
        status: "1",
      },
    ],
    baojianbanzu: "",
    baojianren: "张三",
    baojianshijian: "20260121",
    wusunjiancexiang: "1,2,3",
    morenjianyanyuan: "Q001",
    lingquren: "",
    zhuangtai: "已检",
    jianyanshijian: "20260121",
  },
  {
    linghao: "25LHJ001",
    hanfengbianhao: "A1",
    shengchanjindu: [
      {
        name: "电焊",
        status: "1",
      },
      {
        name: "GTAW",
        status: "1",
      },
      {
        name: "SMAW",
        status: "4",
      },
      {
        name: "SAW",
        status: "1",
      },
    ],
    baojianbanzu: "",
    baojianren: "张三",
    baojianshijian: "20260121",
    wusunjiancexiang: "1,2,3",
    morenjianyanyuan: "Q001",
    lingquren: "",
    zhuangtai: "已检",
    jianyanshijian: "20260121",
  },
  {
    linghao: "25LHJ001",
    hanfengbianhao: "A1",
    shengchanjindu: [
      {
        name: "电焊",
        status: "4",
      },
      {
        name: "GTAW",
        status: "1",
      },
      {
        name: "SMAW",
        status: "1",
      },
      {
        name: "SAW",
        status: "1",
      },
    ],
    baojianbanzu: "",
    baojianren: "张三",
    baojianshijian: "20260121",
    wusunjiancexiang: "1,2,3",
    morenjianyanyuan: "Q001",
    lingquren: "",
    zhuangtai: "已检",
    jianyanshijian: "20260121",
  },
  {
    linghao: "25LHJ001",
    hanfengbianhao: "A1",
    shengchanjindu: [
      {
        name: "电焊",
        status: "1",
      },
      {
        name: "GTAW",
        status: "4",
      },
      {
        name: "SMAW",
        status: "1",
      },
      {
        name: "SAW",
        status: "1",
      },
    ],
    baojianbanzu: "",
    baojianren: "张三",
    baojianshijian: "20260121",
    wusunjiancexiang: "1,2,3",
    morenjianyanyuan: "Q001",
    lingquren: "",
    zhuangtai: "已检",
    jianyanshijian: "20260121",
  },
  {
    linghao: "25LHJ001",
    hanfengbianhao: "A1",
    shengchanjindu: [
      {
        name: "电焊",
        status: "1",
      },
      {
        name: "GTAW",
        status: "4",
      },
      {
        name: "SMAW",
        status: "1",
      },
      {
        name: "SAW",
        status: "1",
      },
    ],
    baojianbanzu: "",
    baojianren: "张三",
    baojianshijian: "20260121",
    wusunjiancexiang: "1,2,3",
    morenjianyanyuan: "Q001",
    lingquren: "",
    zhuangtai: "已检",
    jianyanshijian: "20260121",
  },
  {
    linghao: "25LHJ001",
    hanfengbianhao: "A1",
    shengchanjindu: [
      {
        name: "电焊",
        status: "1",
      },
      {
        name: "GTAW",
        status: "4",
      },
      {
        name: "SMAW",
        status: "1",
      },
      {
        name: "SAW",
        status: "1",
      },
    ],
    baojianbanzu: "",
    baojianren: "张三",
    baojianshijian: "20260121",
    wusunjiancexiang: "1,2,3",
    morenjianyanyuan: "Q001",
    lingquren: "",
    zhuangtai: "已检",
    jianyanshijian: "20260121",
  },
  {
    linghao: "25LHJ001",
    hanfengbianhao: "A1",
    shengchanjindu: [
      {
        name: "电焊",
        status: "1",
      },
      {
        name: "GTAW",
        status: "4",
      },
      {
        name: "SMAW",
        status: "1",
      },
      {
        name: "SAW",
        status: "1",
      },
    ],
    baojianbanzu: "",
    baojianren: "张三",
    baojianshijian: "20260121",
    wusunjiancexiang: "1,2,3",
    morenjianyanyuan: "Q001",
    lingquren: "",
    zhuangtai: "已检",
    jianyanshijian: "20260121",
  },
  {
    linghao: "25LHJ001",
    hanfengbianhao: "A1",
    shengchanjindu: [
      {
        name: "电焊",
        status: "1",
      },
      {
        name: "GTAW",
        status: "4",
      },
      {
        name: "SMAW",
        status: "1",
      },
      {
        name: "SAW",
        status: "1",
      },
    ],
    baojianbanzu: "",
    baojianren: "张三",
    baojianshijian: "20260121",
    wusunjiancexiang: "1,2,3",
    morenjianyanyuan: "Q001",
    lingquren: "",
    zhuangtai: "已检",
    jianyanshijian: "20260121",
  },
  {
    linghao: "25LHJ001",
    hanfengbianhao: "A1",
    shengchanjindu: [
      {
        name: "电焊",
        status: "1",
      },
      {
        name: "GTAW",
        status: "4",
      },
      {
        name: "SMAW",
        status: "1",
      },
      {
        name: "SAW",
        status: "1",
      },
    ],
    baojianbanzu: "",
    baojianren: "张三",
    baojianshijian: "20260121",
    wusunjiancexiang: "1,2,3",
    morenjianyanyuan: "Q001",
    lingquren: "",
    zhuangtai: "已检",
    jianyanshijian: "20260121",
  },
  {
    linghao: "25LHJ001",
    hanfengbianhao: "A1",
    shengchanjindu: [
      {
        name: "电焊",
        status: "1",
      },
      {
        name: "GTAW",
        status: "4",
      },
      {
        name: "SMAW",
        status: "1",
      },
      {
        name: "SAW",
        status: "1",
      },
    ],
    baojianbanzu: "",
    baojianren: "张三",
    baojianshijian: "20260121",
    wusunjiancexiang: "1,2,3",
    morenjianyanyuan: "Q001",
    lingquren: "",
    zhuangtai: "已检",
    jianyanshijian: "20260121",
  },
  {
    linghao: "25LHJ001",
    hanfengbianhao: "A1",
    shengchanjindu: [
      {
        name: "电焊",
        status: "1",
      },
      {
        name: "GTAW",
        status: "4",
      },
      {
        name: "SMAW",
        status: "1",
      },
      {
        name: "SAW",
        status: "1",
      },
    ],
    baojianbanzu: "",
    baojianren: "张三",
    baojianshijian: "20260121",
    wusunjiancexiang: "1,2,3",
    morenjianyanyuan: "Q001",
    lingquren: "",
    zhuangtai: "已检",
    jianyanshijian: "20260121",
  },
  {
    linghao: "25LHJ001",
    hanfengbianhao: "A1",
    shengchanjindu: [
      {
        name: "电焊",
        status: "1",
      },
      {
        name: "GTAW",
        status: "4",
      },
      {
        name: "SMAW",
        status: "1",
      },
      {
        name: "SAW",
        status: "1",
      },
    ],
    baojianbanzu: "",
    baojianren: "张三",
    baojianshijian: "20260121",
    wusunjiancexiang: "1,2,3",
    morenjianyanyuan: "Q001",
    lingquren: "",
    zhuangtai: "已检",
    jianyanshijian: "20260121",
  },
  {
    linghao: "25LHJ001",
    hanfengbianhao: "A1",
    shengchanjindu: [
      {
        name: "电焊",
        status: "1",
      },
      {
        name: "GTAW",
        status: "4",
      },
      {
        name: "SMAW",
        status: "1",
      },
      {
        name: "SAW",
        status: "1",
      },
    ],
    baojianbanzu: "",
    baojianren: "张三",
    baojianshijian: "20260121",
    wusunjiancexiang: "1,2,3",
    morenjianyanyuan: "Q001",
    lingquren: "",
    zhuangtai: "已检",
    jianyanshijian: "20260121",
  },
  {
    linghao: "25LHJ001",
    hanfengbianhao: "A1",
    shengchanjindu: [
      {
        name: "电焊",
        status: "1",
      },
      {
        name: "GTAW",
        status: "4",
      },
      {
        name: "SMAW",
        status: "1",
      },
      {
        name: "SAW",
        status: "1",
      },
    ],
    baojianbanzu: "",
    baojianren: "张三",
    baojianshijian: "20260121",
    wusunjiancexiang: "1,2,3",
    morenjianyanyuan: "Q001",
    lingquren: "",
    zhuangtai: "已检",
    jianyanshijian: "20260121",
  },
]);

// 国标表格列配置
const tableColumns = ref([
  {
    billName: "summary",
    columnCode: "linghao",
    columnDesc: "令号",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "令号",
    columnNameEn: "linghao",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "linghao",
    updateId: null,
  },
  {
    billName: "",
    columnCode: "hanfengbianhao",
    columnDesc: "接头编号",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "接头编号",
    columnNameEn: "hanfengbianhao",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "hanfengbianhao",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "",
    columnCode: "shengchanjindu",
    columnDesc: "生产进度",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "生产进度",
    columnNameEn: "shengchanjindu",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 340,
    companyId: "000000004",
    fieldCode: "shengchanjindu",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
    slot: "shengchanjindu"
  },
  {
    billName: "",
    columnCode: "baojianbanzu",
    columnDesc: "报检班组",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "报检班组",
    columnNameEn: "baojianbanzu",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "baojianbanzu",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "",
    columnCode: "baojianren",
    columnDesc: "报检人",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "报检人",
    columnNameEn: "baojianren",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "baojianren",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "baojianshijian",
    columnDesc: "报检时间",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "报检时间",
    columnNameEn: "baojianshijian",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "baojianshijian",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "wusunjiancexiang",
    columnDesc: "无损检测项",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "无损检测项",
    columnNameEn: "wusunjiancexiang",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "wusunjiancexiang",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "morenjianyanyuan",
    columnDesc: "默认检验员",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "默认检验员",
    columnNameEn: "morenjianyanyuan",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 180,
    companyId: "000000004",
    fieldCode: "morenjianyanyuan",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "lingquren",
    columnDesc: "领取人",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "领取人",
    columnNameEn: "lingquren",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 180,
    companyId: "000000004",
    fieldCode: "lingquren",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
    slot: "lingquren"
  },
  {
    billName: "summary",
    columnCode: "zhuangtai",
    columnDesc: "状态",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "状态",
    columnNameEn: "zhuangtai",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "zhuangtai",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "jianyanshijian",
    columnDesc: "检验时间",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "检验时间",
    columnNameEn: "jianyanshijian",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "jianyanshijian",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  }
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

const getWusunColor = (status) => {
  switch (status) {
    case "1":
      return "#CCD4DB"; // 灰色 - 未完成状态
    case "2":
      return "#FF6969"; // 红色 - 已合格完成状态
    case "3":
      return "#FAAC57"; // 橘色 - 异常
    case "4":
      return "#A1D1FF"; // 蓝色 - NCR异常
    case "5":
      return "#92D073"; // 绿色 - NCR异常
    default:
      return "#ffffff"; // 默认白色J
  }
};

// const tableCellStyle = ({ row, column, rowIndex, columnIndex }) => {
//   // 假设你想修改第3列(索引为2)的背景色
//   if (columnIndex === 2 || columnIndex === 3) {
//     return {
//       backgroundColor: "#ECFDF3",
//       // boxShadow: "translate",
//       // boxShadow:
//       //   "-6px -6px 18px 0 rgba(59, 68, 81, 0.75), 4px 4px 18px 0 rgba(0, 0, 0, 0.75)",
//     };
//   } else if (columnIndex === 4 || columnIndex === 5) {
//     return { backgroundColor: "#f0f9eb" };
//   }
//   return {};
// };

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
  // if (!showRightPanel.value && gridLayoutRef.value) {
  //   gridLayoutRef.value.toggleRightPanel();
  // }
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
  proxy.$refs["noticeRef"].validate((valid) => {
    if (valid) {
      if (form.value.noticeId != undefined) {
        updateNotice(form.value).then((response) => {
          if (response.code == 200) {
            proxy.$modal.msgSuccess("修改成功");
            getList();
          }
        });
      } else {
        addNotice(form.value).then((response) => {
          if (response.code == 200) {
            proxy.$modal.msgSuccess("新增成功");
            getList();
          }
        });
      }
    }
  });
};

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
    .catch(() => {});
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

  // if (!showRightPanel.value && gridLayoutRef.value) {
  //   gridLayoutRef.value.toggleRightPanel();
  // }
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
  // if (showRightPanel.value && gridLayoutRef.value) {
  //   gridLayoutRef.value.toggleRightPanel();
  // }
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
  padding: 4px;
  height: calc(100vh - 123px);
  background-color: #272f38;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;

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
        pointer-events: none; /* 禁用鼠标事件 */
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
  /* 右侧面板 */
  :deep(.right-panel) {
    flex: 0 0 33%;
    max-width: 33%;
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
      background: #3f444d;
      box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
        4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
        -4px -4px 10px 0px rgba(59, 68, 81, 0.5),
        6px 6px 10px 0px rgba(0, 0, 0, 0.5);
      padding: 15px;
      overflow: auto;
      color: #333;
      &::-webkit-scrollbar {
        display: none; /* 隐藏滚动条 */
        width: 0 !important; /* 确保没有滚动条宽度 */
      }

      /* 隐藏 Firefox 浏览器的滚动条 */
      scrollbar-width: none; /* Firefox */

      /* 隐藏 IE/Edge 浏览器的滚动条 */
      -ms-overflow-style: none; /* IE and Edge */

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
        scrollbar-width: none; /* Firefox */
        -ms-overflow-style: none; /* IE/Edge */
        max-height: calc(100vh - 235px); /* 限制最大高度，防止内容溢出 */

        &::-webkit-scrollbar {
          display: none; /* Chrome/Safari/Opera */
        }

        /* 表单样式，适配右侧面板 */
        :deep(.el-form) {
          padding: 5px;
          height: 100%;
          overflow: hidden;
          display: flex;
          flex-direction: column;

          .el-form-item {
            margin-bottom: 15px;

            .el-form-item__label {
              color: #ffffff;
              font-weight: 500;
              font-size: 13px;
            }

            .el-input__wrapper,
            .el-textarea__wrapper {
              background-color: #fcfefd !important;
              border-radius: 8px !important;
              box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
                4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
              border: none !important;
            }

            .el-input__inner,
            .el-textarea__inner {
              color: #3f444d !important;
            }
          }

          /* 树选择器样式 */
          .el-tree-select {
            width: 100% !important;

            .el-select__wrapper {
              background-color: #fcfefd !important;
              border-radius: 8px !important;
              box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
                4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
              border: none !important;
            }
          }

          /* 单选按钮样式 */
          .el-radio-group {
            .el-radio {
              margin-right: 15px;
              margin-bottom: 8px;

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
    margin-bottom: 15px;

    .el-form-item__label {
      color: #ffffff;
      font-weight: 500;
      font-size: 13px;
    }

    .el-input__wrapper,
    .el-textarea__wrapper {
      background-color: #fcfefd !important;
      border-radius: 8px !important;
      box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
        4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
      border: none !important;
    }

    .el-input__inner,
    .el-textarea__inner {
      color: #3f444d !important;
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
      margin-right: 15px;
      margin-bottom: 8px;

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
  .grid-layout.hide-right + .grid-control-icon {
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
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE/Edge */
}
.table-scroll-area::-webkit-scrollbar {
  display: none; /* Chrome/Safari/Opera */
}

.tab-item {
  display: inline-block;
  // width: 100px;
  padding: 0 10px;
  height: 36px;
  line-height: 36px;
  text-align: center;
  cursor: pointer;
  color: #ffffff;
  font-size: 14px;
  border-radius: 8px 8px 0 0;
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
    gap: 16px;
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
}
.search {
  width: 235px;
  display: flex;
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

.underline {
  color: #1890ff;
  font-family: "Alibaba PuHuiTi 3.0";
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  text-decoration-line: underline;
  text-decoration-style: solid;
  text-decoration-skip-ink: auto;
  text-decoration-thickness: auto;
  text-underline-offset: auto;
  text-underline-position: from-font;
}
.exception {
  border-radius: 4px;
  // border: 1px solid #ffa39e;
  // background: #fff1f0;
  padding: 2px 8px;
  display: flex;
  width: 72px;
  justify-content: center;
  align-items: center;
  // color: #f5222d;
  font-size: 16px;
}
.xingzhi {
  display: flex;
  padding: 2px 6px;
  // justify-content: space-between;
  &.isActive {
    background-color: #ccd4db;
    border-radius: 4px;
    color: #94a0b8;
    // padding: 2px;
  }
}
:deep(.bottom-table .el-table__row) {
  // box-shadow: none !important;
  td {
    &:nth-child(3),
    &:nth-child(4) {
      // background-color: #ecfdf3 !important;
      // border-left: 1px soild #94a0b8;
      // box-shadow: -6px -6px 18px 0 rgba(59, 68, 81, 0.75),
      //   4px 4px 18px 0 rgba(0, 0, 0, 0.75) !important;
    }

    &:nth-child(5),
    &:nth-child(6) {
      // background-color: #fef3f2 !important;
      // box-shadow: -6px -6px 18px 0 rgba(59, 68, 81, 0.75),
      //   4px 4px 18px 0 rgba(0, 0, 0, 0.75) !important;
    }
  }

}
.process-item {
    display: flex;
    padding: 4px 8px;
    justify-content: center;
    align-items: center;
    gap: 16px;
    width: 100px;
    font-size: 16px;
    font-weight: 500;
    border-radius: 15px;
    color: #272f38;
    position: relative;
    z-index: 1;
    margin: 5px 0 0 0;
}
</style>
