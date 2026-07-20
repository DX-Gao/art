<template>
  <div class="app-container">
    <page-header
      :show-import="true"
      :show-export="true"
      :show-add-icon="true"
      :show-delete-icon="true"
      :show-file-icon="true"
      :show-search-icon="false"
      :show-search-box="true"
      :show-refresh-icon="true"
      :show-print-icon="false"
      :show-approval-icon="false"
      @search="handleSearch"
      @reset="handleReset"
      @action="handleAction"
      @icon-click="handleIconClick"
    >
      <template #extra-buttons>
        <div class="icon-item" @click="handleRefresh">
          <el-icon><refresh /></el-icon>
        </div>
      </template>
    </page-header>

    <!-- 系统基本信息表单 -->
    <div class="system-info-container">
      <div class="box-card">
        <div class="card-header">
          <span>项目基本信息</span>
        </div>
        <div style="width: 40%; margin: 0 auto">
          <el-form
            :model="formData"
            :rules="rules"
            ref="formRef"
            label-width="120px"
            label-position="left"
          >
            <!-- 左侧表单字段 -->

            <!-- 左侧表单字段 -->
            <el-form-item
              label="项目名称"
              prop="projectName"
              style="max-width: 100%"
            >
              <el-input
                v-model="formData.projectName"
                :placeholder="$t('systemInfo.cnPrompt')"
              ></el-input>
            </el-form-item>
            <el-form-item
              label="产品图号"
              prop="drawingNo"
              style="max-width: 100%"
            >
              <el-input
                v-model="formData.drawingNo"
                :placeholder="$t('systemInfo.enPrompt')"
              ></el-input>
            </el-form-item>
            <el-form-item label="版本" prop="pversion" style="max-width: 100%">
              <el-input
                v-model="formData.pversion"
                :placeholder="$t('systemInfo.namePrompt')"
              ></el-input>
            </el-form-item>
            <el-form-item
              label="产品名称"
              prop="productName"
              style="max-width: 100%"
            >
              <el-input
                v-model="formData.productName"
                :placeholder="$t('systemInfo.abbreviationPrompt')"
              ></el-input>
            </el-form-item>
            <el-form-item
              label="产品编号/令号"
              prop="productOrdernumberNo"
              style="max-width: 100%"
              class="custom-form-item"
            >
              <el-input
                v-model="formData.productOrdernumberNo"
                :placeholder="$t('systemInfo.abbreviationPrompt')"
                style="flex: 1"
              ></el-input>
            </el-form-item>
            <el-form-item
              label="容器类别"
              prop="vesselType"
              style="max-width: 100%"
            >
              <el-input
                v-model="formData.vesselType"
                :placeholder="$t('systemInfo.abbreviationPrompt')"
              ></el-input>
            </el-form-item>
            <el-form-item
              label="容器位号"
              prop="vesselNumber"
              style="max-width: 100%"
            >
              <el-input
                v-model="formData.vesselNumber"
                :placeholder="$t('systemInfo.abbreviationPrompt')"
              ></el-input>
            </el-form-item>
            <el-form-item
              label="所属体系"
              prop="starndardSystem"
              style="max-width: 100%"
            >
              <el-select
                v-model="formData.starndardSystem"
                placeholder="请选择"
              >
                <el-option
                  v-for="item in systemDict"
                  :key="item.dictLabel"
                  :label="item.dictLabel"
                  :value="item.dictLabel"
                >
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item
              label="焊接工艺负责人"
              prop="weldingTcManager"
              style="max-width: 100%"
            >
              <el-input
                v-model="formData.weldingTcManager"
                :placeholder="$t('systemInfo.abbreviationPrompt')"
              ></el-input>
            </el-form-item>
            <el-form-item
              label="项目状态"
              prop="pstatus"
              style="max-width: 100%"
            >
              <el-select v-model="formData.pstatus" placeholder="请选择">
                <el-option
                  v-for="item in options"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                  :disabled="item.disabled"
                >
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item
              label="父级项目"
              prop="parentId"
              style="max-width: 100%"
            >
              <el-tree-select
                v-model="formData.parentId"
                :data="productTree"
                :props="getTreeSelectProps"
                value-key="id"
                placeholder="请选择"
                check-strictly
              />
            </el-form-item>
          </el-form>
        </div>
      </div>
    </div>
    <div style="padding-top: 5px">
      <div style="display: flex; justify-content: end">
        <div
          style="
            padding: 4px 12px;
            border-radius: 6px;
            background: #fcfefd;
            color: #272f38;
            font-size: 16px;
            box-shadow: -4px 6px 4px 0 rgba(255, 255, 255, 0.3) inset,
              4px -4px 4px 0 rgba(0, 0, 0, 0.35) inset,
              -4px -4px 12px 0 rgba(59, 68, 81, 0.75),
              6px 6px 12px 0 rgba(0, 0, 0, 0.75);
            margin-right: 10px;
          "
        >
          取消
        </div>
        <div
          @click="submitForm"
          style="
            padding: 4px 12px;
            border-radius: 6px;
            background: #febf3b;
            color: #272f38;
            font-size: 16px;
            box-shadow: -4px 6px 4px 0 rgba(255, 255, 255, 0.3) inset,
              4px -4px 4px 0 rgba(0, 0, 0, 0.35) inset,
              -4px -4px 12px 0 rgba(59, 68, 81, 0.75),
              6px 6px 12px 0 rgba(0, 0, 0, 0.75);
          "
        >
          保存
        </div>
      </div>
    </div>

    <!-- 添加进度条组件 -->
    <progress-bar ref="progressBarRef" @complete="onProgressComplete" />
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted, onBeforeMount } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import { Refresh } from "@element-plus/icons-vue";
import PageHeader from "@/components/PageHeader/index.vue";
import {
  getProjectListTree,
  getDict,
  addProject,
  updateProject,
  getProjectDetail,
  delProject,
} from "@/api/project/index.js";
import useUserStore from "@/store/modules/user";
import { useRoute } from "vue-router";

// 引入进度条组件
import ProgressBar from "@/components/ProgressBar/index.vue";
import { useI18n } from "vue-i18n";
// const { vd_process_system_type } = proxy.useDict("vd_process_system_type");
const { t } = useI18n();

// 进度条引用
const progressBarRef = ref(null);

const route = useRoute();
const userStore = useUserStore();

// 进度条完成回调
const onProgressComplete = () => {
  console.log("进度条加载完成");
};
// const baseApi = import.meta.env.VITE_APP_BASE_API || "";
// console.log("baseApi 111111111111111111", baseApi);

// 加载状态
const loading = ref(false);
const formRef = ref(null);

// 表单数据
const formData = ref({
  projectId: "",
  projectName: "内蒙古鑫元项目",
  drawingNo: "ZS23-E113-01",
  pversion: "00",
  productName: "储液器",
  productOrdernumberNo: "25LJ220-229,26LJ001",
  vesselType: "II",
  vesselNumber: "02E02D05b",
  starndardSystem: "美标",
  weldingTcManager: "郭力侨",
  pstatus: "0",
  parentId: "",
});

// 表单验证规则
const rules = {
  projectName: [
    { required: true, message: t("systemInfo.cnPrompt"), trigger: "blur" },
    { max: 100, message: t("systemInfo.100Length"), trigger: "blur" },
  ],
  drawingNo: [
    { required: true, message: t("systemInfo.enPrompt"), trigger: "blur" },
    { max: 200, message: t("systemInfo.200Length"), trigger: "blur" },
  ],
  pversion: [
    { required: true, message: t("systemInfo.namePrompt"), trigger: "blur" },
    { max: 100, message: t("systemInfo.100Length"), trigger: "blur" },
  ],
  productName: [
    {
      required: true,
      message: t("systemInfo.abbreviationPrompt"),
      trigger: "blur",
    },
    { max: 50, message: t("systemInfo.50Length"), trigger: "blur" },
  ],
};

const options = [
  {
    value: "0",
    label: "开始",
  },
  {
    value: "1",
    label: "完成",
  },
  {
    value: "2",
    label: "关闭",
  },
];

// 页面初始化获取系统信息
onMounted(() => {
  // getSystemInfo();
  getProjectTree();
  setTimeout(() => {
    getDictList();
  }, 1000);
});

// 获取系统信息
const getSystemInfo = () => {
  loading.value = true;
  // 启动进度条
  progressBarRef.value.start();
};

const systemDict = ref([]);
// 获取字典
const getDictList = async () => {
  const companyId = sessionStorage.getItem("companyId");
  const data = {
    dictType: "vd_process_system_type",
    companyId: companyId,
  };
  console.log(data, "data111111111111111");
  const res = await getDict(data);
  if (res.code == 200) {
    // options.value = res.data;
    systemDict.value = res.data;
  }
};

const productTree = ref([]);
const getProjectTree = async () => {
  const res = await getProjectListTree();
  if (res.code == 200) {
    productTree.value = res.data;
  }
};

const getTreeSelectProps = computed(() => {
  return {
    value: "id",
    label: "label",
    children: "children",
  };
});

// 提交表单
const submitForm = () => {
  formRef.value.validate((valid) => {
    if (!valid) return;

    loading.value = true;
    // 启动进度条
    progressBarRef.value.start();

    // 根据projectId判断是新增还是编辑
    if (formData.value.projectId) {
      // 编辑操作需要添加projectId
      // submitData.projectId = formData.projectId;
      updateProject(formData.value)
        .then((res) => {
          loading.value = false;
          // 完成进度条
          progressBarRef.value.complete();
          if (res.code === 200) {
            ElMessage.success(t("systemInfo.updateSuccess"));
            // 刷新数据
            getSystemInfo();
          } else {
            ElMessage.error(res.msg || t("systemInfo.updateFail"));
          }
        })
        .catch((error) => {
          loading.value = false;
          // 完成进度条
          progressBarRef.value.complete();
          console.error("更新系统基本信息失败:", error);
          ElMessage.error(t("systemInfo.updateFail"));
        });
    } else {
      // 新增操作
      addProject(formData.value)
        .then((res) => {
          loading.value = false;
          // 完成进度条
          progressBarRef.value.complete();
          if (res.code === 200) {
            ElMessage.success(t("systemInfo.updateSuccess"));
            // 刷新数据以获取新的projectId
            // getSystemInfo();
          } else {
            ElMessage.error(res.msg || t("systemInfo.updateFail"));
          }
        })
        .catch((error) => {
          loading.value = false;
          // 完成进度条
          progressBarRef.value.complete();
          console.error("保存系统基本信息失败:", error);
          ElMessage.error(t("systemInfo.updateFail"));
        });
    }
  });
};

// 获取数据
const fetchData = async (id) => {
  const data = {
    projectId: id,
  };
  const res = await getProjectDetail(data);
  if (res.code == 200) {
    formData.value = res.data;
  }
};

// 重置表单
const resetForm = () => {
  formData.value = {
    projectId: "",
    projectName: "",
    drawingNo: "",
    pversion: "",
    productName: "",
    productOrdernumberNo: "",
    vesselType: "",
    vesselNumber: "",
    starndardSystem: "",
    weldingTcManager: "",
    pstatus: "0",
    parentProject: "",
  };
  if (formRef.value) {
    formRef.value.resetFields();
  }
  // formRef.value.resetFields();
};

// 处理左侧图标点击
const handleIconClick = (icon) => {
  console.log("点击图标:", icon);

  switch (icon) {
    case "add":
      // ElMessage.info("添加模式");
      resetForm();
      break;
    case "delete":
      handleDeleteData();
      break;
    case "file":
      // 文件图标用于保存表单
      submitForm();
      break;
    case "search":
      ElMessage.info("搜索模式");
      break;
    case "refresh":
      // 刷新图标用于刷新表单
      handleRefresh();
      break;
    case "import":
      ElMessage.info("导入功能");
      break;
    case "export":
      ElMessage.info("导出功能");
      break;
    default:
      ElMessage.info(`切换到${icon}模式`);
  }
};

// 处理搜索
const handleSearch = (searchValue) => {
  console.log("搜索内容:", searchValue);
  loading.value = true;

  // 启动进度条
  progressBarRef.value.start();

  // 模拟API请求
  setTimeout(() => {
    loading.value = false;
    // 完成进度条
    progressBarRef.value.complete();
    ElMessage.success("搜索完成");
  }, 500);
};

// 处理重置
const handleReset = () => {
  console.log("重置搜索");

  // 启动进度条
  progressBarRef.value.start();

  // 模拟API请求
  setTimeout(() => {
    // 完成进度条
    progressBarRef.value.complete();
    ElMessage.success("重置完成");
  }, 500);
};

// 处理刷新
const handleRefresh = () => {
  console.log("刷新数据");
  ElMessageBox.confirm(t("systemInfo.sureReset"), t("systemInfo.prompt"), {
    confirmButtonText: t("common.confirm"),
    cancelButtonText: t("common.cancel"),
    type: "warning",
  })
    .then(() => {
      loading.value = true;
      // 启动进度条
      progressBarRef.value.start();
      formRef.value.resetFields();
      getSystemInfo();
      // ElMessage.success('数据已刷新')
    })
    .catch(() => {
      // 用户取消操作，无需显示进度条
    });
};

// 处理操作按钮
const handleAction = (actionInfo) => {
  const { type, searchValue } = actionInfo;
  console.log("操作类型:", type, "搜索内容:", searchValue);

  setTimeout(() => {
    switch (type) {
      case "add":
        ElMessage.success("点击了新增按钮");
        break;
      case "edit":
        ElMessage.success("点击了修改按钮");
        break;
      case "delete":
        ElMessage.success("点击了删除按钮");
        break;
      case "import":
        ElMessage.success("点击了导入按钮");
        break;
      case "export":
        ElMessage.success("点击了导出按钮");
        break;
      default:
        break;
    }
  }, 300);
};

// 处理删除
const handleDeleteData = () => {
  ElMessageBox.confirm(
    "是否删除当前项目？确认则软删除，取消则取消删除",
    "提示",
    {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning",
    }
  )
    .then(() => {
      const data = {
        projectIds: [projectId.value],
      };
      delProject(data).then((res) => {
        if (res.code == 200) {
          ElMessage({
            type: "success",
            message: "删除成功!",
          });
        }
      });
      // ElMessage({
      //   ype: "success",
      //   message: "删除成功!",
      // });
    })
    .catch(() => {
      ElMessage({
        type: "info",
        message: "已取消删除",
      });
    });
};

let globalTreeStyle = null;
// 全局样式注入
const injectGlobalStyle = () => {
  // 如果已有样式，先移除
  if (globalTreeStyle) {
    document.head.removeChild(globalTreeStyle);
  }

  globalTreeStyle = document.createElement("style");
  globalTreeStyle.innerHTML = `
    /* 最高优先级的样式覆盖 - 针对树选择器的所有可能状态 */
    .custom-dark-tree .el-tree,
    .custom-dark-tree .el-tree-node,
    .custom-dark-tree .el-tree-node__content,
    .custom-dark-tree .el-tree-node.is-current > .el-tree-node__content,
    .custom-dark-tree .el-tree-node.is-checked > .el-tree-node__content,
    .custom-dark-tree .el-tree-node:focus > .el-tree-node__content,
    .custom-dark-tree .el-tree-node.is-expanded > .el-tree-node__content,
    .custom-dark-tree .el-tree-node:hover > .el-tree-node__content {
      background-color: transparent !important;
      background: transparent !important;
      border-color: transparent !important;
    }

    .custom-dark-tree .el-tree-node__content {
      background-color: transparent !important;
      background: transparent !important;
      color: #f4f4f4 !important;
      border: none !important;
    }

    .custom-dark-tree .el-tree-node__content:hover {
      background-color: rgba(255, 255, 255, 0.1) !important;
      background: rgba(255, 255, 255, 0.1) !important;
    }

    .custom-dark-tree .el-tree-node.is-current > .el-tree-node__content,
    .custom-dark-tree .el-tree-node.is-checked > .el-tree-node__content {
      background-color: transparent !important;
      background: transparent !important;
      color: #febf3b !important;
      font-weight: normal !important;
    }

    .custom-dark-tree .el-tree-node.is-current > .el-tree-node__content:hover,
    .custom-dark-tree .el-tree-node.is-checked > .el-tree-node__content:hover {
      background-color: rgba(255, 255, 255, 0.1) !important;
      background: rgba(255, 255, 255, 0.1) !important;
    }

    /* 针对下拉弹出框的样式 - 使用更具体的选择器 */
    .el-popper[class*="el-tree-select"] .custom-dark-tree .el-tree-node__content,
    .el-popup-parent--hidden .el-tree-select .custom-dark-tree .el-tree-node__content {
      background-color: transparent !important;
      background: transparent !important;
    }

    .el-popper[class*="el-tree-select"] .custom-dark-tree .el-tree-node.is-current > .el-tree-node__content,
    .el-popper[class*="el-tree-select"] .custom-dark-tree .el-tree-node.is-checked > .el-tree-node__content,
    .el-popup-parent--hidden .el-tree-select .custom-dark-tree .el-tree-node.is-current > .el-tree-node__content,
    .el-popup-parent--hidden .el-tree-select .custom-dark-tree .el-tree-node.is-checked > .el-tree-node__content {
      background-color: transparent !important;
      background: transparent !important;
      color: #febf3b !important;
    }

    /* 针对Element Plus内部特定类名的覆盖 */
    .el-tree-select-dropdown .el-tree-node__content,
    .el-tree-select__dropdown .el-tree-node__content {
      background-color: transparent !important;
      background: transparent !important;
    }

    .el-tree-select-dropdown .el-tree-node.is-current > .el-tree-node__content,
    .el-tree-select-dropdown .el-tree-node.is-checked > .el-tree-node__content,
    .el-tree-select__dropdown .el-tree-node.is-current > .el-tree-node__content,
    .el-tree-select__dropdown .el-tree-node.is-checked > .el-tree-node__content {
      background-color: transparent !important;
      background: transparent !important;
      color: #febf3b !important;
    }

    /* 设置下拉框的整体背景 */
    .el-tree-select__dropdown,
    .el-tree-select-dropdown {
      background-color: #3f444d !important;
      border: 1px solid rgba(255, 255, 255, 0.1) !important;
      border-radius: 8px !important;
    }
  `;
  document.head.appendChild(globalTreeStyle);
  console.log(globalTreeStyle, "222222222222222");
  return globalTreeStyle;
};

let styleElement = null;

onBeforeMount(() => {
  styleElement = injectGlobalStyle();
});

// 组件卸载时清理样式
onUnmounted(() => {
  if (globalTreeStyle) {
    document.head.removeChild(globalTreeStyle);
    globalTreeStyle = null;
  }
});
const projectId = ref();
// 监听params参数
watch(
  () => route.query,
  (newParams, oldParams) => {
    console.log("params变化11111111111111:", newParams);
    // 例如：获取ID参数
    if (newParams.projectId) {
      projectId.value = newParams.projectId;
      fetchData(newParams.projectId);
    } else {
      resetForm();
    }
  },
  { deep: true, immediate: true }
);
</script>

<style lang="scss" scoped>
.app-container {
  // border-radius: 8px;
  // padding: 10px;
  background-color: #272f38;
  // min-height: calc(100vh - 140px);
  // display: flex;
  // flex-direction: column;

  padding: 10px;
  height: calc(100vh - 123px);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.system-info-container {
  // margin-top: 16px;
  flex: 1;
  border-radius: 10px;
  background: #dbdee2;
  box-shadow: -4px 6px 4px 0 rgba(255, 255, 255, 0.25) inset,
    4px -4px 4px 0 rgba(0, 0, 0, 0.25) inset,
    -4px -4px 10px 0 rgba(59, 68, 81, 0.5), 6px 6px 10px 0 rgba(0, 0, 0, 0.5);

  overflow: auto;
  &::-webkit-scrollbar {
    display: none; /* 隐藏滚动条 */
    width: 0 !important; /* 确保没有滚动条宽度 */
  }

  /* 隐藏 Firefox 浏览器的滚动条 */
  scrollbar-width: none; /* Firefox */

  /* 隐藏 IE/Edge 浏览器的滚动条 */
  -ms-overflow-style: none; /* IE and Edge */

  // .box-card {
  //   // background-color: #fff;
  //   // background-color: #3f444d;

  //   :deep(.el-card__header) {
  //     padding: 12px 20px;
  //     border-bottom: 1px solid #2c3038;
  //   }

  //   :deep(.el-card__body) {
  //     padding: 20px;
  //   }
  // }

  .card-header {
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 30px;
    color: #272f38;
    text-align: center;
    font-family: "Alibaba PuHuiTi 3.0";
    font-size: 28px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    // color: #333;

    .header-buttons {
      display: flex;
      gap: 10px;
    }
  }

  :deep(.el-form) {
    margin-top: 10px;
    margin: 0px auto;
  }

  :deep(.el-form-item) {
    margin-bottom: 10px;
  }

  :deep(.el-form-item__label) {
    // color: #333;
    font-weight: normal;
    padding-right: 10px;
  }

  :deep(.el-input__wrapper) {
    // background-color: #ccd4db;
    // background-color: #fff;
    // box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
    //   2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset;
    // border-color: transparent;
    // border-radius: 8px;

    border-radius: 8px;
    border: 0.5px solid rgba(255, 255, 255, 0.4);
    background: linear-gradient(
        318deg,
        rgba(0, 0, 0, 0.4) 0%,
        rgba(255, 255, 255, 0.4) 105.18%
      ),
      #f0f0f3;
    background-blend-mode: soft-light, normal;
    box-shadow: -2.5px -2.5px 5px 0 #fafbff inset,
      2.5px 2.5px 5px 0 #a6abbd inset;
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
    background-color: #ccd4db;
    // background-color: #fff;
    border-radius: 10px;
  }
  :deep(.el-select__wrapper) {
    // background-color: #ccd4db !important;
    // // background-color: #fff !important;
    // box-shadow: none !important;
    // border: 1px solid #333;

    border-radius: 8px;
    border: 0.5px solid rgba(255, 255, 255, 0.4);
    background: linear-gradient(
        318deg,
        rgba(0, 0, 0, 0.4) 0%,
        rgba(255, 255, 255, 0.4) 105.18%
      ),
      #f0f0f3 !important;
    background-blend-mode: soft-light, normal;
    box-shadow: -2.5px -2.5px 5px 0 #fafbff inset,
      2.5px 2.5px 5px 0 #a6abbd inset;
  }
  // :deep(.el-select__selected-item) {
  //   span {
  //     color: #8d9197;
  //   }
  // }
  .el-select__wrapper,
  .el-select.el-select--default .el-select__wrapper {
    box-shadow: inset;
  }
  .el-select,
  .el-select.el-select--default {
    height: auto !important;
  }
}

:deep(.el-input__wrapper) {
  // background-color: #ccd4db;
  // box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
  //   2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset;
  background: linear-gradient(
      318deg,
      rgba(0, 0, 0, 0.4) 0%,
      rgba(255, 255, 255, 0.4) 105.18%
    ),
    #f0f0f3;
  background-blend-mode: soft-light, normal;
  box-shadow: -2.5px -2.5px 5px 0 #fafbff inset, 2.5px 2.5px 5px 0 #a6abbd inset;
  border-color: transparent;
  border-radius: 8px;
}
:deep(.el-form-item__label) {
  color: #272f38;
}
</style>
