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
          <div class="icon-item" @click="handleExport()" title="导出">
            <img src="@/assets/header_icons/export.svg" alt="Add" title="导出" />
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


          <!-- 导出二维码 -->
          <div class="icon-item" @click="handleExportQR()" title="导出二维码">
            <img
              class="qrcode-export-icon"
              src="@/assets/header_icons/qrcode_export.svg"
              alt="导出二维码"
            />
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

      <div class="search">
        <el-input
          v-model="queryParams.searchValue"
          @input="handleSearch()"
          style="width: 200px; margin-left: 8px"
          clearable
        >
          <template #prefix>
            <el-icon class="search-icon">
              <search />
            </el-icon>
          </template>
        </el-input>
        <!-- <el-button class="btn-style" style="width: 95px; margin-left: 10px" @click="handleSearch()">
          搜索
        </el-button> -->
      </div>
    </div>

    <!-- 使用栅栏布局组件 -->
    <GridLayout
      ref="gridLayoutRef"
      v-model:showRightPanel="showRightPanel"
      :showGridIcon="showGridIcon"
      :defaultRightPanelWidth="50"
      :minRightPanelWidth="25"
      :maxRightPanelWidth="80"
      storageKey="wpssRightPanelWidth"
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
            :tableRowClassName="tableRowClassName"
            @column-change="handleColumnChange"
            @row-dblclick="handleRowDBClick"
            @row-click="handleRowClick"
          />
        </div>
      </template>

      <!-- 右侧面板内容 -->
      <template #right-panel>
        <div class="right-content" ref="rightPanelRef">
          <h3 class="panel-title" style="text-align: center">焊工信息</h3>
          <div class="welder-info-layout">
            <!-- 左侧表单区域 -->
            <div class="form-area">
              <el-form
                ref="welderInforef"
                :model="form"
                :rules="rules"
                label-width="70px"
                style="font-size: 13px; width: 100%"
                label-position="left"
              >
                <el-row :gutter="16">
                  <el-col :span="12">
                    <el-form-item label="姓名" prop="hgName">
                      <el-autocomplete
                        v-model="form.hgName"
                        placeholder="请输入或选择焊工姓名"
                        clearable
                        style="width: 100%"
                        :fetch-suggestions="queryUserNameSuggestions"
                        :trigger-on-focus="true"
                        @select="handleUserNameSelect"
                        @change="handleUserNameChange"
                      />
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="工号">
                      <el-input v-model="form.hgEmpNo" :disabled="form.classify=='I'" placeholder="请输入工号" />
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row style="margin-top: 15px">
                  <el-col :span="8">
                    <el-form-item label="钢印号" prop="hgGyh">
                      <el-input v-model="form.hgGyh" placeholder="请输入钢印号" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item
                      label="性别"
                      prop="hgSex"
                      label-width="50px"
                      style="margin-left: 5px"
                    >
                      <el-select v-model="form.hgSex">
                        <el-option label="男" value="男" />
                        <el-option label="女" value="女" />
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item
                      label="分类"
                      prop="classify"
                      label-width="50px"
                      style="margin-left: 5px"
                    >
                      <el-select
                        v-model="form.classify"
                        placeholder="请选择分类"
                        filterable
                        clearable
                        style="width: 100%"

                      >
                        <el-option label="I" value="I" />
                        <el-option label="O" value="O" />
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>

                <el-row :gutter="16" style="margin-top: 15px">
                  <el-col :span="24">
                    <el-form-item label="身份证号" prop="hgXfz">
                      <el-input
                        v-model="form.hgXfz"
                        placeholder="请输入18位身份证号"
                        maxlength="18"
                        @input="handleIdCardInput"
                        @blur="handleIdCardBlur"
                      />
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row :gutter="16" style="margin-top: 15px">
                  <el-col :span="12">
                    <el-form-item label="所属厂区" prop="companyId">
                      <el-select
                        v-model="form.companyId"
                        placeholder="请选择所属厂区"
                        filterable
                        clearable
                        style="width: 100%"
                      >
                        <el-option
                          v-for="item in companyOptions"
                          :key="item.value"
                          :label="item.name"
                          :value="item.value"
                        />
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="状态" prop="hgStatus">
                      <el-select v-model="form.hgStatus" placeholder="请选择状态">
                        <el-option label="有效" value="有效" />
                        <el-option label="过期" value="过期" />
                        <el-option label="即将过期" value="即将过期" />
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
              </el-form>
            </div>

            <!-- 右侧照片区域 -->

            <div class="photo-area">
              <!-- <div class="photo-title">一寸照片</div> -->
              <!--              <el-upload
                class="photo-upload"
                :action="uploadConfig.uploadUrl"
                :show-file-list="false"
                :on-success="handleAvatarSuccess"
                :before-upload="beforeAvatarUpload"
              >
                <img v-if="form.hgPic" :src="form.hgPic" class="photo-image" />
                <div v-else class="photo-placeholder">
                  <el-icon :size="40"><Plus /></el-icon>
                  <span>上传照片</span>
                </div>
              </el-upload>-->
              <UserAvatar
                :pathUrl="form.hgPic"
                @uploadok="uploadok"
                ref="upimg"
              ></UserAvatar>
              <!--              <div class="photo-upload" @click="handleUploadPhoto">
                <img v-if="form.hgPic" :src="form.hgPic" class="photo-image" />
                <div v-else class="photo-placeholder">
                  <el-icon :size="40"><Plus /></el-icon>
                  <span>上传照片</span>
                </div>
              </div>-->
              <div class="photo-tip">建议尺寸：295×413像素</div>
              <div @click="lookQR(form)">查看二维码</div>
              <!-- 隐藏的文件上传input -->
              <input
                type="file"
                ref="photoInputRef"
                style="display: none"
                accept="image/jpeg,image/jpg,image/png"
                @change="handlePhotoChange"
              />
            </div>
          </div>
          <h3 class="panel-title" style="position: relative; text-align: center">
            证书信息
            <el-button class="btn-styles" @click="handleAddCertifate">添加</el-button>
          </h3>
          <div style="flex: 1">
            <CustomTable
              ref="certificateRef"
              :table-key="'certificate_table'"
              :table-row-class-name="{}"
              :saveType="true"
              :data="certificateData"
              :columns="certificateColumns"
              :row-key="'rowId'"
              height="450px"
              style="width: 100%"
            >
              <!--标准列插槽-->
              <template #examBz="{ row }">
                <!-- v-if="row.isEditing" -->
                <el-select
                  v-model="row.examBz"
                  placeholder="请选择标准"
                  :title="row.examBz"
                  filterable
                  clearable
                  class="certificate-select"
                  @change="handleCertificateStandardChange(row)"
                >
                  <el-option
                    v-for="item in standardOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
                <!-- <span v-else>{{ row.examBz }}</span> -->
              </template>
              <!--证书项列插槽-->
              <template #hjzzName="{ row }">
                <!--  v-if="row.isEditing" -->
                <el-select
                  v-model="row.hjzzName"
                  :title="row.hjzzName"
                  :placeholder="row.examBz ? '请选择证书项' : '请先选择标准'"
                  filterable
                  clearable
                  :disabled="!row.examBz"
                  class="certificate-select"
                  @visible-change="visible => handleCertificateItemVisible(row, visible)"
                >
                  <el-option
                    v-for="item in getCertificateItemOptions(row.examBz)"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
                <!-- <span v-else>{{ row.hjzzName }}</span> -->
              </template>
              <!--证书编号列插槽-->
              <template #certNo="{ row }">
                <!-- v-if="row.isEditing" -->
                <el-input v-model="row.certNo" :title="row.certNo" />
                <!-- <span v-else>{{ row.certNo }}</span> -->
              </template>
              <!--附件列插槽-->
              <template #attachmentList="{ row, $index }">
                <!-- v-if="row.isEditing"  -->
                <div>
                  <el-upload
                    :auto-upload="false"
                    :show-file-list="false"
                    :on-change="file => handleAttachmentChange(file, $index)"
                    accept=".pdf,.doc,.docx,.jpg,.png"
                  >
                    <div v-if="row.attachmentList" class="attachment-info">
                      <el-link type="primary" :underline="false">
                        <el-icon>
                          <Document />
                        </el-icon>
                        {{ row.attachmentList.fileName }}
                      </el-link>
                      <el-button
                        size="small"
                        link
                        type="danger"
                        @click.stop="handleRemoveAttachment(row, $index)"
                      >
                        移除
                      </el-button>
                    </div>
                    <el-button v-else size="small" link type="primary">
                      <el-icon> <Upload /> </el-icon>上传
                    </el-button>
                  </el-upload>
                </div>
                <!-- <div  class="attachment-display">
                  <el-link v-if="row.attachmentList && row.attachmentList.fileContent" type="primary" :underline="false"
                    @click="handleDownloadAttachment(row)">
                    <el-icon>
                      <Document />
                    </el-icon>
                    {{ row.attachmentList.fileName || "查看附件" }}
                  </el-link>
                  <div v-else class="no-attachment">无附件</div>
                </div> -->
              </template>
              <!-- 取证日期列插槽 -->
              <template #qzDate="{ row }">
                <!-- v-if="row.isEditing" -->
                <el-date-picker
                  v-model="row.qzDate"
                  type="date"
                  format="YYYY-MM-DD"
                  :title="row.qzDate"
                  value-format="YYYY-MM-DD"
                  style="width: 120px"
                  placeholder="请选择"
                />
                <!-- <span v-else>{{ row.qzDate }}</span> -->
              </template>
              <!-- 有效日期列插槽 -->
              <template #validDate="{ row }">
                <!-- v-if="row.isEditing" -->
                <el-date-picker
                  v-model="row.validDate"
                  type="date"
                  format="YYYY-MM-DD"
                  :title="row.validDate"
                  value-format="YYYY-MM-DD"
                  style="width: 120px"
                  placeholder="请选择"
                />
                <!-- <span v-else>{{ row.validDate }}</span> -->
              </template>
              <!--操作列插槽-->
              <template #over="{ row, $index }">
                <el-button
                  link
                  type="primary"
                  @click="handleDeleteCertificate(row, $index)"
                  >删除</el-button
                >
              </template>
            </CustomTable>
          </div>
        </div>
      </template>
    </GridLayout>
    <!-- 进度条 -->
    <ProgressBar ref="progressBar" />
    <QRCode ref="QRCodeRef" @uploadok="qrUploadok"></QRCode>
  </div>
</template>

<script setup>
//引入接口
import {
  WelderQual_G01_post,
  WelderQual_G02_get,
  WelderQual_G03_save,
  WelderQual_G04_delete,
  WelderQual_G06_post,
  WelderQual_G07_get,
  WelderQual_G10_get,
  WelderQual_G11_get,
  WelderQual_G12_get,
  WelderQual_G09_get,
  WelderQual_G13_get,
  WelderQual_G05_export,
} from "@/api/GYHJZC003/index.js"
// 引入进度条组件
import ProgressBar from "@/components/ProgressBar/index.vue"
import CustomTable from "@/components/CustomTableE/index.vue"
import GridLayout from "@/components/GridLayout/index.vue"
import QRCode from "./components/QRCode.vue"
import * as XLSX from "xlsx"
import { Upload, Document } from "@element-plus/icons-vue"
import UserAvatar from "./components/userAvatar.vue"
const { proxy } = getCurrentInstance()
import request from "@/utils/request"
import { mergeColumns } from "@/utils/columnUtil"
const upimg = ref(null)
const welderInforef = ref(null)
let currentRow = ref(null)
const userList = ref([])
const QRCodeRef = ref(null)
/**
 * 身份证号校验器
 */
const validateIdCard = (rule, value, callback) => {
  if (!value) {
    callback()
    return
  }

  // 身份证号正则校验：18位，前17位数字，最后一位数字或X/x
  const reg = /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}[\dXx]$/
  if (!reg.test(value)) {
    callback(new Error("请输入正确的18位身份证号格式"))
    return
  }

  // 校验码验证
  const factor = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2]
  const parity = [1, 0, "X", 9, 8, 7, 6, 5, 4, 3, 2]
  let sum = 0
  const ai = value.substring(0, 17).toUpperCase()
  const wi = value.substring(17, 18).toUpperCase()

  for (let i = 0; i < 17; i++) {
    sum += parseInt(ai[i]) * factor[i]
  }

  const code = parity[sum % 11]
  if (code.toString() !== wi) {
    callback(new Error("身份证号校验码错误，请检查"))
    return
  }

  callback()
}

/**
 * 身份证号输入处理 - 只允许输入数字和X
 */
const handleIdCardInput = value => {
  if (!value) {
    form.value.hgXfz = ""
    return
  }

  // 移除非数字和X/x的字符
  const cleaned = value.replace(/[^\dXx]/g, "")
  // 限制长度为18位
  form.value.hgXfz = cleaned.slice(0, 18)
}

/**
 * 身份证号失去焦点时的格式化
 */
const handleIdCardBlur = () => {
  if (!form.value.hgXfz) return

  // 将最后一位统一转为大写
  const idCard = form.value.hgXfz
  if (idCard.length === 18) {
    form.value.hgXfz = idCard.substring(0, 17) + idCard.substring(17).toUpperCase()
  }
}
const rules = {
  hgName: [{ required: true, message: "请输入焊工姓名", trigger: "change" }],
  hgGyh: [{ required: true, message: "请输入钢印号", trigger: "blur" }],
  hgSex: [{ required: true, message: "请选择性别", trigger: "change" }],
  // classify: [{ required: true, message: "请输入分类", trigger: "blur" }],
  // hgXfz: [
  //   { required: true, message: "请输入身份证号", trigger: "blur" },
  //   {
  //     validator: validateIdCard,
  //     trigger: "blur",
  //   },
  // ],
  // companyId: [{ required: true, message: "请输入所属厂区", trigger: "blur" }],
}

// 当前搜索文本
const currentSearchText = ref("")
import { h, ref, onMounted } from "vue"
import { ElMessage, ElMessageBox } from "element-plus"

const open = ref(false)
const loading = ref(false)
const ids = ref([])
const total = ref(0)
const title = ref("")
const wpssRightPanelWidth = ref(null)
const standardOptions = ref([])
const certificateItemOptionsMap = ref({})
const companyOptions = ref([])

// 组件引用
const progressBar = ref(null)
const customTableRef = ref(null)
const gridLayoutRef = ref(null)
const photoInputRef = ref(null)
const certificateRef = ref(null)

const isAddMode = ref(false)
const showRightPanel = ref(false)
const showGridIcon = ref(true)
const currentRowIndex = ref(-1)
const isLoading = ref(false)
const hasMoreData = ref(true)
const activeTab = ref("0")
const tabList = ref([
  {
    name: "焊工资质管理",
    value: "0",
  },
  {
    name: "焊工资质一览表",
    value: "1",
  },
])

/** 点击切换tab页 */
const changeActiveTab = async tab => {
  gridLayoutRef.value.closeRight()
  activeTab.value = tab
  queryParams.value.pageNum = 1
  // 在这里根据切换页修改表格绑定
  if (tab === "0" || tab === 0) {
    // 此处为焊工资质管理的绑定列，默认为这个
    let list = [
      {
        columnCode: "hgGyh",
        columnName: "钢印号",
        columnWidth: 200,
        filterable: true,
      },
      {
        columnCode: "hgName",
        columnName: "焊工姓名",
        columnWidth: 170,
        filterable: true,
      },
      {
        columnCode: "hgSex",
        columnName: "性别",
        columnWidth: 170,
        filterable: true,
      },
      {
        columnCode: "hgXfz",
        columnName: "身份证号",
        filterable: true,
      },
      {
        columnCode: "classify",
        columnName: "分类",
        columnWidth: 180,
        filterable: true,
      },
      {
        columnCode: "companyId",
        columnName: "所属厂区",
        columnWidth: 160,
        filterable: true,
      },
      {
        columnCode: "hgStatus",
        columnName: "状态",
        columnWidth: 180,
        filterable: true,
      },
      {
        columnCode: "soonExpireCertNum",
        columnName: "即将到期证书",
        filterable: true,
      },
    ]
    let params = {
      billName: "焊工资质管理",
    }
    let res = await WelderQual_G09_get(params)
    if (res.code == 200) {
      tableColumns.value = mergeColumns(res.data, list)
      tableColumns.value = tableColumns.value.map(val => ({
        ...val,
        filterable: true,
        sortable:true,
      }))
    }

    getList()
  } else if (tab === 1 || tab === "1") {
    let list = [
      {
        columnCode: "hgGyh",
        columnName: "钢印号",
        columnWidth: 200,
        filterable: true,
      },
      {
        columnCode: "hgName",
        columnName: "焊工姓名",
        columnWidth: 170,
        filterable: true,
      },
      {
        columnCode: "hgSex",
        columnName: "性别",
        columnWidth: 170,
        filterable: true,
      },
      {
        columnCode: "hgXfz",
        columnName: "身份证号",
        filterable: true,
      },
      {
        columnCode: "examBz",
        columnName: "分类",
        columnWidth: 180,
        filterable: true,
      },
      {
        columnCode: "companyId",
        columnName: "所属厂区",
        columnWidth: 160,
        filterable: true,
      },
      {
        columnCode: "hgStatus",
        columnName: "状态",
        columnWidth: 180,
        filterable: true,
      },
      {
        columnCode: "standard",
        columnName: "标准",
        columnWidth: 100,
        filterable: true,
      },
      {
        columnCode: "certificateItem",
        columnName: "证书项",
        filterable: true,
      },
      {
        columnCode: "certificateCode",
        columnName: "证书编号",
        columnWidth: 130,
        filterable: true,
      },
      {
        columnCode: "attachment",
        columnName: "附件",
        columnWidth: 120,
        filterable: true,
      },
      {
        columnCode: "certificationDate",
        columnName: "取证日期",
        columnWidth: 130,
        filterable: true,
      },
      {
        columnCode: "validDate",
        columnName: "有效日期",
        columnWidth: 130,
        filterable: true,
      },
    ]

    let params = {
      billName: "焊工资质一览表",
    }
    let res = await WelderQual_G09_get(params)
    if (res.code == 200) {
      tableColumns.value = mergeColumns(res.data, list)
      tableColumns.value = tableColumns.value.map(val => ({
        ...val,
        filterable: true,
        sortable:true,
      }))
    }

    getLists()
  }
}

const form = ref({})

const queryParams = ref({
  pageNum: 1,
  listWhere: "0",
  pageSize: 500,
  searchValue: "",
})
const tableData = ref([])

// 表格列配置（默认焊工资质管理)
const tableColumns = ref([])

// 证书信息模拟数据
const certificateData = ref([])

// 证书信息表格列配置
const certificateColumns = ref([
  {
    columnCode: "examBz",
    columnName: "标准",

    slot: "examBz",
  },
  {
    columnCode: "hjzzName",
    columnName: "证书项",
    slot: "hjzzName",
  },
  {
    columnCode: "certNo",
    columnName: "证书编号",
    columnWidth: 130,
    slot: "certNo",
  },
  {
    columnCode: "attachmentList",
    columnName: "附件",
    columnWidth: 120,
    slot: "attachmentList",
  },
  {
    columnCode: "qzDate",
    columnName: "取证日期",
    columnWidth: 130,
    slot: "qzDate",
  },
  {
    columnCode: "validDate",
    columnName: "有效日期",
    columnWidth: 130,
    slot: "validDate",
  },
  {
    columnCode: "over",
    columnName: "操作",
    slot: "over",
    columnWidth: 90,
    fixed: "right",
  },
])

/**
 * 头像上传成功
 * */
const uploadok = res => {
  console.log(res)
  if (res.code === 200) {
    form.value.hgPic = res.fileName
  }
}

/** 二维码上传成功 */
const qrUploadok = res => {
  if (res.code === 200) {
    form.value.QRUrl = res.fileName
  }
}
/** 查询焊工资质一览列表 */
function getLists() {
  loading.value = true
  WelderQual_G01_post(queryParams.value).then(response => {
    tableData.value = response.data
    total.value = response.total
    loading.value = false
  })
  // 暂时使用本地数据模拟
  loading.value = false
}

const formatSelectOptions = list => {
  if (!Array.isArray(list)) return []

  return list
    .filter(item => item !== null && item !== undefined && String(item).trim() !== "")
    .map(item => {
      const value = String(item)
      return {
        label: value,
        value,
      }
    })
}

const getCertificateItemOptions = examBz => {
  if (!examBz) return []
  return certificateItemOptionsMap.value[examBz] || []
}

const getCertificateItemOptionsByStandard = async examBz => {
  if (!examBz) return []
  if (certificateItemOptionsMap.value[examBz]) {
    return certificateItemOptionsMap.value[examBz]
  }

  try {
    const res = await WelderQual_G11_get({ hjzzBz: examBz })
    const options = formatSelectOptions(res?.data)
    certificateItemOptionsMap.value = {
      ...certificateItemOptionsMap.value,
      [examBz]: options,
    }
    return options
  } catch (error) {
    console.error("证书项下拉数据获取失败:", error)
    certificateItemOptionsMap.value = {
      ...certificateItemOptionsMap.value,
      [examBz]: [],
    }
    ElMessage.error("证书项下拉数据获取失败")
    return []
  }
}

const handleCertificateStandardChange = async row => {
  row.hjzzName = ""
  await getCertificateItemOptionsByStandard(row.examBz)
}

const handleCertificateItemVisible = async (row, visible) => {
  if (!visible || !row.examBz) return
  await getCertificateItemOptionsByStandard(row.examBz)
}

const getCertificateSelectOptions = async () => {
  try {
    const standardRes = await WelderQual_G10_get()
    standardOptions.value = formatSelectOptions(standardRes?.data)
  } catch (error) {
    console.error("标准下拉数据获取失败:", error)
    standardOptions.value = []
    ElMessage.error("标准下拉数据获取失败")
  }
}

/** 查询列表 */
function getList() {
  loading.value = true
  WelderQual_G07_get(queryParams.value).then(response => {
    tableData.value = response.data
    total.value = response.total
    loading.value = false
  })
  // 暂时使用本地数据模拟
  loading.value = false
}

const handleAdd = async () => {
  // 创建新行的唯一标识
  const newRowId = `new_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

  // 创建空数据行
  const newRow = {
    rowId: newRowId,
    isadd: true,
    hgPic: "",
    QRUrl: "",
    hgGyh: "",
    hgName: "",
    hgSex: "",
    hgXfz: "",
    examBz: "",
    companyId: "",
    hgStatus: "有效",
    soonExpireCertNum: "",
  }

  // 在表格末尾添加新行
  // tableData.value.push(newRow)

  // 选中新增的行
  const newIndex = tableData.value.length - 1
  customTableRef.value.setCurrentRow(newRow)
  currentRowIndex.value = newIndex
  form.value = { ...newRow }
  certificateData.value = []
  // 自动打开右侧面板（如果未打开）
  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }
}

/** 保存按钮操作 */
const handleSave = async () => {
  // if(!form.value.hgPic){
  //    ElMessage.error("请先上传照片！")
  //   return false
  // }
  welderInforef.value.validate(async valid => {
    if (!valid) return
    console.log("保存方法调用")
    form.value = {
      ...form.value,
      certificateList: certificateData.value,
    }
    if(form.value.classify=='O' && form.value.hgEmpNo==''){
      ElMessage.error("请输入员工编号")
      return false

    }





    const empNo = String(form.value.hgEmpNo ?? "").trim()
    if (empNo && !form.value.QRUrl) {
      try {
        const qrRes = await QRCodeRef.value?.generateAndUpload(form.value)
        if (qrRes?.code === 200) {
          form.value.QRUrl = qrRes.fileName
        } else {
          ElMessage.error(qrRes?.msg || "二维码上传失败")
          return
        }
      } catch (error) {
        console.error("保存前二维码生成失败:", error)
        ElMessage.error(error?.message || "二维码生成失败，无法保存")
        return
      }
    }

    const rs = await WelderQual_G03_save(form.value)
    if (rs.code === 200) {
      ElMessage.success("保存成功")
      form.value.isadd = false
      form.value.hgNo = rs.data?.hgNo
      getList()
    } else {
      ElMessage.error("保存失败")
    }
  })
}

/** 删除按钮操作 */
const handeleDelete = async () => {
  // 首先确定是否有选中的行
  if (form.value && Object.keys(form.value).length > 0) {
    ElMessageBox.confirm(
      "确认删除焊工姓名为：" + form.value.hgName + "的焊工资质数据？",
      "提示",
      {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      },
    )
      .then(() => {
        // 删除逻辑
        deleteRow(form.value)
      })
      .catch(() => {
        console.log("取消删除")
      })
  } else {
    ElMessage.warning("请选择要删除的行数据！")
  }
}
const deleteRow = async row => {
  // 删除逻辑
  const res = await WelderQual_G04_delete([
    { name: row.hgName, gqh: row.hgGyh, hgNo: currentRow.value.hgNo },
  ])
  if (res.code === 200) {
    const index = tableData.value.findIndex(item => item.hgGyh === row.hgGyh)
    if (index !== -1) {
      tableData.value.splice(index, 1)
      ElMessage.success("删除成功")
      gridLayoutRef.value.closeRight()
      form.value = {}
    }
  }
}
// 处理面板切换事件
const handlePanelToggle = isOpen => {
  showRightPanel.value = isOpen

  // 如果关闭右侧面板，重置新增模式
  if (!isOpen) {
    isAddMode.value = false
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
  // queryParams.value.searchValue = currentSearchText.value;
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
const handleRowDBClick = async (row, rowIndex) => {
  currentRow.value = row
  isAddMode.value = false

  upimg.value.openshow(row.hgPic)
  const index = tableData.value.findIndex(item => item.rowId === row.rowId)
  // form.value = {
  //   ...JSON.parse(JSON.stringify(row)),
  // };
  currentRowIndex.value = index
  //查询详情
  const res = await WelderQual_G02_get({ name: row.hgName, gqh: row.hgGyh })
  if (res.code === 200) {
    form.value = {
      ...res.data,
      isadd: false,
    }
    certificateData.value = Array.isArray(res.data.certificateList)
      ? res.data.certificateList.filter(item => item != null)
      : []
    if (activeTab.value === "1" || activeTab.value === 1) return
    if (!showRightPanel.value && gridLayoutRef.value) {
      gridLayoutRef.value.toggleRightPanel()
    }
  }
}

const handleRowClick = async (row, rowIndex) => {
  currentRow.value = row
  isAddMode.value = false

  upimg.value.openshow(row.hgPic)
  const index = tableData.value.findIndex(item => item.rowId === row.rowId)
  // form.value = {
  //   ...JSON.parse(JSON.stringify(row)),
  // };
  currentRowIndex.value = index
  //查询详情
  const res = await WelderQual_G02_get({ name: row.hgName, gqh: row.hgGyh })
  if (res.code === 200) {
    form.value = {
      ...res.data,
      isadd: false,
    }
    certificateData.value = Array.isArray(res.data.certificateList)
      ? res.data.certificateList.filter(item => item != null)
      : []
    if (activeTab.value === "1" || activeTab.value === 1) return
  }

  //打开右侧弹窗
  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }
}

/**
 * 姓名转拼音 */
import { pinyin } from "pinyin-pro"
/**
 * 姓名转拼音 */
const inputxm = value => {
  if (!value) {
    form.value.hgEName = ""
    return
  }

  try {
    // 使用 pinyin-pro 转换
    // toneType: 'none' (无声调), type: 'array' (数组格式)
    const result = pinyin(value, {
      toneType: "none",
      type: "array",
    })
    // 将数组合并为字符串
    form.value.hgEName = result.join(" ")
  } catch (error) {
    console.error("拼音转换失败:", error)
    form.value.hgEName = ""
  }
}

// 刷新
const handleRefresh = () => {
  currentSearchText.value = ""
  queryParams.value = {
    searchValue: "",
    pageNum: 1,
    pageSize: 200,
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
        <title>${currentTabName}PQR数据打印</title>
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
            <div class="print-title">${currentTabName} 焊工资质管理数据表</div>
          </div>

          <div class="print-info">
            <div>
              <span class="print-info-item">打印时间：${printTime}</span>
              <span class="print-info-item">数据总数：${rows.length} 条</span>
              <span class="print-info-item">类型：${currentTabName}</span>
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
const handleExport = () => {
  if (!tableData.value || tableData.value.length === 0) {
    ElMessage.warning("没有数据可导出")
    return
  }

  // 准备导出数据
  const exportData = tableData.value.map(row => {
    const exportRow = {}
    tableColumns.value.forEach(col => {
      exportRow[col.columnName] = row[col.columnCode] || ""
    })
    return exportRow
  })

  // 创建工作簿
  const ws = XLSX.utils.json_to_sheet(exportData)
  const wb = XLSX.utils.book_new()
  const sheetName =
    tabList.value.find(tab => tab.value === activeTab.value)?.name || "数据"
  XLSX.utils.book_append_sheet(wb, ws, `${sheetName}数据`)

  // 设置列宽
  const colWidths = tableColumns.value.map(col => ({
    wch: Math.min(Math.max(col.columnName.length * 2, 12), 30),
  }))
  ws["!cols"] = colWidths

  // 导出文件
  XLSX.writeFile(wb, `${sheetName}_数据导出_${new Date().toLocaleDateString()}.xlsx`)
  ElMessage.success("导出成功")
}

// 导出二维码
const handleExportQR = async () => {
  let res = await WelderQual_G05_export()
  ElMessage.success("导出成功")
  const url = URL.createObjectURL(res)
  const a = document.createElement("a")
  a.href = url
  a.download = `焊工二维码.xlsx`
  a.click()
  URL.revokeObjectURL(url)
}

/**
 * 将Excel导入的数据转换为焊工资质表格所需格式
 */
const transformWelderExcelData = excelData => {
  const result = []

  excelData.forEach((row, index) => {
    const hgGyh = row["钢印号(必填)"] || row["钢印号"] || ""
    const rowId = `${hgGyh}_${Date.now()}_${index}`

    // 创建焊工数据对象
    const newRow = {
      rowId: rowId,
      hgGyh: hgGyh,
      hgName: row["焊工姓名(必填)"] || row["焊工姓名"] || "",
      hgEName: row["拼音(选填)"] || row["拼音"] || "",
      hgSex: row["性别(选填)"] || row["性别"] || "",
      hgXfz: row["身份证号(选填)"] || row["身份证号"] || "",
      examBz: row["分类(选填)"] || row["分类"] || "",
      companyId: row["所属厂区(选填)"] || row["所属厂区"] || "",
      hgStatus: row["状态(选填)"] || row["状态"] || "",
      soonExpireCertNum: row["即将到期证书(选填)"] || row["即将到期证书"] || "",
    }

    result.push(newRow)
  })

  return result
}

/**
 * 检查钢印号是否与现有的重复
 */
const validateStampNumberDuplicates = importData => {
  const existingStampSet = new Set()
  tableData.value.forEach(item => {
    if (item.hgGyh) {
      existingStampSet.add(item.hgGyh)
    }
  })

  const duplicateStampSet = new Set()
  importData.forEach(item => {
    if (item.hgGyh && existingStampSet.has(item.hgGyh)) {
      duplicateStampSet.add(item.hgGyh)
    }
  })

  const duplicates = Array.from(duplicateStampSet).map(stamp => ({
    hgGyh: stamp,
  }))

  return {
    hasDuplicate: duplicates.length > 0,
    duplicates: duplicates,
  }
}

/**
 * 按钢印号排序
 */
const sortByStampNumber = data => {
  return [...data].sort((a, b) => {
    const stampA = a.hgGyh || ""
    const stampB = b.hgGyh || ""

    const numA = parseInt(stampA.match(/\d+/)?.[0] || 0)
    const numB = parseInt(stampB.match(/\d+/)?.[0] || 0)

    if (!isNaN(numA) && !isNaN(numB)) {
      return numA - numB
    }

    return stampA.localeCompare(stampB)
  })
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

/**
 * 解析Excel文件为json对象
 */
const parseExcelFile = data => {
  const workbook = XLSX.read(data, { type: "array" })
  const firstSheet = workbook.Sheets[workbook.SheetNames[0]]
  const jsonData = XLSX.utils.sheet_to_json(firstSheet)
  return jsonData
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
      const data = await readExcelFile(file)
      const jsonData = parseExcelFile(data)

      if (!jsonData || jsonData.length === 0) {
        ElMessage.warning("导入的Excel无数据或数据格式不正确！")
        return
      }

      const importedData = transformWelderExcelData(jsonData)
      const validationResult = validateStampNumberDuplicates(importedData)

      // 过滤掉重复的数据
      const newData = importedData.filter(item => {
        return !tableData.value.some(existing => existing.hgGyh === item.hgGyh)
      })

      if (newData.length === 0) {
        ElMessage.warning("所有数据均已存在，无新数据可导入")
        return
      }

      if (validationResult.hasDuplicate) {
        const duplicateList = validationResult.duplicates
          .map(item => item.hgGyh)
          .join("、")
        ElMessageBox.alert(
          `导入的Excel数据有以下钢印号与现有数据重复：${duplicateList}，这些数据将被跳过！`,
          "数据重复警告",
          {
            confirmButtonText: "确定",
            type: "warning",
          },
        )
      }

      //const sortData = sortByStampNumber([...tableData.value, ...newData]);
      /*tableData.value = sortData;
      ElMessage.success(`成功导入 ${newData.length} 条数据！`);*/
      importfun(newData)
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
/*导入*/
const importfun = async data => {
  const res = await WelderQual_G06_post(data)
  if (res.code == 200) {
    ElMessage.success("导入成功")
    getList()
  }
}
/**
 * 点击导入模板事件
 */
const handleImportTemplate = () => {
  // 焊工资质导入模板
  const templateConfig = {
    name: "焊工资质导入模板",
    columns: [
      { header: "钢印号", width: 18, required: true },
      { header: "焊工姓名", width: 15, required: true },
      { header: "拼音", width: 15, required: false },
      { header: "性别", width: 10, required: false },
      { header: "身份证号", width: 22, required: false },
      { header: "分类", width: 15, required: false },
      { header: "所属厂区", width: 15, required: false },
      { header: "状态", width: 12, required: false },
      { header: "即将到期证书", width: 20, required: false },
    ],
  }

  // 创建表头
  const headers = templateConfig.columns.map(col =>
    col.required ? `${col.header}(必填)` : `${col.header}(选填)`,
  )

  // 构建工作表数据
  const sheetData = [headers]
  // 可选：添加示例数据行
  if (templateConfig.example) {
    sheetData.push(templateConfig.example)
  }

  // 创建工作簿和工作表
  const ws = XLSX.utils.aoa_to_sheet(sheetData)
  ws["!cols"] = templateConfig.columns.map(col => ({ wch: col.width }))

  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, templateConfig.name)

  XLSX.writeFile(wb, `${templateConfig.name}.xlsx`)
  ElMessage.success("模板下载成功！")
}

// 其他辅助方法
const handleColumnChange = columns => {
  console.log("列配置变更", columns)
}

const handleCellUpdate = (row, column, value) => {
  console.log("单元格更新", row, column, value)
}

/**
 * 证书信息添加按钮
 */
const handleAddCertifate = () => {
  // 在证书信息表格后面新增一行
  const newRowInex = certificateData.value.length
  // 创建新证书的唯一标识
  const newRowId = `cert_new_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  // 创建新的空证书行
  const newCertificate = {
    rowId: newRowId,
    examBz: "",
    hjzzName: "",
    certNo: "",
    attachment: "",
    qzDate: "",
    validDate: "",
    // 添加编辑状态标记
    isEditing: true,
    // 添加临时标记，表示是新增的行
    isNew: true,
  }
  // 在证书表格末尾添加新行
  certificateData.value.push(newCertificate)
}

// 附件上传处理方法
const handleAttachmentChange = (file, row) => {
  const fileObj = file.raw

  // 验证文件类型
  const allowedTypes = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "image/jpeg",
    "image/png",
  ]
  if (!allowedTypes.includes(fileObj.type)) {
    ElMessage.error("请上传 PDF、DOC、DOCX、JPG、PNG 格式的文件")
    return false
  }
  uploadFiles(fileObj, row)
  /*// 读取文件内容
  const reader = new FileReader();
  reader.onload = (e) => {
    // 存储附件信息为对象格式
    row.attachment = {
      name: fileObj.name,
      url: e.target.result,  // base64 格式
      size: fileObj.size,
      type: fileObj.type,
      lastModified: fileObj.lastModified
    };
    ElMessage.success('文件上传成功');
  };
  reader.readAsDataURL(fileObj);*/

  // 如果需要上传到服务器，可以在这里调用上传接口
  // uploadToServer(fileObj).then(res => {
  //   row.attachment = {
  //     name: fileObj.name,
  //     url: res.data.url,
  //     size: fileObj.size
  //   };
  // });

  return true
}
/**
 * 上传文件
 * @param {Array} files - 文件数组
 */
const uploadFiles = async (file, index) => {
  // 显示进度条
  if (progressBar.value) {
    progressBar.value.start()
  }
  try {
    const uploadedFiles = []

    // 创建FormData对象
    const formData = new FormData()
    formData.append("file", file)
    formData.append("pathName", "hgzz")
    // 调用上传接口
    console.log("formData>>>>>>>>>>>", formData)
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
      certificateData.value[index].attachmentList = {
        fileName: result.newFileName,
        fileContent: result.url,
        url: result.url,
      }
    } else {
      ElMessage.error(`${file.name} 上传失败：${result.msg}`)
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
// 移除附件
const handleRemoveAttachment = (row, index) => {
  row.attachmentList = null
  // certificateData.value[index].attachmentList = null;
  ElMessage.info("已移除附件")
}

// 下载/预览附件
const handleDownloadAttachment = row => {
  if (!row.attachmentList || !row.attachmentList.fileContent) {
    ElMessage.warning("无附件可查看")
    return
  }

  // 或者在浏览器中预览PDF
  //if (row.attachmentList.type === 'application/pdf') {
  window.open(row.attachmentList.fileContent, "_blank")
  //}
}

// 删除证书行
const handleDeleteCertificate = (row, index) => {
  // 先确认是否删除
  ElMessageBox.confirm(
    `确定要删除证书"${row.hjzzName || row.certNo || "该项"}"吗？`,
    "删除确认",
    {
      confirmButtonText: "确定删除",
      cancelButtonText: "取消",
      type: "warning",
    },
  )
    .then(() => {
      // 确认删除，从数组中移除
      certificateData.value.splice(index, 1)
      ElMessage.success("删除成功")
    })
    .catch(() => {
      console.log("取消删除")
    })
}

const getCompanyOptions = async () => {
  try {
    const res = await WelderQual_G12_get()
    companyOptions.value = Array.isArray(res?.data) ? res.data : []
  } catch (error) {
    companyOptions.value = []
    console.error("获取所属厂区失败:", error)
    ElMessage.error("获取所属厂区失败")
  }
}

// table行颜色切换
// table行背景色切换
const tableRowClassName = ({ row, rowIndex }) => {
  if (row.validType) {
    return "welderInformationRow"
  }
}

// 生命周期钩子
onMounted(() => {
  changeActiveTab("0")
  getList()
  getCertificateSelectOptions()
  getCompanyOptions()
  getWelderQualUser()
})

const getWelderQualUser = async () => {
  let res = await WelderQual_G13_get()
  if (res.code == 200) {
    userList.value = res.data
  }
}

const queryUserNameSuggestions = (queryString, cb) => {
  const list = Array.isArray(userList.value) ? userList.value : []
  const keyword = String(queryString ?? "").trim().toLowerCase()
  const results = keyword
    ? list.filter(item => String(item?.hgName ?? "").toLowerCase().includes(keyword))
    : list

  cb(
    results.map(item => ({
      value: item.hgName,
      userId: item.userId,
      hgName: item.hgName,
      hgEmpNo: item.hgEmpNo,
    })),
  )
}

const applySelectedUser = rowData => {
  if (!rowData) return
  form.value.userId = rowData.userId
  form.value.hgName = rowData.hgName
  form.value.hgEmpNo = rowData.hgEmpNo
  inputxm(rowData.hgName)
}

const handleUserNameSelect = item => {
  applySelectedUser(item)
}

const handleUserNameChange = value => {
  const name = String(value ?? "").trim()
  form.value.hgName = name
  const rowData = userList.value.find(item => item.hgName === name)
  if (rowData) {
    form.value.userId = rowData.userId
    form.value.hgEmpNo = rowData.hgEmpNo
  } else {
    form.value.userId = ""
  }
  inputxm(name)
}



const lookQR = async row => {
  try {
    await welderInforef.value.validate()
  } catch {
    return
  }

  const uploaded = await QRCodeRef.value?.open(row)
  if (uploaded) {
    handleSave()
  }
}
</script>
<style>
.welderInformationRow {
  background-color: red !important;
}

:deep(.el-range-input) {
  color: #000000 !important;
}
</style>

<style lang="scss" scoped>
/* 可以根据需要添加自定义样式 */
.app-container {
  margin: 0;
  padding: 4px;
  height: calc(100vh - 123px);
  position: relative;
  overflow: hidden;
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
      position: relative;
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
      // display: flex;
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
            margin-bottom: 15px;
            width: 100%;
            height: 36px;

            .el-form-item__label {
              color: #ffffff;
              font-weight: 500;
              font-size: 13px !important;
              line-height: 32px;
            }

            .el-input__wrapper,
            .el-textarea__wrapper {
              background-color: #fcfefd !important;
              border-radius: 8px !important;
              box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
                4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
              border: none !important;
              font-size: 13px !important;
              height: 32px;
            }

            .el-input__inner,
            .el-textarea__inner {
              color: #3f444d !important;
              font-size: 13px;
              height: 32px;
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

  .certificate-select {
    width: 100%;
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
  width: 165px;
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

.btn-styles {
  background-color: #3f444d;
  border-color: transparent;
  color: #ffffff;
  border-radius: 8px;
  box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
    -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75), 2px 2px 4px 0px rgba(0, 0, 0, 0.75);
  padding: 6px 18px;
  height: 36px;
  cursor: pointer;
  position: absolute;
  right: 2%;
}

.btn-styles.disabled {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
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

  img.qrcode-export-icon {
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
</style>
