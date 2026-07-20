<template>
  <div class="app-container">
    <div class="header-container" style="height: 100vh">
      <!--使用栅栏布局组件-->
      <GridLayout
        ref="gridLayoutRef"
        v-model:showRightPanel="showDetailPanel"
        :showGridIcon="showGridIcon"
        :defaultRightPanelWidth="33"
        @panel-toggle="handlePanelToggle"
      >
        <!--左侧面板内容-->
        <template #left-panel>
          <!--页面头部-->
          <div class="header-container">
            <page-header
              ref="pageHeaderRef"
              :searchPlaceholder="`请输入搜索内容`"
              :searchInputValue="currentSearchText"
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
              @search="handleSearch"
              @clear="handleClear"
              @icon-click="handleIconClick"
              class="custom-header"
            >
            </page-header>
          </div>

          <!--自定义表格-->
          <div class="table-container" ref="tableContainerRef">
            <custom-table
              ref="customTableRef"
              :data="tableData"
              :columns="columns"
              :show-selection="true"
              :showTotalCount="true"
              :height="tableHeight"
              :loading="loading"
              height="100%"
              @selection-change="handleSelectionChange"
              @column-change="handleColumnChange"
              @row-click="handleRowClick"
              @cell-update="handleCellUpdate"
            >
              <template #action="{ row }">
                {{ row.factory }}
              </template>
            </custom-table>
          </div>
        </template>

        <template #right-panel>
          <h3 class="panel-title">{{ isAddMode ? `新增车间` : `车间详情` }}</h3>
          <div class="right-content">
            <div v-if="!DICTDetail && !isAddMode" class="info-placeholder">
              请选择一条记录查看详细信息
            </div>
            <div v-else class="detail-content" style="padding: 10px">
              <div v-if="DICTDetailLoading" class="loading-indicator">
                加载中...
              </div>
              <div v-else>
                <!--编辑表单-->
                <el-form
                  ref="editFormRef"
                  :model="detailForm"
                  :rules="formRules"
                  class="edit-form"
                  label-width="100px"
                >
                  <div class="detail-section">
                    <!-- <div class="section-title">车间号：</div> -->
                    <div class="section-value">
                      <el-form-item prop="workshopId" label="车间号:">
                        <div class="input-wrapper">
                          <el-input
                            v-model="detailForm.workshopId"
                            placeholder="请输入车间号"
                            :disabled="!isAddMode"
                          />
                        </div>
                      </el-form-item>
                    </div>
                  </div>
                  <div class="detail-section">
                    <!-- <div class="section-title">车间名称：</div> -->
                    <div class="section-value">
                      <el-form-item prop="workshopName" label="车间名称:">
                        <div class="input-wrapper">
                          <el-input
                            v-model="detailForm.workshopName"
                            placeholder="请输入车间名称"
                          />
                        </div>
                      </el-form-item>
                    </div>
                  </div>
                  <div class="detail-section">
                    <!-- <div class="section-title">所属分厂：</div> -->
                    <div class="section-value">
                      <el-form-item prop="factory" label="所属分厂:">
                        <div class="input-wrapper">
                          <el-select
                            v-model="detailForm.factory"
                            placeholder="请选择所属分厂"
                            clearable
                          >
                            <el-option
                              v-for="item in factoryList"
                              :key="item.id"
                              :label="item.companyName"
                              :value="item.companyName"
                            ></el-option>
                          </el-select>
                        </div>
                      </el-form-item>
                    </div>
                  </div>
                  <div class="detail-section">
                    <!-- <div class="section-title">备注：</div> -->
                    <div class="section-value">
                      <el-form-item prop="remark" label="备注:">
                        <div class="input-wrapper">
                          <el-input
                            v-model="detailForm.remark"
                            placeholder="请输入备注"
                          />
                        </div>
                      </el-form-item>
                    </div>
                  </div>
                </el-form>
              </div>
            </div>
          </div>
        </template>
      </GridLayout>
    </div>

    <!-- 进度条组件 -->
    <progress-bar ref="progressBarRef" @complete="onProgressComplete" />
  </div>
</template>

<script setup>
import PageHeader from "@/components/PageHeader/index.vue";
import ProgressBar from "@/components/ProgressBar/index.vue";
import CustomTable from "@/components/CustomTable/index.vue";
import GridLayout from "@/components/GridLayout/index.vue";
import { ref } from "vue";
import { computed, onMounted } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import {
  getList,
  addList,
  editList,
  delList,
  branchOfficeList,
} from "@/api/workshop/workshopInformation.js";

// 组件引用
const pageHeaderRef = ref(null);
const progressBarRef = ref(null);
const customTableRef = ref(null);
const editFormRef = ref(null);
const gridLayoutRef = ref(null);
const tableContainerRef = ref(null);
// 数据状态
const isAddMode = ref(false);
const selectedRows = ref([]);
const currentRowIndex = ref(-1);
const showGridIcon = ref(true);
const currentDICTId = ref(null);
const DICTDetail = ref(null);
const DICTDetailLoading = ref(false);
// 分公司列表
const factoryList = ref([]);
// 表格高度，动态计算
const tableHeight = computed(() => {
  return window.innerHeight - 200 + "px";
});

// 查询参数
const queryParams = ref({
  workshopId: null,
  workshopName: null,
  factory: null,
  remark: null,
  searchValue: null,
});

// 当前搜索文本
const currentSearchText = ref("");
const tableData = ref([]);
// 表格列定义
// sortable可排序，filterable可筛选，editable可编辑，contentMode: 'wrap'自动换行
const columns = ref([
  { prop: "workshopId", label: "车间号" },
  { prop: "workshopName", label: "车间名称", editable: true },
  { prop: "factory", label: "所属分厂", slot: "action" },
  { prop: "remark", label: "备注", editable: true },
]);

// 加载状态
const loading = ref(false);

// 是否展示详情面板
const showDetailPanel = ref(false);

// 详情表单数据
const detailForm = ref({
  workshopId: null,
  workshopName: null,
  factory: null,
  remark: null,
});

// 获取分公司列表
const getFactoryList = async () => {
  const res = await branchOfficeList();
  if (res.code === 200) {
    factoryList.value = res.rows;
  }
};

// 表单验证规则
const formRules = {
  workshopName: [
    { required: true, message: "车间名称不能为空", trigger: "blur" },
    {
      pattern: /^[\u4e00-\u9fa5]+$/,
      message: "车间名称必须为汉字",
      trigger: "blur",
    },
  ],
  factory: [{ required: true, message: "所属分厂不能为空", trigger: "blur" }],
};

// 处理面板切换事件
const handlePanelToggle = (isOpen) => {
  showDetailPanel.value = isOpen;

  if (!isOpen) {
    isAddMode.value = false;
  }

  if (isOpen && !isAddMode.value) {
    if (currentDICTId.value) {
      if (DICTDetail.value) {
        detailForm.value = {
          ...JSON.parse(JSON.stringify(DICTDetail.value)),
        };
      }
    } else if (tableData.value.length > 0) {
      const firstRow = tableData.value[0];
      if (firstRow && firstRow.workshopId) {
        currentRowIndex.value = 0;
        currentDICTId.value = firstRow.workshopId;
        DICTDetail.value = JSON.parse(JSON.stringify(firstRow));
        tableData.value = {
          ...JSON.parse(JSON.stringify(firstRow)),
        };
      }
    }
  }
};

// 进度条完成回调
const onProgressComplete = () => {
  console.log("进度条加载完成");
};

// 声明周期钩子
onMounted(() => {
  getWorkshopList();
  getFactoryList();
});

// 处理图标点击事件（增加、删除、刷新都在这里）
const handleIconClick = (icon) => {
  if (icon === "add") {
    handleAdd();
  } else if (icon == "delete") {
    handleDelete();
  } else if (icon == "refresh") {
    handelRefresh();
  } else if (icon == "file") {
    handleSaveDetail();
  }
};

// 新增车间
const handleAdd = async () => {
  // 新增模式
  isAddMode.value = true;

  if (!showDetailPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }

  detailForm.value = {
    workshopId: null,
    workshopName: null,
    factory: null,
    remark: null,
  };

  DICTDetail.value = {};
  currentRowIndex.value = -1;
  currentDICTId.value = null;
  if (customTableRef.value) {
    customTableRef.value.clearSelection();
  }
};

// 删除车间
const handleDelete = async () => {
  if (selectedRows.value.length === 0) {
    ElMessage.warning("请先勾选要删除的车间");
    return;
  }

  const workshopIds = selectedRows.value.map((row) => row.workshopId);

  try {
    progressBarRef.value?.start();
    const res = await delList(workshopIds);

    if (res && res.code === 200) {
      ElMessage.success("删除成功");
      selectedRows.value = [];
      currentRowIndex.value = -1;
      currentDICTId.value = null;
      DICTDetail.value = null;
      if (customTableRef.value) {
        customTableRef.value.clearSelection();
      }

      showDetailPanel.value = false;
      getWorkshopList();
    } else {
      ElMessage.error(res?.msg || "删除失败");
    }
  } catch (error) {
    console.error("删除异常:", error);
  } finally {
    progressBarRef.value?.complete();
  }
};

// 刷新界面
const handelRefresh = () => {
  currentSearchText.value = "";
  queryParams.value = {
    workshopId: null,
    workshopName: null,
    factory: null,
    remark: null,
  };

  currentRowIndex.value = -1;
  currentDICTId.value = null;
  DICTDetail.value = null;
  if (customTableRef.value) {
    customTableRef.value.clearSelection();
  }

  showDetailPanel.value = true;
  isAddMode.value = false;
  getList();
};

// 处理搜索事件（搜索按钮）
const handleSearch = (value) => {
  currentSearchText.value = value || "";
  queryParams.value.searchValue = value || null;
  getWorkshopList();
};

// 处理清空事件
const handleClear = () => {
  currentSearchText.value = "";
  queryParams.value.searchValue = null;
  getWorkshopList();
};

// 处理保存详情
const handleSaveDetail = async () => {
  try {
    // 等待数据校验
    await editFormRef.value.validate();
    // 开启进度条
    progressBarRef.value?.start();
    let res;
    if (isAddMode.value) {
      res = await addList(detailForm.value);
    } else {
      res = await editList(detailForm.value);
    }

    if (res.code === 200) {
      ElMessage({
        message: "保存成功",
        type: "success",
      });
      // 刷新界面
      getWorkshopList();

      if (showRightPanel.value && gridLayoutRef.value) {
        gridLayoutRef.value.toggleRightPanel();
      }
      isAddMode.value = false;
      currentRowIndex.value = -1;
      currentDICTId.value = null;
      DICTDetail.value = null;
      if (customTableRef.value) {
        customTableRef.value.clearSelection();
      }
    }
  } catch (error) {
    if (error.message.includes("唯一约束条件")) {
      ElMessage.error(detailForm.value.workshopId + " 已存在");
    } else {
      console.error("保存失败:", error);
    }
  } finally {
    progressBarRef.value?.complete();
  }
};

// 获取车间信息列表
const getWorkshopList = async () => {
  try {
    progressBarRef.value?.start();
    const res = await getList(queryParams.value);
    if (res.code === 200) {
      tableData.value = res.rows.map((item) => ({
        ...item,
        id: item.workshopId,
      }));
      if (tableData.value) {
        customTableRef.value.setCurrentRow(tableData.value[0]);
      }
    }
  } catch (error) {
    console.error("获取车间信息失败:", error);
  } finally {
    progressBarRef.value?.complete();
  }
};

// 处理表格选择变化
const handleSelectionChange = (selection) => {
  selectedRows.value = selection;
  console.log(selectedRows.value);
};

// 处理行点击
const handleRowClick = async (row, rowIndex) => {
  //不是新增的状态
  isAddMode.value = false;
  currentRowIndex.value = rowIndex;
  currentDICTId.value = row.workshopId;
  DICTDetail.value = JSON.parse(JSON.stringify(row));
  detailForm.value = {
    ...JSON.parse(JSON.stringify(row)),
  };
  // 打开右侧弹窗
  if (!showDetailPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }
};

// 处理表格列顺序编号
const handleColumnChange = (newColumns) => {
  columns.value = newColumns;
};

//处理单元格编辑更新
const handleCellUpdate = async (updateData) => {
  const { row, prop, newValue } = updateData;
  row[prop] = newValue;
  try {
    progressBarRef.value?.start();

    const updateData = {
      workshopId: row.workshopId,
      [prop]: newValue,
    };

    const res = await editList(updateData);

    if (res.code === 200) {
      ElMessage.success("更新成功");

      if (currentDICTId.value === row.workshopId) {
        detailForm.value[prop] = newValue;
      }

      if (showDetailPanel.value && gridLayoutRef.value) {
        gridLayoutRef.value.toggleRightPanel();
      }
    } else {
      ElMessage.error(res.message);
    }
  } catch (error) {
    console.error("表格编辑更新失败:", error);
    ElMessage.error("更新失败，请重试");
  } finally {
    progressBarRef.value?.complete();
  }
};
</script>

<style lang="scss" scoped>
@import "/src/styles/panel-form.scss";
.app-container {
  padding-top: 10px !important;
  padding: 10px;
  height: calc(100vh - 123px);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background-color: #272f38;
  padding: 0px 10px 0px 10px;
  border-radius: 8px;

  .custom-header {
    :deep(.right-icons) {
      display: none !important;
    }
  }

  /* 左侧面板内部样式 */
  :deep(.left-panel) {
    display: flex;
    flex-direction: column;
    overflow: hidden;

    /* 页眉容器，用于放置PageHeader和栅栏图标 */
    .header-container {
      position: relative;
      display: flex;
      align-items: center;
      width: 100%;
      flex-shrink: 0; /* 防止头部被压缩 */
    }

    /* 表格容器 */
    .table-container {
      flex: 1;
      overflow: auto; /* 修改为auto允许滚动 */
      position: relative;
      min-height: 0; /* 确保flex子项可以缩小 */

      /* 隐藏滚动条但保留滚动功能 */
      scrollbar-width: none; /* Firefox */
      -ms-overflow-style: none; /* IE/Edge */
      &::-webkit-scrollbar {
        display: none; /* Chrome/Safari/Opera */
      }

      /* 底部加载中状态 */
      .loading-more {
        padding: 15px 0;
        text-align: center;
        color: rgba(255, 255, 255, 0.7);
        font-size: 14px;
        background-color: transparent;
        position: sticky;
        bottom: 0;
        left: 0;
        right: 0;
        display: flex;
        align-items: center;
        justify-content: center;

        .loading-icon {
          display: inline-block;
          width: 16px;
          height: 16px;
          margin-right: 8px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: #febf3b;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      }
    }
  }

  /* 右侧面板内部样式 */
  :deep(.right-panel) {
    background: #272f38;
    border-radius: 8px;
    box-shadow: -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
      2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
      -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
    padding: 10px;

    .panel-title {
      display: flex;
      width: 180px;
      height: 35px;
      padding: 10px 16px;
      justify-content: center;
      align-items: center;
      border-radius: 8px;
      background: #469cd5;
      box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
        -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
      color: #272f38;
      margin: 0 0 10px 0;
      font-size: 14px;
      list-style: 35px;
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

      .dict-detail {
        flex: 1;
        display: flex;
        flex-direction: column;
        overflow: auto; /* 确保可以滚动 */
        scrollbar-width: none; /* Firefox */
        -ms-overflow-style: none; /* IE/Edge */

        &::-webkit-scrollbar {
          display: none; /* Chrome/Safari/Opera */
        }

        .loading-indicator {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255, 255, 255, 0.7);
        }

        .detail-content {
          padding: 10px;

          .detail-section {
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
              color: #f4f4f4;
              font-size: 14px;
              border-radius: 4px;
              padding: 8px 10px;
              min-height: 36px;
              word-break: break-all;

              /* 添加新的输入包装样式 */
              .input-wrapper {
                display: flex;
                padding: 4px !important;
                flex-direction: column;
                justify-content: center;
                align-items: stretch; /* 确保子元素填充宽度 */
                border-radius: 8px !important;
                background: #272f38 !important;
                box-shadow: 4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
                  -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
                  2px 2px 10px 0px rgba(0, 18, 45, 0.35) inset,
                  -2px -2px 10px 0px rgba(0, 18, 45, 0.35) inset !important;
                border: none !important;
                width: 100% !important; /* 确保占据全部可用空间 */

                /* 确保子元素能完全填充容器 */
                :deep(.el-input),
                :deep(.el-textarea) {
                  width: 100% !important;
                }

                /* 确保表单项内容也是100%宽度 */
                :deep(.el-form-item__content) {
                  width: 100% !important;
                }

                /* 强制子元素宽度为100% */
                > * {
                  width: 100% !important;
                  max-width: 100% !important;
                }
              }

              /* 编辑模式样式 */
              :deep(.el-form-item) {
                margin-bottom: 0;

                .el-form-item__content {
                  margin-left: 0 !important;
                }

                /* 输入框和文本域样式 */
                .el-input__wrapper,
                .el-textarea__wrapper {
                  display: flex;
                  padding: 4px !important;
                  flex-direction: column;
                  justify-content: center;
                  align-items: center;
                  border-radius: 8px !important;
                  background: #272f38 !important;
                  box-shadow: 4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
                    -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
                    2px 2px 10px 0px rgba(0, 18, 45, 0.35) inset,
                    -2px -2px 10px 0px rgba(0, 18, 45, 0.35) inset !important;
                  border: none !important;
                }

                /* 只针对输入框内部元素 */
                .el-input .el-input__inner,
                .el-textarea .el-textarea__inner {
                  border-radius: 8px !important;
                  background: #fcfefd !important;
                  box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
                    4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
                  color: #333333 !important;
                  height: 36px !important;
                  font-size: 14px !important;
                  padding: 0 12px !important;
                }

                /* 文本域特殊样式 */
                .el-textarea .el-textarea__inner {
                  min-height: 100px !important;
                  resize: none !important;
                  padding: 10px 12px !important;
                }

                /* 单选框组样式 */
                .el-radio-group {
                  display: flex;
                  flex-wrap: wrap;
                  gap: 10px;

                  .el-radio {
                    margin-right: 0;
                    color: #333333;

                    .el-radio__input {
                      .el-radio__inner {
                        width: 18px;
                        height: 18px;
                        border-radius: 50% !important;
                        background: #fcfefd !important;
                        box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
                          -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
                        border-color: transparent !important;
                        border-width: 0 !important;

                        &::after {
                          width: 8px;
                          height: 8px;
                          background-color: #fcfefd;
                          transform: translate(-50%, -50%) scale(0);
                          border-radius: 50%;
                        }
                      }

                      &.is-checked {
                        .el-radio__inner {
                          background-color: #00558d !important;
                          background: #00558d !important;
                          border-color: transparent !important;

                          &::after {
                            transform: translate(-50%, -50%) scale(1);
                            background-color: #fcfefd;
                          }
                        }
                      }
                    }

                    .el-radio__label {
                      color: #333333;
                      padding-left: 6px;
                      font-size: 14px;
                    }

                    &.is-checked .el-radio__label {
                      color: #00558d;
                    }
                  }
                }
              }
            }
          }

          /* 编辑表单样式 */
          .edit-form {
            width: 100%;
          }
        }
      }
    }
  }
}
</style>
