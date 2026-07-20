<template>
  <div class="app-container">
    <page-header
      :show-import="true"
      :show-export="true"
      :show-add-icon="false"
      :show-delete-icon="false"
      :show-file-icon="true"
      :show-search-icon="false"
      :show-search-box="false"
      :show-refresh-icon="true"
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
      <el-card class="box-card">
        <template #header>
          <div class="card-header">
            <span>{{ $t("systemInfo.title") }}</span>
          </div>
        </template>

        <el-form
          :model="formData"
          :rules="rules"
          ref="formRef"
          label-width="120px"
          label-position="left"
        >
          <el-row :gutter="20">
            <!-- 左侧表单字段 -->
            <el-col :span="16">
              <el-form-item
                :label="$t('systemInfo.cn')"
                prop="companyNameCn"
                style="max-width: 350px"
              >
                <el-input
                  v-model="formData.companyNameCn"
                  :placeholder="$t('systemInfo.cnPrompt')"
                ></el-input>
              </el-form-item>
              <el-form-item
                :label="$t('systemInfo.en')"
                prop="companyNameEn"
                style="max-width: 350px"
              >
                <el-input
                  v-model="formData.companyNameEn"
                  :placeholder="$t('systemInfo.enPrompt')"
                ></el-input>
              </el-form-item>
              <el-form-item
                :label="$t('systemInfo.name')"
                prop="systemName"
                style="max-width: 350px"
              >
                <el-input
                  v-model="formData.systemName"
                  :placeholder="$t('systemInfo.namePrompt')"
                ></el-input>
              </el-form-item>
              <el-form-item
                :label="$t('systemInfo.abbreviation')"
                prop="systemShortName"
                style="max-width: 350px"
              >
                <el-input
                  v-model="formData.systemShortName"
                  :placeholder="$t('systemInfo.abbreviationPrompt')"
                ></el-input>
              </el-form-item>
            </el-col>

            <!-- 右侧Logo上传 -->
            <el-col :span="8">
              <div class="logo-container">
                <div class="logo-title">{{ $t("systemInfo.logo") }}</div>
                <div class="logo-upload">
                  <image-upload
                    v-model="formData.logoUrl"
                    :limit="1"
                    :fileSize="2"
                    :fileType="['png', 'jpg', 'jpeg']"
                    :isShowTip="true"
                    pathName="logo"
                  />
                </div>
              </div>
            </el-col>
          </el-row>
        </el-form>
      </el-card>
    </div>

    <!-- 添加进度条组件 -->
    <progress-bar ref="progressBarRef" @complete="onProgressComplete" />
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import { Refresh } from "@element-plus/icons-vue";
import PageHeader from "@/components/PageHeader/index.vue";
import {
  basicCompany,
  addModifyCompanyd,
  editModifyCompanyd,
} from "@/api/system/basiconfiguration";

// 引入进度条组件
import ProgressBar from "@/components/ProgressBar/index.vue";
import { useI18n } from "vue-i18n";
const { t } = useI18n();

// 进度条引用
const progressBarRef = ref(null);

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
const formData = reactive({
  companyIds: "",
  companyNameCn: "",
  companyNameEn: "",
  systemName: "",
  systemShortName: "",
  logoUrl: "",
});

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
};

// 页面初始化获取系统信息
onMounted(() => {
  getSystemInfo();
});

// 获取系统信息
const getSystemInfo = () => {
  loading.value = true;
  // 启动进度条
  progressBarRef.value.start();

  // 调用API获取系统信息
  basicCompany("1")
    .then((res) => {
      if (res.code == 200) {
        const data = res.data;
        // 填充表单数据
        formData.companyIds = data.companyIds || "";
        formData.companyNameCn = data.companyName || "";
        formData.companyNameEn = data.companyEn || "";
        formData.systemName = data.systemName || "";
        formData.systemShortName = data.nickName || "";
        formData.logoUrl = data.logoPath || "";
      } else {
        // 没有数据时设置为空
        formData.companyIds = "";
        formData.companyNameCn = "";
        formData.companyNameEn = "";
        formData.systemName = "";
        formData.systemShortName = "";
        formData.logoUrl = "";
      }
      loading.value = false;
      // 完成进度条
      progressBarRef.value.complete();
    })
    .catch((error) => {
      console.error("获取系统信息失败:", error);
      loading.value = false;
      // 完成进度条
      progressBarRef.value.complete();
      ElMessage.error("获取系统信息失败");
    });
};

// 提交表单
const submitForm = () => {
  formRef.value.validate((valid) => {
    if (!valid) return;

    loading.value = true;
    // 启动进度条
    progressBarRef.value.start();

    // 准备提交的数据
    const submitData = {
      companyName: formData.companyNameCn,
      companyEn: formData.companyNameEn,
      systemName: formData.systemName,
      nickName: formData.systemShortName,
      logoPath: formData.logoUrl,
    };

    // 根据companyIds判断是新增还是编辑
    if (formData.companyIds) {
      // 编辑操作需要添加companyIds
      submitData.companyIds = formData.companyIds;
      editModifyCompanyd(submitData)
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
      addModifyCompanyd(submitData)
        .then((res) => {
          loading.value = false;
          // 完成进度条
          progressBarRef.value.complete();
          if (res.code === 200) {
            ElMessage.success(t("systemInfo.updateSuccess"));
            // 刷新数据以获取新的companyIds
            getSystemInfo();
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

// 重置表单
const resetForm = () => {
  ElMessageBox.confirm("确定要重置表单吗?", "提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  })
    .then(() => {
      formRef.value.resetFields();
      getSystemInfo();
      ElMessage.info("表单已重置");
    })
    .catch(() => {});
};

// 处理左侧图标点击
const handleIconClick = (icon) => {
  console.log("点击图标:", icon);

  switch (icon) {
    case "add":
      ElMessage.info("添加模式");
      break;
    case "delete":
      ElMessage.info("删除模式");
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
</script>

<style lang="scss" scoped>
.app-container {
  border-radius: 8px;
  padding: 10px;
  background-color: #272f38;
  min-height: calc(100vh - 140px);
  display: flex;
  flex-direction: column;
}

.system-info-container {
  margin-top: 16px;
  flex: 1;

  .box-card {
    background-color: #3f444d;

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
    color: #fff;

    .header-buttons {
      display: flex;
      gap: 10px;
    }
  }

  :deep(.el-form) {
    margin-top: 10px;
  }

  :deep(.el-form-item) {
    margin-bottom: 25px;
  }

  :deep(.el-form-item__label) {
    color: #fff;
    font-weight: normal;
    padding-right: 10px;
  }

  :deep(.el-input__wrapper) {
    // background-color: #ccd4db;
    background-color: #ffffff;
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
}
</style>
