<template>
  <div class="app-container">
    <div class="header-style mt5">
      <div class="inner-card">
        <div class="icon-container">
          <div class="icon-item" @click="handleIconClick('refresh')" title="刷新">
            <!-- <el-tooltip  content="刷新'" placement="top" > -->
            <img src="@/assets/header_icons/refresh.svg" alt="Add" />
            <!-- </el-tooltip> -->
          </div>
          <div
            class="icon-item"
            :class="{ disabled: isAddMode }"
            @click="handleIconClick('export')"
            title="导出"
          >
            <img src="@/assets/header_icons/export.svg" alt="Add" />
          </div>
          <div class="icon-item" v-print="printObj" title="打印">
            <img src="@/assets/header_icons/print.svg" alt="Add" />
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
      :showGridIcon="false"
      :defaultRightPanelWidth="73"
      :minRightPanelWidth="25"
      :maxRightPanelWidth="73"
      storageKey="deliveryRightPanelWidth"
      @panel-toggle="handlePanelToggle"
    >
      <!-- 左侧面板内容 -->
      <template #left-panel>
        <div class="left-area">
          <div class="navigator-panel mr5">
            <div class="card-box">
              <div class="list-container">
                <el-scrollbar>
                  <!-- <div style="margin-bottom: 10px; text-align: center">
                    工艺资料 {{ LH }}
                  </div> -->
                  <el-tree
                    @node-click="handleNodeClick"
                    :data="navigatorData"
                    :props="defaultProps"
                    :expand-on-click-node="false"
                    :filter-node-method="filterNode"
                    highlight-current
                    node-key="code"
                    ref="tree"
                    class="filter-tree process-anchor-tree"
                  >
                    <template class="custom-tree-node" #default="{ node, data }">
                      <span
                        class="process-anchor-link"
                        :class="{ disabled: !node.isLeaf }"
                        @click="handleNodeClick(data, node)"
                      >
                        {{ node?.label || "" }}
                      </span>
                    </template>
                  </el-tree>
                </el-scrollbar>
              </div>
            </div>
          </div>
          <div class="main common-scroll">
            <el-row>
              <el-col :span="24">
                <div ref="containerRef" class="content">
                  <!-- 封面 -->
                  <!-- <FM :page-data="fmData"></FM> -->
                  <!-- 焊接接头图 -->
                  <!-- <JTT></JTT> -->
                  <!-- 焊接接头细节图  -->
                  <!-- <XJT></XJT> -->
                  <!-- 焊接工艺清单 -->
                  <!-- WPS -->
                  <!-- <WPS></WPS> -->
                  <!-- 热处理工艺 -->
                  <!-- <Hot></Hot> -->
                  <!-- PQR -->
                  <!-- <PQR></PQR> -->
                  <!-- 焊工证书 -->
                  <!-- <WPQ></WPQ> -->
                  <component
                    :is="currentComponent"
                    :page-data="pageData"
                    :rcl-data="rclData"
                    :wps-info="wpsInfo"
                    :wpq-table-columns="wpqTableColumns"
                    class="page-content"
                  ></component>
                </div>
              </el-col>
            </el-row>
          </div>
        </div>
      </template>

      <!-- 右侧面板内容 -->
      <template #right-panel> </template>
    </GridLayout>

    <!-- 进度条 -->
    <ProgressBar ref="progressBarRef" />
  </div>
</template>

<script setup name="Notice">
import PageHeader from "@/components/PageHeader"
// 引入进度条组件
import ProgressBar from "@/components/ProgressBar/index.vue"
import GridLayout from "@/components/GridLayout/index.vue"
// import { batchQuery } from "@/api/GYHJXM007"
import { computed, nextTick, reactive, ref } from "vue"
import FM from "./components/FM.vue"
import ZT from "./components/JTT.vue"
import XJT from "./components/XJT.vue"
import WPS from "./components/WPS.vue"
import RCL from "./components/Hot.vue"
import WPQ from "./components/WPQ.vue"
import GYHJ from "./components/GYHJ.vue"

// import ASMEReadonly from "../components/aps/Readonly.vue"
// import PEDReadonly from "../components/ped/Readonly.vue"
// import GBWPSReadonly from "../components/wpss/Readonly.vue"
import { WPS_G02_get } from "@/api/GYHJZC002/index.js"
import { GYHJXM005_G07_get } from "../wpsProject"

// 当前搜索文本
const currentSearchText = ref("")
import { useI18n } from "vue-i18n"
const { t } = useI18n()
import { useRoute } from "vue-router"

const route = useRoute()
const loading = ref(false)
const LH = ref("")
// 进度条引用
const progressBarRef = ref(null)

// 接口节点编码与交付资料组件的对应关系，WPS 与 PQR 共用 PDF 预览组件。
const componentMap = {
  FM,
  ZT,
  XJT,
  GYHJ,
  WPS,
  RCL,
  PQR: WPS,
  WPQ,
}
// 当前选中的交付资料节点编码，默认展示封面。
const componentName = ref("FM")
// 当前选中 WPS 的接口详情数据。
const wpsInfo = ref({})
// 当前选中的热处理工艺行数据。
const rclData = ref({})
// 当前需要渲染的组件对象，未知编码回退为空的 WPS 组件。
const currentComponent = computed(() => componentMap[componentName.value] || WPS)

// 交付资料导航树数据，封面和图纸节点会移除业务数据 children。
const navigatorData = ref([])
// 交付资料导航树实例，用于在异步数据渲染后激活默认节点。
const tree = ref(null)
const defaultProps = {
  children: "children",
  label: "name",
}

function filterNode(value, data) {
  if (!value) return true
  return String(data?.label ?? "").includes(value)
}

/** 仅响应叶子节点，并为 WPS/PQR 准备统一的 PDF 预览数据。 */
async function handleNodeClick(data, node) {
  if (!node?.isLeaf) return

  const targetCode = data?.componentCode || data?.code
  if (!targetCode) return

  componentName.value = targetCode
  if (targetCode === "RCL") {
    const rowData = { ...data }
    if (!rowData.documentNo) return
    delete rowData.name
    delete rowData.componentCode
    rclData.value = rowData
    return
  }

  if (targetCode === "PQR") {
    wpsInfo.value = data?.pqrAttachUrl ? { pdfPath: data.pqrAttachUrl } : {}
    return
  }

  if (targetCode !== "WPS" || !data?.wpsNo) return

  wpsInfo.value = {}
  const res = await WPS_G02_get({
    wpsId: data.wpsId,
    type: data.wpsType
  })
  if (res.code == 200) {
    wpsInfo.value = res.data || {}
  }
}

// 数据状态
const pageData = reactive({
  frontCover: {}, // 封面
  frontCoverList: [], // 封面表格
  zt: [], // 总图
  detailDrawing: [], // 细节图
  gyhjList: [], // 焊接工艺清单
  rclList: [], // 热处理
  wpsList: [],
  pqrList: [],
  wpqList: [],
})

// 处理图标点击
const handleIconClick = icon => {
  if (icon === "refresh") {
    handleRefresh()
  }
}

// 刷新
const handleRefresh = () => {
  getNavigationList()
}

/** 获取交付资料导航与组件数据，并拆分树展示数据和业务数据。 */
async function getNavigationList() {
  if (!LH.value) return
  const res = await GYHJXM005_G07_get({
    LH: LH.value,
  })
  if (res.code == 200) {
    const responseData = Array.isArray(res.data) ? res.data : []
    responseData.forEach(item => {
      const children = Array.isArray(item.children) ? item.children : []
      if (item.code == "FM") {
        pageData.frontCover = children[0]?.info || {}
        pageData.frontCoverList = children[0]?.list || []
      }
      if (item.code == "ZT") {
        pageData.zt = children.map(child => ({
          ...child,
          picUrl: child.picUrl ? import.meta.env.VITE_APP_BASE_API + child.picUrl : "",
        }))
      }
      if (item.code == "XJT") {
        pageData.detailDrawing = children.map(child => ({
          ...child,
          url: child.url ? import.meta.env.VITE_APP_BASE_API + child.url : "",
        }))
      }
      if (item.code == "GYHJ") {
        pageData.gyhjList = children
      }
      if (item.code == "WPS") {
        pageData.wpsList = children
      }
      if (item.code == "RCL") {
        pageData.rclList = children
      }
      if (item.code == "PQR") {
        pageData.pqrList = children
      }
      if (item.code == "WPQ") {
        pageData.wpqList = children
      }
    })
    const childLabelFieldMap = {
      WPS: "wpsId",
      RCL: "documentNo",
      PQR: "pqrNo",
    }
    navigatorData.value = responseData.map(item => {
      // 指定业务节点保留 children，并转换为 el-tree 使用的 name 标签。
      const labelField = childLabelFieldMap[item.code]
      if (labelField) {
        return {
          ...item,
          children: (item.children || []).map(child => ({
            ...child,
            name: child[labelField] || "",
            componentCode: item.code,
          })),
        }
      }

      if (!["FM", "ZT", "XJT", "WPQ", "GYHJ"].includes(item.code)) return item

      const navigatorItem = { ...item }
      delete navigatorItem.children
      return navigatorItem
    })
    // 树数据由接口异步返回，等待节点渲染后默认激活封面 FM。
    await nextTick()
    tree.value?.setCurrentKey("FM")
  }
}

// 生命周期钩子
onMounted(() => {
  LH.value = route?.query?.orderNumber || ""
  getNavigationList()
})
</script>

<style lang="scss" scoped>
/* 可以根据需要添加自定义样式 */
.app-container {
  padding: 10px;
  height: calc(100vh - 123px);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  border-radius: 8px;
  background-color: #272f38;

  .header-style {
    height: 48px;
    padding: 6px;
    background-color: #3f444d;
    border-radius: 8px;
    box-shadow: -6px -6px 18px 0 rgba(59, 68, 81, 0.75),
      4px 4px 18px 0 rgba(0, 0, 0, 0.75);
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
      cursor: pointer;
    }
    .btn-style.disabled {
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
        gap: 16px;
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
        // box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
        //   2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset;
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
  }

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
      overflow: hidden;
      transition: all 0.3s ease;
      min-height: 0;
      background-color: #272f38;
      border-radius: 8px;
      box-shadow: -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
        2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
        -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
      padding: 10px;
      .left-area {
        display: flex;
        width: 100%;
        height: 100%;
        min-height: 0;
        overflow: hidden;

        .navigator-panel {
          flex: 0 0 260px;
          width: 260px;
          height: 100%;
          min-height: 0;

          .card-box {
            display: flex;
            flex-direction: column;
            height: 100%;
            min-height: 0;
            margin-bottom: 0;
            box-sizing: border-box;
          }

          .list-container {
            flex: 1;
            min-height: 0;
            overflow: hidden;
          }
        }

        .main {
          flex: 1;
          min-height: 0;
          padding: 0 5px;
          box-sizing: border-box;
          overflow-y: auto;
          .content {
          }
        }
      }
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

  /* 自定义图标样式 */
  :deep(svg.icon) {
    color: #febf3b;
  }

  .title {
    margin: 10px 0;
    text-align: center;
    font-size: 18px;
    font-weight: 700;
  }
  :deep(.body) {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    align-items: center;
    margin-bottom: 5px;
    // padding: 5px 0;
    background-color: #efefef;
    .img-area {
      width: 33%;
      margin-bottom: 5px;
      .name {
        color: #000;
        text-align: center;
      }
    }
    .el-image {
      margin: 0px 2px;
      width: 100%;
      height: 480px;
      .el-image__inner {
        width: 100%;
        height: 100%;
      }
    }
    .invalid {
      display: inline-block;
      background-color: rgb(210, 150, 148);
      padding: 4px 8px;
      border-radius: 4px;
      color: #fff;
      cursor: pointer;
    }
    .effective {
      display: inline-block;
      background-color: rgb(0, 176, 80);
      padding: 4px 8px;
      border-radius: 4px;
      color: #fff;
      cursor: pointer;
    }
    .center {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
    }
    .section-empty {
      width: 100%;
      min-height: 180px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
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
.card-box {
  background-color: #272f38;
  border-radius: 12px;
  padding: 10px;
  margin-bottom: 10px;
  box-shadow: -2px -2px 10px 0px #00122d59 inset, 2px 2px 10px 0px #00122d59 inset,
    -4px 0px 10px 0px #00081359 inset, 4px 0px 10px 0px #00081359 inset;

  &.bottom-card {
    margin-bottom: 0;
  }

  .inner-card {
    background-color: #3f444d;
    height: 40px;
    border-radius: 8px;
    padding: 4px 6px 4px 6px;
    box-shadow: -2px -2px 10px 0px #00122d59 inset, 2px 2px 10px 0px #00122d59 inset,
      -4px 0px 10px 0px #00081359 inset, 4px 0px 10px 0px #00081359 inset;
    margin-bottom: 10px;

    .icon-container {
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 100%;

      .icon-item {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 30px;
        height: 30px;
        border-radius: 6px;
        cursor: pointer;
        transition: all 0.3s ease;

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
  }

  .search-box-container {
    margin-bottom: 10px;

    .list-search {
      :deep(.el-input__wrapper) {
        background-color: #3f444d !important;
        box-shadow: none !important;
        border-radius: 6px !important;
        height: 30px !important;
        padding: 1px 11px !important;
      }
      :deep(.el-input__inner) {
        color: #ffffff !important;
        height: 28px !important;
        line-height: 28px !important;
        background-color: transparent !important;
        border: none !important;
        box-shadow: none !important;
        caret-color: #ffffff;

        &::placeholder {
          color: #a7abb1 !important;
        }
      }
    }
  }

  .list-container {
    .el-scrollbar {
      height: 100%;

      :deep(.el-scrollbar__bar) {
        opacity: 0.3;

        &:hover {
          opacity: 0.5;
        }
      }

      :deep(.el-scrollbar__bar.is-vertical) {
        width: 6px;
      }

      :deep(.el-scrollbar__thumb) {
        background-color: rgba(255, 255, 255, 0.5);
        border-radius: 3px;
      }
    }

    .filter-tree {
      background: transparent;

      :deep(.el-tree-node__content) {
        height: 40px;
        margin-bottom: 2px;
        padding-left: 10px !important;
        border-radius: 6px;
        font-family: PingFangSC-Semibold;
        font-size: 14px;
        font-weight: 700;
        line-height: 35px;
        color: #ffffff;
        // background: linear-gradient(
        //   180deg,
        //   #72727a 0%,
        //   #6b6b73 45%,
        //   #5d5d64 52%,
        //   #48494d 100%
        // );
        background-color: #3f444d;
        box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
          4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
          -4px -4px 10px 0px rgba(59, 68, 81, 0.5), 6px 6px 10px 0px rgba(0, 0, 0, 0.5);
        // color: #ffffff;
        // box-shadow: inset 0px 1px 0px 0px rgba(255, 255, 255, 0.33);

        &:hover {
          filter: brightness(1.1);
        }
      }

      :deep(.el-tree-node.is-current > .el-tree-node__content) {
        background: #febf3b !important;
        color: #000000;
        font-weight: 500;
        box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
          -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
        // box-shadow: inset 0 2px 9px 4px #a55800;
        // color: #131415;
      }
    }
  }

  .process-anchor-link {
    color: #fff;
    cursor: pointer;
    line-height: 28px;

    &.disabled {
      // color: rgba(217, 238, 252, 0.55);
      cursor: default;
    }
  }

  .process-section {
    scroll-margin-top: 10px;
  }

  .menu-list {
    background: transparent;
    border: none;

    .list-item {
      background-color: #3f444d;
      color: #ffffff;
      border-radius: 8px;
      font-size: 14px;
      transition: all 0.3s ease;
      box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
        4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
        -4px -4px 10px 0px rgba(59, 68, 81, 0.5), 6px 6px 10px 0px rgba(0, 0, 0, 0.5);

      // background-color: #3f444d;
      // color: #ffffff;
      // border-radius: 8px;
      // font-size: 14px;
      // transition: all 0.3s ease;
      // box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
      //   4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
      //   -4px -4px 10px 0px rgba(59, 68, 81, 0.5),
      //   6px 6px 10px 0px rgba(0, 0, 0, 0.5);
      height: 36px;
      margin-bottom: 4px;
      position: relative;

      &:hover {
        filter: brightness(1.1);
      }

      &.active {
        background-color: #febf3b;
        color: #000000;
        font-weight: 500;
        box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
          -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
        // background-color: #febf3b;
        // color: #000000;
        // font-weight: 500;
        // box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
        //   -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;

        .mana-opt::before {
          background: #000 !important;
        }
      }

      .mana-opt {
        display: block;
        padding: 0 15px;
        line-height: 36px;
        text-align: left;

        &::before {
          position: absolute;
          top: 16px;
          left: 25px;
          width: 5px;
          height: 5px;
          content: "";
          background-color: #fff;
          border-radius: 50%;
        }
      }
    }
  }
}
</style>
