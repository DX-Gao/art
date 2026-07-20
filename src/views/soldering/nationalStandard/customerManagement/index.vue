<template>
  <div class="dict-container">
    <!-- 使用栅栏布局组件 -->
    <!-- <GridLayout
      ref="gridLayoutRef"
      v-model:showRightPanel="showRightPanel"
      :showGridIcon="showGridIcon"
      :defaultRightPanelWidth="33"
      storageKey="dictRightPanelWidth"
      @panel-toggle="handlePanelToggle"
    > -->
    <!-- 左侧面板内容 -->
    <!-- <template #left-panel> -->
    <!-- 页面头部 -->
    <div class="header-container">
      <PageHeader
        ref="pageHeaderRef"
        searchPlaceholder="请输入搜索内容"
        :showSearchBox="true"
        :showAddIcon="true"
        :showDeleteIcon="true"
        :showFileIcon="true"
        :showSearchIcon="false"
        :showRefreshIcon="true"
        :showImport="true"
        :showExport="true"
        :showPrint="true"
        :showExportIcon="true"
        :defaultActiveIcon="'add'"
        @search="handleSearch"
        @icon-click="handleIconClick"
        @clear="handleClear"
        class="custom-header"
      />
    </div>

    <!-- 自定义表格 -->
    <div class="table-container" ref="tableContainerRef" @scroll="handleTableScroll">
      <CustomTableE
        ref="dataListRef"
        :saveType="true"
        :table-key="tableKey"
        :data="tableData"
        :columns="tableColumns"
        :loadMoreData="true"
        :show-search-icons="showSearchIcons"
        style="width: 100%; height: calc(100vh - 200px)"
        @row-click="handleRowClick"
      >
        <template #column="{ row, column,$index }" @click.stop>

          <div v-if="column.columnSort === 'SELECT'">
            <el-select
              v-model="row[column.columnCode]"
              placeholder="请选择"
              filterable
              clearable
              @change="() => saveTableData(row)"
              @visible-change="val => handleVisibleChange(val, row)"
            >
              <el-option
                v-for="item in column.options"
                :key="item.id"
                :label="item.name"
                :value="item.id"
              >
              </el-option>
            </el-select>
          </div>
          <div
            v-else-if="column.columnSort === 'DICT' || column.columnSort === 'TECHDICT'"
          >

            <el-select
            v-if="column.columnCode!='MC_TX' || keyName!='MC_ZBKID'"
              v-model="row[column.columnCode]"
              placeholder="请选择"
              filterable
              clearable
              @change="() => saveTableData(row)"
              @visible-change="val => handleVisibleChange(val, row)"
            >
              <el-option
                v-for="item in column.options"
                :key="item.dictValue"
                :label="item.dictLabel"
                :value="item.dictValue"
              >
              </el-option>
            </el-select>

            <el-select
            v-else
              v-model="row[column.columnCode]"
              placeholder="请选择"
              filterables
              clearable
              @change="() => saveTableDatatx(row,$index)"
              @visible-change="val => handleVisibleChange(val, row)"
            >
              <el-option
                v-for="item in column.options"
                :key="item.dictValue"
                :label="item.dictLabel"
                :value="item.dictValue"
              >
              </el-option>
            </el-select>


          </div>
          <div v-else-if="column.columnSort == 'STRING'">
            <el-input
              type="text"
              maxlength="255"
              v-model="row[column.columnCode]"
              class="no-border-input"
              @change="val => handleInputChange(val, row, column)"
              @input="val => validateInput(val, row, column)"
            ></el-input>
          </div>
          <div v-else-if="column.columnSort == 'TEXT'">
            <el-input
              v-model="row[column.columnCode]"
              class="no-border-input"
              @change="val => handleInputChange(val, row, column)"
              @input="val => validateInput(val, row, column)"
            ></el-input>
          </div>
          <div v-else-if="column.columnSort == 'INT'">
            <el-input
              v-model="row[column.columnCode]"
              class="no-border-input"
              :min="1"
              :maxlength="10"
              controls-position="right"
              @change="val => handleInputChange(val, row, column)"
              @input="val => validateInput(val, row, column)"
            ></el-input>
          </div>
          <div v-else-if="column.columnSort == 'LONG'">
            <el-input
              v-model="row[column.columnCode]"
              class="no-border-input"
              :min="1"
              :maxlength="20"
              controls-position="right"
              @change="val => handleInputChange(val, row, column)"
              @input="val => validateInput(val, row, column)"
            ></el-input>
          </div>
          <div v-else-if="column.columnSort == 'NUMBER'">
            <el-input
              v-model="row[column.columnCode]"
              class="no-border-input"
              :min="1"
              :maxlength="20"
              controls-position="right"
              @change="val => handleInputChange(val, row, column)"
              @input="val => validateInput(val, row, column)"
            ></el-input>
          </div>
          <div v-else-if="column.columnSort == 'DATETIME'">
            <el-date-picker
              class="no-border-input"
              v-model="row[column.columnCode]"
              type="date"
              placeholder="选择日期"
            >
            </el-date-picker>
          </div>



          <!-- <div v-else-if="column.columnSort == 'STRING' && column.columnCode=='MC_ZB'">

            <el-select
              v-model="row[column.columnCode]"

              filterable
              allow-create
              default-first-option
              :reserve-keyword="false"
              :collapse-tags="false"
              :teleported="true"
              placement="bottom-start"

              class="defect-select-hidden"
              popper-class="defect-select-popper"
              @visible-change="visible => openDefectSelect(visible,$index,row)"
               @change="() => saveTableData(row)"


            >
              <el-option
                v-for="opt in groupList"
                :key="opt.value"
                :label="opt.value"
                :value="opt.value"
              />
            </el-select>

          </div> -->
        </template>
      </CustomTableE>
      <!-- 底部加载中状态 -->
      <div class="loading-more" v-show="isLoading">
        <span class="loading-icon"></span>
        <span>加载中...</span>
      </div>
    </div>
    <!-- </template> -->

    <!-- 右侧面板内容 -->
    <!-- <template #right-panel> -->
    <!-- <div style="display: flex; gap: 5px">
      <h3
        @click="changeActiveTab('basic')"
        class="panel-title"
        :class="{ active: activeTab === 'basic' }"
      >
        基本信息
      </h3>
    </div>
    <div v-if="activeTab === 'basic'" class="right-content">
      <div v-if="!equipDetail" class="info-placeholder">
        {{ isAddMode ? "请填写信息" : "选择一个查看详细信息" }}
      </div>
      <div v-else class="dict-detail">
        <div v-if="dictDetailLoading" class="loading-indicator">加载中...</div>
        <div v-else class="detail-content">
          <el-form
            ref="dictFormRef"
            :model="editForm"
            label-width="100px"
            :rules="rules"
            class="edit-form"
          >
            <div class="detail-section">
              <div class="section-value">
                <el-form-item prop="customerName" label="客户姓名：">
                  <div class="input-wrapper">
                    <el-input
                      v-model="editForm.customerName"
                      placeholder="请输入客户姓名"
                    />
                  </div>
                </el-form-item>
              </div>
            </div>
            <div class="detail-section">
              <div class="section-value">
                <el-form-item prop="customerSex" label="客户性别：">
                  <div class="input-wrapper">
                    <el-select
                      v-model="editForm.customerSex"
                      placeholder="请选择"
                    >
                      <el-option
                        v-for="item in sexOptions"
                        :key="item.dictValue"
                        :label="item.dictLabel"
                        :value="item.dictValue"
                      >
                      </el-option>
                    </el-select>
                  </div>
                </el-form-item>
              </div>
            </div>
            <div class="detail-section">
              <div class="section-value">
                <el-form-item prop="customerAge" label="客户年龄：">
                  <div class="input-wrapper">
                    <el-input
                      v-model="editForm.customerAge"
                      placeholder="请输入客户年龄"
                    />
                  </div>
                </el-form-item>
              </div>
            </div>
            <div class="detail-section">
              <div class="section-value">
                <el-form-item prop="companyId" label="公司名称：">
                  <div class="input-wrapper">
                    <el-select
                      v-model="editForm.companyId"
                      placeholder="请选择"
                    >
                      <el-option
                        v-for="item in companyOptions"
                        :key="item.id"
                        :label="item.name"
                        :value="item.id"
                      >
                      </el-option>
                    </el-select>
                  </div>
                </el-form-item>
              </div>
            </div>
            <div class="detail-section">
              <div class="section-value">
                <el-form-item prop="remark" label="备注：">
                  <div class="input-wrapper">
                    <el-input
                      v-model="editForm.remark"
                      type="textarea"
                      placeholder="请输入备注"
                      :rows="3"
                    />
                  </div>
                </el-form-item>
              </div>
            </div>
            <div class="tc">
              <el-button type="primary" @click="saveBasicInfo">保存</el-button>
            </div>
          </el-form>
        </div>
      </div>
    </div> -->
    <!-- </template> -->
    <!-- </GridLayout> -->

    <!-- 进度条 -->
    <ProgressBar ref="progressBar" />
  </div>
</template>

<script setup name="supervision">
import { getMczb } from "@/api/GYHJXM007"
import { ref, computed, onMounted, reactive, nextTick } from "vue"
import useDictStore from "@/store/modules/dict"
import {
  listType,
  getType,
  delType,
  addType,
  updateType,
  refreshCache,
  deleteTypes,
} from "@/api/system/dict/type"
import { ElMessage, ElMessageBox } from "element-plus"
import PageHeader from "@/components/PageHeader/index.vue"
import CustomTableE from "@/components/CustomTableE/index.vue"
import ProgressBar from "@/components/ProgressBar/index.vue"
import GridLayout from "@/components/GridLayout/index.vue"
import { useRouter, useRoute } from "vue-router"
import { branchOfficeList } from "@/api/system/company"
import {
  getColumnList,
  getCondiNameList,
  getColumnTestList,
  addData,
  updateData,
  deleteData,
  getSelectData,
  getDictData,
  getLowCodeSelectListQuery,
  addLowCodeData,
  lowCodeUpdateData,
  lowCodeDeleteData,
  getDictDataDictType,
} from "@/api/customerManagement/index.js"
import useUserStore from "@/store/modules/user"
const userStore = useUserStore()
// import {
//   getTableData,
//   saveDeviceType,
//   deleteDeviceType,
//   getDetail,
//   deleteParam,
//   saveOrUpdateIotParam,
// } from "@/api/equipmentManagement/equipmentManagement.js";

const { proxy } = getCurrentInstance()
const { sys_normal_disable } = proxy.useDict("sys_normal_disable")

// 组件引用
const progressBar = ref(null)
const gridLayoutRef = ref(null)
const customTableRef = ref(null)
const tableContainerRef = ref(null)
const pageHeaderRef = ref(null)
const dictFormRef = ref(null)
const IOTTableData = ref([])
const options = ref([])

// 页面状态和数据
const loading = ref(false)
const tableData = ref([])
const tableKey = ref("客户管理")
const originalTableData = ref([])
const dateRange = ref([])
const activeTab = ref("basic")
const highSearch = ref("")
const searchData = ref([])
const baseUrl = ref(import.meta.env.VITE_APP_BASE_API)
const showIot = ref(true)
const isClickCurrentRow = ref(false)
const validationTimeout = ref(null)
// 是否显搜索列
const showSearchIcons = ref(true)

// 选中行状态
const selectedRows = ref([])
const selectedRow = ref({})
const currentRowIndex = ref(-1)
const currentDictId = ref(null)

// 栅栏布局状态
const showRightPanel = ref(false)
const showGridIcon = ref(true)

// 右侧面板状态
const isAddMode = ref(false)
const equipDetail = ref(null)
const dictDetailLoading = ref(false)
const saveLoading = ref(false)

// 编辑表单
const editForm = ref({
  typeId: undefined,
  // dictName: undefined,
  // dictType: undefined,
  // status: "0",
  remark: undefined,
  // companyId: "",
})
const realBillName = ref("")
const keyName = ref("")
// 路由
const router = useRouter()
const route = useRoute()
const routeName = route.name.split("-")[0]
console.log("路由参数✈✈✈✈✈✈✈✈✈✈✈✈✈✈✈✈✈：", route, routeName)

keyName.value = routeName
realBillName.value = route.meta.title
const billInfoMap = reactive(
  new Map([
    [
      "CustomerManagement",
      {
        billName: "客户管理",
        keyName: "customerId",
      },
    ],
    [
      "Hancan",
      {
        billName: "焊材信息记录",
        keyName: "hcId",
      },
    ],
    [
      "Hancancangku",
      {
        billName: "焊材仓库",
        keyName: "ckId",
      },
    ],
    [
      "Mucai",
      {
        billName: "母材库",
        keyName: "mcId",
      },
    ],
    [
      "Workshop",
      {
        billName: "车间信息",
        keyName: "WORKSHOP_ID",
      },
    ],
    [
      "Worker",
      {
        billName: "车间人员管理",
        keyName: "WORKER_ID",
      },
    ],
    [
      "Teamwork",
      {
        billName: "班组人员信息",
        keyName: "TEAMWORKERID",
      },
    ],
    [
      "Team",
      {
        billName: "班组信息",
        keyName: "TEAM_ID",
      },
    ],
    [
      "HCKZY001",
      {
        billName: "焊材仓库",
        keyName: "CK_ID",
      },
    ],
    [
      "HCKZY002",
      {
        billName: "焊材货位",
        keyName: "HW_ID",
      },
    ],
    [
      "HCKZY003",
      {
        billName: "焊材信息",
        keyName: "HC_ID",
      },
    ],
    [
      "Hancai",
      {
        billName: "焊材库",
        keyName: "hcId",
      },
    ],
    [
      "HJFF",
      {
        billName: "焊接方法",
        keyName: "hjId",
      },
    ],
  ]),
)

const requiredFieldsList = ref([])

// 懒加载相关状态
const isLoading = ref(false)
const hasMoreData = ref(true)
const currentSearchText = ref("")
// 分页参数(用于API请求)
const pagination = ref({
  pageNum: 1,
  pageSize: 20,
  total: 0,
})

// 查询参数
const queryParams = ref({
  // pageNum: 1,
  // pageSize: 20,
  searchValue: "",
  billName: "",
})

// 表单验证规则
const rules = reactive({
  // dictName: [{ required: true, message: "名称不能为空", trigger: "blur" }],
  // dictType: [{ required: true, message: "类型不能为空", trigger: "blur" }],
})

// 表格列配置
const tableColumns = ref([])

const groupList = ref([])

// 组件挂载时初始化
onMounted(() => {
  /*  realBillName.value = getBillName(routeName);
    queryParams.value.billName = getBillName(routeName);
    keyName.value = getKeyName(routeName);*/
  queryParams.value.billName = realBillName.value
  // 初始加载数据
  getColumns()
  // getCondiName();
  getList()

  // 获取组别
  // getZBList()
})

// 获取 billName
const getBillName = routeName => {
  return billInfoMap.get(routeName)?.billName || ""
}

// 获取 唯一键
const getKeyName = routeName => {
  return billInfoMap.get(routeName)?.keyName || ""
}

const getCondiName = () => {
  const data = {
    // billName: tableKey.value,
    billName: realBillName.value,
  }
  getCondiNameList(data).then(res => {
    if (res.code === 200) {
      options.value = res.data
    }
    // console.log(props.options, "搜索框下拉数组");
  })
}
// getCondiName();

// 获取表格列
const getColumns = async () => {
  const data = {
    // billName: tableKey.value,
    billName: realBillName.value,
  }
  const res = await getColumnList(data)
  if (res.code == 200) {
    getSelectOptions(res.data)
    generateSearchDataFromColumns(res.data)
    requiredFieldsList.value = getRequiredFields(res.data)
    // console.log('%%%%%%%%%%%',requiredFieldsList.value)
  }
}
const getRequiredFields = data => {
  const result = []
  for (let i = 0; i < data.length; i++) {
    if (data[i].isRequired == 0) {
      result.push(data[i].columnCode)
    }
  }
  return result
}
const getSelectOptions = data => {
  data.map(async item => {
    item.sortable = true
    item.filterable = true
    if (item.columnSort === "SELECT") {
      const res = await getSelectData({ isDataSource: item.isDataSource,companyId:userStore.companyId })
      item.options = res.data
    } else if (item.columnSort === "DICT") {
      const res = await getDictData(item.isDataSource)
      item.options = res.data
    } else if (item.columnSort === "TECHDICT") {
      const res = await getDictDataDictType({ dictType: item.isDataSource })
      item.options = res.data
    }
  })
  tableColumns.value = data
}

// 根据列数据生成搜索配置
const generateSearchDataFromColumns = columnsData => {
  const newSearchData = []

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
    })
    // }
  })

  searchData.value = newSearchData
}
// 获取列表数据
const getList = async () => {
  const params = {
    // billName: tableKey.value,
    billName: realBillName.value,
    searchValue: highSearch.value,
  }
  console.log(pageHeaderRef.value.searchValue)
  // const res = await getColumnTestList(queryParams.value);
  const res = await getLowCodeSelectListQuery(queryParams.value)
  if (res.code == 200) {
    tableData.value = res.data
  }
}
// 表单重置
const resetForm = () => {
  editForm.value = {
    typeId: undefined,
    // dictName: undefined,
    // dictType: undefined,
    // status: "0",
    remark: undefined,
    // companyId: "",
  }

  if (dictFormRef.value) {
    dictFormRef.value.resetFields()
  }
}

// 处理搜索
const handleSearch = value => {
  // 更新搜索文本状态
  queryParams.value.searchValue = value || ""
  getList()

  // 重置懒加载状态
  hasMoreData.value = true
  // progressBar.value?.start();
}

// 处理清空
const handleClear = () => {
  // 清空搜索文本状态
  currentSearchText.value = ""
  queryParams.value.dictName = ""

  // 重置懒加载状态
  hasMoreData.value = true
  // progressBar.value?.start();
  //   getList();
}

// 处理图标点击
const handleIconClick = icon => {
  event.stopPropagation()
  if (icon === "add") {
    // 进入新增模式
    handleAdd()
  } else if (icon === "delete") {
    // 处理删除操作
    handleDelete()
  } else if (icon === "refresh") {
    // 处理刷新操作
    handleRefresh()
  } else if (icon === "file") {
    // 处理保存操作（编辑或新增）
    // saveTableData();
    tableData.value.map(item => {
      // if (!item.customerId) {
      if (!item[keyName.value]) {
        addTableData(item, true)
      }
    })
  } else if (icon === "export") {
    // 处理导出操作
    handleExport()
  }
}

// 处理新增
const handleAdd = () => {
  tableData.value.push({ index: tableData.value.length - 1 })
  // 进入新增模式
  isAddMode.value = true
  showIot.value = false

  // 清除当前选中行状态
  currentRowIndex.value = -1
  currentDictId.value = null

  // 清除表格组件的选中状态
  if (customTableRef.value) {
    customTableRef.value.clearSelection()
  }

  // 重置表单数据
  resetForm()

  // 打开右侧面板
  // if (!showRightPanel.value && gridLayoutRef.value) {
  //   gridLayoutRef.value.toggleRightPanel();
  // }

  // 使用nextTick确保面板显示后再设置表单显示状态
  nextTick(() => {
    // 设置dictDetail为一个空对象以显示表单
    equipDetail.value = {}

    // 再次确保表单被重置
    resetForm()
  })
}

// 处理删除
const handleDelete = () => {
  // 检查是否有选中的行(多选)
  // if (selectedRows.value.length === 0) {
  //   ElMessage.warning("请先选择要删除的数据");
  //   return;
  // }

  // 检查是否有选中的行(单选)
  if (!Object.keys(selectedRow.value).length) {
    ElMessage.warning("请至少选择一条设备类型")
    return
  }
  // 获取所有选中行的dictId数组
  // const dictIds = selectedRows.value.map((row) => row.typeId);

  // 弹出确认框
  proxy.$modal
    .confirm(`是否确认删除编号为"${selectedRow.value[keyName.value]}"的数据项？`)
    .then(async () => {
      try {
        // progressBar.value?.start();

        // 调用批量删除接口
        // const res = await deleteData({
        //   customerId: selectedRow.value.customerId,
        // });
        const params = {}
        params[keyName.value] = selectedRow.value[keyName.value]
        const res = await lowCodeDeleteData({
          billName: realBillName.value,
          params,
        })

        ElMessage.success("删除成功")

        // 重置选中状态
        // selectedRows.value = [];
        currentRowIndex.value = -1
        currentDictId.value = null
        equipDetail.value = null

        // 重置表格组件的选中状态
        if (customTableRef.value) {
          customTableRef.value.clearSelection()
        }

        // 关闭右侧面板
        // showRightPanel.value = false

        // 刷新列表
        // queryParams.value.pageNum = 1;
        getList()
      } catch (error) {
        console.error("删除异常:", error)
      } finally {
        progressBar.value?.complete()
      }
    })
    .catch(() => {})
}

// 处理刷新
const handleRefresh = () => {
  // 清空搜索框内容
  // if (pageHeaderRef.value) {
  //   nextTick(() => {
  //     const searchInput = pageHeaderRef.value.$el.querySelector(
  //       ".search-input input"
  //     );
  //     if (searchInput) {
  //       searchInput.value = "";

  //       // 触发input事件，确保组件内部状态也更新
  //       const event = new Event("input", { bubbles: true });
  //       searchInput.dispatchEvent(event);
  //     }
  //   });
  // }

  // 清空搜索文本状态
  // currentSearchText.value = "";

  // 重置查询参数
  // queryParams.value = {
  //   searchValue: "",
  //   pageNum: 1,
  //   // pageSize: 20,
  // };

  // 重置日期范围
  dateRange.value = []

  // 重置懒加载状态
  hasMoreData.value = true

  // 重置选中状态
  currentRowIndex.value = -1
  currentDictId.value = null
  equipDetail.value = null

  // 重置表格组件的选中状态
  if (customTableRef.value) {
    customTableRef.value.clearSelection()
  }

  // 关闭右侧面板
  if (showRightPanel.value) {
    showRightPanel.value = false
    gridLayoutRef.value.toggleRightPanel()
  }
  // 重置新增模式
  isAddMode.value = false

  // 重新加载数据
  getList()
}

// 处理表格行点击
const handleRowClick = (row, rowIndex) => {
  selectedRow.value = row
  // 如果点击的行不是新增行，则提示
  if (row[keyName.value]) {
    tableData.value.map(item => {
      if (!item[keyName.value]) {
        addTableData(item, true)
      }
    })
  }
  // 退出新增模式
  isAddMode.value = false
  equipDetail.value = true
  showIot.value = true
  // // 保存当前选中行索引
  // currentRowIndex.value = rowIndex;

  // // 获取ID
  // if (!row) {
  //   console.error("行数据为空");
  //   return;
  // }

  // const id = row.typeId;

  // if (!id) {
  //   console.error("无法获取ID");
  //   return;
  // }

  // // 设置当前ID
  // currentDictId.value = id;
  editForm.value = JSON.parse(JSON.stringify(row))
  // 如果右侧面板未显示，则显示它
  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }

  // 使用nextTick确保面板状态更新后再加载详情
  nextTick(() => {
    // 加载详情数据
    // getDictDetail(currentDictId.value);
  })
}
// 处理表格单元格点击
const handleCellClick = (row, column) => {
  console.log("yang点击单元格", row, column)
}
// 处理表格选择变化
const handleSelectionChange = selection => {
  // selectedRows.value = selection;
}

// 处理表格列顺序变化
const handleColumnChange = newColumns => {
  tableColumns.value = newColumns
}

// 处理表格排序变化
const handleSortChange = sortInfo => {
  const { prop, order } = sortInfo

  if (!originalTableData.value.length) {
    return
  }

  if (!prop || !order) {
    // 如果没有排序列或排序方向，恢复原始数据顺序
    tableData.value = [...originalTableData.value]
    return
  }

  // 创建数据副本进行排序
  const sortedData = [...originalTableData.value]

  // 根据属性和顺序排序数据
  sortedData.sort((a, b) => {
    let valueA = a[prop]
    let valueB = b[prop]

    // 处理可能的空值
    valueA = valueA === null || valueA === undefined ? "" : valueA
    valueB = valueB === null || valueB === undefined ? "" : valueB

    // 字符串类型的比较
    if (typeof valueA === "string" && typeof valueB === "string") {
      if (order === "ascending") {
        return valueA.localeCompare(valueB)
      }
      return valueB.localeCompare(valueA)
    }
    // 数字类型的比较
    else if (typeof valueA === "number" && typeof valueB === "number") {
      if (order === "ascending") {
        return valueA - valueB
      }
      return valueB - valueA
    }
    // 日期类型的比较
    else if (prop.includes("Time") || prop.includes("Date")) {
      const dateA = valueA ? new Date(valueA).getTime() : 0
      const dateB = valueB ? new Date(valueB).getTime() : 0

      if (order === "ascending") {
        return dateA - dateB
      }
      return dateB - dateA
    }
    // 默认比较
    else {
      if (order === "ascending") {
        return valueA > valueB ? 1 : -1
      }
      return valueA < valueB ? 1 : -1
    }
  })

  // 更新排序后的数据
  tableData.value = sortedData
}

// 处理面板切换事件
const handlePanelToggle = isOpen => {
  showRightPanel.value = isOpen

  // 如果关闭右侧面板，重置新增模式
  if (!isOpen) {
    isAddMode.value = false
  }

  // 如果打开右侧面板且不是新增模式且有选中行，加载当前选中行的详情
  if (isOpen && !isAddMode.value) {
    if (currentDictId.value) {
      // 如果已经有选中的ID，直接加载它的详情
      //   getDictDetail(currentDictId.value);
    } else if (tableData.value.length > 0) {
      // 如果没有选中行但有数据，默认选中当前显示的第一行
      const firstRow = tableData.value[0]
      if (firstRow) {
        selectedRow.value = firstRow
        currentRowIndex.value = 0
        equipDetail.value = true
        showIot.value = true
        editForm.value = JSON.parse(JSON.stringify(firstRow))
        currentDictId.value = firstRow.typeId
        // getDictDetail(currentDictId.value);
      }
    }
  }
}

// 处理表格滚动
const handleTableScroll = event => {
  const { scrollTop, scrollHeight, clientHeight } = event.target

  // 当滚动到底部或接近底部时
  if (scrollTop + clientHeight >= scrollHeight - 30) {
    // 如果还有更多数据且不在加载中，则加载更多
    if (hasMoreData.value && !isLoading.value) {
      //   getList(true);
    }
  }
}

// 提交表单
const submitForm = () => {
  if (!dictFormRef.value) return

  dictFormRef.value.validate(async valid => {
    if (!valid) {
      ElMessage.warning("请填写必填项")
      return
    }

    try {
      progressBar.value?.start()

      let response

      if (isAddMode.value) {
        // 新增模式
        response = await addType(editForm.value)
      } else {
        // 编辑模式
        response = await updateType(editForm.value)
      }

      ElMessage.success(isAddMode.value ? "新增成功" : "修改成功")

      // 关闭右侧面板
      if (showRightPanel.value && gridLayoutRef.value) {
        gridLayoutRef.value.toggleRightPanel()
      }

      // 重置新增模式
      isAddMode.value = false

      // 重置选中状态
      currentRowIndex.value = -1
      currentDictId.value = null
      equipDetail.value = null

      // 重置表格组件的选中状态
      if (customTableRef.value) {
        customTableRef.value.clearSelection()
      }

      // 刷新列表
      // queryParams.value.pageNum = 1;
      //   getList();
    } catch (error) {
      console.error(isAddMode.value ? "新增异常:" : "修改异常:", error)
      // ElMessage.error(isAddMode.value ? '新增失败' : '修改失败')
    } finally {
      progressBar.value?.complete()
    }
  })
}

/** 导出按钮操作 */
const handleExport = () => {
  const year = new Date().getFullYear()
  const month = String(new Date().getMonth() + 1).padStart(2, "0")
  const day = String(new Date().getDate()).padStart(2, "0")
  const hours = String(new Date().getHours()).padStart(2, "0")
  const minutes = String(new Date().getMinutes()).padStart(2, "0")
  const seconds = String(new Date().getSeconds()).padStart(2, "0")
  const time = `${year}${month}${day}${hours}${minutes}${seconds}`
  try {
    progressBar.value?.start()
    proxy.download(
      "system/lowCode/export",
      {
        ...queryParams.value,
      },
      `${realBillName.value}_${time}.xlsx`,
    )
  } catch (error) {
    console.error("导出接口:", error)
  } finally {
    progressBar.value?.complete()
  }
}

/** 刷新缓存按钮操作 */
const handleRefreshCache = () => {
  progressBar.value?.start()
  refreshCache().then(() => {
    proxy.$modal.msgSuccess("刷新成功")
    useDictStore().cleanDict()
    progressBar.value?.complete()
  })
}

// 处理取消
const handleCancel = () => {
  // 重置表单数据
  resetForm()

  // 关闭右侧面板
  if (showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }
}
const changeActiveTab = tabName => {
  if (tabName === "IOT") {
    getDetailData()
  }
  activeTab.value = tabName
}
const getDetailData = async () => {
  const res = await getDetail({ typeId: selectedRow.value.typeId })
  IOTTableData.value = res.data
}
// 保存基本信息
const saveBasicInfo = async () => {
  let res = {}
  if (editForm.value[keyName.value]) {
    // res = await updateData(editForm.value);
    let paramsForm = {
      billName: editForm.value.billName,
      params: { ...editForm },
      // params:{
      //   customerId:editForm.value[keyName.value],
      //   customerName:editForm.value.customerName,
      //   customerSex:editForm.value.customerSex,
      //   customerAge:editForm.value.customerAge,
      //   companyId:editForm.value.companyId,
      //   remark:editForm.value.remark,
      // }
    }
    res = await lowCodeUpdateData(paramsForm)
  } else {
    // res = await addData(editForm.value);
    let paramsForm = {
      billName: editForm.value.billName,
      params: { ...editForm },
      // params:{
      //   customerName:editForm.value.customerName,
      //   customerSex:editForm.value.customerSex,
      //   customerAge:editForm.value.customerAge,
      //   companyId:editForm.value.companyId,
      //   remark:editForm.value.remark,
      // }
    }
    res = await addLowCodeData(paramsForm)
  }
  if (res.code === 200) {
    proxy.$modal.msgSuccess("保存成功")
    getList()
  }
}
const saveTableData = async (row, flag) => {
  let res = {}
  if (row[keyName.value]) {
    // row.billName = "客户管理";
    // res = await updateData(row);
    let paramsForm = {
      billName: realBillName.value,
      params: {
        ...row,
        // customerId:row[keyName.value],
        // customerName:row.customerName,
        // customerSex:row.customerSex,
        // customerAge:row.customerAge,
        // companyId:row.companyId,
        // remark:row.remark,
      },
    }
    res = await lowCodeUpdateData(paramsForm)
  } else {
    addTableData(row, flag)
  }
  if (res.code === 200) {
    proxy.$modal.msgSuccess("保存成功")
    getList()
  }
}
const saveTableDatatx = async (row, index) => {
  if( keyName.value  =='MC_ZBKID'){
    row.MC_ZB = ''
  }
}
const handleInputChange = (value, row, column) => {
  const isValid = validateInput(value, row, column)
  if (isValid) {
    saveTableData(row)
  }
}
const addTableData = async (row, flag) => {
  const requiredFields = ["companyId", "customerAge", "customerName", "customerSex"]
  // 验证所有必需字段
  // const isValid = requiredFields.every(
  const isValid = requiredFieldsList.value.every(
    field =>
      row.hasOwnProperty(field) &&
      row[field] !== undefined &&
      row[field] !== null &&
      row[field] !== "",
  )
  // 如果是点击了其他地方再进行校验是否要提示信息
  if (!isValid && flag) {
    // 清除之前的定时器（如果存在）
    if (validationTimeout.value) {
      clearTimeout(validationTimeout.value)
      validationTimeout.value = null
    }

    // 设置新的定时器
    validationTimeout.value = setTimeout(() => {
      proxy.$modal.msgWarning("请先输入所有必填项")
      // 清空定时器引用
      validationTimeout.value = null
    }, 100)

    return
  }
  if (isValid) {
    // row.billName = "客户管理";
    // const res = await addData(row);
    let paramsForm = {
      billName: realBillName.value,
      params: {
        ...row,
        // customerName:row.customerName,
        // customerSex:row.customerSex,
        // customerAge:row.customerAge,
        // companyId:row.companyId,
        // remark:row.remark,
      },
    }
    const res = await addLowCodeData(paramsForm)

    if (res.code === 200) {
      proxy.$modal.msgSuccess("保存成功")
      getList()
    }
  }
}

const validateInput = (value, row, column) => {
  // 如果值为空，且字段不是必填的，允许通过
  if (value === null || value === undefined || value === "") {
    if (column.isRequired) {
      proxy.$modal.msgError(`${column.columnDesc} 不能为空`)
      return false // 返回校验失败
    }
    row[column.columnCode] = value
    return true // 返回校验成功
  }

  // 如果有正则表达式配置，进行正则校验
  if (column.rexFomart) {
    console.log(column.rexFomart, "column.rexFormart")
    try {
      const regex = new RegExp(column.rexFomart)
      if (!regex.test(value)) {
        proxy.$modal.msgError(`${column.columnDesc} 格式不符合要求`)
        return false // 返回校验失败
      }
    } catch (e) {
      console.error("正则表达式错误:", e)
      proxy.$modal.msgError(`${column.columnDesc} 正则表达式配置错误`)
      return false // 返回校验失败
    }
  }

  // 对于数字类型字段，进行数字校验
  if (column.columnSort === "INT" || column.columnSort === "LONG") {
    const numValue = parseInt(value)
    if (!isNaN(numValue)) {
      row[column.columnCode] = numValue
    } else {
      row[column.columnCode] = null
      return false // 数字转换失败
    }
  } else {
    // 对于非数字类型字段，直接赋值
    row[column.columnCode] = value
  }

  return true // 返回校验成功
}

// 处理页面点击事件
const handlePageClick = event => {
  event.stopPropagation()
  // 获取点击的元素
  const clickedElement = event.target

  // 检查点击的元素是否在表格的行内
  const isClickInsideTableRow = clickedElement.closest(".el-table__row") !== null

  // 检查点击的元素是否在表格单元格内
  const isClickInsideTableCell = clickedElement.closest(".el-table__cell") !== null

  // 检查点击的元素是否在自定义表格组件内
  const isClickInsideCustomTable =
    clickedElement.closest(".custom-table-container") !== null
  // 检查点击的元素是否在header区域
  const isClickCustomHeaderCard = clickedElement.closest(".inner-card") !== null
  const isClickCustomHeaderButton =
    clickedElement.closest(".search-section .el-input,.el-button") !== null
  // 如果点击不在表格行内，且当前有选中的行，则处理验证
  if (
    !isClickInsideTableRow &&
    !isClickInsideTableCell &&
    !isClickCustomHeaderButton &&
    !isClickCustomHeaderCard
  ) {
    isClickCurrentRow.value = true
    tableData.value.map(item => {
      if (!item[keyName.value]) {
        saveTableData(item, true)
      }
    })
    // 在这里执行验证逻辑
  } else {
    isClickCurrentRow.value = false
  }
}
const handleVisibleChange = (val, row) => {
  // 下拉框出现时进行校验
  if (val && row[keyName.value]) {
    tableData.value.map(item => {
      if (!item[keyName.value]) {
        addTableData(item, true)
      }
    })
  }
}


// 组别
const openDefectSelect = async(v,index,row) => {
  console.log(v,index,row,'index,row,index,row,index,row,index,row')
  let params ={
    bz:row.MC_TX
  }
  let res = await getMczb(params)
  if(res.code === 200){
    groupList.value = res.data
  }
  console.log(res,'res')

}
</script>

<style lang="scss" scoped>
.link-type {
  color: #409eff;
  text-decoration: none;
  cursor: pointer;
}

.link-type:hover {
  text-decoration: underline;
}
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
      width: 120px;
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
        -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75), 2px 2px 4px 0px rgba(0, 0, 0, 0.75);

      // color: #272f38;
      margin: 0 0 6px 0;
      font-size: 14px;
      list-style: 35px;
    }
    .active {
      background: #469cd5 !important;
      color: #272f38 !important;
    }
    .right-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      border-radius: 10px;
      background: #3f444d;
      box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
        4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
        -4px -4px 10px 0px rgba(59, 68, 81, 0.5), 6px 6px 10px 0px rgba(0, 0, 0, 0.5);
      padding: 15px;
      overflow: hidden;
      .el-form-item {
        margin-bottom: 10px !important;
      }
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
          padding: 10px;

          .detail-section {
            // margin-bottom: 20px;
            display: flex;
            flex-direction: column;

            .section-title {
              color: rgba(255, 255, 255, 0.8);
              font-size: 16px;
              font-weight: 500;
              margin-bottom: 8px;
              display: block;
              width: 100%;
              border-bottom: 1px solid rgba(255, 255, 255, 0.1);
              padding-bottom: 4px;
            }

            .section-value {
              color: #f4f4f4;
              font-size: 14px;
              border-radius: 4px;
              //   padding: 8px 10px;
              min-height: 36px;
              word-break: break-all;

              /* 添加新的输入包装样式 */
              .input-wrapper {
                display: flex;
                padding: 4px !important;
                flex-direction: column;
                justify-content: center;
                align-items: stretch; /* 确保子元素填充宽度 */
                border-radius: 8px !important;
                // background: #272f38 !important;
                // box-shadow: 4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
                //   -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
                //   2px 2px 10px 0px rgba(0, 18, 45, 0.35) inset,
                //   -2px -2px 10px 0px rgba(0, 18, 45, 0.35) inset !important;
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
                  // background: #272f38 !important;
                  // box-shadow: 4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
                  //   -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
                  //   2px 2px 10px 0px rgba(0, 18, 45, 0.35) inset,
                  //   -2px -2px 10px 0px rgba(0, 18, 45, 0.35) inset !important;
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

  :deep(.right-icons) {
    display: none !important;
  }

  /* 自定义搜索按钮样式，降低悬浮高度和减少阴影 */
  :deep(.search-btn) {
    border-radius: 8px;
    background: #3f444d;
    box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
      -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75), 2px 2px 4px 0px rgba(0, 0, 0, 0.75);

    &:hover {
      transform: translateY(1px);
      background: #454a52;
    }

    &:active {
      background-color: #333a44;
      box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.15) inset,
        -1px -1px 4px 0px rgba(59, 68, 81, 0.5), 1px 1px 2px 0px rgba(0, 0, 0, 0.5);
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
    // background-color: #fcfefd !important;
    // box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
    //   4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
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
    color: rgba(0, 0, 0, 0.8) !important;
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

.dict-container .dict-detail .el-radio-group .el-radio.is-checked .el-radio__inner {
  background: #00558d !important;
  box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
    -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
}

/* 添加这些特定于右侧面板的样式 */
:deep(.right-panel) {
  .dict-detail {
    .el-input__wrapper {
      // background-color: #272f38 !important;
      border: none !important;
      border-radius: 8px !important;
      // box-shadow: 4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
      //   -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
      //   2px 2px 10px 0px rgba(0, 18, 45, 0.35) inset,
      //   -2px -2px 10px 0px rgba(0, 18, 45, 0.35) inset !important;
      padding: 4px !important;
    }

    .el-input__inner {
      background-color: #fcfefd !important;
      color: #333333 !important;
      height: 36px !important;
      font-size: 14px !important;
      padding: 0 12px !important;
      // box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
      //   4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
      border-radius: 8px !important;
      border: 1px solid #dcdfe6;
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
.right-content {
  .custom-table-container {
    height: auto !important;
  }
  :deep(.el-input__wrapper) {
    background-color: unset !important;
    box-shadow: unset !important;
  }
  :deep(.input-wrapper) {
    background: unset !important;
    box-shadow: unset !important;
  }
}
:deep(.no-border-input) {
  .el-input__wrapper {
    box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
      2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset !important;
    border: none !important;
    background-color: #f0f0f3;

    &:hover {
      box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
        2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset !important;
    }
  }

  .el-input__inner {
    border: none !important;
  }
}
.el-select__wrapper,
:deep(.el-select.el-select--default .el-select__wrapper) {
  background-color: #f1f1f4 !important;
}
:deep(.el-input-number__decrease),
:deep(.el-input-number__increase) {
  background-color: #f1f1f4 !important;
}
</style>
