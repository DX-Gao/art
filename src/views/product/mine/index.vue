<template>
  <div class="app-container">
    <div class="header-style">
      <div class="header-left">
        <div class="header-item">
          <div class="blue-name">H10Mn2 Φ4.0</div>
          <img src="@/assets/tab/blue.png" alt="logo" />
        </div>
        <div class="header-item">
          <div class="normal-name">ER50-6 Φ2.0</div>
          <img src="@/assets/tab/grey.png" alt="logo" />
        </div>
        <div class="header-item">
          <div class="normal-name">H641M9 Φ3.5</div>
          <img src="@/assets/tab/grey.png" alt="logo" />
        </div>
      </div>
      <div class="inner-card">
        <div class="icon-container">
          <div class="icon-item">
            <div class="name">总定额</div>
            <div
              style="
                margin-left: 5px;
                font-size: 16px;
                font-weight: 500;
                font-family: 'Alibaba PuHuiTi 3.0';
              "
            >
              120
            </div>
          </div>
          <div class="icon-item">
            <div>已领</div>
            <div
              style="
                margin-left: 10px;
                font-size: 30px;
                font-weight: 500;
                font-family: 'Alibaba PuHuiTi 3.0';
                color: #1bb64e;
              "
            >
              40
            </div>
          </div>
          <div class="icon-item">
            <div>可领数量</div>
            <div
              style="
                margin-left: 10px;
                font-size: 30px;
                font-weight: 500;
                font-family: 'Alibaba PuHuiTi 3.0';
                color: #febf3b;
              "
            >
              80
            </div>
          </div>
          <div class="icon-item">
            <div>本次预约数量</div>
            <div
              style="
                margin: 6px;
                font-size: 30px;
                font-weight: 500;
                font-family: 'Alibaba PuHuiTi 3.0';
                color: #272f38;
                border-radius: 8px;
                border: 1px solid #1890ff;
                background: linear-gradient(
                    318deg,
                    rgba(0, 0, 0, 0.4) 0%,
                    rgba(255, 255, 255, 0.4) 105.18%
                  ),
                  #f0f0f3;
                background-blend-mode: soft-light, normal;
                box-shadow: -2.5px -2.5px 5px 0 #fafbff inset,
                  2.5px 2.5px 5px 0 #a6abbd inset;
                width: 120px;
                height: 35px;
                line-height: 35px;
                text-align: center;
              "
            >
              50
            </div>
          </div>
          <img src="@/assets/tab/logo.png" />
          <div class="submit">确认</div>
          <div class="liushui">
            <span
              style="
                color: #272f38;
                font-size: 16px;
                font-weight: 400;
                margin: 4px;
              "
              >流水号</span
            >
            <span
              style="
                color: #272f38;
                font-size: 24px;
                font-weight: 500;
                margin-right: 5px;
              "
              >251127</span
            >
            <span style="color: #d81aa5; font-size: 30px; font-weight: 600"
              >001</span
            >
          </div>
        </div>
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
        <!-- <div style="display: flex; align-items: center; margin-bottom: 4px">
          <div
            v-for="item in tabList"
            :key="item.value"
            class="tab-item"
            :class="{ active: activeTab === item.value }"
            @click="changeActiveTab(item.value)"
          >
            {{ item.name }}
          </div>
        </div> -->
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
            height="calc(100vh - 324px)"
            :showSelection="false"
            :showSearchIcons="false"
            :showTotalCount="false"
            @selection-change="handleSelectionChange"
            @column-change="handleColumnChange"
            @row-click="handleRowClick"
            @cell-update="handleCellUpdate"
            @sort-change="handleSortChange"
            :showExpandColumn="true"
          >
            <!-- 添加展开行的插槽 -->
            <template #expand="{ row }">
              <!-- <div style="height: 120px">
                这里是展开行的内容，可以展示详细信息
              </div> -->
              <div
                style="
                  background: #272f38;
                  box-shadow: 0 0 0 0 black !important;
                "
              >
                <CustomTableW
                  style="width: 100%"
                  :data="dialogData"
                  :columns="dialogColumns"
                  @add-row="handleAddRow"
                >
                  <template #cengdao="{ row }">
                    <div class="row-style">
                      <div v-if="row.status == 1">{{ row.cengdao }}</div>
                      <div v-else class="eidt-row">{{ row.cengdao }}</div>
                    </div>
                  </template>
                  <template #gangyin="{ row }">
                    <div class="row-style">
                      <div v-if="row.status == 1">{{ row.gangyin }}</div>
                      <div v-else class="eidt-row">{{ row.gangyin }}</div>
                    </div>
                  </template>
                  <template #hanjiefangfa="{ row }">
                    <div class="row-style">
                      <div v-if="row.status == 1">{{ row.hanjiefangfa }}</div>
                      <div v-else class="eidt-row">{{ row.hanjiefangfa }}</div>
                    </div>
                  </template>

                  <template #hancaipaihao="{ row }">
                    <div class="row-style">
                      <div v-if="row.status == 1">{{ row.hancaipaihao }}</div>
                      <div v-else class="eidt-row">{{ row.hancaipaihao }}</div>
                    </div>
                  </template>

                  <template #hancaibianhao="{ row }">
                    <div class="row-style">
                      <div v-if="row.status == 1">{{ row.hancaibianhao }}</div>
                      <div v-else class="eidt-row">{{ row.hancaibianhao }}</div>
                    </div>
                  </template>
                  <template #guige="{ row }">
                    <div class="row-style">
                      <div v-if="row.status == 1">{{ row.guige }}</div>
                      <div v-else class="eidt-row">{{ row.guige }}</div>
                    </div>
                  </template>
                  <template #wps="{ row }">
                    <div class="row-style">
                      <div v-if="row.status == 1">{{ row.wps }}</div>
                      <div v-else class="eidt-row">{{ row.wps }}</div>
                    </div>
                  </template>
                  <template #yure="{ row }">
                    <div class="row-style">
                      <div v-if="row.status == 1">{{ row.yure }}</div>
                      <div v-else class="eidt-row">{{ row.yure }}</div>
                    </div>
                  </template>
                  <template #cengjian="{ row }">
                    <div class="row-style">
                      <div v-if="row.status == 1">{{ row.cengjian }}</div>
                      <div v-else class="eidt-row">{{ row.cengjian }}</div>
                    </div>
                  </template>
                  <template #dianliu="{ row }">
                    <div class="row-style">
                      <div v-if="row.status == 1">{{ row.dianliu }}</div>
                      <div v-else class="eidt-row">{{ row.dianliu }}</div>
                    </div>
                  </template>
                  <template #dianyuanjixing="{ row }">
                    <div class="row-style">
                      <div v-if="row.status == 1">{{ row.dianyuanjixing }}</div>
                      <div v-else class="eidt-row">
                        {{ row.dianyuanjixing }}
                      </div>
                    </div>
                  </template>

                  <template #dianya="{ row }">
                    <div class="row-style">
                      <div v-if="row.status == 1">{{ row.dianya }}</div>
                      <div v-else class="eidt-row">{{ row.dianya }}</div>
                    </div>
                  </template>
                  <template #sudu="{ row }">
                    <div class="row-style">
                      <div v-if="row.status == 1">{{ row.sudu }}</div>
                      <div v-else class="eidt-row">{{ row.sudu }}</div>
                    </div>
                  </template>
                  <template #qiti="{ row }">
                    <div class="row-style">
                      <div v-if="row.status == 1">{{ row.qiti }}</div>
                      <div v-else class="eidt-row">{{ row.qiti }}</div>
                    </div>
                  </template>
                  <template #hanji="{ row }">
                    <div class="row-style">
                      <div v-if="row.status == 1">{{ row.hanji }}</div>
                      <div v-else class="eidt-row">{{ row.hanji }}</div>
                    </div>
                  </template>
                  <template #zhaopian="{ row }">
                    <div style="display: flex; gap: 5px">
                      <img src="@/assets/tab/image.png" />
                      <img src="@/assets/tab/image1.png" />
                    </div>
                  </template>
                  <template #caozuo="{ row }">
                    <img src="@/assets/tab/delete.png" />
                  </template>
                </CustomTableW>
              </div>
            </template>
            <template #hanji="{ row }">
              <span
                :class="row.hanjiStatus == 1 ? 'hanji-normal' : 'hanji-check'"
                >{{ row.hanji }}</span
              >
            </template>
            <template #linghao="{ row }">
              <span class="underline">{{ row.linghao }}</span>
            </template>
            <template #hanfeng="{ row }">
              <span class="underline">{{ row.hanfeng }}</span>
            </template>
            <template #wps="{ row }">
              <span class="underline">{{ row.wps }}</span>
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
            <template #renwu="{ row }">
              <!-- {{ row.renwu }} -->
              <div
                v-if="row.renwu"
                style="
                  display: flex;
                  justify-content: space-between;
                  align-items: center;
                  /* flex: 1; */
                  gap: 10px;
                "
              >
                <div style="display: flex; gap: 10px">
                  <div v-for="item in row.renwu" class="hanjie-item">
                    {{ item }}
                    <!-- <img
                    v-if="item == 'SMAW'"
                    style="
                      position: absolute;
                      right: -5px;
                      top: -5px;
                      z-index: 9999;
                    "
                    src="@/assets/tab/error.png"
                  /> -->
                  </div>
                </div>
                <!-- {{ row.renwu.length }} -->
                <div>
                  <img
                    v-if="row.renwu.length == 1"
                    style="width: 22px; height: 22px"
                    src="@/assets/tab/frameN.png"
                  />
                  <img
                    v-if="row.renwu.length == 2"
                    style="width: 22px; height: 22px"
                    src="@/assets/tab/frameG.png"
                  />
                  <img
                    v-if="row.renwu.length == 3"
                    style="width: 22px; height: 22px"
                    src="@/assets/tab/frameR.png"
                  />
                </div>
              </div>
            </template>
            <template #hancai="{ row }">
              <div v-if="row.hancai" style="display: flex; gap: 10px">
                <div
                  v-for="item in row.hancai"
                  class="wusun-item"
                  :style="{
                    backgroundColor: getWusunColor(item.status),
                    border: item.status == 4 ? '3px solid #002762' : '',
                  }"
                >
                  {{ item.name }}
                  <img
                    v-if="item.status == 4"
                    style="position: absolute; right: -12px; bottom: -5px"
                    src="@/assets/tab/right.png"
                  />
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
            <template #baogong="{ row }">
              <div>
                <span
                  v-for="item in row.baogong"
                  :class="row.status == 1 ? 'hanji-normal' : 'hanji-check'"
                  style="margin-right: 10px"
                  >{{ item.name }}</span
                >
              </div>
            </template>
          </CustomTable>

          <!-- 底部加载中状态 -->
          <div class="loading-more" v-show="isLoading">
            <span class="loading-icon"></span>
            <span>{{ $t("common.loading") }}</span>
          </div>
        </div>
        <!-- 底部区域 -->
        <div class="bottom-style">
          <div v-for="item in deviceList" class="bottom-item">
            <div style="position: relative">
              <img :src="item.url" />
              <div class="hanji">
                {{ item.name }}
              </div>
            </div>
            <div class="item-tianbao" :class="{ isActive: item.status == 2 }">
              一件<br />填报
            </div>
            <img
              v-if="item.status == 2"
              class="check-img"
              src="@/assets/tab/device-check.png"
            />
          </div>
          <div class="add-device">
            <img src="@/assets/tab/Plus1.png" />
            <div>添加焊机</div>
          </div>
          <div class="delete-device">解绑</div>
        </div>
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
import CustomTableW from "@/components/CustomTableW/index.vue";
// import wps from "../../components/aps/index.vue";
// import wps from "../components/aps/index.vue";
// import ped from "../components/ped/index.vue";
// import wpss from "../components/wpss/index.vue";
// import test from "../components/test/index.vue";
import device from "@/assets/tab/device.png";
import device1 from "@/assets/tab/device1.png";
import device2 from "@/assets/tab/device2.png";
import device3 from "@/assets/tab/device3.png";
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

const deviceList = ref([
  {
    url: device2,
    name: "焊机4#",
    status: "1",
  },
  {
    url: device1,
    name: "焊机6#",
    status: "2",
  },
  {
    url: device2,
    name: "焊机7#",
    status: "1",
  },
  {
    url: device3,
    name: "焊机8#",
    status: "1",
  },
]);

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
    id: "1",
    hanji: "绑定",
    hanjiStatus: "1",
    linghao: "25LJ001",
    hanfeng: "A1+S1",
    wps: "WPS-V25023A-02",
    status: "1",
    renwu: ["GTAW", "SMAW", "SAW"],
    hancai: [
      {
        name: "ER50-6 Φ2.4",
        status: "2",
      },
      {
        name: "J507  Φ4.0",
        status: "4",
      },
    ],
    baogong: [
      {
        name: "取消接头",
        status: "1",
      },
      {
        name: "报检",
        status: "2",
      },
    ],
    wusun: "焊前100%PT/I",
  },
  {
    id: "2",
    hanji: "绑定",
    hanjiStatus: "1",
    linghao: "25LJ001",
    hanfeng: "A1+S1",
    wps: "WPS-V25023A-02",
    status: "1",
    renwu: ["GTAW", "SMAW"],
    hancai: [
      {
        name: "ER50-6 Φ2.4",
        status: "3",
      },
      {
        name: "J507  Φ4.0",
        status: "4",
      },
    ],
    baogong: [
      {
        name: "取消接头",
        status: "1",
      },
      {
        name: "报检",
        status: "2",
      },
    ],
    wusun: "焊前100%PT/I",
  },
  {
    id: "3",
    hanji: "焊机6#",
    hanjiStatus: "2",
    linghao: "25LJ001",
    hanfeng: "A1+S1",
    wps: "WPS-V25023A-02",
    status: "2",
    renwu: ["GTAW"],
    hancai: [
      {
        name: "ER50-6 Φ2.4",
        status: "1",
      },
      {
        name: "J507  Φ4.0",
        status: "2",
      },
    ],
    baogong: [
      {
        name: "取消接头",
        status: "1",
      },
      {
        name: "报检",
        status: "2",
      },
    ],
    wusun: "焊前100%PT/I",
  },
  {
    id: "4",
    hanji: "绑定",
    hanjiStatus: "1",
    linghao: "25LJ001",
    hanfeng: "A1+S1",
    wps: "WPS-V25023A-02",
    status: "1",
    renwu: ["GTAW", "SMAW", "SAW"],
    hancai: [
      {
        name: "ER50-6 Φ2.4",
        status: "2",
      },
      {
        name: "J507  Φ4.0",
        status: "4",
      },
    ],
    baogong: [
      {
        name: "取消接头",
        status: "1",
      },
      {
        name: "报检",
        status: "2",
      },
    ],
    wusun: "焊前100%PT/I",
  },
  {
    id: "5",
    hanji: "绑定",
    hanjiStatus: "1",
    linghao: "25LJ001",
    hanfeng: "A1+S1",
    wps: "WPS-V25023A-02",
    status: "1",
    renwu: ["GTAW", "SMAW"],
    hancai: [
      {
        name: "ER50-6 Φ2.4",
        status: "3",
      },
      {
        name: "J507  Φ4.0",
        status: "4",
      },
    ],
    baogong: [
      {
        name: "取消接头",
        status: "1",
      },
      {
        name: "报检",
        status: "2",
      },
    ],
    wusun: "焊前100%PT/I",
  },
  {
    id: "6",
    hanji: "焊机6#",
    hanjiStatus: "2",
    linghao: "25LJ001",
    hanfeng: "A1+S1",
    wps: "WPS-V25023A-02",
    status: "2",
    renwu: ["GTAW"],
    hancai: [
      {
        name: "ER50-6 Φ2.4",
        status: "1",
      },
      {
        name: "J507  Φ4.0",
        status: "2",
      },
    ],
    baogong: [
      {
        name: "取消接头",
        status: "1",
      },
      {
        name: "报检",
        status: "2",
      },
    ],
    wusun: "焊前100%PT/I",
  },
  {
    id: "7",
    hanji: "绑定",
    hanjiStatus: "1",
    linghao: "25LJ001",
    hanfeng: "A1+S1",
    wps: "WPS-V25023A-02",
    status: "1",
    renwu: ["GTAW", "SMAW", "SAW"],
    hancai: [
      {
        name: "ER50-6 Φ2.4",
        status: "2",
      },
      {
        name: "J507  Φ4.0",
        status: "4",
      },
    ],
    baogong: [
      {
        name: "取消接头",
        status: "1",
      },
      {
        name: "报检",
        status: "2",
      },
    ],
    wusun: "焊前100%PT/I",
  },
  {
    id: "8",
    hanji: "绑定",
    hanjiStatus: "1",
    linghao: "25LJ001",
    hanfeng: "A1+S1",
    wps: "WPS-V25023A-02",
    status: "1",
    renwu: ["GTAW", "SMAW"],
    hancai: [
      {
        name: "ER50-6 Φ2.4",
        status: "3",
      },
      {
        name: "J507  Φ4.0",
        status: "4",
      },
    ],
    baogong: [
      {
        name: "取消接头",
        status: "1",
      },
      {
        name: "报检",
        status: "2",
      },
    ],
    wusun: "焊前100%PT/I",
  },
  {
    id: "16",
    hanji: "焊机6#",
    hanjiStatus: "2",
    linghao: "25LJ001",
    hanfeng: "A1+S1",
    wps: "WPS-V25023A-02",
    status: "2",
    renwu: ["GTAW"],
    hancai: [
      {
        name: "ER50-6 Φ2.4",
        status: "1",
      },
      {
        name: "J507  Φ4.0",
        status: "2",
      },
    ],
    baogong: [
      {
        name: "取消接头",
        status: "1",
      },
      {
        name: "报检",
        status: "2",
      },
    ],
    wusun: "焊前100%PT/I",
  },
  {
    id: "9",
    hanji: "绑定",
    hanjiStatus: "1",
    linghao: "25LJ001",
    hanfeng: "A1+S1",
    wps: "WPS-V25023A-02",
    status: "1",
    renwu: ["GTAW", "SMAW", "SAW"],
    hancai: [
      {
        name: "ER50-6 Φ2.4",
        status: "2",
      },
      {
        name: "J507  Φ4.0",
        status: "4",
      },
    ],
    baogong: [
      {
        name: "取消接头",
        status: "1",
      },
      {
        name: "报检",
        status: "2",
      },
    ],
    wusun: "焊前100%PT/I",
  },
  {
    id: "10",
    hanji: "绑定",
    hanjiStatus: "1",
    linghao: "25LJ001",
    hanfeng: "A1+S1",
    wps: "WPS-V25023A-02",
    status: "1",
    renwu: ["GTAW", "SMAW"],
    hancai: [
      {
        name: "ER50-6 Φ2.4",
        status: "3",
      },
      {
        name: "J507  Φ4.0",
        status: "4",
      },
    ],
    baogong: [
      {
        name: "取消接头",
        status: "1",
      },
      {
        name: "报检",
        status: "2",
      },
    ],
    wusun: "焊前100%PT/I",
  },
  {
    id: "11",
    hanji: "焊机6#",
    hanjiStatus: "2",
    linghao: "25LJ001",
    hanfeng: "A1+S1",
    wps: "WPS-V25023A-02",
    status: "2",
    renwu: ["GTAW"],
    hancai: [
      {
        name: "ER50-6 Φ2.4",
        status: "1",
      },
      {
        name: "J507  Φ4.0",
        status: "2",
      },
    ],
    baogong: [
      {
        name: "取消接头",
        status: "1",
      },
      {
        name: "报检",
        status: "2",
      },
    ],
    wusun: "焊前100%PT/I",
  },
  {
    id: "12",
    hanji: "绑定",
    hanjiStatus: "1",
    linghao: "25LJ001",
    hanfeng: "A1+S1",
    wps: "WPS-V25023A-02",
    status: "1",
    renwu: ["GTAW", "SMAW", "SAW"],
    hancai: [
      {
        name: "ER50-6 Φ2.4",
        status: "2",
      },
      {
        name: "J507  Φ4.0",
        status: "4",
      },
    ],
    baogong: [
      {
        name: "取消接头",
        status: "1",
      },
      {
        name: "报检",
        status: "2",
      },
    ],
    wusun: "焊前100%PT/I",
  },
  {
    id: "13",
    hanji: "绑定",
    hanjiStatus: "1",
    linghao: "25LJ001",
    hanfeng: "A1+S1",
    wps: "WPS-V25023A-02",
    status: "1",
    renwu: ["GTAW", "SMAW"],
    hancai: [
      {
        name: "ER50-6 Φ2.4",
        status: "3",
      },
      {
        name: "J507  Φ4.0",
        status: "4",
      },
    ],
    baogong: [
      {
        name: "取消接头",
        status: "1",
      },
      {
        name: "报检",
        status: "2",
      },
    ],
    wusun: "焊前100%PT/I",
  },
  {
    id: "14",
    hanji: "焊机6#",
    hanjiStatus: "2",
    linghao: "25LJ001",
    hanfeng: "A1+S1",
    wps: "WPS-V25023A-02",
    status: "2",
    renwu: ["GTAW"],
    hancai: [
      {
        name: "ER50-6 Φ2.4",
        status: "1",
      },
      {
        name: "J507  Φ4.0",
        status: "2",
      },
    ],
    baogong: [
      {
        name: "取消接头",
        status: "1",
      },
      {
        name: "报检",
        status: "2",
      },
    ],
    wusun: "焊前100%PT/I",
  },
]);

// 国标表格列配置
const tableColumns = ref([
  {
    billName: "",
    columnCode: "hanji",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "焊机绑定",
    columnNameEn: "WPS",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "hanji",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
    slot: "hanji",
  },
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
    billName: "",
    columnCode: "wps",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "WPS号",
    columnNameEn: "WPS",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnWidth: 240,
    companyId: "000000004",
    fieldCode: "wps",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
    slot: "wps",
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
    columnCode: "renwu",
    columnDesc: "母材",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "任务",
    columnNameEn: "attachment",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 280,
    companyId: "000000004",
    fieldCode: "renwu",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
    slot: "renwu",
  },
  {
    billName: "summary",
    columnCode: "hancai",
    columnDesc: "规格",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "即将使用焊材",
    columnNameEn: "gongyiNo",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 340,
    companyId: "000000004",
    fieldCode: "hancai",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
    slot: "hancai",
  },
  {
    billName: "summary",
    columnCode: "baogong",
    columnDesc: "检测项目",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "报工报检",
    columnNameEn: "baseMaterial",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 240,
    companyId: "000000004",
    fieldCode: "baogong",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
    slot: "baogong",
  },
  {
    billName: "summary",
    columnCode: "wusun",
    columnDesc: "jianyanyuan",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "无损要求",
    columnNameEn: "connection",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 180,
    companyId: "000000004",
    fieldCode: "wusun",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
]);

const { queryParams, form, rules } = toRefs(data);

const dialogColumns = ref([
  {
    label: "层道/接头",
    prop: "cengdao",
    width: 120,
    slot: "cengdao",
  },
  {
    label: "钢印号",
    prop: "gangyin",
    width: 120,
    slot: "gangyin",
  },
  {
    label: "焊接方法",
    prop: "hanjiefangfa",
    width: 120,
    readonly: true,
    slot: "hanjiefangfa",
  },
  {
    label: "焊材牌号",
    prop: "hancaipaihao",
    width: 120,
    readonly: true,
    slot: "hancaipaihao",
  },
  {
    label: "焊材编号",
    prop: "hancaibianhao",
    width: 120,
    readonly: true,
    slot: "hancaibianhao",
  },
  {
    label: "规格",
    prop: "guige",
    width: 80,
    slot: "guige",
  },
  {
    label: "WPS版号",
    prop: "wps",
    width: 120,
    slot: "wps",
  },
  {
    label: "预热温度",
    prop: "yure",
    width: 120,
    slot: "yure",
  },
  {
    label: "层间温度",
    prop: "cengjian",
    width: 120,
    slot: "cengjian",
  },
  {
    label: "电流",
    prop: "dianliu",
    width: 80,
    slot: "dianliu",
  },
  {
    label: "电源极性",
    prop: "dianyuanjixing",
    width: 120,
    slot: "dianyuanjixing",
  },
  {
    label: "电压",
    prop: "dianya",
    width: 80,
    slot: "dianya",
  },
  {
    label: "速度",
    prop: "sudu",
    width: 80,
    slot: "sudu",
  },
  {
    label: "气体",
    prop: "qiti",
    width: 100,
    slot: "qiti",
  },
  {
    label: "焊剂/气体流量",
    prop: "hanji",
    width: 150,
    slot: "hanji",
  },
  {
    label: "照片",
    prop: "zhaopian",
    width: 150,
    slot: "zhaopian",
  },
  {
    label: "操作",
    prop: "caozuo",
    slot: "caozuo",
    width: 100,
  },
]);

const dialogData = ref([
  {
    status: "1",
    cengdao: "点固",
    gangyin: "WP100",
    hanjiefangfa: "GTAW",
    hancaipaihao: "ER50-6 ",
    hancaibianhao: "25829",
    guige: "Φ2.0",
    wps: "WPS 1",
    yure: "15",
    cengjian: "手工填",
    dianliu: "100",
    dianyuanjixing: "28",
    dianya: "55",
    sudu: "100",
    qiti: "20",
    hanji: "100",
    zhaopian: "",
  },
  {
    status: "2",
    cengdao: "点固",
    gangyin: "WP100",
    hanjiefangfa: "GTAW",
    hancaipaihao: "ER50-6 ",
    hancaibianhao: "25829",
    guige: "Φ2.0",
    wps: "WPS 1",
    yure: "15",
    cengjian: "手工填",
    dianliu: "100",
    dianyuanjixing: "28",
    dianya: "55",
    sudu: "100",
    qiti: "20",
    hanji: "100",
    zhaopian: "",
  },
]);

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

// 在 data 部分添加展开行相关的响应式数据
const expandedRows = ref([]);

// 添加处理行展开的方法
const handleExpandChange = (row, expanded) => {
  console.log("行展开状态改变:", row, expanded);
  // 可以在这里处理展开逻辑
};

// 如果需要程序化控制展开行，可以添加以下方法
const toggleRowExpansion = (row) => {
  const index = expandedRows.value.indexOf(row.id);
  if (index > -1) {
    // 如果已经展开，则收起
    expandedRows.value.splice(index, 1);
  } else {
    // 如果没有展开，则展开
    expandedRows.value.push(row.hanfeng);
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

const handleAddRow = () => {
  // 添加一个新的空行到 dialogData
  dialogData.value.push({
    status: "2", // 或者其他默认状态
    cengdao: "",
    gangyin: "",
    hanjiefangfa: "",
    hancaipaihao: "",
    hancaibianhao: "",
    guige: "",
    wps: "",
    yure: "",
    cengjian: "",
    dianliu: "",
    dianyuanjixing: "",
    dianya: "",
    sudu: "",
    qiti: "",
    hanji: "",
    zhaopian: "",
    caozuo: "",
  });
};

// 修改handleRowClick方法，初始化权限数据
const handleRowClick = (row, rowIndex) => {
  isAddMode.value = false;
  currentRowIndex.value = rowIndex;
  currentRoleId.value = row.roleId;

  // 切换展开状态
  toggleRowExpansion(row);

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
.header-style {
  height: 60px;
  padding: 6px;
  // background-color: #3f444d;
  //   border-radius: 8px;
  //   box-shadow: -6px -6px 18px 0 rgba(59, 68, 81, 0.75),
  //     4px 4px 18px 0 rgba(0, 0, 0, 0.75);
  margin-bottom: 6px;
  display: flex;
  align-items: center;
  align-content: center;
  justify-content: space-between;
}
.header-left {
  display: flex;
  align-items: center;
  align-content: center;
  gap: 10px;
  .header-item {
    display: flex;
    justify-items: center;
    align-items: center;
    align-content: center;
    height: 60px;
    .blue-name {
      padding: 8px 16px;
      border-radius: 8px 0 0 8px;
      background: #469cd5;

      /* 激活状态 */
      box-shadow: 2px 2px 10px 0 rgba(0, 18, 45, 0.8) inset,
        -2px -2px 10px 0 rgba(225, 246, 255, 0.3) inset;
      color: #272f38;
      font-family: "Alibaba PuHuiTi 3.0";
      font-size: 16px;
      font-style: normal;
      font-weight: 500;
      height: 60px;
      line-height: 44px;
    }
    .normal-name {
      padding: 8px 16px;
      border-radius: 8px 0 0 0;
      background: #3f444d;
      box-shadow: -2px 2px 2px 0 rgba(255, 255, 255, 0.25) inset,
        -2px -2px 8.2px 0 rgba(59, 68, 81, 0.75),
        2px 2px 4px 0 rgba(0, 0, 0, 0.75);
      color: #fcfefd;
      font-family: "Alibaba PuHuiTi 3.0";
      font-size: 16px;
      font-style: normal;
      font-weight: 500;
      line-height: normal;
      line-height: 44px;
      height: 60px;
    }
    // padding: 8px 16px
  }
}

.inner-card {
  height: 48px;
  border-radius: 8px;
  padding: 6px;
  background: #272f38;

  box-shadow: 4px 0 10px 0 rgba(0, 8, 19, 0.35) inset,
    -4px 0 10px 0 rgba(0, 8, 19, 0.35) inset,
    2px 2px 10px 0 rgba(0, 18, 45, 0.35) inset,
    -2px -2px 10px 0 rgba(0, 18, 45, 0.35) inset;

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
  //   justify-content: center;
  align-items: center;
  align-content: center;
  margin-left: 8px;
  .name {
    color: #fff;
    font-family: "Alibaba PuHuiTi 3.0";
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
  }
  //   color: #ffffff;
}
.submit {
  border-radius: 4px;
  border: 1px solid #1890ff;
  background: #1890ff;
  width: 95px;
  padding: 4px 8px;
  color: #fff;
  font-family: "Alibaba PuHuiTi 3.0";
  text-align: center;
  font-size: 24px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  height: 41px;
  margin: 0 10px;
}
.liushui {
  border-radius: 4px;
  background: #fbcc6c;
  height: 41px;
  display: flex;
  align-items: center;
  align-content: center;
  padding: 4px 8px;
  // margin: 4px;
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
.hanji-normal {
  //   display: flex;
  height: 36px;
  padding: 4px 8px;
  //   justify-content: center;
  //   align-items: center;
  border-radius: 4px;
  background: #ccd4db;
  color: #272f38;
  font-family: "Alibaba PuHuiTi 3.0";
  font-size: 20px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
}
.hanji-check {
  //   display: flex;
  height: 36px;
  padding: 4px 8px;
  //   justify-content: center;
  //   align-items: center;
  border-radius: 4px;
  background: #1890ff;
  color: #ffffff;
  font-family: "Alibaba PuHuiTi 3.0";
  font-size: 20px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
}
.hanjie-item {
  border-radius: 4px;
  background: #ccd4db;
  display: flex;
  padding: 4px 8px;
  justify-content: start;
  align-items: center;
  gap: 16px;
  color: #272f38;
  font-size: 16px;
  font-weight: 500;
  width: 66px;
  position: relative;
  margin: 5px 0 0 0;
}
.wusun-item {
  display: flex;
  padding: 4px 8px;
  justify-content: center;
  align-items: center;
  gap: 16px;
  width: 130px;
  font-size: 16px;
  font-weight: 500;
  border-radius: 15px;
  color: #272f38;
  position: relative;
  z-index: 1;
  margin: 5px 0 0 0;
}
.bottom-style {
  display: flex;
  //   width: 1662px;
  height: 88px;
  padding: 10px;
  align-items: center;
  gap: 36px;
  border-radius: 0 0 8px 8px;
  background: #fff;
  box-shadow: 0 -4px 4px 0 rgba(0, 0, 0, 0.25);
  margin-top: 26px;
  position: relative;
  .bottom-item {
    position: relative;
    display: flex;
    // align-items: center;
    // align-content: center;
    // justify-content: start;
    color: #333;
    // width: 200px;
    height: 68px;
    .item-tianbao {
      border-radius: 0 6px 6px 0;
      background: #ccd4db;
      display: flex;
      width: 60px;
      padding: 4px 6px;
      justify-content: center;
      align-items: center;
      gap: 8px;
      color: #3f444d;
      font-family: "Alibaba PuHuiTi 3.0";
      font-size: 16px;
      font-style: normal;
      font-weight: 500;
      line-height: normal;
      //   margin: 4px 6px;
      &.isActive {
        border-radius: 0 6px 6px 0;
        background: #1890ff;
        color: #fff;
        font-family: "Alibaba PuHuiTi 3.0";
        font-size: 16px;
        font-style: normal;
        font-weight: 500;
        line-height: normal;
      }
    }
    .check-img {
      position: absolute;
      bottom: 0;
      left: 72px;
    }
    .hanji {
      position: absolute;
      bottom: 0;
      width: 100%;
      text-align: center;
      border-radius: 0 0 4px 4px;
      background: rgba(10, 13, 20, 0.7);
      color: #fff;
      font-size: 12px;
      font-style: normal;
      font-weight: 500;
      width: 84px;
      //   left: 10px;
    }
  }
  .add-device {
    display: flex;
    width: 133px;
    padding: 10px;
    align-items: center;
    justify-content: center;
    gap: 10px;
    flex-shrink: 0;
    align-self: stretch;
    border-radius: 8px;
    background: rgba(204, 212, 219, 0.5);
    color: #1890ff;
    font-family: "Alibaba PuHuiTi 3.0";
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
  }
  .delete-device {
    position: absolute;
    right: 19.706px;
    top: 18px;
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
}
.eidt-row {
  display: flex;
  // width: 76px;
  height: 42px;
  padding: 0 4px;
  justify-content: center;
  align-items: center;
  align-self: stretch;
  border-radius: 8px;
  border: 0.5px solid rgba(255, 255, 255, 0.4);
  background: linear-gradient(
      318deg,
      rgba(0, 0, 0, 0.4) 0%,
      rgba(255, 255, 255, 0.4) 105.18%
    ),
    #f0f0f3;
  background-blend-mode: soft-light, normal;
  box-shadow: -2.5px -2.5px 5px 0 #fafbff inset, 2.5px 2.5px 5px 0 #a6abbd inset;
  color: #272f38;
  font-family: "Alibaba PuHuiTi 3.0";
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
}
.row-style {
  text-align: center;
}
:deep(.el-table__expanded-cell) {
  background: #272f38;
  padding: 0px;
  // border: none;
}
</style>
