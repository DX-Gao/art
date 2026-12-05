<template>
  <div class="resource app-container">
    <div class="header-style mt5">
      <div class="inner-card">
        <div class="icon-container">
          <div
            :class="{ disabled: pageSatus !== 'A' }"
            class="icon-item"
            @click="handleIconClick('file')"
          >
            <img src="@/assets/left_icons/file.svg" alt="Add" title="保存" />
          </div>
          <!-- 提交按钮 -->
          <div
            :class="{ disabled: pageSatus !== 'A' && pageSatus !== 'C' }"
            class="icon-item"
            @click="handleIconClick('submit')"
          >
            <img src="@/assets/left_icons/approval.svg" alt="Add" title="提交" />
          </div>
          <!-- 审核 A可编辑态 〉B待审核态 〉C已审核态〉D等批准态〉E已批准态 -->
          <div
            :class="{ disabled: pageSatus != 'B' }"
            class="icon-item"
            @click="handleIconClick('approval')"
          >
            <img src="@/assets/header_icons/approval.svg" alt="Add" title="审核" />
          </div>
          <!-- 驳回 -->
          <div
            :class="{ disabled: pageSatus !== 'B' && pageSatus !== 'D' }"
            class="icon-item"
            @click="handleIconClick('reject')"
          >
            <img src="@/assets/left_icons/reject.svg" alt="Add" title="驳回" />
          </div>
          <!-- 批准 -->
          <div
            :class="{ disabled: pageSatus !== 'D' }"
            class="icon-item"
            @click="handleIconClick('approve')"
          >
            <img src="@/assets/left_icons/approve.svg" alt="Add" title="批准" />
          </div>

          <!-- 导出 -->
          <div
            style="margin-left: 20px"
            class="icon-item"
            @click="handleIconClick('export')"
          >
            <img src="@/assets/header_icons/export.svg" alt="Add" title="导出" />
          </div>
          <!-- 打印 -->
          <!--  @click="handleIconClick('print')" -->
          <div class="icon-item" v-print="printObj">
            <img src="@/assets/header_icons/print.svg" alt="Add" title="打印" />
          </div>
          <!-- 升级 -->
          <div
            :class="{ disabled: pageSatus !== 'E' }"
            class="icon-item"
            @click="handleIconClick('upgrade')"
          >
            <img src="@/assets/left_icons/upgrade.svg" alt="Add" title="升级" />
          </div>
          <!-- 刷新 -->
          <div
            style="margin-left: 20px"
            class="icon-item"
            @click="handleIconClick('refresh')"
          >
            <img src="@/assets/header_icons/refresh.svg" alt="Add" title="刷新" />
          </div>
          <!-- 拷贝 -->
          <div class="icon-item" @click="handleIconClick('copy')">
            <img src="@/assets/left_icons/copy.svg" alt="copy" title="拷贝" />
          </div>
        </div>
      </div>
    </div>
    <div class="resource-container">
      <div class="cover_cont" id="hcInfoCard">
        <div class="cover">
          <div style="margin-top: 80px" class="cover-title">
            苏州利玛特能源装备有限公司
            <!-- {{ formData.COMPANY_NAME }} -->
          </div>
          <div class="cover-title0">
            Shuzhou Lmart Energy Equipment Co., Ltd.
            <!-- {{ formData.COMPANY_EN }} -->
          </div>
          <div class="cover-title1" style="margin-top: 40px">
            <!-- 焊接工艺规程 -->
            {{ formData.FCOVER_NAME }}
          </div>
          <div class="cover-title0">
            <!-- Welding Procedure Specification -->
            {{ formData.FCOVER_E_NAME }}
          </div>
          <div class="formData">
            <div
              class="formList"
              @contextmenu="handleRightClick($event, $el, formData.LH + '-CP_NO')"
            >
              <div class="formList_name">产品编号　Product No.</div>
              <div class="form_list">{{ formData.CP_NO }}</div>
            </div>
            <div
              class="formList"
              @contextmenu="handleRightClick($event, $el, formData.LH + '-CP_TU_NO')"
            >
              <div class="formList_name">产品图号　Drawing No</div>
              <div class="form_list">{{ formData.CP_TU_NO }}</div>
            </div>
            <div
              class="formList"
              @contextmenu="handleRightClick($event, $el, formData.LH + '-CP_NAME')"
            >
              <div class="formList_name">产品名称　Product Name</div>
              <div class="form_list">{{ formData.CP_NAME }}</div>
            </div>

            <div
              class="formList"
              @contextmenu="handleRightClick($event, $el, formData.LH + '-VESSEL_TYPE')"
            >
              <div class="formList_name">容器类别　Vessel Class</div>
              <div class="form_list">{{ formData.VESSEL_TYPE }}</div>
            </div>
            <div
              class="formList"
              @contextmenu="handleRightClick($event, $el, formData.LH + '-VESSEL_NUMBER')"
            >
              <div class="formList_name">容器位号　Tag No.</div>
              <div class="form_list">{{ formData.VESSEL_NUMBER }}</div>
            </div>
          </div>

          <div class="cover-table">
            <table rules="all" align="center">
              <tr>
                <td><span>版次 Rev.</span></td>
                <td><span>说明 Instructions</span></td>
                <td><span>编制 Prepared</span></td>
                <td><span>审核 Reviewed</span></td>
                <td><span>批准 Approved</span></td>
              </tr>
              <tr v-for="(item, index) in tableData" :key="index">
                <td>
                  <!-- <template v-if="index === tableData.length - 1 && pageSatus === 'A' && item.fieldType == 'CVERSION'">
                    <el-input v-model="item.CVERSION" @click.stop style="text-align: center; border: none !important"></el-input>
                  </template>
                  <template v-else> -->
                  <span
                    @click.stop="tableEdit('CVERSION', item, index)"
                    style="width: 100%; min-height: 48px; line-height: 48px"
                    >Rev. {{ item.CVERSION }}</span
                  >
                  <!-- </template> -->
                </td>
                <td>
                  <template
                    v-if="
                      index === tableData.length - 1 &&
                      pageSatus === 'A' &&
                      item.fieldType == 'INSTRUCTIONS'
                    "
                  >
                    <el-input
                      v-model="item.INSTRUCTIONS"
                      @click.stop
                      style="text-align: center"
                    ></el-input>
                  </template>
                  <template v-else>
                    <span
                      @click.stop="tableEdit('INSTRUCTIONS', item, index)"
                      style="width: 100%; min-height: 48px; line-height: 48px"
                      >{{ item.INSTRUCTIONS }}</span
                    >
                  </template>
                </td>
                <!-- 编制 -->
                <td>
                  <div class="prepared">
                    <el-image
                      v-if="item.PREPARED_NAME_URL"
                      style="width: auto; height: 30px"
                      :src="baseUrl + item.PREPARED_NAME_URL"
                      :preview-src-list="[baseUrl + item.PREPARED_NAME_URL]"
                    />

                    <el-date-picker
                      v-if="
                        index === tableData.length - 1 &&
                        (pageSatus === 'A' || pageSatus === 'B')
                      "
                      v-model="item.PREPARED_TIME"
                      type="date"
                      format="YYYY.MM.DD"
                      value-format="YYYY.MM.DD"
                      placeholder=""
                    />
                    <span v-else class="time">
                      {{ item.PREPARED_TIME }}
                    </span>
                    <!-- <span>{{ item.PREPARED_NAME }} </span>
                     -->
                  </div>
                </td>
                <!-- 审核 -->
                <td>
                  <div class="prepared">
                    <el-image
                      v-if="item.REVIEWED_NAME_URL"
                      style="width: auto; height: 30px"
                      :src="baseUrl + item.REVIEWED_NAME_URL"
                      :preview-src-list="[baseUrl + item.REVIEWED_NAME_URL]"
                    />
                    <!-- <span>{{ item.REVIEWED_NAME }} </span>
                     -->
                    <el-date-picker
                      v-if="
                        index === tableData.length - 1 &&
                        (pageSatus === 'C' || pageSatus === 'D')
                      "
                      v-model="item.REVIEWED_TIME"
                      type="date"
                      format="YYYY.MM.DD"
                      value-format="YYYY.MM.DD"
                      placeholder=""
                    />
                    <span v-else class="time"> {{ item.REVIEWED_TIME }}</span>
                  </div>
                </td>
                <!-- 批准 -->
                <td>
                  <div class="prepared">
                    <el-image
                      v-if="item.APPROVED_NAME_URL"
                      style="width: auto; height: 30px"
                      :src="baseUrl + item.APPROVED_NAME_URL"
                      :preview-src-list="[baseUrl + item.APPROVED_NAME_URL]"
                    />
                    <!-- <span>{{ item.APPROVED_NAME }}</span>
                     -->
                    <el-date-picker
                      v-if="index === tableData.length - 1 && pageSatus === 'E'"
                      v-model="item.APPROVED_TIME"
                      type="date"
                      format="YYYY.MM.DD"
                      value-format="YYYY.MM.DD"
                      placeholder=""
                    />
                    <span v-else class="time"> {{ item.APPROVED_TIME }}</span>
                  </div>
                </td>
              </tr>
            </table>
          </div>
        </div>
      </div>
      <el-tooltip
        effect="dark"
        content="查看驳回信息"
        placement="top"
        class="review_state"
        :open-delay="500"
        :disabled="states != 4"
      >
        <div :style="{ cursor: states == 4 ? 'pointer' : 'auto' }">
          <img
            @click="getReviewInfo(iid)"
            :src="reviewImage"
            width="100"
            height="80"
            v-if="[2, 3, 4].includes(states)"
          />
        </div>
      </el-tooltip>

      <el-dialog
        @close="closeReviewDialog"
        :visible.sync="dialogReviewVisible"
        title="驳回信息"
        width="30%"
      >
        <div style="height: 250px">
          <span v-if="reviewInfo"> {{ reviewInfo }}</span>
          <span v-else>无</span>
        </div>
      </el-dialog>
    </div>
    <el-dialog
      title="导出"
      :visible.sync="dialogExportVisible"
      width="20%"
      class="export-file"
    >
      <el-button @click="handleExcel()" class="btn">导出(excel)</el-button>
      <el-button @click="handlePdf()" class="btn">导出(pdf)</el-button>
    </el-dialog>
    <el-dialog
      v-model="copyDialogVisible"
      title="拷贝"
      width="500px"
      class="copy-dialog"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      @closed="resetCopyForm"
      style="background-color: white; color: #333"
    >
      <template #header>
        <span style="color: #333; font-size: 16px; font-weight: 500">拷贝</span>
      </template>
      <el-form :model="copyForm" label-width="90px" style="padding: 10px 0">
        <el-form-item label="选择项目">
          <el-select
            v-model="copyForm.projectId"
            filterable
            clearable
            placeholder="请选择项目"
            @clear="handleCopyProjectClear"
            @change="handleCopyProjectSelect"
          >
            <el-option
              v-for="item in copyProjectOptions"
              :key="item.projectId"
              :label="`${item.projectNo} - ${item.projectName}`"
              :value="item.projectId"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="选择令号">
          <el-select
            v-model="copyForm.orderId"
            filterable
            clearable
            placeholder="请选择令号"
            @clear="handleCopyOrderNumberClear"
            @change="handleCopyOrderNumberSelect"
          >
            <el-option
              v-for="item in copyOrderNumberOptions"
              :key="item.orderId"
              :label="item.lh"
              :value="item.orderId"
            />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="handleCopyCancel">取消</el-button>
        <el-button type="primary" @click="handleCopyConfirm">确认</el-button>
      </template>
    </el-dialog>
    <node-review
      :visible.sync="reviewVisible"
      :form="reviewForm"
      :defaultAssignee="{ userName: '00468', nickName: '方丽' }"
      @start="handleReviewStart"
      @submit="handleReviewSubmit"
      class="review-dialog"
    />

    <el-dialog
      v-model="userView"
      :title="selectUserTitle"
      width="30%"
      @close="handleCloseDialog"
      style="background-color: #1d1e1f"
    >
      <div>
        <div class="userList">
          <div
            v-for="(item, index) in tableDatalist"
            :key="index"
            :class="item.selectType ? 'selectUser' : ''"
            @click="setUser(index)"
          >
            <div class="userImg">
              <img :src="item.signerImageUrl" alt="" />
            </div>
            <div class="userText">{{ item.nickName }}</div>
          </div>
        </div>
        <div class="btnList">
          <div class="submitBtn" @click="setSubmit">提交</div>
        </div>
      </div>
    </el-dialog>

    <ProgressBar ref="progressBarRef" />
  </div>
</template>
<script>
import debounce from "lodash-es/debounce"
import { GYHJXM002_G01 } from "@/api/GYHJXM002/index.js"
import {
  ref,
  reactive,
  computed,
  onMounted,
  onUnmounted,
  watch,
  getCurrentInstance,
} from "vue"
// 引入进度条组件
import ProgressBar from "@/components/ProgressBar/index.vue"
let coverLastFetchKey = ""
let coverInflightKey = ""
let coverInflightPromise = null
let coverFetchToken = 0
let coverResponseCache = null
let activeCoverApply = null
let pendingOrderNumber = ""
const progressBarRef = ref(null)
async function requestCoverData(orderNumber, { force = false } = {}) {
  const fetchKey = orderNumber ? String(orderNumber) : ""
  if (!fetchKey) return null

  if (force) {
    coverFetchToken += 1
    coverInflightKey = ""
    coverInflightPromise = null
  } else if (fetchKey === coverLastFetchKey && coverResponseCache?.key === fetchKey) {
    return { res: coverResponseCache.res, fromCache: true }
  } else if (coverInflightKey === fetchKey && coverInflightPromise) {
    const res = await coverInflightPromise
    return { res, fromCache: true }
  }

  coverInflightKey = fetchKey
  const requestToken = ++coverFetchToken
  const request = GYHJXM002_G01({ LH: fetchKey })
  coverInflightPromise = request

  try {
    progressBarRef.value?.start()
    const res = await request
    if (requestToken !== coverFetchToken) return null
    if (res.code == 200) {
      coverLastFetchKey = fetchKey
      coverResponseCache = { key: fetchKey, res }
    }
    return { res, fromCache: false }
  } finally {
    if (coverInflightKey === fetchKey) {
      coverInflightKey = ""
      coverInflightPromise = null
    }
    progressBarRef.value?.complete()
  }
}

const scheduleRouteCoverLoad = debounce(async () => {
  if (!pendingOrderNumber) return
  const result = await requestCoverData(pendingOrderNumber)
  if (result?.res && activeCoverApply) {
    activeCoverApply(result.res, { silent: result.fromCache })
  }
}, 50)

function triggerRouteCoverLoad(orderNumber) {
  pendingOrderNumber = orderNumber ? String(orderNumber) : ""
  if (!pendingOrderNumber) return
  scheduleRouteCoverLoad()
}
</script>
<script setup>
import debounce from "lodash-es/debounce"
import {
  ref,
  reactive,
  computed,
  onMounted,
  onUnmounted,
  watch,
  getCurrentInstance,
} from "vue"

import { ElMessage, ElMessageBox } from "element-plus"
import {
  GYHJXM002_G02,
  GYHJXM002_G03,
  GYHJXM002_G04,
  GYHJXM002_G05,
  GYHJXM002_G06,
  GYHJXM002_G07,
  GYHJXM002_G09,
  GYHJXM002_G12,
  GYHJXM002_G13,
  GYHJXM002_G14,
} from "@/api/GYHJXM002/index.js"
import { GYHJXM003_G18_post } from "@/api/gyhjxm003s/index"
import useUserStore from "@/store/modules/user"
// vuex
const userStore = useUserStore()
import { useRoute } from "vue-router"
const route = useRoute()
// 打印
const printObj = {
  id: "hcInfoCard",
  popTitle: "&nbsp",
  extraHead: document.getElementById("print-style")?.outerHTML || "",
}
// 获取当前实例以访问 $message 等属性
const { proxy } = getCurrentInstance()

// refs
const formRef = ref(null)

// 数据定义
const dialogExportVisible = ref(false)
// 拷贝弹窗的显示状态
const copyDialogVisible = ref(false)
// 拷贝目标的项目、令号及其对应主键
const copyForm = reactive({
  project: "",
  projectId: "",
  orderNumber: "",
  orderId: "",
})
// 项目自动补全候选项
const copyProjectOptions = ref([])
// 令号自动补全候选项
const copyOrderNumberOptions = ref([])
const baseUrl = import.meta.env.VITE_APP_BASE_API
const numbers = ref("HJHJJDT-2023001")
const visible = ref(false)
const deletetableindex = ref(-1)
const iid = ref(1)
const productName = ref("ZHE-2023-001")
const type = ref("标准1")
const deptId = ref(90002)
const instanceId = ref(1001)
const states = ref(1)
const total = ref(3)
const pocjectidd = ref("")
const makeByreviewBy = ref("")
const reviewVisible = ref(false)
const dialogReviewVisible = ref(false)
const reviewInfo = ref("")
const selectRowId = ref(0)
const pageSatus = ref("A") // A可编辑态 〉B待审核态 〉C已审核态〉D等批准态〉E已批准态

const waitReviewed = ref("") //待审核人userid 集合
const waitApproved = ref("") //待批准人userid 集合
const selectUserTitle = ref("")
const tableData = ref([])

const userView = ref(false)

// 表格数据
const tableDatalist = ref([])

// 表单数据
const formData = ref({
  productNo: "25LJ075-078",
  drawingNo: "V25023A-00",
  productName: "4级入口缓冲罐",
  vesselType: "II",
  vesselNumber: "4",
})

// 版本数据
const data = ref([
  {
    revNo: "0",
    desc: "初版发布",
    makeBy: "https://via.placeholder.com/150x50?text=编制签名",
    reviewBy: "https://via.placeholder.com/150x50?text=审核签名",
    makeTime: "2023-01-15",
    reviewTime: "2023-01-20",
  },
  {
    revNo: "1",
    desc: "修改焊接工艺参数",
    makeBy: "https://via.placeholder.com/150x50?text=编制签名2",
    reviewBy: "https://via.placeholder.com/150x50?text=审核签名2",
    makeTime: "2023-03-10",
    reviewTime: "2023-03-15",
  },
  {
    revNo: "1",
    desc: "修改焊接工艺参数",
    makeBy: "https://via.placeholder.com/150x50?text=编制签名2",
    reviewBy: "https://via.placeholder.com/150x50?text=审核签名2",
    makeTime: "2023-03-10",
    reviewTime: "2023-03-15",
  },
])

// 分页数据
const page = reactive({
  pageNum: 1,
  pageSize: 20,
  nickName: "",
})

// 审核表单
const reviewForm = reactive({})

// 计算属性
const defaultImg = computed(() => {
  return 'this.src="' + require("@/assets/images/generalLayout.jpg") + '"'
})

const reviewImage = computed(() => {
  if (states.value == 2) {
    return require("@/assets/images/reviewing.png")
  }
  if (states.value == 3) {
    return require("@/assets/images/reviewed.png")
  }
  if (states.value == 4) {
    return require("@/assets/images/reject.png")
  }
})

// 人员选择
const handleCloseDialog = () => {
  userView.value = false
}

const setUser = index => {
  console.log(index)
  tableDatalist.value[index].selectType = !tableDatalist.value[index].selectType
}

const handleExcel = async () => {
  ElMessage.success("导出Excel成功")
}

const handlePrint = async () => {
  ElMessage.success("打印成功")
}

const handlePdf = async () => {
  ElMessage.success("导出PDF成功")
}

const getUserList = async () => {
  console.log("获取用户列表假数据")
}

const datareFresh = () => {
  ElMessage.success("刷新成功")
}

const handleReviewStart = async data => {
  ElMessage.success("发起审核成功")
  reviewVisible.value = false
}

const getReviewInfo = async row => {
  reviewInfo.value = "这是测试的驳回信息"
  dialogReviewVisible.value = true
}

const closeReviewDialog = () => {
  dialogReviewVisible.value = false
  reviewInfo.value = ""
}

// 打开拷贝弹窗并加载项目候选项
const openCopyDialog = async () => {
  copyDialogVisible.value = true
  await loadCopyProjectOptions()
}

// 加载拷贝目标的项目候选项
const loadCopyProjectOptions = async () => {
  if (copyProjectOptions.value.length) return

  const res = await GYHJXM002_G13()
  if (res.code == 200) {
    copyProjectOptions.value = res.data || []
  } else {
    ElMessage.error(res.msg || "项目列表获取失败")
  }
}

// 根据项目加载可拷贝的令号候选项
const loadCopyOrderNumberOptions = async projectId => {
  const res = await GYHJXM002_G14({
    projectId,
    excludeLH: route.query.orderNumber || "",
  })
  if (res.code == 200) {
    copyOrderNumberOptions.value = res.data || []
  } else {
    copyOrderNumberOptions.value = []
    ElMessage.error(res.msg || "令号列表获取失败")
  }
}

// 选择项目后清空旧令号并加载关联令号
const handleCopyProjectSelect = async projectId => {
  const project = copyProjectOptions.value.find(item => item.projectId === projectId)
  if (!project) {
    handleCopyProjectClear()
    return
  }

  copyForm.project = project.projectNo
  copyForm.orderNumber = ""
  copyForm.orderId = ""
  copyOrderNumberOptions.value = []
  await loadCopyOrderNumberOptions(projectId)
}

// 清空项目时移除项目和令号的关联数据
const handleCopyProjectClear = () => {
  copyForm.project = ""
  copyForm.projectId = ""
  copyForm.orderNumber = ""
  copyForm.orderId = ""
  copyOrderNumberOptions.value = []
}

// 选择令号后记录其主键，供后续拷贝操作使用
const handleCopyOrderNumberSelect = orderId => {
  const order = copyOrderNumberOptions.value.find(item => item.orderId === orderId)
  copyForm.orderNumber = order?.lh || ""
}

// 清空令号时移除已选择令号的主键
const handleCopyOrderNumberClear = () => {
  copyForm.orderNumber = ""
  copyForm.orderId = ""
}

// 重置拷贝弹窗的已选项目和令号
const resetCopyForm = () => {
  copyForm.project = ""
  copyForm.projectId = ""
  copyForm.orderNumber = ""
  copyForm.orderId = ""
  copyOrderNumberOptions.value = []
}

// 关闭拷贝弹窗并清空当前选择
const closeCopyDialog = () => {
  copyDialogVisible.value = false
  resetCopyForm()
}

// 取消拷贝并关闭弹窗
const handleCopyCancel = () => {
  closeCopyDialog()
}

// 二次确认后执行封面拷贝
const handleCopyConfirm = () => {
  if (!copyForm.orderNumber) {
    ElMessage.warning("请选择目标令号")
    return
  }

  ElMessageBox.confirm("是否确认复制？", "提示", {
    confirmButtonText: "确认",
    cancelButtonText: "取消",
    type: "warning",
  })
    .then(async () => {
      try {
        const res = await GYHJXM002_G12({
          LH: copyForm.orderNumber,
          targetLH: route.query.orderNumber || "",
        })
        if (res.code == 200) {
          ElMessage.success(res.msg || "复制成功")
        } else {
          ElMessage.error(res.msg || "复制失败")
        }
      } catch {
        ElMessage.error("复制失败")
      } finally {
        closeCopyDialog()
      }
    })
    .catch(() => {
      closeCopyDialog()
    })
}

// 页面头部事件处理
const handleSearch = searchValue => {
  console.log("搜索内容:", searchValue)
}

const handleReset = () => {
  console.log("重置搜索")
}

const handleAction = actionInfo => {
  const { type, searchValue } = actionInfo
  console.log("操作类型:", type, "搜索内容:", searchValue)
}
// 操作按钮列表
const handleIconClick = icon => {
  console.log("点击图标:", icon)
  switch (icon) {
    case "file": // 保存
      preservedatt()
      break
    case "submit": // 提交
      // handleReviewSubmit()
      setSubmit()
      break
    case "approval": // 审核
      handleReview()
      break
    case "reject": // 驳回
      handleReject()
      break
    case "approve": // 批准
      handleApproval()
      break
    case "export": // 导出Excel
      ExportCover()
      break
    case "refresh": // 刷新
      fetchData()
      break
    case "print": // 打印
      handlePrint()
      break
    case "upgrade": // 升级
      handleUpgrade()
      break
    case "copy": // copy
      openCopyDialog()
      break
    default:
      ElMessage.info(`切换到${icon}模式`)
  }
}

// 保存接口
const preservedatt = async () => {
  // 版次数据验证
  let type = checkNameValid(tableData.value)
  if (type.valid == false) {
    ElMessage.info(type.msg)
    return false
  }
  if (tableData.value.length > 0) {
    const lastRow = tableData.value[tableData.value.length - 1]
    let params = {
      PERSON_NAME: userStore.nickName, //操作人：nickname
      PERSON_ID: userStore.id, //操作人ID：userid
      CVERSION: lastRow.CVERSION, //版次
      INSTRUCTIONS: lastRow.INSTRUCTIONS, //说明
      QZ_DATE: lastRow.PREPARED_TIME || null, //编制日期
      LH: route.query.orderNumber, //项目令号
      FCOVER_STATUS: pageSatus.value,
    }
    const res = await GYHJXM002_G02(params)
    if (res.code == 200) {
      proxy.$message.success("保存成功")
      fetchData()
      return true
    } else {
      proxy.$message.error("保存失败")
      return false
    }
  } else {
    proxy.$message.warning("表格数据为空!")
    return false
  }
}

// 提交接口(先保存)
const handleReviewSubmit = async () => {
  // // 保存接口
  // let type = await preservedatt()
  // if (type) {
  //   // 获取审核人列表
  //   getReviewerList()
  //   userView.value = true
  // }
}
//获取审核人列表
const getReviewerList = async () => {
  let params = {
    LH: route.query.orderNumber, //项目令号
    PERSON_ID: userStore.id, //操作人ID：userid
    ACTION: pageSatus.value == "A" ? "审核" : "批准",
  }

  let res = await GYHJXM002_G09(params)
  if (res.code == 200) {
    tableDatalist.value = res.data
  } else {
    ElMessage.error(res.msg)
  }
}

// 提交接口
const setSubmit = async () => {
  const lastRow = tableData.value[tableData.value.length - 1]
  // let userList = tableDatalist.value.filter(res => res.selectType == true)
  // let ids = userList.map(res => res.id)
  // if (userList.length > 0) {
  let params = {
    LH: route.query.orderNumber, //项目令号
    // WAIT_REVIEWED: ids.join(","), //待审核人
    PERSON_ID: userStore.id, //操作人ID：userid
    CVERSION: lastRow.CVERSION, //版次
    INSTRUCTIONS: lastRow.INSTRUCTIONS, //说明
    ACTION: pageSatus.value == "A" ? "提交审核" : "提交批准",
  }

  const res = await GYHJXM002_G03(params)
  if (res.code == 200) {
    ElMessage.success("提交成功!")
    userView.value = false
    tableDatalist.value.forEach(res => {
      res.selectType = false
    })
    fetchData()
  } else {
    ElMessage.error(res.msg)
  }
  // } else {
  // ElMessage.info("请选择提交审批人！")
  // }
}

// 审核接口
const handleReview = async () => {
  const lastRow = tableData.value[tableData.value.length - 1]
  let params = {
    LH: route.query.orderNumber, //项目令号
    PERSON_ID: userStore.id, //操作人ID：userid
    CVERSION: lastRow.CVERSION, //版次
  }
  const res = await GYHJXM002_G04(params)
  if (res.code == 200) {
    ElMessage.success("审核成功")
    fetchData()
  } else {
    ElMessage.error("审核失败")
  }
}
// 批准接口
const handleApproval = async () => {
  const lastRow = tableData.value[tableData.value.length - 1]
  let params = {
    LH: route.query.orderNumber, //项目令号
    PERSON_ID: userStore.id, //操作人ID：userid
    CVERSION: lastRow.CVERSION, //版次
  }
  const res = await GYHJXM002_G05(params)
  if (res.code == 200) {
    ElMessage.success("批准成功")
    fetchData()
  } else {
    ElMessage.error("批准失败")
  }
}

// 驳回接口
const handleReject = async () => {
  ElMessageBox.confirm("是否进行驳回？", "提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  })
    .then(async () => {
      const lastRow = tableData.value[tableData.value.length - 1]
      let params = {
        LH: route.query.orderNumber, //项目令号
        PERSON_ID: userStore.id, //操作人ID：userid
        CVERSION: lastRow.CVERSION, //版次
        ACTION: pageSatus.value == 1 ? "提交审核" : "提交批准",
      }
      const res = await GYHJXM002_G06(params)
      if (res.code == 200) {
        ElMessage.success("驳回成功")
        fetchData()
      } else {
        ElMessage.error("驳回失败")
      }
    })
    .catch(() => {
      // 用户取消操作
    })
}

// 升级接口
const handleUpgrade = async () => {
  ElMessageBox.confirm("是否进行升级？", "提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  })
    .then(async () => {
      const lastRow = tableData.value[tableData.value.length - 1]
      let params = {
        LH: route.query.orderNumber, //项目令号
        PERSON_ID: userStore.id, //操作人ID：userid
        CVERSION: lastRow.CVERSION, //版次
      }
      const res = await GYHJXM002_G07(params)
      if (res.code == 200) {
        ElMessage.success("升级成功")
        fetchData()
      } else {
        ElMessage.error("升级失败")
      }
    })
    .catch(() => {
      // 用户取消操作
    })
}

const getCoverFetchKey = () => {
  const orderNumber = route.query.orderNumber
  return orderNumber ? String(orderNumber) : ""
}

const applyCoverResponse = (res, { silent = false } = {}) => {
  if (res.code != 200) return

  formData.value = res.data.info
  if (!silent) {
    // proxy.$modal.msgSuccess("数据加载成功")
  }
  if (res.data.list.length > 0) {
    tableData.value = res.data.list
  } else {
    tableData.value = [
      {
        id: new Date(),
        CVERSION: "0", //版次
        INSTRUCTIONS: "", //说明
        PREPARED_TIME: "", //编制：//2023-01-15 12:00:00
        PREPARED_URL: "", //编制人URL：
        REVIEWED_TIME: "", //审核
        REVIEWED_URL: "", //审核人人URL
        APPROVED_TIME: "", //批准
        APPROVED_URL: "", //批准人人URL
        fieldType: "",
      },
    ]
  }
  pageSatus.value = res.data.FCOVER_STATUS
  selectUserTitle.value = pageSatus.value == "A" ? "请选择审核人：" : "请选择批准人："
  waitReviewed.value = res.data.WAIT_REVIEWED
  waitApproved.value = res.data.WAIT_APPROVED
}

// 获取数据；路由切换时去重，手动刷新/保存后传 force: true
const loadCoverData = async ({ force = false } = {}) => {
  const fetchKey = getCoverFetchKey()
  const result = await requestCoverData(fetchKey, { force })
  if (result?.res) {
    applyCoverResponse(result.res, { silent: !force && result.fromCache })
  }
}

const fetchData = debounce(() => {
  scheduleRouteCoverLoad.cancel()
  return loadCoverData({ force: true })
}, 300)
// const fetchData = () => loadCoverData({ force: true })

// 导出封面接口
const ExportCover = async () => {
  const res = await GYHJXM003_G18_post({
    LH: route.query.orderNumber, // 项目令号
    version: tableData.value[tableData.value.length - 1]?.CVERSION, // 当前封面版次
  })
  ElMessage.success("导出封面成功")

  const url = URL.createObjectURL(res)
  const a = document.createElement("a")
  a.href = url
  a.download = `${route.query.orderNumber}_封面.xlsx`
  a.click()
  URL.revokeObjectURL(url)
}

const tableEdit = (val, row, index) => {
  console.log(val, row, index, "val, row, index")
  tableData.value.forEach(item => {
    item.fieldType = ""
  })
  tableData.value[index].fieldType = val
}
// 右键事件处理函数
const handleRightClick = (e, dom, fieldName) => {
  const targetDoms = e.currentTarget
  proxy.$showRightBubble(e, targetDoms, value => console.log(value), "", "red", {
    moduleName: "COVER",
    fieldName: fieldName,
    enableAutoLoad: true,
    enableAutoSave: true,
  })
}

const registerCoverApply = () => {
  activeCoverApply = (res, options) => applyCoverResponse(res, options)
}

// 生命周期钩子
onMounted(() => {
  document.addEventListener("click", handleGlobalClick)
  registerCoverApply()

  const fetchKey = route.query.orderNumber ? String(route.query.orderNumber) : ""
  if (!fetchKey) return

  if (coverResponseCache?.key === fetchKey) {
    applyCoverResponse(coverResponseCache.res, { silent: true })
    return
  }

  if (coverInflightKey === fetchKey) {
    requestCoverData(fetchKey).then(result => {
      if (result?.res) applyCoverResponse(result.res, { silent: true })
    })
    return
  }

  triggerRouteCoverLoad(fetchKey)
})

onUnmounted(() => {
  document.removeEventListener("click", handleGlobalClick)
})

// 重置表格行编辑权限
function handleGlobalClick() {
  tableData.value = tableData.value.map(item => ({
    ...item, // 解构保留所有原有属性
    fieldType: "", // 重置为控字符串
  }))
}

const projectId = ref()

watch(
  () => route.query.orderNumber,
  (orderNumber, prevOrderNumber) => {
    if (!orderNumber) return
    registerCoverApply()
    if (prevOrderNumber != null && String(orderNumber) === String(prevOrderNumber)) return
    triggerRouteCoverLoad(orderNumber)
  },
  { flush: "post" },
)

watch(
  () => route.query.projectId,
  id => {
    if (id) projectId.value = id
  },
  { immediate: true },
)

// 版次不能为空
const checkNameValid = list => {
  // 空数组直接通过（根据业务可改）
  if (!Array.isArray(list)) return { valid: false, msg: "数据格式错误" }

  // 1. 检查 版次 不能为空
  const hasEmptyName = list.some(item => !item?.CVERSION?.trim())
  if (hasEmptyName) {
    return { valid: false, msg: "版次不能为空！" }
  }

  // 2. 检查 版次 不能重复
  const nameSet = new Set()
  const hasRepeat = list.some(item => {
    const CVERSION = item.CVERSION.trim()
    if (nameSet.has(CVERSION)) return true
    nameSet.add(CVERSION)
    return false
  })

  if (hasRepeat) {
    return { valid: false, msg: "版次不能重复！" }
  }

  return { valid: true, msg: "校验通过" }
}
</script>

<style lang="scss" scoped>
@media print {
  .cover {
    width: 100%;
    height: auto;

    border: 1px solid #000;
    box-sizing: border-box;
    font-family: "宋体", SimSun, sans-serif !important;
    padding-bottom: 50px;
  }
  .cover {
    // position: relative;

    // height: 100%;
    background-color: #fff;
    border-radius: 4px;
    // color: #333;
    color: #272f38;
    display: flex;
    justify-content: center;
    flex-direction: column;

    .cover-buttom {
      position: absolute;
      left: 0px;
      bottom: 5px;
      width: 100%;
      margin-bottom: 5px;
      text-align: center;
    }
    .cover-table {
      margin: 20px 30px 10px 30px;
      // border-radius: 8px;
      // border: 1px solid rgba(255, 255, 255, 0.4);
      border: 1px solid #000;
      // background:
      //   linear-gradient(
      //     135deg,
      //     rgba(0, 0, 0, 0.4) 4.29%,
      //     rgba(255, 255, 255, 0.4) 95.6%
      //   ),
      //   #ebecf0;
      background-blend-mode: soft-light, normal;
      // box-shadow:
      //   -5px -5px 10px 0 #fafbff,
      //   5px 5px 10px 0 #a6abbd;
    }
  }

  .cover-title {
    color: #272f38;
    letter-spacing: 20px;
    text-align: center;

    font-size: 30px;
    font-style: normal;
    font-weight: 900;
    line-height: normal;
  }
  .cover-title0 {
    color: #272f38;
    letter-spacing: 1px;

    text-align: center;
    margin-top: 10px;

    font-size: 25px;
    font-style: normal;
    font-weight: 900;
    line-height: normal;
  }
  .cover-title1 {
    color: #272f38;
    text-align: center;

    font-size: 26px;
    letter-spacing: 20px;
    font-style: normal;
    font-weight: 900;
    line-height: normal;
  }
  .cover-title1 {
    color: #272f38;
    text-align: center;

    font-size: 26px;
    letter-spacing: 20px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
  }
  h2,
  h3 {
    text-align: center;
    margin: 10px;
  }
  p {
    margin: 10px 0px;
    text-align: center;
  }
  .el-form {
    // width: 80%;
    min-width: 500px;
    margin: 10px auto 30px auto;
    margin-top: 60px;
  }
  .el-form-item {
    margin-bottom: 6px;
    // height: 56px;
  }

  table {
    // width: calc(100% - 80px);
    // margin: 0px 40px;
    // padding: 0 10px;
    width: 100%;
    // border: 1px solid #000000;
    background: #fcfefd;
  }
  tr {
    height: 48px;
    padding: 0 10px;
    border-color: #000;
  }
  // tr:hover {
  //   background-color: #efefef;
  // }
  td {
    width: 5vw;
    text-align: center;
    border-color: #000;
  }
  .table-btn {
    width: 35%;
    height: 34px;
    margin-right: 5px;
    padding: 5px 10px;
    border: none;
    vertical-align: middle;
  }

  //   input,
  // input[type="text"],
  // input[type="number"],
  // input[type="email"],
  // input[type="password"],
  // textarea,
  // select {
  //   border: none !important;
  //   outline: none !important;
  //   box-shadow: none !important;
  //   background: transparent !important;
  // }
}

.app-container {
  // border-radius: 8px;
  // padding: 10px;
  background-color: #272f38;
  // min-height: calc(100vh - 120px);
  // display: flex;
  // flex-direction: column;

  padding: 10px;
  height: calc(100vh - 123px);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.resource-container {
  display: flex;

  flex: 1;
  justify-content: center;
  border-radius: 10px;
  // background: #fff;
  box-shadow: -4px 6px 4px 0 rgba(255, 255, 255, 0.25) inset,
    4px -4px 4px 0 rgba(0, 0, 0, 0.25) inset, -4px -4px 10px 0 rgba(59, 68, 81, 0.5),
    6px 6px 10px 0 rgba(0, 0, 0, 0.5);
  overflow: auto;
  &::-webkit-scrollbar {
    display: none; /* 隐藏滚动条 */
    width: 0 !important; /* 确保没有滚动条宽度 */
  }

  /* 隐藏 Firefox 浏览器的滚动条 */
  scrollbar-width: none; /* Firefox */

  /* 隐藏 IE/Edge 浏览器的滚动条 */
  -ms-overflow-style: none; /* IE and Edge */

  // background-color: #3f444d;
  // border-radius: 5px;
  // box-shadow: -4px 6px 4px 0 rgba(255, 255, 255, 0.25) inset,
  //   4px -4px 4px 0 rgba(0, 0, 0, 0.25) inset,
  //   -4px -4px 10px 0 rgba(59, 68, 81, 0.5), 6px 6px 10px 0 rgba(0, 0, 0, 0.5);
  .form {
    margin-top: 26px !important;
    margin-bottom: 50px !important;
  }
}
:deep(.el-input__inner) {
  color: #333 !important;
}
:deep(.cover) {
  font-family: "宋体", SimSun, sans-serif !important;
  // position: relative;
  margin: 0 auto;

  // height: 100%;
  background-color: #fff;
  border-radius: 4px;
  // color: #333;
  color: #272f38;
  display: flex;
  justify-content: center;
  flex-direction: column;
  .cover-title {
    color: #272f38;

    letter-spacing: 20px;
    text-align: center;

    font-size: 30px;
    font-style: normal;
    font-weight: 900;
    line-height: normal;
  }
  .cover-title0 {
    color: #272f38;
    letter-spacing: 1px;

    text-align: center;

    font-size: 25px;
    font-style: normal;
    font-weight: 900;
    line-height: normal;
  }
  .cover-title1 {
    color: #272f38;
    text-align: center;

    font-size: 26px;
    letter-spacing: 20px;
    font-style: normal;
    font-weight: 900;
    line-height: normal;
  }
  .cover-title1 {
    color: #272f38;
    text-align: center;

    font-size: 26px;
    letter-spacing: 20px;
    font-style: normal;
    font-weight: 900;
    line-height: normal;
  }
  h2,
  h3 {
    text-align: center;
    margin: 10px;
  }
  p {
    margin: 10px 0px;
    text-align: center;
  }
  .el-form {
    // width: 80%;
    min-width: 500px;
    margin: 10px auto 30px auto;
    margin-top: 60px;
    .el-form-item {
      margin-bottom: 6px;
      // height: 56px;
    }
  }
  .cover-buttom {
    position: absolute;
    left: 0px;
    bottom: 5px;
    width: 100%;
    margin-bottom: 5px;
    text-align: center;
  }
  .cover-table {
    margin: 20px 30px 10px 30px;
    // border-radius: 8px;
    // border: 1px solid rgba(255, 255, 255, 0.4);
    border: 1px solid #000;
    // background:
    //   linear-gradient(
    //     135deg,
    //     rgba(0, 0, 0, 0.4) 4.29%,
    //     rgba(255, 255, 255, 0.4) 95.6%
    //   ),
    //   #ebecf0;
    background-blend-mode: soft-light, normal;
    // box-shadow:
    //   -5px -5px 10px 0 #fafbff,
    //   5px 5px 10px 0 #a6abbd;
    table {
      // width: calc(100% - 80px);
      // margin: 0px 40px;
      // padding: 0 10px;
      width: 100%;
      // border: 1px solid #000000;
      background: #fcfefd;

      tr {
        height: 48px;
        padding: 0 10px;
        border-color: #000;
      }
      // tr:hover {
      //   background-color: #efefef;
      // }
      td {
        width: 5vw;
        text-align: center;
        border-color: #000;
      }
    }
    .table-btn {
      width: 35%;
      height: 34px;
      margin-right: 5px;
      padding: 5px 10px;
      border: none;
      vertical-align: middle;
    }
    .prepared {
      display: flex;
      justify-content: center;
      align-items: center;
      .time {
        display: inline-block;
        width: 90px;
      }
    }

    .el-date-editor {
      width: 90px;

      .el-input__wrapper {
        padding: 0 0 0 5px;
        .el-input__inner {
          font-size: 16px;
          text-align: left;
          font-family: "宋体", SimSun, sans-serif !important;
        }
      }
      .el-input__prefix,
      .el-input__suffix {
        display: none !important;
      }
    }
  }
}
:deep(.el-input--medium .el-input__inner) {
  border: none;
  text-align: center;
}
.andMarket {
  width: 82px;
  position: absolute;
  top: -9px;
  left: 0;
}

// ::v-deep .review-dialog .el-input--medium {
//   border: 1px solid #dcdfe6;
//   border-radius: 4px;
// }

.review_state {
  position: absolute;
  top: 5px;
  right: 5px;
  z-index: 100;
}
:deep(.copy-dialog .el-form-item__label) {
  color: #333;
}
:deep(.copy-dialog .el-input__wrapper) {
  background-color: #fff;
  box-shadow: 0 0 0 1px #dcdfe6 inset;
}
::v-deep .export-file {
  .el-dialog__body {
    display: flex;
    justify-content: space-around;
    align-items: center;
    min-height: 150px;
  }
}
.btn {
  height: 40px;
  width: 130px;
  color: #fff;
  border-radius: 8px;
  padding: 10px 15px;
  background: linear-gradient(0deg, #72727a 0%, #6b6b73 44%, #5d5d64 54%, #48494d 100%);
  box-shadow: 0px 1px 0px 0px rgba(255, 255, 255, 0.5);
  &:hover {
    background: #fec020;
    box-shadow: inset 0px 8px 18px 0px #a55800;
    color: #1c1d21;
  }
}
// :deep(.el-input__wrapper) {
//   // background-color: #ccd4db;
//   // box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
//   //   2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset;
//   background:
//     linear-gradient(
//       318deg,
//       rgba(0, 0, 0, 0.4) 0%,
//       rgba(255, 255, 255, 0.4) 105.18%
//     ),
//     #f0f0f3;
//   background-blend-mode: soft-light, normal;
//   box-shadow:
//     -2.5px -2.5px 5px 0 #fafbff inset,
//     2.5px 2.5px 5px 0 #a6abbd inset;
//   border-color: transparent;
//   border-radius: 8px;
//   height: 36px;
//   // max-height: 56px;
//   // min-height: 30px;
// }
:deep(.el-form-item__label) {
  color: #fff;
  text-align: right;
  font-family: "Alibaba PuHuiTi 3.0";
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  // line-height: 22px; /* 110% */
}

.header-style {
  height: 48px;
  padding: 6px;
  background-color: #3f444d;
  border-radius: 8px;
  box-shadow: -6px -6px 18px 0 rgba(59, 68, 81, 0.75), 4px 4px 18px 0 rgba(0, 0, 0, 0.75);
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
      -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75), 2px 2px 4px 0px rgba(0, 0, 0, 0.75);
    padding: 6px 20px;
    height: 36px;
  }
  .btn-style.disabled {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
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

.button-style {
  margin-left: 10px;
  font-size: 20px;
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

:deep(.el-input__wrapper) {
  background: none;
  box-shadow: none;
}
:deep(.el-input input) {
  text-align: center;
}
:deep(.el-form-item__label) {
  // line-height: 45px !important;
}
.cover_cont {
  width: 80%;
  padding: 10px;
  // border: 1px solid #000;
}

.formData {
  margin: 0 auto;
  margin-top: 50px;
  margin-bottom: 10px;
}
.formList {
  font-family: "宋体", SimSun, sans-serif !important;
  margin-top: 10px;
  display: flex;
}
.formList_name {
  width: 200px;
}

.form_list {
  width: 240px;
  padding: 0px 0px 3px 0px;
  border-bottom: 1px solid #000;
  text-align: center;
}

.userList {
  display: flex;
  width: 100%;
  flex-wrap: wrap;
}
.userList > div {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 23%;
  border: 2px solid;
  margin-right: 2%;
  padding: 5px 0px !important;
  border-radius: 10px;
  margin-bottom: 10px;
  cursor: pointer;
}
.userImg {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  overflow: hidden;
  background: #fff;

  margin-bottom: 5px;
  img {
    width: 100%;
    height: 100%;
  }
}
.userText {
  text-align: center;
}
.submitBtn {
  background-color: #3f444d;
  border-color: transparent;
  color: #ffffff;
  margin-right: 8px;
  border-radius: 8px;
  box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
    -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75), 2px 2px 4px 0px rgba(0, 0, 0, 0.75);
  padding: 9px 30px;
  height: 36px;
  font-size: 14px;

  &:hover:not(.is-disabled) {
    background-color: #4a4f58;
    border-color: transparent;
    color: #ffffff;
  }

  &:active:not(.is-disabled) {
    background-color: #333a44;
    box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.15) inset,
      -1px -1px 4px 0px rgba(59, 68, 81, 0.5), 1px 1px 2px 0px rgba(0, 0, 0, 0.5);
  }

  &.is-disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
}

.btnList {
  display: flex;
  justify-content: center;
}

.selectUser {
  border: 2px solid #7ccfff !important;
  background: yellow !important;
  color: #333;
}
</style>
