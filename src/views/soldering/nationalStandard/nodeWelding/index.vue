<template>
  <div class="app-container">
    <div class="header-style mt5">
      <div class="inner-card">
        <div class="icon-container">
          <div
            class="icon-item"
            :disabled="true"
            @click="handleIconClick('add')"
            title="新增"
          >
            <img src="@/assets/left_icons/add.svg" alt="Add" />
          </div>
          <div
            class="icon-item"
            :disabled="true"
            title="保存"
            @click="handleIconClick('file')"
          >
            <img src="@/assets/left_icons/file.svg" alt="Add" />
          </div>
          <div class="icon-item" @click="handleIconClick('delete')" title="删除">
            <img src="@/assets/left_icons/delete.svg" alt="Add" />
          </div>

          <div class="icon-item" @click="handleIconClick('refresh')" title="刷新">
            <img src="@/assets/header_icons/refresh.svg" alt="Add" />
          </div>
        </div>
      </div>
      <div class="search">
        <el-input
          v-model="currentSearchText"
          maxlength="200"
          class="search-input"
          clearable
        >
          <template #prefix>
            <el-icon class="search-icon"><search /></el-icon>
          </template>
        </el-input>
        <div
          class="btn-style"
          style="width: 95px; margin-left: 10px"
          @click="handleQuery"
        >
          搜索
        </div>
      </div>
    </div>

    <!-- 使用栅栏布局组件 -->
    <GridLayout
      ref="gridLayoutRef"
      v-model:showRightPanel="showRightPanel"
      :showGridIcon="showGridIcon"
      :defaultRightPanelWidth="50"
      storageKey="roleRightPanelWidth"
      @panel-toggle="handlePanelToggle"
    >
      <!-- 左侧面板内容 -->
      <template #left-panel>
        <div class="table-container" ref="tableContainerRef" @scroll="handleTableScroll">
          <!--国标-->
          <CustomTable
            ref="customTableRef"
            table-key="nodeWelding"
            :data="tableData"
            :columns="tableColumns"
            :loading="loading"
            :showSelection="false"
            :showSearchIcons="false"
            :showTotalCount="false"
            :showSelectionColumn="false"
            @selection-change="handleSelectionChange"
            @column-change="handleColumnChange"
            @row-click="handleRowClick"
            @cell-update="handleCellUpdate"
            @sort-change="handleSortChange"
          >
            <!-- 自定义操作列 -->
            <template #WPS="{ row }">
              <div>{{ row.WPS }}{{ row.version }}</div>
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
        <div class="right-content">
          <!-- 焊接任务 -->
          <weldingView
            @returnTask="returnTask"
            ref="weldingRef"
            :fatherData="currentData"
          ></weldingView>
          <!-- 无损任务 -->
          <losslessView
            @returnTask="returnTask"
            ref="losslessRef"
            :fatherData="currentData"
          ></losslessView>
        </div>
      </template>
    </GridLayout>

    <!-- 进度条 -->
    <ProgressBar ref="progressBar" />
  </div>
</template>

<script setup name="nodeWelding">
import { ElMessage, ElMessageBox } from "element-plus"
import {
  listNotice,
  getNotice,
  delNotice,
  addNotice,
  updateNotice,
} from "@/api/system/notice"
import { GYHJXM008_G01, GYHJXM008_G02,GYHJXM008_G09_get } from "@/api/GYHJXM008/index"
import PageHeader from "@/components/PageHeader"

import weldingView from "./components/weldingView.vue"
import losslessView from "./components/losslessView.vue"
import { mergeColumns } from '@/utils/columnUtil'
// 引入进度条组件
import ProgressBar from "@/components/ProgressBar/index.vue"
// 引入自定义表格组件
import CustomTable from "@/components/CustomTableE/index.vue"
import CustomTableE from "@/views/taskExecution/reportingWorkInspection/CustomTable.vue"
import GridLayout from "@/components/GridLayout/index.vue"
import { fuzzySearch } from "@/utils/search"

import { getDict } from "@/api/project/index.js"

import useUserStore from "@/store/modules/user"
const userStore = useUserStore()
import { useRoute } from "vue-router"
const route = useRoute()

const { proxy } = getCurrentInstance()
// 当前搜索文本
const currentSearchText = ref("")
import { useI18n } from "vue-i18n"
const { t } = useI18n()

const noticeList = ref([])
const open = ref(false)
const loading = ref(false)
const showSearch = ref(true)
const ids = ref([])
const total = ref(0)
const title = ref("")

const { gy_welding_method } = proxy.useDict("gy_welding_method")

// 组件引用
const pageHeaderRef = ref(null)
const progressBar = ref(null)
const customTableRef = ref(null)

const menuRef = ref(null)
const deptRef = ref(null)
const gridLayoutRef = ref(null)

const isAddMode = ref(false)
const showRightPanel = ref(false)
const showGridIcon = ref(true)
const roleDetail = ref(null)
const roleDetailLoading = ref(false)
const currentRoleId = ref(null)
const selectedRows = ref([])
const currentRowIndex = ref(-1)
const isLoading = ref(false)
const hasMoreData = ref(true)
const taskType = ref("") //任务类型
const weldingRef = ref(null)
const losslessRef = ref(null)
const currentData = ref(null)
const tasKDelType = ref(false)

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
})

// 数据列表
const tableData = ref([])
const weldingList = ref([])
const losslessList = ref([])
const taskIndex = ref(null)

// 表格列配置
const tableColumns = ref([])

const { queryParams, form, rules } = toRefs(data)

// 获取字典
const getDictList = async () => {
  const companyId = sessionStorage.getItem("companyId")
  const data = {
    dictType: "vd_process_system_type",
    companyId: companyId,
  }

  const res = await getDict(data)
  if (res.code == 200) {
    console.log(res, "res,res,res,res,res,res")

    // // options.value = res.data;
    // systemDict.value = res.data;
  }
}

/** 查询列表 */
async function getList() {
  loading.value = true
  let params = {
    LH: route.query.orderNumber, //令号
    userId: userStore.id, //操作人id
    deptId: userStore.id, // 部门id
    companyId: userStore.id, // 公司id
  }
  let res = await GYHJXM008_G01(params)
  if (res.code == 200) {
    let weldSeamList = res.data.weldSeam.map(item => ({
      // 复制原对象的所有属性
      ...item,
      // 用 HF_NO 字段的值 覆盖/新增 id 字段
      id: item.HF_NO,
    }))
    tableData.value = fuzzySearch(weldSeamList, currentSearchText.value, ["HF_NO", "WPS"])
    weldingList.value = res.data.weldingTask
    losslessList.value = res.data.losslessList
    loading.value = false
    nextTick(() => {
      if (customTableRef.value && customTableRef.value.getTableRef) {
        // 使用表格的 setCurrentRow 方法设置第一行为当前行
        const tableInstance = customTableRef.value.getTableRef()
        if (tableInstance) {
          tableInstance.setCurrentRow(tableData.value[0])
          currentData.value = tableData.value[0]
          // 获取焊缝下的--任务信息
          getTaskList()

          handleRowClick(tableData.value[0])

        }
      }
    })
  }
}

/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value.pageNum = 1
  getList()
  if (res.code == 200) {
  } else {
    ElMessage.info("")
    return false
  }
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

  selectedRows.value = selection
}

// 处理搜索
const handleSearch = value => {
  currentSearchText.value = value || ""
  queryParams.value.searchValue = currentSearchText.value // Assign to roleName
  queryParams.value.pageNum = 1 // Reset page number
  hasMoreData.value = true
  getList()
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
  console.log(row, "ro11111111111111w")
  // 获取当前选中行
  dataReplacement()
  currentData.value = row
  // 获取焊缝下的--任务信息
  taskType.value = ""
  taskIndex.value = ""
  getTaskList()

  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }
}

// 获取任务信息
const getTaskList = row => {
  let wData = weldingList.value.filter(res => res.fatherId == currentData.value.id)
  weldingRef.value.getData(wData)
  let lData = losslessList.value.filter(res => res.fatherId == currentData.value.id)
  losslessRef.value.getData(lData)
  // if(row){
  //   if(taskType.value=='welding'){
  //     weldingRef.value.selectRow(taskIndex.value)
  //   }
  //   if(taskType.value=='lossless'){
  //     losslessRef.value.selectRow(taskIndex.value)
  //   }
  // }
  // taskIndex.value = null
}

/**----------------------------------------------------任务栏操作------------------------------------------------- */
// 处理图标点击
const handleIconClick = icon => {
  if (icon === "add") {
    handleAdd()
  } else if (icon === "delete") {
    handleDelete()
  } else if (icon === "refresh") {
    handleRefresh()
  } else if (icon === "file") {
    // 处理保存操作（编辑或新增）
    submitForm()
  }
}
// 获取任务类型
const returnTask = (type, row) => {
  taskType.value = type
  if (taskType.value == "welding") {
    taskIndex.value = weldingList.value.findIndex(item => item.id == row.id)
    tasKDelType.value = row.delType == 1 ? true : false
  }

  if (taskType.value == "lossless") {
    taskIndex.value = losslessList.value.findIndex(item => item.id == row.id)
    tasKDelType.value = row.delType == 1 ? true : false
  }

  console.log(taskType.value, taskIndex.value, tasKDelType.value)
}

/** 新增按钮操作 */
function handleAdd() {
  if (taskType.value && showRightPanel.value) {
    if (taskType.value == "welding") {
      let list = {
        id: new Date(),
        fatherId: currentData.value.id,
        orderNumber: "",
        billNumber: "",
        componentName: "",
        inspectionValue: null,
        inspection: 1,
        weldingTaskNumber: "",
        delType: 1,
        addType: 1,
        editType: 0,
        editField: "",
      }

      weldingList.value.splice(taskIndex.value + 1, 0, list)
      // weldingRef.value.addData()
    }
    if (taskType.value == "lossless") {
      let list = {
        id: new Date(),
        fatherId: currentData.value.id,
        orderNumber: "",
        monitor: "",
        timing: "",
        standard: "",
        level: "",
        description: "",
        taskNumber: "",
        addType: 1,
        delType: 1,
        editField: "",
      }
      losslessList.value.splice(taskIndex.value + 1, 0, list)

      // losslessRef.value.addData()
    }

    console.log(weldingList.value, "weldingList,weldingList,weldingList", taskIndex.value)
    getTaskList()
  } else {
    ElMessage.info("请选择对应任务")
  }
}
// 保存
const submitForm = async () => {
  // if (!showRightPanel.value){
  //   ElMessage.info("暂无需要保存的数据！")
  //   return;
  // }

  // 直接提取变量，减少重复代码
  const weldingHasData =
    weldingRef.value.dialogData?.some(
      item => item?.addType === 1 || item?.editType === 1,
    ) ?? false
  const losslessHasData =
    losslessRef.value.dialogData?.some(
      item => item?.addType === 1 || item?.editType === 1,
    ) ?? false

  const weldingType = weldingRef.value.saveData()
  const losslessType = losslessRef.value.saveData()
  if (!weldingType) {
    ElMessage.warning("请添加必填项！")
  }

  // console.log(weldingList.value,'weldingList.value');

  dataReplacement()
  // 简化提示
  // if ((weldingHasData || losslessHasData || tasKDelType.value) && weldingType ) {
  tasKDelType.value = false

  let params = {
    LH: route.query.orderNumber, //令号
    userId: userStore.id, //操作人id
    weldingTask: weldingList.value,
    losslessList: losslessList.value,
  }
  console.log(params)
  let res = await GYHJXM008_G02(params)
  if (res.code == 200) {
    getList()
    ElMessage.success("保存成功！")
  } else {
    ElMessage.success(res.msg)
  }

  // } else {

  // }
}

// 数据替换
const dataReplacement = () => {
  let newWelding = weldingRef.value.dialogData
  let newlossless = losslessRef.value.dialogData

  weldingList.value = weldingList.value.map(item => {
    const target = newWelding.find(i => i.id === item.id)
    return target ? { ...item, ...target } : item
  })

  losslessList.value = losslessList.value.map(item => {
    const target = newlossless.find(i => i.id === item.id)
    return target ? { ...item, ...target } : item
  })
}

/** 删除按钮操作 */
function handleDelete(row) {
  if (!taskType.value) {
    ElMessage.warning("无选中数据！")
    return false
  }

  if (tasKDelType.value && taskIndex.value != null) {
    if (taskType.value == "welding") {
      weldingList.value.splice(taskIndex.value, 1)
    }
    if (taskType.value == "lossless") {
      losslessList.value.splice(taskIndex.value, 1)
    }

    getTaskList("del")
  } else {
    ElMessage.warning("当前行暂无删除权限！")
  }
  //   const noticeIds = row.noticeId || ids.value;
  // 检查是否有选中的行

  return false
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
    gridLayoutRef.value.toggleRightPanel()
  }
  isAddMode.value = false
  currentSearchText.value = ""
  getList()
}

// 生命周期钩子
onMounted(() => {
  getColumns()
  getList()
  getDictList()
})

const getColumns = async () => {

  let res = await GYHJXM008_G09_get()
  if(res.code == 200){
    tableColumns.value = mergeColumns(res.data, tableColumns.value)
  }else{
    tableColumns.value
  }
}


// ------------------------------------------------
const handleSortChange = row => {
  console.log(row, "handleSortChange,handleSortChange,handleSortChange")
}
</script>

<style scoped lang="scss" src="./index.scss"></style>
