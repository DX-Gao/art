<template>
  <div class="app-container">
    <!-- <PageHeader  v-if="activeTab == '0'" ref="pageHeaderRef" :search-input-value="currentSearchText" searchPlaceholder="请输入查询信息"
      :showSearchBox="true" :showAddIcon="true" :showDeleteIcon="true" :showFileIcon="true" :showSearchIcon="false"
      :showRefreshIcon="true" :showImport="false" :showExport="false" :showPrint="false" @search="handleSearch"
      @icon-click="handleIconClick" @clear="handleClear" class="custom-header">
      <template #after-search-button>

        <div class="trapezoid-breadcrumb">
          <div v-for="item in tabList" class="breadcrumb-item" :class="{ active: activeTab === item.value }"
            @click="changeActiveTab(item.value)">
            <div style="margin-top: 10px">
              {{ item.name }}
            </div>
          </div>
        </div>
      </template>
    </PageHeader>-->
    <div class="welded-tab-bar">
      <div class="trapezoid-breadcrumb">
        <div
          v-for="item in tabList"
          :key="item.value"
          class="breadcrumb-item"
          :class="{ active: activeTab === item.value }"
          @click="changeActiveTab(item.value)"
        >
          <div style="margin-top: 10px">
            {{ item.name }}
          </div>
        </div>
      </div>
    </div>

    <div class="welded-page-header-wrapper">
      <NodeHeader
        v-if="activeTab === '2'"
        ref="pageHeaderRef"
        :collapsed="nodeCollapsed"
        v-model:currentSearchText="currentSearchText"
        searchPlaceholder="请输入查询信息"
        :showSearchBox="true"
        :showAddIcon="true"
        :showDeleteIcon="true"
        :showFileIcon="true"
        :showSearchIcon="false"
        :showRefreshIcon="true"
        :showImport="false"
        :showExport="true"
        :showPrint="false"
        :userPer="userPer"
        :disabledIcons="{ export: isExportingNodeList }"
        @search="handleSearch"
        @icon-click="handleIconClick"
        @clear="handleClear"
        class="custom-header"
      />

      <headerView
        v-if="activeTab === '1'"
        ref="pageHeaderFRef"
        :searchInputValue="currentSearchText"
        searchPlaceholder="请输入查询信息"
        :showSearchBox="false"
        :showAddIcon="false"
        :showDeleteIcon="false"
        :showFileIcon="false"
        :showSearchIcon="true"
        :showRefreshIcon="false"
        :showImport="false"
        :showExport="false"
        :showPrint="false"
        @search="handleSearch"
        @icon-click="handleIconClick"
        @clear="handleClear"
        class="custom-header"
      />
    </div>

    <!-- 使用栅栏布局组件 -->
    <GridLayout
      ref="gridLayoutRef"
      v-model:showRightPanel="showRightPanel"
      :showGridIcon="showRightPanel"
      :defaultRightPanelWidth="60"
      :minRightPanelWidth="60"
      storageKey="weldedSpliceRightPanelWidth"
      @panel-toggle="handlePanelToggle"
    >
      <!-- 左侧面板内容 -->
      <template #left-panel>
        <template v-if="activeTab === '0'">
          <weldedSplice @changeActiveTab="changeActiveTab" @setOpen="setOpen" @setClose="setClose"></weldedSplice>
        </template>

        <template v-if="activeTab === '1'">
          <DetailDrawing
            ref="DetailDrawingRef"
            @textClose="textClose"
            @searchCriteria="searchCriteria"
            @setOpen="setOpen"
            @setClose="setClose"
          ></DetailDrawing>
          <!-- <div ref="sortableContainer" class="sortable-wrapper">
            <div v-for="(fit, index) in fitss" :key="index" class="image-list sortable-item mb10" style="width: 19%">
              <el-image :src="fit.url" style="width: 100%; height: 90%" @click="(val) => changeImg(fit, index)" />
              <div>{{ fit.name }}</div>
            </div>
          </div> -->
        </template>
        <!-- 节点清单 -->
        <template v-if="activeTab === '2'">
          <NodeList
            ref="nodeListRef"
            :collapsed="nodeCollapsed"
            :currentSearchText="currentSearchText"
            :userPer="userPer"
            @handle-click-wps="handleClickWps"
            @node-list-saved="handleNodeListSaved"
            @setOpen="setOpen"
            @setClose="setClose"
          />
        </template>
        <!-- 自定义表格 -->
      </template>

      <!-- 右侧面板内容 -->
      <template #right-panel>
        <div class="right-content-wrapper">
          <div class="right-panel-header">
            <h3
              v-for="(item, index) in rightPanelTabs"
              :key="index"
              :class="activeComponent == item.value ? 'panel-title' : 'panel-title-base'"
              @click="handleClick(item.value)"
            >
              {{ item.label }}
            </h3>
          </div>
          <div class="right-content">
            <component
              v-if="activeComponent"
              :is="getRightPanelComponent(activeComponent)"
              :key="`${activeComponent}-${rightPanelRefreshKey}`"
              :panel-row-data="rightPanelRowData"
              @fill-joint="handleFillJoint"
              @fill-qualification="handleFillQualification"
              @remove-qualification="handleRemoveQualification"
              @save-quota-result="handleSaveQuotaResult"
              @refresh-joint-list="handleRefreshJointList"
            ></component>
          </div>
        </div>
      </template>
    </GridLayout>

    <!-- 进度条 -->
    <ProgressBar ref="progressBar" />

    <remarkView ref="remarkRef"></remarkView>
  </div>
</template>

<script setup name="weldedSplice">
import { ElMessage, ElMessageBox, ElLoading } from "element-plus"
import {
  listNotice,
  getNotice,
  delNotice,
  addNotice,
  updateNotice,
} from "@/api/system/notice"
import {
  getUserPermission,
  GYHJXM013_G40_post,
  GYHJXM013_G41_post,
} from "@/api/GYHJXM013"
import { GYHJXM006_G14_get } from "@/api/GYHJXM006"
import { saveAs } from "file-saver"
import { useRoute } from "vue-router"
import { getProjectLH } from "@/layout/components/Sidebar/projectRouteSync.js"
import useUserStore from "@/store/modules/user"
import PageHeader from "@/components/PageHeader"
// 引入进度条组件
import ProgressBar from "@/components/ProgressBar/index.vue"
// 引入自定义表格组件
// import CustomTable from "@/components/CustomTable/index.vue";
import NodeList from "./components/NodeList/index.vue"

import DetailDrawing from "./components/DetailDrawing/index.vue"

import weldedSplice from "./components/nationalStandard/weldedSplice/index.vue"

import NodeHeader from "./components/NodeHeader/index.vue"
import headerView from "./components/DetailDrawing/header.vue"
import GridLayout from "@/components/GridLayout/index.vue"
// 节点清单工艺右侧抽屉
import Wps from "./components/RightPanel/Wps.vue"
import Qualification from "./components/RightPanel/Qualification.vue"
import Quota from "./components/RightPanel/Quota.vue"

import remarkView from "./components/remark.vue"

import one from "@/assets/node/5.jpeg"
import two from "@/assets/node/6.jpeg"
import three from "@/assets/node/7.jpeg"
import four from "@/assets/node/8.jpeg"

import f11 from "@/assets/node/11.jpeg"
import f12 from "@/assets/node/12.jpeg"
import f13 from "@/assets/node/13.jpeg"
import f14 from "@/assets/node/14.jpeg"
import f15 from "@/assets/node/15.jpeg"
import f16 from "@/assets/node/16.jpeg"
import f17 from "@/assets/node/17.jpeg"
import f18 from "@/assets/node/18.jpeg"
import f19 from "@/assets/node/19.jpeg"
import f20 from "@/assets/node/20.jpeg"
import f21 from "@/assets/node/21.jpeg"
import f22 from "@/assets/node/22.jpeg"
import f23 from "@/assets/node/23.jpeg"
import f24 from "@/assets/node/24.jpeg"
import f25 from "@/assets/node/25.jpeg"
const { proxy } = getCurrentInstance()
const { sys_notice_status, sys_notice_type } = proxy.useDict(
  "sys_notice_status",
  "sys_notice_type",
)
const userStore = useUserStore()
// 从当前项目路由读取导出所需的令号。
const route = useRoute()
// 导出请求进行中时禁用重复点击。
const isExportingNodeList = ref(false)
// 当前搜索文本
const currentSearchText = ref("")
import { useI18n } from "vue-i18n"
import { nextTick, ref } from "vue"
const { t } = useI18n()
const remarkRef = ref()
const noticeList = ref([])
const open = ref(false)
const loading = ref(false)
const showSearch = ref(true)
const ids = ref([])
const single = ref(true)
const multiple = ref(true)
const total = ref(0)
const title = ref("")
const DetailDrawingRef = ref(null)

// 组件引用
const pageHeaderRef = ref(null)
const pageHeaderFRef = ref(null)
const progressBar = ref(null)
const customTableRef = ref(null)
const nodeListRef = ref(null)
const editFormRef = ref(null)
const menuRef = ref(null)
const dataRef = ref(null)
const deptRef = ref(null)
const columnRef = ref(null)
const gridLayoutRef = ref(null)

const isAddMode = ref(false)
const showRightPanel = ref(false)
const showGridIcon = ref(false)
const roleDetail = ref(null)
const roleDetailLoading = ref(false)
const currentRoleId = ref(null)
const selectedRows = ref([])
const currentRowIndex = ref(-1)
const isLoading = ref(false)
const hasMoreData = ref(true)
const menuExpand = ref(false) // 角色展开
const menuNodeAll = ref(false) // 角色全选
const dataExpand = ref(false) // 数据展开
const dataNodeAll = ref(false) // 数据全选
const columnExpand = ref(false) // 列展开
const columnNodeAll = ref(false) // 列全选
const deptExpand = ref(false)
const deptNodeAll = ref(false)
const openDataScope = ref(false)

const fits = reactive([
  {
    id: 1,
    url: one,
  },
  {
    id: 2,
    url: two,
  },
  {
    id: 3,
    url: three,
  },
  {
    id: 4,
    url: four,
  },
  {
    id: 5,
    url: three,
  },
  {
    id: 6,
    url: two,
  },
  {
    id: 7,
    url: two,
  },
  {
    id: 8,
    url: four,
  },
  {
    id: 9,
    url: three,
  },
  {
    id: 10,
    url: four,
  },
  {
    id: 11,
    url: three,
  },
  {
    id: 12,
    url: two,
  },
])

const fitss = ref([
  { id: 1, url: f11, name: "D01" },
  { id: 2, url: f12, name: "D02" },
  { id: 3, url: f13, name: "D03" },
  { id: 4, url: f14, name: "D04" },
  { id: 5, url: f15, name: "D05" },
  { id: 6, url: f16, name: "D06" },
  { id: 7, url: f17, name: "D07" },
  { id: 8, url: f18, name: "D08" },
  { id: 9, url: f19, name: "D09" },
  { id: 10, url: f20, name: "D10" },
  { id: 11, url: f21, name: "D11" },
  { id: 12, url: f22, name: "D12" },
  { id: 13, url: f23, name: "D13" },
  { id: 14, url: f24, name: "D14" },
  { id: 15, url: f25, name: "D15" },
])

const options = ref([
  {
    value: "选项1",
    label: "选项1",
  },
  {
    value: "选项2",
    label: "选项2",
  },
])
const activeNames = ref(["1"])
const activeName = ref("first")
const dateValue = ref("")
const carouse = ref()
const carouselKey = ref(0)
const tableKey = ref("welded")
const loadingMore = ref(false)
const showSearchIcons = ref(false)
const activeTab = ref("0")
const nodeCollapsed = ref(false) // false=默认展开（左侧/底部可显示），true=收起仅表格
const tabList = ref([
  {
    name: "接头总图",
    value: "0",
  },
  {
    name: "接头细节图",
    value: "1",
  },
  {
    name: "接头清单",
    value: "2",
  },
])

const changeActiveTab = tab => {
  activeTab.value = tab
  nodeCollapsed.value = false
  queryParams.value.pageNum = 1
  if (showRightPanel.value) {
    gridLayoutRef.value?.closeRight?.()
  }
  //   hasMoreData.value = true;
  // if (activeTab.value == 0) {
  //   checkRow.value = tableData.value[0];
  // }
  // getList();
}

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
})

const data = reactive({
  form: {},
  queryParams: {
    pageNum: 1,
    pageSize: 500,
    searchValue: "",
  },
})

// 表格数据
const tableData = ref([])
// 表格列配置
const columns = ref([
  {
    billName: "operationLog",
    columnCode: "moduleName",
    columnDesc: "版次",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "版次",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    // columnWidth: 120,
    companyId: "000000004",
    fieldCode: "MODULE_NAME",
    tableName: "VD_SYS_DATA_LOG",
    updateId: null,
  },
  {
    // billName: "operationLog",
    columnCode: "moduleName",
    columnDesc: "接头编号",
    columnId: 10,
    // columnIsOrdery: 0,
    // columnIsQuery: 0,
    columnName: "接头编号",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
    // columnState: 1,
    // columnStatic: "none",
    // columnUserId: null,
    // columnWidth: 120,
    // companyId: "000000004",
    // fieldCode: "MODULE_NAME",
    // tableName: "VD_SYS_DATA_LOG",
    // updateId: null,
  },
  {
    columnCode: "moduleName",
    columnDesc: "母材",
    columnId: 10,
    columnName: "母材",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
  },
  {
    columnCode: "moduleName",
    columnDesc: "厚度",
    columnId: 10,
    columnName: "厚度",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
  },
  {
    columnCode: "moduleName",
    columnDesc: "焊接方法",
    columnId: 10,
    columnName: "焊接方法",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
  },
  {
    columnCode: "moduleName",
    columnDesc: "焊接材料",
    columnId: 10,
    columnName: "焊接材料",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
  },
  {
    columnCode: "moduleName",
    columnDesc: "工艺规程号",
    columnId: 10,
    columnName: "工艺规程号",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
  },
  {
    columnCode: "moduleName",
    columnDesc: "工艺评定号",
    columnId: 10,
    columnName: "工艺评定号",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
  },
  {
    columnCode: "moduleName",
    columnDesc: "焊接材料",
    columnId: 10,
    columnName: "推荐的焊工资格项目代号",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
  },
  {
    columnCode: "moduleName",
    columnDesc: "工艺规程号",
    columnId: 10,
    columnName: "无损检测要求",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
  },
  {
    columnCode: "moduleName",
    columnDesc: "工艺评定号",
    columnId: 10,
    columnName: "备注",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
  },
  {
    columnCode: "moduleName",
    columnDesc: "焊接材料",
    columnId: 10,
    columnName: "编制",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
  },
  {
    columnCode: "moduleName",
    columnDesc: "工艺规程号",
    columnId: 10,
    columnName: "日期",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
  },
  {
    columnCode: "moduleName",
    columnDesc: "工艺评定号",
    columnId: 10,
    columnName: "审核",
    columnNameEn: "moduleName",
    columnOrderBy: 3,
    columnSort: "STRING",
  },
])

const dialogColumns = ref([
  {
    label: "标准",
    prop: "orderNumber",
    width: 150,
  },
  {
    label: "证书项",
    prop: "billNumber",
    width: 250,
    readonly: true,
  },
  {
    label: "证书标号",
    prop: "componentName",
    width: 200,
    readonly: true,
  },
  {
    label: "附件",
    prop: "fujian",
    width: 150,
  },
  {
    label: "取证日期",
    prop: "quzheng",
    width: 150,
  },
  {
    label: "证书有效期",
    prop: "youxiao",
    width: 150,
  },
  {
    label: "操作",
    prop: "caozuo",
    slot: "caozuo",
    width: 120,
  },
])

const dialogData = ref([
  {
    orderNumber: "国标",
    billNumber: "HDP GW VI c 120 PA",
    componentName: "HJSD002-18",
    fujian: "证书.docx",
    quzheng: "2025-08-23",
    youxiao: "2027-08-23",
  },
  {
    orderNumber: "ASME",
    billNumber: "HDP GW VI c 120 PA",
    componentName: "HJSD002-18",
    fujian: "证书.docx",
    quzheng: "2024-08-03",
    youxiao: "2027-08-03",
  },
])

const { queryParams, form } = toRefs(data)

// 表单数据
const formData = reactive({
  companyIds: "",
  companyNameCn: "",
  companyNameEn: "",
  systemName: "",
  systemShortName: "",
  productName: "4级入口缓冲罐",
  productNo: "REV.1",
  logoUrl: "",
})

// 表单验证规则
const rules = {
  companyNameCn: [
    { required: true, message: t("systemInfo.cnPrompt"), trigger: "blur" },
    { max: 100, message: t("systemInfo.100Length"), trigger: "blur" },
  ],
  companyNameEn: [
    { required: true, message: t("systemInfo.enPrompt"), trigger: "blur" },
    { max: 200, message: t("systemInfo.200Length"), trigger: "blur" },
  ],
  systemName: [
    { required: true, message: t("systemInfo.namePrompt"), trigger: "blur" },
    { max: 100, message: t("systemInfo.100Length"), trigger: "blur" },
  ],
  systemShortName: [
    {
      required: true,
      message: t("systemInfo.abbreviationPrompt"),
      trigger: "blur",
    },
    { max: 50, message: t("systemInfo.50Length"), trigger: "blur" },
  ],
}

/** 查询列表 */
function getList() {
  loading.value = true
  listNotice(queryParams.value).then(response => {
    tableData.value = response.rows
    total.value = response.total
    loading.value = false
  })
}

/** 取消按钮 */
function cancel() {
  open.value = false
  reset()
}

/** 表单重置 */
function reset() {
  form.value = {
    WPS: "TP304",
    xiudingNo: "韩飞",
    pinyin: "hanfei",
    status: "在职",
    attachment: "男",
    gongyiNo: "321112199008283487",
    baseMaterial: "I",
    connection: "容器实验部",
    welding: "2",
  }
  proxy.resetForm("noticeRef")
}

/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value.pageNum = 1
  getList()
}

/** 重置按钮操作 */
function resetQuery() {
  proxy.resetForm("queryRef")
  handleQuery()
}

/** 新增按钮操作 */
function handleAdd() {
  if (activeTab.value === "2") {
    nodeListRef.value?.addTableListBelowSelected?.()
    return
  }

  isAddMode.value = true
  form.value = {
    noticeTitle: "",
    noticeContent: "",
    status: "",
    noticeType: "",
  }
  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }
}

/**修改按钮操作 */
function handleUpdate(row) {
  reset()
  const noticeId = row.noticeId || ids.value
  getNotice(noticeId).then(response => {
    form.value = response.data
    open.value = true
    title.value = "修改公告"
  })
}

// 处理面板切换事件
const handlePanelToggle = isOpen => {
  showRightPanel.value = isOpen

  // 如果关闭右侧面板，重置新增模式
  if (!isOpen) {
    isAddMode.value = false
  }

  // 如果打开右侧面板且不是新增模式，才加载数据
  if (isOpen && !isAddMode.value) {
    // if (currentRoleId.value) {
    //   // 如果已经有选中的角色ID，设置相应的表单数据
    //   if (roleDetail.value) {
    //     editForm.value = {
    //       ...JSON.parse(JSON.stringify(roleDetail.value)),
    //       menuCheckStrictly: true,
    //     };
    //     // 设置菜单树选中状态
    //     nextTick(() => {
    //       if (menuRef.value && roleDetail.value.menuIds) {
    //         menuRef.value.setCheckedKeys(roleDetail.value.menuIds);
    //       }
    //     });
    //   }
    // } else if (tableData.value.length > 0) {
    //   // 如果没有选中行但有数据，默认选中当前显示的第一行
    //   const firstRow = tableData.value[0];
    //   if (firstRow && firstRow.roleId) {
    //     currentRowIndex.value = 0;
    //     currentRoleId.value = firstRow.roleId;
    //     // 使用深拷贝确保数据独立性
    //     roleDetail.value = JSON.parse(JSON.stringify(firstRow));
    //     editForm.value = {
    //       ...JSON.parse(JSON.stringify(firstRow)),
    //       menuCheckStrictly: true,
    //     };
    //     // 设置菜单树选中状态
    //     nextTick(() => {
    //       if (menuRef.value && firstRow.menuIds) {
    //         menuRef.value.setCheckedKeys(firstRow.menuIds);
    //       }
    //     });
    //   }
    // }
  }
}
// 处理表格选择变化
const handleSelectionChange = selection => {
  // console.log("选中行:", selection)
  selectedRows.value = selection
}

/** 保存按钮 */
const saveForm = async () => {
  if (activeTab.value === "2") {
    nodeListRef.value?.saveData?.()
    return
  }
  proxy.$refs["noticeRef"].validate(valid => {
    if (valid) {
      if (form.value.noticeId != undefined) {
        updateNotice(form.value).then(response => {
          if (response.code == 200) {
            proxy.$modal.msgSuccess("修改成功")
            getList()
          }
        })
      } else {
        addNotice(form.value).then(response => {
          if (response.code == 200) {
            proxy.$modal.msgSuccess("新增成功")
            getList()
          }
        })
      }
    }
  })
}

// 控制统计信息展开/折叠
const showStats = ref(true)

// 切换统计信息显示状态
const toggleStats = () => {
  showStats.value = !showStats.value
}

// 添加响应式变量来跟踪当前激活的图片索引
const activeImageIndex = ref(0)

// 轮播图切换时调用
const handleCarouselChange = index => {
  activeImageIndex.value = index
}

// 修改 changeImg 方法
const changeImg = (fit, index) => {
  activeImageIndex.value = index
  // 如果需要切换轮播图，可以调用 carousel 的 setActiveItem 方法
  if (carouse.value) {
    carouse.value.setActiveItem(index)
  }
}

// 添加缩略图容器引用
const thumbnailContainer = ref(null)

// 添加滚动缩略图的方法
const scrollThumbnails = direction => {
  if (!thumbnailContainer.value) return

  const container = thumbnailContainer.value
  const scrollAmount = 200 // 每次滚动的距离

  if (direction === "left") {
    container.scrollBy({ left: -scrollAmount, behavior: "smooth" })
  } else {
    container.scrollBy({ left: scrollAmount, behavior: "smooth" })
  }
}

/** 删除按钮操作 */
function handleDelete(row) {
  if (activeTab.value === "2") {
    // nodeListRef.value?.setLineVersionStatus?.("delete");
    nodeListRef.value?.deleteRow?.()
    return
  }
  //   const noticeIds = row.noticeId || ids.value;
  // 检查是否有选中的行
  if (selectedRows.value.length === 0) {
    ElMessage.warning("无选中数据")
    return
  }

  // 获取选中行的roleId数组
  const noticeIds = selectedRows.value.map(row => row.noticeId)
  proxy.$modal
    .confirm("是否确认删除数据项？")
    .then(function () {
      return delNotice({ noticeIds: noticeIds })
    })
    .then(() => {
      getList()
      proxy.$modal.msgSuccess("删除成功")
      // 重置选中状态
      selectedRows.value = []

      // 重置表格组件的选中状态
      if (customTableRef.value) {
        customTableRef.value.clearSelection()
      }
    })
    .catch(() => {})
}

// 处理搜索
const handleSearch = value => {
  if (activeTab.value == 1) {
    DetailDrawingRef.value.searchList(value)
  } else if (activeTab.value == 2) {
    nodeListRef.value.getList(value)
  }

  currentSearchText.value = value || ""
  queryParams.value.searchValue = currentSearchText.value // Assign to roleName
  queryParams.value.pageNum = 1 // Reset page number
  hasMoreData.value = true
  getList()
}
// 赋值
const searchCriteria = row => {
  pageHeaderFRef.value.getName(row)
}

// 处理清空
const handleClear = () => {
  currentSearchText.value = ""
  queryParams.value.pageNum = 1
  queryParams.value.searchValue = "" // Ensure text search criteria is cleared
  hasMoreData.value = true
  getList()
}

// 修改handleRowClick方法，初始化权限数据
const handleRowClick = (row, rowIndex) => {
  //   isAddMode.value = false;
  //   currentRowIndex.value = rowIndex;
  //   currentRoleId.value = row.roleId;

  // 使用深拷贝确保数据独立性
  //   roleDetail.value = JSON.parse(JSON.stringify(row));
  form.value = {
    ...JSON.parse(JSON.stringify(row)),
  }

  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }
}
const textClose = () => {
  currentSearchText.value = ""
  pageHeaderFRef.value.clearSearchInput()
}

// 分发工具栏操作，节点清单导出使用当前项目令号下载 Excel。
const handleIconClick = (icon, row) => {
  console.log(icon, row, "con,row,con,row,con,row")
  if (activeTab.value == 1) {
    DetailDrawingRef.value.handleIconClick(icon, row, currentSearchText.value)
    textClose()
    return false
  }

  if (icon === "add") {
    handleAdd()
  } else if (icon === "delete") {
    handleDelete()
  } else if (icon === "refresh") {
    handleRefresh()
  } else if (icon === "file") {
    // 处理保存操作（编辑或新增）
    saveForm()
  } else if (icon === "export") {
    if (activeTab.value === "2") {
      exportNodeList()
    }
  } else if (icon === "close") {
    // 节点清单：收起左侧/底部，仅保留表格
    nodeCollapsed.value = true
  } else if (icon === "expand") {
    nodeCollapsed.value = false
  } else if (icon === "submit") {
    // 提交
    submitForm()
  } else if (icon === "review") {
    // 审批
    reviewForm()
  } else if (icon === "approve") {
    // 批准下发
    approveForm()
  } else if (icon === "reject") {
    // 驳回
    rejectForm()
  } else if (icon === "update") {
    // 升级编辑版本
    updateRevx()
  } else if (icon === "addRemark") {
    // 添加备注
    addRemark()
  }
}

// 下载当前项目的节点清单，接口返回错误信息时提示并停止保存文件。
async function exportNodeList() {
  if (isExportingNodeList.value) return

  const LH = getProjectLH(route)
  if (!LH) {
    ElMessage.warning("请先选择项目令号")
    return
  }

  isExportingNodeList.value = true
  const exportLoading = ElLoading.service({ text: "正在导出节点清单，请稍候" })
  try {
    const systemRes = await GYHJXM006_G14_get({ LH })
    if (systemRes?.code !== 200) {
      throw new Error(systemRes?.msg || "获取项目体系失败")
    }
    if (!systemRes.data) throw new Error("未获取到项目体系")
    if (!["国标", "美标", "欧标", "船标"].includes(systemRes.data)) {
      throw new Error(`无法识别项目体系：${systemRes.data}`)
    }

    const exportRequest =
      systemRes.data === "美标" ? GYHJXM013_G41_post : GYHJXM013_G40_post
    const blob = await exportRequest({ LH })
    if (!(blob instanceof Blob) || !blob.size) {
      throw new Error("导出文件为空")
    }
    if (blob.type.toLowerCase().includes("json")) {
      const result = JSON.parse(await blob.text())
      throw new Error(result.msg || "节点清单导出失败")
    }

    saveAs(blob, `${LH}_节点清单.xlsx`)
  } catch (error) {
    ElMessage.error(error?.message || "节点清单导出失败")
  } finally {
    isExportingNodeList.value = false
    exportLoading.close()
  }
}

// 审批
function reviewForm() {
  if (activeTab.value === "2") {
    nodeListRef.value?.setLineVersionStatus?.("review")
    return
  }
}

function submitForm() {
  if (activeTab.value === "2") {
    nodeListRef.value?.setLineVersionStatus?.("submit")
    return
  }
}

function approveForm() {
  if (activeTab.value === "2") {
    nodeListRef.value?.setLineVersionStatus?.("approve")
    return
  }
}

function rejectForm() {
  if (activeTab.value === "2") {
    nodeListRef.value?.setLineVersionStatus?.("reject")
    return
  }
}

function updateRevx() {
  if (activeTab.value === "2") {
    nodeListRef.value?.setLineVersionStatus?.("update")
    return
  }
}

function addRemark() {
  if (activeTab.value === "2") {
    remarkRef.value.open()

  }
}
// 刷新
const handleRefresh = () => {
  currentSearchText.value = ""
  queryParams.value = {
    roleName: "",
    pageNum: 1,
    pageSize: 200,
  }
  // 关闭右侧面板
  if (showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.closeRight?.()
  }
  isAddMode.value = false
  rightPanelRowData.value = null
  rightPanelRefreshKey.value += 1
  if (activeTab.value == 2) {
    // 节点清单刷新时同步刷新未确定接头编号列表，对应调用 GYHJXM013_G11_get。
    nodeListRef.value?.refreshNodeList?.()
    return
  }
  getList()
}
//#endregion
// 工艺规程&推荐焊工资格点击事件
function handleClickWps(obj) {
  const { open } = obj

  if (!gridLayoutRef.value) return

  const nextActiveVal = obj?.activeVal
  const nextRowData = obj?.rowData || null
  const wasOpen = showRightPanel.value
  const samePanelTab = wasOpen && open && activeComponent.value === nextActiveVal

  if (!open) {
    gridLayoutRef.value.closeRight?.()
    return
  }

  rightPanelRowData.value = nextRowData

  showRightPanel.value = true
  gridLayoutRef.value.openRight?.()

  activeComponent.value = nextActiveVal
  if (!samePanelTab) {
    rightPanelRefreshKey.value += 1
  }

  nextTick(() => {
    gridLayoutRef.value?.openRight?.()
  })

  nodeListRef.value?.scrollTo(obj?.columnData)
}

function handleNodeListSaved() {
  activeComponent.value = ""
  rightPanelRowData.value = null
  rightPanelRefreshKey.value += 1
}

async function handleFillJoint(payload) {
  const nextPayload = {
    ...payload,
    rowId: payload?.rowId ?? payload?.targetRow?.id,
  }
  const updatedRow = await nodeListRef.value?.fillSelectedWpsToJoint?.(nextPayload)
  if (updatedRow) {
    rightPanelRowData.value = { ...updatedRow }
  }
}

async function handleFillQualification(payload) {
  const success = await nodeListRef.value?.fillSelectedQualificationsToJoint?.(payload)
  if (success && payload?.targetRow) {
    const nextRecWpq = Array.isArray(payload.targetRow?.recWpq)
      ? [...new Set([...payload.targetRow.recWpq, payload.qualificationItem])]
      : [payload.qualificationItem]
    rightPanelRowData.value = {
      ...payload.targetRow,
      recWpq: nextRecWpq,
    }
  }
}

async function handleRemoveQualification(payload) {
  const success = await nodeListRef.value?.removeSelectedQualificationFromJoint?.(payload)
  if (success && payload?.targetRow) {
    const nextRecWpq = (
      Array.isArray(payload.targetRow?.recWpq) ? payload.targetRow.recWpq : []
    ).filter(item => item !== payload.qualificationItem)
    rightPanelRowData.value = {
      ...payload.targetRow,
      recWpq: nextRecWpq,
    }
  }
}

async function handleSaveQuotaResult(payload) {
  const success = await nodeListRef.value?.saveQuotaResultToJoint?.(payload)
  if (success && payload?.targetRow) {
    rightPanelRowData.value = {
      ...payload.targetRow,
      deStatus: payload.deStatus,
    }
  }
}

async function handleRefreshJointList() {
  await nodeListRef.value?.refreshJointListAfterQuota?.()
}

watch(showRightPanel, newVal => {
  nodeListRef.value.showGridIcon = !newVal
})

// #region 节点清单右侧抽屉tab切换逻辑
const activeComponent = ref("0")
const rightPanelRowData = ref(null)
const rightPanelRefreshKey = ref(0)
const rightPanelTabs = [
  { value: "1", label: "WPS智选", component: Wps },
  { value: "2", label: "焊工资质推送", component: Qualification },
  { value: "3", label: "焊材定额", component: Quota },
]
const getRightPanelComponent = value =>
  rightPanelTabs.find(item => item.value == value)?.component

function handleClick(value) {
  activeComponent.value = value
}

// #endregion

// 获取登陆人在节点清单里的权限
const userPer = ref({})
async function getPermission() {
  const res = await getUserPermission({
    userId: userStore.id,
  })
  userPer.value = res.data || {}
}

// 生命周期钩子
onMounted(() => {
  // getList();
  getPermission()


})

const setOpen = ()=>{
  progressBar.value?.start();
}

const setClose = ()=>{
  progressBar.value?.complete();
}
</script>

<style lang="scss" scoped src="./index.scss"></style>
