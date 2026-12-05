<template>
  <div class="app-container">
    <headerView ref="pageHeaderFRef" :searchInputValue="currentSearchText" searchPlaceholder="请输入查询信息"
                :showSearchBox="true" :showPrintIcon="true" :showAddIcon="true" :showDeleteIcon="true" :showFileIcon="true" :showSearchIcon="false"
                :showRefreshIcon="true" :showImport="false" :showExport="false" :showPrint="true" @search="handleSearch"
                @icon-click="handleIconClick" @clear="handleClear" class="custom-header">
      <template #after-search-button >

<!--        <el-button v-if="form.cgStatus==0||form.cgStatus==3" type="primary" @click="onSubmit(1)">提交审批</el-button>
        <el-button v-if="form.cgStatus==1" type="primary"  @click="onSubmit(0)">撤销提交</el-button>-->
                       <el-button v-if="form.cgStatus==1"  type="success" @click="onSubmit(2)">同意</el-button>
              <el-button v-if="form.cgStatus==1" type="danger" @click="onSubmit(3)">驳回</el-button>
      </template>
    </headerView>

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
        <!-- 自定义表格 -->
        <div
          class="table-container"
          ref="tableContainerRef"
          @scroll="handleTableScroll"
        >
          <!--上面表格 height="100%" -->
          <CustomTable
            :table-key="tableKey"
            ref="customTableRef"
            :data="tableData"
            :columns="tableColumns"
            :loading="loading"
            :row-height="48"
            :showTotalCount="20"
            height="calc(100vh - 210px)"
            :showCheckbox="true"
            :showSearchIcons="true"
            @selection-change="handleSelectionChange"
            @column-change="handleColumnChange"
            @cell-click="handleCellUpdate"
            @sort-change="handleSortChange"
            :loadMoreData="true"
            style="width: 100%; height: 100%"
          >
            <template #hcTssx="{ row }">
              <span class="text-primary" v-if="row.hcTssx">{{ row.hcTssx}}</span>
            </template>
            <template #mainUnit="{ row }">
              <span>{{ row.mainUnit}}</span>
            </template>
            <template #isCheck="{ row }">
              <el-switch v-model="row.isCheck" active-value="1"
                         :inactive-value="0" @change="switchChange"/>
            </template>
            <template #cgStatus="{ row }">
              <el-tag v-if="row.cgStatus==0" type="success" effect="dark">编制</el-tag>
              <el-tag v-if="row.cgStatus==1" type="info" effect="dark">提交</el-tag>
              <el-tag v-if="row.cgStatus==3" type="danger" effect="dark">驳回</el-tag>
              <el-tag v-if="row.cgStatus==2" type="warning" effect="dark">审核</el-tag>
              <el-tag v-if="row.cgStatus==5" type="warning" effect="dark">已关闭</el-tag>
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
          <el-form
            ref="noticeRef"
            :model="form"
            :rules="rules"
            label-width="100px"
          >
            <el-row>
              <el-col :span="24">
                <el-form-item prop="hcName" label="焊材牌号">
                  <el-select
                    v-model="form.hcName"
                    filterable
                    clearable
                    allow-create
                    placeholder="请选择"
                    :filter-method="filterMethod"
                    @change="onChange"
                  >
                    <el-option
                      v-for="item in optionlist.hcNameOptions"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item prop="hcSize" label="规格(Φ)">
                  <el-input v-model="form.hcSize" ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="类型">
                  <el-select v-model="form.hcType" @change="onChangehcType" placeholder="请选择" >
                    <el-option
                      v-for="item in optionlist.hcTypeOptions"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="指定项目">
                  <div class="inputicon">
                    <el-input v-model="form.xmName" placeholder="点击右侧图标选择项目" readonly>
                      <template #suffix>
                        <el-popover placement="bottom-end" :width="280" trigger="click">
                          <template #reference>
                            <el-icon style="cursor: pointer;"><ArrowDown /></el-icon>
                          </template>
                          <div class="xm-select-wrapper">
                            <div class="xm-select-header">
                              <el-input
                                v-model="xmSearchKeyword"
                                placeholder="输入检索项目"
                                clearable
                                size="small"
                                :prefix-icon="Search"
                              />
                              <div class="xm-select-all-row">
                                <el-checkbox
                                  v-model="isXmAllSelected"
                                  :indeterminate="isXmIndeterminate"
                                  size="small"
                                >全选</el-checkbox>
                                <span class="xm-count" v-if="selectedXmIndexes.length > 0">已选 {{ selectedXmIndexes.length }} 项</span>
                              </div>
                            </div>
                            <div class="xm-select-list">
                              <el-checkbox-group v-model="selectedXmIndexes" @change="onXmSelectionChange">
                                <el-checkbox
                                  v-for="item in filteredXmOptions"
                                  :key="item.value"
                                  :label="item.value">
                                  {{ item.label }}
                                </el-checkbox>
                              </el-checkbox-group>
                              <el-empty v-if="filteredXmOptions.length === 0" description="无匹配项目" :image-size="60" />
                            </div>
                          </div>
                        </el-popover>
                      </template>
                    </el-input>
                  </div>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="指定令号">
                  <div class="inputicon">
                    <el-input v-model="form.lh" placeholder="选择项目后自动填入" />
                  </div>

                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="特殊属性">
                  <el-input v-model="form.hcTssx" ></el-input>
                </el-form-item>
              </el-col>

              <el-col :span="24">
                <el-form-item label="申购数量">
                  <div class="inputflex">
                    <el-input-number v-model="form.cgNum" @change="handleChange(1, $event)" :min="1" :max="form.kcNum" label="描述文字"></el-input-number>
                    <el-select v-model="form.mainUnit" placeholder="">
                      <el-option
                        label="kg"
                        value="kg"
                      ></el-option>
                      <el-option
                        label="根"
                        value="根"
                      ></el-option>
                      <el-option
                        label="盘"
                        value="盘"
                      ></el-option>
                    </el-select>
                  </div>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="厂家">
                  <el-autocomplete
                    v-model="form.supName"
                    :fetch-suggestions="fetchSupNameSuggestions"
                    placeholder="请选择或输入"
                    @select="handleChange"
                    clearable
                  />
                  <!--                  <el-select v-model="form.supName" filterable clearable allow-create  default-first-option placeholder="请选择或输入" @change="handleChange(0, $event)" >
                                      <el-option
                                        v-for="item in optionlist.supNameOptions"
                                        :key="item.label"
                                        :label="item.label"
                                        :value="item.label"
                                      ></el-option>
                                    </el-select>-->
                </el-form-item>
              </el-col>
              <!--              <el-col :span="24">
                              <el-form-item label="厂家批号">
                                <el-input v-model="form.supNo" />
                              </el-form-item>
                            </el-col>-->
              <!--              <el-col :span="24">
                              <el-form-item label="是否审核">
                                <el-switch v-model="form.isCheck" active-value="1"
                                      :inactive-value="0"/>
                              </el-form-item>
                            </el-col>-->
              <el-col :span="24">
                <el-form-item label="状态">
                  <el-select first-option-selected="true" v-model="form.cgStatus" disabled>
                    <el-option label="编制" value="0"></el-option>
                    <el-option label="提交" value="1"></el-option>
                    <el-option label="驳回" value="3"></el-option>
                    <el-option label="已审核" value="2"></el-option>
                    <el-option label="已关闭" value="5"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="技术要求">
                  <el-input
                    v-model="form.hcJsyq"
                    row="3"
                    type="textarea"
                    placeholder="请输入技术要求"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="备注">
                  <el-input
                    v-model="form.cgBk"
                    row="3"
                    type="textarea"
                    placeholder="请输入备注"
                  />
                </el-form-item>
              </el-col>

            </el-row>
          </el-form>
        </div>

      </template>
    </GridLayout>
    <rework ref="tableRef"></rework>
    <!-- 进度条 -->
    <ProgressBar ref="progressBar" />

    <!-- 导出选项对话框 -->
    <el-dialog
      v-model="exportDialogVisible"
      title="导出选项"
      width="500px"
      :close-on-click-modal="false"
    >
      <div style="text-align: center; padding: 20px;">
        <p style="margin-bottom: 20px; font-size: 16px;">请选择导出方式：</p>
        <div style="display: flex; justify-content: space-around; gap: 15px;">
          <el-button type="success" size="large" @click="handleExportExcel">
            <el-icon><Document /></el-icon>
            <span>导出Excel</span>
          </el-button>
          <el-button type="danger" size="large" @click="handleExportPDF">
            <el-icon><DocumentCopy /></el-icon>
            <span>导出PDF</span>
          </el-button>
          <el-button type="primary" size="large" @click="handlePrint">
            <el-icon><Printer /></el-icon>
            <span>打印</span>
          </el-button>
        </div>
      </div>
      <template #footer>
        <el-button @click="exportDialogVisible = false">取消</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup name="inventoryRequisition">
import { getHcRequisition,HCKYW001_G05_Post,editHcRequisition,addHcRequisition,batchDeleteRequisitions } from "./api/HCKYW001"
import {
  HCKYW009_G01_get,
  HCKYW001_G07_Post,
  HCKYW002_G07_get,
  HCKYW001_G06_Get, HCKYW001_getProject,
} from "./api/HCKYW002"
// 引入进度条组件
import ProgressBar from "@/components/ProgressBar/index.vue";
import headerView  from "@/components/PageHeader/index.vue";
import rework from "./components/rework.vue";
// import headerView from "../componeents/DetailDrawing/header.vue";
// 引入自定义表格组件
import CustomTable from "@/components/CustomTableV2/index.vue";
//import CustomTable from "/src/views/productionplan/teamhomeworkplan/CustomTableN.vue";
import GridLayout from "@/components/GridLayout/index.vue";
const { proxy } = getCurrentInstance();
import PinyinMatch from 'pinyin-match'
import * as XLSX from 'xlsx'
import html2pdf from 'html2pdf.js'
import { Document, DocumentCopy, Printer, ArrowDown } from '@element-plus/icons-vue'
// 当前搜索文本
const currentSearchText = ref("");
import { useI18n } from "vue-i18n";
const tableRef = ref(null)
import { ref, nextTick } from "vue"
import useUserStore from "@/store/modules/user.js"
import { updateSortOrder } from "@/api/workshop/PLAN.js"
import { ElMessage } from "element-plus"
const tableKey = ref("control");
const open = ref(false);
const loading = ref(false);
const ids = ref([]);
const total = ref(0);
const title = ref("");

// 组件引用
const progressBar = ref(null);
const customTableRef = ref(null);
const gridLayoutRef = ref(null);

const isAddMode = ref(false);
const showRightPanel = ref(false);
const showGridIcon = ref(true);
const currentRoleId = ref(null);
const selectedRows = ref([]);
const currentRowIndex = ref(-1);
const isLoading = ref(false);
const hasMoreData = ref(true);
const dialogVisible = ref(false);//标签打印弹框
const exportDialogVisible = ref(false);//导出选项弹框
const activeRightTab = ref("0");//子标签
const hcList = ref([])
// 选中的项目索引数组（用于checkbox-group）
const selectedXmIndexes = ref([])
// 项目检索关键字
const xmSearchKeyword = ref('')
// 过滤后的项目选项
const filteredXmOptions = computed(() => {
  const kw = xmSearchKeyword.value.trim().toLowerCase()
  if (!kw) return optionlist.value.xmOptions
  return optionlist.value.xmOptions.filter(item =>
    (item.label && item.label.toLowerCase().includes(kw)) ||
    (item.value && String(item.value).toLowerCase().includes(kw))
  )
})
// 全选状态（可写computed，支持v-model）
const isXmAllSelected = computed({
  get: () => {
    const opts = filteredXmOptions.value
    return opts.length > 0 && opts.every(item => selectedXmIndexes.value.includes(item.value))
  },
  set: (val) => {
    const opts = filteredXmOptions.value
    const allValues = opts.map(item => item.value)
    if (val) {
      selectedXmIndexes.value = [...new Set([...selectedXmIndexes.value, ...allValues])]
    } else {
      selectedXmIndexes.value = selectedXmIndexes.value.filter(v => !allValues.includes(v))
    }
    nextTick(() => {
      onXmSelectionChange(selectedXmIndexes.value)
    })
  }
})
// 半选状态
const isXmIndeterminate = computed(() => {
  const opts = filteredXmOptions.value
  const selectedCount = opts.filter(item => selectedXmIndexes.value.includes(item.value)).length
  return selectedCount > 0 && selectedCount < opts.length
})
// 保存完整的原始选项列表，用于过滤
const allHcNameOptions = ref([])
const optionlist = ref({
  // 类型选项
  hcTypeOptions: [{
    label: "请选择",
    value: "",
  }],
  // 牌号选项
  hcNameOptions: [],
  // 规格选项
  hcSizeOptions: [],
  // 类型选项
  hcTssxOptions: [],
  // 特殊属性选项
  hcTssxOptions: [],
  // 厂家选项
  supNameOptions: [],
  // 令号选项
  lhOptions: [],
  //项目
  xmOptions:[],
  // 项目原始数据（用于映射令号）
  xmRawData: [],
  // 库位选项
  hwNoOptions: []
})
/*焊材信息筛选*/
const filterMethod = (value) => {
  // 如果输入为空，显示所有选项
  if (!value || value.trim() === '') {
    optionlist.value.hcNameOptions = [...allHcNameOptions.value]
    return
  }

  // 根据输入值过滤选项
  const filterOpts = allHcNameOptions.value.filter((item) => {
    return item.label && item.label.indexOf(value) > -1
  })


  // 显示过滤后的结果（如果没有匹配项，也会显示空列表）
  optionlist.value.hcNameOptions = filterOpts
}
/*项目多选变化时，自动填充项目名称和令号*/
const onXmSelectionChange = (selectedIndexes) => {
  if (!selectedIndexes || selectedIndexes.length === 0) {
    form.value.xmName = ''
    form.value.lh = ''
    form.value.xmNO = ''
    return
  }
  const rawData = optionlist.value.xmRawData || []
  // 提取项目名称并去重
  const xmNames = selectedIndexes.map(idx => {
    const item = rawData.find(d => d.value === idx)
    return item ? item.XM_NAME : ''
  }).filter(v => v)
  const uniqueXmNames = [...new Set(xmNames)]
  form.value.xmName = uniqueXmNames.join(',')

  // 提取令号并去重
  const lhValues = selectedIndexes.map(idx => {
    const item = rawData.find(d => d.value === idx)
    return item ? item.LH : ''
  }).filter(v => v)
  const uniqueLh = [...new Set(lhValues)]
  form.value.lh = uniqueLh.join(',')
  // 提取项目编号
  const xmNoValues = selectedIndexes.map(idx => {
    const item = rawData.find(d => d.value === idx)
    return item ? item.XM_NO : ''
  }).filter(v => v)
  const uniqueXmNo = [...new Set(xmNoValues)]
  form.value.xmNo = uniqueXmNo.join(',')
}

/*/!*根据项目名称字符串同步选中的索引*!/
const syncXmIndexesFromString = (xmNameStr) => {
  if (!xmNameStr || typeof xmNameStr !== 'string') {
    selectedXmIndexes.value = []
    return
  }
  const names = xmNameStr.split(',').filter(v => v)
  const rawData = optionlist.value.xmRawData || []
  const indexes = names.map(name => {
    const item = rawData.find(d => d.XM_NAME === name)
    return item ? item.value : null
  }).filter(v => v !== null)
  selectedXmIndexes.value = indexes
}*/
/*焊材信息选中*/
const onChange = (value) => {
  const filterOpts = hcList.value.filter((item) => {
    return item.hcId == value
  })
  console.log(">>>>>>>>>>>>>",filterOpts)
  form.value = {...filterOpts[0],
    hcSize: filterOpts[0].hcXh,
    hcTssx: filterOpts[0].hcOXh,
    cgNum: filterOpts[0].kcNum,
    cgBk: filterOpts[0].kcBk,
    cgStatus: "0",
    mainUnit: filterOpts[0].mainUnit||'kg',
  }
  // form.value.hcSize = filterOpts[0].hcSize
  // form.value.hcTssx = filterOpts[0].hcTssx
  // form.value.hcName = filterOpts[0].hcName
  getOptions()
}
async function getOptions() {
  // 设置加载状态（如果有）
  // loading.value = true

  try {
    const Params = {
      searchValue: "",
      pageNum: 1,
      pageSize: 10,
      listWhere: "0",
      columnCondi: ""
    }

    // 使用 try-catch 包裹请求，捕获网络错误
    let res06, res07, res0s, res01,resxm
    try {
      [res06, res07, res0s, res01,resxm] = await Promise.allSettled([
        HCKYW009_G01_get({ Params }),
        HCKYW002_G07_get({ ...(queryParams.value || {}) }),
        HCKYW001_G07_Post(),
        HCKYW001_G06_Get(),
        HCKYW001_getProject()
      ])
    } catch (requestError) {
      console.error("请求发送失败:", requestError)
      // 设置所有选项为默认值
      setDefaultOptions()
      // loading.value = false
      return
    }

    // 1. 处理焊材列表 (res06)
    try {
      if (res06.status === 'fulfilled' && Array.isArray(res06.value?.data)) {
        const data = res06.value.data
        hcList.value = data

        const sortedOptions = data.map(item => ({
          label: `${item.hcName}-${item.hcXh}`,
          value: item.hcId
        })).sort((a, b) => a.label.localeCompare(b.label))

        allHcNameOptions.value = sortedOptions
        optionlist.value.hcNameOptions = [...sortedOptions]
      } else {
        throw new Error(res06?.reason || "获取焊材列表数据异常")
      }
    } catch (error) {
      hcList.value = []
      allHcNameOptions.value = []
      optionlist.value.hcNameOptions = []
      console.error("处理焊材列表失败:", error)
      // 可选：显示用户提示
      // ElMessage.error("获取焊材列表失败，请刷新重试")
    }

    // 2. 处理令号 (res07)
    try {
      if (res07.status === 'fulfilled' && Array.isArray(res07.value?.data)) {
        const lhOptions = res07.value.data.map(item => ({
          label: item.lh,
          value: item.lh
        }))
        optionlist.value.lhOptions = [{ label: "请选择", value: "" }, ...lhOptions]
      } else {
        throw new Error(res07?.reason || "获取令号数据异常")
      }
    } catch (error) {
      optionlist.value.lhOptions = [{ label: "请选择", value: "" }]
      console.error("处理令号失败:", error)
      // ElMessage.warning("获取令号列表失败，已使用默认选项")
    }

    // 3. 处理焊材类型 (res0s)
    try {
      if (res0s.status === 'fulfilled' && Array.isArray(res0s.value?.data)) {
        const hcTypeOptions = res0s.value.data.map(item => ({
          label: item.DICT_LABEL,
          value: item.DICT_VALUE
        }))
        optionlist.value.hcTypeOptions = [{ label: "请选择", value: "" }, ...hcTypeOptions]
      } else {
        throw new Error(res0s?.reason || "获取焊材类型数据异常")
      }
    } catch (error) {
      optionlist.value.hcTypeOptions = [{ label: "请选择", value: "" }]
      console.error("处理焊材类型失败:", error)
      // ElMessage.warning("获取焊材类型失败，已使用默认选项")
    }

    // 4. 处理厂家信息 (res01)
    try {
      if (res01.status === 'fulfilled' && Array.isArray(res01.value?.data)) {
        const supNameOptions = res01.value.data.filter(item => item != null).map(item => ({
          label: item.supName,
          value: item.supNo
        }))
        optionlist.value.supNameOptions = [{ label: "请选择", value: "" }, ...supNameOptions]
      } else {
        throw new Error(res01?.reason || "获取厂家信息数据异常")
      }

    } catch (error) {
      optionlist.value.supNameOptions = [{ label: "请选择", value: "" }]
      console.error("处理厂家信息失败:", error)
      // ElMessage.warning("获取厂家信息失败，已使用默认选项")
    }
    // 4. 获取项目信息
    try {
      console.log(">>>>>>>",resxm);
      if (resxm.status === 'fulfilled' && Array.isArray(resxm.value?.data)) {
        // 存储原始数据用于令号映射
        optionlist.value.xmRawData = resxm.value.data.map((item,index) => ({
          value: index,
          XM_NAME: item.XM_NAME,
          XM_NO: item.XM_NO,
          LH: item.LH
        }))
        // 下拉选项只显示项目名称
        const xmOptions = resxm.value.data.map((item,index) => ({
          label: item.XM_NAME+"_"+item.LH,
          value: index
        }))
        optionlist.value.xmOptions = [ ...xmOptions]
      } else {
        throw new Error(resxm?.reason || "获取项目信息数据异常")
      }
    } catch (error) {
      console.error("处理项目信息失败:", error)
    }



  } catch (error) {
    // 捕获所有未被内部处理的错误
    console.error("getOptions 执行失败:", error)
    setDefaultOptions()
    // ElMessage.error("加载选项数据失败，请刷新页面重试")
  } finally {
    // 关闭加载状态
    // loading.value = false
  }
}

/**
 * 设置所有选项为默认值（兜底方案）
 */
function setDefaultOptions() {
  hcList.value = []
  allHcNameOptions.value = []
  optionlist.value.hcNameOptions = []
  optionlist.value.lhOptions = [{ label: "请选择", value: "" }]
  optionlist.value.hcTypeOptions = [{ label: "请选择", value: "" }]
  optionlist.value.supNameOptions = [{ label: "请选择", value: "" }]
}
/*
//获取焊材库数据
async function getOptions() {
  let Params= {
    "searchValue": "",
    "pageNum": 1,
    "pageSize": 10,
    "listWhere": "0",
    "columnCondi": ""
  }
  // 条件下拉数据：特殊属性 + 令号 + 厂家信息，互不影响
  const [res06, res07, res0s,res01] = await Promise.allSettled([
    HCKYW009_G01_get({Params}),
    HCKYW002_G07_get({ ...queryParams.value }),
    HCKYW001_G07_Post(),
    HCKYW001_G06_Get()
  ])

  // 获取令号
  const lhOptions = res07.value.data.map(item => ({
    label: item.lh,
    value: item.lh
  }))
  optionlist.value.lhOptions = [{
    label: "请选择",
    value: "",
  }, ...lhOptions]

  const data = res06.value.data;
  hcList.value = data|| [];

  // 构建完整的选项列表并保存
  allHcNameOptions.value = (data || []).map(item => ({
    label: item.hcName + "-" + item.hcXh,
    value: item.hcId
  }))
  allHcNameOptions.value =  allHcNameOptions.value.sort((a, b) => a.label.localeCompare(b.label));
  // 初始化显示所有选项
  optionlist.value.hcNameOptions = [...allHcNameOptions.value]

  //获取类型
  const reshctype = res0s.value
  const hcTypeOptions = reshctype.data.map(item => ({
    label: item.DICT_LABEL,
    value: item.DICT_VALUE
  }))
  optionlist.value.hcTypeOptions = [{
    label: "请选择",
    value: "",
  }, ...hcTypeOptions]
  // 获取厂家信息
  if (res01.status === 'fulfilled') {
    const supNameOptions = res01.value.data.map(item => ({
      label: item.supName,
      value: item.supNo
    }))
    optionlist.value.supNameOptions = [{
      label: "请选择",
      value: "",
    }, ...supNameOptions]
  } else {
    console.error("获取厂家信息失败:", res01.reason)
  }
}
*/

const data = reactive({
  form: {},
  queryParams: {
    "searchValue": "",
    "pageNum": 1,
    "pageSize": 10,
    "listWhere": "0",
    "columnCondi": ""
  },
  rules: {
    hcName: [{ required: true, message: "不能为空", trigger: "blur" }],
    hcSize: [{ required: true, message: "不能为空", trigger: "change" }],
  },
});
// ... existing code ...
const userStorem = useUserStore()

// 一级库列表
const tableData = ref([])
// 出入库列表
const tableDataChu = ref([])

// 国标表格列配置
// ... existing code ...

// 国标表格列配置
const tableColumns = ref([
  {
    billName: "summary",
    columnCode: "hcName",
    columnDesc: "焊材牌号",
    columnId: 1,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "焊材牌号",
    columnNameEn: "hcName",
    columnOrderBy: 1,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 180,
    companyId: "000000004",
    fieldCode: "hcName",
    updateId: null,
    sortable: true,
    filterable: true,
  },
  /*{
    billName: "summary",
    columnCode: "hcTssx",
    columnDesc: "特殊属性",
    columnId: 2,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "特殊属性",
    columnNameEn: "hcTssx",
    columnOrderBy: 2,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "hcTssx",
    updateId: null,
    slot: "hcTssx",
    sortable: true,
    filterable: true,
  },*/
  {
    billName: "summary",
    columnCode: "hcSize",
    columnDesc: "规格",
    columnId: 3,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "规格",
    columnNameEn: "hcSize",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 250,
    companyId: "000000004",
    fieldCode: "hcSize",
    updateId: null,
    sortable: true,
    filterable: true,
  },
  {
    billName: "summary",
    columnCode: "hcTssx",
    columnDesc: "特殊属性",
    columnId: 4,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "特殊属性",
    columnNameEn: "hcTssx",
    columnOrderBy: 4,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 250,
    companyId: "000000004",
    fieldCode: "hcTssx",
    updateId: null,
    sortable: true,
    filterable: true,
  },
  {
    billName: "summary",
    columnCode: "cgStatus",
    columnDesc: "状态",
    columnId: 6,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "状态",
    columnNameEn: "cgStatus",
    columnOrderBy: 6,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "cgStatus",
    updateId: null,
    slot: "cgStatus",
    sortable: true,
    filterable: true,
  },
  {
    billName: "summary",
    columnCode: "cgNum",
    columnDesc: "申购数量",
    columnId: 7,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "申购数量",
    columnNameEn: "cgNum",
    columnOrderBy: 7,
    columnSort: "DECIMAL",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 130,
    companyId: "000000004",
    fieldCode: "cgNum",
    updateId: null,
    sortable: true,
    filterable: true,
  },
  {
    billName: "summary",
    columnCode: "mainUnit",
    columnDesc: "计量单位",
    columnId: 8,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "计量单位",
    columnNameEn: "mainUnit",
    columnOrderBy: 8,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "mainUnit",
    updateId: null,
    sortable: true,
    filterable: true,
    slot:'mainUnit'
  },
  {
    billName: "summary",
    columnCode: "hcJsyq",
    columnDesc: "技术要求",
    columnId: 9,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "技术要求",
    columnNameEn: "hcJsyq",
    columnOrderBy: 9,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "hcJsyq",
    updateId: null,
    sortable: true,
    filterable: true,
  },
  {
    billName: "summary",
    columnCode: "supName",
    columnDesc: "供应商名称",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "供应商名称",
    columnNameEn: "supName",
    columnOrderBy: 10,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "supName",
    updateId: null,
    sortable: true,
    filterable: true,
  },
  {
    billName: "summary",
    columnCode: "cgBk",
    columnDesc: "备注",
    columnId: 11,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "备注",
    columnNameEn: "cgBk",
    columnOrderBy: 11,
    columnSort: "TEXT",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 200,
    companyId: "000000004",
    fieldCode: "cgBk",
    updateId: null,
    sortable: true,
    filterable: true,
  },
  /*{
    billName: "summary",
    columnCode: "createBy",
    columnDesc: "申请人",
    columnId: 12,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "申请人",
    columnNameEn: "createBy",
    columnOrderBy: 12,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "createBy",
    updateId: null,
    sortable: true,
    filterable: true,
  },
  {
    billName: "summary",
    columnCode: "createTime",
    columnDesc: "申请时间",
    columnId: 13,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "申请时间",
    columnNameEn: "createTime",
    columnOrderBy: 13,
    columnSort: "DATETIME",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 160,
    companyId: "000000004",
    fieldCode: "createTime",
    updateId: null,
    sortable: true,
    filterable: true,
  },
  {
    billName: "summary",
    columnCode: "updateBy",
    columnDesc: "更新者",
    columnId: 14,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "更新者",
    columnNameEn: "updateBy",
    columnOrderBy: 14,
    columnSort: "STRING",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 150,
    companyId: "000000004",
    fieldCode: "updateBy",
    updateId: null,
    sortable: true,
    filterable: true,
  },
  {
    billName: "summary",
    columnCode: "updateTime",
    columnDesc: "更新时间",
    columnId: 15,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "更新时间",
    columnNameEn: "updateTime",
    columnOrderBy: 15,
    columnSort: "DATETIME",
    columnState: 1,
    columnStatic: "none",
    columnUserId: null,
    columnWidth: 160,
    companyId: "000000004",
    fieldCode: "updateTime",
    updateId: null,
    sortable: true,
    filterable: true,
  }*/
]);






const { queryParams, form, rules } = toRefs(data);
// 标签打印
function submitUser() {
  dialogVisible.value = false;
}
// 是否审核
function switchChange(row){
  console.log(row);
}
/** 查询列表 */
async function getList() {

  try {
    loading.value = true;
    progressBar.value?.start();
    const res = await getHcRequisition({...queryParams.value})
    const data = res.data
    const processedData = (data || []).map((item, index) => ({
      ...item,
      id: item.cgId+`${Date.now()}_${index}`
    }));

    if(queryParams.value.pageSize>1){
      tableData.value = [...processedData]
    }else{
      tableData.value = processedData;
    }
  } catch (error) {
    console.error("表格编辑更新失败:", error);
    ElMessage.error("更新失败，请重试");
  } finally {
    progressBar.value?.complete();
    loading.value = false;
  }
}
//出入库点击按钮
function handleRukuClick(row,index){
  isAddMode.value = false;
  currentRowIndex.value = index;
  currentRoleId.value = row.roleId;

  // 使用深拷贝确保数据独立性
  form.value = {
    ...JSON.parse(JSON.stringify(row)),
  };
  // 同步选中项目索引
  syncXmIndexesFromString(row.xmName)
  console.log(">>>>>>>>>>>>>>>>有没有id",row);
  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }
}


const tableCellStyle = ({ row, column, rowIndex, columnIndex }) => {
  // 假设你想修改第3列(索引为2)的背景色
  if (columnIndex === 2 || columnIndex === 3) {
    return {
      color: "#0695ef",
      // backgroundColor: "#ECFDF3",
      // boxShadow: "translate",
      // boxShadow:
      //   "-6px -6px 18px 0 rgba(59, 68, 81, 0.75), 4px 4px 18px 0 rgba(0, 0, 0, 0.75)",
    };
  }
};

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
  selectedXmIndexes.value = [] // 重置选中项目索引
  xmSearchKeyword.value = '' // 清空项目检索关键字
  form.value = {
    id: null,
    hcName: "",
    hcSize: "Φ",
    hcTssx: "",
    cgNum: 0,
    batchNo: "",
    inBatchNo: "",
    supNo: "",
    supName: "",
    mtNo: "",
    mtName: "",
    validDate: "",
    cgBk: "",
    jlTime: "",
    companyId: "",
    deptNumber: "",
    createBy: "",
    createTime: "",
    updateBy: "",
    updateTime: "",
    hcTssx:'',
    xmName: '',
    lh: '',
    cgStatus:'0',//0新建、1审核中、2审核通过、3审核拒绝、4已打印
    isCheck:'0',//0不审核1审核
  };
  /* if (!showRightPanel.value && gridLayoutRef.value) {
     gridLayoutRef.value.toggleRightPanel();
   }*/
  gridLayoutRef.value.toggleRightPanel(0);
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
// 厂家自动补全建议
const fetchSupNameSuggestions = (queryString, cb) => {
  const options = optionlist.value.supNameOptions.filter(item => item.label)
  const results = queryString
    ? options.filter(item => item.label.toLowerCase().includes(queryString.toLowerCase()))
    : options
  cb(results.map(item => ({ value: item.label, supNo: item.value })))
}
// 厂家选中建议项
const handleSupSelect = (item) => {
  form.value.supName = item.value
  form.value.supNo = item.supNo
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
  if(selectedRows.value.length==1){
    const row = selection[0]
    form.value = {
      ...JSON.parse(JSON.stringify(row)),
    };
    // 同步选中项目索引
    syncXmIndexesFromString(row.xmName)
    gridLayoutRef.value.toggleRightPanel("table");
  }else{
    gridLayoutRef.value.toggleRightPanel("close");
  }

};
// 处理表格选择变化
const handleColumnChange = (selection) => {
  console.log("选中行:", selection);
  tableColumns.value = selection;
};
// 处理表格选择变化
const handleCellUpdate = (selection) => {
  console.log("选中行:", selection);
  handleRowClick(selection.row, selection.rowIndex)
};
// 处理表格选择变化
const handleSortChange = (selection) => {
  console.log("选中行:", selection);
};
/*根据令号字符串同步选中的索引*/
const syncXmIndexesByLh = (lhStr) => {
  if (!lhStr || typeof lhStr !== 'string') {
    selectedXmIndexes.value = []
    return
  }
  const lhValues = lhStr.split(',').filter(v => v)
  console.log(lhValues)
  const rawData = optionlist.value.xmRawData || []
  const indexes = []
  lhValues.forEach(lh => {
    rawData.forEach(item => {
      if (item.LH === lh && !indexes.includes(item.value)) {
        indexes.push(item.value)
      }
    })
  })
  selectedXmIndexes.value = indexes
}
/** 提交按钮 */
// 审核驳回
const onSubmit = async (selection) => {
  if(form.value.cgId){
    form.value.cgStatus = selection
    proxy.$refs["noticeRef"].validate((valid) => {
      if (valid) {
        const userStore = useUserStore()
        const parms = {
          ...form.value,
          "id": form.value.cgId,
          "status": selection,
          "userid": userStore.id,
        };
        HCKYW001_G05_Post(parms).then((response) => {
          if (response.code == 200) {
            proxy.$modal.msgSuccess("执行成功");
            const index = tableData.value.findIndex(item => item.cgId === form.value.cgId);
            if (index !== -1) {
              tableData.value[index].cgStatus = selection.toString();
            }
          }
        });
      }
    })
  }else{
    proxy.$modal.msgError("请选择数据");
  }

};

const submitForm = async () => {
  console.log("提交前xmName:", form.value);
  proxy.$refs["noticeRef"].validate((valid) => {
    if (valid) {
      if (form.value.id != undefined) {
        editHcRequisition(form.value).then((response) => {
          if (response.code == 200) {
            proxy.$modal.msgSuccess("修改成功");
            getList();
          }
        });
      } else {
        const userStore = useUserStore()
        form.value.createBy = userStore.name;
        form.value.createTime = new Date().toLocaleString("zh-CN").replace(/\//g, "-") // 更新时间
        addHcRequisition(form.value).then((response) => {
          if (response.code == 200) {
            proxy.$modal.msgSuccess("新增成功");
            getList();
          }
        });
      }
    }
  });
  gridLayoutRef.value.toggleRightPanel();
};

/** 删除按钮操作 */
function handleDelete(row) {
  //   const noticeIds = row.noticeId || ids.value;
  // 检查是否有选中的行
  if (selectedRows.value.length === 0) {
    ElMessage.warning("无选中数据");
    return;
  }

  // 获取选中行的Id数组
  const noticeIds = selectedRows.value.map((row) => row.cgId);
  proxy.$modal
    .confirm("是否确认删除数据项？")
    .then(function () {
      console.log("删除的id",  noticeIds.join(','));

      batchDeleteRequisitions({ ids:  noticeIds.join(',') })
      return batchDeleteRequisitions({ ids:  noticeIds.join(',') });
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
  form.value = {
    ...JSON.parse(JSON.stringify(row)),
  };
  // 同步选中项目索引
  syncXmIndexesByLh(row.lh)
  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }
};

// 处理图标点击
const handleIconClick = (icon) => {
  console.log(icon)
  if (icon === "add") {
    handleAdd();
  } else if (icon === "delete") {
    handleDelete();
  } else if (icon === "refresh") {
    handleRefresh();
  } else if (icon === "file") {
    // 处理保存操作（编辑或新增）
    submitForm();
  } else if (icon === "print") {
    if (selectedRows.value.length > 0) {
      exportDialogVisible.value = true;
    }else{
      proxy.$modal.msgError("请选择数据");
    }
  }
};

// 导出Excel
const handleExportExcel = () => {
  try {
    // 准备表头和数据，与PDF格式保持一致
    const headerData = [
      ['标准/型号', '制式', '规格', '数量', '特殊属性', '供应商名称']
    ];

    const exportData = selectedRows.value.map(item => [
      item.hcName || '',
      item.cgBk || '',
      item.hcSize || '',
      item.cgNum || '',
      item.hcJsyq || '',
      item.supName || ''
    ]);

    // 添加备注行
    const noteText = '注：\n1.上述要求(包括化学成分)均需在质保书中体现，质保书要求至少中英文对照\n2、埋弧焊丝和焊剂单独出具质保书，以及联合质保书(注明焊丝、焊剂批号)\n3、模拟热处理分别胺照620°Cx3时和620°Cx3小时x3次(不允许在一个循环内累计保温)进行';
    const noteRow = [noteText, '', '', '', '', ''];

    // 合并所有数据
    const allData = [...headerData, ...exportData, noteRow];

    // 创建工作表
    const ws = XLSX.utils.aoa_to_sheet(allData);

    // 设置列宽
    ws['!cols'] = [
      { wch: 20 }, // 标准/型号
      { wch: 25 }, // 制式
      { wch: 15 }, // 规格
      { wch: 12 }, // 数量
      { wch: 25 }, // 特殊属性
      { wch: 20 }  // 供应商名称
    ];

    // 设置行高
    const rowHeights = [];
    // 表头行高
    rowHeights.push({ hpx: 30 });
    // 数据行行高
    exportData.forEach(() => {
      rowHeights.push({ hpx: 25 });
    });
    // 备注行行高（根据内容自动调整）
    rowHeights.push({ hpx: 80 });
    ws['!rows'] = rowHeights;

    // 合并备注单元格（最后一行的6列合并）
    const lastRowIndex = allData.length - 1;
    ws['!merges'] = [
      { s: { r: lastRowIndex, c: 0 }, e: { r: lastRowIndex, c: 5 } }
    ];

    // 设置单元格样式 - 为主题（表头）添加边框
    const range = XLSX.utils.decode_range(ws['!ref']);

    // 为表头行添加边框和背景色
    for (let C = range.s.c; C <= range.e.c; ++C) {
      const cellAddress = XLSX.utils.encode_cell({ r: 0, c: C });
      if (!ws[cellAddress]) continue;

      if (!ws[cellAddress].s) ws[cellAddress].s = {};
      ws[cellAddress].s = {
        font: { bold: true, sz: 12, color: { rgb: '000000' } },
        alignment: { horizontal: 'center', vertical: 'center', wrapText: true },
        fill: { fgColor: { rgb: 'F5F5F5' } },
        border: {
          top: { style: 'thin', color: { rgb: '000000' } },
          bottom: { style: 'thin', color: { rgb: '000000' } },
          left: { style: 'thin', color: { rgb: '000000' } },
          right: { style: 'thin', color: { rgb: '000000' } }
        }
      };
    }

    // 为数据行添加无边框样式
    for (let R = 1; R < lastRowIndex; ++R) {
      for (let C = range.s.c; C <= range.e.c; ++C) {
        const cellAddress = XLSX.utils.encode_cell({ r: R, c: C });
        if (!ws[cellAddress]) continue;

        if (!ws[cellAddress].s) ws[cellAddress].s = {};
        ws[cellAddress].s = {
          alignment: { horizontal: 'left', vertical: 'center', wrapText: true }
        };
      }
    }

    // 为备注行添加样式
    const noteCellAddress = XLSX.utils.encode_cell({ r: lastRowIndex, c: 0 });
    if (ws[noteCellAddress]) {
      if (!ws[noteCellAddress].s) ws[noteCellAddress].s = {};
      ws[noteCellAddress].s = {
        font: { sz: 10, color: { rgb: '000000' } },
        alignment: { horizontal: 'left', vertical: 'top', wrapText: true }
      };
    }

    // 创建工作簿
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, '焊材采购技术要求');

    // 生成文件名
    const fileName = `焊材采购技术要求_${new Date().getTime()}.xlsx`;
    XLSX.writeFile(wb, fileName);

    proxy.$modal.msgSuccess('导出Excel成功');
    exportDialogVisible.value = false;
  } catch (error) {
    console.error('导出Excel失败:', error);
    proxy.$modal.msgError('导出Excel失败');
  }
};

// 导出PDF
const handleExportPDF = async () => {
  try {
    const element = document.createElement('div');
    element.innerHTML = `
      <div style="padding: 20px; font-family: Arial, sans-serif;color:#000000">
        <h2 style="text-align: center; margin-bottom: 20px;">焊材采购技术要求</h2>
        <table style="border-collapse: collapse; width: 100%; border: 1px solid #ddd;">
          <thead>
            <tr style="background-color: #f5f5f5;">
              <th style="border: 1px solid #ddd; padding: 8px;">标准/型号</th>
              <th style="border: 1px solid #ddd; padding: 8px;">制式</th>
              <th style="border: 1px solid #ddd; padding: 8px;">规格</th>
              <th style="border: 1px solid #ddd; padding: 8px;">数量</th>
               <th style="border: 1px solid #ddd; padding: 8px;">特殊属性</th>
              <th style="border: 1px solid #ddd; padding: 8px;">供应商名称</th>
            </tr>
          </thead>
          <tbody>
            ${selectedRows.value.map(item => `
              <tr>
                <td style="border: 1px solid #ddd; padding: 8px;">${item.hcName || ''}</td>
                <td style="border: 1px solid #ddd; padding: 8px;">${item.cgBk || ''}</td>
                <td style="border: 1px solid #ddd; padding: 8px;">${item.hcSize || ''}</td>
                <td style="border: 1px solid #ddd; padding: 8px;">${item.cgNum || ''}</td>
                 <td style="border: 1px solid #ddd; padding: 8px;">${item.hcJsyq || ''}</td>
                <td style="border: 1px solid #ddd; padding: 8px;">${item.supName || ''}</td>
              </tr>
            `).join('')}
            <tr>
                <td style="border: 1px solid #ddd; padding: 8px;" colspan="6">注：<br/>
                1、上述要求(包括化学成分)均需在质保书中体现，质保书要求至少中英文对照<br/>
                2、埋弧焊丝和焊剂单独出具质保书，以及联合质保书(注明焊丝、焊剂批号)<br/>
                3、模拟热处理分别胺照620°Cx3时和620°Cx3小时x3次(不允许在一个循环内累计保温)进行
                </td>
              </tr>
          </tbody>
        </table>
        <div style="margin-top: 20px; display: flex; justify-content: space-between;">
          <div>申购人：${selectedRows.value[0]?.createBy || ''}</div>
          <div>审核人：</div>
          <div>时间：${new Date().toLocaleString('zh-CN')}</div>
        </div>
      </div>
    `;

    document.body.appendChild(element);

    const opt = {
      margin: 10,
      filename: `焊材采购申购单_${new Date().getTime()}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    await html2pdf().set(opt).from(element).save();

    document.body.removeChild(element);
    proxy.$modal.msgSuccess('导出PDF成功');
    exportDialogVisible.value = false;
  } catch (error) {
    console.error('导出PDF失败:', error);
    proxy.$modal.msgError('导出PDF失败');
  }
};

// 打印
const handlePrint = () => {
  tableRef.value.open(selectedRows.value);
  exportDialogVisible.value = false;
};

// 获取状态文本
const getStatusText = (status) => {
  const statusMap = {
    '0': '新建',
    '1': '待审核',
    '2': '已审核',
    '3': '已驳回',
    '4': '已打印'
  };
  return statusMap[status] || '未知';
};
//select.数量改变
const handleChange= (value,event) => {
  console.log(event);
  switch (value) {
    case 0:
      form.value.supNo = event
      break;
    case 1:
      break;
    case 2:
      break;
    default:
  }
}
// 刷新
const handleRefresh = () => {
  currentSearchText.value = "";
  queryParams.value = {
    "searchValue": "",
    "pageNum": 1,
    "pageSize": 10,
    "listWhere": "0",
    "columnCondi": ""
  };
  // 关闭右侧面板
  if (showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }
  isAddMode.value = false;
  getList();
};
const tabRightList = ref([
  {
    name: "编辑",
    value: "0",
  },
  {
    name: "申购单",
    value: "1",
  }

]);
// 子标签切换
const changeActiveRightTab = (tab) => {
  activeRightTab.value = tab;
};
//类型下拉
const onChangehcType = (e)=>{
  console.log(e);
}
// 生命周期钩子
onMounted(() => {
  getList();
  getOptions()
});
</script>

<style lang="scss" scoped>
/* 可以根据需要添加自定义样式 */
.app-container {
  padding: 10px;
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
    .right-contents{
      background:#FFFFFF;
      flex: 1;
      display: flex;
      flex-direction: column;
      border-radius: 10px;
      box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
      4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
      -4px -4px 10px 0px rgba(59, 68, 81, 0.5),
      6px 6px 10px 0px rgba(0, 0, 0, 0.5);
      padding: 15px;
      overflow: auto;
      color:#000000;
      &::-webkit-scrollbar {
        display: none; /* 隐藏滚动条 */
        width: 0 !important; /* 确保没有滚动条宽度 */
      }

      /* 隐藏 Firefox 浏览器的滚动条 */
      scrollbar-width: none; /* Firefox */

      /* 隐藏 IE/Edge 浏览器的滚动条 */
      -ms-overflow-style: none; /* IE and Edge */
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


/* 梯形面包屑样式 */
.trapezoid-breadcrumb {
  margin-left: 100px;
  display: flex;
  justify-content: center;
  align-items: center;
  align-content: center;

  .breadcrumb-item {
    width: 125px;
    height: 38px;
    cursor: pointer;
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
      filter: drop-shadow(-1px -3px 4px rgba(108, 255, 228, 0.25));
      color: #39cbdf;
    }
  }
}
/*表单输入框前加icon*/
.inputicon{
  display: flex;
  justify-content:space-between;
  width:100%;
  img{
    margin-right:25px;
    width: 30px;
    height: 30px;

  }
  el-input{
    width: auto;
    flex:1
  }
}
//表格字体高亮
.texthight{
  color:blueviolet;
}
/*form表单两个flex*/
.inputflex{
  display:  flex;
  width: 100%;
  justify-content: space-between;
  .el-select,.el-input-number{
    width: 45% !important;
  }
}
:deep(.el-input-number){
  height: 32px !important;
}
.text-primary{
  color:blueviolet;
}
.box-card{
  background:#FFFFFF !important;
  color:#000000;
}
/* 指定项目弹出框样式 */
.xm-select-wrapper {
  .xm-select-header {
    position: sticky;
    top: 0;
    z-index: 1;
    background: var(--el-bg-color-overlay, #1d1e2f);
    padding-bottom: 8px;
    border-bottom: 1px solid var(--el-border-color-lighter, rgba(255,255,255,0.08));
    margin-bottom: 4px;
  }
  .xm-select-all-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 6px;
    padding: 0 2px;
  }
  .xm-count {
    font-size: 12px;
    color: var(--el-color-primary, #409eff);
  }
  .xm-select-list {
    max-height: 260px;
    overflow-y: auto;
    padding: 4px 0;

    &::-webkit-scrollbar {
      width: 5px;
    }
    &::-webkit-scrollbar-thumb {
      background: rgba(255,255,255,0.15);
      border-radius: 3px;
    }
    &::-webkit-scrollbar-track {
      background: transparent;
    }

    .el-checkbox {
      display: flex;
      align-items: center;
      padding: 5px 8px;
      margin: 0;
      border-radius: 4px;
      transition: background 0.2s;

      &:hover {
        background: rgba(255,255,255,0.05);
      }
      .el-checkbox__label {
        flex: 1;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 13px;
      }
    }
  }
}
</style>
