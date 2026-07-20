<template>
  <div class="business-container">
    <!-- 使用栅栏布局组件 -->
    <GridLayout
        ref="gridLayoutRef"
        v-model:showRightPanel="showImportPanel"
        :showGridIcon="showGridIcon"
        :defaultRightPanelWidth="33"
        storageKey="importRightPanelWidth"
        @panel-toggle="handlePanelToggle"
    >
      <!-- 左侧面板内容 - 主表格 -->
      <template #left-panel>
        <page-header
            :show-import="true"
            :show-export="true"
            :has-selected="tableSelections.length > 0"
            @search="handleSearch"
            @reset="handleReset"
            @action="handleAction"
            @icon-click="handleIconClick"
        >
          <template #extra-buttons>
            <div class="icon-item" @click="handleRefresh">
              <el-icon><Refresh /></el-icon>
            </div>
          </template>
        </page-header>

        <!-- 自定义表格 -->
        <div class="table-container" ref="tableContainerRef" @scroll="handleTableScroll">
          <CustomTable
              ref="customTableRef"
              :data="tableData"
              :columns="tableColumns"
              :loading="loading"
              height="100%"
              :showSelection="true"
              :showTotalCount="true"
              @selection-change="handleSelectionChange"
              @column-change="handleColumnChange"
              @row-click="handleRowClick"
              @cell-update="handleCellUpdate"
              @sort-change="handleSortChange"
          >
            <!-- 自定义文件链接列 -->
            <template #fileLink="{ row }">
              <a v-if="row.fieldThree" :href="getFileUrl(row.fieldThree)" target="_blank" class="file-link">
                查看文件
              </a>
              <span v-else>无文件</span>
            </template>

            <!-- 自定义图片列 -->
            <template #imageLink="{ row }">
              <el-image
                  v-if="row.fieldFour"
                  :src="getImageUrl(row.fieldFour)"
                  :preview-src-list="[getImageUrl(row.fieldFour)]"
                  fit="cover"
                  class="business-image"
                  hide-on-click-modal
                  :z-index="2000"
              >
                <template #error>
                  <div class="image-error">
                    <el-icon><Picture /></el-icon>
                  </div>
                </template>
              </el-image>
              <span v-else>无图片</span>
            </template>
          </CustomTable>
          <!-- 底部加载中状态 -->
          <div class="loading-more" v-show="isLoading">
            <span class="loading-icon"></span>
            <span>加载中...</span>
          </div>
        </div>
      </template>

      <!-- 右侧面板内容 - 导入功能和新增功能 -->
      <template #right-panel>
        <div class="right-content-wrapper">
          <el-tabs v-model="activeTab" class="right-content">
            <el-tab-pane name="import">
              <template #label>
                <h3 class="panel-title">导入业务</h3>
              </template>
              <div v-if="activeTab === 'import'">
                <div class="detail-section">
                  <div class="panel-content form-content" >
                    <div class="upload-container">
                      <el-upload
                          ref="uploadRef"
                          class="upload-area"
                          :action="upload.url"
                          :limit="1"
                          :file-list="fileList"
                          :auto-upload="false"
                          :on-change="handleFileChange"
                          :on-remove="handleFileRemove"
                          :headers="upload.headers"
                          :disabled="upload.isUploading"
                          accept=".xlsx,.xls"
                          drag
                      >
                        <el-icon class="el-icon--upload"><upload-filled /></el-icon>
                        <div class="el-upload__text">
                          将文件拖到此处，或<em>点击上传</em>
                        </div>
                        <template #tip>
                          <div class="el-upload__tip">
                            <el-checkbox v-model="upload.updateSupport" />是否更新已存在的业务数据
                            <div class="upload-tip-text">
                              <span>请上传Excel文件，支持.xlsx和.xls格式，文件大小不超过10MB</span>
                              <el-link type="primary" :underline="false" @click="importTemplate">下载模板</el-link>
                            </div>
                          </div>
                        </template>
                      </el-upload>
                    </div>
                  </div>
                </div>
              </div>
            </el-tab-pane>

            <el-tab-pane name="add">
              <template #label>
                <h3 class="panel-title">新增业务</h3>
              </template>
              <div class="panel-content form-content">
                <el-form :model="newBusinessForm" :rules="formRules" ref="newBusinessFormRef" class="business-form">
                  <div class="form-scroll-content">
                    <div class="detail-section">
                      <div class="section-title">下拉单选：</div>
                      <div class="section-value">
                        <el-form-item prop="dropDownRadio">
                          <div class="input-wrapper">
                            <el-select
                                v-model="newBusinessForm.dropDownRadio"
                                placeholder="请选择"
                                filterable
                                class="custom-select"
                                @change="handleDropDownRadioChange"
                            >
                              <el-option
                                  v-for="item in dropDownRadioOptions"
                                  :key="item.dictValue"
                                  :label="item.dictLabel"
                                  :value="item.dictValue || ''"
                              ></el-option>
                            </el-select>
                          </div>
                        </el-form-item>
                      </div>
                    </div>

                    <div class="detail-section">
                      <div class="section-title">下拉多选：</div>
                      <div class="section-value">
                        <el-form-item prop="dropDownSelectMore">
                          <div class="input-wrapper">
                            <el-select
                                v-model="newBusinessForm.dropDownSelectMore"
                                multiple
                                placeholder="请选择"
                                filterable
                                collapse-tags
                                class="custom-select"
                                @change="handleDropDownSelectMoreChange"
                            >
                              <el-option
                                  v-for="item in dropDownSelectMoreOptions"
                                  :key="item.dictValue"
                                  :label="item.dictLabel"
                                  :value="item.dictValue || ' '"
                              ></el-option>
                            </el-select>
                          </div>
                        </el-form-item>
                      </div>
                    </div>

                    <div class="detail-section">
                      <div class="section-title">标签：</div>
                      <div class="section-value">
                        <el-form-item prop="label">
                          <div class="input-wrapper">
                            <el-select
                                v-model="newBusinessForm.label"
                                placeholder="请选择标签"
                                filterable
                                multiple
                                collapse-tags
                                class="custom-select"
                                @change="handleLabelChange"
                            >
                              <el-option
                                  v-for="item in labelDicts"
                                  :key="item.dictValue"
                                  :label="item.dictLabel"
                                  :value="item.dictValue">
                              </el-option>
                            </el-select>
                          </div>
                        </el-form-item>
                      </div>
                    </div>

                    <div class="detail-section">
                      <div class="section-title">PDF文件：</div>
                      <div class="section-value">
                        <el-form-item prop="pdfFile">
                          <div class="input-wrapper">
                            <el-upload
                                class="file-uploader"
                                :action="uploadUrl"
                                :data="{ pathName: 'pdf' }"
                                :limit="1"
                                :on-change="handlePdfChange"
                                :on-remove="handlePdfRemove"
                                :file-list="pdfFileList"
                                :headers="headers"
                                accept=".pdf"
                            >
                              <el-button type="primary">点击上传</el-button>
                              <template #tip>
                                <div class="el-upload__tip">支持PDF文件，大小不超过10MB</div>
                              </template>
                            </el-upload>
                          </div>
                        </el-form-item>
                      </div>
                    </div>

                    <div class="detail-section">
                      <div class="section-title">图片：</div>
                      <div class="section-value">
                        <el-form-item prop="imageFile">
                          <div class="input-wrapper">
                            <el-upload
                                class="image-uploader"
                                :action="uploadUrl"
                                :data="{ pathName: 'image' }"
                                :limit="1"
                                :on-change="handleImageChange"
                                :on-remove="handleImageRemove"
                                :file-list="imageFileList"
                                :headers="headers"
                                accept="image/*"
                                list-type="picture-card"
                            >
                              <el-icon><Plus /></el-icon>
                            </el-upload>
                          </div>
                        </el-form-item>
                      </div>
                    </div>

                    <div class="detail-section">
                      <div class="section-title">文本文件：</div>
                      <div class="section-value">
                        <el-form-item prop="textFile">
                          <div class="input-wrapper">
                            <el-upload
                                class="file-uploader"
                                :action="uploadUrl"
                                :limit="1"
                                :on-change="handleTextFileChange"
                                :on-remove="handleTextFileRemove"
                                :file-list="textFileList"
                                :headers="headers"
                                accept=".txt,.doc,.docx"
                            >
                              <el-button type="primary">点击上传</el-button>
                              <template #tip>
                                <div class="el-upload__tip">支持txt/doc/docx文件</div>
                              </template>
                            </el-upload>
                          </div>
                        </el-form-item>
                      </div>
                    </div>

                    <div class="detail-section">
                      <div class="section-title">文本框：</div>
                      <div class="section-value">
                        <el-form-item prop="textBox">
                          <div class="input-wrapper">
                            <el-input v-model="newBusinessForm.textBox" placeholder="请输入文本内容"></el-input>
                          </div>
                        </el-form-item>
                      </div>
                    </div>

                    <div class="detail-section">
                      <div class="section-title">数字框：</div>
                      <div class="section-value">
                        <el-form-item prop="numberBox">
                          <div class="input-wrapper">
                            <el-input-number v-model="newBusinessForm.numberBox" :min="0" :max="100"></el-input-number>
                          </div>
                        </el-form-item>
                      </div>
                    </div>

                    <div class="detail-section">
                      <div class="section-title">超链接：</div>
                      <div class="section-value">
                        <el-form-item prop="hyperlinks">
                          <div class="input-wrapper">
                            <el-input v-model="newBusinessForm.hyperlinks" placeholder="请输入URL链接"></el-input>
                          </div>
                        </el-form-item>
                      </div>
                    </div>

                    <div class="detail-section">
                      <div class="section-title">三键开关：</div>
                      <div class="section-value radio-value">
                        <el-form-item prop="threeKeySwitch">
                          <el-radio-group
                              v-model="newBusinessForm.threeKeySwitch"
                              class="three-switch-group"
                          >
                            <el-radio-button label="1">选项1</el-radio-button>
                            <el-radio-button label="2">选项2</el-radio-button>
                            <el-radio-button label="3">选项3</el-radio-button>
                          </el-radio-group>
                        </el-form-item>
                      </div>
                    </div>

                    <div class="detail-section">
                      <div class="section-title">计数器：</div>
                      <div class="section-value">
                        <el-form-item prop="counter">
                          <div class="input-wrapper">
                            <el-input-number v-model="newBusinessForm.counter" :min="0"></el-input-number>
                          </div>
                        </el-form-item>
                      </div>
                    </div>

                    <div class="detail-section">
                      <div class="section-title">状态：</div>
                      <div class="section-value radio-value">
                        <el-form-item prop="status">
                          <el-slider
                              v-model="newBusinessForm.status"
                              :show-tooltip="false"
                              :marks="{0: '禁用', 1: '正常'}"
                              :min="0"
                              :max="1"
                              :step="1"
                              style="width: 200px;"
                          />
                        </el-form-item>
                      </div>

                      <div class="detail-section">
                        <div class="section-title">日期：</div>
                        <div class="section-value">
                          <el-form-item prop="date">
                            <div class="input-wrapper">
                              <el-date-picker
                                  v-model="newBusinessForm.date"
                                  type="date"
                                  placeholder="选择日期"
                                  value-format="YYYY-MM-DD"
                              ></el-date-picker>
                            </div>
                          </el-form-item>
                        </div>
                      </div>

                      <div class="detail-section">
                        <div class="section-title">时间：</div>
                        <div class="section-value">
                          <el-form-item prop="hours">
                            <div class="input-wrapper">
                              <el-time-picker
                                  v-model="newBusinessForm.hours"
                                  placeholder="选择时间"
                                  value-format="HH:mm:ss"
                              ></el-time-picker>
                            </div>
                          </el-form-item>
                        </div>
                      </div>
                    </div>
                  </div>
                </el-form>
              </div>
            </el-tab-pane>
          </el-tabs>
        </div>
      </template>
    </GridLayout>

    <!-- 进度条 -->
    <ProgressBar ref="progressBar" />
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import { ElMessage, ElLoading } from 'element-plus'
import { Picture, UploadFilled } from "@element-plus/icons-vue"
import PageHeader from '@/components/PageHeader/index.vue'
import { getToken } from "@/utils/auth"
import CustomTable from '@/components/CustomTable/index.vue'
import GridLayout from '@/components/GridLayout/index.vue'
import ProgressBar from '@/components/ProgressBar/index.vue'
import { listBusiness, importBusiness, updateBusiness, addBusiness, delBusiness } from '@/api/subsystem/test1.js'
import { download } from '@/utils/request'
import { getDicts } from '@/api/system/dict/data';

// 组件引用
const tableContainer = ref(null)
const pageHeaderRef = ref(null)
const progressBar = ref(null)
const customTableRef = ref(null)
const gridLayoutRef = ref(null)
const uploadRef = ref(null)
// 表格选中项
const tableSelections = ref([])
// 数据状态
const tableData = ref([])
const loading = ref(false)
const showImportPanel = ref(false)
const showGridIcon = ref(true)
const selectedRows = ref([])
const currentRowIndex = ref(-1)
const isLoading = ref(false)
const hasMoreData = ref(true)
// 标签字段选中值
const labelValue = ref('');
// 标签字典数据
const labelDicts = ref([
  { dictValue: '1', dictLabel: '重要标签' },
  { dictValue: '2', dictLabel: '普通标签' },
  { dictValue: '3', dictLabel: '测试标签' }
])
// 下拉单选选项
const dropDownRadioOptions = ref([
  { dictValue: '1', dictLabel: '选项一' },
  { dictValue: '2', dictLabel: '选项二' },
  { dictValue: '3', dictLabel: '选项三' }
])
// 下拉多选选项
const dropDownSelectMoreOptions = ref([
  { dictValue: '1', dictLabel: '多选A' },
  { dictValue: '2', dictLabel: '多选B' },
  { dictValue: '3', dictLabel: '多选C' }
])

// 下拉框字典数据
const dropdownDicts = ref([]);
// 表格列配置
const tableColumns = ref([
  { prop: 'id', label: 'ID', width: 100, sortable: true },
  { prop: 'businessIds', label: '业务id集合', minWidth: 120, sortable: true },
  { prop: 'dropDownSelectMoreList', label: '下拉多选集合', minWidth: 150 },
  { prop: 'labelList', label: '标签集合', minWidth: 120 },
  { prop: 'businessId', label: '业务id', width: 100, sortable: true },
  { prop: 'dropDownRadio', label: '下拉单选', minWidth: 120 },
  { prop: 'dropDownSelectMore', label: '下拉多选', minWidth: 120 },
  {
    prop: 'pdf',
    label: 'pdf文件',
    minWidth: 120,
    slot: 'fileLink',
    showOverflowTooltip: true
  },
  {
    prop: 'image',
    label: '图片',
    width: 120,
    slot: 'imageLink',
    align: 'center'
  },
  { prop: 'textFile', label: '文本文件', minWidth: 120 },
  { prop: 'textBox', label: '文本框', minWidth: 120 },
  { prop: 'numberBox', label: '数字框', minWidth: 120 },
  { prop: 'hyperlinks', label: '超链接', minWidth: 120 },
  { prop: 'threeKeySwitch', label: '三键开关', minWidth: 120 },
  { prop: 'counter', label: '计数器', minWidth: 120 },
  {
    prop: 'status',
    label: '状态',
    minWidth: 120,
    formatter: (row) => {
      return sys_normal_disable.value.find(item => item.dictValue === row.status)?.dictLabel || ''
    }
  },
  { prop: 'date', label: '日期', minWidth: 160, sortable: true },
  { prop: 'hours', label: '时间', minWidth: 160, sortable: true },
])
// 新增的文件列表ref
const pdfFileList = ref([])
const imageFileList = ref([])
const textFileList = ref([])
const { proxy } = getCurrentInstance();
const { sys_normal_disable,sys_label_type,sys_drop_down_radio,sys_drop_down_select_more }
    = proxy.useDict("sys_normal_disable","sys_label_type","sys_drop_down_radio","sys_drop_down_select_more");
// 文件上传处理方法
const handlePdfChange = (file, fileList) => {
  newBusinessForm.value.pdf = file.name
  pdfFileList.value = fileList
}

const handlePdfRemove = () => {
  newBusinessForm.value.pdf = ''
  pdfFileList.value = []
}

const handleImageChange = (file, fileList) => {
  newBusinessForm.value.image = file.name
  imageFileList.value = fileList
}

const handleImageRemove = () => {
  newBusinessForm.value.image = ''
  imageFileList.value = []
}

const handleTextFileChange = (file, fileList) => {
  newBusinessForm.value.textFile = file.name
  textFileList.value = fileList
}

const handleTextFileRemove = () => {
  newBusinessForm.value.textFile = ''
  textFileList.value = []
}
const uploadUrl = ref(import.meta.env.VITE_APP_BASE_API + "/common/upload");
const headers = ref({
  Authorization: "Bearer " + getToken()
});
// 表单验证规则
const formRules = {
  businessId: [
    { required: true, message: '请输入业务ID', trigger: 'blur' }
  ],
  dropDownRadio: [
    { required: true, message: '请选择下拉选项', trigger: 'change' }
  ],
}
// 查询参数
const queryParams = ref({
  pageNum: 1,
  pageSize: 20,
  businessId: undefined,
  dropDownRadio: undefined,
  status: undefined,
})
// 上传配置
const fileList = ref([])
const upload = ref({
  open: false,
  title: '导入',
  headers: { Authorization: 'Bearer ' + getToken() },
  url: '/system/business/import',
  updateSupport: false,
  isUploading: false
})

// 基础URL配置
const baseUrl = 'https://example.com/'

// 初始化加载数据
const loadData = async () => {
  try {
    loading.value = true
    progressBar.value?.start()
    const res = await listBusiness(queryParams.value)
    if (res.code === 200) {
      tableData.value = res.rows || []
    } else {
      ElMessage.error(res.msg || '获取业务列表失败')
    }
  } catch (error) {
    console.error('获取业务列表失败:', error)
    ElMessage.error('获取业务列表失败')
  } finally {
    loading.value = false
    progressBar.value?.complete()
  }
}
// 处理文件选择变化
const handleFileChange = (file, fileListParam) => {
  console.log('文件选择变化:', file, fileListParam);
  // 修正：更新当前组件的 fileList
  fileList.value = fileListParam;
};

// 处理文件移除
const handleFileRemove = (file, fileList) => {
  console.log('文件移除:', file, fileList);
};
onMounted(() => {
  loadData();
})
// 下拉单选选择变化处理方法
const handleDropDownRadioChange = (value) => {
  // 添加类型检查确保数组格式
  if (Array.isArray(value)) {
    newBusinessForm.value.dropDownSelectMoreList = value.map(v =>
        dropDownSelectMoreOptions.value.find(opt => opt.dictValue === v)?.dictLabel || v
    ).join(', ')
  }
};

// 下拉多选选择变化处理方法
const handleDropDownSelectMoreChange = (value) => {
  newBusinessForm.value.dropDownSelectMore = value;
  const selectedLabels = labelDicts.value.filter(item => value.includes(item.dictValue)).map(item => item.dictLabel);
};

// 标签选择变化处理方法
const handleLabelChange = (value) => {

  newBusinessForm.value.labelList = value;

  const selectedLabels = value.map(val =>
      labelDicts.value.find(item => item.dictValue === val)?.dictLabel
  );
};

// 获取完整文件URL
const getFileUrl = (path) => {
  return path.startsWith('http') ? path : `${baseUrl}${path}`
}

// 获取完整图片URL
const getImageUrl = (path) => {
  return path.startsWith('http') ? path : `${baseUrl}${path}`
}
// 处理搜索
const handleSearch = (value) => {
  queryParams.value.fieldOne = value
  queryParams.value.pageNum = 1
  hasMoreData.value = true
  loadData()
}
const handleReset = () => {
  // 这里可以添加重置逻辑
  console.log('执行重置操作');
};

// 定义 handleAction 方法
const handleAction = () => {
  // 这里可以添加操作逻辑
  console.log('执行操作');
};


// 处理图标点击
const handleIconClick = (icon) => {
  if (icon === 'add') {
    gridLayoutRef.value.toggleRightPanel();
    handleAdd()
  } else if (icon === 'delete') {
    handleDelete()
  } else if (icon === 'refresh') {
    handleRefresh()
  } else if (icon === 'file') {
    if (activeTab.value === 'add') {
      submitNewBusiness();
    } else if (activeTab.value === 'import') {
      submitImport();
    }
  }else if (icon === 'export') {
    // 处理导出操作
    handleExport()
  }else if (icon === 'import') {
    // 处理导入操作
    gridLayoutRef.value.toggleRightPanel();
    resetImportState()
  }
}

// 新增业务
const handleAdd = () => {
  activeTab.value = 'add'
  // 清空表单数据
  newBusinessForm.value = {
    dropDownRadio: '',
    dropDownSelectMore: '',
    label: '',
    businessIds: '',
    dropDownSelectMoreList: [], // 初始化下拉多选列表
    labelList: [], // 初始化标签列表
    pdf: '',
    image: '',
    textFile: '',
    textBox: '',
    numberBox: '',
    hyperlinks: '',
    threeKeySwitch: '',
    counter: '',
    status: '',
    date: '',
    hours: ''
  }
}
// 表单引用
const newBusinessFormRef = ref(null);
// 保存业务方法
const submitNewBusiness = async () => {
  try {
    // 确保表单引用存在
    if (!newBusinessFormRef.value) {
      throw new Error('表单引用未初始化');
    }

    // 验证表单
    await newBusinessFormRef.value.validate();

    // 启动进度条
    progressBar.value?.start();

    let res;
    const isAdd = true;
    const formData = {
      ...newBusinessForm.value,
      dropDownSelectMoreList: newBusinessForm.value.dropDownSelectMore
          .filter(v => v && !isNaN(v)) // 过滤空值和无效数字
          .map(v => Number(v)),        // 转换为数字
      // 保留原始字段用于显示（如果需要）
      dropDownSelectMore: newBusinessForm.value.dropDownSelectMore.join(','),
      businessIds: newBusinessForm.value.businessIds
          ? newBusinessForm.value.businessIds.split(',')
              .map(id => id.trim()) // 去除空格
              .filter(id => id !== '' && !isNaN(id)) // 过滤空字符串和非数字
              .map(Number) // 转换为数字
          : [],
      labelList: newBusinessForm.value.label
          .filter(v => v && !isNaN(v)) // 过滤无效值
          .map(Number), // 转换为数字数组
      label: newBusinessForm.value.label.join(','), // 转换为字符串
    };


    if (isAdd) {
      res = await addBusiness(formData);
    } else {
      res = await updateBusiness(newBusinessForm.value);
    }

    if (res.code === 200) {
      ElMessage.success('保存成功');
      // 重新加载数据
      loadData();

      // 关闭右侧面板
      if (showImportPanel.value && gridLayoutRef.value) {
        gridLayoutRef.value.toggleRightPanel();
      }

      // 重置表单数据
      newBusinessForm.value = {
        dropDownRadio: '',
        dropDownSelectMore: [],
      };

      // 清除表格选中状态
      if (customTableRef.value) {
        customTableRef.value.clearSelection();
      }
    } else {
      ElMessage.error(res.msg || '保存失败');
    }
  } catch (error) {
    console.error('保存失败:', error);
    console.error('保存错误详情:', err.response?.data);
    ElMessage.error(`保存失败: ${err.response?.data?.message || err.message}`);
    if (error.message !== '表单引用未初始化') {
      ElMessage.error('表单验证失败或保存过程出错');
    }
  } finally {
    // 完成进度条
    progressBar.value?.complete();
  }
};

// 导入保存方法
const submitImport = async () => {
  try {
    if (fileList.value.length === 0) {
      ElMessage.warning('请先选择要导入的文件');
      return;
    }

    // 启动进度条
    progressBar.value?.start();

    const formData = new FormData();
    formData.append('importFile', fileList.value[0].raw);
    formData.append('updateSupport', upload.value.updateSupport);
    const res = await importBusiness(formData);

    if (res.code === 200) {
      ElMessage.success('导入成功');
      // 重新加载数据
      loadData();
      // 清空文件列表
      fileList.value = [];
      // 关闭右侧面板
      if (showImportPanel.value && gridLayoutRef.value) {
        gridLayoutRef.value.toggleRightPanel();
      }
    } else {
      ElMessage.error(res.msg || '导入失败');
    }
  } catch (error) {
    console.error('导入失败:', error);
    ElMessage.error('导入过程出错');
  } finally {
    // 完成进度条
    progressBar.value?.complete();
  }
};

// 删除业务
const handleDelete = async () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请先勾选要删除的业务')
    return
  }

  const businessIds = selectedRows.value.map(row => row.businessId)

  try {
    progressBar.value?.start()

    const res = await delBusiness({ businessIds })

    if (res.code === 200) {
      ElMessage.success('删除成功')
      loadData()

      // 重置选中状态
      selectedRows.value = []
      currentRowIndex.value = -1

      if (customTableRef.value) {
        customTableRef.value.clearSelection()
      }
    } else {
      ElMessage.error(res.msg || '删除失败')
    }
  } catch (error) {
    console.error('删除业务失败:', error)
    ElMessage.error('删除失败')
  } finally {
    progressBar.value?.complete()
  }
}

// 刷新
const handleRefresh = () => {
  queryParams.value = {
    pageNum: 1,
    pageSize: 20,
    businessId: undefined,
    dropDownRadio: undefined,
    status: undefined
  }

  hasMoreData.value = true
  currentRowIndex.value = -1

  if (customTableRef.value) {
    customTableRef.value.clearSelection()
  }

  // 关闭右侧面板
  if (showImportPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }

  loadData()
}

// 处理行点击
const handleRowClick = (row, rowIndex) => {
  currentRowIndex.value = rowIndex
}

// 处理表格选择变化
const handleSelectionChange = (selection) => {
  selectedRows.value = selection
}

// 处理表格列顺序变化
const handleColumnChange = (newColumns) => {
  tableColumns.value = newColumns
}

// 处理排序变化
const handleSortChange = (sortInfo) => {
  const { prop, order } = sortInfo

  if (!prop || !order) {
    return
  }

  tableData.value.sort((a, b) => {
    let valueA = a[prop]
    let valueB = b[prop]

    valueA = valueA === null || valueA === undefined ? '' : valueA
    valueB = valueB === null || valueB === undefined ? '' : valueB

    if (typeof valueA === 'string' && typeof valueB === 'string') {
      if (order === 'ascending') {
        return valueA.localeCompare(valueB)
      }
      return valueB.localeCompare(valueA)
    }
    else if (typeof valueA === 'number' && typeof valueB === 'number') {
      if (order === 'ascending') {
        return valueA - valueB
      }
      return valueB - valueA
    }
    else if (prop.includes('Time') || prop.includes('Date')) {
      const dateA = valueA ? new Date(valueA).getTime() : 0
      const dateB = valueB ? new Date(valueB).getTime() : 0

      if (order === 'ascending') {
        return dateA - dateB
      }
      return dateB - dateA
    }
    else {
      if (order === 'ascending') {
        return valueA > valueB ? 1 : -1
      }
      return valueA < valueB ? 1 : -1
    }
  })
}

// 处理表格滚动
const handleTableScroll = (event) => {
  const { scrollTop, scrollHeight, clientHeight } = event.target

  if (scrollTop + clientHeight >= scrollHeight - 30) {
    if (hasMoreData.value && !isLoading.value) {
      console.log('加载更多数据...')
    }
  }
}

// 处理单元格更新
const handleCellUpdate = async (updateData) => {
  const { row, prop, newValue } = updateData

  try {
    progressBar.value?.start()

    const updateData = {
      businessId: row.businessId,
      [prop]: newValue
    }

    const res = await updateBusiness(updateData)

    if (res.code === 200) {
      ElMessage.success('更新成功')

      // 更新本地数据
      const index = tableData.value.findIndex(item => item.businessId === row.businessId)
      if (index !== -1) {
        tableData.value[index][prop] = newValue
      }
    } else {
      ElMessage.error(res.msg || '更新失败')
    }
  } catch (error) {
    console.error('更新业务失败:', error)
    ElMessage.error('更新失败')
  } finally {
    progressBar.value?.complete()
  }
}

// 新增业务表单数据
const newBusinessForm = ref({
  businessId: '',
  dropDownRadio: '',
  dropDownSelectMore: [],
  businessIds: '',
  dropDownSelectMoreList: '',
  labelList: [],
  businessId: '',
  pdf: '',
  image: '',
  textFile: '',
  textBox: '',
  numberBox: null,
  hyperlinks: '',
  label: [],
  threeKeySwitch: 1,
  counter: null,
  status:0, // 默认启用状态
  date: null,
  hours: null
})
// 当前激活的 tab
const activeTab = ref('import')


// 处理面板切换事件
const handlePanelToggle = (isOpen) => {
  showImportPanel.value = isOpen
  if (!isOpen) {
    resetImportState()
  }
}

// 重置导入状态
const resetImportState = () => {
  activeTab.value = 'import'
  fileList.value = []
}


// 下载模板
const importTemplate = () => {
  download('/system/business/importTemplate', {}, `业务导入模板_${new Date().toLocaleDateString()}.xlsx`)
}

// 导出业务
const handleExport = () => {
  const params = {
    businessId: queryParams.value.businessId,
    dropDownRadio: queryParams.value.dropDownRadio,
    status: queryParams.value.status,
    pageNum: 1,
    pageSize: 10000
  }
  download('/system/business/export', params, `业务数据_${new Date().toLocaleDateString()}.xlsx`)

}
</script>

<style lang="scss" scoped>
.business-container {
  padding: 10px;
  background-color: #272F38;
  overflow: auto; /* 确保可以滚动 */
  border-radius: 8px;
  height: calc(100vh - 123px);
  box-sizing: border-box;
  padding:10px 0px 10px 10px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative;

  /* 左侧内容布局 */
  .left-content {
    display: flex;
    height: 100%;
    gap: 10px;

    /* 左侧部门面板 */
    .department-container {
      flex: 0 0 280px;
      background: #272F38;
      border-radius: 8px;
      box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
      4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
      -4px -4px 10px 0px rgba(59, 68, 81, 0.50),
      6px 6px 10px 0px rgba(0, 0, 0, 0.50);
      display: flex;
      flex-direction: column;
      overflow: hidden;

      .search-box {
        margin: 15px 15px 0;

        .dept-search {
          :deep(.el-input__wrapper) {
            background-color: #CCD4DB !important;
            border: none !important;
            border-radius: 8px !important;
            box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
            2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset !important;
            padding: 0 12px !important;
          }

          :deep(.el-input__inner) {
            color: #333333 !important;
            height: 36px !important;
            font-size: 14px !important;

            &::placeholder {
              color: rgba(0, 0, 0, 0.4) !important;
            }
          }
        }
      }

      .dept-tree-container {
        flex: 1;
        overflow: auto;
        padding: 15px;
        /* 隐藏滚动条 */
        scrollbar-width: none; /* Firefox */
        -ms-overflow-style: none; /* IE/Edge */

        &::-webkit-scrollbar {
          display: none; /* Chrome, Safari, Opera */
          width: 0;
          height: 0;
        }

        .custom-tree {
          background-color: transparent;

          /* 隐藏原始的展开图标 */
          :deep(.el-tree-node__expand-icon) {
            display: none;
          }

          /* 隐藏内容前的空白 */
          :deep(.el-tree-node__content) {
            padding-left: 0 !important;
            height: auto !important;
            margin-bottom: 4px !important;
            background-color: transparent !important;
          }

        }
      }
    }
  }

  /* 右侧面板内容包装器 */
  .right-content-wrapper {
    height: 100%;
    padding:10px 10px 10px 0px;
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
      background: #469CD5;
      box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.80) inset,
      -2px -2px 10px 0px rgba(225, 246, 255, 0.30) inset;
      color: #272F38;
      // margin: 0 0 15px 0;
      font-size: 14px;
      font-weight: bold;
    }

    .right-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      border-radius: 10px;
      background: #3F444D;
      box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
      4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
      -4px -4px 10px 0px rgba(59, 68, 81, 0.50),
      6px 6px 10px 0px rgba(0, 0, 0, 0.50);
      padding: 15px;
      overflow: hidden;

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

      .form-scroll-content {
        flex: 1;
        overflow-y: auto;
        overflow-x: hidden;
        height: 100%;
        max-height: calc(100vh - 250px); /* 限制最大高度，确保不会超出视窗 */
        box-sizing: border-box;

        /* 隐藏滚动条 */
        scrollbar-width: none; /* Firefox */
        -ms-overflow-style: none; /* IE/Edge */

        &::-webkit-scrollbar {
          display: none; /* Chrome, Safari, Opera */
          width: 0;
          height: 0;
        }
      }
    }
  }
}



.loading-text {
  color: #909399;
  background: rgba(144, 147, 153, 0.1);
}

.warning-text {
  color: #E6A23C;
  background: rgba(230, 162, 60, 0.1);
}

/* 下拉菜单样式 */
:deep(.el-select-dropdown) {
  background-color: #FFFFFF !important;
  border: 1px solid #DCDFE6 !important;
  border-radius: 4px !important;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1) !important;
  padding: 6px 0 !important;

  .el-select-dropdown__item {
    height: 34px !important;
    line-height: 34px !important;
    padding: 0 12px !important;
    color: #333333 !important;
    font-size: 14px !important;

    &:hover, &.hover {
      background-color: #F5F7FA !important;
    }

    &.selected {
      background-color: #F5F7FA !important;
      color: #409EFF !important;
      font-weight: bold !important;
    }
  }
}


/* 对话框样式 */
:deep(.el-overlay-dialog .dark-dialog.el-dialog) {
  background-color: #272F38 !important;
  border-radius: 8px !important;
  overflow: hidden !important;
}

:deep(.el-overlay-dialog .dark-dialog .el-dialog__header) {
  background-color: #3F444D !important;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
  padding: 15px 20px !important;
  margin: 0 !important;
}

:deep(.el-overlay-dialog .dark-dialog .el-dialog__title) {
  color: #F4F4F4 !important;
  font-size: 18px !important;
  font-weight: 500 !important;
}

:deep(.el-overlay-dialog .dark-dialog .el-dialog__body) {
  background-color: #272F38 !important;
  color: #F4F4F4 !important;
  padding: 30px 20px !important;
}

:deep(.el-overlay-dialog .dark-dialog .el-dialog__footer) {
  background-color: #272F38 !important;
  padding: 0 20px 20px !important;
}

:deep(.el-button) {
  border-radius: 8px;
  &.is-disabled {
    opacity: 0.5;
  }

  &.el-button--primary {
    background-color: #469CD5;
    border-color: #469CD5;
    box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
    -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
    2px 2px 4px 0px rgba(0, 0, 0, 0.75);

    &:hover {
      background-color: #5AABDE;
      border-color: #5AABDE;
    }

    &:active {
      background-color: #3A8ECA;
      border-color: #3A8ECA;
      box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.15) inset,
      -1px -1px 4px 0px rgba(59, 68, 81, 0.5),
      1px 1px 2px 0px rgba(0, 0, 0, 0.5);
    }
  }

  &.el-button--default {
    background-color: #3F444D;
    border-color: transparent;
    color: #ffffff;
    box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
    -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
    2px 2px 4px 0px rgba(0, 0, 0, 0.75);

    &:hover {
      background-color: #4a4f58;
      border-color: transparent;
    }

    &:active {
      background-color: #333a44;
      box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.15) inset,
      -1px -1px 4px 0px rgba(59, 68, 81, 0.5),
      1px 1px 2px 0px rgba(0, 0, 0, 0.5);
    }
  }
}

/* 上传组件样式 */
:deep(.el-upload-dragger) {
  background-color: #3F444D;
  border: 1px dashed rgba(255, 255, 255, 0.3);

  &:hover {
    border-color: #469CD5;
  }

  .el-icon--upload {
    color: rgba(255, 255, 255, 0.7);
  }

  .el-upload__text {
    color: #ffffff;

    em {
      color: #469CD5;
      font-style: normal;
    }
  }
}

:deep(.el-upload__tip) {
  color: rgba(255, 255, 255, 0.7);
  text-align: center;
}

:deep(.el-checkbox__label) {
  color: #ffffff;
}

:deep(.el-checkbox__input.is-checked .el-checkbox__inner) {
  background-color: #469CD5;
  border-color: #469CD5;
}

:deep(.el-checkbox__input.is-checked + .el-checkbox__label) {
  color: #FCFEFD !important;
}

/* 全局样式重写 */
:deep(.input-wrapper) {
  /* 输入框样式 */
  .el-input__wrapper, .el-select .el-input__wrapper, .el-tree-select .el-input__wrapper {
    background-color: #FFFFFF !important;
    border: 1px solid #DCDFE6 !important;
    border-radius: 8px !important;
    box-shadow: none !important;
    padding: 0 12px !important;

    &:hover {
      border-color: #C0C4CC !important;
    }

    &.is-focus {
      border-color: #409EFF !important;
    }
  }

  .el-input__inner {
    color: #333333 !important;
    height: 36px !important;
    font-size: 14px !important;

    &::placeholder {
      color: rgba(0, 0, 0, 0.4) !important;
    }
  }

  /* 文本域样式 */
  .el-textarea__wrapper {
    background-color: #FFFFFF !important;
    border: 1px solid #DCDFE6 !important;
    border-radius: 8px !important;
    box-shadow: none !important;
  }

  .el-textarea__inner {
    background-color: #FFFFFF !important;
    color: #333333 !important;
    padding: 10px 12px !important;
    font-size: 14px !important;
    resize: none !important;

    &::placeholder {
      color: rgba(0, 0, 0, 0.4) !important;
    }
  }

  /* 选择器样式 */
  .el-select, .el-tree-select {
    width: 100% !important;

    .el-input__inner {
      color: #333333 !important;
      height: 36px !important;
      line-height: 36px !important;
    }

    .el-select__placeholder {
      color: rgba(0, 0, 0, 0.4) !important;
    }
  }
}

/* 右侧面板外其他位置的树选择器样式（如左侧面板），保持原样 */
:deep(.el-tree-select):not(.input-wrapper .el-tree-select) {
  width: 100% !important;
  height: 40px !important;
  line-height: 40px !important;
}

/* 添加右侧面板下拉框样式，参考分公司页面 */
.detail-section :deep(.el-select) {
  width: 100%;
  height: 40px;
  line-height: 40px;

  /* 确保select在input-wrapper中撑满宽度 */
  .input-wrapper & {
    width: 100% !important;
    max-width: 100% !important;
  }

  .el-select__wrapper {
    border-radius: 8px;
    background-color: #FCFEFD !important;  /* 修改背景色与输入框一致 */
    box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75), 4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important; /* 修改阴影与输入框一致 */
    padding: 0 12px;
    height: 40px;
    line-height: 40px;
    width: 100% !important; /* 确保wrapper也是100%宽度 */
  }

  .el-input__inner {
    color: #333;
    height: 40px;
    line-height: 40px;
    width: 100% !important;
  }

  .el-select__placeholder {
    color: rgba(0, 0, 0, 0.4) !important;
  }

  .el-input__suffix {
    right: 10px;
  }
}

/* 确保下拉菜单样式匹配 */
:deep(.el-select-dropdown) {
  background-color: #FCFEFD !important;
  border-radius: 8px !important;
  box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75), 4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;

  .el-select-dropdown__item {
    color: #333;

    &.hover, &:hover {
      background-color: rgba(0, 85, 141, 0.1) !important;
    }

    &.selected {
      color: #00558D !important;
      font-weight: bold;
      background-color: rgba(0, 85, 141, 0.1) !important;
    }
  }
}
.form-scroll-content {
  box-sizing: border-box;

  /* 滚动条美化 */
  &::-webkit-scrollbar {
    width: 6px;
    display: block;
    background-color: rgba(70, 156, 213, 0.1);
  }

  &::-webkit-scrollbar-thumb {
    border-radius: 4px;
    background-color: #469CD5;
    border: 2px solid transparent;
  }

  &::-webkit-scrollbar-track {
    background: rgba(70, 156, 213, 0.05);
  }
}

/* 从分公司页面复制的样式，针对右侧面板表单 */
.business-form .detail-section {
  margin-bottom: 20px;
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
    color: #F4F4F4;
    font-size: 14px;
    border-radius: 4px;
    padding: 8px 10px;
    min-height: 36px;
    word-break: break-all;

    .input-wrapper {
      display: flex;
      padding: 4px !important;
      flex-direction: column;
      justify-content: center;
      align-items: stretch;
      border-radius: 8px !important;
      background: #272F38 !important;
      box-shadow: 4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
      -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
      2px 2px 10px 0px rgba(0, 18, 45, 0.35) inset,
      -2px -2px 10px 0px rgba(0, 18, 45, 0.35) inset !important;
      border: none !important;
      width: 100% !important;

      /* 强调内部input组件的阴影和样式 */
      :deep(.el-input), :deep(.el-select), :deep(.el-date-editor), :deep(.el-time-picker) {
        .el-input__wrapper {
          box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
          4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
        }
      }

      :deep(.el-textarea__wrapper) {
        box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
        4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
      }
    }

    &.radio-value {
      padding: 4px 20px !important;
    }

    :deep(.el-form-item) {
      margin-bottom: 0;

      .el-form-item__content {
        margin-left: 0 !important;
      }

      .el-form-item__error {
        color: #ff6b6b;
        font-size: 12px;
        padding-top: 4px;
      }
    }
  }
}

/* Element Plus组件样式 */
.business-form {
  /* 输入框样式 */
  :deep(.el-input) {
    --el-input-bg-color: transparent !important;
    --el-input-border-color: transparent !important;
    --el-input-hover-border-color: transparent !important;
    --el-input-focus-border-color: transparent !important;

    .el-input__wrapper {
      box-shadow: none !important;
      padding: 0 10px !important;
      background-color: #FCFEFD !important; /* 修改为浅色背景 */
      border-radius: 8px !important;

      &.is-focus {
        box-shadow: none !important;
      }
    }

    .el-input__inner {
      height: 36px !important;
      color: #333333 !important; /* 修改为深色文字，以配合浅色背景 */

      &::placeholder {
        color: rgba(0, 0, 0, 0.4) !important; /* 修改为深色占位符 */
      }
    }
  }

  /* 选择框样式 */
  :deep(.el-select) {
    width: 100% !important;

    .el-input {
      .el-input__wrapper {
        box-shadow: none !important;
        padding: 0 10px !important;
        background-color: #FCFEFD !important; /* 修改为浅色背景 */
        border-radius: 8px !important;
      }

      .el-input__inner {
        height: 36px !important;
        color: #333333 !important; /* 修改为深色文字 */

        &::placeholder {
          color: rgba(0, 0, 0, 0.4) !important; /* 修改为深色占位符 */
        }
      }
    }

    .el-select__tags {
      background-color: transparent !important;
    }
  }

  /* 文本域样式 */
  :deep(.el-textarea) {
    --el-input-border-color: transparent !important;
    --el-input-hover-border-color: transparent !important;
    --el-input-focus-border-color: transparent !important;

    .el-textarea__inner {
      background-color: #FCFEFD !important; /* 修改为浅色背景 */
      color: #333333 !important; /* 修改为深色文字 */
      box-shadow: none !important;
      padding: 5px 10px !important;
      border-radius: 8px !important;

      &::placeholder {
        color: rgba(0, 0, 0, 0.4) !important; /* 修改为深色占位符 */
      }
    }
  }

  /* 单选框样式 */
  :deep(.el-radio) {
    margin-right: 15px;

    .el-radio__input {
      .el-radio__inner {
        border-radius: 50% !important;
        background: #FCFEFD !important;
        box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.80) inset, -2px -2px 10px 0px rgba(225, 246, 255, 0.30) inset !important;
        border-color: transparent !important;
        border-width: 0 !important;
        width: 18px;
        height: 18px;

        &:after {
          width: 8px;
          height: 8px;
        }
      }

      &.is-checked {
        .el-radio__inner {
          background-color: #00558D !important;
          background: #00558D !important;
          border-color: transparent !important;
        }
      }
    }

    .el-radio__label {
      color: #ffffff;
      padding-left: 6px;
      font-size: 14px;
    }
  }

  /* 开关样式 */
  :deep(.el-switch) {
    .el-switch__core {
      border-radius: 10px !important;
      background: #272F38 !important;
      box-shadow: inset 2px 2px 4px rgba(0, 0, 0, 0.5), inset -2px -2px 4px rgba(255, 255, 255, 0.1) !important;
      border: none !important;
    }

    &.is-checked .el-switch__core {
      background: #469CD5 !important;
    }
  }

  /* 滑块样式 */
  :deep(.el-slider) {
    .el-slider__runway {
      background-color: #272F38 !important;
      height: 6px !important;
      margin: 16px 0 !important;
      border-radius: 3px !important;
      box-shadow: inset 2px 2px 4px rgba(0, 0, 0, 0.5), inset -2px -2px 4px rgba(255, 255, 255, 0.1) !important;
    }

    .el-slider__bar {
      background-color: #469CD5 !important;
      height: 6px !important;
      border-radius: 3px !important;
    }

    .el-slider__button-wrapper {
      top: -14px !important;
    }

    .el-slider__button {
      width: 20px !important;
      height: 20px !important;
      background: #FCFEFD !important;
      box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.5), -1px -1px 3px rgba(255, 255, 255, 0.3) !important;
      border: none !important;
    }

    .el-slider__marks-text {
      color: rgba(255, 255, 255, 0.7) !important;
      font-size: 12px !important;
      margin-top: 10px !important;
    }
  }

  /* 日期选择器样式 */
  :deep(.el-date-editor), :deep(.el-time-picker) {
    width: 100% !important;

    .el-input__wrapper {
      background-color: #FCFEFD !important;
      border-radius: 8px !important;
      box-shadow: none !important;
    }

    .el-input__inner {
      color: #333333 !important;
    }

    .el-input__prefix, .el-input__suffix {
      color: #333333 !important;
    }
  }

  /* 数字输入框样式 */
  :deep(.el-input-number) {
    width: 100% !important;

    /* 注释掉scoped样式中的加减按钮样式，避免与全局样式冲突 */
    /*
    .el-input-number__decrease,
    .el-input-number__increase {
      background-color: #FCFEFD !important;
      color: #333333 !important;
      border-color: transparent !important;
      box-shadow: -2px -2px 5px rgba(255, 255, 255, 0.2) inset,
                  2px 2px 5px rgba(0, 0, 0, 0.1) inset !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
    }

    .el-input-number__decrease:hover,
    .el-input-number__increase:hover {
      color: #469CD5 !important;
      background-color: #f5f5f5 !important;
    }

    .el-input-number__decrease {
      border-radius: 0 0 0 8px !important;
    }

    .el-input-number__increase {
      border-radius: 0 8px 0 0 !important;
    }
    */

    .el-input {
      .el-input__wrapper {
        padding-left: 10px !important;
        padding-right: 10px !important;
      }
    }
  }
}
</style>

<style>
/* 数字输入框按钮的全局样式变量覆盖 */
:root {
  --el-input-number-controls-bg-color: #FCFEFD !important; /* 数字框控制按钮背景色 */
  --el-bg-color: transparent !important; /* 输入框背景透明 */
  --el-button-hover-bg-color: #f5f5f5 !important; /* 悬停背景色 */
}

/* 添加强制内联样式脚本 */
</style>

<style>
/* 使用更强烈的选择器覆盖数字框按钮背景色 */
.el-input-number__decrease,
.el-input-number__increase {
  background-color: #FCFEFD !important;
  color: #333333 !important;
}
</style>

<style>
/* 全局复选框样式覆盖 */
.el-checkbox .el-checkbox__input .el-checkbox__inner {
  border-radius: 4px !important;
  background: #FCFEFD !important;
  box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.80) inset, -2px -2px 10px 0px rgba(225, 246, 255, 0.30) inset !important;
  border-color: transparent !important;
  border-width: 0 !important;
}

.el-checkbox .el-checkbox__input.is-checked .el-checkbox__inner {
  background: #00558D !important;
  box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.80) inset, -2px -2px 10px 0px rgba(225, 246, 255, 0.30) inset !important;
  border-color: transparent !important;
}

.el-checkbox .el-checkbox__input.is-checked + .el-checkbox__label {
  color: #FCFEFD !important;
}

/* 下拉菜单全局样式 */
.el-select-dropdown {
  background-color: #FCFEFD !important;
  border-radius: 8px !important;
  box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75), 4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;

  .el-select-dropdown__item {
    color: #333 !important;

    &.hover, &:hover {
      background-color: rgba(0, 85, 141, 0.1) !important;
    }

    &.selected {
      color: #00558D !important;
      font-weight: bold !important;
      background-color: rgba(0, 85, 141, 0.1) !important;
    }
  }
}

/* 全局input-wrapper样式，确保表单控件背景颜色正确 */
.input-wrapper {
  background: #272F38 !important;
  box-shadow: 4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
  -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
  2px 2px 10px 0px rgba(0, 18, 45, 0.35) inset,
  -2px -2px 10px 0px rgba(0, 18, 45, 0.35) inset !important;
  border-radius: 8px !important;
  padding: 4px !important;
  display: flex !important;
  align-items: stretch !important;
  width: 100% !important;
}

/* 输入框和选择器内容区域样式 */
.input-wrapper .el-input__wrapper,
.input-wrapper .el-select .el-input__wrapper,
.input-wrapper .el-textarea__wrapper,
.input-wrapper .el-date-editor .el-input__wrapper,
.input-wrapper .el-time-picker .el-input__wrapper {
  background-color: #FCFEFD !important;
  border-radius: 8px !important;
  box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
  4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
  border: none !important;
  padding: 0 10px !important;
}

/* 确保输入文字颜色正确 */
.input-wrapper .el-input__inner,
.input-wrapper .el-textarea__inner {
  color: #333333 !important;
}

/* 确保占位符颜色正确 */
.input-wrapper .el-input__inner::placeholder,
.input-wrapper .el-textarea__inner::placeholder {
  color: rgba(0, 0, 0, 0.4) !important;
}

/* 数字输入框全局样式 */
.el-input-number .el-input-number__decrease,
.el-input-number .el-input-number__increase,
.input-wrapper .el-input-number .el-input-number__decrease,
.input-wrapper .el-input-number .el-input-number__increase {
  background-color: #FCFEFD !important;
  color: #333333 !important;
  border-color: transparent !important;
  box-shadow: -2px -2px 5px rgba(255, 255, 255, 0.2) inset,
  2px 2px 5px rgba(0, 0, 0, 0.1) inset !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
}

/* 悬停效果 */
.el-input-number .el-input-number__decrease:hover,
.el-input-number .el-input-number__increase:hover,
.input-wrapper .el-input-number .el-input-number__decrease:hover,
.input-wrapper .el-input-number .el-input-number__increase:hover {
  color: #469CD5 !important;
  background-color: #f5f5f5 !important;
}

/* 处理四个边角的边框圆角 */
.el-input-number .el-input-number__decrease,
.input-wrapper .el-input-number .el-input-number__decrease {
  border-radius: 0 0 0 8px !important;
}

.el-input-number .el-input-number__increase,
.input-wrapper .el-input-number .el-input-number__increase {
  border-radius: 0 8px 0 0 !important;
}
</style>

<style>
/* 隐藏tab下的黄色选中线条 - 使用多种选择器组合以提高优先级 */
.right-content .el-tabs__active-bar,
.el-tabs__active-bar,
.right-content .el-tabs__nav .el-tabs__active-bar,
.el-tabs--top .el-tabs__active-bar,
.el-tabs--bottom .el-tabs__active-bar,
.right-panel .el-tabs__active-bar,
.right-content-wrapper .el-tabs__active-bar,
.business-container .el-tabs__active-bar {
  display: none !important;
  opacity: 0 !important;
  visibility: hidden !important;
  height: 0 !important;
  width: 0 !important;
  transform: scale(0) !important;
}

/* 增强选中tab的视觉效果 */
.right-content .el-tabs__item.is-active {
  color: #FFFFFF !important;
  font-weight: bold !important;
}

.right-content .el-tabs__item {
  color: rgba(255, 255, 255, 0.7) !important;
}

/* 移除tab项底部边框 */
.right-content .el-tabs__nav-wrap::after {
  display: none !important;
}
</style>
