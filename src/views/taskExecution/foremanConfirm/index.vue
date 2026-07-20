<template>
  <div class="dict-container">
    <!-- 页面头部 -->
    <div class="header-container">
      <!--页面头部ToolBar-->
      <div class="page-header" ref="pageHeaderRef">
        <el-button
          type="primary"
          class="search-btn"
          :class="{ active: selectedShiftName === shiftOne }"
          v-if="false"
        >
          {{ shiftOne }}
        </el-button>
        <el-button
          v-if="false"
          type="primary"
          class="search-btn"
          :class="{ active: selectedShiftName === shiftTwo }"
        >
          {{ shiftTwo }}
        </el-button>
        <el-select
          v-model="queryParams.teamList"
          multiple
          collapse-tags
          collapse-tags-tooltip
          placeholder="请选择班组"
          class="team-select"
          popper-class="custom-tags-tooltip"
          clearable
          @change="handleTeamChange"
        >
          <el-option
            v-for="item in options"
            :key="item.teamCode"
            :label="item.teamName"
            :value="item.teamName"
          />
        </el-select>
        <el-input
          placeholder="搜索条件"
          class="search-input"
          v-model="queryParams.searchValue"
          clearable
        />
        <el-button type="primary" class="search-btn" @click="handleSearch"
          >搜索</el-button
        >
        <el-button type="primary" class="search-btn" @click="handleRefresh"
          >刷新</el-button
        >
        <el-button type="primary" class="search-btn" v-if="false"
          >导出</el-button
        >
        <!--全选，未确认，已确认按钮-->
        <el-radio-group
          v-model="queryParams.confirmStatus"
          class="status-radio-group"
          @change="handleStatusChange"
        >
          <el-radio :value="workStatus.ALL"> 全部 </el-radio>
          <el-radio :value="workStatus.UNCONFIRMED"> 未确认 </el-radio>
          <el-radio :value="workStatus.CONFIRMED"> 已确认 </el-radio>
        </el-radio-group>
      </div>
    </div>
    <!--列表区域-->
    <div class="table-container" ref="tableContainerRef" @contextmenu.prevent>
      <CustomTable
        ref="dataListRef"
        :data="dataList"
        :columns="tableColumns"
        height="100%"
        style="width: 100%; height: 100%"
        @row-contextmenu="handleRowContextMenu"
      >
        <!--项目信息的slot-->
        <template #xmxx="{ row }">
          <div style="font-size: 14px">
            {{ row.orderNumber }} <br />
            {{ row.billNumber }} <br />
            {{ row.projectName }}
          </div>
        </template>
        <!--部件信息的slot-->
        <template #bjxx="{ row }">
          <div style="font-size: 14px">
            {{ row.componentName }} <br />
            {{ row.drawingNumber }}
          </div>
        </template>
        <!--零组件信息-->
        <template #lzjxx="{ row }">
          <div style="font-size: 14px">
            {{ row.partNumber }} <br />
            {{ row.partName }}
          </div>
        </template>
        <!--操作列的slot-->
        <template #action="{ row }">
          <el-button
            link
            type="primary"
            v-if="row.confirmationStatus === '未确认'"
            @click="handleConfirm(row)"
          >
            确认
          </el-button>
          <el-button
            link
            type="primary"
            v-if="row.confirmationStatus === '已确认'"
            @click="handleCancel(row)"
          >
            撤销确认
          </el-button>
        </template>

        <!-- 工长备注列的slot -->
        <template #gzbz="{ row }">
          <div style="display: flex; align-items: center; gap: 8px">
            <el-input
              v-if="row.editingRemark"
              v-model="row.foremanRemark"
              placeholder="请输入工长备注"
              @blur="() => handleRemarkBlur(row)"
            />
            <span v-else style="flex: 1">{{ row.foremanRemark }}</span>
            <el-button
              link
              type="primary"
              :icon="row.editingRemark ? 'Check' : 'Edit'"
              @click="toggleRemarkEdit(row)"
            />
          </div>
        </template>
      </CustomTable>
    </div>
    <!-- 自定义右键菜单 -->
    <div
      v-show="contextMenuVisible"
      class="context-menu"
      :style="contextMenuStyle"
    >
      <div class="context-menu-item" @click.stop="handleRevoke(contextMenuRow)">
        撤销报工
      </div>
    </div>
    <!-- 进度条组件 -->
    <progress-bar ref="progressBar" @complete="onProgressComplete" />
  </div>
</template>

<script setup>
import { ref } from "vue";
import CustomTable from "/src/views/taskExecution/reportingWorkInspection/CustomTable.vue";
import {
  list,
  queryList,
  confirm,
  cancelTask,
  manageCancel,
  updateByIid,
  updateRemark,
} from "/src/api/taskExecution/foremanConfirm.js";
import ProgressBar from "@/components/ProgressBar/index.vue";
import dayjs from "dayjs";
import { ElMessage } from "element-plus";
const progressBar = ref(null);
const tableContainerRef = ref(null);
// 添加右键菜单相关引用
const contextMenuRef = ref(null);
const contextMenuVisible = ref(false);
const contextMenuRow = ref(null);
const contextMenuStyle = ref({
  left: "0px",
  top: "0px",
});
// 当天白班
const shiftOne = ref("07-04 白班");
// 当天晚班
const shiftTwo = ref("07-04 晚班");
// 选中的班次名称
const selectedShiftName = ref("07-04 白班");
// 班组下拉列表
const options = ref([]);
// 进度条完成回调
const onProgressComplete = () => {
  console.log("进度条加载完成");
};
// 确认状态
const workStatus = {
  ALL: "0",
  UNCONFIRMED: "1",
  CONFIRMED: "2",
};
// toolbar查询属性
const queryParams = ref({
  selectedShift: "" /*选中的班制*/,
  teamList: "" /*班组名称*/,
  searchValue: "" /**检索值 */,
  confirmStatus: workStatus.UNCONFIRMED /**派工状态 */,
});
const dataListRef = ref(null);
// 列表数据源
const dataList = ref([]);
// 列表列
const tableColumns = ref([
  { prop: "index", label: "序", width: 80, align: "center" },
  { prop: "", slot: "xmxx", label: "项目信息" },
  { prop: "", slot: "bjxx", label: "部件信息" },
  { prop: "", slot: "lzjxx", label: "零组件信息" },
  { prop: "taskContent", label: "任务内容" },
  { prop: "quantity", label: "任务数量", align: "center" },
  { prop: "pendingConfirmationCount", label: "待确认数", align: "center" },
  { prop: "progressPercentage", label: "进度", align: "center" },
  { prop: "weldNumber", label: "接头" },
  { prop: "operator", label: "操作工" },
  { prop: "", slot: "action", label: "操作", width: 80, align: "center" },
  { prop: "reportRemark", label: "报工备注" },
  { prop: "foremanRemark", slot: "gzbz", label: "工长备注" },
  { prop: "shiftSystem", label: "班制" },
  { prop: "workGroup", label: "班组" },
  { prop: "weldDepth", label: "接头深度" },
  { prop: "reportTime", label: "报工时间" },
  { prop: "confirmTime", label: "确认时间" },
  { prop: "teamTaskNumber", label: "班组任务编号" },
  { prop: "planRemark", label: "计划员备注" },
  { prop: "teamLeaderRemark", label: "班组长备注" },
  { prop: "executeRecordIid", label: "执行记录IID", visible: false },
  { prop: "executeRecordTime", label: "执行记录时间", visible: false },
]);

// 在组件挂载后执行
onMounted(async () => {
  // 确保 dataListRef.value 不为 null
  await getTeamData();
  // 获取工长确认列表
  await loadConfirmList();
  if (dataListRef.value) {
    dataListRef.value.enableColumnDrag();
  } else {
    console.error("dataListRef is null");
  }
  window.addEventListener("click", () => {
    contextMenuVisible.value = false;
  });
});

// 切换撤销按钮显示状态
const toggleRevokeButton = (row) => {
  // 先关闭所有其他行的按钮
  dataList.value.forEach((item) => {
    item.showRevoke = false;
  });
  // 切换当前行状态
  row.showRevoke = !row.showRevoke;
};

// 撤销报工处理
const handleRevoke = async (row) => {
  try {
    progressBar.value?.start();
    // 设置请求参数
    const params = {
      executeRecordIid: row.executeRecordIid,
    };
    const res = await manageCancel(params);
    if (res.code === 200) {
      ElMessage.success("报工记录已被成功撤销！");
      // 刷新列表
      loadConfirmList();
    }
  } catch (error) {
    console.error("报工记录无法被撤销!+错误原因" + error);
  } finally {
    progressBar.value?.complete();
  }

  // 这里可以添加撤销报工的业务逻辑
  console.log("撤销报工:", row);
};

// 获取班组数据
const getTeamData = async () => {
  try {
    const params = {
      teamName: null,
      teamCode: null,
      teamDesc: null,
    };
    const res = await queryList(params);
    if (res.code === 200) {
      options.value = res.data;
      console.log("班组数据:", res.data);
    }
  } catch (error) {
    console.error("班组数据:", error);
  }
};

// 点击搜索按钮
const handleSearch = async () => {
  console.log("点击搜索按钮:", queryParams.value);
  loadConfirmList();
};

// 载入工长确认列表
const loadConfirmList = async () => {
  try {
    progressBar.value?.start();

    const res = await list(queryParams.value);
    if (res.code === 200) {
      dataList.value = res.data.map((item, index) => ({
        ...item,
        index: index + 1, // 从1开始编号
        reportTime: dayjs(item.reportTime).format("YYMMDD HHmmss"),
        editingRemark: false, // 初始化为非编辑状态
        // 只在 confirmTime 有有效值时进行格式化
        confirmTime:
          item.confirmTime && dayjs(item.confirmTime).isValid()
            ? dayjs(item.confirmTime).format("YYMMDD HHmmss")
            : null,
      }));
      if (dataList.value) {
        dataListRef.value.setCurrentRow(dataList.value[0]);
      }
    }
  } catch (error) {
    console.error(error);
  } finally {
    progressBar.value?.complete();
  }
};

// 切换备注编辑状态
const toggleRemarkEdit = (row) => {
  row.editingRemark = !row.editingRemark;
  if (!row.editingRemark && row.foremanRemark !== row.originalRemark) {
    handleRemarkChange(row); // 保存修改
  }
};

// 备注框失去焦点处理
const handleRemarkBlur = (row) => {
  console.log("handleRemarkBlur");
  if (row.foremanRemark !== row.originalRemark) {
    handleRemarkChange(row); // 保存修改
  }
  row.editingRemark = false;
};

// 备注框保存事件
const handleRemarkChange = async (row) => {
  try {
    progressBar.value?.start();
    const params = {
      executeRecordIid: row.executeRecordIid,
      foremanRemark: row.foremanRemark,
    };
    const res = await updateRemark(params);
    if (res.code === 200) {
      // 根据iid更新数据
      updateDataByIid(row.executeRecordIid);
      ElMessage.success("工长备注保存成功！");
    }
  } catch (error) {
    console.log(error);
  } finally {
    progressBar.value?.complete();
  }
};

// 选择全部、未确认、已确认时响应的事件
const handleStatusChange = async () => {
  loadConfirmList();
};

// 班组选中改变后响应的事件
const handleTeamChange = async () => {
  loadConfirmList();
};

// 点击刷新按钮响应的事件
const handleRefresh = async () => {
  loadConfirmList();
};

// 点击确认按钮响应的事件
const handleConfirm = async (row) => {
  try {
    progressBar.value?.start();

    if (row.executeRecordIid) {
      const params = {
        executeRecordIid: row.executeRecordIid,
      };
      const res = await confirm(params);
      if (res.code === 200) {
        // 根据iid更新数据
        updateDataByIid(row.executeRecordIid);
        ElMessage.success("报工确认成功！");
      }
    } else {
      ElMessage.error("获取唯一ID失败！");
    }
  } catch (error) {
    ElMessage.error("报工确认失败！错误原因：" + error.message);
    // 刷新列表
    loadConfirmList();
  } finally {
    progressBar.value?.complete();
  }
};

// 点击撤销确认按钮响应的事件
const handleCancel = async (row) => {
  try {
    progressBar.value?.start();
    if (row.executeRecordIid) {
      const params = {
        executeRecordIid: row.executeRecordIid,
      };
      const res = await cancelTask(params);
      if (res.code === 200) {
        // 根据iid更新数据
        updateDataByIid(row.executeRecordIid);
        ElMessage.success("撤销确认成功！");
      }
    } else {
      ElMessage.error("获取唯一ID失败！");
    }
  } catch (error) {
    ElMessage.error("撤销确认失败！错误原因：" + error.message);
  } finally {
    progressBar.value?.complete();
  }
};

// 右键菜单
const handleRowContextMenu = (row, column, event) => {
  event.preventDefault(); // 阻止默认右键行为
  contextMenuRow.value = row;
  dataListRef.value.setCurrentRow(row);

  if (row.confirmationStatus === "未确认") {
    // 设置菜单位置
    contextMenuStyle.value = {
      left: `${event.clientX}px`,
      top: `${event.clientY}px`,
    };
    console.log("位置", contextMenuStyle.value);
    contextMenuVisible.value = true;
  }
};

// 根据某行id更新数据
const updateDataByIid = async (Iid) => {
  try {
    if (Iid) {
      const params = {
        executeRecordIid: Iid,
      };
      const res = await updateByIid(params);
      if (res.code === 200) {
        // 端口返回的新数据
        const updatedItem = res.data;
        const index = dataList.value.findIndex(
          (item) => item.executeRecordIid === Iid
        );
        if (index > -1) {
          // 替换旧数据
          dataList.value[index] = {
            ...dataList.value[index],
            ...updatedItem,
            reportTime: dayjs(updatedItem.reportTime).format("YYMMDD HHmmss"),
            confirmTime: updatedItem.confirmTime
              ? dayjs(updatedItem.confirmTime).format("YYMMDD HHmmss")
              : null,
          };
          // 设置焦点行
          dataListRef.value.setCurrentRow(dataList.value[index]);
        }
      }
    } else {
      console.error("Iid为空！");
      return;
    }
  } catch (error) {
    console.error("更新数据失败！");
  }
};
</script>

<style lang="scss" scoped>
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

  /* 页眉容器，用于放置PageHeader和栅栏图标 */
  .header-container {
    position: relative;
    display: flex;
    align-items: center;
    width: 100%;
    flex-shrink: 0; /* 防止头部被压缩 */

    .page-header {
      display: flex;
      align-items: center;
      padding: 8px;
      width: 100%;
      background-color: #3f444d;
      border-radius: 8px;
      box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
        4px 4px 18px 0px rgba(0, 0, 0, 0.75);
      margin-bottom: 6px;
      gap: 16px;

      /**深度穿透控制*/
      :deep(.el-select),
      :deep(.el-input) {
        height: 32px !important;
      }

      :deep(.el-select) {
        width: 200px !important;
        flex-shrink: 0;

        /* 标签样式 */
        .el-tag {
          background-color: #f0f2f5 !important;
          border-color: #dcdfe6 !important;
          color: #606266 !important;
          font-size: 12px !important;

          .el-tag__close {
            color: #909399 !important;
            &:hover {
              background-color: #e4e7ed !important;
              color: #606266 !important;
            }
          }
        }
      }

      :deep(.el-input) {
        width: 200px !important;
        height: 32px !important;
        flex-shrink: 0;

        .el-input__wrapper {
          height: 32px;
          padding: 0 10px;
          border-radius: 8px;
          background-color: #fcfefd !important;
          box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
            -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
            2px 2px 4px 0px rgba(0, 0, 0, 0.75);
          border: none;

          &:hover {
            background-color: #fcfefd !important;
          }

          &.is-focus {
            background-color: #fcfefd !important;
            box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.15) inset,
              -1px -1px 4px 0px rgba(59, 68, 81, 0.5),
              1px 1px 2px 0px rgba(0, 0, 0, 0.5);
          }
        }

        .el-input__inner {
          color: #272f38;
          font-size: 14px;
          height: 100%;
          background-color: transparent !important; // 确保不覆盖wrapper的背景色
          &::placeholder {
            color: rgba(39, 47, 56, 0.6) !important; // 深色半透明 placeholder
          }
        }
      }

      .status-radio-group {
        display: flex;
        gap: 16px;
        margin-left: 16px; // 与左侧元素保持间距

        :deep(.el-radio) {
          margin: 0;
          color: #ffffff;

          // 单选框按钮样式
          .el-radio__input {
            .el-radio__inner {
              width: 16px;
              height: 16px;
              background-color: #3f444d;
              border-color: rgba(255, 255, 255, 0.3);
              box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
                -2px -2px 4px 0px rgba(59, 68, 81, 0.75),
                2px 2px 4px 0px rgba(0, 0, 0, 0.75);

              &::after {
                background-color: #febf3b;
                width: 8px;
                height: 8px;
              }
            }

            // 选中状态
            &.is-checked {
              .el-radio__inner {
                background-color: #3f444d;
                border-color: #febf3b;
              }
            }
          }

          // 文字样式
          .el-radio__label {
            color: #ffffff;
            font-size: 14px;
            padding-left: 6px;
          }

          // 选中状态文字
          &.is-checked .el-radio__label {
            color: #febf3b;
            font-weight: bold;
          }
        }
      }
    }
  }

  /**按钮样式 */
  .search-btn {
    background-color: #3f444d;
    border-color: transparent;
    color: #ffffff;
    border-radius: 8px;
    box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
      -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
      2px 2px 4px 0px rgba(0, 0, 0, 0.75);
    padding: 0 16px;
    height: 32px;
    font-size: 14px;

    &:hover {
      background-color: #4a4f58;
      border-color: transparent;
      color: #ffffff;
    }

    &:active {
      color: #febf3b;
      box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.15) inset,
        -1px -1px 4px 0px rgba(59, 68, 81, 0.5),
        1px 1px 2px 0px rgba(0, 0, 0, 0.5);
    }
  }

  .search-btn.active,
  .search-btn.active:hover {
    background-color: #febf3b !important;
    color: white !important;
    font-weight: bold;
    box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.15) inset,
      -1px -1px 4px 0px rgba(59, 68, 81, 0.5),
      1px 1px 2px 0px rgba(0, 0, 0, 0.5);
  }

  .table-container {
    height: calc(100vh - 200px);
    width: 100%;
    overflow: hidden !important; /* 隐藏容器滚动条 */
    position: relative; /* 为绝对定位的表格提供上下文 */

    // 确保容器内元素不溢出
    > * {
      height: 100%;
      width: 100%;
    }
  }
}

.underline-number {
  text-decoration: underline;
  cursor: pointer;
  color: #409eff;

  &:hover {
    color: #66b1ff;
  }
}

/* 修改 el-select 折叠标签的 tooltip 背景色 */
:deep(.custom-tags-tooltip) {
  background-color: #ffffff !important; /* 深灰色背景 */
  color: #333 !important; /* 白色文字 */
  border: 1px solid #5a5f67 !important; /* 边框颜色 */

  /* 修改箭头颜色 */
  .el-popper__arrow::before {
    background-color: #3f444d !important;
    border-color: #5a5f67 !important;
  }
}

/* 优化后的右键菜单样式 */
.context-menu {
  position: fixed;
  z-index: 9999;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  overflow: hidden;
  box-sizing: border-box;
  width: auto; /* 改为自适应宽度 */
  min-width: 150px; /* 设置最小宽度 */
  padding: 0; /* 移除内边距 */
}

.context-menu-item {
  display: flex;
  align-items: center;
  height: 48px; /* 减小高度 */
  line-height: 28px; /* 减小行高 */
  padding: 0 12px; /* 减小内边距 */
  cursor: pointer;
  color: #272f38;
  transition: background-color 0.2s;
  white-space: nowrap;
  font-size: 16px; /* 减小字体大小 */
}

.context-menu-item:hover {
  background-color: #f5f5f5;
  color: #febf3b;
}
</style>
