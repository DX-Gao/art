<template>
  <el-dialog
    :model-value="showDialog"
    title="高级查询"
    width="45%"
    :destroy-on-close="true"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    style="background-color: #1d1e1f"
    @close="handleClose"
  >
    <div class="dialog-item">
      <div style="display: flex; flex: 1; align-content: center">
        <div class="btn-style" @click="clearAll">清空</div>
        <span style="margin-top: 6px; color: #60c5ff" @click="preSearch">上一次查询</span>

        <el-select
          v-model="selectName"
          placeholder="请选择"
          style="width: 200px !important; margin: 0 10px"
          clearable
          @change="changeSelect"
        >
          <el-option
            v-for="item in options"
            :key="item.condiName"
            :label="item.condiName"
            :value="item.condiName"
          >
            <div style="display: flex; justify-content: space-between">
              <span>{{ item.condiName }}</span>
              <span
                v-if="item.isEmbedded == 1"
                class="delete-icon"
                @click.stop="deleteItem(item)"
              >
                <el-icon><Delete /></el-icon>
              </span>
            </div>
          </el-option>
        </el-select>
        <el-input
          v-model="condiName"
          style="width: 200px !important; margin-right: 10px; height: 32px !important"
        ></el-input>
        <!-- <el-button type="primary" @click="save"></el-button> -->
        <div class="btn-style" @click="save">保存</div>
      </div>
      <div style="display: flex; margin-bottom: 10px">
        <div class="btn-style" @click="">TAB基本条件</div>
        <div class="btn-style" @click="">使用帮助</div>
      </div>
      <!-- {{ JSON.stringify(data) }} -->
      <el-table ref="table" height="500" :data="data">
        <el-table-column
          v-for="column in columns"
          :prop="column.prop"
          :label="column.label"
          :width="column.width"
        >
          <!-- {{ column.prop }} -->
          <template #default="{ row, $index }">
            <template v-if="column.prop == 'value'">
              <div v-if="row.type === 'input'">
                <el-input
                  @blur="changeInput(row)"
                  placeholder="请输入"
                  v-model="row.value"
                ></el-input>
              </div>
              <div v-if="row.type === 'select'">
                <el-select v-model="row.value" placeholder="Select" style="width: 240px">
                  <el-option
                    v-for="item in row.option"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </div>
            </template>
            <template v-if="column.prop == 'priority'">
              <!-- {{ $index + 1 }} -->
              <el-input placeholder="请输入" v-model="row.priority"></el-input>
            </template>
            <template v-if="column.prop == 'order'">
              <span
                @click="changeOrder(row, 'asc')"
                :class="{ isActive: row.order === 'asc' }"
                >升序</span
              >
              <span
                :class="{ isActive: row.order === 'desc' }"
                style="margin-left: 5px"
                @click="changeOrder(row, 'desc')"
                >降序</span
              >
            </template>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <template #footer>
      <div
        class="dialog-footer"
        style="display: flex; justify-content: end; align-items: center"
      >
        <!-- <el-button @click="handleClose" class="dialog-btn cancel-btn"
          ></el-button
        > -->
        <div class="btn-style" style="padding: 6px 20px" @click="handleClose">取 消</div>
        <div
          class="btn-style"
          style="padding: 6px 20px; margin-left: 50px"
          @click="SearchValue"
        >
          查 询
        </div>
        <!-- <el-button
          type="primary"
          @click="SearchValue"
          class="dialog-btn confirm-btn"
          ></el-button
        > -->
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, reactive, computed, nextTick, watch, onMounted, onUnmounted } from "vue"
import {
  generateQueryCondition,
  conditionToSQL,
  buildSQLCondition,
  reverseQueryCondition,
} from "./index.js"
import {
  getCondiNameList,
  getColumnCondi,
  saveColumnUserQuery,
  deleteSelect,
} from "@/api/demo.js"

import {
  encryptToHex,
  vdFnXorEncrypt,
  hexStringToUint8Array,
  uint8ArrayToHexString,
  decryptFromHex,
} from "@/utils/encrypt.js"
import { ElMessage, ElMessageBox } from "element-plus"

const props = defineProps({
  data: {
    type: Array,
    default: () => [],
  },
  // 弹框是否打开
  showDialog: {
    type: Boolean,
    default: false,
  },
  // 搜索框下拉数组
  options: {
    type: Array,
    default: () => [],
  },
  searchkey: {
    type: String,
  },
})

const emit = defineEmits(["handleClose", "handleSearch", "getCondiName"])
const selectName = ref("") // 下拉框选中的值
const rowIndex = ref(0)

// const options = ref([]);

const columns = ref([
  {
    prop: "priority",
    label: "优先级",
  },
  {
    prop: "name",
    label: "字段",
  },
  {
    prop: "value",
    label: "查询值",
  },
  {
    prop: "order",
    label: "排序",
    width: 100,
  },
])

// 关闭弹框
const handleClose = () => {
  props.data.forEach(item => {
    item.value = ""
    item.order = ""
    item.priority = ""
  })
  emit("handleClose")
}

const historySearch = ref()
const changeSelect = async () => {
  clearAll()
  const data = {
    billName: props.searchkey,
    condiName: selectName.value,
  }
  condiName.value = selectName.value
  const res = await getColumnCondi(data)
  if (res.code == 200) {
    historySearch.value = res.data
    historySearch.value.forEach(ele => {
      props.data.forEach(item => {
        if (ele.fieldCode == item.fieldCode) {
          item.value = ele.value ?? ""
          item.order = ele.order ?? ""
          item.priority = ele.priority ?? ""
        }
      })
    })
  }
}

// 删除
const deleteItem = async item => {
  // 显示确认对话框
  ElMessageBox.confirm(`确定要删除 "${item.condiName}" 吗?`, "提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  })
    .then(() => {
      // 调用后台接口删除数据
      const data = {
        billName: props.searchkey,
        condiName: item.condiName,
      }
      deleteSelect(data).then(res => {
        if (res.code == 200) {
          ElMessage({
            type: "success",
            message: "删除成功!",
          })
        }
        // 如果删除的是当前选中的项，清空选中值
        if (selectName.value === item.condiName) {
          selectName.value = ""
          historySearch.value = ""
        }
        emit("getCondiName", data)
      })
    })
    .catch(() => {
      ElMessage({
        type: "info",
        message: "已取消删除",
      })
    })
}

// 查询方法
const SearchValue = () => {
  // const data = transformSql();
  console.log(JSON.stringify(props.data))
  const data = buildSQLCondition(props.data)
  const hexKey = "0x1234567890ABCDEF1234567890ABCDEF"
  console.log("原始明文:", data)
  // // 加密
  const encryptedHex = encryptToHex(data, hexKey)
  console.log("加密结果 (十六进制):", encryptedHex)
  emit("handleSearch", "0x" + encryptedHex)
  emit("handleClose")
}

// 清空高级搜索的条件
const clearAll = () => {
  rowIndex.value = 0
  if (props.data && props.data.length > 0) {
    props.data.forEach(ele => {
      ele.value = ""
      ele.order = ""
      ele.priority = ""
    })
  }
}
// 上一次查询
const preSearch = async () => {
  clearAll()
  selectName.value = ""
  condiName.value = ""
  const data = {
    billName: props.searchkey,
  }
  const res = await getColumnCondi(data)
  if (res.code == 200) {
    console.log("查询成功")
    // 处理获取的值
    historySearch.value = res.data
    historySearch.value.forEach(ele => {
      props.data.forEach(item => {
        if (ele.fieldCode == item.fieldCode) {
          item.value = ele.value
          item.order = ele.order ?? ""
          item.priority = ele.priority ?? ""
        }
      })
    })
  }
}

// 获取历史搜索条件
const getHistorySearch = () => {
  const data = {
    searchkey: props.searchkey,
  }
  console.log(data)
  // 调用获取历史存储数据接口 对options进行复制
}

const condiName = ref("")
// 存储本次搜索条件
const save = async () => {
  if (condiName.value == "") {
    return ElMessage.error("请输入存储名称")
  }
  const sql = buildSQLCondition(props.data)
  const hexKey = "0x1234567890ABCDEF1234567890ABCDEF"

  //  console.log(JSON.stringify(props.data));
  // const data = buildSQLCondition(props.data);
  // const hexKey = "0x1234567890ABCDEF1234567890ABCDEF";
  // console.log("原始明文:", data);
  // // // 加密
  // const encryptedHex = encryptToHex(data, hexKey);
  // console.log("加密结果 (十六进制):", encryptedHex);

  // console.log("原始明文1111:", data);

  // // 加密
  const encryptedHex = encryptToHex(sql, hexKey)
  const data = {
    billName: props.searchkey,
    columnCondi: "0x" + encryptedHex,
    condiName: condiName.value,
  }

  const res = await saveColumnUserQuery(data)
  if (res.code == 200) {
    console.log("保存成功 ！！！！！")
    const params = {
      billName: props.searchkey,
      condiName: condiName.value,
    }
    // emit("getCondiName", params);
  }
  // 调用后台保存搜索条件接口 传输data
}

const changeInput = row => {
  if (row.priority == "") {
    rowIndex.value++
    row.priority = rowIndex.value
  }
}

const changeOrder = (row, value) => {
  if (row.priority == "") {
    rowIndex.value++
    row.priority = rowIndex.value
  }
  if (value == "asc") {
    if (row.order != "asc") {
      row.order = "asc"
    }
    // else {
    //   row.order = "";
    // }
  } else if (value == "desc") {
    if (row.order != "desc") {
      row.order = "desc"
    }
    // else {
    //   row.order = "";
    // }
  }
}

// 当列配置变化时，更新布局
watch(
  () => props.showDialog,
  val => {
    if (val) {
      preSearch()
    }
  },
  { deep: true },
)
</script>

<style lang="scss" scoped>
.dialog-item {
  .isActive {
    color: #60c5ff;
  }

  :deep(.el-input) {
    .el-input__wrapper {
      // border: 1px solid #dcdfe6 !important;
      background-color: #ffffff;
      &:hover {
        border-color: #c0c4cc !important;
      }
    }

    input {
      color: #000000 !important;
      &::placeholder {
        color: #999 !important;
      }
    }
  }

  .delete-icon {
    color: #f56c6c;
    cursor: pointer;
    margin-left: 10px;
    font-size: 14px;
    float: right;
  }
  .delete-icon:hover {
    color: #f78989;
  }
  :deep(.el-table) {
    .el-scrollbar__wrap {
      border-radius: 12px !important;
    }
    .el-table__header th {
      overflow: hidden;
      box-shadow: 1px 16px 9px -9px rgba(255, 255, 255, 0.25) inset,
        1px -6px 13px -7px rgba(0, 0, 0, 0.25) inset,
        -4px 8px 10px 0px rgba(59, 68, 81, 0.5);
    }
    th.el-table__cell {
      &:first-child {
        border-top-left-radius: 10px !important;
      }
      &:last-child {
        border-top-right-radius: 10px !important;
      }
      &:nth-child(even),
      &:nth-child(odd) {
        background-color: #3f444d !important;
      }
      .cell {
        font-size: 16px !important;
        justify-content: flex-start;
      }
    }
    .el-table__row {
      background-color: #fff;
    }
    td.el-table__cell {
      &:first-child {
        border-top-left-radius: 8px;
        border-bottom-left-radius: 8px;
      }
      &:last-child {
        border-top-right-radius: 8px;
        border-bottom-right-radius: 8px;
      }
      .cell {
        font-size: 16px !important;
        color: #333;
      }
    }
    /* 设置鼠标悬停时的行背景色 */
    .el-table__body tr:hover > td {
      background-color: #98c9eb !important;
    }
    td {
      vertical-align: middle;
    }

    // 表格阴影
    .el-table__row {
      border-radius: 10px;
      box-shadow: 0px -2px 11px 0px rgba(0, 0, 0, 0.5) inset,
        0px 3px 30px 0px rgba(255, 255, 255, 0.5) inset,
        0px 3px 6px -1px rgba(0, 0, 0, 0.2);
    }

    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;

      /**排序图标样式*/
      .sort-icon {
        margin-right: 8px;
        cursor: pointer;
        color: #c0c4cc;
        transition: all 0.2s;
        display: flex;
        align-items: center;

        &:hover {
          color: #febf3b;
        }

        .el-icon {
          font-size: 16px;
        }

        &.active {
          color: #febf3b;
        }
      }

      .filter-input-container {
        background: white;
        border-radius: 4px;
        padding: 4px;
        width: 150px;
        z-index: 100;

        :deep(.el-input) {
          width: 100%;

          .el-input__wrapper {
            background: white !important;
            border: 1px solid #dcdfe6 !important;
            box-shadow: none !important;
            height: 36px;
            border-radius: 4px;

            .el-input__inner {
              font-size: 14px;
              font-weight: 500;

              &::placeholder {
                color: #999 !important;
              }
            }
          }

          .el-input__wrapper.is-focus,
          .el-input__wrapper:hover {
            box-shadow: none !important;
            border: none !important;
          }

          .el-input__wrapper.is-focus {
            box-shadow: none !important;
          }
        }
      }
    }

    .header-label {
      flex: 1;
      text-align: center;
    }

    .filter-icon {
      cursor: pointer;
      color: #c0c4cc;
      transition: all 0.2s;
      margin-left: 8px;
      font-size: 16px;

      &:hover {
        color: #febf3b;
      }

      i {
        font-size: 16px;

        &.active-filter {
          color: #febf3b;
        }
      }

      .cell {
        display: flex !important;
        justify-content: center !important;
      }
    }

    /* 以下是原 CustomTable.vue 的样式 */
    --el-table-border-color: transparent;
    --el-table-border: none;
    --el-table-text-color: #333;
    --el-table-header-text-color: white;
    --el-table-header-background-color: #3f444d !important;

    /* 拖拽样式 */
    th {
      transition: transform 0.2s ease;

      &.dragging {
        transform: none !important;
      }

      &.drag-over {
        background-color: transparent !important;
      }
    }

    /* 强制覆盖当前行高亮颜色 */
    .el-table__body {
      tr.current-row {
        > td {
          background-color: #469cd5 !important; // 移除rgba透明效果

          /* 保持圆角效果 */
          &:first-child {
            border-top-left-radius: 8px !important;
            border-bottom-left-radius: 8px !important;
          }
          &:last-child {
            border-top-right-radius: 8px !important;
            border-bottom-right-radius: 8px !important;
          }
        }
      }

      /* 悬停效果 */
      tr:hover > td {
        background-color: #98c9eb !important; // 移除rgba透明效果
      }
    }

    // 表格头部样式
    .el-table__header-wrapper {
      position: sticky;
      top: 0;
      z-index: 10;
      overflow: hidden;
      border-top-left-radius: 10px;
      border-top-right-radius: 10px;
      align-items: center;

      th {
        position: relative;
        background-color: #3f444d !important;
        border: none !important;

        &:first-child {
          border-top-left-radius: 10px !important;
        }

        &:last-child {
          border-top-right-radius: 10px !important;
        }

        .cell {
          font-size: 16px;
          display: flex;
        }
      }

      .el-table__header-cell {
        cursor: grab;

        &:active {
          cursor: grabbing;
          border: none !important;
          outline: none !important;
          box-shadow: none !important;
        }
      }

      // 全局去除表头边框
      th {
        border: none !important;
        outline: none !important;
      }

      .sortable-ghost {
        opacity: 0.7 !important;
        background-color: #3f444d !important;
        transition: opacity 0.2s ease;
      }
    }

    // 表格行样式
    .el-table__body {
      tr {
        background-color: #fff;

        td {
          &:first-child {
            border-top-left-radius: 8px;
            border-bottom-left-radius: 8px;
          }

          &:last-child {
            border-top-right-radius: 8px;
            border-bottom-right-radius: 8px;
          }

          .cell {
            font-size: 16px;
          }
        }
      }
    }

    // 隐藏默认边框
    &.el-table--border {
      .el-table__inner-wrapper::after,
      .el-table__border-left-patch,
      &::after,
      &::before,
      .el-table__inner-wrapper::before {
        display: none;
      }
    }

    .header-with-hint {
      position: relative;
      padding-right: 15px;
      cursor: move;

      &:active {
        cursor: grabbing;
      }
    }

    .drag-hint-icon {
      position: absolute;
      right: 0;
      top: 50%;
      transform: translateY(-50%);
      height: 22px;
      width: 3px;
      background: #8c8f94;
      margin: 0;
    }

    .el-table__fixed,
    .el-table__fixed-right,
    .el-table__fixed-left {
      z-index: 2 !important;
    }

    /* 新增：修复固定列背景色问题 */
    :deep(.el-table__fixed, .el-table__fixed-left) {
      box-shadow: none;

      th,
      td {
        background-color: inherit !important;
        opacity: 1 !important;
      }

      /* 表头固定列背景色 */
      th {
        background-color: #3f444d !important;
      }

      /* 表格体固定列背景色 */
      td {
        background-color: #fff !important;
        border-radius: 10px !important;
        box-shadow: 0px -2px 11px 0px rgba(0, 0, 0, 0.5) inset,
          0px 3px 30px 0px rgba(255, 255, 255, 0.5) inset,
          0px 3px 6px -1px rgba(0, 0, 0, 0.2) !important;
      }

      /* 悬停状态 */
      .el-table__body tr:hover > td {
        background-color: #98c9eb !important;
      }

      /* 当前行高亮 */
      tr.current-row > td {
        background-color: #469cd5 !important; // 移除rgba透明效果
      }
    }
  }
}
.btn-style {
  background-color: #3f444d;
  border-color: transparent;
  color: #ffffff;
  margin-right: 8px;
  border-radius: 8px;
  box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
    -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75), 2px 2px 4px 0px rgba(0, 0, 0, 0.75);
  padding: 7px 20px;
  height: 32px;
}
</style>
