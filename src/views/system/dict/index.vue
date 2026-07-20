@@ -1,1579 +0,0 @@
<template>
  <div class="dict-container">
    <!-- 使用栅栏布局组件 -->
    <GridLayout
      ref="gridLayoutRef"
      v-model:showRightPanel="showRightPanel"
      :showGridIcon="showGridIcon"
      :defaultRightPanelWidth="33"
      storageKey="dictRightPanelWidth"
      @panel-toggle="handlePanelToggle"
    >
      <!-- 左侧面板内容 -->
      <template #left-panel>
        <!-- 页面头部 -->
        <div class="header-container">
          <PageHeader
            ref="pageHeaderRef"
            searchPlaceholder="请输入字典名称"
            :showSearchBox="true"
            :showAddIcon="true"
            :showDeleteIcon="true"
            :showFileIcon="true"
            :showSearchIcon="false"
            :showRefreshIcon="true"
            :showImport="false"
            :showExport="true"
            :showPrint="false"
            :defaultActiveIcon="'add'"
            @search="handleSearch"
            @icon-click="handleIconClick"
            @clear="handleClear"
            class="custom-header"
          />
        </div>

        <!-- 自定义表格 -->
        <div
          class="table-container"
          ref="tableContainerRef"
          @scroll="handleTableScroll"
        >
          <CustomTable
            ref="customTableRef"
            :data="tableData"
            :columns="tableColumns"
            :loading="loading"
            height="100%"
            :showSelection="true"
            :showTotalCount="true"
            @handleCellClick="handleCellClick"
            @selection-change="handleSelectionChange"
            @column-change="handleColumnChange"
            @row-click="handleRowClick"
            @sort-change="handleSortChange"
          />
          <!-- 底部加载中状态 -->
          <div class="loading-more" v-show="isLoading">
            <span class="loading-icon"></span>
            <span>加载中...</span>
          </div>
        </div>
      </template>

      <!-- 右侧面板内容 -->
      <template #right-panel>
        <h3 class="panel-title">{{ isAddMode ? "新增字典" : "详细信息" }}</h3>
        <div class="right-content">
          <div v-if="!dictDetail" class="info-placeholder">
            {{ isAddMode ? "请填写字典信息" : "选择一个字典查看详细信息" }}
          </div>
          <div v-else class="dict-detail">
            <div v-if="dictDetailLoading" class="loading-indicator">
              加载中...
            </div>
            <div v-else class="detail-content">
              <!-- 编辑表单 -->
              <el-form
                ref="dictFormRef"
                :model="editForm"
                label-width="100px"
                :rules="rules"
                class="edit-form"
              >
                <div class="detail-section">
                  <!-- <div class="section-title">字典名称：</div> -->
                  <div class="section-value">
                    <el-form-item prop="dictName" label="字典名称：">
                      <div class="input-wrapper">
                        <el-input
                          v-model="editForm.dictName"
                          placeholder="请输入字典名称"
                        />
                      </div>
                    </el-form-item>
                  </div>
                </div>
                <div class="detail-section">
                  <!-- <div class="section-title">字典类型：</div> -->
                  <div class="section-value">
                    <el-form-item prop="dictType" label="字典类型：">
                      <div class="input-wrapper">
                        <el-input
                          v-model="editForm.dictType"
                          placeholder="请输入字典类型"
                        />
                      </div>
                    </el-form-item>
                  </div>
                </div>
                <!-- <div class="detail-section">
                  <div class="section-value">
                    <el-form-item prop="dictType" label="公司名称：">
                      <div class="input-wrapper">
                        <el-select
                          v-model="editForm.companyId"
                          placeholder="请选择公司名称"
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
                </div> -->
                <div class="detail-section">
                  <!-- <div class="section-title">状态：</div> -->
                  <div class="section-value">
                    <el-form-item prop="status" label="状态：">
                      <div
                        class="input-wrapper"
                        style="background-color: #fcfefd !important"
                      >
                        <el-radio-group v-model="editForm.status">
                          <el-radio
                            v-for="dict in sys_normal_disable"
                            :key="dict.value"
                            :value="dict.value"
                            >{{ dict.label }}</el-radio
                          >
                        </el-radio-group>
                      </div>
                    </el-form-item>
                  </div>
                </div>
                <div class="detail-section">
                  <!-- <div class="section-title">备注：</div> -->
                  <div class="section-value">
                    <el-form-item prop="remark" label="备注：">
                      <div class="input-wrapper">
                        <el-input
                          v-model="editForm.remark"
                          type="textarea"
                          placeholder="请输入内容"
                          :rows="3"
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

    <!-- 进度条 -->
    <ProgressBar ref="progressBar" />
  </div>
</template>

<script setup name="Dict">
import { ref, computed, onMounted, reactive, nextTick } from "vue";
import useDictStore from "@/store/modules/dict";
import {
  listType,
  getType,
  delType,
  addType,
  updateType,
  refreshCache,
  deleteTypes,
} from "@/api/system/dict/type";
import { ElMessage, ElMessageBox } from "element-plus";
import PageHeader from "@/components/PageHeader/index.vue";
import CustomTable from "@/components/CustomTable/index.vue";
import ProgressBar from "@/components/ProgressBar/index.vue";
import GridLayout from "@/components/GridLayout/index.vue";
import { useRouter } from "vue-router";
import { branchOfficeList } from "@/api/system/company";

const { proxy } = getCurrentInstance();
const { sys_normal_disable } = proxy.useDict("sys_normal_disable");

// 组件引用
const progressBar = ref(null);
const gridLayoutRef = ref(null);
const customTableRef = ref(null);
const tableContainerRef = ref(null);
const pageHeaderRef = ref(null);
const dictFormRef = ref(null);

// 页面状态和数据
const loading = ref(false);
const tableData = ref([]);
const originalTableData = ref([]);
const dateRange = ref([]);

// 选中行状态
const selectedRows = ref([]);
const currentRowIndex = ref(-1);
const currentDictId = ref(null);

// 栅栏布局状态
const showRightPanel = ref(false);
const showGridIcon = ref(true);

// 右侧面板状态
const isAddMode = ref(false);
const dictDetail = ref(null);
const dictDetailLoading = ref(false);
const saveLoading = ref(false);

// 编辑表单
const editForm = ref({
  dictId: undefined,
  dictName: undefined,
  dictType: undefined,
  status: "0",
  remark: undefined,
  companyId: "",
});
// 路由
const router = useRouter();
// 懒加载相关状态
const isLoading = ref(false);
const hasMoreData = ref(true);
const currentSearchText = ref("");
// 分页参数(用于API请求)
const pagination = ref({
  pageNum: 1,
  pageSize: 20,
  total: 0,
});

// 查询参数
const queryParams = ref({
  dictName: "",
  dictType: "",
  status: undefined,
  pageNum: 1,
  pageSize: 20,
});

// 表单验证规则
const rules = reactive({
  dictName: [{ required: true, message: "字典名称不能为空", trigger: "blur" }],
  dictType: [{ required: true, message: "字典类型不能为空", trigger: "blur" }],
});

// 表格列配置
const tableColumns = ref([
  {
    prop: "dictId",
    label: "字典编号",
    width: 100,
    sortable: true,
    filterable: true,
  },
  {
    prop: "dictName",
    label: "字典名称",
    width: 160,
    sortable: true,
    filterable: true,
  },
  {
    prop: "dictType",
    label: "字典类型",
    minWidth: 120,
    sortable: true,
    filterable: true,
    cellRenderer: (row) => {
      return {
        component: "router-link",
        props: {
          to: {
            name: "Data",
            params: {
              dictId: row.dictId,
              dictType: row.dictType,
            },
          },
          class: "link-type",
        },
        children: row.dictType,
      };
    },
  },
  //   {
  //     prop: "companyName",
  //     label: "公司名称",
  //     width: 160,
  //     sortable: true,
  //     filterable: true,
  //   },
  {
    prop: "status",
    label: "状态",
    width: 100,
    sortable: true,
    cellRenderer: (row) => {
      return {
        component: "dict-tag",
        props: {
          options: sys_normal_disable,
          value: row.status,
        },
      };
    },
  },
  { prop: "remark", label: "备注", width: 150, showOverflowTooltip: true },
  {
    prop: "createTime",
    label: "创建时间",
    width: 180,
    sortable: true,
    formatter: (row) => {
      return proxy.parseTime(row.createTime);
    },
  },
]);

// 组件挂载时初始化
onMounted(() => {
  // 初始加载字典数据
  getDictList();
  getBranchOfficeList();
});

const companyOptions = ref([]);
// 获取分公司列表（用于下拉选择）
const getBranchOfficeList = async () => {
  try {
    progressBar.value?.start();

    const params = {
      pageNum: 1,
      pageSize: 100,
    };

    const res = await branchOfficeList(params);

    if (res && res.code === 200) {
      companyOptions.value = res.rows || [];
      console.log("获取分公司选项成功:", companyOptions.value);
    } else {
      console.error("获取分公司选项失败:", res.msg || "未知错误");
      companyOptions.value = [];
    }
  } catch (error) {
    console.error("获取分公司选项异常:", error);
    companyOptions.value = [];
  } finally {
    progressBar.value?.complete();
  }
};

/** 查询字典类型列表 */
const getDictList = async (isLoadMore = false) => {
  // 如果正在加载或已经没有更多数据，则不重复加载
  if (isLoading.value || (isLoadMore && !hasMoreData.value)) return;

  try {
    isLoading.value = true;
    loading.value = true;
    progressBar.value?.start();

    // 如果是加载更多，则递增页码
    if (isLoadMore) {
      queryParams.value.pageNum++;
    }

    // 确保使用当前搜索文本
    const params = {
      ...queryParams.value,
      dictName: currentSearchText.value,
    };

    // 处理日期范围
    const apiParams = proxy.addDateRange(params, dateRange.value);

    const response = await listType(apiParams);

    if (response && response.rows) {
      // 获取API返回的行数据
      const rows = response.rows || [];

      // 判断是否还有更多数据
      hasMoreData.value = rows.length >= queryParams.value.pageSize;

      // 处理每行数据，确保ID字段的一致性
      const processedRows = rows.map((row, index) => {
        return {
          ...row,
          id: isLoadMore ? originalTableData.value.length + index : index, // 为表格组件添加的行索引id
          dictId: row.dictId, // 确保dictId字段存在
        };
      });

      if (isLoadMore) {
        // 追加新数据
        originalTableData.value = [
          ...originalTableData.value,
          ...processedRows,
        ];
        tableData.value = [...tableData.value, ...processedRows];
      } else {
        // 覆盖旧数据
        originalTableData.value = processedRows;
        tableData.value = [...processedRows];
      }

      pagination.value.total = response.total || 0;

      // 如果有选中的行，恢复ID
      if (
        currentRowIndex.value >= 0 &&
        currentRowIndex.value < tableData.value.length
      ) {
        const selectedRow = tableData.value[currentRowIndex.value];
        if (selectedRow && selectedRow.dictId) {
          currentDictId.value = selectedRow.dictId;
        }
      }
    } else {
      if (!isLoadMore) {
        originalTableData.value = [];
        tableData.value = [];
      }
      hasMoreData.value = false;
    }
  } catch (error) {
    console.error("获取字典列表异常:", error);
    if (!isLoadMore) {
      originalTableData.value = [];
      tableData.value = [];
    }
    hasMoreData.value = false;
  } finally {
    isLoading.value = false;
    loading.value = false;
    progressBar.value?.complete();
  }
};

/** 获取字典详情 */
const getDictDetail = async (dictId) => {
  if (!dictId) {
    console.error("getDictDetail: 缺少dictId参数");
    dictDetail.value = null;
    return;
  }

  try {
    dictDetailLoading.value = true;
    progressBar.value?.start();

    // 调用字典详情API
    const response = await getType(dictId);

    if (response && response.data) {
      dictDetail.value = response.data;

      // 填充编辑表单
      editForm.value = {
        dictId: response.data.dictId,
        dictName: response.data.dictName || "",
        dictType: response.data.dictType || "",
        status: response.data.status || "0",
        remark: response.data.remark || "",
        companyId: response.data.companyId || "",
      };
    } else {
      dictDetail.value = null;
      ElMessage.error("获取字典详情失败");
    }
  } catch (error) {
    console.error("获取字典详情异常:", error);
    dictDetail.value = null;
    ElMessage.error("获取字典详情失败");
  } finally {
    dictDetailLoading.value = false;
    progressBar.value?.complete();
  }
};

// 表单重置
const resetForm = () => {
  editForm.value = {
    dictId: undefined,
    dictName: undefined,
    dictType: undefined,
    status: "0",
    remark: undefined,
    companyId: "",
  };

  if (dictFormRef.value) {
    dictFormRef.value.resetFields();
  }
};

// 处理搜索
const handleSearch = (value) => {
  // 更新搜索文本状态
  currentSearchText.value = value || "";
  queryParams.value.dictName = value || "";
  queryParams.value.pageNum = 1;

  // 重置懒加载状态
  hasMoreData.value = true;
  progressBar.value?.start();
  getDictList();
};

// 处理清空
const handleClear = () => {
  // 清空搜索文本状态
  currentSearchText.value = "";
  queryParams.value.dictName = "";
  queryParams.value.pageNum = 1;

  // 重置懒加载状态
  hasMoreData.value = true;
  progressBar.value?.start();
  getDictList();
};

// 处理图标点击
const handleIconClick = (icon) => {
  if (icon === "add") {
    // 进入新增模式
    handleAdd();
  } else if (icon === "delete") {
    // 处理删除操作
    handleDelete();
  } else if (icon === "refresh") {
    // 处理刷新操作
    handleRefresh();
  } else if (icon === "file") {
    // 处理保存操作（编辑或新增）
    submitForm();
  } else if (icon === "export") {
    // 处理导出操作
    handleExport();
  }
};

// 处理新增
const handleAdd = () => {
  // 进入新增模式
  isAddMode.value = true;

  // 清除当前选中行状态
  currentRowIndex.value = -1;
  currentDictId.value = null;

  // 清除表格组件的选中状态
  if (customTableRef.value) {
    customTableRef.value.clearSelection();
  }

  // 重置表单数据
  resetForm();

  // 打开右侧面板
  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }

  // 使用nextTick确保面板显示后再设置表单显示状态
  nextTick(() => {
    // 设置dictDetail为一个空对象以显示表单
    dictDetail.value = {};

    // 再次确保表单被重置
    resetForm();
  });
};

// 处理删除
const handleDelete = () => {
  // 检查是否有选中的行
  if (selectedRows.value.length === 0) {
    ElMessage.warning("请先选择要删除的字典");
    return;
  }

  // 获取所有选中行的dictId数组
  const dictIds = selectedRows.value.map((row) => row.dictId);

  // 弹出确认框
  proxy.$modal
    .confirm(`是否确认删除字典编号为"${dictIds.join(",")}"的数据项？`)
    .then(async () => {
      try {
        progressBar.value?.start();

        // 调用批量删除接口
        const res = await deleteTypes({ dictIds: dictIds });

        ElMessage.success("删除成功");

        // 重置选中状态
        selectedRows.value = [];
        currentRowIndex.value = -1;
        currentDictId.value = null;
        dictDetail.value = null;

        // 重置表格组件的选中状态
        if (customTableRef.value) {
          customTableRef.value.clearSelection();
        }

        // 关闭右侧面板
        // showRightPanel.value = false

        // 刷新列表
        queryParams.value.pageNum = 1;
        getDictList();
      } catch (error) {
        console.error("删除异常:", error);
      } finally {
        progressBar.value?.complete();
      }
    })
    .catch(() => {});
};

// 处理刷新
const handleRefresh = () => {
  // 清空搜索框内容
  if (pageHeaderRef.value) {
    nextTick(() => {
      const searchInput = pageHeaderRef.value.$el.querySelector(
        ".search-input input"
      );
      if (searchInput) {
        searchInput.value = "";

        // 触发input事件，确保组件内部状态也更新
        const event = new Event("input", { bubbles: true });
        searchInput.dispatchEvent(event);
      }
    });
  }

  // 清空搜索文本状态
  currentSearchText.value = "";

  // 重置查询参数
  queryParams.value = {
    dictName: "",
    dictType: "",
    status: undefined,
    pageNum: 1,
    pageSize: 20,
  };

  // 重置日期范围
  dateRange.value = [];

  // 重置懒加载状态
  hasMoreData.value = true;

  // 重置选中状态
  currentRowIndex.value = -1;
  currentDictId.value = null;
  dictDetail.value = null;

  // 重置表格组件的选中状态
  if (customTableRef.value) {
    customTableRef.value.clearSelection();
  }

  // 关闭右侧面板
  // showRightPanel.value = false

  // 重置新增模式
  isAddMode.value = false;

  // 重新加载数据
  getDictList();
};

// 处理表格行点击
const handleRowClick = (row, rowIndex) => {
  // 退出新增模式
  isAddMode.value = false;

  // 保存当前选中行索引
  currentRowIndex.value = rowIndex;

  // 获取字典ID
  if (!row) {
    console.error("行数据为空");
    return;
  }

  const id = row.dictId;

  if (!id) {
    console.error("无法获取字典ID");
    return;
  }

  // 设置当前字典ID
  currentDictId.value = id;

  // 如果右侧面板未显示，则显示它
  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }

  // 使用nextTick确保面板状态更新后再加载详情
  nextTick(() => {
    // 加载详情数据
    getDictDetail(currentDictId.value);
  });
};
// 处理表格单元格点击
const handleCellClick = (row, column) => {
  console.log("yang点击单元格", row, column);
};
// 处理表格选择变化
const handleSelectionChange = (selection) => {
  selectedRows.value = selection;
};

// 处理表格列顺序变化
const handleColumnChange = (newColumns) => {
  tableColumns.value = newColumns;
};

// 处理表格排序变化
const handleSortChange = (sortInfo) => {
  const { prop, order } = sortInfo;

  if (!originalTableData.value.length) {
    return;
  }

  if (!prop || !order) {
    // 如果没有排序列或排序方向，恢复原始数据顺序
    tableData.value = [...originalTableData.value];
    return;
  }

  // 创建数据副本进行排序
  const sortedData = [...originalTableData.value];

  // 根据属性和顺序排序数据
  sortedData.sort((a, b) => {
    let valueA = a[prop];
    let valueB = b[prop];

    // 处理可能的空值
    valueA = valueA === null || valueA === undefined ? "" : valueA;
    valueB = valueB === null || valueB === undefined ? "" : valueB;

    // 字符串类型的比较
    if (typeof valueA === "string" && typeof valueB === "string") {
      if (order === "ascending") {
        return valueA.localeCompare(valueB);
      }
      return valueB.localeCompare(valueA);
    }
    // 数字类型的比较
    else if (typeof valueA === "number" && typeof valueB === "number") {
      if (order === "ascending") {
        return valueA - valueB;
      }
      return valueB - valueA;
    }
    // 日期类型的比较
    else if (prop.includes("Time") || prop.includes("Date")) {
      const dateA = valueA ? new Date(valueA).getTime() : 0;
      const dateB = valueB ? new Date(valueB).getTime() : 0;

      if (order === "ascending") {
        return dateA - dateB;
      }
      return dateB - dateA;
    }
    // 默认比较
    else {
      if (order === "ascending") {
        return valueA > valueB ? 1 : -1;
      }
      return valueA < valueB ? 1 : -1;
    }
  });

  // 更新排序后的数据
  tableData.value = sortedData;
};

// 处理面板切换事件
const handlePanelToggle = (isOpen) => {
  showRightPanel.value = isOpen;

  // 如果关闭右侧面板，重置新增模式
  if (!isOpen) {
    isAddMode.value = false;
  }

  // 如果打开右侧面板且不是新增模式且有选中行，加载当前选中行的详情
  if (isOpen && !isAddMode.value) {
    if (currentDictId.value) {
      // 如果已经有选中的字典ID，直接加载它的详情
      getDictDetail(currentDictId.value);
    } else if (tableData.value.length > 0) {
      // 如果没有选中行但有数据，默认选中当前显示的第一行
      const firstRow = tableData.value[0];
      if (firstRow && firstRow.dictId) {
        currentRowIndex.value = 0;
        currentDictId.value = firstRow.dictId;
        getDictDetail(currentDictId.value);
      }
    }
  }
};

// 处理表格滚动
const handleTableScroll = (event) => {
  const { scrollTop, scrollHeight, clientHeight } = event.target;

  // 当滚动到底部或接近底部时
  if (scrollTop + clientHeight >= scrollHeight - 30) {
    // 如果还有更多数据且不在加载中，则加载更多
    if (hasMoreData.value && !isLoading.value) {
      getDictList(true);
    }
  }
};

// 提交表单
const submitForm = () => {
  if (!dictFormRef.value) return;

  dictFormRef.value.validate(async (valid) => {
    if (!valid) {
      ElMessage.warning("请填写必填项");
      return;
    }

    try {
      progressBar.value?.start();

      let response;

      if (isAddMode.value) {
        // 新增模式
        response = await addType(editForm.value);
      } else {
        // 编辑模式
        response = await updateType(editForm.value);
      }

      ElMessage.success(isAddMode.value ? "新增成功" : "修改成功");

      // 关闭右侧面板
      if (showRightPanel.value && gridLayoutRef.value) {
        gridLayoutRef.value.toggleRightPanel();
      }

      // 重置新增模式
      isAddMode.value = false;

      // 重置选中状态
      currentRowIndex.value = -1;
      currentDictId.value = null;
      dictDetail.value = null;

      // 重置表格组件的选中状态
      if (customTableRef.value) {
        customTableRef.value.clearSelection();
      }

      // 刷新列表
      queryParams.value.pageNum = 1;
      getDictList();
    } catch (error) {
      console.error(isAddMode.value ? "新增字典异常:" : "修改字典异常:", error);
      // ElMessage.error(isAddMode.value ? '新增失败' : '修改失败')
    } finally {
      progressBar.value?.complete();
    }
  });
};

/** 导出按钮操作 */
const handleExport = () => {
  proxy.download(
    "system/dict/type/export",
    {
      ...queryParams.value,
    },
    `dict_${new Date().getTime()}.xlsx`
  );
};

/** 刷新缓存按钮操作 */
const handleRefreshCache = () => {
  progressBar.value?.start();
  refreshCache().then(() => {
    proxy.$modal.msgSuccess("刷新成功");
    useDictStore().cleanDict();
    progressBar.value?.complete();
  });
};

// 处理取消
const handleCancel = () => {
  // 重置表单数据
  resetForm();

  // 关闭右侧面板
  if (showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }
};
</script>

<style lang="scss" scoped>
.link-type {
  color: #409eff;
  text-decoration: none;
  cursor: pointer;
}

.link-type:hover {
  text-decoration: underline;
}
.dict-container {
  padding: 10px;
  background-color: #272f38;
  border-radius: 8px;
  height: calc(100vh - 123px); /* 调整为视口高度减去外部padding */
  box-sizing: border-box;
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin: 0;

  /* 添加以确保内容区域充满容器 */
  :deep(.grid-layout-container) {
    width: 100%;
    height: 100%;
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
      width: 100px;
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
            // margin-bottom: 20px;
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

/* 确保整个应用容器也有正确的高度 */
:deep(#app) {
  height: 100vh;
  overflow: hidden;
}

/* 自定义样式覆盖，隐藏PageHeader右侧图标 */
.custom-header {
  flex: 1;

  :deep(.right-icons) {
    display: none !important;
  }

  /* 自定义搜索按钮样式，降低悬浮高度和减少阴影 */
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
        -1px -1px 4px 0px rgba(59, 68, 81, 0.5),
        1px 1px 2px 0px rgba(0, 0, 0, 0.5);
    }
  }
}

/* 链接样式 */
:deep(.link-type) {
  color: #febf3b;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
}

/* 表单操作按钮 */
.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
  padding: 0 10px;

  .el-button {
    height: 36px;
    border-radius: 8px;
    padding: 0 20px;
    font-size: 14px;
  }

  .el-button--primary {
    background-color: #469cd5;
    color: #bfbfbf;
    border-color: transparent;
    box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
      4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset;

    &:hover {
      background-color: #5aabde;
    }

    &:active {
      background-color: #3a8eca;
    }
  }

  .el-button--default {
    background-color: #3f444d;
    color: #f4f4f4;
    border-color: transparent;
    box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
      4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset;

    &:hover {
      background-color: #4d5360;
    }

    &:active {
      background-color: #353a42;
    }
  }
}

/* 添加下拉选择器相关样式 */
:deep(.el-select) {
  width: 100%;

  .el-input__wrapper {
    border-radius: 8px;
    background-color: #fcfefd !important;
    box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
      4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
    padding: 0 12px;
    height: 36px;
    line-height: 36px;
    width: 100% !important;
  }

  .el-input__inner {
    color: #333;
    height: 36px;
    line-height: 36px;
    width: 100% !important;
  }

  .el-select__placeholder {
    color: rgba(0, 0, 0, 0.8) !important;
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

/* 全局复选框样式覆盖 */
:deep(.el-checkbox) {
  .el-checkbox__input {
    .el-checkbox__inner {
      border-radius: 4px !important;
      background: #fcfefd !important;
      box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
        -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
      border-color: transparent !important;
      border-width: 0 !important;
    }

    &.is-checked .el-checkbox__inner {
      background: #00558d !important;
      box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
        -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
      border-color: transparent !important;
    }
  }

  .el-checkbox__label {
    color: #333333;
  }

  &.is-checked .el-checkbox__label {
    color: #00558d;
  }
}

/* 强化单选框样式 - 添加类名和更高优先级选择器 */
html body .dict-container :deep(.el-radio) {
  margin-right: 10px !important;

  .el-radio__input {
    .el-radio__inner {
      width: 18px !important;
      height: 18px !important;
      border-radius: 4px !important;
      background: #fcfefd !important;
      box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
        -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
      border-color: transparent !important;
      border-width: 0 !important;

      &::after {
        width: 8px !important;
        height: 8px !important;
        background-color: #fcfefd !important;
        transform: translate(-50%, -50%) scale(0) !important;
        border-radius: 2px !important;
      }
    }

    &.is-checked {
      .el-radio__inner {
        background-color: #00558d !important;
        background: #00558d !important;
        border-color: transparent !important;
        box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
          -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;

        &::after {
          transform: translate(-50%, -50%) scale(1) !important;
          background-color: #fcfefd !important;
        }
      }
    }
  }

  .el-radio__label {
    color: #333333 !important;
    padding-left: 6px !important;
    font-size: 14px !important;
  }

  &.is-checked .el-radio__label {
    color: #00558d !important;
  }
}

/* 重置所有Element Plus样式默认值 - 优先使用自定义样式 */
.dict-container .dict-detail .el-radio-group .el-radio .el-radio__inner {
  border-radius: 4px !important;
  background: #fcfefd !important;
  box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
    -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
  border: none !important;
}

.dict-container
  .dict-detail
  .el-radio-group
  .el-radio.is-checked
  .el-radio__inner {
  background: #00558d !important;
  box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
    -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
}

/* 添加这些特定于右侧面板的样式 */
:deep(.right-panel) {
  .dict-detail {
    .el-input__wrapper {
      background-color: #272f38 !important;
      border: none !important;
      border-radius: 8px !important;
      box-shadow: 4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
        -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
        2px 2px 10px 0px rgba(0, 18, 45, 0.35) inset,
        -2px -2px 10px 0px rgba(0, 18, 45, 0.35) inset !important;
      padding: 4px !important;
    }

    .el-input__inner {
      background-color: #fcfefd !important;
      color: #333333 !important;
      height: 36px !important;
      font-size: 14px !important;
      padding: 0 12px !important;
      box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
        4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
      border-radius: 8px !important;
    }

    .el-textarea__wrapper {
      background-color: #272f38 !important;
      border: none !important;
      border-radius: 8px !important;
      box-shadow: 4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
        -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
        2px 2px 10px 0px rgba(0, 18, 45, 0.35) inset,
        -2px -2px 10px 0px rgba(0, 18, 45, 0.35) inset !important;
      padding: 4px !important;
    }

    .el-textarea__inner {
      background-color: #fcfefd !important;
      color: #333333 !important;
      min-height: 100px !important;
      resize: none !important;
      padding: 10px 12px !important;
      box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
        4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
      border-radius: 8px !important;
    }
  }
}
</style>
