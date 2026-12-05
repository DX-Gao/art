<template>
  <div class="user-settings-container">
    <!-- 使用栅栏布局组件 -->
    <GridLayout
      ref="gridLayoutRef"
      v-model:showRightPanel="showRightPanel"
      :showGridIcon="showGridIcon"
      :defaultRightPanelWidth="33"
      storageKey="userSettingsRightPanelWidth"
      @panel-toggle="handlePanelToggle"
    >
      <!-- 左侧部分，包含部门面板和用户表格 -->
      <template #left-panel>
        <div class="left-content">
          <!-- 左侧部门面板 -->
          <div class="department-container">
            <div class="search-box">
              <el-input
                v-model="deptName"
                :placeholder="$t('user.enterDepartmentName')"
                clearable
                prefix-icon="Search"
                class="dept-search"
              />
            </div>
            <div class="dept-tree-container">
              <el-tree
                :data="deptOptions"
                :props="{ label: 'label', children: 'children' }"
                :expand-on-click-node="false"
                :filter-node-method="filterNode"
                ref="deptTreeRef"
                node-key="id"
                highlight-current
                default-expand-all
                @node-click="handleNodeClick"
                class="custom-tree"
              >
                <template #default="{ node, data }">
                  <div class="custom-node" :class="{ active: node.isCurrent }">
                    <div class="node-content">
                      <span
                        v-if="node.childNodes && node.childNodes.length > 0"
                        class="toggle-icon"
                        @click.stop="toggleExpand(node, $event)"
                      >
                        {{ node.expanded ? "−" : "+" }}
                      </span>
                      <span v-else class="toggle-placeholder"></span>
                      <span class="node-label">{{ node.label }}</span>
                    </div>
                  </div>
                </template>
              </el-tree>
            </div>
          </div>

          <!-- 中间用户面板 -->
          <div class="center-panel">
            <!-- 自定义头部 -->
            <PageHeader
              ref="pageHeaderRef"
              :search-input-value="currentSearchText"
              :searchPlaceholder="$t('user.enterContent')"
              :showSearchBox="true"
              :showAddIcon="true"
              :showDeleteIcon="true"
              :showFileIcon="true"
              :showSearchIcon="false"
              :showRefreshIcon="true"
              :showImport="false"
              :showExport="false"
              :showPrint="false"
              :defaultActiveIcon="'add'"
              @search="handleHeaderSearch"
              @icon-click="handleHeaderIconClick"
              @clear="handleHeaderClear"
              class="custom-header"
            />

            <!-- 进度条组件 -->
            <ProgressBar ref="progressBar" />

            <!-- 用户表格 -->
            <div class="table-container">
              <CustomTable
                ref="customTableRef"
                :data="userList"
                :columns="tableColumns"
                :loading="loading"
                :height="tableHeight"
                :showSelection="true"
                :enableInfiniteLoad="true"
                :showTotalCount="true"
                @selection-change="handleSelectionChange"
                @row-click="handleTableRowClick"
                @load-more="handleLoadMore"
                @cell-update="handleCellUpdate"
              />
            </div>
          </div>
        </div>
      </template>

      <!-- 右侧面板 -->
      <template #right-panel>
        <div class="trapezoid-breadcrumb" v-if="!isAddMode">
          <div v-for="item in tabList" class="breadcrumb-item" :class="{ active: activeTab === item.value }"
               @click="changeActiveTab(item.value)">
            <div style="margin-top: 10px">
              {{ item.name }}
            </div>
          </div>
        </div>
        <div class="right-content-wrapper">

          <h3 class="panel-title">
            {{ isAddMode ? $t("user.addUser") : $t("user.userDetails") }}
          </h3>
          <div class="right-content">
            <div v-if="!currentUserDetail && !isAddMode" class="info-placeholder">
              {{
                isAddMode
                  ? $t("user.pleaseFillUserInfo")
                  : $t("user.selectUserToViewDetails")
              }}
            </div>
            <div v-else class="user-detail">
              <div v-if="detailLoading" class="loading-indicator">
                {{ $t("message.loading") }}
              </div>
              <div v-else class="detail-content">
<!--                修改密码-->

                <el-form v-if="activeTab==1" ref="formRef" :model="form" :rules="changePasswordRules"
                       class="change-password-form">
                  <div class="detail-section">
                    <div class="section-value">
                      <el-form-item prop="oldPassword" :label="$t('user.userPassword')">
                        <div class="input-wrapper">
                          <el-input
                            v-model="form.oldPassword"
                            :placeholder="$t('user.enterUserPassword')"
                            type="password"
                            maxlength="20"
                            show-password
                          />
                        </div>
                      </el-form-item>
                    </div>
                  </div>
                  <div class="detail-section">
                    <div class="section-value">
                      <el-form-item prop="newPassword" :label="$t('user.newPassword')">
                        <div class="input-wrapper">
                          <el-input
                            v-model="form.newPassword"
                            :placeholder="$t('user.enternewPassword')"
                            type="password"
                            maxlength="20"
                            show-password
                          />
                        </div>
                      </el-form-item>
                    </div>
                  </div>
                  <div class="detail-section">
                    <div class="section-value">
                      <el-form-item prop="confirmPassword" :label="$t('user.confirmPassword')">
                        <div class="input-wrapper">
                          <el-input
                            v-model="form.confirmPassword"
                            :placeholder="$t('user.enterconfirmPassword')"
                            type="password"
                            maxlength="20"
                            show-password
                          />
                        </div>
                      </el-form-item>
                    </div>
                  </div>
                  <div class="detail-section">
                    <el-button type="primary" :loading="submitting" @click="handleSubmit">
                      {{ $t("user.submit") }}
                    </el-button>
                    <el-button @click="resetForm">{{ $t("common.reset") }}</el-button>
                  </div>

                  </el-form>
                <!-- 用户表单 -->
                <el-form
                  :model="form"
                  :rules="rules"
                  ref="userRef"
                  class="edit-form"
                  label-width="120px"
                  v-else
                >
                  <div class="detail-section">
                    <!-- <div class="section-title">用户别名：</div> -->
                    <div class="section-value">
                      <el-form-item prop="nickName" :label="$t('user.userAlias')">
                        <div class="input-wrapper">
                          <el-input
                            v-model="form.nickName"
                            :placeholder="$t('user.enterUserNickname')"
                            maxlength="30"
                          />
                        </div>
                      </el-form-item>
                    </div>
                  </div>
                  <div class="detail-section">
                    <!-- <div class="section-title">用户编码：</div> -->
                    <div class="section-value">
                      <el-form-item prop="userNumber" :label="$t('user.userCode')">
                        <div class="input-wrapper">
                          <el-input
                            v-model="form.userNumber"
                            :placeholder="$t('user.enterUserCode')"
                            :disabled="!isAddMode"
                            maxlength="20"
                            @input="handleUserNumberInput"
                          />
                        </div>
                      </el-form-item>
                    </div>
                  </div>
                  <div class="detail-section">
                    <!-- <div class="section-title">手机号码：</div> -->
                    <div class="section-value">
                      <el-form-item prop="phonenumber" :label="$t('user.phoneNumber')">
                        <div class="input-wrapper">
                          <el-input
                            v-model="form.phonenumber"
                            :placeholder="$t('user.enterPhoneNumber')"
                            maxlength="11"
                          />
                        </div>
                      </el-form-item>
                    </div>
                  </div>
                  <div class="detail-section">
                    <!-- <div class="section-title">邮箱：</div> -->
                    <div class="section-value">
                      <el-form-item prop="email" :label="$t('user.email')">
                        <div class="input-wrapper">
                          <el-input
                            v-model="form.email"
                            :placeholder="$t('user.enterEmail')"
                            maxlength="50"
                          />
                        </div>
                      </el-form-item>
                    </div>
                  </div>
                  <div class="detail-section">
                    <!-- <div class="section-title">用户名称 ：</div> -->
                    <div class="section-value">
                      <el-form-item  :label="$t('user.userName')">
                        <div class="input-wrapper">
                          <el-input
                            v-model="form.userName"
                            :placeholder="$t('user.userName')"
                            maxlength="30"
                          />
                        </div>
                      </el-form-item>
                    </div>
                  </div>

                  <div class="detail-section" v-if="isAddMode">
                    <!-- <div class="section-title">用户名称：</div> -->
                    <div class="section-value">
                      <el-form-item prop="userName" :label="$t('user.userName')">
                        <div class="input-wrapper">
                          <el-input
                            v-model="form.userName"
                            :placeholder="$t('user.enterUserName')"
                            maxlength="30"
                          />
                        </div>
                      </el-form-item>
                    </div>
                  </div>
                  <div class="detail-section" v-if="isAddMode">
                    <!-- <div class="section-title">用户密码：</div> -->
                    <div class="section-value">
                      <el-form-item prop="password" :label="$t('user.userPassword')">
                        <div class="input-wrapper">
                          <el-input
                            v-model="form.password"
                            :placeholder="$t('user.enterUserPassword')"
                            type="password"
                            maxlength="20"
                            show-password
                          />
                        </div>
                      </el-form-item>
                    </div>
                  </div>
                  <div class="detail-section">
                    <!-- <div class="section-title">状态：</div> -->
                    <div class="section-value radio-value">
                      <el-form-item :label="$t('user.status')">
                        <el-radio-group v-model="form.status">
                          <el-radio
                            v-for="dict in sys_normal_disable"
                            :key="dict.value"
                            :value="dict.value"
                            >{{ dict.label }}</el-radio
                          >
                        </el-radio-group>
                      </el-form-item>
                    </div>
                  </div>
                  <div class="detail-section">
                    <!-- <div class="section-title">分公司：</div> -->
                    <div class="section-value">
                      <el-form-item :label="$t('user.company')">
                        <div class="input-wrapper">
                          <el-select
                            v-model="form.companyId"
                            :placeholder="$t('user.selectCompany')"
                            filterable
                          >
                            <el-option
                              v-for="item in companyOptions"
                              :key="item.companyId"
                              :label="item.companyName"
                              :value="item.companyId"
                            ></el-option>
                          </el-select>
                        </div>
                      </el-form-item>
                    </div>
                  </div>
                  <div class="detail-section">
                    <!-- <div class="section-title">部门：</div> -->
                    <div class="section-value">
                      <el-form-item prop="deptId" :label="$t('user.department')">
                        <div class="input-wrapper">
                          <el-tree-select
                            v-model="form.deptId"
                            :data="filteredDeptOptions"
                            :props="{
                              value: 'id',
                              label: 'label',
                              children: 'children',
                            }"
                            value-key="id"
                            :placeholder="$t('user.selectCompanyFirst')"
                            check-strictly
                            :disabled="!form.companyId || deptLoading"
                            filterable
                          />
                        </div>
                        <div v-if="deptLoading" class="loading-text">
                          {{ $t("user.loadingDepartmentData") }}
                        </div>
                        <div
                          v-if="
                            !deptLoading &&
                            form.companyId &&
                            filteredDeptOptions.length === 0
                          "
                          class="warning-text"
                        >
                          {{ $t("user.noRelevantDepartment") }}
                        </div>
                      </el-form-item>
                    </div>
                  </div>
                  <div class="detail-section">
                    <!-- <div class="section-title">岗位：</div> -->
                    <div class="section-value">
                      <el-form-item :label="$t('user.position')">
                        <div class="input-wrapper">
                          <el-select
                            v-model="form.postIds"
                            multiple
                            :placeholder="$t('user.selectDepartmentFirst')"
                            :disabled="!form.deptId || postLoading"
                            filterable
                            collapse-tags
                          >
                            <el-option
                              v-for="item in filteredPostOptions"
                              :key="item.postId"
                              :label="item.postName"
                              :value="item.postId"
                              :disabled="item.status == 1"
                            ></el-option>
                          </el-select>
                        </div>
                        <div v-if="postLoading" class="loading-text">
                          {{ $t("user.loadingPositionData") }}
                        </div>
                        <div
                          v-if="
                            !postLoading &&
                            form.deptId &&
                            filteredPostOptions.length === 0
                          "
                          class="warning-text"
                        >
                          {{ $t("user.noPositionInDepartment") }}
                        </div>
                      </el-form-item>
                    </div>
                  </div>
                  <div class="detail-section">
                    <!-- <div class="section-title">角色：</div> -->
                    <div class="section-value">
                      <el-form-item :label="$t('user.role')">
                        <div class="input-wrapper">
                          <el-select
                            v-model="form.roleIds"
                            multiple
                            :placeholder="$t('user.pleaseSelect')"
                          >
                            <el-option
                              v-for="item in roleOptions"
                              :key="item.roleId"
                              :label="item.roleName"
                              :value="item.roleId"
                              :disabled="item.status == 1"
                            ></el-option>
                          </el-select>
                        </div>
                      </el-form-item>
                    </div>
                  </div>
                  <div class="detail-section">
                    <!-- <div class="section-title">备注：</div> -->
                    <div class="section-value">
                      <el-form-item prop="remark" :label="$t('user.remarks')">
                        <div class="input-wrapper">
                          <el-input
                            v-model="form.remark"
                            type="textarea"
                            :placeholder="$t('user.enterContent')"
                            :rows="3"
                          ></el-input>
                        </div>
                      </el-form-item>
                    </div>
                  </div>

                  <div class="detail-section">
                    <!-- <div class="section-title">备注：</div> -->
                    <div class="section-value">
                      <el-form-item prop="remark" :label="$t('user.signPath')">
                        <div class="input-wrapper">
                          <image-upload
                          v-model="form.signPath"


                          :fileType="['png', 'jpg', 'jpeg']"
                          :isShowTip="true"
                          pathName="logo"
                        />
                        </div>
                      </el-form-item>
                    </div>
                  </div>
                </el-form>
              </div>
            </div>
          </div>
        </div>
      </template>
    </GridLayout>

    <!-- 用户导入对话框 -->
    <el-dialog
      :title="upload.title"
      v-model="upload.open"
      width="400px"
      append-to-body
      custom-class="dark-dialog"
    >
      <el-upload
        ref="uploadRef"
        :limit="1"
        accept=".xlsx, .xls"
        :headers="upload.headers"
        :action="upload.url + '?updateSupport=' + upload.updateSupport"
        :disabled="upload.isUploading"
        :on-progress="handleFileUploadProgress"
        :on-success="handleFileSuccess"
        :auto-upload="false"
        drag
      >
        <el-icon class="el-icon--upload"><upload-filled /></el-icon>
        <div class="el-upload__text">
          {{ $t("user.dragFileHere") }}<em>{{ $t("user.clickToUpload") }}</em>
        </div>
        <template #tip>
          <div class="el-upload__tip text-center">
            <div class="el-upload__tip">
              <el-checkbox v-model="upload.updateSupport" />{{
                $t("user.updateExistingUserData")
              }}
            </div>
            <span>{{ $t("user.onlyXlsXlsxAllowed") }}</span>
            <el-link
              type="primary"
              :underline="false"
              style="font-size: 12px; vertical-align: baseline"
              @click="importTemplate"
              >{{ $t("user.downloadTemplate") }}</el-link
            >
          </div>
        </template>
      </el-upload>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitFileForm">{{
            $t("common.confirm")
          }}</el-button>
          <el-button @click="upload.open = false">{{ $t("common.cancel") }}</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup name="User">
import { getToken } from "@/utils/auth"
import useAppStore from "@/store/modules/app"
import {
  changeUserStatus,
  listUser,
  resetUserPwd,
  delUser,
  getUser,
  updateUser,
  addUser,
  deptTreeSelect,
} from "@/api/system/user"
import { ref, onMounted, nextTick, watch } from "vue"
import { ElMessage } from 'element-plus'
import PageHeader from "@/components/PageHeader/index.vue"
import CustomTable from "@/components/CustomTable/index.vue"
import ProgressBar from "@/components/ProgressBar/index.vue"
import GridLayout from "@/components/GridLayout/index.vue"

const router = useRouter()
const appStore = useAppStore()
const { proxy } = getCurrentInstance()
const { sys_normal_disable } = proxy.useDict("sys_normal_disable")
import { useI18n } from "vue-i18n" //
const { t } = useI18n() // 使用i18n

// 引用组件
const pageHeaderRef = ref(null)
const deptTreeRef = ref(null)
const customTableRef = ref(null)
const progressBar = ref(null)
const userRef = ref(null)
const gridLayoutRef = ref(null) // 添加GridLayout引用

const userList = ref([])
const open = ref(false)
const loading = ref(true)
const showSearch = ref(true)
const ids = ref([])
const single = ref(true)
const multiple = ref(true)
const total = ref(0)
const title = ref("")
const dateRange = ref([])
const deptName = ref("")
const deptOptions = ref(undefined)
const enabledDeptOptions = ref(undefined)
const initPassword = ref(undefined)
const postOptions = ref([])
const roleOptions = ref([])
const companyOptions = ref([])
let optionsInitPromise = null
let optionsLoaded = false
let deptTreePromise = null
let deptTreeLoaded = false
const deptChildrenByCompanyId = new Map()
const deptChildrenByParentId = new Map()
const postOptionsByDeptId = new Map()

const activeTab = ref("0");
const changeActiveTab = (tab) => {
  activeTab.value = tab;

};
// 添加过滤后的部门和岗位数据变量
const filteredDeptOptions = ref([])
const filteredPostOptions = ref([])

// 添加数据加载状态
const deptLoading = ref(false)
const postLoading = ref(false)

// 当前搜索文本
const currentSearchText = ref("")

// 懒加载相关参数
const hasMoreData = ref(true)

// 用户导入参数
const upload = reactive({
  open: false,
  title: "",
  isUploading: false,
  updateSupport: 0,
  headers: { Authorization: "Bearer " + getToken() },
  url: import.meta.env.VITE_APP_BASE_API + "/system/user/importData",
})

// 列显隐信息
const columns = ref([
  { key: 0, label: t("user.userNumber"), visible: true },
  { key: 1, label: t("user.userName"), visible: true },
  { key: 2, label: t("user.userAlias"), visible: true },
  { key: 3, label: t("user.department"), visible: true },
  { key: 4, label: t("user.phoneNumber"), visible: true },
  { key: 5, label: t("user.status"), visible: true },
  { key: 6, label: t("user.createTime"), visible: true },
])

// 表格列配置
const tableColumns = ref([
  {
    prop: "userNumber",
    label: t("user.userNumber"),
    minWidth: 80,
    visible: true,
    visible: true,
    // editable: true,
  },
  {
    prop: "userName",
    label: t("user.userName"),
    minWidth: 120,
    visible: true,
    // editable: true,
  },
  {
    prop: "nickName",
    label: t("user.userAlias"),
    minWidth: 120,
    visible: true,
    // editable: true,
  },
  {
    prop: "deptName",
    label: t("user.department"),
    minWidth: 120,
    visible: true,
  },
  {
    prop: "phonenumber",
    label: t("user.phoneNumber"),
    minWidth: 120,
    visible: true,
    // editable: true,
  },
  {
    prop: "createTime",
    label: t("user.createTime"),
    minWidth: 160,
    visible: true,
  },
])

const data = reactive({
  form: {},
  queryParams: {
    pageNum: 1,
    pageSize: 20,
    userName: undefined,
    phonenumber: undefined,
    status: undefined,
    deptId: undefined,
    companyId: undefined,
  },
  rules: {
    userName: [
      {
        required: true,
        message: t("user.userNameCannotBeEmpty"),
        trigger: "blur",
      },
      {
        min: 2,
        max: 20,
        message: t("user.userNameLength"),
        trigger: "blur",
      },
    ],
    nickName: [
      {
        required: true,
        message: t("user.userNicknameCannotBeEmpty"),
        trigger: "blur",
      },
    ],
    password: [
      {
        required: true,
        message: t("user.userPasswordCannotBeEmpty"),
        trigger: "blur",
      },
      {
        min: 5,
        max: 20,
        message: t("user.userPasswordLength"),
        trigger: "blur",
      },
      {
        pattern: /^[^<>"'|\\]+$/,
        message: t("user.invalidCharacters"),
        trigger: "blur",
      },
    ],
    email: [
      {
        type: "email",
        message: t("user.enterValidEmail"),
        trigger: ["blur", "change"],
      },
    ],
    phonenumber: [
      {
        pattern: /^1[3|4|5|6|7|8|9][0-9]\d{8}$/,
        message: t("user.enterValidPhoneNumber"),
        trigger: "blur",
      },
    ],
    userNumber: [
      //{ pattern: /^\d+$/, message: "用户编码只能输入数字", trigger: "blur" },
    ],
  },
})

const { queryParams, form, rules } = toRefs(data)

// 右侧面板相关状态
const showRightPanel = ref(false)
const showGridIcon = ref(true)
const isAddMode = ref(false)
const currentUserDetail = ref(null)
const currentUserId = ref(null)
const detailLoading = ref(false)
let isApplyingUserDetail = false
let userDetailApplyToken = 0
const tabList = ref([
  {
    name:  isAddMode.value ? t("user.addUser") : t("user.userDetails"),
    value: "0",
  },
  {
    name: "修改密码",
    value: "1",
  }
]);
// 表单引用
const formRef = ref(null)

// 提交状态
const submitting = ref(false)
// 自定义校验：新密码必须包含字母和数字
const validateNewPassword = (rule, value, callback) => {
  if (!value) {
    callback(new Error('请输入新密码'))
  } else if (value.length < 8) {
    callback(new Error('密码长度至少为8位'))
  } else if (!/[a-zA-Z]/.test(value) || !/\d/.test(value)) {
    callback(new Error('密码必须同时包含字母和数字'))
  } else {
    callback()
  }
}

// 自定义校验：确认密码是否与新密码一致
const validateConfirmPassword = (rule, value, callback) => {
  if (!value) {
    callback(new Error('请再次输入新密码'))
  } else{
    nextTick(() => {
      // 直接比对 value 和当前 form.newPassword
      if (value !== form.value.newPassword) {
        callback(new Error('两次输入的密码不一致'))
      } else {
        callback()
      }
    })
  }
}

// 表单校验规则
const changePasswordRules = {
  oldPassword: [
    { required: true, message: '请输入当前密码', trigger: 'blur' },
    { min: 8, message: '密码长度至少为8位', trigger: 'blur' }
  ],
  newPassword: [
    { validator: validateNewPassword, trigger: 'blur' }
  ],
  confirmPassword: [
    { validator: validateConfirmPassword, trigger: 'change' }
  ]
}

// 提交表单
const handleSubmit = async () => {
  if (!formRef.value) return

  try {
    // 模拟提交请求
    submitting.value = true
    // handleResetPwd(form.value)
    resetUserPwd(form.value.userId, form.value.newPassword).then(response => {
      ELMessage.success(t("user.passwordModified"))
    })
    // 模拟成功响应
    // 模拟成功响应
    resetForm()
  } catch (error) {
    // 校验失败或接口错误
    if (error !== 'cancel') {
      ElMessage.error(error?.message || '密码修改失败，请稍后重试')
    }
  } finally {
    submitting.value = false
  }
}

// 重置表单
const resetForm = () => {
  if (!formRef.value) return
  formRef.value.resetFields()
  // 清空额外数据（resetFields 不会清除表单数据，只是重置校验状态）
  // 但为了彻底重置，我们手动清除数据（可选）
  form.oldPassword = ''
  form.newPassword = ''
  form.confirmPassword = ''
}
/** 通过条件过滤节点  */
const filterNode = (value, data) => {
  if (!value) return true
  return data.label.indexOf(value) !== -1
}

/** 切换节点展开/收起状态 */
function toggleExpand(node, event) {
  // 阻止事件冒泡，避免触发handleNodeClick
  if (event) {
    event.stopPropagation()
  }

  // 使用el-tree自带的展开/收缩功能
  node.expanded = !node.expanded
}

/** 根据名称筛选部门树 */
watch(deptName, val => {
  deptTreeRef.value.filter(val)
})

/** 查询用户列表 */
function getList() {
  loading.value = true
  progressBar.value?.start() // 启动进度条

  listUser(proxy.addDateRange(queryParams.value, dateRange.value))
    .then(res => {
      loading.value = false
      userList.value = res.rows
      total.value = res.total

      // 判断是否还有更多数据
      hasMoreData.value = userList.value.length < total.value

      progressBar.value?.complete() // 完成进度条
    })
    .catch(err => {
      loading.value = false
      progressBar.value?.complete() // 完成进度条
    })
}

/** 查询部门下拉树结构 */
function getDeptTree() {
  if (deptTreeLoaded) {
    return Promise.resolve(deptOptions.value)
  }

  if (deptTreePromise) {
    return deptTreePromise
  }

  progressBar.value?.start() // 启动进度条

  deptTreePromise = deptTreeSelect()
    .then(response => {
      deptOptions.value = response.data
      enabledDeptOptions.value = filterDisabledDept(
        JSON.parse(JSON.stringify(response.data)),
      )
      buildDeptIndexes(enabledDeptOptions.value)

      deptTreeLoaded = true
      deptTreePromise = null
      progressBar.value?.complete() // 完成进度条
      return response.data
    })
    .catch(error => {
      deptTreePromise = null
      progressBar.value?.complete() // 完成进度条
      return Promise.reject(error)
    })

  return deptTreePromise
}

function normalizeMapKey(value) {
  return value === undefined || value === null ? "" : String(value)
}

function cloneDeptNodes(nodes = []) {
  return nodes.map(node => ({
    ...node,
    children: node.children ? cloneDeptNodes(node.children) : undefined,
  }))
}

function pushToMapList(map, key, value) {
  const normalizedKey = normalizeMapKey(key)
  if (!normalizedKey) return

  if (!map.has(normalizedKey)) {
    map.set(normalizedKey, [])
  }
  map.get(normalizedKey).push(value)
}

function buildDeptIndexes(nodes = []) {
  deptChildrenByCompanyId.clear()
  deptChildrenByParentId.clear()

  const walk = list => {
    list.forEach(node => {
      pushToMapList(deptChildrenByParentId, node.parentId, node)

      if (node.children && node.children.length) {
        deptChildrenByCompanyId.set(normalizeMapKey(node.id), node.children)
        walk(node.children)
      }
    })
  }

  walk(nodes)
}

function buildPostIndexes(posts = []) {
  postOptionsByDeptId.clear()
  posts.forEach(post => {
    pushToMapList(postOptionsByDeptId, post.deptId, post)
  })
}

/** 打印所有节点类型，帮助分析数据结构 */
function printNodeTypes(nodes) {
  if (!nodes || !nodes.length) return

  nodes.forEach(node => {
    console.log(`节点 ${node.label}:`, {
      id: node.id,
      nodeType: node.nodeType,
      parentId: node.parentId,
      hasChildren: !!(node.children && node.children.length),
    })

    if (node.children && node.children.length) {
      printNodeTypes(node.children)
    }
  })
}

/** 过滤禁用的部门 */
function filterDisabledDept(deptList) {
  return deptList.filter(dept => {
    if (dept.disabled) {
      return false
    }
    if (dept.children && dept.children.length) {
      dept.children = filterDisabledDept(dept.children)
    }
    return true
  })
}

/** 根据分公司过滤部门 */
function filterDeptByCompany(deptList, companyId) {
  if (!companyId) {
    return []
  }

  const key = normalizeMapKey(companyId)
  const departments =
    deptChildrenByCompanyId.get(key) || deptChildrenByParentId.get(key) || []

  return cloneDeptNodes(departments)
}

/** 根据部门过滤岗位 */
function filterPostByDept(posts, deptId) {
  if (!deptId) {
    return []
  }

  return postOptionsByDeptId.get(normalizeMapKey(deptId)) || []
}

// 监听分公司变化
watch(
  () => form.value.companyId,
  newCompanyId => {
    if (isApplyingUserDetail) return

    if (!newCompanyId) {
      // 清空已选部门和岗位
      form.value.deptId = undefined
      form.value.postIds = []
      filteredDeptOptions.value = []
      filteredPostOptions.value = []
      return
    }

    // 手动调用handleCompanyChange函数
    handleCompanyChange(newCompanyId)
  },
  { immediate: true },
)

// 监听部门变化
watch(
  () => form.value.deptId,
  newDeptId => {
    if (isApplyingUserDetail) return

    if (!newDeptId) {
      // 清空已选岗位
      form.value.postIds = []
      filteredPostOptions.value = []
      return
    }

    // 手动调用handleDeptChange函数
    handleDeptChange(newDeptId)
  },
  { immediate: true },
)

/** 节点单击事件 */
function handleNodeClick(data) {
  // 重置查询参数中可能存在的节点相关ID
  queryParams.value.deptId = undefined
  queryParams.value.companyId = undefined

  // 根据节点类型设置不同的参数名称
  if (data.nodeType === "company") {
    queryParams.value.companyId = data.id
    console.log("设置companyId参数:", data.id)
  } else if (data.nodeType === "dept") {
    queryParams.value.deptId = data.id
    console.log("设置deptId参数:", data.id)
  } else {
    // 默认情况下使用deptId
    queryParams.value.deptId = data.id
    console.log("未知节点类型，默认设置deptId参数:", data.id)
  }

  queryParams.value.pageNum = 1 // 重置页码
  userList.value = [] // 清空现有数据
  handleQuery()
}

/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value.pageNum = 1 // 重置页码
  userList.value = [] // 清空现有数据
  getList()
}

/** 重置按钮操作 */
function resetQuery() {
  dateRange.value = []
  proxy.resetForm("queryRef")

  // 清空搜索文本
  currentSearchText.value = ""

  // 确保清除所有节点相关ID
  queryParams.value.deptId = undefined
  queryParams.value.companyId = undefined
  queryParams.value.userName = undefined // 确保用户名搜索条件被清空

  queryParams.value.pageNum = 1 // 重置页码
  userList.value = [] // 清空现有数据
  deptTreeRef.value.setCurrentKey(null)

  // 重置右侧面板状态
  hideRightPanel()

  handleQuery()
}

/** 删除按钮操作 */
function handleDelete(row) {
  const userIds = row?.userId || ids.value
  progressBar.value?.start() // 启动进度条

  console.log("删除用户ID:", userIds)
  // 将数组转换为字符串
  // const userIdsString = Array.isArray(userIds) ? userIds.join(',') : userIds;

  delUser({ userIds: userIds })
    .then(() => {
      queryParams.value.pageNum = 1 // 重置页码
      userList.value = [] // 清空现有数据
      getList()
      progressBar.value?.complete() // 完成进度条
    })
    .catch(() => {
      progressBar.value?.complete() // 完成进度条
    })
}

/** 导出按钮操作 */
function handleExport() {
  proxy.download(
    "system/user/export",
    {
      ...queryParams.value,
    },
    `user_${new Date().getTime()}.xlsx`,
  )
}

/** 用户状态修改  */
function handleStatusChange(row) {
  let text = row.status === "0" ? t("user.enable") : t("user.disable")
  proxy.$modal
    .confirm(t("user.confirmStatusChange", { action: text, userName: row.userName }))
    .then(function () {
      return changeUserStatus(row.userId, row.status)
    })
    .then(() => {
      proxy.$modal.msgSuccess(text + t("user.success"))
    })
    .catch(function () {
      row.status = row.status === "0" ? "1" : "0"
    })
}

/** 更多操作 */
function handleCommand(command, row) {
  switch (command) {
    case "handleResetPwd":
      handleResetPwd(row)
      break
    case "handleAuthRole":
      handleAuthRole(row)
      break
    default:
      break
  }
}

/** 跳转角色分配 */
function handleAuthRole(row) {
  const userId = row.userId
  router.push("/system/user-auth/role/" + userId)
}

/** 重置密码按钮操作 */
function handleResetPwd(row) {
  proxy
    .$prompt(t("user.enterNewPassword", { userName: row.userName }), t("user.prompt"), {
      confirmButtonText: t("common.confirm"),
      cancelButtonText: t("common.cancel"),
      closeOnClickModal: false,
      inputPattern: /^.{5,20}$/,
      inputErrorMessage: t("user.userPasswordLength"),
      inputValidator: value => {
        if (/<|>|"|'|\||\\/.test(value)) {
          return t("user.invalidCharacters")
        }
      },
    })
    .then(({ value }) => {
      resetUserPwd(row.userId, value).then(response => {
        proxy.$modal.msgSuccess(t("user.passwordModified") + value)
      })
    })
    .catch(() => {})
}

/** 选择条数  */
function handleSelectionChange(selection) {
  ids.value = selection.map(item => item.userId)
  single.value = selection.length != 1
  multiple.value = !selection.length
}

/** 导入按钮操作 */
function handleImport() {
  upload.title = t("user.importUser")
  upload.open = true
}

/** 下载模板操作 */
function importTemplate() {
  proxy.download(
    "system/user/importTemplate",
    {},
    `user_template_${new Date().getTime()}.xlsx`,
  )
}
// 表格高度，动态计算
const tableHeight = computed(() => {
  return window.innerHeight - 220 + "px"
})

/**文件上传中处理 */
const handleFileUploadProgress = (event, file, fileList) => {
  upload.isUploading = true
}

/** 文件上传成功处理 */
const handleFileSuccess = (response, file, fileList) => {
  upload.open = false
  upload.isUploading = false
  proxy.$refs["uploadRef"].handleRemove(file)
  proxy.$alert(
    "<div style='overflow: auto;overflow-x: hidden;max-height: 70vh;padding: 10px 20px 0;'>" +
      response.msg +
      "</div>",
    t("user.importResult"),
    { dangerouslyUseHTMLString: true },
  )
  getList()
}

/** 提交上传文件 */
function submitFileForm() {
  proxy.$refs["uploadRef"].submit()
}

/** 处理用户编码输入，限制只能输入数字 */
function handleUserNumberInput(value) {
  form.value.userNumber = value.replace(/\D/g, "")
}

/** 重置操作表单 */
function reset() {
  form.value = {
    userId: undefined,
    deptId: undefined,
    userName: undefined,
    nickName: undefined,
    password: undefined,
    phonenumber: undefined,
    email: undefined,
    status: "0",
    remark: undefined,
    signPath:'',
    postIds: [],
    roleIds: [],
    companyId: undefined,
    userNumber: undefined,
  }

  // 清空过滤后的选项
  filteredDeptOptions.value = []
  filteredPostOptions.value = []

  proxy.resetForm("userRef")
}

/** 取消按钮 */
function cancel() {
  open.value = false
  reset()
}

/**
 * 初始化岗位和角色选项
 */
function initOptions() {
  if (optionsLoaded) {
    return Promise.resolve()
  }

  if (optionsInitPromise) {
    return optionsInitPromise
  }

  progressBar.value?.start()

  optionsInitPromise = getUser()
    .then(response => {
      // 验证响应数据结构
      if (!response.data) {
        console.error("响应中缺少data字段")
        optionsInitPromise = null
        progressBar.value?.complete()
        return response
      }

      // 获取岗位和角色数据，可能在不同的位置
      const posts =
        response.data.posts || (response.data.data && response.data.data.posts) || []
      const roles =
        response.data.roles || (response.data.data && response.data.data.roles) || []
      const companys =
        response.data.companys ||
        (response.data.data && response.data.data.companys) ||
        []

      // 设置岗位选项
      if (posts.length > 0) {
        postOptions.value = posts
        buildPostIndexes(posts)
      } else {
        postOptions.value = []
        buildPostIndexes([])
      }

      // 设置角色选项
      if (roles.length > 0) {
        roleOptions.value = roles
      } else {
        roleOptions.value = []
      }

      // 设置分公司选项
      if (companys.length > 0) {
        companyOptions.value = companys
      } else {
        companyOptions.value = []
      }

      // 清空过滤后的选项，让级联选择生效
      filteredDeptOptions.value = []
      filteredPostOptions.value = []

      optionsLoaded = true
      optionsInitPromise = null
      progressBar.value?.complete()
      return response
    })
    .catch(error => {
      console.error("初始化选项数据失败:", error)
      postOptions.value = []
      roleOptions.value = []
      companyOptions.value = []
      filteredDeptOptions.value = []
      filteredPostOptions.value = []
      buildPostIndexes([])
      optionsInitPromise = null
      progressBar.value?.complete()
      return Promise.reject(error)
    })

  return optionsInitPromise
}

/** 新增按钮操作 */
function handleAdd() {
  reset()
  isAddMode.value = true
  // showRightPanel.value = true;
  // 确保右侧面板展开
  ensureRightPanelOpen()
  currentUserDetail.value = {}
  currentUserId.value = null

  // 初始化选项数据
  initOptions().then(response => {
    // 设置默认密码
    if (initPassword.value) {
      form.value.password = initPassword.value
    }
  })
}

/** 修改按钮操作 */
function handleUpdate(row) {
  reset()

  const userId = row?.userId
  if (!userId) return

  detailLoading.value = true
  isAddMode.value = false
  // 使用ensureRightPanelOpen代替直接设置showRightPanel.value
  ensureRightPanelOpen()

  // 先初始化选项和部门树数据
  Promise.all([initOptions(), getDeptTree()])
    .then(() => {
      // 然后获取用户详情
      return getUser(userId)
    })
    .then(response => {
      detailLoading.value = false

      // 验证响应数据结构
      if (!response.data) {
        console.error("响应中缺少data字段")
        return
      }

      // 获取正确的用户数据对象（在response.data.data中）
      const userData = response.data.data || response.data

      if (!userData) {
        console.error("未找到用户数据")
        return
      }

      // 先只设置基本字段，不包括需要级联的字段
      const baseUserData = { ...userData }
      delete baseUserData.companyId
      delete baseUserData.deptId
      delete baseUserData.postIds

      // 设置基本表单数据
      isApplyingUserDetail = true
      const applyToken = ++userDetailApplyToken
      form.value = baseUserData
      currentUserDetail.value = userData
      currentUserId.value = userId

      // 直接同步处理级联字段，避免延迟等待右侧面板渲染
      if (userData.companyId !== undefined) {
        form.value.companyId = userData.companyId
        handleCompanyChange(userData.companyId, {
          resetDept: false,
          resetPost: false,
        })
      }

      if (userData.deptId !== undefined) {
        form.value.deptId = userData.deptId
        handleDeptChange(userData.deptId, { resetPost: false })
      }

      const selectedPostIds = response.data.postIds || userData.postIds || []
      if (selectedPostIds.length > 0) {
        form.value.postIds = selectedPostIds
      }

      // 设置角色（不依赖级联，可以直接设置）
      if (response.data.roleIds && response.data.roleIds.length > 0) {
        form.value.roleIds = response.data.roleIds
      }

      form.value.password = ""
      nextTick(() => {
        if (applyToken === userDetailApplyToken) {
          isApplyingUserDetail = false
        }
      })

    })
    .catch(error => {
      userDetailApplyToken++
      isApplyingUserDetail = false
      console.error("获取用户详情失败:", error)
      detailLoading.value = false
    })
}

/** 自定义Header事件处理 */
function handleHeaderSearch(value) {
  currentSearchText.value = value
  queryParams.value.userName = value
  queryParams.value.pageNum = 1 // 重置页码
  userList.value = [] // 清空现有数据

  // 重置右侧面板状态
  hideRightPanel()

  handleQuery()
}

function handleHeaderClear() {
  currentSearchText.value = ""
  queryParams.value.userName = undefined
  queryParams.value.pageNum = 1 // 重置页码
  userList.value = [] // 清空现有数据

  // 重置右侧面板状态
  hideRightPanel()

  handleQuery()
}

function handleHeaderIconClick(icon) {
  console.log("点击图标:", icon)

  if (icon === "add") {
    handleAdd()
  } else if (icon === "delete") {
    if (ids.value.length === 0) {
      proxy.$modal.warning("请选择用户")
      return
    }
    handleDelete()
  } else if (icon === "refresh") {
    resetQuery()
  } else if (icon === "export") {
    handleExport()
  } else if (icon === "import") {
    handleImport()
  } else if (icon === "file") {
    console.log("保存按钮点击")
    // 如果右侧面板已显示，则保存表单
    if (showRightPanel.value) {
      submitForm()
    } else {
      proxy.$modal.warning("请先添加或选择用户")
    }
  } else if (icon === "cancel") {
    // 如果右侧面板已显示，则取消编辑
    if (showRightPanel.value) {
      cancelForm()
    }
  }
}

// 表格行点击事件
function handleTableRowClick(row) {
  if (row?.userId) {
    handleUpdate(row)
    // 不需要再次调用ensureRightPanelOpen，因为handleUpdate已经调用了
  }
}

// 处理加载更多数据
function handleLoadMore() {
  if (!hasMoreData.value) return

  queryParams.value.pageNum += 1
  loading.value = true
  progressBar.value?.start() // 启动进度条

  listUser(proxy.addDateRange(queryParams.value, dateRange.value))
    .then(res => {
      loading.value = false

      // 追加新数据到列表
      if (res.rows && res.rows.length > 0) {
        userList.value = [...userList.value, ...res.rows]
      }

      // 判断是否还有更多数据
      hasMoreData.value = userList.value.length < res.total

      progressBar.value?.complete() // 完成进度条
    })
    .catch(err => {
      loading.value = false
      progressBar.value?.complete() // 完成进度条
    })
}

// 加载初始数据
onMounted(() => {
  getDeptTree().catch(error => {
    console.error("初始化部门树失败:", error)
  })
  getList()

  // 初始化岗位和角色选项
  initOptions().catch(error => {
    console.error("初始化选项失败:", error)
  })
})

// 隐藏右侧面板
function hideRightPanel() {
  if (gridLayoutRef.value) {
    // 如果显示中，则切换隐藏
    if (showRightPanel.value) {
      gridLayoutRef.value.toggleRightPanel()
    }
  } else {
    showRightPanel.value = false
  }
  isAddMode.value = false
  currentUserDetail.value = null
  currentUserId.value = null
}

// 切换右侧面板显示/隐藏
function toggleRightPanel() {
  if (gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  } else {
    showRightPanel.value = !showRightPanel.value
  }

  // 如果关闭右侧面板，重置状态
  if (!showRightPanel.value) {
    isAddMode.value = false
  }
}

// 确保右侧面板展开
function ensureRightPanelOpen() {
  // 首先检查gridLayoutRef是否可用
  if (!gridLayoutRef.value) {
    // 如果组件引用不可用，直接设置状态变量
    showRightPanel.value = true
    return
  }

  // 如果当前面板未显示，调用toggleRightPanel打开它
  if (!showRightPanel.value) {
    console.log("调用GridLayout的toggleRightPanel方法显示右侧面板")
    gridLayoutRef.value.toggleRightPanel()
  } else {
    console.log("右侧面板已经是展开状态，无需操作")
  }
}

/** 提交表单 */
function submitForm() {
  console.log("提交表单!!!!!!!!!")
  if (!proxy.$refs["userRef"]) {
    proxy.$modal.warning(t("user.formUnavailable"))
    return
  }


  console.log("提交表单!!!!!!!!!2222222222222")

  proxy.$refs["userRef"].validate(valid => {
    if (valid) {
      // 添加日志输出，验证表单数据
      console.log("提交表单数据:", {
        userId: form.value.userId,
        userName: form.value.userName,
        nickName: form.value.nickName,
        deptId: form.value.deptId,
        companyId: form.value.companyId,
        postIds: form.value.postIds,
        roleIds: form.value.roleIds,
      })

      if (form.value.userId != undefined) {
        progressBar.value?.start()
        updateUser(form.value)
          .then(response => {
            proxy.$modal.msgSuccess(t("user.modifySuccess"))
            // 不关闭右侧面板，允许继续编辑
            getList()
            progressBar.value?.complete()
          })
          .catch(() => {
            progressBar.value?.complete()
          })
      } else {
        progressBar.value?.start()
        addUser(form.value)
          .then(response => {
            proxy.$modal.msgSuccess(t("user.addSuccess"))
            // 关闭新增模式，但保持面板打开
            isAddMode.value = false
            // 重新查询列表
            getList()
            progressBar.value?.complete()
          })
          .catch(() => {
            progressBar.value?.complete()
          })
      }
    }
  })
}

// 取消表单
function cancelForm() {
  reset()

  if (isAddMode.value) {
    // 如果是新增模式，关闭右侧面板
    hideRightPanel()
  } else if (currentUserId.value) {
    // 如果是编辑模式，重新加载当前用户的数据
    handleUpdate({ userId: currentUserId.value })
  } else {
    // 否则关闭右侧面板
    hideRightPanel()
  }
}

// 新增单元格更新事件处理
function handleCellUpdate(updateData) {
  console.log("单元格更新:", updateData)
  const { row, prop, newValue } = updateData

  // 更新本地数据
  row[prop] = newValue

  // 如果是可编辑字段，调用保存API
  if (["userNumber", "userName", "nickName", "phonenumber"].includes(prop)) {
    // 创建要提交的数据对象
    const userData = {
      ...row, // 展开 row 对象的所有属性
      [prop]: newValue, // 用新值覆盖被修改的属性
    }

    // 打印将要提交的数据，用于调试
    console.log(
      "Submitting data in handleCellUpdate:",
      JSON.parse(JSON.stringify(userData)),
    )

    // 使用进度条
    progressBar.value?.start()

    // 调用更新API
    updateUser(userData)
      .then(response => {
        proxy.$modal.msgSuccess(t("user.modifySuccess"))
        getList() // 刷新列表

        // 如果当前正在编辑该用户，更新右侧表单
        if (currentUserId.value === row.userId) {
          form.value[prop] = newValue
        }

        progressBar.value?.complete()
      })
      .catch(error => {
        console.error("更新用户信息失败:", error)
        progressBar.value?.complete()
      })
  }
}

// 添加处理分公司变化的方法
function handleCompanyChange(companyId, options = {}) {
  if (!companyId) return

  const { resetDept = true, resetPost = true } = options
  deptLoading.value = true

  if (resetDept) form.value.deptId = undefined
  if (resetPost) form.value.postIds = []

  filteredDeptOptions.value = enabledDeptOptions.value
    ? filterDeptByCompany(enabledDeptOptions.value, companyId)
    : []

  if (!filteredDeptOptions.value || filteredDeptOptions.value.length === 0) {
    filteredDeptOptions.value = []
  }

  deptLoading.value = false
}

// 添加处理部门变化的方法
function handleDeptChange(deptId, options = {}) {
  if (!deptId) return

  const { resetPost = true } = options
  postLoading.value = true

  if (resetPost) form.value.postIds = []

  filteredPostOptions.value = postOptions.value
    ? filterPostByDept(postOptions.value, deptId)
    : []

  if (filteredPostOptions.value.length === 0) {
    filteredPostOptions.value = []
  }

  postLoading.value = false
}

// 处理面板切换事件
function handlePanelToggle(isShown) {
  console.log("面板切换状态:", isShown)
  showRightPanel.value = isShown

  // 如果关闭右侧面板，重置状态
  if (!isShown) {
    isAddMode.value = false
  }
}
</script>

<style lang="scss" scoped>
.user-settings-container {
  background-color: #272f38;
  border-radius: 8px;
  height: calc(100vh - 123px);
  box-sizing: border-box;
  padding: 10px 0px 10px 10px;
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
      background: #272f38;
      border-radius: 8px;
      box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
        4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
        -4px -4px 10px 0px rgba(59, 68, 81, 0.5), 6px 6px 10px 0px rgba(0, 0, 0, 0.5);
      display: flex;
      flex-direction: column;
      overflow: hidden;

      .search-box {
        margin: 15px 15px 0;

        .dept-search {
          :deep(.el-input__wrapper) {
            background-color: #ccd4db !important;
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

          /* 移除默认缩进 */
          :deep(.el-tree-node__children) {
            padding-left: 0 !important;
          }

          /* 自定义节点样式 */
          .custom-node {
            width: 100%;
            border-radius: 8px;
            font-size: 14px;
            transition: all 0.3s ease;

            /* 节点内容 */
            .node-content {
              background-color: #3f444d;
              color: #ffffff;
              height: 36px;
              display: flex;
              align-items: center;
              padding: 0 15px;
              cursor: pointer;
              border-radius: 8px;
              box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
                4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
                -4px -4px 10px 0px rgba(59, 68, 81, 0.5),
                6px 6px 10px 0px rgba(0, 0, 0, 0.5);

              &:hover {
                filter: brightness(1.1);
              }
            }

            /* 自定义展开/收起图标 */
            .toggle-icon {
              display: inline-flex;
              justify-content: center;
              align-items: center;
              width: 16px;
              height: 16px;
              font-size: 16px;
              line-height: 16px;
              text-align: center;
              margin-right: 8px;
              font-weight: bold;
              cursor: pointer;
              color: #ffffff;
              border-radius: 3px;
              transition: all 0.2s ease;

              &:hover {
                background-color: rgba(255, 255, 255, 0.2);
              }
            }

            /* 无子项时的占位符 */
            .toggle-placeholder {
              width: 16px;
              margin-right: 8px;
            }

            /* 激活状态样式 */
            &.active {
              .node-content {
                background-color: #febf3b;
                color: #000000;
                font-weight: 500;
                box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
                  -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
              }
            }
          }

          /* 处理子节点 */
          :deep(.el-tree-node__children) {
            padding-left: 10px !important; /* 增大左侧缩进 */

            .custom-node {
              width: calc(100% - 10px); /* 一级子节点宽度减少 */
              margin-left: auto; /* 右对齐 */
              margin-top: 4px;

              .node-content {
                background-color: #33383f;
                box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.15) inset,
                  2px 2px 5px 0px rgba(0, 0, 0, 0.15) inset,
                  -2px -2px 5px 0px rgba(59, 68, 81, 0.35),
                  3px 3px 5px 0px rgba(0, 0, 0, 0.35);
              }

              /* 子节点激活样式 */
              &.active {
                .node-content {
                  background-color: #febf3b;
                  color: #000000;
                  font-weight: 500;
                  box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
                    -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
                }
              }
            }

            /* 第二级子节点 */
            :deep(.el-tree-node__children) {
              padding-left: 10px !important; /* 增大左侧缩进 */

              .custom-node {
                width: calc(100% - 10px); /* 二级子节点宽度再减少 */
                margin-left: auto;

                .node-content {
                  background-color: #2d3238; /* 更深的背景色 */
                  box-shadow: -1px -1px 4px 0px rgba(255, 255, 255, 0.1) inset,
                    1px 1px 4px 0px rgba(0, 0, 0, 0.1) inset,
                    -1px -1px 4px 0px rgba(59, 68, 81, 0.25),
                    2px 2px 4px 0px rgba(0, 0, 0, 0.25);
                }

                /* 第三级子节点 */
                :deep(.el-tree-node__children) {
                  padding-left: 10px !important; /* 增大左侧缩进 */

                  .custom-node {
                    width: calc(100% - 10px); /* 三级子节点宽度再减少 */
                    margin-left: auto;

                    .node-content {
                      background-color: #282d33; /* 更深的背景色 */
                      box-shadow: -1px -1px 3px 0px rgba(255, 255, 255, 0.05) inset,
                        1px 1px 3px 0px rgba(0, 0, 0, 0.05) inset,
                        -1px -1px 3px 0px rgba(59, 68, 81, 0.15),
                        1px 1px 3px 0px rgba(0, 0, 0, 0.15);
                    }

                    /* 第四级子节点 */
                    :deep(.el-tree-node__children) {
                      padding-left: 10px !important; /* 增大左侧缩进 */

                      .custom-node {
                        width: calc(100% - 10px); /* 四级子节点宽度再减少 */
                        margin-left: auto;

                        .node-content {
                          background-color: #23282d; /* 最深的背景色 */
                          box-shadow: -1px -1px 2px 0px rgba(255, 255, 255, 0.03) inset,
                            1px 1px 2px 0px rgba(0, 0, 0, 0.03) inset,
                            -1px -1px 2px 0px rgba(59, 68, 81, 0.1),
                            1px 1px 2px 0px rgba(0, 0, 0, 0.1);
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }

    /* 中间主面板 */
    .center-panel {
      flex: 1;
      background: #272f38;
      border-radius: 8px;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
        4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
        -4px -4px 10px 0px rgba(59, 68, 81, 0.5), 6px 6px 10px 0px rgba(0, 0, 0, 0.5);
      padding: 10px;
      transition: all 0.3s ease;

      .custom-header {
        flex: 0 0 auto;
        margin-bottom: 10px;

        :deep(.right-icons) {
          display: none !important;
        }

        /* 自定义搜索按钮样式 */
        :deep(.search-btn) {
          border-radius: 8px;
          background: #3f444d;
          box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
            -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
            2px 2px 4px 0px rgba(0, 0, 0, 0.75);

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

      .table-container {
        flex: 1;
        overflow: hidden;
      }
    }
  }

  /* 右侧面板内容包装器 */
  .right-content-wrapper {
    height: 100%;
    padding: 10px 10px 10px 0px;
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
      margin: 0 0 15px 0;
      font-size: 14px;
      font-weight: bold;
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

      .user-detail {
        flex: 1;
        display: flex;
        flex-direction: column;
        overflow: auto; /* 确保可以滚动 */
        scrollbar-width: none; /* Firefox */
        -ms-overflow-style: none; /* IE/Edge */

        &::-webkit-scrollbar {
          display: none; /* 完全隐藏滚动条 */
          width: 0;
          height: 0;
        }

        .loading-indicator {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255, 255, 255, 0.7);
        }

        .detail-content {
          flex: 1;
          overflow: auto;
          scrollbar-width: none; /* Firefox */
          -ms-overflow-style: none; /* IE/Edge */

          &::-webkit-scrollbar {
            display: none; /* Chrome, Safari, Opera */
            width: 0;
            height: 0;
          }

          padding: 10px;

          .edit-form {
            .detail-section {
              // margin-bottom: 20px;
              display: flex;
              flex-direction: column;

              .section-title {
                color: rgba(255, 255, 255, 0.8);
                font-size: 16px;
                font-weight: 500;
                // margin-bottom: 8px;
                display: block;
                width: 100%;
                border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                // padding-bottom: 4px;
              }

              .section-value {
                color: #f4f4f4;
                font-size: 14px;
                border-radius: 4px;
                padding: 2px 0;
                min-height: 36px;
                word-break: break-all;

                .input-wrapper {
                  display: flex;
                  padding: 4px !important;
                  flex-direction: column;
                  justify-content: center;
                  align-items: stretch;
                  border-radius: 8px !important;
                  background: #272f38 !important;
                  box-shadow: 4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
                    -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
                    2px 2px 10px 0px rgba(0, 18, 45, 0.35) inset,
                    -2px -2px 10px 0px rgba(0, 18, 45, 0.35) inset !important;
                  border: none !important;
                  width: 100% !important;
                }

                &.radio-value {
                  padding: 4px 0;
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

            :deep(.el-radio) {
              margin-right: 15px;

              .el-radio__input {
                .el-radio__inner {
                  border-radius: 50% !important;
                  background: #fcfefd !important;
                  box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
                    -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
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
                    background-color: #00558d !important;
                    background: #00558d !important;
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
          }
        }
      }
    }
  }
}

/* 级联选择器相关样式 */
.loading-text,
.warning-text {
  font-size: 12px;
  margin-top: 5px;
  padding: 3px 8px;
  border-radius: 4px;
}

.loading-text {
  color: #909399;
  background: rgba(144, 147, 153, 0.1);
}

.warning-text {
  color: #e6a23c;
  background: rgba(230, 162, 60, 0.1);
}

/* 下拉菜单样式 */
:deep(.el-select-dropdown) {
  background-color: #ffffff !important;
  border: 1px solid #dcdfe6 !important;
  border-radius: 4px !important;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1) !important;
  padding: 6px 0 !important;

  .el-select-dropdown__item {
    height: 34px !important;
    line-height: 34px !important;
    padding: 0 12px !important;
    color: #333333 !important;
    font-size: 14px !important;

    &:hover,
    &.hover {
      background-color: #f5f7fa !important;
    }

    &.selected {
      background-color: #f5f7fa !important;
      color: #409eff !important;
      font-weight: bold !important;
    }
  }
}

/* 树选择器下拉框样式 */
:deep(.el-tree-select__popper),
:deep(.el-tree) {
  border-radius: 4px !important;
  color: #606266 !important;

  .el-tree-node__label {
    color: #606266 !important;
  }
}

/* 树形下拉菜单样式 */
:deep(.el-tree-node) {
  line-height: 28px !important;

  .el-tree-node__content {
    height: 28px !important;

    &:hover {
      background-color: #f5f7fa !important;
    }
  }

  &.is-current > .el-tree-node__content {
    background-color: #f5f7fa !important;
    color: #409eff !important;
  }
}

/* 对话框样式 */
:deep(.el-overlay-dialog .dark-dialog.el-dialog) {
  background-color: #272f38 !important;
  border-radius: 8px !important;
  overflow: hidden !important;
}

:deep(.el-overlay-dialog .dark-dialog .el-dialog__header) {
  background-color: #3f444d !important;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
  padding: 15px 20px !important;
  margin: 0 !important;
}

:deep(.el-overlay-dialog .dark-dialog .el-dialog__title) {
  color: #f4f4f4 !important;
  font-size: 18px !important;
  font-weight: 500 !important;
}

:deep(.el-overlay-dialog .dark-dialog .el-dialog__body) {
  background-color: #272f38 !important;
  color: #f4f4f4 !important;
  padding: 30px 20px !important;
}

:deep(.el-overlay-dialog .dark-dialog .el-dialog__footer) {
  background-color: #272f38 !important;
  padding: 0 20px 20px !important;
}

:deep(.el-button) {
  border-radius: 8px;
  &.is-disabled {
    opacity: 0.5;
  }

  &.el-button--primary {
    background-color: #469cd5;
    border-color: #469cd5;
    box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
      -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75), 2px 2px 4px 0px rgba(0, 0, 0, 0.75);

    &:hover {
      background-color: #5aabde;
      border-color: #5aabde;
    }

    &:active {
      background-color: #3a8eca;
      border-color: #3a8eca;
      box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.15) inset,
        -1px -1px 4px 0px rgba(59, 68, 81, 0.5), 1px 1px 2px 0px rgba(0, 0, 0, 0.5);
    }
  }

  &.el-button--default {
    background-color: #3f444d;
    border-color: transparent;
    color: #ffffff;
    box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
      -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75), 2px 2px 4px 0px rgba(0, 0, 0, 0.75);

    &:hover {
      background-color: #4a4f58;
      border-color: transparent;
    }

    &:active {
      background-color: #333a44;
      box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.15) inset,
        -1px -1px 4px 0px rgba(59, 68, 81, 0.5), 1px 1px 2px 0px rgba(0, 0, 0, 0.5);
    }
  }
}

/* 上传组件样式 */
:deep(.el-upload-dragger) {
  background-color: #3f444d;
  border: 1px dashed rgba(255, 255, 255, 0.3);

  &:hover {
    border-color: #469cd5;
  }

  .el-icon--upload {
    color: rgba(255, 255, 255, 0.7);
  }

  .el-upload__text {
    color: #ffffff;

    em {
      color: #469cd5;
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
  background-color: #469cd5;
  border-color: #469cd5;
}

:deep(.el-checkbox__input.is-checked + .el-checkbox__label) {
  color: #fcfefd !important;
}

/* 全局样式重写 */
:deep(.input-wrapper) {
  /* 输入框样式 */
  .el-input__wrapper,
  .el-select .el-input__wrapper,
  .el-tree-select .el-input__wrapper {
    background-color: #ffffff !important;
    border: 1px solid #dcdfe6 !important;
    border-radius: 8px !important;
    box-shadow: none !important;
    padding: 0 12px !important;

    &:hover {
      border-color: #c0c4cc !important;
    }

    &.is-focus {
      border-color: #409eff !important;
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
    background-color: #ffffff !important;
    border: 1px solid #dcdfe6 !important;
    border-radius: 8px !important;
    box-shadow: none !important;
  }

  .el-textarea__inner {
    background-color: #ffffff !important;
    color: #333333 !important;
    padding: 10px 12px !important;
    font-size: 14px !important;
    resize: none !important;

    &::placeholder {
      color: rgba(0, 0, 0, 0.4) !important;
    }
  }

  /* 选择器样式 */
  .el-select,
  .el-tree-select {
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
    background-color: #fcfefd !important; /* 修改背景色与输入框一致 */
    box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
      4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important; /* 修改阴影与输入框一致 */
    padding: 8px 12px;
    // height: 40px;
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

.el-select,
.el-select.el-select--default {
  width: 100% !important;
  height: auto !important;
  .el-select__wrapper {
    height: 100% !important;
  }
}
</style>

<style>
/* 全局复选框样式覆盖 */
.el-checkbox .el-checkbox__input .el-checkbox__inner {
  border-radius: 4px !important;
  background: #fcfefd !important;
  box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
    -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
  border-color: transparent !important;
  border-width: 0 !important;
}

.el-checkbox .el-checkbox__input.is-checked .el-checkbox__inner {
  background: #00558d !important;
  box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
    -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
  border-color: transparent !important;
}

.el-checkbox .el-checkbox__input.is-checked + .el-checkbox__label {
  color: #fcfefd !important;
}

:deep(.el-form-item--default) {
  margin-bottom: 8px !important;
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
    background-image: url("@/assets/tab/normal.png");
    text-align: center;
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





:deep(.el-upload__tip){
  text-align: left !important;
}
</style>
