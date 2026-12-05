<template>
  <div class="app-container">
    <!--添加一个隐藏的打印区域-->
    <div id="printContainer" style="display: none"></div>
    <div class="header-style mt5">
      <div class="inner-card">
        <div class="icon-container">
          <!-- 新增按钮 -->
          <div class="icon-item" @click="handleAdd()" title="新增">
            <img src="@/assets/left_icons/add.svg" alt="Add" />
          </div>
          <!-- 保存按钮（仅在右侧面板打开时可用） -->
          <div class="icon-item" title="保存" @click="handleSave()">
            <img src="@/assets/left_icons/file.svg" alt="file" />
          </div>
          <!-- 刷新按钮 -->
          <div class="icon-item" @click="handleRefresh()" title="刷新">
            <img src="@/assets/header_icons/refresh.svg" alt="refresh" />
          </div>
          <!-- 删除按钮 -->
          <div class="icon-item" @click="handeleDelete()" title="删除">
            <img src="@/assets/left_icons/delete.svg" alt="delete" />
          </div>

          <!-- 导出 -->

          <div class="icon-item" title="导出" @click="handleExport">
            <img src="@/assets/header_icons/export.svg" alt="导出" title="导出" />
          </div>

          <!-- 打印 -->
          <div class="icon-item" @click="handlePrint()" title="打印">
            <img src="@/assets/header_icons/print.svg" alt="Add" title="打印" />
          </div>
          <!-- 导入 -->
          <div class="icon-item" @click="handleImport()" title="导入">
            <img src="@/assets/header_icons/import.svg" alt="Add" title="导入" />
          </div>

          <!-- 导入模版 -->
          <div class="icon-item" @click="handleImportTemplate()" title="导入模版">
            <img src="@/assets/header_icons/approve.svg" alt="Add" title="导入模版" />
          </div>
        </div>
      </div>

      <div class="examination-standard-tabs">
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

      <!-- 搜索区域 -->
      <div class="search">
        <el-input
          v-model="queryParams.searchValue"
          style="width: 200px; margin-left: 8px"
          clearable
          @input="handleSearch()"
        >
          <template #prefix>
            <el-icon class="search-icon">
              <search />
            </el-icon>
          </template>
        </el-input>
      </div>
    </div>

    <!-- 使用栅栏布局组件 -->
    <GridLayout
      ref="gridLayoutRef"
      v-model:showRightPanel="showRightPanel"
      :showGridIcon="showGridIcon"
      :defaultRightPanelWidth="33"
      :minRightPanelWidth="25"
      :maxRightPanelWidth="80"
      storageKey="pqrRightPanelWidth"
      @panel-toggle="handlePanelToggle"
    >
      <!-- 左侧面板内容 -->
      <template #left-panel>
        <!--tab切换-->

        <!-- 自定义表格 -->
        <div class="table-container">
          <CustomTable
            ref="customTableRef"
            :data="tableData"
            :columns="tableColumns"
            :loading="loading"
            height="100%"
            :showSelection="false"

            :showSearchIcons="true"
            :showTotalCount="false"
            :row-key="'rowId'"
            @column-change="handleColumnChange"
            @row-click="handleRowClick"
            @cell-update="handleCellUpdate"
          >
            <!--附件列-->
            <template #attachmentList="{ row }">
              <div class="attachment-cell">
                <template v-if="row.attachmentList && row.attachmentList.length">
                  <div
                    v-for="(file, idx) in row.attachmentList"
                    :key="idx"
                    class="attachment-item"
                  >
                    <span class="file-link" @click.stop="previewFile(file)">
                      📎 {{ file.name }}
                    </span>
                  </div>
                </template>
                <span v-else class="no-attachment">-</span>
              </div>
            </template>
          </CustomTable>
        </div>
      </template>

      <!-- 右侧面板内容 -->
      <template #right-panel>
        <div class="right-content" ref="rightPanelRef">
          <!-- 国标表单 -->
          <div v-if="activeTab === '国标' || activeTab === '美标'">
            <el-form
              ref="detailFormref"
              :model="form"
              :rules="rules"
              label-width="140px"
              style="font-size: 13px; width: 100%"
            >
              <el-form-item label="评定编号:" prop="wpqrNo">
<!--                <el-input
                  placeholder="请输入评定编号"
                  v-model="form.wpqrNo"
                  @input="onFormChange"
                />-->
                <el-autocomplete
                  v-model="form.wpqrNo"
                  placeholder="请输入评定编号"
                  clearable
                  popper-class="pqr-form-select-popper"
                  :fetch-suggestions="queryWpqrNoSuggestions"
                  :trigger-on-focus="true"
                  @select="handleWpqrNoSelect"
                  @change="onFormChange"
                />
              </el-form-item>
              <el-form-item label="母材:" prop="basicMetal" style="margin-top: 17px">
                <el-autocomplete
                  v-model="form.basicMetal"
                  placeholder="请选择母材"
                  clearable
                  popper-class="pqr-form-select-popper"
                  :fetch-suggestions="queryMcListSuggestions"
                  :trigger-on-focus="true"
                  @select="item => weldMaterialChange(item.value, 'groupNo')"
                  @change="val => weldMaterialChange(val, 'groupNo')"
                />
              </el-form-item>

              <el-form-item label="母材组别:" prop="groupNo" style="margin-top: 17px">
                <el-input
                  placeholder="请输入母材组别"
                  v-model="form.groupNo"
                  @input="onFormChange"
                />
              </el-form-item>

              <el-form-item label="规格:" prop="mtSize" style="margin-top: 17px">
                <el-autocomplete
                  v-model="form.mtSize"
                  placeholder="请选择规格"
                  clearable
                  popper-class="pqr-form-select-popper"
                  :fetch-suggestions="queryGuigeSuggestions"
                  :trigger-on-focus="true"
                  @change="onFormChange"
                />
                <!-- <el-input
                  placeholder="请输入规格"
                  v-model="form.size"
                  @input="onFormChange"
                /> -->
              </el-form-item>
              <el-form-item label="焊接方法:" prop="weldProc" style="margin-top: 17px">
                <el-select
                  v-model="form.weldProcList"
                  placeholder="请选择焊接方法"
                  filterable
                  clearable
                  allow-create
                  multiple
                  @change="onFormChange"
                >
                  <el-option
                    v-for="item in selectListAll.hjffList"
                    :key="item"
                    :label="item"
                    :value="item"
                  />
                </el-select>
              </el-form-item>
              <el-form-item
                label="焊接材料:"
                prop="weldMaterial"
                style="margin-top: 17px"
              >
                <!-- @change="onFormChange" -->
                <el-autocomplete
                  v-model="form.weldMaterial"
                  placeholder="请选择焊接材料"
                  clearable
                  popper-class="pqr-form-select-popper"
                  :fetch-suggestions="queryHcListSuggestions"
                  :trigger-on-focus="true"
                  @select="item => weldMaterialChange(item.value, 'hcType')"
                  @change="val => weldMaterialChange(val, 'hcType')"
                />
              </el-form-item>

              <el-form-item label="焊材组别:" prop="hcType" style="margin-top: 17px">
                <el-input
                  placeholder="请输入焊材组别"
                  v-model="form.hcType"
                  @input="onFormChange"
                />
              </el-form-item>

              <el-form-item label="接头形式:" prop="jtType" style="margin-top: 17px">
                <el-autocomplete
                  v-model="form.jtType"
                  placeholder="请选择接头形式"
                  clearable
                  popper-class="pqr-form-select-popper"
                  :fetch-suggestions="queryJtlxSuggestions"
                  :trigger-on-focus="true"
                  @change="onFormChange"
                />
              </el-form-item>
              <!-- prop="basicMetalRange" -->
              <el-form-item label="母材厚度范围:" style="margin-top: 17px">
                <el-input
                  placeholder="请输入母材厚度范围"
                  v-model="form.basicMetalRange"
                  @input="onFormChange"
                />
              </el-form-item>

              <el-form-item label="管径范围:" style="margin-top: 17px">
                <el-input
                  placeholder="请输入管径范围"
                  v-model="form.diaRange"
                  @input="onFormChange"
                />
              </el-form-item>
              <!-- prop="weldMetalRange" -->
              <el-form-item label="接头金属范围:" style="margin-top: 17px">
                <el-input
                  placeholder="请输入接头金属范围"
                  v-model="form.weldMetalRange"
                  @input="onFormChange"
                />
              </el-form-item>
              <el-form-item label="冲击:" prop="impact" style="margin-top: 17px">
                <el-autocomplete
                  v-model="form.impact"
                  placeholder="请选择冲击"
                  clearable
                  popper-class="pqr-form-select-popper"
                  :fetch-suggestions="queryCjSuggestions"
                  :trigger-on-focus="true"
                  @change="onFormChange"
                />
              </el-form-item>
              <el-form-item label="热处理:" prop="heating" style="margin-top: 17px">
                <el-autocomplete
                  v-model="form.heating"
                  placeholder="请选择热处理"
                  clearable
                  popper-class="pqr-form-select-popper"
                  :fetch-suggestions="queryRclSuggestions"
                  :trigger-on-focus="true"
                  @change="onFormChange"
                />
              </el-form-item>
              <el-form-item label="预热:" prop="preheatTemp" style="margin-top: 17px">
                <el-autocomplete
                  v-model="form.preheatTemp"
                  placeholder="请选择热处理"
                  clearable
                  popper-class="pqr-form-select-popper"
                  :fetch-suggestions="queryYrSuggestions"
                  :trigger-on-focus="true"
                  @change="onFormChange"
                />
              </el-form-item>

              <el-form-item label="层间温度:" style="margin-top: 17px">
                <el-input
                  placeholder="请输入层间温度"
                  v-model="form.interpassTemperature"
                  @input="onFormChange"
                />
              </el-form-item>
              <el-form-item label="附件:" prop="attachmentList" style="margin-top: 17px">
                <el-button
                  size="small"
                  type="primary"
                  @click="handleUploadClick"
                  class="btn-style"
                >
                  选择文件
                </el-button>
                <span
                  style="
                    font-size: 12px;
                    color: rgba(255, 255, 255, 0.6);
                    margin-left: 10px;
                  "
                >
                  支持多选，可上传多个文件
                </span>

                <input
                  ref="fileInput"
                  type="file"
                  multiple
                  style="display: none"
                  @change="handleFileChange"
                />

                <div
                  v-if="form.attachmentList && form.attachmentList.length"
                  class="uploaded-files-list"
                >
                  <div
                    v-for="(file, index) in form.attachmentList"
                    :key="index"
                    class="uploaded-file-item"
                  >
                    <span
                      class="file-name-preview"
                      @click="previewFile(file)"
                      :title="file.name"
                    >
                      📎 {{ file.name }}
                    </span>
                    <span class="file-size">{{ file.size }}</span>
                    <el-button
                      type="text"
                      size="small"
                      @click="removeFile(index)"
                      style="color: #f56c6c; padding: 0"
                    >
                      删除
                    </el-button>
                  </div>
                </div>
              </el-form-item>
              <el-form-item label="备注:" prop="remark" style="margin-top: 17px">
                <el-input
                  placeholder="请输入备注"
                  v-model="form.remark"
                  @input="onFormChange"
                />
              </el-form-item>

              <el-form-item label="热输入:" prop="hotInput" style="margin-top: 17px">
                <el-input
                  placeholder="请输入热输入"
                  v-model="form.hotInput"
                  @input="onFormChange"
                />
              </el-form-item>

              <el-form-item label="焊接位置:" style="margin-top: 17px">
                <el-autocomplete
                  v-model="form.pstFw"
                  placeholder="请选择焊接位置"
                  clearable
                  popper-class="pqr-form-select-popper"
                  :fetch-suggestions="queryHjwzSuggestions"
                  :trigger-on-focus="true"
                  @change="onFormChange"
                />
              </el-form-item>

              <el-form-item
                label="AI审核:"
                prop="aiCheck"
                style="margin-top: 17px"
                v-if="activeTab === '美标'"
              >
                <el-input
                  placeholder="请输入AI审核"
                  v-model="form.aiCheck"
                  @input="onFormChange"
                />
              </el-form-item>
            </el-form>
          </div>

          <!-- 欧标/船标表单 -->
          <div v-else>
            <el-form
              ref="detailFormref"
              :model="form"
              :rules="rules"
              label-width="120px"
              style="font-size: 13px; width: 100%"
              label-position="left"
            >
              <el-form-item label="评定编号:" prop="wpqrNo">
                <el-input
                  placeholder="请输入评定编号"
                  v-model="form.wpqrNo"
                  @input="onFormChange"
                />
              </el-form-item>

              <el-form-item label="母材:" prop="basicMetal" style="margin-top: 17px">
                <el-autocomplete
                  v-model="form.basicMetal"
                  placeholder="请选择母材"
                  clearable
                  popper-class="pqr-form-select-popper"
                  :fetch-suggestions="queryMcListOMCSuggestions"
                  :trigger-on-focus="true"
                  @change="onFormChange"
                />
              </el-form-item>
              <el-form-item label="尺寸:" prop="size" style="margin-top: 17px">
                <el-input
                  placeholder="请输入尺寸"
                  v-model="form.size"
                  @input="onFormChange"
                />
              </el-form-item>
              <el-form-item label="焊接方法:" prop="weldProc" style="margin-top: 17px">
                <el-select
                  v-model="form.weldProcList"
                  placeholder="请选择焊接方法"
                  filterable
                  clearable
                  allow-create
                  multiple
                  @change="onFormChange"
                >
                  <el-option
                    v-for="item in selectList"
                    :key="item"
                    :label="item"
                    :value="item"
                  />
                </el-select>
              </el-form-item>
              <el-form-item label="管径范围:" style="margin-top: 17px">
                <el-input
                  placeholder="请输入管径范围"
                  v-model="form.diaRange"
                  @input="onFormChange"
                />
              </el-form-item>
              <el-form-item
                label="填充金属类别:"
                prop="fillerType"
                style="margin-top: 17px"
              >
                <el-input
                  placeholder="请输入填充金属类别"
                  v-model="form.fillerType"
                  @input="onFormChange"
                />
              </el-form-item>
              <el-form-item label="接头类型:" prop="jtType" style="margin-top: 17px">
                <el-input
                  placeholder="请输入接头类型"
                  v-model="form.jtType"
                  @input="onFormChange"
                />
              </el-form-item>
              <el-form-item label="覆盖范围:" prop="fgSize" style="margin-top: 17px">
                <el-input
                  placeholder="请输入覆盖范围"
                  v-model="form.fgSize"
                  @input="onFormChange"
                />
              </el-form-item>
              <el-form-item label="热处理:" prop="heating" style="margin-top: 17px">
                <el-input
                  placeholder="请输入热处理"
                  v-model="form.heating"
                  @input="onFormChange"
                />
              </el-form-item>
              <el-form-item label="冲击:" prop="impact" style="margin-top: 17px">
                <el-input
                  placeholder="请输入冲击"
                  v-model="form.impact"
                  @input="onFormChange"
                />
              </el-form-item>

              <el-form-item
                label="船级社:"
                style="margin-top: 17px"
                v-if="activeTab === '船标'"
              >
                <el-autocomplete
                  v-model="form.classSociety"
                  placeholder="请选择船级社"
                  clearable
                  popper-class="pqr-form-select-popper"
                  :fetch-suggestions="queryCjsSuggestions"
                  :trigger-on-focus="true"
                  @change="onFormChange"
                />
              </el-form-item>
            </el-form>
          </div>
        </div>
      </template>
    </GridLayout>
    <!-- 进度条 -->
    <ProgressBar ref="progressBar" />
  </div>
</template>

<script setup>
// 引入进度条组件
import ProgressBar from "@/components/ProgressBar/index.vue"
import CustomTable from "@/components/CustomTableE/index.vue"
import GridLayout from "@/components/GridLayout/index.vue"
import * as XLSX from "xlsx"

const { proxy } = getCurrentInstance()

// 当前搜索文本
const currentSearchText = ref("")
import { h, ref, onMounted, nextTick } from "vue"
import { ElMessage, ElMessageBox } from "element-plus"

// 引入接口
import request from "@/utils/request"
import { Test_G01_post } from "@/api/GYHJZC003/test.js"
import {
  PQR_G01_post,
  PQR_G02_post,
  PQR_G03_post,
  PQR_G04_post,
  PQR_G05_get,
  PQR_G06_get,
  PQR_G09_get,
  PQR_G07_post,
} from "@/api/GYHJZC001/index.js"
import { mergeColumns } from "@/utils/columnUtil"
import { blobValidate } from "@/utils/ruoyi"
import { f } from "vuedraggable/dist/vuedraggable.common"
// 引入进度条组件
const open = ref(false)
const loading = ref(false)
const ids = ref([])
const total = ref(0)
const title = ref("")
const fileInput = ref(null)

// 组件引用
const progressBar = ref(null)
const customTableRef = ref(null)
const gridLayoutRef = ref(null)
const detailFormref = ref(null)
const selectListAll = ref({
  guigeList: [], //规格
  hjffList: [], //焊接方法
  hcList: [], //焊材
  jtlxList: [], //接头类型
  cjList: [], //冲击
  rclList: [], //热处理
  yrList: [], //预热
  mcListOMC: [],

  hjwzList: [], //焊接位置

  mcList: [], //母材

  cjsList: [], //船级社
})

const isAddMode = ref(false)
const showRightPanel = ref(false)
const showGridIcon = ref(true)
const currentRowIndex = ref(-1)
const isLoading = ref(false)
const hasMoreData = ref(true)
const activeTab = ref("国标")
const tabList = ref([
  {
    name: "国标",
    value: "国标",
  },
  {
    name: "美标",
    value: "美标",
  },

  {
    name: "欧标",
    value: "欧标",
  },
  {
    name: "船标",
    value: "船标",
  },
])
/*
 * 获取下拉数据
 * */
// ==================== 下拉选项数据声明 ====================
// 公共下拉接口
const selectList = ref([])
/** 母材下拉选项 */
const basicMetalOptions = ref([])
/** 焊接方法下拉选项 */
const weldProcOptions = ref([])
/** 焊接材料下拉选项 */
const weldMaterialOptions = ref([])
// 母材组别
const basematerialGroupList = ref([])
/** 接头形式下拉选项 */
const jtTypeOptions = ref([])
/**
 * 获取下拉框数据接口
 * @param {string} dictType - 字典类型
 * @returns {Promise} 返回下拉选项数据
 */
/**
 * 获取下拉分类数据
 */
async function loadASMEClassification() {
  const res = await Test_G01_post()
  basematerialGroupList.value = res.data.fieldData?.["母材组别"]
  weldProcOptions.value = res.data.fieldData?.["焊接方法"] ?? []
  basicMetalOptions.value = res.data.fieldData?.["母材类型"] ?? []
  jtTypeOptions.value = res.data.fieldData?.["接头形式"] ?? []
  weldMaterialOptions.value = res.data.fieldData?.["焊接材料"] ?? []
}

//选择pqr复制
const wwpqrNoChange = (e)=>{
  let copedata = tableData.value.find((item) => item.wpqrNo === e)
  if(copedata){
    form.value = { ...copedata,wpqrId:null }
  }

}

const filterStringSuggestions = (source, queryString) => {
  const keyword = String(queryString ?? "")
    .trim()
    .toLowerCase()
  return (Array.isArray(source) ? source : [])
    .map(item => String(item ?? "").trim())
    .filter(Boolean)
    .filter(item => !keyword || item.toLowerCase().includes(keyword))
    .map(value => ({ value }))
}

const queryWpqrNoSuggestions = (queryString, cb) => {
  const keyword = String(queryString ?? "")
    .trim()
    .toLowerCase()
  cb(
    tableData.value
      .map(item => item.wpqrNo)
      .filter(Boolean)
      .filter(item => !keyword || String(item).toLowerCase().includes(keyword))
      .map(value => ({ value: String(value) })),
  )
}

const handleWpqrNoSelect = item => {
  wwpqrNoChange(item?.value)
}

const queryMcListSuggestions = (queryString, cb) => {
  const keyword = String(queryString ?? "")
    .trim()
    .toLowerCase()
  cb(
    selectListAll.value.mcList
      .filter(item => {
        const text = `${item.name ?? ""} ${item.basicMetal ?? ""}`.toLowerCase()
        return !keyword || text.includes(keyword)
      })
      .map(item => ({ value: item.basicMetal })),
  )
}

const queryHcListSuggestions = (queryString, cb) => {
  const keyword = String(queryString ?? "")
    .trim()
    .toLowerCase()
  cb(
    selectListAll.value.hcList
      .filter(item => {
        const text = `${item.name ?? ""} ${item.weldMaterial ?? ""}`.toLowerCase()
        return !keyword || text.includes(keyword)
      })
      .map(item => ({ value: item.weldMaterial })),
  )
}

const queryGuigeSuggestions = (queryString, cb) => {
  cb(filterStringSuggestions(selectListAll.value.guigeList, queryString))
}
const queryJtlxSuggestions = (queryString, cb) => {
  cb(filterStringSuggestions(selectListAll.value.jtlxList, queryString))
}
const queryCjSuggestions = (queryString, cb) => {
  cb(filterStringSuggestions(selectListAll.value.cjList, queryString))
}
const queryRclSuggestions = (queryString, cb) => {
  cb(filterStringSuggestions(selectListAll.value.rclList, queryString))
}
const queryYrSuggestions = (queryString, cb) => {
  cb(filterStringSuggestions(selectListAll.value.yrList, queryString))
}
const queryHjwzSuggestions = (queryString, cb) => {
  cb(filterStringSuggestions(selectListAll.value.hjwzList, queryString))
}
const queryMcListOMCSuggestions = (queryString, cb) => {
  cb(filterStringSuggestions(selectListAll.value.mcListOMC, queryString))
}
const queryCjsSuggestions = (queryString, cb) => {
  cb(filterStringSuggestions(selectListAll.value.cjsList, queryString))
}

/** 点击切换tab页 */
const changeActiveTab = async tab => {
  activeTab.value = tab
  queryParams.value.pageNum = 1
  const currentTabName =
    tabList.value.find(tab => tab.value === activeTab.value)?.name || "数据"
  queryParams.value.type = currentTabName
  // 在这里根据切换页修改表格绑定
  if (tab === "国标") {
    // 此处为国标的绑定列，默认为这个
    let list = [
      {
        columnCode: "wpqrNo",
        columnName: "评定编号",
        columnWidth: 200,
        filterable: true,
      },
      {
        columnCode: "basicMetal",
        columnName: "母材",
        columnWidth: 170,
        filterable: true,
      },
      {
        columnCode: "mtSize",
        columnName: "规格",
        columnWidth: 170,
        filterable: true,
      },
      {
        columnCode: "weldProc",
        columnName: "焊接方法",
        columnWidth: 200,
        filterable: true,
      },
      {
        columnCode: "weldMaterial",
        columnName: "焊接材料",
        columnWidth: 180,
        filterable: true,
      },
      {
        columnCode: "jtType",
        columnName: "接头形式",
        columnWidth: 160,
        filterable: true,
      },
      {
        columnCode: "basicMetalRange",
        columnName: "母材厚度范围",
        columnWidth: 180,
        filterable: true,
      },
      {
        columnCode: "weldMetalRange",
        columnName: "接头金属范围",
        columnWidth: 180,
        filterable: true,
      },
      {
        columnCode: "impact",
        columnName: "冲击",
        columnWidth: 180,
        filterable: true,
      },
      {
        columnCode: "heating",
        columnName: "热处理",
        columnWidth: 180,
        filterable: true,
      },
      {
        columnCode: "preheatTemp",
        columnName: "预热",
        columnWidth: 120,
        filterable: true,
      },
      {
        columnCode: "attachmentList",
        columnName: "附件",
        columnWidth: 200,
        filterable: true,
      },
      {
        columnCode: "remark",
        columnName: "备注",
        columnWidth: 200,
        filterable: true,
      },
    ]
    let params = {
      billName: "pqr-国标",
    }
    let res = await PQR_G09_get(params)

    tableColumns.value = mergeColumns(res.data, list)
  } else if (tab === "美标") {
    // 此处为美标及ASME的绑定列
    let list = [
      {
        columnCode: "wpqrNo",
        columnName: "评定编号",
        columnWidth: 200,
      },
      {
        columnCode: "basicMetal",
        columnName: "母材",
        columnWidth: 170,
      },
      {
        columnCode: "mtSize",
        columnName: "规格",
        columnWidth: 170,
      },
      {
        columnCode: "weldProc",
        columnName: "焊接方法",
        columnWidth: 200,
      },
      {
        columnCode: "weldMaterial",
        columnName: "焊接材料",
        columnWidth: 180,
      },
      {
        columnCode: "jtType",
        columnName: "接头形式",
        columnWidth: 160,
      },
      {
        columnCode: "basicMetalRange",
        columnName: "母材厚度范围",
        columnWidth: 180,
      },
      {
        columnCode: "weldMetalRange",
        columnName: "接头金属范围",
        columnWidth: 180,
      },
      {
        columnCode: "impact",
        columnName: "冲击",
        columnWidth: 180,
      },
      {
        columnCode: "heating",
        columnName: "热处理",
        columnWidth: 180,
      },
      {
        columnCode: "preheatTemp",
        columnName: "预热",
        columnWidth: 120,
      },
      {
        columnCode: "attachmentList",
        columnName: "附件",
        columnWidth: 200,
      },
      {
        columnCode: "remark",
        columnName: "备注",
        columnWidth: 200,
      },
      {
        columnCode: "aiCheck",
        columnName: "AI审核",
        columnWidth: 200,
      },
    ]
    let params = {
      billName: "pqr-美标",
    }
    let res = await PQR_G09_get(params)

    tableColumns.value = res.data
    console.log(
      res.data,
      "tableColumns.value,tableColumns.value,tableColumns.valuetableColumns.value",
    )

    // tableColumns.value = mergeColumns(res.data, list)
  } else {
    // 此处为欧标/船标绑定列
    let list = [
      {
        columnCode: "wpqrNo",
        columnName: "评定编号",
        columnWidth: 200,
      },
      {
        columnCode: "basicMetal",
        columnName: "母材",
        columnWidth: 170,
      },
      {
        columnCode: "size",
        columnName: "尺寸",
        columnWidth: 170,
      },
      {
        columnCode: "weldProc",
        columnName: "焊接方法",
        columnWidth: 180,
      },
      {
        columnCode: "fillerType",
        columnName: "填充金属类别",
        columnWidth: 180,
      },
      {
        columnCode: "jtType",
        columnName: "接头类型",
        columnWidth: 160,
      },
      {
        columnCode: "fgSize",
        columnName: "覆盖范围",
        columnWidth: 160,
      },
      {
        columnCode: "heating",
        columnName: "热处理",
        columnWidth: 180,
      },
      {
        columnCode: "impact",
        columnName: "冲击",
        columnWidth: 180,
      },
    ]

    let params = {
      billName: tab == 3 ? "pqr-欧标" : "pqr-船标",
    }
    let res = await PQR_G09_get(params)
    tableColumns.value = mergeColumns(res.data, list)
  }
  getList()
}

const form = ref({})

const queryParams = ref({
  type: "国标",
  listWhere: "0",
  pageNum: 1,
})
const tableData = ref([])
// 国标表格测试数据 (15行)
/*const tableData = ref([
  {
    rowId: "wpqrNo-2024-001",
    wpqrNo: "wpqrNo-2024-001",
    basicMetal: "Q235B",
    size: "δ=12mm",
    weldProc: "SMAW",
    weldMaterial: "E7015",
    jtType: "对接接头",
    basicMetalRange: "6-20mm",
    weldMetalRange: "6-20mm",
    impact: "-20℃, 47J",
    heating: "消应力热处理",
    preheatTemp: "≥100℃",
    attachmentList: [
      {
        name: '附件1.pdf',
        url: 'XXXXXXXX',
      },
      {
        name: '附件2.pdf',
        url: 'XXXXXXXX',
      }
    ],
    remark: "压力容器用"
  },
  {
    rowId: "wpqrNo-2024-002",
    wpqrNo: "wpqrNo-2024-002",
    basicMetal: "Q345R",
    size: "δ=20mm",
    weldProc: "GMAW",
    weldMaterial: "ER50-6",
    jtType: "角接头",
    basicMetalRange: "8-30mm",
    weldMetalRange: "8-30mm",
    impact: "-40℃, 34J",
    heating: "无",
    preheatTemp: "≥80℃",
    attachmentList: [
      {
        name: '附件1.pdf',
        url: 'XXXXXXXX',
      },
      {
        name: '附件2.pdf',
        url: 'XXXXXXXX',
      }
    ],
    remark: "低温容器用"
  },
  {
    rowId: "wpqrNo-2024-003",
    wpqrNo: "wpqrNo-2024-003",
    basicMetal: "304不锈钢",
    size: "δ=8mm",
    weldProc: "GTAW",
    weldMaterial: "ER308L",
    jtType: "对接接头",
    basicMetalRange: "3-16mm",
    weldMetalRange: "3-16mm",
    impact: "-196℃, 60J",
    heating: "固溶处理",
    preheatTemp: "无",
    attachmentList: [
      {
        name: '附件1.pdf',
        url: 'XXXXXXXX',
      },
      {
        name: '附件2.pdf',
        url: 'XXXXXXXX',
      }
    ],
    remark: "低温管道用"
  },
  {
    rowId: "wpqrNo-2024-004",
    wpqrNo: "wpqrNo-2024-004",
    basicMetal: "16MnDR",
    size: "δ=25mm",
    weldProc: "SAW",
    weldMaterial: "H10Mn2/SJ101",
    jtType: "对接接头",
    basicMetalRange: "10-40mm",
    weldMetalRange: "10-40mm",
    impact: "-40℃, 34J",
    heating: "消应力热处理",
    preheatTemp: "≥100℃",
    attachmentList: [
      {
        name: '附件1.pdf',
        url: 'XXXXXXXX',
      },
      {
        name: '附件2.pdf',
        url: 'XXXXXXXX',
      }
    ],
    remark: "低温储罐用"
  },
  {
    rowId: "wpqrNo-2024-005",
    wpqrNo: "wpqrNo-2024-005",
    basicMetal: "Q420C",
    size: "δ=16mm",
    weldProc: "SMAW",
    weldMaterial: "E8018-C3",
    jtType: "对接接头",
    basicMetalRange: "8-32mm",
    weldMetalRange: "8-32mm",
    impact: "-30℃, 54J",
    heating: "无",
    preheatTemp: "≥80℃",
    attachmentList: [
      {
        name: '附件1.pdf',
        url: 'XXXXXXXX',
      },
      {
        name: '附件2.pdf',
        url: 'XXXXXXXX',
      }
    ],
    remark: "桥梁结构用"
  },
  {
    rowId: "wpqrNo-2024-006",
    wpqrNo: "wpqrNo-2024-006",
    basicMetal: "铝合金6061",
    size: "δ=6mm",
    weldProc: "GMAW",
    weldMaterial: "ER5356",
    jtType: "角接头",
    basicMetalRange: "2-12mm",
    weldMetalRange: "2-12mm",
    impact: "-40℃, 30J",
    heating: "时效处理",
    preheatTemp: "无",
    attachmentList: [
      {
        name: '附件1.pdf',
        url: 'XXXXXXXX',
      },
      {
        name: '附件2.pdf',
        url: 'XXXXXXXX',
      }
    ],
    remark: "铝合金结构"
  },
  {
    rowId: "wpqrNo-2024-007",
    wpqrNo: "wpqrNo-2024-007",
    basicMetal: "15CrMo",
    size: "δ=14mm",
    weldProc: "GTAW+SMAW",
    weldMaterial: "ER55-B2/R307",
    jtType: "对接接头",
    basicMetalRange: "6-25mm",
    weldMetalRange: "6-25mm",
    impact: "常温, 80J",
    heating: "焊后热处理",
    preheatTemp: "≥150℃",
    attachmentList: [
      {
        name: '附件1.pdf',
        url: 'XXXXXXXX',
      },
      {
        name: '附件2.pdf',
        url: 'XXXXXXXX',
      }
    ],
    remark: "高温管道用"
  },
  {
    rowId: "wpqrNo-2024-008",
    wpqrNo: "wpqrNo-2024-008",
    basicMetal: "钛合金TC4",
    size: "δ=4mm",
    weldProc: "GTAW",
    weldMaterial: "ERTi-2",
    jtType: "对接接头",
    basicMetalRange: "1-8mm",
    weldMetalRange: "1-8mm",
    impact: "室温, 50J",
    heating: "真空退火",
    preheatTemp: "无",
    attachmentList: [
      {
        name: '附件1.pdf',
        url: 'XXXXXXXX',
      },
      {
        name: '附件2.pdf',
        url: 'XXXXXXXX',
      }
    ],
    remark: "航空航天用"
  },
  {
    rowId: "wpqrNo-2024-009",
    wpqrNo: "wpqrNo-2024-009",
    basicMetal: "Q235B",
    size: "δ=10mm",
    weldProc: "FCAW",
    weldMaterial: "E71T-1",
    jtType: "T型接头",
    basicMetalRange: "6-20mm",
    weldMetalRange: "6-20mm",
    impact: "-20℃, 47J",
    heating: "无",
    preheatTemp: "≥60℃",
    attachmentList: [
      {
        name: '附件1.pdf',
        url: 'XXXXXXXX',
      },
      {
        name: '附件2.pdf',
        url: 'XXXXXXXX',
      }
    ],
    remark: "钢结构用"
  },
  {
    rowId: "wpqrNo-2024-010",
    wpqrNo: "wpqrNo-2024-010",
    basicMetal: "Q345D",
    size: "δ=18mm",
    weldProc: "SMAW",
    weldMaterial: "E5016-G",
    jtType: "对接接头",
    basicMetalRange: "8-30mm",
    weldMetalRange: "8-30mm",
    impact: "-40℃, 47J",
    heating: "消应力热处理",
    preheatTemp: "≥80℃",
    attachmentList: [
      {
        name: '附件1.pdf',
        url: 'XXXXXXXX',
      },
      {
        name: '附件2.pdf',
        url: 'XXXXXXXX',
      }
    ],
    remark: "海洋平台用"
  },
  {
    rowId: "wpqrNo-2024-011",
    wpqrNo: "wpqrNo-2024-011",
    basicMetal: "316L不锈钢",
    size: "δ=10mm",
    weldProc: "GTAW",
    weldMaterial: "ER316L",
    jtType: "对接接头",
    basicMetalRange: "3-20mm",
    weldMetalRange: "3-20mm",
    impact: "-196℃, 60J",
    heating: "固溶处理",
    preheatTemp: "无",
    attachmentList: [
      {
        name: '附件1.pdf',
        url: 'XXXXXXXX',
      },
      {
        name: '附件2.pdf',
        url: 'XXXXXXXX',
      }
    ],
    remark: "化工管道用"
  },
  {
    rowId: "wpqrNo-2024-012",
    wpqrNo: "wpqrNo-2024-012",
    basicMetal: "Q355B",
    size: "δ=22mm",
    weldProc: "SAW",
    weldMaterial: "H08MnA/SJ101",
    jtType: "对接接头",
    basicMetalRange: "10-40mm",
    weldMetalRange: "10-40mm",
    impact: "0℃, 54J",
    heating: "无",
    preheatTemp: "≥60℃",
    attachmentList: [
      {
        name: '附件1.pdf',
        url: 'XXXXXXXX',
      },
      {
        name: '附件2.pdf',
        url: 'XXXXXXXX',
      }
    ],
    remark: "建筑钢结构"
  },
  {
    rowId: "wpqrNo-2024-013",
    wpqrNo: "wpqrNo-2024-013",
    basicMetal: "2205双相钢",
    size: "δ=12mm",
    weldProc: "GTAW+SMAW",
    weldMaterial: "ER2209/E2209-16",
    jtType: "对接接头",
    basicMetalRange: "4-25mm",
    weldMetalRange: "4-25mm",
    impact: "-40℃, 60J",
    heating: "无",
    preheatTemp: "≥50℃",
    attachmentList: [
      {
        name: '附件1.pdf',
        url: 'XXXXXXXX',
      },
      {
        name: '附件2.pdf',
        url: 'XXXXXXXX',
      }
    ],
    remark: "海洋工程用"
  },
  {
    rowId: "wpqrNo-2024-014",
    wpqrNo: "wpqrNo-2024-014",
    basicMetal: "09MnNiDR",
    size: "δ=30mm",
    weldProc: "SMAW",
    weldMaterial: "W707Ni",
    jtType: "对接接头",
    basicMetalRange: "12-50mm",
    weldMetalRange: "12-50mm",
    impact: "-70℃, 34J",
    heating: "消应力热处理",
    preheatTemp: "≥100℃",
    attachmentList: [
      {
        name: '附件1.pdf',
        url: 'XXXXXXXX',
      },
      {
        name: '附件2.pdf',
        url: 'XXXXXXXX',
      }
    ],
    remark: "低温压力容器"
  },
  {
    rowId: "wpqrNo-2024-015",
    wpqrNo: "wpqrNo-2024-015",
    basicMetal: "铜合金",
    size: "δ=8mm",
    weldProc: "GTAW",
    weldMaterial: "ERCuSi-A",
    jtType: "对接接头",
    basicMetalRange: "3-15mm",
    weldMetalRange: "3-15mm",
    impact: "室温, 40J",
    heating: "退火处理",
    preheatTemp: "≥150℃",
    attachmentList: [
      {
        name: '附件1.pdf',
        url: 'XXXXXXXX',
      },
      {
        name: '附件2.pdf',
        url: 'XXXXXXXX',
      }
    ],
    remark: "导电结构用"
  }
]);*/

// 表格列配置（默认国标)
const tableColumns = ref([])

/** 查询列表 */
function getList() {
  loading.value = true
  // listNotice(queryParams.value).then((response) => {
  //   tableData.value = response.rows;
  //   total.value = response.total;
  //   loading.value = false;
  // });
  // 暂时使用本地数据模拟
  PQR_G01_post(queryParams.value).then(response => {
    const data = response.data
    const processedData = (data || []).map((item, index) => ({
      ...item,
      id: item.pqrId,
    }))

    if (queryParams.value.pageNum > 1) {
      tableData.value = [...processedData]
    } else {
      tableData.value = processedData
    }
    total.value = tableData.value.length
    loading.value = false
  })
}

/** 新增按钮操作 */
const handleAdd = async () => {
  // 检查是否有未保存的修改
  const canContinue = await showSaveConfirm()
  if (!canContinue) return
  // 在选中行数据后面增加一行
  // 获取当前选中的行索引
  let targetIndex = currentRowIndex.value
  // 如果没有任何的选中行，在表格末尾追加
  if (targetIndex === -1 || targetIndex === undefined) {
    targetIndex = tableData.value.length - 1
  }
  // 创建新行的唯一标识
  const newRowId = `new_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  // 根据当前激活的tab页创建空数据行
  let newRow = { rowId: newRowId }
  if (activeTab.value === "国标") {
    // 国标字段
    newRow = {
      rowId: newRowId,
      wpqrNo: "",
      basicMetal: "",
      size: "",
      weldProc: "",
      weldMaterial: "",
      jtType: "",
      basicMetalRange: "",
      weldMetalRange: "",
      impact: "",
      heating: "",
      preheatTemp: "",
      attachmentList: "",
      remark: "",
    }
  } else if (activeTab.value === "美标") {
    // 美标/ASME字段
    newRow = {
      rowId: newRowId,
      wpqrNo: "",
      groupNo: "",
      weldProc: "",
      fillerType: "",
      jtType: "",
      basicMetalRange: "",
      pstFw: "",
      heating: "",
      impact: "",
      preheatTemp: "",
      aiCheck: "",
    }
  } else {
    // 欧标/船标字段
    newRow = {
      rowId: newRowId,
      wpqrNo: "",
      basicMetal: "",
      size: "",
      weldProc: "",
      fillerType: "",
      jtType: "",
      fgSize: "",
      heating: "",
      impact: "",
    }
  }
  console.log("targetIndex", targetIndex)
  // 在选中行后面插入新行
  // tableData.value.splice(targetIndex + 1, 0, newRow)
  // 选中新增的行
  customTableRef.value.setCurrentRow(newRow)
  currentRowIndex.value = targetIndex + 1
  form.value = { ...newRow }
  //打开右侧弹窗
  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }
}

/** 保存按钮操作 */
const handleSave = async () => {
  if (form.value) {
    try {
      form.value.wpqrBz = activeTab.value
      const res = await PQR_G02_post([form.value])
      if (res.code === 200) {
        ElMessage.success(res.msg)
        form.value.wpqrId = res.data
        getList()
      }
    } catch (error) {
      ElMessage.error("请完善表单信息")
      return false
    }
  }
}

/** 删除按钮操作 */
const handeleDelete = () => {
  // 首先确定是否有选中的行
  if (form.value && Object.keys(form.value).length > 0) {
    ElMessageBox.confirm("确认删除pqrNo编号为" + form.value.wpqrNo + "的数据？", "提示", {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning",
    })
      .then(() => {
        // 删除逻辑

        const index = tableData.value.findIndex(item => item.wpqrId === form.value.wpqrId)

        if (index !== -1) {
          PQR_G03_post({ ids: tableData.value[index].wpqrId }).then(response => {
            if (response.code === 200) {
              tableData.value.splice(index, 1)
              ElMessage.success("删除成功")
              form.value = {}
            }
          })
        }
      })
      .catch(() => {
        console.log("取消删除")
      })
  } else {
    ElMessage.warning("请选择要删除的行数据！")
  }
}

async function clearDetailFormValidation() {
  await nextTick()
  detailFormref.value?.clearValidate?.()
}

function restoreFormFromTableRow() {
  if (isAddMode.value) {
    form.value = {}
    isFormModified.value = false
    return
  }

  const row = tableData.value[currentRowIndex.value]
  if (row) {
    form.value = JSON.parse(JSON.stringify(row))
    saveOriginalFormData()
  }
}

// 处理面板切换事件
const handlePanelToggle = async isOpen => {
  showRightPanel.value = isOpen

  // 关闭右侧面板时丢弃未保存编辑并清除校验提示
  if (!isOpen) {
    restoreFormFromTableRow()
    isAddMode.value = false
    await clearDetailFormValidation()
  }
}

/** 提交按钮 */
const submitForm = async () => {
  const wpssFormData = wpssRef.value?.getFormData()
  console.log("wpssFormData", wpssFormData)
  // 保存逻辑
  ElMessage.success("保存成功")
}

// 处理搜索
const handleSearch = value => {
  // currentSearchText.value = value || "";
  // queryParams.value.listWhere = currentSearchText.value;
  queryParams.value.pageNum = 1
  getList()
}

// 处理清空
const handleClear = () => {
  currentSearchText.value = ""
  queryParams.value.pageNum = 1
  queryParams.value.searchValue = ""
  hasMoreData.value = true
  getList()
}

/** 行点击方法 */
const handleRowClick = async (row, rowIndex) => {
  // 检查是否有未保存的修改
  const canContinue = await showSaveConfirm()
  if (!canContinue) return

  isAddMode.value = false

  const index = tableData.value.findIndex(item => item.rowId === row.rowId)
  currentRowIndex.value = index
  form.value = {
    ...JSON.parse(JSON.stringify(row)),
  }
  saveOriginalFormData()

  //打开右侧弹窗
  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }

  await clearDetailFormValidation()
}

// 刷新
const handleRefresh = async () => {
  // 检查是否有未保存的修改
  const canContinue = await showSaveConfirm()
  if (!canContinue) return
  currentSearchText.value = ""
  queryParams.value = {
    type: activeTab.value,
    listWhere: "0",
  }
  // 关闭右侧面板
  if (showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }
  isAddMode.value = false
  getList()
  ElMessage.success("刷新成功")
}

/** 点击打印按钮 */
const handlePrint = () => {
  if (!tableData.value || tableData.value.length === 0) {
    ElMessage.warning("没有数据可打印")
    return
  }
  // 获取当前tab名称
  const currentTabName =
    tabList.value.find(tab => tab.value === activeTab.value)?.name || "数据"

  // 构建打印表格的HTML
  const buildPrintHtml = () => {
    // 获取表头
    let headers = []
    tableColumns.value.forEach(col => {
      headers.push(col.columnName)
    })

    // 构建数据行
    const rows = tableData.value.map(row => {
      const rowData = []
      tableColumns.value.forEach(col => {
        let value = row[col.columnCode] || ""
        rowData.push(value)
      })
      return rowData
    })

    // 生成打印时间
    const printTime = new Date().toLocaleString("zh-CN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })

    // 生成表格HTML
    let tableHtml =
      '<table class="print-table" border="1" cellspacing="0" cellpadding="8">'

    // 表头
    tableHtml += "<thead><tr>"
    headers.forEach(header => {
      tableHtml += `<th style="background-color: #f5f5f5; font-weight: bold; text-align: center;">${header}</th>`
    })
    tableHtml += "</tr></thead>"

    // 表体
    tableHtml += "<tbody>"
    rows.forEach((row, index) => {
      tableHtml += "<tr>"
      row.forEach(cell => {
        tableHtml += `<td style="text-align: center; padding: 6px 8px;">${cell}</td>`
      })
      tableHtml += "</tr>"
    })
    tableHtml += "</tbody>"
    tableHtml += "</table>"

    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>${currentTabName}pqrNo数据打印</title>
        <style>
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          body {
            font-family: 'Microsoft YaHei', 'SimHei', 'PingFang SC', 'Helvetica Neue', Arial, sans-serif;
            padding: 20px;
            background: white;
          }

          /* 横向打印：landscape */
          @page {
            size: A4 landscape;
            margin: 6mm 6mm;
          }

          .print-container {
            max-width: 100%;
            margin: 0 auto;
          }

          .print-header {
            text-align: center;
            margin-bottom: 20px;
            padding-bottom: 10px;
            border-bottom: 2px solid #333;
          }

          .print-title {
            font-size: 20px;
            font-weight: bold;
            margin-bottom: 10px;
          }

          .print-info {
            display: flex;
            justify-content: space-between;
            margin-bottom: 15px;
            padding: 10px;
            background-color: #f9f9f9;
            font-size: 12px;
            color: #666;
          }

          .print-info-item {
            display: inline-block;
            margin-right: 20px;
          }

          .print-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 12px;
            margin-top: 15px;
          }

          .print-table th,
          .print-table td {
            border: 1px solid #ddd;
            text-align: center;
            padding: 8px 10px;
            vertical-align: middle;
          }

          .print-table th {
            background-color: #f5f5f5;
            font-weight: bold;
            position: sticky;
            top: 0;
          }

          .print-table tr:nth-child(even) {
            background-color: #fafafa;
          }

          .print-footer {
            margin-top: 20px;
            padding-top: 10px;
            text-align: center;
            font-size: 10px;
            color: #999;
            border-top: 1px solid #ddd;
          }

          /* 打印样式优化 */
          @media print {
            body {
              padding: 0;
              margin: 0;
            }

            .print-container {
              margin: 0;
              padding: 10px;
            }

            .print-table {
              font-size: 10px;
            }

            .print-table th,
            .print-table td {
              padding: 4px 6px;
            }

            /* 确保每页都有表头 */
            .print-table thead {
              display: table-header-group;
            }

            /* 避免分页时内容被截断 */
            .print-table tbody tr {
              page-break-inside: avoid;
              break-inside: avoid;
            }

            /* 移除背景颜色（节省墨水） */
            .print-table th {
              background-color: #e0e0e0 !important;
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
          }

          /* 响应式滚动 */
          .table-wrapper {
            overflow-x: auto;
            margin-top: 10px;
          }

          /* 页码 */
          .page-number {
            text-align: center;
            font-size: 10px;
            color: #666;
            margin-top: 15px;
          }
        </style>
      </head>
      <body>
        <div class="print-container">
          <div class="print-header">
            <div class="print-title">${currentTabName} 焊接工艺评定(wpqrNo)数据表</div>
          </div>

          <div class="print-info">
            <div>
              <span class="print-info-item">打印时间：${printTime}</span>
              <span class="print-info-item">数据总数：${rows.length} 条</span>
              <span class="print-info-item">标准类型：${currentTabName}</span>
            </div>
            <div>
              <span class="print-info-item">打印人：${
                localStorage.getItem("username") || "系统用户"
              }</span>
            </div>
          </div>

          <div class="table-wrapper">
            ${tableHtml}
          </div>

          <div class="print-footer">
            <div class="page-number" id="pageNumber">第 1 页</div>
          </div>
        </div>

        <script>
          // 添加页码
          (function() {
            const pages = document.querySelectorAll('.page-break');
            if (pages.length > 0) {
              let pageNum = 1;
              pages.forEach(page => {
                const pageNumDiv = page.querySelector('.page-number');
                if (pageNumDiv) {
                  pageNumDiv.textContent = '第 ' + pageNum + ' 页';
                  pageNum++;
                }
              });
            }
          })();
        <\/script>
      </body>
      </html>
    `
  }

  // 创建打印窗口
  const printWindow = window.open(
    "",
    "_blank",
    "width=1200,height=800,toolbar=yes,menubar=yes,scrollbars=yes",
  )

  if (!printWindow) {
    ElMessage.warning("请允许弹出窗口，或检查浏览器设置")
    return
  }

  // 写入内容
  printWindow.document.write(buildPrintHtml())
  printWindow.document.close()

  // 等待内容加载完成
  printWindow.onload = () => {
    setTimeout(() => {
      printWindow.print()
      printWindow.onafterprint = () => {
        printWindow.close()
      }
    }, 300)
  }
}

/** 点击导出按钮 */
const handleExport = async (fileType = "excel") => {
  try {
    progressBar.value?.start()
    const time = await formatDateTime()
    const extension = fileType === "word" ? "docx" : "xlsx"
    const res = await PQR_G04_post({
      ...queryParams.value,
      fileType,
    })
    const isBlob = blobValidate(res)
    if (!isBlob) {
      const resText = await res.text()
      const rspObj = JSON.parse(resText)
      ElMessage.error(rspObj.msg || "导出失败")
      return
    }
    const url = URL.createObjectURL(res)
    const a = document.createElement("a")
    a.href = url
    a.download = `PQR_${time}.${extension}`
    a.click()
    URL.revokeObjectURL(url)
    ElMessage.success("导出成功")
  } catch (error) {
    console.error("导出失败:", error)
    ElMessage.error("导出失败")
  } finally {
    progressBar.value?.complete()
  }
}

const formatDateTime = async () => {
  const date = new Date()
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, "0")
  const d = String(date.getDate()).padStart(2, "0")
  const hh = String(date.getHours()).padStart(2, "0")
  const mm = String(date.getMinutes()).padStart(2, "0")
  const ss = String(date.getSeconds()).padStart(2, "0")
  return `${y}${m}${d}${hh}${mm}${ss}`
}

/**
 * 读取Excel文件为ArrayBuffer
 */
const readExcelFile = file => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = e => resolve(e.target.result)
    reader.onerror = e => reject(new Error("文件读取失败"))
    reader.readAsArrayBuffer(file)
  })
}

/** 去除导入模板表头中的 (必填)/(选填) 后缀 */
const normalizeImportRow = row => {
  const normalized = {}
  Object.entries(row || {}).forEach(([key, value]) => {
    const cleanKey = String(key)
      .replace(/\(必填\)|\(选填\)/g, "")
      .trim()
    normalized[cleanKey] = value
  })
  return normalized
}

/** Excel 表头别名 → tableColumns.columnName */
const IMPORT_HEADER_ALIASES = {
  预热温度: "预热",
  接头类型: "接头形式",
  尺寸: "规格",
  填充金属: "焊接材料",
  填充金属类别: "焊接材料",
  试件焊缝金属厚度: "接头金属范围",
}

/** 判断是否为系统导出的多行表头 Excel */
const isExportedPqrSheet = (sheetName, sheetRows) => {
  if (!sheetRows?.length) return false
  const firstRowText = (sheetRows[0] || []).map(cell => String(cell || "")).join("")
  const secondRowText = (sheetRows[1] || []).map(cell => String(cell || "")).join("")
  return (
    sheetName === "PQR列表" ||
    (firstRowText.includes("评定编号") &&
      (firstRowText.includes("试件焊缝") || secondRowText.includes("规格")))
  )
}

/** 解析 PQR_G04_post 导出的多行表头 Excel，转为与 table 列名一致的对象 */
const parseExportedPqrSheet = sheet => {
  const sheetRows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "" })
  const skipValues = new Set([
    "评定编号",
    "板",
    "管",
    "规格",
    "电流(A)",
    "电压(V)",
    "速度(cm/min)",
    "线能量 q max",
  ])

  return sheetRows
    .map(row => (Array.isArray(row) ? row : []))
    .filter(row => {
      const wpqrNo = String(row[0] || "").trim()
      return wpqrNo && !skipValues.has(wpqrNo)
    })
    .map(row => {
      const wire = String(row[6] || "").trim()
      const flux = String(row[7] || "").trim()
      const electrode = String(row[8] || "").trim()
      const weldMaterial = [wire, flux, electrode].filter(Boolean).join("/")
      const basicMetal = [String(row[2] || "").trim(), String(row[3] || "").trim()]
        .filter(Boolean)
        .join("/")
      const standard = String(row[12] || "").trim()
      const remark = String(row[13] || "").trim()
      const mtSize = String(row[4] || "").trim()
      const weldMetalRange = String(row[5] || "").trim()

      return normalizeImportRow({
        评定编号: String(row[0] || "").trim(),
        接头形式: String(row[1] || "").trim(),
        母材: basicMetal,
        规格: mtSize,
        接头金属范围: weldMetalRange,
        焊接材料: weldMaterial,
        预热: String(row[9] || "").trim(),
        热处理: String(row[11] || "").trim(),
        备注: [remark, standard].filter(Boolean).join(" | "),
        层间温度: String(row[10] || "").trim(),
      })
    })
}

/**
 * 解析 Excel，兼容导入模板与系统导出两种格式
 */
const parseExcelFile = data => {
  const workbook = XLSX.read(data, { type: "array" })
  const sheetName = workbook.SheetNames[0]
  const firstSheet = workbook.Sheets[sheetName]
  const sheetRows = XLSX.utils.sheet_to_json(firstSheet, { header: 1, defval: "" })

  if (isExportedPqrSheet(sheetName, sheetRows)) {
    return parseExportedPqrSheet(firstSheet)
  }

  return XLSX.utils.sheet_to_json(firstSheet).map(normalizeImportRow)
}

/**
 * 按 tableColumns 表头将 Excel 行转为表格数据
 */
const transformExcelData = excelData => {
  const timestamp = Date.now()
  const result = []

  const nameToCode = {}
  tableColumns.value.forEach(col => {
    if (col.columnName && col.columnCode) {
      nameToCode[col.columnName] = col.columnCode
    }
  })

  excelData.forEach((row, index) => {
    const normalizedRow = normalizeImportRow(row)
    const wpqrNo = String(
      normalizedRow["评定编号"] || normalizedRow["wpqrNo"] || "",
    ).trim()
    if (!wpqrNo) return

    const newRow = { rowId: `${wpqrNo}_${timestamp}_${index}`, wpqrNo }

    Object.entries(normalizedRow).forEach(([header, value]) => {
      if (value === "" || value === null || value === undefined) return
      const columnName = IMPORT_HEADER_ALIASES[header] || header
      const columnCode = nameToCode[columnName]
      if (columnCode) {
        newRow[columnCode] = value
      }
    })

    // 导出文件中的层间温度等字段，table 列未配置时直接写入
    if (normalizedRow["层间温度"] && !newRow.interpassTemperature) {
      newRow.interpassTemperature = normalizedRow["层间温度"]
    }

    result.push(newRow)
  })

  return result
}

/**
 * 检查pqrNo编号是否与现有的编号重复
 */
const validatepqrNoDuplicates = importData => {
  const existingpqrNoSet = new Set()
  tableData.value.forEach(item => {
    if (item.wpqrNo) {
      existingpqrNoSet.add(item.wpqrNo)
    }
  })

  const duplicatepqrNoSet = new Set()
  importData.forEach(item => {
    if (item.wpqrNo && existingpqrNoSet.has(item.wpqrNo)) {
      duplicatepqrNoSet.add(item.wpqrNo)
    }
  })

  const duplicates = Array.from(duplicatepqrNoSet).map(wpqrNo => ({
    wpqrNo: wpqrNo,
  }))

  return {
    hasDuplicate: duplicates.length > 0,
    duplicates: duplicates,
  }
}

/**
 * 按pqrNo编号排序
 */
const sortBypqrNo = data => {
  return [...data].sort((a, b) => {
    const pqrNoA = a.wpqrNo || ""
    const pqrNoB = b.wpqrNo || ""

    const numA = parseInt(pqrNoA.match(/\d+/)?.[0] || 0)
    const numB = parseInt(pqrNoB.match(/\d+/)?.[0] || 0)

    if (!isNaN(numA) && !isNaN(numB)) {
      return numA - numB
    }

    return pqrNoA.localeCompare(pqrNoB)
  })
}

/** 点击导入按钮 */
const handleImport = async () => {
  const input = document.createElement("input")
  input.type = "file"
  input.accept = ".xlsx, .xls, .csv"
  input.style.display = "none"

  input.onchange = async event => {
    const file = event.target.files[0]
    if (!file) return

    if (progressBar.value) {
      progressBar.value.start()
    }

    try {
      // const data = await readExcelFile(file)
      // const jsonData = parseExcelFile(data)

      // if (!jsonData || jsonData.length === 0) {
      //   ElMessage.warning("导入的Excel无数据或数据格式不正确！")
      //   return
      // }
      let params = {
        importFile: file,
      }

      let res = await PQR_G07_post(params)
      if (res.code == 200) {
        ElMessage.success(res.data)
      }

      return

      const importedData = transformExcelData()

      if (!importedData.length) {
        ElMessage.warning(
          "未识别到有效的评定编号，请使用导入模板或本系统导出的 Excel 文件！",
        )
        return
      }

      const validationResult = validatepqrNoDuplicates(importedData)

      if (validationResult.hasDuplicate) {
        const duplicatepqrNoList = validationResult.duplicates
          .map(item => item.wpqrNo)
          .join("、")
        ElMessageBox.alert(
          `导入的Excel数据有以下评定编号与现有数据重复：${duplicatepqrNoList}，请修改后导入！`,
          "数据重复警告",
          {
            confirmButtonText: "确定",
            type: "warning",
          },
        )
        return
      } else {
        const sortData = sortBypqrNo(importedData)
        tableData.value = [...tableData.value, ...sortData]
        ElMessage.success(`成功导入 ${sortData.length} 条数据！`)
      }
    } catch (error) {
      console.error(error)
      ElMessage.error("导入失败：" + error.message)
    } finally {
      if (progressBar.value) {
        progressBar.value.complete()
      }
      document.body.removeChild(input)
    }
  }

  document.body.appendChild(input)
  input.click()
}

/**
 * 点击导入模板事件
 */
const handleImportTemplate = () => {
  const currentTab = activeTab.value

  const templateConfig = {
    0: {
      name: "国标pqrNo导入模板",
      columns: [
        { header: "评定编号", width: 20, required: true },
        { header: "母材", width: 18, required: true },
        { header: "规格", width: 15, required: true },
        { header: "焊接方法", width: 18, required: true },
        { header: "焊接材料", width: 18, required: true },
        { header: "接头形式", width: 15, required: true },
        { header: "母材厚度范围", width: 18, required: true },
        { header: "接头金属范围", width: 18, required: true },
        { header: "冲击", width: 15, required: false },
        { header: "热处理", width: 15, required: false },
        { header: "预热", width: 12, required: false },
        { header: "附件", width: 15, required: false },
        { header: "备注", width: 18, required: false },
      ],
      example: [
        "wpqrNo-001",
        "Q235B",
        "δ=12mm",
        "SMAW",
        "E7015",
        "对接接头",
        "6-20mm",
        "6-20mm",
        "-20℃,47J",
        "消应力热处理",
        "≥100℃",
        "附件.pdf",
        "压力容器用",
      ],
    },
    1: {
      name: "美标pqrNo导入模板",
      columns: [
        { header: "评定编号", width: 20, required: true },
        { header: "母材组别", width: 15, required: true },
        { header: "焊接方法", width: 18, required: true },
        { header: "填充金属", width: 18, required: true },
        { header: "接头类型", width: 15, required: true },
        { header: "母材厚度范围", width: 18, required: true },
        { header: "焊接位置", width: 15, required: false },
        { header: "热处理", width: 15, required: false },
        { header: "冲击", width: 15, required: false },
        { header: "预热", width: 12, required: false },
        { header: "AI审核", width: 15, required: false },
      ],
      example: [
        "wpqrNo-001",
        "Group 1",
        "SMAW",
        "E7018",
        "对接接头",
        "6-20mm",
        "1G",
        "消应力热处理",
        "-20℃,47J",
        "≥100℃",
        "待审核",
      ],
    },
    2: {
      name: "欧标pqrNo导入模板",
      columns: [
        { header: "评定编号", width: 20, required: true },
        { header: "母材", width: 15, required: true },
        { header: "尺寸", width: 15, required: true },
        { header: "焊接方法", width: 18, required: true },
        { header: "填充金属类别", width: 18, required: true },
        { header: "接头类型", width: 15, required: true },
        { header: "覆盖范围", width: 15, required: false },
        { header: "热处理", width: 15, required: false },
        { header: "冲击", width: 15, required: false },
      ],
      example: [
        "wpqrNo-001",
        "Q235B",
        "12mm",
        "SMAW",
        "E7018",
        "对接接头",
        "6-20mm",
        "消应力热处理",
        "-20℃,47J",
      ],
    },
    3: {
      name: "船标pqrNo导入模板",
      columns: [
        { header: "评定编号", width: 20, required: true },
        { header: "母材", width: 15, required: true },
        { header: "尺寸", width: 15, required: true },
        { header: "焊接方法", width: 18, required: true },
        { header: "填充金属类别", width: 18, required: true },
        { header: "接头类型", width: 15, required: true },
        { header: "覆盖范围", width: 15, required: false },
        { header: "热处理", width: 15, required: false },
        { header: "冲击", width: 15, required: false },
      ],
      example: [
        "wpqrNo-001",
        "船用钢A级",
        "12mm",
        "SMAW",
        "E7018",
        "对接接头",
        "6-20mm",
        "无",
        "0℃,47J",
      ],
    },
  }

  const config = templateConfig[currentTab] || templateConfig["0"]

  // 创建表头
  const headers = config.columns.map(col =>
    col.required ? `${col.header}(必填)` : `${col.header}(选填)`,
  )

  // 构建工作表数据
  const sheetData = [headers]
  // if (config.example) {
  //   sheetData.push(config.example);
  // }

  // 创建工作簿和工作表
  const ws = XLSX.utils.aoa_to_sheet(sheetData)
  ws["!cols"] = config.columns.map(col => ({ wch: col.width }))

  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, config.name)

  XLSX.writeFile(wb, `${config.name}.xlsx`)
  ElMessage.success("模板下载成功！")
}

// 其他辅助方法
const handleColumnChange = columns => {
  console.log("列配置变更", columns)
}

const handleCellUpdate = (row, column, value) => {
  console.log("单元格更新", row, column, value)
}

/** 下载已上传的附件到本地 */
const downloadFile = file => {
  const link = document.createElement("a")
  link.href = import.meta.env.VITE_APP_BASE_API + file.url
  link.download = file.name || "附件"
  link.style.display = "none"
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

/** 预览文件方法 */
const previewFile = file => {
  console.log("预览文件", file, file.url)

  if (!file?.url) {
    ElMessage.warning("无法预览该文件，文件链接不存在！")
    return
  }

  // 如果是本地临时文件（未上传）
  if (file.raw && !file.url) {
    // 创建临时URL预览
    const blobUrl = URL.createObjectURL(file.raw)
    window.open(blobUrl, "_blank")
    // 注意：需要在适当时机释放URL，由于在新窗口打开，这里暂不释放
    setTimeout(() => {
      URL.revokeObjectURL(blobUrl)
    }, 60000) // 1分钟后释放
    return
  }
  // 如果有真实URL，打开预览
  if (file.url) {
    // 根据文件类型决定预览方式
    const fileExt = file.name.split(".").pop().toLowerCase()
    const previewableTypes = ["jpg", "jpeg", "png", "gif", "pdf"]

    if (previewableTypes.includes(fileExt)) {
      // 图片或PDF可以直接在新窗口打开
      window.open(import.meta.env.VITE_APP_BASE_API + file.url, "_blank")
    } else {
      // 其他类型提示下载
      ElMessageBox.confirm("该文件类型不支持在线预览，是否下载到本地查看？", "提示", {
        confirmButtonText: "下载",
        cancelButtonText: "取消",
        type: "info",
      })
        .then(() => {
          downloadFile(file)
        })
        .catch(() => {
          console.log("取消下载")
        })
    }
  } else {
    ElMessage.warning("文件链接不存在，无法预览")
  }
}

/** 点击选择文件按钮 */
const handleUploadClick = () => {
  if (fileInput.value) {
    fileInput.value.click()
  }
}

/** 文件选择变化处理 */
const handleFileChange = async event => {
  const files = event.target.files
  console.log(files)
  if (!files || files.length === 0) return

  // 验证文件
  const validFiles = []
  const errors = []

  for (let i = 0; i < files.length; i++) {
    console.log("666")

    const file = files[i]
    const validation = validateFile(file)
    console.log("111", validation)
    if (validation.valid) {
      validFiles.push(file)
    } else {
      errors.push(`${file.name}: ${validation.message}`)
    }
  }

  // 显示错误信息
  if (errors.length > 0) {
    ElMessage.error(errors.join("；"))
  }
  console.log("666", validFiles)
  // 处理有效的文件
  if (validFiles.length > 0) {
    console.log("!!!!!!!!!!!1")
    await uploadFiles(validFiles)
  }
  // 清空input，以便再次选择相同文件时能触发change
  if (fileInput.value) {
    fileInput.value.value = ""
  }
}

// 文件上传配置
const uploadConfig = {
  maxSize: 100 * 1024 * 1024, // 20MB
  acceptTypes: [
    ".pdf",
    ".doc",
    ".docx",
    ".xls",
    ".xlsx",
    ".jpg",
    ".jpeg",
    ".png",
    ".txt",
  ],
  uploadUrl: "/common/upload", // 上传接口地址，根据实际后端地址修改
}

/**
 * 验证文件
 * @param {File} file - 文件对象
 * @returns {Object} 验证结果
 */
const validateFile = file => {
  // 检查文件大小
  if (file.size > uploadConfig.maxSize) {
    return {
      valid: false,
      message: `文件大小不能超过 ${uploadConfig.maxSize / 1024 / 1024}MB`,
    }
  }
  // 检查文件类型
  const fileExt = "." + file.name.split(".").pop().toLowerCase()
  if (!uploadConfig.acceptTypes.includes(fileExt)) {
    return {
      valid: false,
      message: `不支持的文件类型，仅支持: ${uploadConfig.acceptTypes.join(", ")}`,
    }
  }

  return { valid: true, message: "" }
}

/**
 * 上传文件
 * @param {Array} files - 文件数组
 */
const uploadFiles = async files => {
  // 显示进度条
  if (progressBar.value) {
    progressBar.value.start()
  }

  try {
    const uploadedFiles = []

    for (let i = 0; i < files.length; i++) {
      const file = files[i]

      // 创建FormData对象
      const formData = new FormData()
      formData.append("file", file)
      formData.append("pathName", "par")
      // 调用上传接口
      const result = await request({
        url: "/common/upload",
        method: "post",
        data: formData,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })

      if (result.code === 200) {
        // 上传成功，保存URL
        uploadedFiles.push({
          name: file.name,
          url: result.fileName,
          raw: file,
          status: "success",
          uploadTime: new Date().toISOString(),
        })
      } else {
        ElMessage.error(`${file.name} 上传失败：${result.msg}`)
      }
    }

    // 将上传成功的文件添加到表单附件列表
    if (uploadedFiles.length > 0) {
      if (!form.value.attachmentList) {
        form.value.attachmentList = []
      }
      form.value.attachmentList.push(...uploadedFiles)
      ElMessage.success(`成功上传 ${uploadedFiles.length} 个文件`)
    }
  } catch (error) {
    console.error("上传过程出错:", error)
    ElMessage.error("上传失败，请稍后重试")
  } finally {
    if (progressBar.value) {
      progressBar.value.complete()
    }
  }
}

/**
 * 删除上传文件
 */
const removeFile = index => {
  ElMessageBox.confirm("确定要删除该附件吗？", "提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  })
    .then(() => {
      // 释放预览URL内存
      const file = form.value.attachmentList[index]
      if (file.previewUrl) {
        URL.revokeObjectURL(file.previewUrl)
      }
      // 删除文件
      form.value.attachmentList.splice(index, 1)
      ElMessage.success("删除成功")
    })
    .catch(() => {})
}

// 表单校验规则
const rules = ref({
  // 国标校验规则
  wpqrNo: [{ required: true, message: "请输入评定编号", trigger: "blur" }],
  basicMetal: [{ required: true, message: "请输入母材", trigger: "blur" }],
  size: [{ required: true, message: "请输入规格", trigger: "blur" }],
  weldProc: [{ required: true, message: "请输入焊接方法", trigger: "blur" }],
  weldMaterial: [{ required: true, message: "请输入焊接材料", trigger: "blur" }],
  jtType: [{ required: true, message: "请输入接头形式", trigger: "blur" }],
  basicMetalRange: [{ required: true, message: "请输入母材厚度范围", trigger: "blur" }],
  weldMetalRange: [{ required: true, message: "请输入接头金属范围", trigger: "blur" }],
  impact: [{ required: true, message: "请输入冲击", trigger: "blur" }],
  heating: [{ required: true, message: "请输入热处理", trigger: "blur" }],
  // preheatTemp: [{ required: true, message: "请输入预热", trigger: "blur" }],
  // 美标额外字段
  groupNo: [{ required: true, message: "请输入母材组别", trigger: "blur" }],
  fillerType: [{ required: true, message: "请输入填充金属", trigger: "blur" }],
  jtType: [{ required: true, message: "请输入接头类型", trigger: "blur" }],
  pstFw: [{ required: false, message: "请输入焊接位置", trigger: "blur" }],
  aiCheck: [{ required: false, message: "请输入AI审核", trigger: "blur" }],
  // 欧标额外字段
  fgSize: [{ required: false, message: "请输入覆盖范围", trigger: "blur" }],
  remark: [{ max: 500, message: "备注不能超过500个字符", trigger: "blur" }],
})

/**-----------------此处为监听右侧表单是否改变的代码，用于提醒用户是否保存------------------------------------------------ */
// 表单是否已经被修改
const isFormModified = ref(false)
// 保存原始表单数据用于对比
const originalFormData = ref({})
/**
 * 监听表单变化
 */
const onFormChange = () => {
  isFormModified.value = true
}

/**
 * 保存当前表单数据作为原始数据
 */
const saveOriginalFormData = () => {
  originalFormData.value = JSON.parse(JSON.stringify(form.value))
  isFormModified.value = false
}

/**
 * 检查表单是否被修改
 * @returns {boolean} 是否被修改
 */
const checkFormModified = () => {
  if (!isFormModified.value) {
    return false
  }
  // 深度对比当前数据和原始数据
  const currentData = JSON.parse(JSON.stringify(form.value))
  const originalData = JSON.parse(JSON.stringify(originalFormData.value))

  // 移除rowId进行对比（因为rowId是标识符，不影响内容）
  delete currentData.rowId
  delete originalData.rowId

  const isChanged = JSON.stringify(currentData) !== JSON.stringify(originalData)
  return isChanged
}

/**
 * 显示保存确认对话框
 * @returns {Promise<boolean>} 用户是否确认继续操作
 */
const showSaveConfirm = async () => {
  return true
  /*if (!checkFormModified()) {
    return true;
  }

  try {
    await ElMessageBox.confirm(
      '当前表单内容已被修改，是否保存？',
      '提示',
      {
        confirmButtonText: '保存',
        cancelButtonText: '不保存',
        distinguishCancelAndClose: true,
        type: 'warning'
      }
    );
    // 用户点击保存
    await handleSave();
    return true;
  } catch (error) {
    // 用户点击不保存或关闭
    if (error === 'cancel') {
      // 不保存，直接继续操作
      return true;
    }
    // 关闭弹窗，取消操作
    return false;
  }*/
}
/**-------------------------------------------------方法完成---------------------------------------------------------- */

const selectChange = async (type, key) => {
  let res = await PQR_G05_get()
  if (res.code == 200) {
    // selectList.value = res.data[key]
    selectListAll.value.guigeList = res.data["规格"]

    selectListAll.value.hjffList = res.data["焊接方法"]
    selectListAll.value.mcListOMC = res.data["母材"]

    selectListAll.value.jtlxList = res.data["接头类型"]
    selectListAll.value.cjList = res.data["冲击"]
    selectListAll.value.rclList = res.data["热处理"]
    selectListAll.value.yrList = res.data["预热"]
    selectListAll.value.hjwzList = res.data["焊接位置"]

    selectListAll.value.cjsList = res.data["船级社"]
  }
}

// 母材修改
const baseMaterialChange = async (e, key) => {
  let res = await PQR_G06_get({
    wpqrBz: activeTab.value,
  })
  if (res.code == 200) {
    let list = res.data["母材"]
    selectListAll.value.mcList = list.map(val => ({
      ...val,
      name: val.groupNo ? `${val.basicMetal}/${val.groupNo}` : val.basicMetal,
    }))

    let listM = res.data["焊材"]
    selectListAll.value.hcList = listM.map(val => ({
      ...val,
      name: val.hcType ? `${val.weldMaterial}/${val.hcType}` : val.weldMaterial,
    }))
  }
}

/**
 * 根据选中的母材或焊材名称，回填对应的组别字段。
 */
const weldMaterialChange = (value, key) => {
  // console.log("value", value,'key',key);

  const isBaseMaterial = key === "groupNo"
  const optionList = isBaseMaterial
    ? selectListAll.value.mcList
    : selectListAll.value.hcList
  const valueField = isBaseMaterial ? "basicMetal" : "weldMaterial"
  const selectedItem = optionList.find(item => item[valueField] === value)

  form.value[key] = selectedItem?.[key] ?? ""
  onFormChange()
}

// 生命周期钩子
onMounted(() => {
  changeActiveTab("国标")
  getList()
  loadASMEClassification()
  selectChange()
  baseMaterialChange()
})
</script>

<style lang="scss" scoped>
/* 可以根据需要添加自定义样式 */
.app-container {
  padding: 10px 10px 10px 0;
  height: calc(100vh - 123px);
  position: relative;
  overflow: hidden;
  margin: 0;
  padding: 4px;
  display: flex;
  flex-direction: column;
  background-color: #272f38;
  border-radius: 8px;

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
    justify-content: space-between;
    align-items: center;
    align-content: center;

    .btn-style {
      background-color: #3f444d;
      border-color: transparent;
      color: #ffffff;
      border-radius: 8px;
      box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
        -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75), 2px 2px 4px 0px rgba(0, 0, 0, 0.75);
      padding: 6px 18px;
      height: 36px;
      cursor: pointer;
    }

    .btn-style.disabled {
      opacity: 0.5;
      cursor: not-allowed;
      pointer-events: none;
    }
  }

  .button-area {
    display: flex;
    gap: 6px;
  }

  :deep(.el-input__wrapper) {
    background-color: #ccd4db;
    border: none;
    border-radius: 8px;
    box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
      2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset;
    padding: 0 8px;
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

  /* 栅栏布局相关样式 */
  .grid-layout {
    display: flex;
    flex: 1;
    position: relative;
    transition: all 0.3s ease;
    min-height: 0;
    margin-top: 10px;
    overflow: hidden;

    &.hide-right {
      .right-panel {
        max-width: 0;
        flex: 0;
        padding: 0;
        margin: 0;
        opacity: 0;
        overflow: hidden;
        pointer-events: none;
      }

      .left-panel {
        flex: 1;
        width: 100%;
      }
    }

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
      color: #fff;
      margin: 0 0 6px 0;
      font-size: 17px;
      font-weight: bold;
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
        -4px -4px 10px 0px rgba(59, 68, 81, 0.5), 6px 6px 10px 0px rgba(0, 0, 0, 0.5);
      padding: 8px;
      overflow: auto;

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

      :deep(.el-row) {
        display: flex;
        flex-wrap: wrap;
        margin: 0 -8px;

        .el-col {
          padding: 0 8px;
        }
      }

      .btn-style {
        background-color: #3f444d;
        border-color: transparent;
        color: #ffffff;
        border-radius: 8px;
        box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
          -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75), 2px 2px 4px 0px rgba(0, 0, 0, 0.75);
        padding: 6px 18px;
        height: 36px;
        cursor: pointer;
      }

      .btn-style.disabled {
        opacity: 0.5;
        cursor: not-allowed;
        pointer-events: none;
      }

      /* 在 .right-content 内部添加 */
      .welder-info-layout {
        display: flex;
        gap: 16px;
        flex-shrink: 0;

        .form-area {
          flex: 1;
          overflow-y: auto;
          padding-right: 4px;

          &::-webkit-scrollbar {
            display: none;
          }

          scrollbar-width: none;
        }

        .photo-area {
          width: 125px;
          flex-shrink: 0;
          display: flex;
          flex-direction: column;
          align-items: center;

          .photo-title {
            font-size: 14px;
            color: #ffffff;
            margin-bottom: 12px;
            text-align: center;
          }

          .photo-upload {
            width: 120px;
            height: 160px;
            border: 2px dashed #8a9bb0;
            border-radius: 8px;
            background-color: rgba(255, 255, 255, 0.1);
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;

            &:hover {
              border-color: #469cd5;
              background-color: rgba(255, 255, 255, 0.15);
            }

            .photo-image {
              width: 100%;
              height: 100%;
              object-fit: cover;
              border-radius: 6px;
            }

            .photo-placeholder {
              display: flex;
              flex-direction: column;
              align-items: center;
              gap: 8px;
              color: #8a9bb0;

              span {
                font-size: 12px;
              }
            }
          }

          .photo-tip {
            font-size: 10px;
            color: #8a9bb0;
            margin-top: 8px;
            text-align: center;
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
    }
  }

  :deep(.el-textarea) {
    background-color: #fcfefd !important;
    border-radius: 8px !important;
    box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
      4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
    border: none !important;
  }

  // :deep(.el-select) {
  //   height: 36px !important;

  //   .el-select__wrapper {
  //     height: 36px;
  //   }
  // }

  /* 单选按钮样式 */
  :deep(.el-radio-group) {
    .el-radio {
      margin-right: 5px;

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

  .grid-layout.hide-right + .grid-control-icon {
    right: 10px;
  }

  :deep(.page-header .search-section .right-icons) {
    display: none !important;
  }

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

  :deep(svg.icon) {
    color: #febf3b;
  }
}

.table-scroll-area {
  flex: 1;
  min-height: 0;
  overflow: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.table-scroll-area::-webkit-scrollbar {
  display: none;
}

.examination-standard-tabs {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin: 0 12px;
}

.tab-item {
  width: 105px;
  height: 38px;
  currsor: pointer;
  background-image: url(/src/assets/tab/normal.png);
  background-size: 100% 100%;
  background-repeat: no-repeat;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: "Alibaba PuHuiTi 3.0";
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
  color: #fff;
  margin-top: 9px;

  &.active {
    background-image: url(/src/assets/tab/active.png) !important;
    filter: drop-shadow(-1px -3px 4px rgba(108, 255, 228, 0.25));
    color: #39cbdf;
  }
}

.table-container {
  flex: 1;
  min-height: 0;
  height: calc(100vh - 123px - 48px - 36px - 10px);

  :deep(.custom-table-container) {
    height: 100%;

    .el-table {
      height: 100%;
    }
  }
}

.attachment-cell {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;

  .attachment-item {
    display: inline-block;
    margin-right: 8px;

    .file-link {
      cursor: pointer;
      color: #409eff;
      font-size: 12px;
      text-decoration: underline;

      &:hover {
        color: #66b1ff;
      }
    }
  }

  .no-attachment {
    color: #909399;
    font-size: 12px;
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

    :deep(.el-dropdown) {
      display: flex;
      align-items: center;
    }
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

.el-select,
.el-select.el-select--default,
.el-autocomplete {
  height: auto !important;
}
</style>

<style lang="scss">
/* autocomplete 下拉挂到 body，与 el-select 下拉白底一致 */
.pqr-form-select-popper.el-popper,
.pqr-form-select-popper.el-autocomplete__popper {
  background-color: #fcfefd !important;
  border-radius: 8px !important;
  box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
    4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
  border: none !important;
}

.pqr-form-select-popper .el-popper__arrow::before {
  background: #fcfefd !important;
  border: none !important;
}

.pqr-form-select-popper .el-autocomplete-suggestion,
.pqr-form-select-popper .el-autocomplete-suggestion__wrap {
  background-color: #fcfefd !important;
  border-radius: 8px !important;
}

.pqr-form-select-popper .el-autocomplete-suggestion li {
  color: #333 !important;

  &.highlighted,
  &:hover {
    background-color: rgba(0, 85, 141, 0.1) !important;
  }
}
</style>
