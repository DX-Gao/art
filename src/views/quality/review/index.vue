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
          <!--上面表格-->
          <CustomTable
            ref="customTableRef"
            :data="tableData"
            :columns="tableColumns"
            :loading="loading"
            height="265px"
            :showSelection="false"
            :showSearchIcons="false"
            :showTotalCount="false"
            @selection-change="handleSelectionChange"
            @column-change="handleColumnChange"
            @row-click="handleRowClick"
            @cell-update="handleCellUpdate"
            @sort-change="handleSortChange"
          >
            <template #linghao="{ row }">
              <span class="underline">{{ row.linghao }}</span>
            </template>
            <template #hanfeng="{ row }">
              <span class="underline">{{ row.hanfeng }}</span>
            </template>
            <template #status="{ row }">
              <span
                v-if="row.status === '1'"
                class="exception"
                style="
                  border: 1px solid #b7eb8f;
                  background: #f6ffed;
                  color: #52c41a;
                "
                >已完成
              </span>
              <span
                v-if="row.status === '2'"
                class="exception"
                style="
                  border: 1px solid #ffd591;
                  background: #fff7e6;
                  color: #fa8c16;
                "
                >未开始</span
              >
              <span
                v-if="row.status === '3'"
                class="exception"
                style="
                  border: 1px solid #91d5ff;
                  background: #e6f7ff;
                  color: #1398ea;
                "
                >进行中</span
              >
              <span
                v-if="row.status === '4'"
                class="exception"
                style="
                  border: 1px solid #ffa39e;
                  background: #fff1f0;
                  color: #f5222d;
                "
                >异常</span
              >
            </template>
          </CustomTable>

          <!-- 底部加载中状态 -->
          <div class="loading-more" v-show="isLoading">
            <span class="loading-icon"></span>
            <span>{{ $t("common.loading") }}</span>
          </div>
        </div>

        <!--下方tab切换-->
        <div
          style="
            display: flex;
            align-items: center;
            margin-bottom: 4px;
            margin-top: 10px;
          "
        >
          <div
            v-for="item in tabListBottom"
            :key="item.value"
            class="tab-item"
            :class="{ active: activeTabBottom === item.value }"
            @click="changeActiveTabBottom(item.value)"
          >
            {{ item.name }}
          </div>
        </div>

        <!--下方表格-->
        <CustomTable
          ref="customTableRef"
          :data="tableData1"
          :columns="tableColumns1"
          :loading="loading"
          height="calc(100vh - 540px)"
          :showSelection="false"
          :showSearchIcons="false"
          :showTotalCount="false"
          @selection-change="handleSelectionChange"
          @column-change="handleColumnChange"
          @row-click="handleRowClick"
          @cell-update="handleCellUpdate"
          @sort-change="handleSortChange"
          class="bottom-table"
        >
          <template #xingzhi="{ row }">
            <div class="xingzhi" :class="{ isActive: row.xingzhiStatus == 1 }">
              <span>{{ row.xingzhi }}</span>
              <img src="@/assets/tab/Down.png" />
            </div>
          </template>
          <template #weizhi="{ row }">
            <div style="display: flex; gap: 5px">
              <span>{{ row.weizhi }}</span>
              <img src="@/assets/tab/weizhi.png" />
              <span>20</span>
            </div>
          </template>
          <template #liang="{ row }">
            <div class="xingzhi">
              <span>{{ row.liang }}</span>
              <img src="@/assets/tab/Down.png" />
            </div>
          </template>
          <template #jisi="{ row }">
            <div class="xingzhi">
              <span>{{ row.jisi }}</span>
              <img src="@/assets/tab/Down.png" />
            </div>
          </template>
          <template #I="{ row }">
            <div>
              <!-- <span>{{ row.I }}</span> -->
              <img v-if="row.I == 1" src="@/assets/tab/Check.png" />
              <img v-if="row.I == 2" src="@/assets/tab/Check1.png" />
              <img v-if="row.I == 3" src="@/assets/tab/Check2.png" />
            </div>
          </template>
          <template #II="{ row }">
            <div>
              <!-- <span>{{ row.I }}</span> -->
              <img v-if="row.II == 1" src="@/assets/tab/Check.png" />
              <img v-if="row.II == 2" src="@/assets/tab/Check1.png" />
              <img v-if="row.II == 3" src="@/assets/tab/Check2.png" />
            </div>
          </template>
          <template #III="{ row }">
            <div>
              <!-- <span>{{ row.I }}</span> -->
              <img v-if="row.III == 1" src="@/assets/tab/Check.png" />
              <img v-if="row.III == 2" src="@/assets/tab/Check1.png" />
              <img v-if="row.III == 3" src="@/assets/tab/Check2.png" />
            </div>
          </template>
          <template #IV="{ row }">
            <div>
              <!-- <span>{{ row.I }}</span> -->
              <img v-if="row.IV == 1" src="@/assets/tab/Check.png" />
              <img v-if="row.IV == 2" src="@/assets/tab/Check1.png" />
              <img v-if="row.IV == 3" src="@/assets/tab/Check3.png" />
            </div>
          </template>
          <template #panding="{ row }">
            <div class="xingzhi">
              <div v-for="item in row.panding">
                <span
                  v-if="item.status === '1'"
                  class="exception"
                  style="
                    border: 1px solid #1890ff;
                    color: #1890ff;
                    margin-left: 5px;
                  "
                  >{{ item.name }}
                </span>
                <span
                  v-if="item.status === '2'"
                  class="exception"
                  style="
                    border: 1px solid #94a0b8;
                    color: #272f38;
                    margin-left: 5px;
                  "
                  >{{ item.name }}</span
                >
                <span
                  v-if="item.status === '3'"
                  class="exception"
                  style="
                    border: 1px solid #ccd4db;
                    color: #94a0b8;
                    margin-left: 5px;
                  "
                  >{{ item.name }}</span
                >
              </div>
            </div>
          </template>
          <template #shuoming="{ row }">
            <div class="xingzhi">
              <span>{{ row.shuoming }}</span>
              <img src="@/assets/tab/Down.png" />
            </div>
          </template>
          <template #futu="{ row }">
            <img v-if="row.futu" src="@/assets/tab/image.png" />
            <img v-else src="@/assets/tab/Plus.png" />
          </template>
          <template #status="{ row }">
            <span
              v-if="row.status === '1'"
              class="exception"
              style="
                border: 1px solid #b7eb8f;
                background: #f6ffed;
                color: #52c41a;
              "
              >已完成
            </span>
            <span
              v-if="row.status === '2'"
              class="exception"
              style="
                border: 1px solid #ffd591;
                background: #fff7e6;
                color: #fa8c16;
              "
              >未开始</span
            >
            <span
              v-if="row.status === '3'"
              class="exception"
              style="
                border: 1px solid #91d5ff;
                background: #e6f7ff;
                color: #1398ea;
              "
              >进行中</span
            >
            <span
              v-if="row.status === '4'"
              class="exception"
              style="
                border: 1px solid #ffa39e;
                background: #fff1f0;
                color: #f5222d;
              "
              >异常</span
            >
          </template>
        </CustomTable>
      </template>

      <!-- 右侧面板内容 -->
      <!-- <template #right-panel>
        <div class="right-content"></div>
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
    name: "我的待检任务",
    value: "0",
  },
  {
    name: "我的已检任务",
    value: "1",
  },
  {
    name: "已检不合格(10)",
    value: "2",
  },
]);

const activeTabBottom = ref("0");
const tabListBottom = ref([
  {
    name: "评片",
    value: "0",
  },
  {
    name: "无损委托单",
    value: "1",
  },
  {
    name: "拍片",
    value: "2",
  },
  {
    name: "节点详情",
    value: "3",
  },
  {
    name: "基本信息",
    value: "4",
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
const changeActiveTabBottom = (tab) => {
  activeTabBottom.value = tab;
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

// 上方数据状态
const tableData = ref([
  {
    linghao: "25LJ001",
    hanfeng: "A1+S1",
    status: "1",
    mucai: "S31603IV,SB-333 N10675",
    guige: "TMin.=10mm, TMax.=16mm",
    jiance: "焊前100%RT",
    jianyanyuan: "王蓦瑶",
    weituo: "10-24 09:45",
    wusun: "钱博雯",
    jianyanTime: "10-25 11:23",
  },
  {
    linghao: "25LJ001",
    hanfeng: "B1",
    status: "2",
    mucai: "S31603IV,SB-333 N10675",
    guige: "TMin.=10mm, TMax.=16mm",
    jiance: "焊前100%RT",
    jianyanyuan: "王蓦瑶",
    weituo: "10-24 09:45",
    wusun: "钱博雯",
    jianyanTime: "10-25 11:23",
  },

  {
    linghao: "25LJ001",
    hanfeng: "A5",
    status: "3",
    mucai: "S31603IV,SB-333 N10675",
    guige: "TMin.=10mm, TMax.=16mm",
    jiance: "焊前100%RT",
    jianyanyuan: "王蓦瑶",
    weituo: "10-24 09:45",
    wusun: "钱博雯",
    jianyanTime: "10-25 11:23",
  },
  {
    linghao: "25LJ001",
    hanfeng: "A1",
    status: "4",
    mucai: "S31603IV,SB-333 N10675",
    guige: "TMin.=10mm, TMax.=16mm",
    jiance: "焊前100%RT",
    jianyanyuan: "王蓦瑶",
    weituo: "10-24 09:45",
    wusun: "钱博雯",
    jianyanTime: "10-25 11:23",
  },
  {
    linghao: "25LJ001",
    hanfeng: "A5",
    status: "3",
    mucai: "S31603IV,SB-333 N10675",
    guige: "TMin.=10mm, TMax.=16mm",
    jiance: "焊前100%RT",
    jianyanyuan: "王蓦瑶",
    weituo: "10-24 09:45",
    wusun: "钱博雯",
    jianyanTime: "10-25 11:23",
  },
  {
    linghao: "25LJ001",
    hanfeng: "A1",
    status: "4",
    mucai: "S31603IV,SB-333 N10675",
    guige: "TMin.=10mm, TMax.=16mm",
    jiance: "焊前100%RT",
    jianyanyuan: "王蓦瑶",
    weituo: "10-24 09:45",
    wusun: "钱博雯",
    jianyanTime: "10-25 11:23",
  },
  {
    linghao: "25LJ001",
    hanfeng: "A5",
    status: "3",
    mucai: "S31603IV,SB-333 N10675",
    guige: "TMin.=10mm, TMax.=16mm",
    jiance: "焊前100%RT",
    jianyanyuan: "王蓦瑶",
    weituo: "10-24 09:45",
    wusun: "钱博雯",
    jianyanTime: "10-25 11:23",
  },
  {
    linghao: "25LJ001",
    hanfeng: "A1",
    status: "4",
    mucai: "S31603IV,SB-333 N10675",
    guige: "TMin.=10mm, TMax.=16mm",
    jiance: "焊前100%RT",
    jianyanyuan: "王蓦瑶",
    weituo: "10-24 09:45",
    wusun: "钱博雯",
    jianyanTime: "10-25 11:23",
  },
]);

// tableData1
const tableData1 = ref([
  {
    hanfeng: "B3",
    pianhao: "2",
    I: "1",
    II: "3",
    III: "2",
    IV: "2",
    status: "1",
    xingzhi: "B-Lack of fusion(未融合)",
    xingzhiStatus: "1",
    weizhi: "13",
    liang: "φ≤1.4%",
    heidu: "2.43-3.13",
    jisi: "19(0.050)",
    wusun: "钱博雯",
    remark: "W19",
    panding: [
      {
        name: "复拍",
        status: "1",
      },
      {
        name: "修磨",
        status: "2",
      },
      {
        name: "返修",
        status: "3",
      },
    ],
    shuoming: "连片",
    futu: "10-25 11:23",
  },
  {
    hanfeng: "B3",
    pianhao: "2",
    I: "1",
    II: "3",
    III: "3",
    IV: "2",
    status: "1",
    xingzhi: "B-Lack of fusion(未融合)",
    xingzhiStatus: "0",
    weizhi: "13",
    liang: "φ≤1.4%",
    heidu: "2.43-3.13",
    jisi: "19(0.050)",
    wusun: "钱博雯",
    remark: "W19",
    panding: [
      {
        name: "复拍",
        status: "1",
      },
      {
        name: "修磨",
        status: "1",
      },
      {
        name: "返修",
        status: "2",
      },
    ],
    shuoming: "连片",
    futu: "",
  },
  {
    hanfeng: "B3",
    pianhao: "2",
    I: "1",
    II: "3",
    III: "2",
    IV: "2",
    status: "1",
    xingzhi: "B-Lack of fusion(未融合)",
    xingzhiStatus: "1",
    weizhi: "13",
    liang: "φ≤1.4%",
    heidu: "2.43-3.13",
    jisi: "19(0.050)",
    wusun: "钱博雯",
    remark: "W19",
    panding: [
      {
        name: "复拍",
        status: "1",
      },
      {
        name: "修磨",
        status: "2",
      },
      {
        name: "返修",
        status: "3",
      },
    ],
    shuoming: "连片",
    futu: "10-25 11:23",
  },
  {
    hanfeng: "B3",
    pianhao: "2",
    I: "1",
    II: "3",
    III: "3",
    IV: "2",
    status: "1",
    xingzhi: "B-Lack of fusion(未融合)",
    xingzhiStatus: "0",
    weizhi: "13",
    liang: "φ≤1.4%",
    heidu: "2.43-3.13",
    jisi: "19(0.050)",
    wusun: "钱博雯",
    remark: "W19",
    panding: [
      {
        name: "复拍",
        status: "1",
      },
      {
        name: "修磨",
        status: "1",
      },
      {
        name: "返修",
        status: "2",
      },
    ],
    shuoming: "连片",
    futu: "",
  },
  {
    hanfeng: "B3",
    pianhao: "2",
    I: "1",
    II: "3",
    III: "2",
    IV: "2",
    status: "1",
    xingzhi: "B-Lack of fusion(未融合)",
    xingzhiStatus: "1",
    weizhi: "13",
    liang: "φ≤1.4%",
    heidu: "2.43-3.13",
    jisi: "19(0.050)",
    wusun: "钱博雯",
    remark: "W19",
    panding: [
      {
        name: "复拍",
        status: "1",
      },
      {
        name: "修磨",
        status: "2",
      },
      {
        name: "返修",
        status: "3",
      },
    ],
    shuoming: "连片",
    futu: "10-25 11:23",
  },
  {
    hanfeng: "B3",
    pianhao: "2",
    I: "1",
    II: "3",
    III: "3",
    IV: "2",
    status: "1",
    xingzhi: "B-Lack of fusion(未融合)",
    xingzhiStatus: "0",
    weizhi: "13",
    liang: "φ≤1.4%",
    heidu: "2.43-3.13",
    jisi: "19(0.050)",
    wusun: "钱博雯",
    remark: "W19",
    panding: [
      {
        name: "复拍",
        status: "1",
      },
      {
        name: "修磨",
        status: "1",
      },
      {
        name: "返修",
        status: "2",
      },
    ],
    shuoming: "连片",
    futu: "",
  },
  {
    hanfeng: "B3",
    pianhao: "2",
    I: "1",
    II: "3",
    III: "2",
    IV: "2",
    status: "1",
    xingzhi: "B-Lack of fusion(未融合)",
    xingzhiStatus: "1",
    weizhi: "13",
    liang: "φ≤1.4%",
    heidu: "2.43-3.13",
    jisi: "19(0.050)",
    wusun: "钱博雯",
    remark: "W19",
    panding: [
      {
        name: "复拍",
        status: "1",
      },
      {
        name: "修磨",
        status: "2",
      },
      {
        name: "返修",
        status: "3",
      },
    ],
    shuoming: "连片",
    futu: "10-25 11:23",
  },
  {
    hanfeng: "B3",
    pianhao: "2",
    I: "1",
    II: "3",
    III: "3",
    IV: "2",
    status: "1",
    xingzhi: "B-Lack of fusion(未融合)",
    xingzhiStatus: "0",
    weizhi: "13",
    liang: "φ≤1.4%",
    heidu: "2.43-3.13",
    jisi: "19(0.050)",
    wusun: "钱博雯",
    remark: "W19",
    panding: [
      {
        name: "复拍",
        status: "1",
      },
      {
        name: "修磨",
        status: "1",
      },
      {
        name: "返修",
        status: "2",
      },
    ],
    shuoming: "连片",
    futu: "",
  },
  {
    hanfeng: "B3",
    pianhao: "2",
    I: "1",
    II: "3",
    III: "2",
    IV: "2",
    status: "1",
    xingzhi: "B-Lack of fusion(未融合)",
    xingzhiStatus: "1",
    weizhi: "13",
    liang: "φ≤1.4%",
    heidu: "2.43-3.13",
    jisi: "19(0.050)",
    wusun: "钱博雯",
    remark: "W19",
    panding: [
      {
        name: "复拍",
        status: "1",
      },
      {
        name: "修磨",
        status: "2",
      },
      {
        name: "返修",
        status: "3",
      },
    ],
    shuoming: "连片",
    futu: "10-25 11:23",
  },
  {
    hanfeng: "B3",
    pianhao: "2",
    I: "1",
    II: "3",
    III: "3",
    IV: "2",
    status: "1",
    xingzhi: "B-Lack of fusion(未融合)",
    xingzhiStatus: "0",
    weizhi: "13",
    liang: "φ≤1.4%",
    heidu: "2.43-3.13",
    jisi: "19(0.050)",
    wusun: "钱博雯",
    remark: "W19",
    panding: [
      {
        name: "复拍",
        status: "1",
      },
      {
        name: "修磨",
        status: "1",
      },
      {
        name: "返修",
        status: "2",
      },
    ],
    shuoming: "连片",
    futu: "",
  },
]);

// 国标表格列配置
const tableColumns = ref([
  {
    billName: "",
    columnCode: "linghao",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "令号",
    columnNameEn: "WPS",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "linghao",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
    slot: "linghao",
  },
  {
    billName: "summary",
    columnCode: "hanfeng",
    columnDesc: "修订号",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "接头编号",
    columnNameEn: "xiudingNo",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "hanfeng",
    updateId: null,
    slot: "hanfeng",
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
    columnWidth: 120,
    companyId: "000000004",
    fieldCode: "status",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
    slot: "status",
  },
  {
    billName: "",
    columnCode: "mucai",
    columnDesc: "母材",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "母材",
    columnNameEn: "attachment",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 280,
    companyId: "000000004",
    fieldCode: "mucai",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "guige",
    columnDesc: "规格",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "规格",
    columnNameEn: "gongyiNo",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 280,
    companyId: "000000004",
    fieldCode: "guige",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "jiance",
    columnDesc: "检测项目",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "检测项目",
    columnNameEn: "baseMaterial",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 180,
    companyId: "000000004",
    fieldCode: "jiance",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "jianyanyuan",
    columnDesc: "jianyanyuan",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "检验员",
    columnNameEn: "connection",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 180,
    companyId: "000000004",
    fieldCode: "jianyanyuan",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "weituo",
    columnDesc: "委托时间",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "委托时间",
    columnNameEn: "welding",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 180,
    companyId: "000000004",
    fieldCode: "weituo",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "wusun",
    columnDesc: "无损检验员",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "无损检验员",
    columnNameEn: "fillerMetal",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "wusun",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "jianyanTime",
    columnDesc: "检验时间",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "检验时间",
    columnNameEn: "thickness",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "jianyanTime",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
]);
// 美标表格列配置
const tableColumns1 = ref([
  {
    billName: "",
    columnCode: "hanfeng",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "接头号",
    columnNameEn: "WPS",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnWidth: 120,
    companyId: "000000004",
    fieldCode: "hanfeng",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    billName: "summary",
    columnCode: "pianhao",
    columnDesc: "",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "片号",
    columnNameEn: "xiudingNo",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 120,
    companyId: "000000004",
    fieldCode: "pianhao",
    updateId: null,
  },
  {
    billName: "",
    columnCode: "I",
    columnDesc: "状态",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "I",
    columnNameEn: "status",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 80,
    companyId: "000000004",
    fieldCode: "I",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
    slot: "I",
  },
  {
    billName: "",
    columnCode: "II",
    columnDesc: "状态",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "II",
    columnNameEn: "status",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 80,
    companyId: "000000004",
    fieldCode: "II",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
    slot: "II",
  },
  {
    billName: "",
    columnCode: "III",
    columnDesc: "状态",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "III",
    columnNameEn: "status",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 80,
    companyId: "000000004",
    fieldCode: "III",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
    slot: "III",
  },
  {
    billName: "",
    columnCode: "IV",
    columnDesc: "IV",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "IV",
    columnNameEn: "status",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 80,
    companyId: "000000004",
    fieldCode: "IV",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
    slot: "IV",
  },
  {
    billName: "",
    columnCode: "status",
    columnDesc: "status",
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
    columnWidth: 120,
    companyId: "000000004",
    fieldCode: "status",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
    slot: "status",
  },
  {
    billName: "",
    columnCode: "xingzhi",
    columnDesc: "附件",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "缺陷性质",
    columnNameEn: "attachment",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 230,
    companyId: "000000004",
    fieldCode: "xingzhi",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
    slot: "xingzhi",
  },
  {
    billName: "summary",
    columnCode: "weizhi",
    columnDesc: "缺陷位置",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "缺陷位置",
    columnNameEn: "PQR",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "weizhi",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
    slot: "weizhi",
  },
  {
    billName: "summary",
    columnCode: "liang",
    columnDesc: "缺陷量",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "缺陷量",
    columnNameEn: "baseMaterial",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 120,
    companyId: "000000004",
    fieldCode: "liang",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
    slot: "liang",
  },
  {
    billName: "summary",
    columnCode: "heidu",
    columnDesc: "黑度",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "黑度",
    columnNameEn: "thickness",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    // columnWidth: 180,
    companyId: "000000004",
    fieldCode: "heidu",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },

  {
    billName: "summary",
    columnCode: "jisi",
    columnDesc: "应识别像质计丝号",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "应识别像质计丝号",
    columnNameEn: "welding",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 200,
    companyId: "000000004",
    fieldCode: "jisi",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
    slot: "jisi",
  },
  {
    billName: "summary",
    columnCode: "remark",
    columnDesc: "",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "备注",
    columnNameEn: "preheat",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    // columnWidth: 180,
    companyId: "000000004",
    fieldCode: "remark",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },

  {
    billName: "summary",
    columnCode: "panding",
    columnDesc: "结果判定",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "结果判定",
    columnNameEn: "weldMetal",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    // columnWidth: 180,
    companyId: "000000004",
    fieldCode: "panding",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
    slot: "panding",
  },
  {
    billName: "summary",
    columnCode: "shuoming",
    columnDesc: "冲击",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "说明",
    columnNameEn: "impact",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    // columnWidth: 180,
    companyId: "000000004",
    fieldCode: "shuoming",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
    slot: "shuoming",
  },
  {
    billName: "summary",
    columnCode: "futu",
    columnDesc: "AI审核",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "付图",
    columnNameEn: "AI",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    // columnWidth: 180,
    companyId: "000000004",
    fieldCode: "futu",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
    slot: "futu",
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
</style>
