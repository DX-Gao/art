<template>
  <div class="container">
    <input
      ref="addImageInputRef"
      type="file"
      accept="image/png,image/jpeg,image/jpg,image/webp"
      style="display: none"
      @change="handleAddImageFileChange"
    />
    <PageHeader
      ref="pageHeaderRef"
      :showSearchBox="false"
      :showAddIcon="false"
      :showDeleteIcon="false"
      :showFileIcon="false"
      :showSearchIcon="false"
      :showRefreshIcon="false"
      :showImport="false"
      :showExport="false"
      :showPrint="false"
      @icon-click="handleIconClick"
      class="custom-header welded-overview-header"
    >
      <!-- 使用插槽添加自定义按钮 -->
      <template #left-button>
        <!-- 新增 - 仅编辑状态显示 -->
        <div
          v-if="showEditButtons"
          class="icon-item"
          :class="{ active: activeIcon === 'add' }"
          @click="handleIconClick('add')"
          title="新增"
        >
          <img
            :src="activeIcon === 'add' ? addActivIcon : addIcon"
            alt="新增"
            title="新增"
          />
        </div>

        <!-- 保存 - 仅编辑状态显示 -->
        <div
          v-if="showEditButtons"
          class="icon-item"
          :class="{ active: activeIcon === 'save' }"
          @click="handleIconClick('save')"
          title="保存"
        >
          <img
            :src="activeIcon === 'save' ? fileActivIcon : fileIcon"
            alt="保存"
            title="保存"
          />
        </div>

        <!-- 提交 - 仅最新版本显示 -->
        <div
          v-if="showEditButtons"
          class="icon-item"
          :class="{ active: activeIcon === 'submit' }"
          @click="handleIconClick('submit')"
          title="提交"
        >
          <img src="@/assets/left_icons/approval.svg" alt="Add" title="提交" />

          <!-- <img
            :src="activeIcon === 'submit' ? upgradeIcon : upgradeIcon"
            alt="提交"
            title="提交"
          /> -->
        </div>

        <!-- 审核 - 仅待审核人显示 -->
        <div
          v-if="showReviewButtons"
          class="icon-item"
          :class="{ active: activeIcon === 'review' }"
          @click="handleIconClick('review')"
          title="审核"
        >
          <img
            :src="activeIcon === 'review' ? approvalActivIcon : approvalIcon"
            alt="审核"
            title="审核"
          />
        </div>

        <!-- 批准 - 仅待审核人显示 -->
        <!-- <div
          v-if="showReviewButtons"
          class="icon-item"
          :class="{ active: activeIcon === 'approve' }"
          @click="handleIconClick('approve')"
          title="批准"
        >
          <img
            :src="activeIcon === 'approve' ? approvalActivIcon : approvalIcon"
            alt="批准"
            title="批准"
          />
        </div> -->

        <!-- 驳回 - 仅待审核人显示 -->
        <div
          v-if="showReviewButtons"
          class="icon-item"
          :class="{ active: activeIcon === 'reject' }"
          @click="handleIconClick('reject')"
          title="驳回"
        >
          <img
            :src="activeIcon === 'reject' ? rejectIcon : rejectIcon"
            alt="驳回"
            title="驳回"
          />
        </div>

        <!-- 升版 - 根据权限显示 -->
        <div
          v-if="showUpgradeButton"
          class="icon-item"
          :class="{ active: activeIcon === 'upgrade' }"
          @click="handleIconClick('upgrade')"
          title="升版"
        >
          <img
            :src="activeIcon === 'upgrade' ? upgradeIcon : upgradeIcon"
            alt="升版"
            title="升版"
          />
        </div>

        <!-- 删除 - 根据权限显示 -->
        <!-- <div
          v-if="showEditButtons"
          class="icon-item"
          :class="{ active: activeIcon === 'delete' }"
          @click="handleIconClick('delete')"
          title="删除"
        >
          <img
            :src="activeIcon === 'delete' ? deleteActivIcon : deleteIcon"
            alt="删除"
            title="删除"
          />
        </div> -->

        <!-- 导出 - 根据权限显示 -->
        <!-- v-if="showExportButton" -->
        <div
          class="icon-item"
          :class="{ active: activeIcon === 'export' }"
          @click="handleIconClick('export')"
          title="导出"
        >
          <img
            :src="activeIcon === 'export' ? exportActivIcon : exportIcon"
            alt="导出"
            title="导出"
          />
        </div>

        <!-- 打印 - 根据权限显示 -->
        <div
          v-if="showPrintButton"
          class="icon-item"
          :class="{ active: activeIcon === 'print' }"
          @click="handleIconClick('print')"
          title="打印"
        >
          <img
            :src="activeIcon === 'print' ? printActivIcon : printIcon"
            alt="打印"
            title="打印"
          />
        </div>

        <!-- 刷新 - 始终显示 -->
        <div
          v-if="showRefreshButton"
          class="icon-item"
          :class="{ active: activeIcon === 'refresh' }"
          @click="handleIconClick('refresh')"
          title="刷新"
        >
          <img
            :src="activeIcon === 'refresh' ? refreshActivIcon : refreshIcon"
            alt="刷新"
            title="刷新"
          />
        </div>
      </template>
    </PageHeader>

    <!-- 主内容区域 -->
    <div class="main-content">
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

      <div v-if="activeTab === '0'" class="welded-splice">
        <div class="node-diagram-wrapper">
          <!-- 左侧图纸区域 -->
          <div class="diagram-left-section">
            <div class="diagram-inner-container">
              <!-- 主图展示区 -->
              <div
                class="main-image-display"
                :class="{ 'thumbnail-expanded': showStats }"
              >
                <!-- 左侧切换按钮 -->
                <div
                  class="main-nav-button left"
                  @click="switchMainImage('prev')"
                  v-if="fits.length > 1"
                >
                  <el-icon><ArrowLeft /></el-icon>
                </div>

                <!-- 有图片时显示图片 -->

                <el-image
                  v-if="fits.length > 0 && fits[activeImageIndex]?.picUrl"
                  :src="toDisplayImageUrl(fits[activeImageIndex]?.picUrl)"
                  class="main-image"
                  fit="contain"
                  @dblclick="openImageInNewTab"
                />

                <!-- 无图片时显示空状态 -->
                <div v-else class="main-image-empty">
                  <el-icon class="empty-icon"><Picture /></el-icon>
                  <p class="empty-text">暂无图片</p>
                  <p class="empty-hint">请点击下方添加图片按钮上传图片</p>
                </div>

                <!-- 右侧切换按钮 -->
                <div
                  class="main-nav-button right"
                  @click="switchMainImage('next')"
                  v-if="fits.length > 1"
                >
                  <el-icon><ArrowRight /></el-icon>
                </div>
              </div>

              <!-- 小图片导航区 -->
              <div class="thumbnail-section" :class="{ expanded: showStats }">
                <div class="thumbnail-header">
                  <div class="toggle-header" @click="toggleStats">
                    <el-icon class="toggle-icon" :class="{ rotated: !showStats }">
                      <ArrowDown />
                    </el-icon>
                  </div>
                </div>

                <div v-if="showStats" class="thumbnail-navigation">
                  <!-- 左侧切换按钮 -->
                  <div class="nav-button left" @click="scrollThumbnails('left')">
                    <el-icon><ArrowLeft /></el-icon>
                  </div>

                  <!-- 小图片容器 -->
                  <div
                    class="thumbnail-container"
                    ref="thumbnailContainer"
                    v-loading="imageLoading"
                    element-loading-text="加载中..."
                    element-loading-background="rgba(0, 0, 0, 0.8)"
                  >
                    <div
                      v-for="(fit, index) in fits"
                      :key="fit.glId"
                      class="thumbnail-item"
                      :class="{
                        active: activeImageIndex === index && !fit.isPlaceholder,
                        'placeholder-item': fit.isPlaceholder,
                        'active-placeholder':
                          fit.isPlaceholder && activeImageIndex === index,
                        'no-drag': !canDragSort,
                      }"
                      @click="
                        fit.isPlaceholder
                          ? setActivePlaceholder(index)
                          : changeImg(fit, index)
                      "
                      @contextmenu.prevent="
                        fit.isPlaceholder && canEdit
                          ? removePlaceholder(index)
                          : canDeleteImage
                          ? handleRightClick(fit, index, $event)
                          : null
                      "
                    >
                      <!-- 正常图片 -->
                      <template v-if="!fit.isPlaceholder">
                        <el-image
                          :src="toDisplayImageUrl(fit.picUrl)"
                          class="thumbnail-image"
                        />
                        <!-- 删除图标（右键点击时显示） - 仅最新版本显示 -->
                        <div
                          v-if="canDeleteImage && rightClickedIndex === index"
                          class="delete-overlay"
                        >
                          <el-icon class="delete-icon"><Delete /></el-icon>
                        </div>
                      </template>

                      <!-- 占位图片 -->
                      <template v-else>
                        <image-upload
                          v-if="!fit.imageUrl"
                          v-model="fit.picUrl"
                          class="placeholder-uploader"
                          :limit="1"
                          :fileSize="2"
                          :fileType="['png', 'jpg', 'jpeg']"
                          :isShowTip="false"
                          listType="edit"
                          pathName="nationalStandard/zt"
                          @update:modelValue="handlePlaceholderUpload($event, index)"
                        />
                        <el-image v-else :src="fit.imageUrl" class="thumbnail-image" />
                        <!-- 上传中状态 -->
                        <div v-if="fit.uploading" class="uploading-overlay">
                          <el-icon class="is-loading"><Loading /></el-icon>
                          <span>上传中...</span>
                        </div>
                      </template>
                    </div>

                    <!-- 图片上传区域 - 仅最新版本显示 -->
                    <div
                      v-if="showUploadArea"
                      class="thumbnail-upload-item"
                      :class="{ 'is-active': isUploadAreaActive }"
                      @click="activateUploadArea"
                    >
                      <div class="upload-trigger">
                        <el-icon class="upload-icon"><Plus /></el-icon>
                        <span class="upload-hint">点击添加图片</span>
                      </div>
                    </div>
                  </div>

                  <!-- 右侧切换按钮 -->
                  <div class="nav-button right" @click="scrollThumbnails('right')">
                    <el-icon><ArrowRight /></el-icon>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 右侧表单区域 -->
          <div class="diagram-right-section">
            <!-- 上部：焊接接头图表单 -->
            <div class="form-upper-section">
              <div class="form-title">焊接接头图</div>
              <el-form
                ref="noticeRef"
                :model="formData"
                :rules="rules"
                label-width="100px"
                class="welding-form"
              >
                <el-row>
                  <el-col :span="24">
                    <el-form-item label="项目编号:" prop="projectNo">
                      <el-input
                        v-model="formData.projectNo"
                        placeholder="请输入项目编号"
                        disabled
                      />
                    </el-form-item>
                  </el-col>
                  <el-col :span="24">
                    <el-form-item label="项目名称:" prop="projectName">
                      <el-input
                        v-model="formData.projectName"
                        placeholder="请输入项目名称"
                        disabled
                      />
                    </el-form-item>
                  </el-col>
                  <el-col :span="24">
                    <el-form-item label="产品图号:" prop="productDrawingNo">
                      <el-input
                        v-model="formData.productDrawingNo"
                        placeholder="请输入产品图号"
                        disabled
                      />
                    </el-form-item>
                  </el-col>
                  <el-col :span="24">
                    <el-form-item label="版本:" prop="version">
                      <el-input
                        v-model="formData.version"
                        placeholder="请输入版本"
                        disabled
                      />
                    </el-form-item>
                  </el-col>
                  <el-col :span="24">
                    <el-form-item label="产品编号:" prop="productNo">
                      <el-input
                        v-model="formData.productNo"
                        placeholder="请输入产品编号"
                        disabled
                      />
                    </el-form-item>
                  </el-col>
                  <el-col :span="24">
                    <el-form-item label="产品名称:" prop="productName">
                      <el-input
                        v-model="formData.productName"
                        placeholder="请输入产品名称"
                        disabled
                      />
                    </el-form-item>
                  </el-col>
                  <el-col :span="24">
                    <el-form-item label="状态:" prop="status">
                      <el-input :value="statusText" placeholder="状态" disabled />
                    </el-form-item>
                  </el-col>
                  <!-- 隐藏的字段：id、lh、pendingReviewer -->
                  <el-col :span="24" style="display: none">
                    <el-form-item label="项目ID:" prop="projectId">
                      <el-input v-model="formData.projectId" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="24" style="display: none">
                    <el-form-item label="令号:" prop="lh">
                      <el-input v-model="formData.lh" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="24" style="display: none">
                    <el-form-item label="待审核人:" prop="pendingReviewer">
                      <el-input v-model="formData.pendingReviewer" />
                    </el-form-item>
                  </el-col>
                </el-row>
              </el-form>
            </div>

            <!-- 下部：总图版本制审批信息区 -->
            <div class="version-approval-section">
              <!-- 版本信息展示区 -->
              <div class="version-info-display">
                <div class="version-number">
                  <span class="version-label">当前版</span>
                  <span class="version-value">{{ currentVersion.version }}</span>
                </div>
                <div class="approval-list">
                  <div
                    v-for="(approval, index) in currentVersion.approvals"
                    :key="index"
                    class="approval-item"
                  >
                    <span class="approval-name">{{ approval.name }}</span>
                    <span class="approval-role">{{ approval.role }}</span>
                    <span class="approval-date">{{ approval.date }}</span>
                  </div>
                </div>
              </div>

              <!-- 版本选择区 -->
              <div class="version-selector">
                <!-- 左侧箭头按钮 -->
                <div class="version-nav-button left" @click="scrollVersions('left')">
                  <el-icon><ArrowLeft /></el-icon>
                </div>

                <!-- 版本列表容器 -->
                <div class="version-list-container" ref="versionListContainer">
                  <div
                    v-for="version in versions"
                    :key="version.id"
                    class="version-item"
                    :class="{ active: currentVersion.id === version.id }"
                    @click="selectVersion(version)"
                  >
                    {{ version.version }}
                  </div>
                </div>

                <!-- 右侧箭头按钮 -->
                <div class="version-nav-button right" @click="scrollVersions('right')">
                  <el-icon><ArrowRight /></el-icon>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-if="activeTab === '1'">
        <div ref="sortableContainer" class="sortable-wrapper">
          <div
            v-for="(fit, index) in fitss"
            :key="index"
            class="image-list sortable-item mb10"
            style="width: 19%"
          >
            <el-image
              :src="toDisplayImageUrl(fit.picUrl)"
              style="width: 100%; height: 90%"
              @click="val => changeImg(fit, index)"
            />
            <div>{{ fit.name }}</div>
          </div>
        </div>
      </div>

      <div v-if="activeTab === '2'">
        <!-- 自定义表格 -->
        <div class="table-container" ref="tableContainerRef" @scroll="handleTableScroll">
          <!--国标-->
          <CustomTable
            ref="customTableRef"
            :data="tableData"
            :columns="columns"
            :loading="loading"
            table-key="welderInfomation"
            height="100%"
            :showSelection="false"
            :showSearchIcons="false"
            :showTotalCount="false"
            :showSelectionColumn="true"
            @selection-change="handleSelectionChange"
            @column-change="handleColumnChange"
            @row-click="handleRowClick"
            @cell-update="handleCellUpdate"
            @sort-change="handleSortChange"
          >
            <!-- 自定义操作列 -->
            <template #action="{ row }">
              <button
                v-if="row.roleId !== 1"
                class="action-button assign-button"
                @click.stop="handleAssignUser(row)"
              >
                {{ $t("role.assignUser") }}
              </button>
            </template>
          </CustomTable>
          <!-- 底部加载中状态 -->
          <div class="loading-more" v-show="isLoading">
            <span class="loading-icon"></span>
            <span>{{ $t("common.loading") }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 进度条 -->
    <ProgressBar ref="progressBarRef" />

    <!-- 选择审核人弹窗 -->
    <el-dialog
      title="选择审核人"
      v-model="selectUserVisible"
      width="800px"
      top="5vh"
      append-to-body
      class="user-select-dialog"
    >
      <el-form
        :model="userQueryParams"
        ref="userQueryRef"
        :inline="true"
        class="user-search-form"
      >
        <el-form-item label="用户名称" prop="userName">
          <el-input
            v-model="userQueryParams.userName"
            placeholder="请输入用户名称"
            clearable
            style="width: 180px"
            @keyup.enter="handleUserQuery"
          />
        </el-form-item>
        <!-- <el-form-item label="手机号码" prop="phonenumber">
          <el-input
            v-model="userQueryParams.phonenumber"
            placeholder="请输入手机号码"
            clearable
            style="width: 180px"
            @keyup.enter="handleUserQuery"
          />
        </el-form-item> -->
        <el-form-item>
          <el-button type="primary" icon="Search" @click="handleUserQuery"
            >搜索</el-button
          >
          <el-button icon="Refresh" @click="resetUserQuery">重置</el-button>
        </el-form-item>
      </el-form>
      <el-row>
        <el-table
          @row-click="clickUserRow"
          ref="userTableRef"
          :data="userList"
          height="260px"
          class="user-table"
          highlight-current-row
        >
          <el-table-column type="index" width="55" label="序号"></el-table-column>
          <el-table-column
            label="用户名称"
            prop="userName"
            :show-overflow-tooltip="true"
          />
          <el-table-column
            label="用户昵称"
            prop="nickName"
            :show-overflow-tooltip="true"
          />
          <el-table-column
            label="部门"
            prop="deptName"
            :show-overflow-tooltip="true"
          />
          <!-- <el-table-column
            label="手机号码"
            prop="phonenumber"
            :show-overflow-tooltip="true"
          /> -->
          <el-table-column label="选择" width="80" align="center">
            <template #default="{ row }">
              <el-radio
                :model-value="selectedUser?.userId"
                :label="row.userId"
                @change="selectUserRow(row)"
              >
                <span></span>
              </el-radio>
            </template>
          </el-table-column>
        </el-table>
        <pagination
          v-show="userTotal > 0"
          :total="userTotal"
          v-model:page="userQueryParams.pageNum"
          v-model:limit="userQueryParams.pageSize"
          @pagination="getUserList"
        />
      </el-row>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="handleSelectUser">确 定</el-button>
          <el-button @click="selectUserVisible = false">取 消</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup name="nationalStandard">
import { ElMessage, ElMessageBox, ElLoading } from "element-plus"
import { saveAs } from "file-saver"
import { getProjectLH } from "@/layout/components/Sidebar/projectRouteSync.js"
import { GYHJXM006_G14_get } from "@/api/GYHJXM006"
import {
  listNotice,
  getNotice,
  delNotice,
  addNotice,
  updateNotice,
} from "@/api/system/notice"
import { listUser,GYHJXM003_G15_get } from "@/api/system/user"
import {
  GYHJXM003_G01,
  GYHJXM003_G02,
  GYHJXM003_G03,
  GYHJXM003_G06,
  GYHJXM003_G07,
  GYHJXM003_G08,
  GYHJXM003_G09,
  GYHJXM003_G10,
  GYHJXM003_G11,
  GYHJXM003_G12,
  GYHJXM003_G16_post,
  GYHJXM003_G17_post,
} from "@/api/gyhjxm003s/index"
import PageHeader from "@/components/PageHeader"
import request from "@/utils/request"
import { resolveFileUrl } from "@/utils/fileUrl"
// 引入进度条组件
import ProgressBar from "@/components/ProgressBar/index.vue"
// 引入自定义表格组件
// import CustomTable from "@/components/CustomTable/index.vue";
import CustomTable from "@/components/CustomTableE/index.vue"
import CustomTableE from "@/views/taskExecution/reportingWorkInspection/CustomTable.vue"
import Sortable from "sortablejs"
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

// 导入按钮图标
import addIcon from "@/assets/left_icons/add.svg"
import addActivIcon from "@/assets/left_icons/add_activ.svg"
import fileIcon from "@/assets/left_icons/file.svg"
import fileActivIcon from "@/assets/left_icons/file_activ.svg"
import deleteIcon from "@/assets/left_icons/delete.svg"
import deleteActivIcon from "@/assets/left_icons/delete_activ.svg"
import exportIcon from "@/assets/header_icons/export.svg"
import exportActivIcon from "@/assets/header_icons/export_activ.svg"
import importIcon from "@/assets/header_icons/import.svg"
import importActivIcon from "@/assets/header_icons/import_activ.svg"
import upgradeIcon from "@/assets/left_icons/upgrade.svg"
import approvalIcon from "@/assets/header_icons/approval.svg"
import approvalActivIcon from "@/assets/header_icons/approval_activ.svg"
import printIcon from "@/assets/header_icons/print.svg"
import printActivIcon from "@/assets/header_icons/print_activ.svg"
import refreshIcon from "@/assets/header_icons/refresh.svg"
import refreshActivIcon from "@/assets/header_icons/refresh_activ.svg"
import rejectIcon from "@/assets/left_icons/reject.svg"

import useUserStore from "@/store/modules/user"
const userStore = useUserStore()
import { useRoute } from "vue-router"
const route = useRoute()
const progressBarRef = ref(null);

const { proxy } = getCurrentInstance()
const { sys_notice_status, sys_notice_type } = proxy.useDict(
  "sys_notice_status",
  "sys_notice_type",
)
// 当前搜索文本
const currentSearchText = ref("")
import { useI18n } from "vue-i18n"
import {
  ref,
  reactive,
  computed,
  nextTick,
  onMounted,
  onUnmounted,
  getCurrentInstance,
} from "vue"
const { t } = useI18n()

const noticeList = ref([])
const open = ref(false)
const loading = ref(false)
// 导出期间阻止重复请求，避免重复下载同一版本。
const isExporting = ref(false)
const showSearch = ref(true)
const ids = ref([])
const single = ref(true)
const multiple = ref(true)
const total = ref(0)
const title = ref("")

// 组件引用
const pageHeaderRef = ref(null)
const progressBar = ref(null)
const customTableRef = ref(null)
const editFormRef = ref(null)
const menuRef = ref(null)
const dataRef = ref(null)
const deptRef = ref(null)
const columnRef = ref(null)

const roleDetail = ref(null)
const roleDetailLoading = ref(false)
const currentRoleId = ref(null)
const selectedRows = ref([])
const currentRowIndex = ref(-1)
const isLoading = ref(false)
const imageLoading = ref(false) // 图片操作加载状态
const hasMoreData = ref(true)

// 当前登录用户信息（模拟数据，实际应从 store 或 session 获取）
const currentUser = ref({
  userId: userStore.id, // 用户ID
  userName: userStore.name, // 用户名
  nickName: userStore.nickName, // 昵称
})
const menuExpand = ref(false) // 角色展开
const menuNodeAll = ref(false) // 角色全选
const dataExpand = ref(false) // 数据展开
const dataNodeAll = ref(false) // 数据全选
const columnExpand = ref(false) // 列展开
const columnNodeAll = ref(false) // 列全选
const deptExpand = ref(false)
const deptNodeAll = ref(false)
const openDataScope = ref(false)

// 选择审核人相关变量
const selectUserVisible = ref(false)
const userList = ref([])
const userTotal = ref(0)
const selectedUser = ref(null) // 改为单个用户对象
const userTableRef = ref(null)
const userQueryParams = reactive({
  pageNum: 1,
  pageSize: 10,
  userName: undefined,
  phonenumber: undefined,
})

// ==================== 数据对象定义 ====================

const fits = reactive([])

const fitss = ref([
  { glId: 1, picUrl: f11, name: "D01" },
  { glId: 2, picUrl: f12, name: "D02" },
  { glId: 3, picUrl: f13, name: "D03" },
  { glId: 4, picUrl: f14, name: "D04" },
  { glId: 5, picUrl: f15, name: "D05" },
  { glId: 6, picUrl: f16, name: "D06" },
  { glId: 7, picUrl: f17, name: "D07" },
  { glId: 8, picUrl: f18, name: "D08" },
  { glId: 9, picUrl: f19, name: "D09" },
  { glId: 10, picUrl: f20, name: "D10" },
  { glId: 11, picUrl: f21, name: "D11" },
  { glId: 12, picUrl: f22, name: "D12" },
  { glId: 13, picUrl: f23, name: "D13" },
  { glId: 14, picUrl: f24, name: "D14" },
  { glId: 15, picUrl: f25, name: "D15" },
])

const emit = defineEmits(["changeActiveTab","setOpen","setClose"])
const versions = ref([])

/**
 * currentVersion - 当前选中的版本
 * 数据格式：VersionObject（结构同 versions 数组中的元素）
 *
 * 默认值：
 * {
 *   id: '',
 *   name: '',
 *   lh: '',
 *   approvals: [],
 *   images: []  // 注意：currentVersion 额外包含 images 字段（当前版本的图片列表）
 * }
 */
const currentVersion = ref({
  id: "",
  name: "",
  lh: "",
  approvals: [],
  images: [],
})

// 版本列表容器引用
const versionListContainer = ref(null)

// ==================== 权限控制相关 ====================
// 判断当前选中的版本是否为最新版本
// 最新版本：versions数组的第一个元素（索引为0）
// 历史版本：versions数组的其他元素（索引大于0）
const isLatestVersion = computed(() => {
  if (!currentVersion.value || !versions.value || versions.value.length === 0) {
    return true // 默认为最新版本
  }
  // 通过比较版本ID判断是否为最新版本
  return currentVersion.value.id === versions.value[0].id
})

// 是否允许编辑操作（基于版本状态）
// 最新版本：允许所有编辑操作
// 历史版本：禁止所有编辑操作
const canEdit = computed(() => isLatestVersion.value)

// ==================== 按钮权限控制 ====================
// 按钮权限控制逻辑：
// 1. status==0 且 editor为空：所有人显示 新增、保存、提交、删除、刷新
// 2. status==0 或 status==3 且 editor有值：editor用户显示 新增、保存、提交、删除、刷新
// 3. status==1 且 reviewer为空：
//    - editor用户：只显示刷新
//    - pendingReviewer用户：显示 审核、批准、驳回、刷新
//    - 其他人：只显示刷新
// 4. status==2：
//    - editor或pendingReviewer用户：显示 导出、打印、升版、刷新
//    - 其他人：只显示刷新

// 是否显示编辑相关按钮（新增、保存、提交、删除）
const showEditButtons = computed(() => {
  if (!isLatestVersion.value) return false // 历史版本不显示

  const userId = String(currentUser.value?.userId || "")
  const editor = String(formData.editor || "")
  const status = String(formData.status || "0")

  // 情况1：status==0 且 editor为空，所有人都可以编辑
  if (status === "0" && !editor) {
    return true
  }

  // 情况2：status==0 或 status==3 且 editor有值，只有editor可以编辑
  // userId === editor;
  if ((status === "0" || status === "3") && !editor) {
    return true
  }

  return false
})

// 是否显示审核相关按钮（审核、批准、驳回）
const showReviewButtons = computed(() => {
  if (!isLatestVersion.value) return false // 历史版本不显示

  const userId = String(currentUser.value?.userId || "")
  const reviewer = String(formData.reviewer || "")
  const pendingReviewer = String(formData.pendingReviewer || "")
  const status = String(formData.status || "0")

  // 情况3：status==1 且 reviewer为空，只有pendingReviewer可以审核
  // && pendingReviewer
  if (status === "1" && !reviewer) {
    return true
    // return userId === pendingReviewer;
  }

  return false
})

// 是否显示导出按钮
const showExportButton = computed(() => {
  if (!isLatestVersion.value) return false

  const userId = String(currentUser.value?.userId || "")
  const editor = String(formData.editor || "")
  const pendingReviewer = String(formData.pendingReviewer || "")
  const status = String(formData.status || "0")

  // 情况4：status==2，editor或pendingReviewer可以导出
  if (status === "2") {
    return userId === editor || userId === pendingReviewer
  }

  return false
})

// 是否显示打印按钮
const showPrintButton = computed(() => {
  if (!isLatestVersion.value) return false

  const userId = String(currentUser.value?.userId || "")
  const editor = String(formData.editor || "")
  const pendingReviewer = String(formData.pendingReviewer || "")
  const status = String(formData.status || "0")

  // 情况4：status==2，editor或pendingReviewer可以打印
  if (status === "2") {
    return userId === editor || userId === pendingReviewer
  }

  return false
})

// 是否显示升版按钮
const showUpgradeButton = computed(() => {
  if (!isLatestVersion.value) return false

  const userId = String(currentUser.value?.userId || "")
  const editor = String(formData.editor || "")
  const pendingReviewer = String(formData.pendingReviewer || "")
  const status = String(formData.status || "0")

  // 情况4：status==2，editor或pendingReviewer可以升版
  // userId === editor || userId === pendingReviewer;
  if (status === "2") {
    return true
  }

  return false
})

// 刷新按钮始终显示（所有情况都可以刷新）
const showRefreshButton = computed(() => true)

// 是否允许拖拽排序（复用编辑按钮逻辑）
const canDragSort = computed(() => showEditButtons.value)

// 是否显示图片上传区域（复用编辑按钮的显示逻辑）
const showUploadArea = computed(() => showEditButtons.value)

// 是否允许删除图片（复用编辑按钮逻辑）
const canDeleteImage = computed(() => showEditButtons.value)

// 状态文本显示（将状态代码转换为中文）
const statusText = computed(() => {
  const statusMap = {
    0: "编辑中",
    1: "已提交待审核",
    2: "审核通过",
    3: "驳回",
  }
  return statusMap[formData.status] || "未知状态"
})
// ==================== 权限控制相关结束 ====================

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
const tableKey = ref("welded")
const loadingMore = ref(false)
const showSearchIcons = ref(false)
const activeTab = ref("0")
const activeIcon = ref("") // 当前激活的图标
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
  emit("changeActiveTab", tab)
  return false
  activeTab.value = tab
  queryParams.value.pageNum = 1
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
  // queryParams: {
  //   pageNum: 1,
  //   pageSize: 500,
  //   searchValue: "",
  // },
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

const formData = reactive({
  projectId: "", // 项目ID
  lh: "", // 令号
  projectNo: "", // 项目编号
  projectName: "", // 项目名称
  productDrawingNo: "", // 产品图号
  version: "", // 版本
  productNo: "", // 产品编号
  productName: "", // 产品名称
  status: "0", // 状态：0-编辑，1-已提交待审核，2-审核通过，3-驳回
  pendingReviewer: "", // 待审核人（用户编码）
  editor: "", // 编辑人（用户编码，隐藏字段）
  reviewer: "", // 审核人（用户编码，隐藏字段）
})

// ==================== 数据对象定义结束 ====================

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

/** 加载焊接接头图表单数据 */
async function loadFormData(v) {
  loading.value = true
  try {
    progressBarRef.value?.start();
    // 模拟项目ID作为查询参数
    const queryParams = {
      projectId: route.query.projectId, //项目令号 // 模拟的项目ID
      LH: route.query.orderNumber, //项目令号
      version: v ? v : "",
    }

    // 1. 获取项目基本信息（包含令号lh）
    const res = await GYHJXM003_G01(queryParams)
    if (res.code == 200) {
      // 直接使用接口返回的data，无论是模拟数据还是真实数据
      Object.assign(formData, res.data)


       formData.version = formData.version || '0'

      // 2. 使用获取到的令号lh，调用GYHJXM003_G02获取版本列表
      if (formData.lh && !v) {
        await loadVersionList(formData)
      }

      // proxy.$modal.msgSuccess("数据加载成功")
      emit('setOpen')
    }
  } catch (error) {
    console.error("加载数据失败:", error)
    proxy.$modal.msgError("数据加载失败")
  } finally {
    loading.value = false
    emit('setClose')
    // progressBarRef.value?.complete();
  }
}

/** 加载版本列表数据 */
async function loadVersionList(row) {
  try {
    let params = {
      LH: row.lh,
      projectId: row.projectId.toString(),
    }
    const res = await GYHJXM003_G02(params)
    if (res.code == 200 && res.data) {
      // 清空现有版本数据
      versions.value = []

      // 使用接口返回的版本列表数据
      // 注意：接口返回的数据已经按版本号从高到低排序
      versions.value = res.data.map(version => ({
        ...version,
        images: [], // 初始化images为空数组，后续通过GYHJXM003_G03获取
      }))

      // 设置当前版本为第一个版本（最新版本）
      if (versions.value.length > 0) {
        currentVersion.value = versions.value[0]
        console.log(versions.value[0], "versions.value[0],versions.value[0]")

        // loadFormData()

        // 加载当前版本的图片列表
        await loadVersionImages(currentVersion.value.id, currentVersion.value.lh)
      } else {
        versions.value.push({
          id: "1",
          name: "1.0版",
          LH: route.query.orderNumber, //项目令号
          version: "0",
          approvals: [
            // 添加"制"记录
          ],
          images: [], // 添加图片列表
        })

        currentVersion.value = versions.value[0]
        // loadFormData()

        // 加载当前版本的图片列表
        // await loadVersionImages(currentVersion.value.id, currentVersion.value.lh);
      }
    }
  } catch (error) {
    console.error("加载版本列表失败:", error)
    proxy.$modal.msgError("加载版本列表失败")
  }
}

/** 图片路径映射对象 - 将API返回的字符串路径映射到导入的图片对象 */
const imagePathMap = {
  "/src/assets/node/5.jpeg": one,
  "/src/assets/node/6.jpeg": two,
  "/src/assets/node/7.jpeg": three,
  "/src/assets/node/8.jpeg": four,
}

/** 将API返回的图片路径转换为实际的图片URL */
const convertImagePath = picUrl => {
  // 如果路径在映射表中，返回对应的导入对象
  if (imagePathMap[picUrl]) {
    return imagePathMap[picUrl]
  }
  // 否则返回原路径（可能是已上传的图片URL）
  return picUrl
}

/** 将上传接口返回的相对路径转换为可预览地址 */
const toDisplayImageUrl = picUrl => {
  if (!picUrl) return ""
  if (imagePathMap[picUrl]) return imagePathMap[picUrl]
  return resolveFileUrl(picUrl)
}

/** 加载指定版本的图片列表 */
async function loadVersionImages(versionId, lh, keepActiveIndex = false) {
  try {
    // 记录当前选中图片的 glId（用于刷新后恢复选中状态）
    const currentGlId =
      keepActiveIndex && fits[activeImageIndex.value]
        ? fits[activeImageIndex.value].glId
        : null

    const res = await GYHJXM003_G03({
      versionId: versionId,
      LH: lh ? lh : route.query.orderNumber,
    })
    if (res.code == 200 && res.data) {
      // 将API返回的图片路径转换为实际的图片URL
      const convertedImages = res.data.map(img => ({
        ...img,
        picUrl: img.picUrl,
        imageUrl: toDisplayImageUrl(img.picUrl),
        isPlaceholder: false,
      }))

      // 找到对应的版本并更新其images
      const versionIndex = versions.value.findIndex(v => v.id === versionId)
      if (versionIndex !== -1) {
        versions.value[versionIndex].images = convertedImages

        // 如果是当前版本，更新fits数组
        if (currentVersion.value.id === versionId) {
          fits.splice(0, fits.length, ...convertedImages)

          // 恢复之前选中的图片
          if (currentGlId) {
            const newIndex = fits.findIndex(f => f.glId === currentGlId)
            activeImageIndex.value = newIndex >= 0 ? newIndex : 0
          } else {
            activeImageIndex.value = 0
          }
        }
      }
    }
  } catch (error) {
    console.error("加载图片列表失败:", error)
    // 图片加载失败不影响主流程，只记录错误
  }
}

/** 统一的刷新当前版本图片列表方法 */
async function refreshCurrentVersionImages(keepActiveIndex = false) {
  imageLoading.value = true
  try {
    await loadVersionImages(
      currentVersion.value.id,
      currentVersion.value.lh,
      keepActiveIndex,
    )
  } finally {
    imageLoading.value = false
  }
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

/** 新增按钮操作 — 打开文件选择器上传图片 */
function handleAdd() {
  if (!canEdit.value) {
    proxy.$modal.msgWarning("不可在历史版本新增图片")
    return
  }

  addImageInputRef.value?.click()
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

// 处理表格选择变化
const handleSelectionChange = selection => {
  console.log("选中行:", selection)
  selectedRows.value = selection
}

/** 提交按钮 */
const submitForm = async () => {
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
const addImageInputRef = ref(null)

// 修改 changeImg 方法 - 只更新索引即可
const changeImg = (fit, index) => {
  activeImageIndex.value = index
}

// 主图左右切换方法
const switchMainImage = direction => {
  if (fits.length === 0) return

  if (direction === "prev") {
    // 向左切换（上一张）
    activeImageIndex.value =
      activeImageIndex.value > 0 ? activeImageIndex.value - 1 : fits.length - 1 // 如果是第一张，跳到最后一张
  } else if (direction === "next") {
    // 向右切换（下一张）
    activeImageIndex.value =
      activeImageIndex.value < fits.length - 1 ? activeImageIndex.value + 1 : 0 // 如果是最后一张，跳到第一张
  }

  // 自动滚动缩略图容器，确保选中的缩略图可见
  nextTick(() => {
    scrollThumbnailIntoView()
  })
}

// 滚动缩略图到可见区域
const scrollThumbnailIntoView = () => {
  if (!thumbnailContainer.value) return

  const container = thumbnailContainer.value
  const thumbnails = container.querySelectorAll(".thumbnail-item")

  if (thumbnails[activeImageIndex.value]) {
    const thumbnail = thumbnails[activeImageIndex.value]
    const containerRect = container.getBoundingClientRect()
    const thumbnailRect = thumbnail.getBoundingClientRect()

    // 如果缩略图不在可见区域内，滚动到可见位置
    if (thumbnailRect.left < containerRect.left) {
      // 缩略图在左侧不可见
      container.scrollBy({
        left: thumbnailRect.left - containerRect.left - 10,
        behavior: "smooth",
      })
    } else if (thumbnailRect.right > containerRect.right) {
      // 缩略图在右侧不可见
      container.scrollBy({
        left: thumbnailRect.right - containerRect.right + 10,
        behavior: "smooth",
      })
    }
  }
}

// 双击主图打开新页签
const openImageInNewTab = () => {
  if (fits[activeImageIndex.value]?.picUrl) {
    window.open(toDisplayImageUrl(fits[activeImageIndex.value].picUrl), "_blank")
  }
}

// 版本选择方法 - 实现三重联动和权限控制
const selectVersion = async version => {
  loadFormData(version.version)
  // 1. 更新当前版本（联动版本信息区）
  currentVersion.value = version

  // 2. 如果该版本的图片列表为空，则加载图片
  // if (!version.images || version.images.length === 0) {
  await loadVersionImages(version.id, version.lh)
  // } else {
  //   // 3. 更新左侧缩略图列表（联动缩略图区）
  //   fits.splice(0, fits.length, ...version.images);
  // }

  // 4. 自动选择第一张缩略图并更新主图（联动主图区）
  activeImageIndex.value = 0

  // 5. 根据版本状态重新初始化拖拽排序
  // 最新版本：启用拖拽排序
  // 历史版本：禁用拖拽排序
  nextTick(() => {
    initSortable()
  })
}

// 添加缩略图容器引用
const thumbnailContainer = ref(null)

// 占位图片列表（已废弃，现在直接在fits中标记）
// const placeholderImages = ref([]);

// 当前激活的占位图片索引（现在指向fits数组中的索引）
const activePlaceholderIndex = ref(-1)

// 上传区域是否激活
const isUploadAreaActive = ref(false)

// 右键点击的图片索引
const rightClickedIndex = ref(-1)

// 右键点击计数器
let rightClickCount = 0
let rightClickTimer = null

// Sortable 实例
let sortableInstance = null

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

// 添加滚动版本列表的方法
const scrollVersions = direction => {
  if (!versionListContainer.value) return

  const container = versionListContainer.value
  const scrollAmount = 200 // 每次滚动的距离

  if (direction === "left") {
    container.scrollBy({ left: -scrollAmount, behavior: "smooth" })
  } else {
    container.scrollBy({ left: scrollAmount, behavior: "smooth" })
  }
}

// 激活上传区域（点击最后的上传按钮）
const activateUploadArea = () => {
  // 在最后添加一个占位图
  addPlaceholder()
}

// 添加空白占位（在最后）
const addPlaceholder = (options = {}) => {
  const { showPasteHint = true } = options
  const realImageCount = fits.filter(f => !f.isPlaceholder).length

  const newPlaceholder = {
    glId: Date.now(),
    lh: currentVersion.value.lh,
    picUrl: null,
    imageUrl: null,
    uploading: false,
    isPlaceholder: true,
    orderBy: realImageCount + 1,
  }

  fits.push(newPlaceholder)
  const insertIndex = fits.length - 1
  activeImageIndex.value = insertIndex
  isUploadAreaActive.value = true

  if (showPasteHint) {
    proxy.$modal.msgSuccess("占位区已添加，请在页面内按 Ctrl+V 粘贴图片")
  }

  return insertIndex
}

// 在指定索引后添加空白占位
const addPlaceholderAfterIndex = (index, options = {}) => {
  const { showPasteHint = true } = options
  const currentOrderBy = fits[index].orderBy

  const newPlaceholder = {
    glId: Date.now(),
    lh: currentVersion.value.lh,
    picUrl: null,
    imageUrl: null,
    uploading: false,
    isPlaceholder: true,
    orderBy: currentOrderBy + 1,
  }

  fits.splice(index + 1, 0, newPlaceholder)

  let orderByCounter = currentOrderBy + 2
  for (let i = index + 2; i < fits.length; i++) {
    if (!fits[i].isPlaceholder) {
      fits[i].orderBy = orderByCounter
      orderByCounter++
    }
  }

  const insertIndex = index + 1
  activeImageIndex.value = insertIndex
  isUploadAreaActive.value = true

  if (showPasteHint) {
    proxy.$modal.msgSuccess(
      `占位区已添加在第 ${index + 1} 张图片后，请在页面内按 Ctrl+V 粘贴图片`,
    )
  }

  return insertIndex
}

// 设置激活的占位图片
const setActivePlaceholder = index => {
  const item = fits[index]
  if (!item || !item.isPlaceholder) return

  activeImageIndex.value = index
  isUploadAreaActive.value = true

  if (!item.imageUrl) {
    proxy.$message.msgInfo("已选中占位区，请按 Ctrl+V 粘贴图片")
  }
}

// 移除占位图片（右键删除）
const removePlaceholder = index => {
  const item = fits[index]
  if (!item || !item.isPlaceholder) return

  proxy.$modal
    .confirm("确定要删除这个占位区吗？")
    .then(() => {
      const removedOrderBy = item.orderBy
      fits.splice(index, 1)

      // 重新计算后续非占位图的orderBy值
      // 所有orderBy大于被删除项的图片，orderBy值减1
      for (let i = 0; i < fits.length; i++) {
        if (!fits[i].isPlaceholder && fits[i].orderBy > removedOrderBy) {
          fits[i].orderBy = fits[i].orderBy - 1
        }
      }

      if (activeImageIndex.value >= fits.length) {
        activeImageIndex.value = fits.length - 1
      }

      // 检查是否还有占位图
      const hasPlaceholder = fits.some(f => f.isPlaceholder)
      if (!hasPlaceholder) {
        isUploadAreaActive.value = false
      }

      proxy.$message.msgSuccess("占位区已删除")
    })
    .catch(() => {})
}

const finishPlaceholderUpload = (uploadedUrl, index) => {
  const currentItem = fits[index]
  if (!currentItem || !currentItem.isPlaceholder || !uploadedUrl) return

  currentItem.picUrl = uploadedUrl
  currentItem.imageUrl = toDisplayImageUrl(uploadedUrl)
  currentItem.isPlaceholder = false
  currentItem.glId = Date.now()

  if (!fits.some(item => item.isPlaceholder)) {
    isUploadAreaActive.value = false
  }
}

const handlePlaceholderUpload = (uploadedUrl, index) => {
  if (!uploadedUrl) return

  finishPlaceholderUpload(uploadedUrl, index)
  proxy.$modal.msgSuccess("图片已上传，请点击保存按钮保存")
}

const uploadImageFile = async (file, pathName) => {
  const formData = new FormData()
  formData.append("file", file)
  formData.append("pathName", pathName)

  const res = await request({
    url: "/common/upload",
    method: "post",
    data: formData,
    headers: {
      "Content-Type": "multipart/form-data",
      repeatSubmit: false,
    },
  })

  if (res.code !== 200) {
    throw new Error(res.msg || "图片上传失败")
  }

  return res.fileName || res.url || res.newFileName
}

const uploadPastedImage = file => uploadImageFile(file, "logo")

const handleAddImageFileChange = async event => {
  const file = event.target.files?.[0]
  event.target.value = ""
  if (!file) return

  const validFormats = ["image/jpeg", "image/jpg", "image/png", "image/webp"]
  if (!validFormats.includes(file.type)) {
    proxy.$modal.msgError("只支持 JPG、PNG、WebP 格式的图片")
    return
  }

  const isLt2M = file.size / 1024 / 1024 < 2
  if (!isLt2M) {
    proxy.$modal.msgError("图片大小不能超过 2MB")
    return
  }

  let insertIndex
  if (activeImageIndex.value >= 0 && activeImageIndex.value < fits.length) {
    insertIndex = addPlaceholderAfterIndex(activeImageIndex.value, {
      showPasteHint: false,
    })
  } else {
    insertIndex = addPlaceholder({ showPasteHint: false })
  }

  const currentItem = fits[insertIndex]
  currentItem.uploading = true

  try {
    const uploadedUrl = await uploadImageFile(file, "nationalStandard/zt")
    finishPlaceholderUpload(uploadedUrl, insertIndex)
    fits[insertIndex].uploading = false
    proxy.$modal.msgSuccess("图片已上传，请点击保存按钮保存")
  } catch (error) {
    console.error("新增图片上传失败：", error)
    proxy.$modal.msgError(error?.message || "图片上传失败")
    currentItem.uploading = false

    const removedOrderBy = currentItem.orderBy
    fits.splice(insertIndex, 1)

    for (let i = 0; i < fits.length; i++) {
      if (!fits[i].isPlaceholder && fits[i].orderBy > removedOrderBy) {
        fits[i].orderBy = fits[i].orderBy - 1
      }
    }

    if (activeImageIndex.value >= fits.length) {
      activeImageIndex.value = Math.max(fits.length - 1, 0)
    }
    if (!fits.some(item => item.isPlaceholder)) {
      isUploadAreaActive.value = false
    }
  }
}

// 处理粘贴事件（全局监听）
const handleGlobalPaste = async event => {
  // 检查是否有激活的占位区
  if (activeImageIndex.value === -1 || !isUploadAreaActive.value) {
    return
  }

  // 检查当前选中的是否是占位图
  const currentItem = fits[activeImageIndex.value]
  if (!currentItem || !currentItem.isPlaceholder) {
    return
  }

  // 如果当前占位区已经有图片，不处理
  if (currentItem.imageUrl) {
    return
  }

  event.preventDefault()

  const clipboardData = event.clipboardData || window.clipboardData
  const items = clipboardData.items

  if (!items || items.length === 0) {
    proxy.$modal.msgWarning("剪贴板中没有内容")
    return
  }

  // 查找图片项
  let imageFile = null
  for (let i = 0; i < items.length; i++) {
    if (items[i].type.indexOf("image") !== -1) {
      imageFile = items[i].getAsFile()
      break
    }
  }

  if (!imageFile) {
    proxy.$modal.msgWarning("剪贴板中没有图片，请复制图片后再粘贴")
    return
  }

  // 验证图片格式
  const validFormats = ["image/jpeg", "image/jpg", "image/png", "image/webp"]
  if (!validFormats.includes(imageFile.type)) {
    proxy.$modal.msgError("只支持 JPG、PNG、WebP 格式的图片")
    return
  }

  // 验证图片大小（50MB）
  const isLt50M = imageFile.size / 1024 / 1024 < 50
  if (!isLt50M) {
    proxy.$modal.msgError("图片大小不能超过 50MB")
    return
  }

  currentItem.uploading = true

  try {
    const uploadedUrl = await uploadPastedImage(imageFile)
    finishPlaceholderUpload(uploadedUrl, activeImageIndex.value)
    proxy.$modal.msgSuccess("图片已上传，请点击保存按钮保存")
  } catch (error) {
    console.error("粘贴图片上传失败：", error)
    proxy.$modal.msgError(error?.message || "粘贴图片上传失败")
  } finally {
    currentItem.uploading = false
  }
}

// 处理粘贴事件（兼容旧方法，保留以防万一）
const handlePaste = async event => {
  await handleGlobalPaste(event)
}

/** 删除通知按钮操作（旧代码，暂时保留） */
function handleDeleteNotice(row) {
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
  form.value = {
    ...JSON.parse(JSON.stringify(row)),
  }
}

// 处理图标点击
const handleIconClick = icon => {
  // 设置激活状态
  activeIcon.value = icon

  // 500ms后清除激活状态
  setTimeout(() => {
    activeIcon.value = ""
  }, 500)

  // 根据不同的图标执行不同的操作
  switch (icon) {
    case "add":
      handleAdd()
      break
    case "save":
      handleSave()
      break
    case "submit":
      handleSubmit()
      break
    case "review":
      handleReview()
      break
    case "approve":
      handleApprove()
      break
    case "reject":
      handleReject()
      break
    case "upgrade":
      handleUpgrade()
      break
    case "delete":
      handleDelete()
      break
    case "export":
      handleExport()
      break
    case "print":
      handlePrint()
      break
    case "refresh":
      handleRefresh()
      break
    case "delete":
      handleDelete()
      break
    case "file":
      // 兼容旧的file图标，映射到save
      handleSave()
      break
    default:
      console.log("未处理的图标点击:", icon)
  }
}

// 保存操作
const handleSave = async () => {
  // 权限检查：只有最新版本才能保存
  if (!isLatestVersion.value) {
    proxy.$modal.msgWarning("历史版本不允许保存")
    return
  }

  // 图片校验：必须有图片才能保存
  const realImages = fits.filter(item => !item.isPlaceholder)
  if (realImages.length === 0) {
    proxy.$modal.msgWarning("无图片无法保存提交")
    return
  }

  try {
    // 准备图片数据（只包含非占位图）
    const images = realImages.map(item => ({
      glId: item.glId,
      lh: item.lh || currentVersion.value.lh,
      version: item.version || currentVersion.value.id,
      orderBy: item.orderBy,
      picUrl: item.picUrl,
    }))

    // 调用保存接口，只传递必要的字段
    const res = await GYHJXM003_G07({
      projectId: formData.projectId, // 如果是新增，projectId为空；修改时必填
      LH: formData.lh,
      projectNo: formData.projectNo,
      productDrawingNo: formData.productDrawingNo,
      version: formData.version ? formData.version : "0",
      productNo: formData.productNo,
      userId: userStore.id, //操作人ID：userid
      images: images, // 图片数据数组
    })

    if (res.code === 200) {
      // 保存成功后，更新formData中的projectId（新增时后端会生成）
      if (res.data && res.data.projectId) {
        formData.projectId = res.data.projectId
      }

      proxy.$modal.msgSuccess(res.msg || "保存成功")

      // 保存成功后刷新所有数据：
      // 1. 刷新右侧上部表单数据（GYHJXM003_G01）
      // 2. 刷新右侧下部版本列表（GYHJXM003_G02）
      // 3. 刷新左下方图片列表（GYHJXM003_G03）
      await refreshPageData()
    } else {
      proxy.$modal.msgError(res.msg || "保存失败")
    }
  } catch (error) {
    proxy.$modal.msgError("保存失败")
    console.log("保存失败:", error)
  }
}

// 提交操作
const handleSubmit = async () => {
  // 权限检查：必须有projectId（项目已保存）才能提交
  if (!formData.projectId) {
    proxy.$modal.msgWarning("请先保存项目后再提交")
    return
  }

  // 状态检查：只有"编辑"或"驳回"状态才能提交
  if (formData.status !== "0" && formData.status !== "3") {
    proxy.$modal.msgWarning("当前状态不允许提交")
    return
  }
  console.log("提交操作")
  // .log('提交操作');

  // 打开选择审核人弹窗
  selectUserVisible.value = true

  getUserList()
}

// 审核操作
const handleReview = async () => {
  // 权限检查
  if (!showReviewButtons.value) {
    proxy.$modal.msgWarning("您没有审核权限")
    return
  }

  // 状态检查：只有"已提交待审核"状态才能审核
  if (formData.status !== "1") {
    proxy.$modal.msgWarning("当前状态不允许审核")
    return
  }

  proxy.$modal
    .confirm('确定要审核通过吗？审核后状态将变为"审核通过"')
    .then(async () => {
      try {
        const res = await GYHJXM003_G09({
          projectId: formData.projectId,
          LH: formData.lh,
          projectNo: formData.projectNo,
          productDrawingNo: formData.productDrawingNo,
          version: formData.version,
          productNo: formData.productNo,
          userId: currentUser.value.userId,
          userName: currentUser.value.nickName,
        })

        if (res.code === 200) {
          proxy.$modal.msgSuccess("审核成功")
          // 刷新页面数据
          await refreshPageData()
        } else {
          proxy.$modal.msgError(res.msg || "审核失败")
        }
      } catch (error) {
        proxy.$modal.msgError("审核失败")
        console.log("审核失败:", error)
      }
    })
    .catch(() => {})
}

// 批准操作
const handleApprove = async () => {
  // 权限检查
  if (!showReviewButtons.value) {
    proxy.$modal.msgWarning("您没有批准权限")
    return
  }

  // 状态检查：只有"已提交待审核"状态才能批准
  if (formData.status !== "1") {
    proxy.$modal.msgWarning("当前状态不允许批准")
    return
  }

  proxy.$modal
    .confirm('确定要批准吗？批准后状态将变为"审核通过"')
    .then(async () => {
      try {
        const res = await GYHJXM003_G10({
          projectId: formData.projectId,
          LH: formData.lh,
          projectNo: formData.projectNo,
          productDrawingNo: formData.productDrawingNo,
          version: formData.version,
          productNo: formData.productNo,
          userId: currentUser.value.userId,
          userName: currentUser.value.nickName,
        })

        if (res.code === 200) {
          proxy.$modal.msgSuccess("批准成功")
          // 刷新页面数据
          await refreshPageData()
        } else {
          proxy.$modal.msgError(res.msg || "批准失败")
        }
      } catch (error) {
        proxy.$modal.msgError("批准失败")
        console.error("批准失败:", error)
      }
    })
    .catch(() => {})
}

// 驳回操作
const handleReject = async () => {
  // 权限检查
  if (!showReviewButtons.value) {
    proxy.$modal.msgWarning("您没有驳回权限")
    return
  }

  // 状态检查：只有"已提交待审核"状态才能驳回
  if (formData.status !== "1") {
    proxy.$modal.msgWarning("当前状态不允许驳回")
    return
  }

  // 弹出输入框让用户输入驳回原因
  proxy.$modal
    .prompt("请输入驳回原因", "驳回确认", {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      inputPattern: /\S+/,
      inputErrorMessage: "驳回原因不能为空",
    })
    .then(async ({ value }) => {
      try {
        const res = await GYHJXM003_G11({
          projectId: formData.projectId,
          LH: formData.lh,
          projectNo: formData.projectNo,
          productDrawingNo: formData.productDrawingNo,
          version: formData.version,
          productNo: formData.productNo,
          userId: currentUser.value.userId,
          userName: currentUser.value.nickName,
          rejectReason: value,
        })

        if (res.code === 200) {
          proxy.$modal.msgSuccess("驳回成功")
          // 刷新页面数据
          await refreshPageData()
        } else {
          proxy.$modal.msgError(res.msg || "驳回失败11111")
          console.log("驳回失败:111111", error)
        }
      } catch (error) {
        proxy.$modal.msgError("驳回失败")
        console.log("驳回失败:", error)
      }
    })
    .catch(() => {})
}

// 升版操作
const handleUpgrade = async () => {
  try {
    const params = {
      LH: formData.lh,
      version: formData.version,
      userId: userStore.id,
      images: fits,
    }

    const res = await GYHJXM003_G12(params)

    if (res.code === 200) {
      await refreshPageData()
      ElMessage.success("升版成功")
    } else {
      ElMessage.error(res.msg || "升版失败")
    }
  } catch (err) {
    console.error("升版异常：", err)
    ElMessage.error("升版请求失败，请稍后重试")
  }
}

// 删除操作（删除当前选中的图片）
const handleDelete = () => {
  // 检查是否有选中的图片
  if (activeImageIndex.value === -1) {
    proxy.$modal.msgWarning("请先选择要删除的图片")
    return
  }

  const currentItem = fits[activeImageIndex.value]

  // 检查是否是占位图
  if (currentItem && currentItem.isPlaceholder) {
    proxy.$modal.msgWarning("不能删除占位图，请右键点击占位图删除")
    return
  }

  // 检查是否是真实图片
  if (!currentItem) {
    proxy.$modal.msgWarning("请选择有效的图片")
    return
  }

  // 调用确认删除方法（复用右键删除的逻辑）
  confirmDeleteImage(currentItem, activeImageIndex.value)
}

// 按项目标准体系选择总图导出接口，并下载当前令号和版本的 Excel 文件。
const handleExport = async () => {
  if (isExporting.value) return

  const LH = getProjectLH(route)
  const version = currentVersion.value.version ?? formData.version
  if (!LH) {
    ElMessage.warning("请先选择项目令号")
    return
  }
  if (version === undefined || version === null || version === "") {
    ElMessage.warning("请先选择版本")
    return
  }

  isExporting.value = true
  const exportLoading = ElLoading.service({ text: "正在导出接头总图，请稍候" })
  try {
    const systemRes = await GYHJXM006_G14_get({ LH })
    if (systemRes?.code !== 200) {
      throw new Error(systemRes?.msg || "获取项目体系失败")
    }
    if (!systemRes.data) throw new Error("未获取到项目体系")

    const standardSystem = systemRes.data
    let exportRequest
    if (standardSystem === "美标") {
      exportRequest = GYHJXM003_G17_post
    } else if (standardSystem === "国标") {
      exportRequest = GYHJXM003_G16_post
    } else {
      throw new Error(`当前项目标准体系为${standardSystem}，暂不支持接头总图导出`)
    }

    const blob = await exportRequest({ LH, version })
    if (!(blob instanceof Blob) || !blob.size) {
      throw new Error("导出文件为空")
    }
    if (blob.type.toLowerCase().includes("json")) {
      const result = JSON.parse(await blob.text())
      throw new Error(result.msg || "接头总图导出失败")
    }

    saveAs(blob, `${LH}_接头总图_${version}.xlsx`)
    ElMessage.success("导出成功")
  } catch (error) {
    ElMessage.error(error?.message || "接头总图导出失败")
  } finally {
    isExporting.value = false
    exportLoading.close()
  }
}

// 打印操作
const handlePrint = () => {
  proxy.$modal.msgInfo("打印功能待实现")
  console.log("打印操作")
}

// ==================== 通用刷新方法 ====================
/**
 * 刷新页面数据
 * 依次调用：GYHJXM003_G01 -> GYHJXM003_G02 -> GYHJXM003_G03
 * 刷新表单数据、版本列表和图片列表
 */
const refreshPageData = async () => {
  try {
    // 调用loadFormData，它会依次调用：
    // 1. GYHJXM003_G01 - 获取表单数据
    // 2. GYHJXM003_G02 - 获取版本列表
    // 3. GYHJXM003_G03 - 获取当前版本的图片列表
    await loadFormData()

    // 刷新完成后，重新初始化拖拽排序
    await nextTick()
    initSortable()
  } catch (error) {
    console.error("刷新数据失败:", error)
    throw error
  }
}

// 刷新
const handleRefresh = async () => {
  try {
    proxy.$modal.msgSuccess("正在刷新数据...")
    await refreshPageData()
    proxy.$modal.msgSuccess("刷新成功")
  } catch (error) {
    console.log(error, "errorerrorerror")
    proxy.$modal.msgError("刷新失败", error)
  }
}

// 初始化拖拽排序
const initSortable = () => {
  if (!thumbnailContainer.value) return

  // 销毁旧实例
  // if (sortableInstance !=null) {
  //   sortableInstance.destroy();
  // }

  // 如果不允许拖拽排序（历史版本），不创建Sortable实例
  if (!canDragSort.value) {
    return
  }

  // 创建新实例
  sortableInstance = new Sortable(thumbnailContainer.value, {
    animation: 150,
    ghostClass: "sortable-ghost",
    chosenClass: "sortable-chosen",
    dragClass: "sortable-drag",
    filter: ".thumbnail-upload-item, .placeholder-item, .no-drag", // 排除上传区域、占位图片和禁止拖拽的项
    onEnd: evt => {
      // 拖拽结束后更新数组顺序
      const oldIndex = evt.oldIndex
      const newIndex = evt.newIndex

      if (oldIndex !== newIndex) {
        // 更新 fits 数组
        const movedItem = fits.splice(oldIndex, 1)[0]
        fits.splice(newIndex, 0, movedItem)

        // 重新排序：只更新非占位图的orderBy字段
        let orderByCounter = 1
        fits.forEach(item => {
          if (!item.isPlaceholder) {
            item.orderBy = orderByCounter
            orderByCounter++
          }
        })

        proxy.$modal.msgSuccess("图片顺序已调整，请点击保存按钮保存更改")
      }
    },
  })
}

// 处理右键点击（双击检测）
const handleRightClick = (fit, index, event) => {
  event.preventDefault()

  // 清除之前的定时器
  if (rightClickTimer) {
    clearTimeout(rightClickTimer)
  }

  // 增加点击计数
  rightClickCount++

  // 显示删除图标
  rightClickedIndex.value = index

  // 如果是双击
  if (rightClickCount === 1) {
    // 重置计数
    rightClickCount = 0
    rightClickedIndex.value = -1

    // 执行删除
    confirmDeleteImage(fit, index)
  // } else {
    // 设置定时器，500ms 后重置计数
    rightClickTimer = setTimeout(() => {
      rightClickCount = 0
      rightClickedIndex.value = -1
    }, 500)
  }
}

// 确认删除图片
const confirmDeleteImage = (fit, index) => {
  proxy.$modal
    .confirm(`确定要删除这张图片吗？删除后需点击保存按钮保存更改。`)
    .then(() => {
      deleteImage(index)
    })
    .catch(() => {
      // 取消删除
      console.log("取消删除")
    })
}

// 删除图片（仅前端操作）
const deleteImage = index => {
  const item = fits[index]
  if (!item) return

  // 从fits数组中删除该图片
  fits.splice(index, 1)

  // 重新排序：更新所有图片的orderBy
  fits.forEach((item, idx) => {
    if (!item.isPlaceholder) {
      item.orderBy = idx + 1
    }
  })

  // 如果删除的是当前选中的图片，重置选中索引
  if (activeImageIndex.value === index) {
    activeImageIndex.value = fits.length > 0 ? 0 : -1
  } else if (activeImageIndex.value > index) {
    activeImageIndex.value--
  }

  proxy.$modal.msgSuccess("图片已删除，请点击保存按钮保存更改")
}

// ==================== 选择审核人相关方法 ====================
// 获取用户列表
const getUserList = () => {
  GYHJXM003_G15_get(userQueryParams).then(res => {
    userList.value = res.data
    // userTotal.value = res.total
  })
}

// 搜索用户
const handleUserQuery = () => {
  userQueryParams.pageNum = 1
  getUserList()
}

// 重置用户搜索
const resetUserQuery = () => {
  proxy.resetForm("userQueryRef")
  handleUserQuery()
}

// 点击用户行（单选）
const clickUserRow = row => {
  selectedUser.value = row
}

// 选择用户（单选）
const selectUserRow = row => {
  selectedUser.value = row
}

// 确认选择审核人
const handleSelectUser = async () => {
  if (!selectedUser.value) {
    proxy.$modal.msgError("请选择审核人")
    return
  }

  // 图片校验：必须有图片才能提交
  const realImages = fits.filter(item => !item.isPlaceholder)
  if (realImages.length === 0) {
    proxy.$modal.msgWarning("无图片无法保存提交")
    return
  }

  try {
    // 将选中的用户编码赋值到表单的待审核人字段
    const pendingReviewer = selectedUser.value.userId.toString()

    // 准备图片数据（只包含非占位图）
    const images = realImages.map(item => ({
      glId: item.glId,
      lh: item.lh || currentVersion.value.lh,
      version: item.version || currentVersion.value.id,
      orderBy: item.orderBy,
      picUrl: item.picUrl,
    }))

    // 调用后台接口提交审核
    const res = await GYHJXM003_G08({
      projectId: formData.projectId,
      LH: formData.lh,
      projectNo: formData.projectNo,
      productDrawingNo: formData.productDrawingNo,
      version: formData.version,
      productNo: formData.productNo,
      pendingReviewer: pendingReviewer,
      userId: userStore.id, //操作人ID：userid
      status: "1", // 已提交待审核
      images: images, // 图片数据数组
    })

    if (res.code === 200) {
      proxy.$modal.msgSuccess("提交成功")
      selectUserVisible.value = false
      selectedUser.value = null

      // 提交成功后刷新所有数据（和保存按钮一致）
      await refreshPageData()
    } else {
      proxy.$modal.msgError(res.msg || "提交失败")
    }
  } catch (error) {
    proxy.$modal.msgError("提交失败")
    console.error("提交失败:", error)
  }
}
// ==================== 选择审核人相关方法结束 ====================

// 生命周期钩子
onMounted(() => {
  // 初始化：使用第一个版本的图片列表
  if (versions.value.length > 0) {
    selectVersion(versions.value[0])
  }

  // 初始化拖拽排序
  nextTick(() => {
    initSortable()
  })

  // 添加全局粘贴事件监听
  document.addEventListener("paste", handleGlobalPaste)

  // 加载表单数据
  if (route.query.projectId && route.query.orderNumber) {
    loadFormData()
  }

  //   getList();
})

// 组件卸载时销毁 Sortable 实例和移除事件监听
onUnmounted(() => {
  if (sortableInstance) {
    sortableInstance.destroy()
    sortableInstance = null
  }

  // 移除全局粘贴事件监听
  document.removeEventListener("paste", handleGlobalPaste)
})
</script>

<style lang="scss" scoped>
/* 可以根据需要添加自定义样式 */
.container {
  position: relative;
  height: 100%;
  overflow: hidden;
  display: flex;
  flex-direction: column;

  /* 主内容区域样式 */
  .main-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    min-height: 0;
  }
  :deep(.el-form-item) {
    margin-bottom: 15px;

    .el-form-item__label {
      // color: #ffffff;
      color: #272f38;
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
      // color: #3f444d !important;
      // color: #94a0b8 !important;
      color: #272f38 !important;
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

  /* 隐藏PageHeader右侧图标区域 */
  :deep(.page-header .search-section .right-icons) {
    display: none !important;
  }

  /* 隐藏中间搜索区空白占位（接头总图无搜索框） */
  :deep(.welded-overview-header .search-section) {
    display: none !important;
  }

  /* 自定义按钮样式 - 与PageHeader内部样式保持一致 */
  :deep(.welded-overview-header.page-header .inner-card .icon-container) {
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

      img {
        width: 24px;
        height: 24px;
      }

      &:hover {
        background-color: rgba(255, 255, 255, 0.1);
      }

      &.active {
        background-color: rgba(248, 182, 45, 0.2);
        box-shadow: -1px -1px 4px 0px rgba(225, 246, 255, 0.3) inset,
          1px 1px 4px 0px rgba(0, 18, 45, 0.8) inset;
      }
    }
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
  width: 100px;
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
    -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75), 2px 2px 4px 0px rgba(0, 0, 0, 0.75);

  &.active {
    background-color: #469cd5;
    box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
      -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
    color: #272f38;
    font-size: 14px;
    border-color: transparent;
  }
}

// .welded-splice-box {
//   background-color: #3f444d;
//   flex: 1;
//   border-radius: 5px;
//   box-shadow: -4px 6px 4px 0 rgba(255, 255, 255, 0.25) inset,
//     4px -4px 4px 0 rgba(0, 0, 0, 0.25) inset,
//     -4px -4px 10px 0 rgba(59, 68, 81, 0.5), 6px 6px 10px 0 rgba(0, 0, 0, 0.5);
//   .welded-splice-box-form,
//   .welded-splice-box-img,
//   .tabs {
//     margin: 10px;
//   }
// }
.system-info-container {
  //   margin-top: 16px;
  flex: 1;

  .box-card {
    background-color: #fff;

    :deep(.el-card__header) {
      padding: 12px 20px;
      border-bottom: 1px solid #2c3038;
    }

    :deep(.el-card__body) {
      padding: 20px;
    }
  }

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 16px;
    font-weight: 500;
    // color: #333;

    .header-buttons {
      display: flex;
      gap: 10px;
    }
    span {
      font-size: 18px;
      font-weight: 600;
    }
  }

  :deep(.el-form) {
    margin-top: 10px;
  }

  :deep(.el-form-item) {
    margin-bottom: 15px;
  }

  :deep(.el-form-item__label) {
    // color: #333;
    font-weight: normal;
    padding-right: 10px;
  }

  :deep(.el-input__wrapper) {
    background-color: #ccd4db;
    // background-color: #fff;
    box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
      2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset;
    border-color: transparent;
    border-radius: 8px;
  }

  :deep(.el-input__inner) {
    color: #333;
  }

  .logo-container {
    display: flex;
    flex-direction: column;
    height: 100%;
    padding-top: 12px;

    .logo-title {
      color: #fff;
      font-size: 14px;
      margin-bottom: 16px;
      font-weight: 500;
    }

    .logo-upload {
      display: flex;
      flex-direction: column;
      align-items: center;

      :deep(.component-upload-image) {
        width: 100%;

        .el-upload--picture-card {
          width: 148px;
          height: 148px;
          line-height: 146px;
          background-color: #fff;
        }

        .el-upload-list__item {
          width: 148px;
          height: 148px;
        }
      }
    }
  }
  :deep(.el-textarea__inner) {
    // background-color: #ccd4db;
    background-color: #fff;
    border-radius: 10px;
  }
  :deep(.el-select__wrapper) {
    // background-color: #ccd4db !important;
    background-color: #fff !important;
    box-shadow: none !important;
    border: 1px solid #333;
  }
  :deep(.el-select__selected-item) {
    span {
      color: #8d9197;
    }
  }
  .el-select__wrapper,
  .el-select.el-select--default .el-select__wrapper {
    box-shadow: inset;
  }
}
// 走马灯样式已移除，不再需要

:deep(.el-collapse-item__header) {
  color: #333 !important;
  margin-left: 10px;
}
:deep(.el-collapse-item__content) {
  width: 100px;
}
:deep(.el-collapse-item__wrap) {
  overflow: auto !important;
}
// 图片展示区域样式
.main-image-container {
  width: 100%;
  height: 550px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.05);
  border-radius: 4px;
}
// tab
// :deep(.el-tabs__item) {
//   color: #333;
// }
:deep(.el-collapse-item__content) {
  display: flex !important;
}
// 图片
.image-list {
  display: flex;
  flex-wrap: wrap;
  .el-image {
    margin-right: 10px;
  }
}
// 日期选择框
:deep(.el-date-editor.el-input) {
  width: 100%;
}
// .sortable-wrapper {
//   display: flex;
// }
.welded-splice {
  width: 100%;
  /* 高度 = 100% - 标签页高度(36px) - 标签页下边距(4px) */
  // height: calc(100% - 40px);
  height: 100%;
  /* 移除固定的最大尺寸限制，改为更大的限制值以支持2K/4K屏幕 */
  max-width: 3840px; /* 支持4K屏幕 */
  max-height: 2160px; /* 支持4K屏幕 */
  margin: 0 auto;
}

/* 节点总图外层容器 */
.node-diagram-wrapper {
  display: flex;
  gap: 20px;
  height: 100%;
  width: 100%;
  position: relative;
}

/* 左侧图纸区域 */
.diagram-left-section {
  width: 75%;
  height: 100%;
  border-radius: 8px;
  background: #dbdee2;
  box-shadow: -4px 0 10px 0 rgba(0, 8, 19, 0.35) inset,
    2px 2px 10px 0 rgba(0, 18, 45, 0.8) inset,
    -2px -2px 10px 0 rgba(225, 246, 255, 0.3) inset;
  position: relative;
  overflow: hidden;
}

/* 图纸内部容器 */
.diagram-inner-container {
  height: 100%;
  padding: 10px 10px 0 10px; /* 移除底部内边距 */
  display: flex;
  flex-direction: column;
  position: relative;
  gap: 5px; /* 减小元素间距 */
}

/* 主图展示区 - 动态高度计算 */
.main-image-display {
  width: 100%;
  /* 当缩略图展开时：总高度 - 缩略图区域(240px) - 间距(5px) */
  height: calc(100% - 245px);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: height 0.3s ease;
  position: relative;
  flex-shrink: 0; /* 防止收缩 */
}

/* 当缩略图折叠时，主图占用更多空间 */
.main-image-display:not(.thumbnail-expanded) {
  /* 总高度 - 折叠按钮高度(60px) - 间距(5px) */
  height: calc(100% - 65px);
}

.main-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  cursor: pointer;
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.02);
  }
}

/* 主图空状态 */
.main-image-empty {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #909399;

  .empty-icon {
    font-size: 80px;
    color: #c0c4cc;
    margin-bottom: 20px;
  }

  .empty-text {
    font-size: 18px;
    font-weight: 500;
    color: #606266;
    margin: 0 0 10px 0;
  }

  .empty-hint {
    font-size: 14px;
    color: #909399;
    margin: 0;
  }
}

/* 主图导航按钮 */
.main-nav-button {
  position: absolute;
  width: 50px;
  height: 80px;
  background-color: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 8px;
  transition: all 0.3s;
  z-index: 10;

  &.left {
    left: 20px;
  }

  &.right {
    right: 20px;
  }

  &:hover {
    background-color: rgba(70, 156, 213, 0.8);
    transform: scale(1.1);
    box-shadow: 0 4px 12px rgba(70, 156, 213, 0.5);
  }

  &:active {
    transform: scale(0.95);
  }

  .el-icon {
    font-size: 28px;
    color: #ffffff;
  }
}

/* 小图片导航区域 */
.thumbnail-section {
  width: 100%;
  height: 60px; /* 折叠时的高度 */
  transition: height 0.3s ease;
  display: flex;
  flex-direction: column;
  gap: 5px; /* 减小间距 */
  margin: 0; /* 移除外边距 */
}

.thumbnail-section.expanded {
  height: 240px; /* 展开时的高度 - 与右侧版本信息区保持一致 */
}

/* 缩略图头部区域 */
.thumbnail-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  height: 50px; /* 固定头部高度 */
  flex-shrink: 0; /* 防止收缩 */
}

/* 保存排序按钮 */
.save-order-btn {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 8px 16px;
  background-color: rgba(70, 156, 213, 0.8);
  color: #ffffff;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.3s;
  box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
    2px 2px 5px 0px rgba(0, 0, 0, 0.15) inset;

  &:hover {
    background-color: rgba(70, 156, 213, 1);
    transform: translateY(-2px);
    box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
      2px 2px 8px 0px rgba(0, 0, 0, 0.2) inset;
  }

  &:active {
    transform: translateY(0);
  }

  .el-icon {
    font-size: 16px;
  }
}

/* Sortable 拖拽样式 */
.sortable-ghost {
  opacity: 0.4;
  background-color: rgba(70, 156, 213, 0.3);
}

.sortable-chosen {
  cursor: move;
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  z-index: 1000;
}

.sortable-drag {
  opacity: 0.8;
  transform: rotate(3deg);
}

/* 右侧表单区域 */
.diagram-right-section {
  width: 25%;
  height: 100%;
  border-radius: 8px;
  background: #dbdee2;
  box-shadow: -4px 0 10px 0 rgba(0, 8, 19, 0.35) inset,
    2px 2px 10px 0 rgba(0, 18, 45, 0.8) inset,
    -2px -2px 10px 0 rgba(225, 246, 255, 0.3) inset;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  padding: 15px 15px 0 15px; /* 移除底部内边距 */
  gap: 10px; /* 减小间距 */
}

/* 上部表单区域 */
.form-upper-section {
  flex: 0 0 auto;
  height: calc(100% - 250px); /* 总高度 - 版本信息区高度(240px) - 间距(10px) */
  overflow-y: auto;
  overflow-x: hidden;
  padding-right: 5px;

  /* 隐藏滚动条但保持功能 */
  scrollbar-width: thin;
  scrollbar-color: rgba(0, 0, 0, 0.2) transparent;

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: rgba(0, 0, 0, 0.2);
    border-radius: 2px;
  }
}

.compact-form {
  :deep(.el-form-item) {
    margin-bottom: 12px;
  }
}

/* 焊接接头图表单样式 */
.welding-form {
  :deep(.el-form-item) {
    margin-bottom: 18px; /* 增加表单项之间的间距 */
  }

  :deep(.el-form-item__label) {
    font-size: 14px;
    font-weight: 500;
  }
}

/* 下部版本制审批信息区 */
.version-approval-section {
  flex: 0 0 auto;
  height: 240px; /* 固定高度，与左侧小图片导航区保持一致 */
  min-height: 240px;
  display: flex;
  flex-direction: column;
  gap: 0; /* 去掉间距 */
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.3);
  padding: 12px;
  box-shadow: -2px -2px 5px 0 rgba(255, 255, 255, 0.5) inset,
    2px 2px 5px 0 rgba(0, 0, 0, 0.2) inset;
}

/* 版本信息展示区 */
.version-info-display {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: row; /* 改为横向布局 */
  gap: 10px;
  padding: 8px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.5);
  overflow: hidden;
}

.version-number {
  flex: 0 0 auto;
  width: 100px; /* 增加宽度以容纳"当前版"文字 */
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  font-weight: 600;
  color: #ffffff;
  padding: 10px 5px;
  background: linear-gradient(135deg, #469cd5 0%, #3a7fb8 100%);
  border-radius: 6px;
  box-shadow: 0 2px 8px rgba(70, 156, 213, 0.3);
}

.version-label {
  font-size: 12px;
  letter-spacing: 1px;
  opacity: 0.9;
}

.version-value {
  font-size: 18px;
  letter-spacing: 2px;
}

.approval-list {
  flex: 1;
  display: flex;
  flex-direction: column; /* 改为单列垂直布局 */
  gap: 6px;
  overflow-y: auto;
  overflow-x: hidden;
  padding-right: 5px;

  /* 隐藏滚动条但保持滚动功能 */
  scrollbar-width: thin;
  scrollbar-color: rgba(0, 0, 0, 0.2) transparent;

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: rgba(0, 0, 0, 0.2);
    border-radius: 2px;
  }
}

.approval-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 5px 10px; /* 稍微增加内边距 */
  background: #ffffff;
  border-radius: 4px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: all 0.2s;
  min-height: 32px; /* 稍微增加最小高度 */
  width: 100%; /* 确保占满宽度 */

  &:hover {
    transform: translateX(2px);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
  }
}

.approval-name {
  flex: 1;
  font-size: 13px; /* 稍微增加字体 */
  font-weight: 500;
  color: #272f38;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0; /* 允许文字截断 */
}

.approval-role {
  flex: 0 0 auto;
  padding: 2px 6px; /* 稍微增加内边距 */
  font-size: 11px; /* 稍微增加字体 */
  font-weight: 600;
  color: #469cd5;
  background: rgba(70, 156, 213, 0.1);
  border-radius: 3px;
  margin: 0 6px; /* 稍微增加间距 */
}

.approval-date {
  flex: 0 0 auto;
  font-size: 12px; /* 稍微增加字体 */
  color: #666;
  white-space: nowrap;
}

/* 版本选择区 */
.version-selector {
  flex: 0 0 auto;
  height: 45px; /* 进一步降低高度 */
  display: flex;
  align-items: center;
  gap: 8px; /* 减小间距 */
  padding: 6px 8px; /* 减小内边距 */
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.5);
  position: relative;
  margin-top: 0; /* 确保没有上边距 */
}

/* 版本导航箭头按钮 */
.version-nav-button {
  flex: 0 0 auto;
  width: 22px; /* 进一步减小宽度 */
  height: 34px; /* 进一步减小高度 */
  background-color: rgba(70, 156, 213, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 4px;
  transition: all 0.3s;
  box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
    2px 2px 5px 0px rgba(0, 0, 0, 0.15) inset;

  &:hover {
    background-color: rgba(70, 156, 213, 1);
    transform: scale(1.05);
    box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
      2px 2px 8px 0px rgba(0, 0, 0, 0.2) inset;
  }

  &:active {
    transform: scale(0.95);
  }

  .el-icon {
    font-size: 13px; /* 进一步减小图标 */
    color: #ffffff;
  }
}

.version-list-container {
  display: flex;
  gap: 6px; /* 进一步减小间距 */
  overflow-x: auto;
  overflow-y: hidden;
  padding: 2px;
  flex: 1;

  /* 隐藏滚动条 */
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE/Edge */

  &::-webkit-scrollbar {
    display: none; /* Chrome/Safari/Opera */
  }
}

.version-item {
  flex: 0 0 auto;
  min-width: 58px; /* 进一步减小最小宽度 */
  max-width: 85px; /* 进一步减小最大宽度 */
  height: 34px; /* 进一步减小高度 */
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px; /* 进一步减小字体 */
  font-weight: 500;
  color: #272f38;
  background: #ffffff;
  border: 2px solid transparent;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  padding: 0 6px; /* 减小水平内边距 */

  &:hover {
    border-color: #469cd5;
    transform: translateY(-2px);
    box-shadow: 0 3px 6px rgba(70, 156, 213, 0.3);
  }

  &.active {
    background: linear-gradient(135deg, #469cd5 0%, #3a7fb8 100%);
    color: #ffffff;
    border-color: #469cd5;
    box-shadow: 0 3px 8px rgba(70, 156, 213, 0.5);
    transform: scale(1.05);
  }
}

.form-title {
  color: #272f38;
  text-align: center;
  font-family: "Alibaba PuHuiTi 3.0";
  font-size: 20px;
  font-style: normal;
  font-weight: 500;
  line-height: 22px;
  margin-bottom: 12px;
}
/* 为选中的图片添加高亮样式 */
// .image-list.active {
//   border: 2px solid #409eff;
//   border-radius: 4px;
// }

/* 添加或修改相关样式 */
.sortable-wrapper {
  display: flex;
  overflow-x: auto;
  overflow-y: scroll;
  flex-wrap: wrap;
  height: 720px;
  /* 隐藏滚动条 */
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE/Edge */
}

.sortable-wrapper::-webkit-scrollbar {
  display: none; /* Chrome/Safari/Opera */
}

.image-list {
  display: flex;
  flex-shrink: 0;
  margin-right: 10px;
  cursor: pointer;
}

.image-list .el-image {
  min-width: 200px;
}

/* 为选中的图片添加高亮样式 */
.image-list.active {
  border: 2px solid #409eff;
  border-radius: 4px;
}

/* 折叠面板标题样式 */
:deep(.el-collapse-item__header) {
  color: #333 !important;
  margin-left: 0 !important;
  margin-top: 20px;
  border-top: 1px solid #ddd;
  border-bottom: none !important;
  justify-content: center;
}

/* 折叠面板内容样式 */
:deep(.el-collapse-item__wrap) {
  overflow: auto !important;
  border-bottom: 1px solid #ddd;
}

:deep(.el-collapse-item__content) {
  display: flex !important;
  padding: 10px 0 !important;
}

/* 折叠/展开按钮 */
.toggle-header {
  width: 80px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(70, 156, 213, 0.8);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background-color: rgba(70, 156, 213, 1);
  }
}

.toggle-icon {
  transition: transform 0.3s ease;
  color: #272f38;
  font-size: 20px;

  &.rotated {
    transform: rotate(180deg);
  }
}

/* 缩略图导航行 */
.thumbnail-navigation {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 100%; /* 使用100%高度填充父容器 */
  position: relative;
  padding: 0; /* 移除内边距 */
}

/* 导航按钮样式 */
.nav-button {
  flex: 0 0 auto;
  width: 36px;
  height: 150px; /* 增加按钮高度以匹配新的导航区高度 */
  background-color: rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 4px;
  transition: background-color 0.3s;

  &:hover {
    background-color: rgba(0, 0, 0, 0.5);
  }

  .el-icon {
    font-size: 20px;
    color: white;
  }
}

/* 缩略图容器 */
.thumbnail-container {
  display: flex;
  flex: 1;
  overflow-x: auto;
  overflow-y: hidden;
  gap: 10px;
  padding: 0; /* 移除内边距 */
  height: 150px; /* 固定高度与缩略图项一致 */
  align-items: center; /* 垂直居中对齐 */

  /* 隐藏滚动条 */
  scrollbar-width: none;
  -ms-overflow-style: none;

  &::-webkit-scrollbar {
    display: none;
  }
}

/* 缩略图项 */
.thumbnail-item {
  flex: 0 0 auto;
  width: 200px; /* 增加宽度以适应更高的容器 */
  height: 150px; /* 增加高度 */
  border-radius: 4px;
  overflow: hidden;
  cursor: pointer;
  border: 2px solid transparent;
  transition: all 0.3s;
  background-color: rgba(255, 255, 255, 0.1);
  position: relative;

  &:hover {
    border-color: #469cd5;
    transform: translateY(-2px);
  }

  &.active {
    border-color: #409eff;
    box-shadow: 0 0 10px rgba(64, 158, 255, 0.5);
  }

  /* 禁止拖拽样式（历史版本） */
  &.no-drag {
    cursor: default;

    &:hover {
      transform: none;
    }
  }

  .thumbnail-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .delete-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(255, 0, 0, 0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10;
    border-radius: 4px;
  }

  .delete-icon {
    font-size: 32px;
    color: #ffffff;
  }
}

/* 缩略图上传区域 */
.thumbnail-upload-item {
  flex: 0 0 auto;
  width: 200px; /* 与缩略图项保持一致 */
  height: 150px; /* 与缩略图项保持一致 */
  border-radius: 4px;
  overflow: hidden;
  background-color: rgba(255, 255, 255, 0.1);
  border: 2px dashed rgba(70, 156, 213, 0.5);
  transition: all 0.3s;
  cursor: pointer;
  outline: none;

  &:hover {
    border-color: #469cd5;
    background-color: rgba(70, 156, 213, 0.1);
    transform: translateY(-2px);
  }

  &.is-active {
    border-color: #409eff;
    background-color: rgba(64, 158, 255, 0.1);
    box-shadow: 0 0 12px rgba(64, 158, 255, 0.6);
    animation: pulse 2s ease-in-out infinite;
  }
}

@keyframes pulse {
  0%,
  100% {
    box-shadow: 0 0 12px rgba(64, 158, 255, 0.6);
  }
  50% {
    box-shadow: 0 0 20px rgba(64, 158, 255, 0.8);
  }
}

.thumbnail-uploader {
  width: 100%;
  height: 100%;

  :deep(.el-upload) {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }
}

.upload-trigger {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: transparent;
  gap: 8px;
}

.upload-icon {
  font-size: 40px;
  color: rgba(70, 156, 213, 0.8);
  transition: all 0.3s;

  .thumbnail-upload-item:hover & {
    color: #469cd5;
    transform: scale(1.1);
  }

  .thumbnail-upload-item.is-active & {
    color: #409eff;
  }
}

.upload-hint {
  font-size: 12px;
  color: rgba(70, 156, 213, 0.8);

  .thumbnail-upload-item:hover & {
    color: #469cd5;
  }

  .thumbnail-upload-item.is-active & {
    color: #409eff;
  }
}

/* 占位图片项 */
.placeholder-item {
  position: relative;
  outline: none;
  cursor: pointer;

  &.active-placeholder {
    border-color: #409eff;
    box-shadow: 0 0 15px rgba(64, 158, 255, 0.8);
    animation: pulse 2s ease-in-out infinite;
  }
}

.placeholder-uploader {
  width: 100%;
  height: 100% !important;
  div {
    height: 100% !important;
  }

  :deep(.el-upload) {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(255, 255, 255, 0.05);
  }

  :deep(.el-empty) {
    padding: 0;
  }

  :deep(.el-empty__image) {
    width: 56px;
  }
}

/* 上传中覆盖层 */
.uploading-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.75);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 10;
  border-radius: 4px;
  gap: 10px;

  .el-icon {
    font-size: 36px;
    color: #409eff;
    animation: rotate 1s linear infinite;
  }

  span {
    font-size: 14px;
    color: #ffffff;
    font-weight: 500;
  }
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.toggle-text {
  font-size: 16px;
  font-weight: 500;
  color: #333;
}
</style>

<style lang="scss">
/* MessageBox 确认框全局样式优化 - 不使用 scoped 以便全局生效 */
.el-message-box {
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%) !important;
  border: 2px solid #469cd5 !important;
  border-radius: 12px !important;
  box-shadow: 0 8px 32px rgba(70, 156, 213, 0.3) !important;
  padding: 24px !important;
  min-width: 420px !important;

  .el-message-box__header {
    padding-bottom: 16px !important;
    border-bottom: 2px solid #e8ecf1 !important;

    .el-message-box__title {
      color: #272f38 !important;
      font-size: 18px !important;
      font-weight: 600 !important;
    }

    .el-message-box__headerbtn {
      top: 20px !important;
      right: 20px !important;

      .el-message-box__close {
        color: #909399 !important;
        font-size: 18px !important;

        &:hover {
          color: #469cd5 !important;
        }
      }
    }
  }

  .el-message-box__content {
    padding: 20px 0 !important;
    color: #606266 !important;
    font-size: 15px !important;
    line-height: 1.6 !important;

    .el-message-box__message {
      p {
        color: #606266 !important;
        font-weight: 500 !important;
      }
    }

    .el-message-box__input {
      padding-top: 12px !important;

      .el-input__wrapper {
        background-color: #ffffff !important;
        border: 2px solid #dcdfe6 !important;
        border-radius: 8px !important;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05) !important;
        padding: 8px 12px !important;
        transition: all 0.3s !important;

        &:hover {
          border-color: #469cd5 !important;
        }

        &.is-focus {
          border-color: #469cd5 !important;
          box-shadow: 0 0 0 3px rgba(70, 156, 213, 0.1) !important;
        }

        .el-input__inner {
          color: #272f38 !important;
          font-size: 14px !important;
        }
      }

      .el-input__validateIcon {
        color: #f56c6c !important;
      }
    }
  }

  .el-message-box__btns {
    padding-top: 16px !important;
    border-top: 2px solid #e8ecf1 !important;
    display: flex !important;
    justify-content: flex-end !important;
    gap: 12px !important;

    .el-button {
      min-width: 90px !important;
      border-radius: 8px !important;
      padding: 10px 24px !important;
      font-weight: 600 !important;
      font-size: 14px !important;
      transition: all 0.3s !important;

      &.el-button--primary {
        background: linear-gradient(135deg, #469cd5 0%, #3a7fb8 100%) !important;
        border: none !important;
        color: #ffffff !important;
        box-shadow: 0 4px 12px rgba(70, 156, 213, 0.4) !important;

        &:hover {
          transform: translateY(-2px) !important;
          box-shadow: 0 6px 16px rgba(70, 156, 213, 0.5) !important;
        }

        &:active {
          transform: translateY(0) !important;
        }
      }

      &.el-button--default {
        background: #ffffff !important;
        border: 2px solid #dcdfe6 !important;
        color: #606266 !important;

        &:hover {
          color: #469cd5 !important;
          border-color: #469cd5 !important;
          background: #f0f7fc !important;
        }
      }
    }
  }
}

/* MessageBox 遮罩层优化 */
.el-overlay {
  background-color: rgba(0, 0, 0, 0.6) !important;
  backdrop-filter: blur(4px) !important;
}

/* tab 切换已提升到父页 weldedSplice/index 统一居中 */
</style>

/* ==================== 选择审核人弹窗样式 ==================== */
:deep(.user-select-dialog) { .el-dialog { background: linear-gradient(135deg, #f5f7fa 0%,
#e8ecf1 100%); border-radius: 12px; box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15); }
.el-dialog__header { background: linear-gradient(135deg, #469cd5 0%, #3a7fb8 100%);
border-radius: 12px 12px 0 0; padding: 20px 24px; margin: 0; .el-dialog__title { color:
#ffffff; font-size: 18px; font-weight: 600; letter-spacing: 0.5px; } .el-dialog__headerbtn
{ top: 20px; right: 24px; .el-dialog__close { color: #ffffff; font-size: 20px;
font-weight: bold; &:hover { color: #f0f0f0; } } } } .el-dialog__body { padding: 24px;
background: #ffffff; } .el-dialog__footer { padding: 16px 24px; background: #f5f7fa;
border-radius: 0 0 12px 12px; border-top: 1px solid #e4e7ed; } } /* 搜索表单样式 */
.user-search-form { margin-bottom: 20px; padding: 16px; background: #f8f9fb;
border-radius: 8px; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05); :deep(.el-form-item) {
margin-bottom: 0; margin-right: 16px; &:last-child { margin-right: 0; } }
:deep(.el-form-item__label) { color: #272f38; font-weight: 500; font-size: 14px; }
:deep(.el-input__wrapper) { background-color: #ffffff; border-radius: 6px; box-shadow: 0
1px 4px rgba(0, 0, 0, 0.08); border: 1px solid #dcdfe6; transition: all 0.3s; &:hover {
border-color: #469cd5; } &.is-focus { border-color: #469cd5; box-shadow: 0 0 0 2px
rgba(70, 156, 213, 0.1); } } :deep(.el-input__inner) { color: #272f38; } :deep(.el-button)
{ border-radius: 6px; padding: 8px 20px; font-weight: 500; transition: all 0.3s;
&.el-button--primary { background: linear-gradient(135deg, #469cd5 0%, #3a7fb8 100%);
border: none; box-shadow: 0 2px 8px rgba(70, 156, 213, 0.3); &:hover { transform:
translateY(-2px); box-shadow: 0 4px 12px rgba(70, 156, 213, 0.4); } &:active { transform:
translateY(0); } } &:not(.el-button--primary) { background: #ffffff; border: 1px solid
#dcdfe6; color: #606266; &:hover { color: #469cd5; border-color: #469cd5; background:
#f0f7fc; } } } } /* 用户表格样式 */ .user-table { border-radius: 8px; overflow: hidden;
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05); :deep(.el-table__header-wrapper) {
.el-table__header { th { background: linear-gradient(135deg, #f5f7fa 0%, #e8ecf1 100%);
color: #272f38; font-weight: 600; font-size: 14px; border-bottom: 2px solid #469cd5; } } }
:deep(.el-table__body-wrapper) { .el-table__body { tr { transition: all 0.3s; &:hover {
background: #f0f7fc; } td { color: #606266; font-size: 13px; border-bottom: 1px solid
#f0f0f0; } } .el-table__row--striped { background: #fafbfc; } } } :deep(.el-checkbox) {
.el-checkbox__inner { border-radius: 4px; border-color: #469cd5; transition: all 0.3s;
&:hover { border-color: #3a7fb8; } } &.is-checked { .el-checkbox__inner {
background-color: #469cd5; border-color: #469cd5; } } } } /* 弹窗底部按钮样式 */
.dialog-footer { display: flex; justify-content: flex-end; gap: 12px; .el-button {
min-width: 90px; border-radius: 6px; padding: 10px 24px; font-weight: 500; transition: all
0.3s; &.el-button--primary { background: linear-gradient(135deg, #469cd5 0%, #3a7fb8
100%); border: none; box-shadow: 0 2px 8px rgba(70, 156, 213, 0.3); &:hover { transform:
translateY(-2px); box-shadow: 0 4px 12px rgba(70, 156, 213, 0.4); } &:active { transform:
translateY(0); } } &:not(.el-button--primary) { background: #ffffff; border: 1px solid
#dcdfe6; color: #606266; &:hover { color: #469cd5; border-color: #469cd5; background:
#f0f7fc; } } } } /* 分页组件样式优化 */ :deep(.el-pagination) { margin-top: 16px; display:
flex; justify-content: center; .el-pagination__total, .el-pagination__jump { color:
#606266; font-weight: 500; } .btn-prev, .btn-next, .el-pager li { background: #ffffff;
border: 1px solid #dcdfe6; border-radius: 4px; color: #606266; font-weight: 500;
transition: all 0.3s; &:hover { color: #469cd5; border-color: #469cd5; } &.is-active {
background: linear-gradient(135deg, #469cd5 0%, #3a7fb8 100%); border-color: #469cd5;
color: #ffffff; } } } /* ==================== 选择审核人弹窗样式结束 ====================
*/
<style>
.el-message-box__message {
  color: black;
}
</style>
