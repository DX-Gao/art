<template>
  <div>
    <!-- 焊材领用页面 -->
    <div class="requisition-tabs">
      <div class="requisition-header">
        <div style="width: 110px">
          <!-- tabList -->
          <div
            v-for="item in tabList"
            :key="item.name"
            class="tab-item"
            :class="{ active: requisitionTab === item.name }"
            @click="changeActiveTab(item.name)"
          >
            {{ item.label }}
          </div>
        </div>
        <div style="width: calc(100% - 110px)">
          <!-- 自定义表格 -->
          <div
            class="table-container"
            style="height: 100%; width: 100%"
            ref="tableContainerRef"
          >
            <el-table
              ref="jobTaskRef"
              v-if="requisitionTab == 'jobTask'"
              :data="jobTaskData"
              style="width: 100%"
              row-key="id"
              :row-style="{ height: '54px' }"
              :header-row-style="{ height: '50px' }"
              :header-cell-style="{ textAlign: 'center' }"
              resizable
              border
              lazy
              :cell-style="{
                borderColor: 'transparent',
                borderRight: 'none',
                borderBottom: '1px solid #333',
                textAlign: 'left',
              }"
              height="100%"
              max-height="100%"
              highlight-current-row
              :current-row-key="currentRowId"
              table-layout="auto"
              class="table-with-header-shadow"
            >
              <el-table-column type="expand">
                <template #default="props">
                  <div>
                    <el-table
                      :data="props.row.inventoryInfoList"
                      :row-style="{ height: '54px' }"
                      :header-row-style="{ height: '50px' }"
                      :header-cell-style="{
                        textAlign: 'center',
                        color: '#fffff !important',
                      }"
                      :cell-style="{
                        borderColor: 'transparent',
                        borderRight: 'none',
                        borderBottom: '1px solid #333',
                        textAlign: 'left',
                      }"
                      resizable
                      border
                      lazy
                      table-layout="auto"
                      highlight-current-row
                      class="table-with-header-shadow"
                      height="100%"
                      @row-click="checkRow"
                    >
                      <el-table-column width="55" align="center">
                        <template #default="scope">
                          <el-radio
                            :label="scope.row.id"
                            v-model="selectedRowId"
                          >
                            {{ " " }}
                          </el-radio>
                        </template>
                      </el-table-column>
                      <el-table-column label="物料编号" prop="matnr" />
                      <el-table-column label="物料描述" prop="maktx" />
                      <el-table-column label="工艺备注" prop="gybz" />
                      <el-table-column label="焊接方法" prop="hjff" />
                    </el-table>
                  </div>
                </template>
              </el-table-column>
              <el-table-column
                v-for="(column, index) in jobTaskColumns"
                :key="index"
                :prop="column.prop"
                :width="column.width ? column.width : 'aoto'"
                :label="column.label"
              >
              </el-table-column>
            </el-table>
            <div v-if="requisitionTab == 'outSourced'">
              <div style="margin-bottom: 10px">
                <el-input
                  style="width: 260px; margin-right: 10px"
                  v-model="outSourcedInput"
                  class="search-input"
                  placeholder="支持清单号、令号、发外单编号模糊搜索"
                >
                  <template #prefix>
                    <el-icon class="search-icon"><search /></el-icon>
                  </template>
                </el-input>
                <el-button type="primary" class="preset-shift-btn" @click=""
                  >搜索</el-button
                >
              </div>
              <el-table
                ref="jobTaskRef"
                :data="outSourcedData"
                style="width: 100%"
                row-key="id"
                :row-style="{ height: '54px' }"
                :header-row-style="{ height: '50px' }"
                :header-cell-style="{ textAlign: 'center' }"
                resizable
                border
                lazy
                :cell-style="{
                  borderColor: 'transparent',
                  borderRight: 'none',
                  borderBottom: '1px solid #333',
                  textAlign: 'left',
                }"
                height="100%"
                max-height="100%"
                highlight-current-row
                :current-row-key="currentRowId"
                table-layout="auto"
                class="table-with-header-shadow"
              >
                <!-- <el-table-column type="expand">
                <template #default="props">
                  <div>
                    <el-table
                      :data="props.row.hcList"
                      :row-style="{ height: '54px' }"
                      :header-row-style="{ height: '50px' }"
                      :header-cell-style="{
                        textAlign: 'center',
                        color: '#fffff !important',
                      }"
                      :cell-style="{
                        borderColor: 'transparent',
                        borderRight: 'none',
                        borderBottom: '1px solid #333',
                        textAlign: 'left',
                      }"
                      resizable
                      border
                      lazy
                      table-layout="auto"
                      highlight-current-row
                      class="table-with-header-shadow"
                      height="100%"
                      @row-click="checkRow"
                    >
                      <el-table-column width="55" align="center">
                        <template #default="scope">
                          <el-radio
                            :label="scope.row.id"
                            v-model="selectedRowId"
                            disabled
                          >
                            {{ " " }}
                          </el-radio>
                        </template>
                      </el-table-column>
                      <el-table-column label="物料编号" prop="matnr" />
                      <el-table-column label="物料描述" prop="maktx" />
                      <el-table-column label="工艺备注" prop="gybz" />
                      <el-table-column label="焊接方法" prop="hjff" />
                    </el-table>
                  </div>
                </template>
              </el-table-column> -->
                <el-table-column
                  v-for="(column, index) in outSourcedColumns"
                  :key="index"
                  :prop="column.prop"
                  :width="column.width ? column.width : 'aoto'"
                  :label="column.label"
                >
                </el-table-column>
              </el-table>
            </div>
            <div v-if="requisitionTab == 'other'">
              <div style="margin-bottom: 10px">
                <el-input
                  style="width: 260px; margin-right: 10px"
                  v-model="otherInput"
                  class="search-input"
                  placeholder="支持清单号、令号、发外单编号模糊搜索"
                >
                  <template #prefix>
                    <el-icon class="search-icon"><search /></el-icon>
                  </template>
                </el-input>
                <el-button type="primary" class="preset-shift-btn" @click=""
                  >搜索</el-button
                >
              </div>
              <el-table
                ref="jobTaskRef"
                :data="otherData"
                style="width: 100%"
                row-key="id"
                :row-style="{ height: '54px' }"
                :header-row-style="{ height: '50px' }"
                :header-cell-style="{ textAlign: 'center' }"
                resizable
                border
                lazy
                :cell-style="{
                  borderColor: 'transparent',
                  borderRight: 'none',
                  borderBottom: '1px solid #333',
                  textAlign: 'left',
                }"
                height="100%"
                max-height="100%"
                highlight-current-row
                :current-row-key="currentRowId"
                table-layout="auto"
                class="table-with-header-shadow"
              >
                <el-table-column
                  v-for="(column, index) in otherColumns"
                  :key="index"
                  :prop="column.prop"
                  :width="column.width ? column.width : 'aoto'"
                  :label="column.label"
                >
                </el-table-column>
              </el-table>
            </div>
          </div>
        </div>
      </div>
      <div class="footer-container">
        <el-table
          :data="checkTableData"
          :row-style="{ height: '54px' }"
          :header-row-style="{ height: '50px' }"
          :header-cell-style="{
            textAlign: 'center',
            color: '#fffff !important',
          }"
          :cell-style="{
            borderColor: 'transparent',
            borderRight: 'none',
            borderBottom: '1px solid #333',
            textAlign: 'left',
          }"
          resizable
          border
          lazy
          table-layout="auto"
          highlight-current-row
          class="table-with-header-shadow"
          height="160px"
        >
          <el-table-column
            label="序号"
            width="55"
            type="index"
            align="center"
          ></el-table-column>
          <!-- <el-table-column
            label="批次号"
            prop="charg"
            align="center"
          ></el-table-column> -->
          <el-table-column
            label="货位"
            width="150"
            prop="materialLocation"
            align="center"
          ></el-table-column>
          <el-table-column
            label="库存数量"
            width="150"
            prop="stockNum"
            align="center"
          >
          </el-table-column>
          <el-table-column
            label="发料数"
            width="150"
            prop="sendNum"
            align="center"
          >
            <template #default="scope">
              <!-- <el-input
                v-model="scope.row.sendNum"
                @blur="checkTakeoutConunt(scope.row)"
                size="mini"
                type="number"
              ></el-input> -->
              <el-input-number
                v-model="scope.row.sendNum"
                @blur="checkTakeoutConunt(scope.row)"
                :step="1"
                :precision="2"
                :max="scope.row.stockNum"
                :min="0"
              />
            </template>
          </el-table-column>
          <el-table-column
            label="主计量单位"
            prop="mainUnit"
            align="center"
            width="150"
          ></el-table-column>
          <el-table-column
            label="次数量"
            prop="secondNum"
            width="150"
            align="center"
          ></el-table-column>
          <el-table-column
            label="次计量单位"
            prop="secondUnit"
            align="center"
            width="150"
          ></el-table-column>
          <el-table-column
            label="在检库存数量"
            prop="inCheckStockQty"
            align="center"
            width="150"
          ></el-table-column>
          <el-table-column
            label="供应商"
            prop="zliName"
            align="center"
            width="150"
          ></el-table-column>
          <el-table-column
            label="检验编号"
            prop="zinspNo"
            align="center"
            width="150"
          ></el-table-column>
          <el-table-column
            label="令号标识"
            prop="orderNumFlag"
            align="center"
            width="150"
          ></el-table-column>
          <el-table-column
            label="令号描述"
            prop="orderNumDesc"
            align="center"
            width="150"
          ></el-table-column>
          <el-table-column
            label="库存备注"
            prop="InventoryRemark"
            align="center"
            width="150"
          ></el-table-column>
        </el-table>
        <div class="right-footer">
          <div style="padding: 10px 0">预留行号</div>
          <div
            :class="item.isSelected ? 'rowNoButtonActive' : 'rowNoButton'"
            v-for="item in rightFooterData"
            @click="checkRight(item)"
          >
            <span
              >{{ item.rsNum }}
              <!-- <span v-if="item.rsQty">{{ "预留总数" + item.rsQty }}</span> -->
              <span v-if="item.availQty">{{
                "可用" + item.availQty
              }}</span></span
            >
          </div>
          <el-button type="primary" @click="submitForm">确认领出</el-button>
        </div>
      </div>
    </div>
    <el-dialog
      v-model="dialogVisible"
      width="400px"
      :before-close="closeDialog"
      append-to-body
      style="background-color: #1d1e1f"
    >
      <div>
        <div class="dialog-des">请输入其他编号</div>
        <el-input v-model="otherNo"></el-input>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="closeDialog" class="dialog-btn cancel-btn"
            >取 消</el-button
          >
          <el-button
            type="primary"
            @click="submitNo"
            class="dialog-btn confirm-btn"
            >确 定</el-button
          >
        </div>
      </template>
    </el-dialog>
  </div>
</template>
<script setup>
import {
  reqLists,
  reqListE,
  reqConfirm,
  getReserveRow,
} from "@/api/welding/returnRecord";
import { ref, onMounted, computed } from "vue";
import { ElMessage } from "element-plus";
const requisitionTab = ref("jobTask");
// tab数据
const jobTaskData = ref([]);
const otherData = ref([]);
const outSourcedData = ref([]);
const expandedRows = ref([]);
const currentRow = ref();
const selectedRowId = ref("");
const checkTableData = ref([]);
const rightFooterData = ref([]);
const currentRowId = ref("id");

// 其他编号弹框
const dialogVisible = ref(false);
const otherNo = ref("");

// 输入框
const otherInput = ref("");
const outSourcedInput = ref("");

const props = defineProps({
  // 选中行
  workerId: {
    type: String,
    default: "",
  },
  activeTab: {
    type: String,
    default: "0",
  },
  currentSearchText: {
    type: String,
    default: "",
  },
});

// tab列
const jobTaskColumns = ref([
  {
    prop: "orderNumber",
    label: "令号",
    filterable: true,
  },
  { prop: "billNumber", label: "清单号" },
  { prop: "prOrderNum", label: "生产订单号" },
  { prop: "componentName", label: "部件名称" },
  { prop: "teamTaskNumber", label: "任务编号" },
  {
    prop: "teamTaskName",
    label: "任务名称",
  },
]);
const outSourcedColumns = ref([
  {
    prop: "orderNo",
    label: "令号",
    filterable: true,
  },
  { prop: "partListNo", label: "清单号" },
  { prop: "prOrderNo", label: "生产订单号" },
  { prop: "createUserName", label: "项目名称" },
  { prop: "createUserName", label: "创建人" },
  { prop: "createDatetime", label: "创建时间" },
  { prop: "outSourceSeq", label: "发外单编号" },
]);
const otherColumns = ref([
  { prop: "matnr", label: "物料编号" },
  { prop: "maktx", label: "物料描述" },
  { prop: "processRemark", label: "工艺备注" },
  { prop: "weldMethod", label: "焊接方法" },
]);

const tabList = ref([
  {
    label: "作业任务",
    name: "jobTask",
  },
  {
    label: "外发",
    name: "outSourced",
  },
  {
    label: "其他",
    name: "other",
  },
]);
const changeActiveTab = (tab) => {
  requisitionTab.value = tab;
};

const handleRequisitionTabChange = (tab) => {
  requisitionTab.value = tab.props.name;
};

// 生命周期钩子
onMounted(() => {
  getList();
});

const checkRow = (row) => {
  currentRow.value = row;
  selectedRowId.value = row.id;
  getListE(row);
  getYuliu(row);
  // checkTableData.value = [
  //   {
  //     adminUserName: null,
  //     bindId: null,
  //     charg: "2501004400",
  //     chooseRsnum: null,
  //     createDatetime: null,
  //     createUserName: null,
  //     erfme: "KG",
  //     gybz: null,
  //     id: 1810,
  //     localQuantity: 105.67,
  //     maktx: "非合金钢及细晶粒钢焊条\\E5015 Φ4.0mm HBC",
  //     materialLocation: "H600",
  //     matnr: "80004706",
  //     operationQuantity: 1,
  //     operationType: null,
  //     orderNo: "HBC-210423-6",
  //     otherNo: null,
  //     outsourceNo: null,
  //     partListNo: "F0227740016681",
  //     partName: null,
  //     posid: "110",
  //     postingErrorMessage: null,
  //     prOrderNo: "10003245492",
  //     rsnum: null,
  //     rsnumList: null,
  //     rspos: null,
  //     sapQuantity: 105.67,
  //     teamTaskNo: "20250630晚DH08",
  //     updateDatetime: null,
  //     zinspNo: "J2409307",
  //     zliname: "天津大桥集团电焊条供销有限公司",
  //     znotes: "符合GB/T5117及NB/T47018",
  //   },
  //   {
  //     adminUserName: null,
  //     bindId: null,
  //     charg: "2501004400",
  //     chooseRsnum: null,
  //     createDatetime: null,
  //     createUserName: null,
  //     erfme: "KG",
  //     gybz: null,
  //     id: 1811,
  //     localQuantity: 105.67,
  //     maktx: "非合金钢及细晶粒钢焊条\\E5015 Φ4.0mm HBC",
  //     materialLocation: "H600",
  //     matnr: "80004706",
  //     operationQuantity: 1,
  //     operationType: null,
  //     orderNo: "HBC-210423-6",
  //     otherNo: null,
  //     outsourceNo: null,
  //     partListNo: "F0227740016681",
  //     partName: null,
  //     posid: "110",
  //     postingErrorMessage: null,
  //     prOrderNo: "10003245492",
  //     rsnum: null,
  //     rsnumList: null,
  //     rspos: null,
  //     sapQuantity: 105.67,
  //     teamTaskNo: "20250630晚DH08",
  //     updateDatetime: null,
  //     zinspNo: "J2409307",
  //     zliname: "天津大桥集团电焊条供销有限公司",
  //     znotes: "符合GB/T5117及NB/T47018",
  //   },
  //   {
  //     adminUserName: null,
  //     bindId: null,
  //     charg: "2501004400",
  //     chooseRsnum: null,
  //     createDatetime: null,
  //     createUserName: null,
  //     erfme: "KG",
  //     gybz: null,
  //     id: 1811,
  //     localQuantity: 105.67,
  //     maktx: "非合金钢及细晶粒钢焊条\\E5015 Φ4.0mm HBC",
  //     materialLocation: "H600",
  //     matnr: "80004706",
  //     operationQuantity: 1,
  //     operationType: null,
  //     orderNo: "HBC-210423-6",
  //     otherNo: null,
  //     outsourceNo: null,
  //     partListNo: "F0227740016681",
  //     partName: null,
  //     posid: "110",
  //     postingErrorMessage: null,
  //     prOrderNo: "10003245492",
  //     rsnum: null,
  //     rsnumList: null,
  //     rspos: null,
  //     sapQuantity: 105.67,
  //     teamTaskNo: "20250630晚DH08",
  //     updateDatetime: null,
  //     zinspNo: "J2409307",
  //     zliname: "天津大桥集团电焊条供销有限公司",
  //     znotes: "符合GB/T5117及NB/T47018",
  //   },
  //   {
  //     adminUserName: null,
  //     bindId: null,
  //     charg: "2501004400",
  //     chooseRsnum: null,
  //     createDatetime: null,
  //     createUserName: null,
  //     erfme: "KG",
  //     gybz: null,
  //     id: 1811,
  //     localQuantity: 105.67,
  //     maktx: "非合金钢及细晶粒钢焊条\\E5015 Φ4.0mm HBC",
  //     materialLocation: "H600",
  //     matnr: "80004706",
  //     operationQuantity: 1,
  //     operationType: null,
  //     orderNo: "HBC-210423-6",
  //     otherNo: null,
  //     outsourceNo: null,
  //     partListNo: "F0227740016681",
  //     partName: null,
  //     posid: "110",
  //     postingErrorMessage: null,
  //     prOrderNo: "10003245492",
  //     rsnum: null,
  //     rsnumList: null,
  //     rspos: null,
  //     sapQuantity: 105.67,
  //     teamTaskNo: "20250630晚DH08",
  //     updateDatetime: null,
  //     zinspNo: "J2409307",
  //     zliname: "天津大桥集团电焊条供销有限公司",
  //     znotes: "符合GB/T5117及NB/T47018",
  //   },
  // ];
  // rightFooterData.value = [
  //   {
  //     bdmng: 476.352,
  //     rsnumStr: "22479270_68 总476.352 可用440.852",
  //     isSelected: false,
  //     rsnum: "0022479270",
  //     gybz: null,
  //     aufnr: "010003245492",
  //     cumng: 440.852,
  //     rspos: "0068",
  //     enmng: 35.5,
  //   },
  // ];
};

// 获取E区数据
const getListE = async (row) => {
  const query = {
    matnr: row.matnr,
    // workerId: props.workerId,
  };
  const res = await reqListE(query);
  if (res.code == 200) {
    checkTableData.value = res.rows;
  }
};

// 获取预留行号数组
const getYuliu = async (row) => {
  const query = {
    matnr: row.matnr,
    // workerId: props.workerId,
  };
  const res = await getReserveRow(query);
  if (res.code == 200) {
    rightFooterData.value = res.data;
    if (rightFooterData.value && rightFooterData.value.length > 0) {
      rightFooterData.value.forEach((item) => {
        item.isSelected = false;
      });
    }
  }
};

// 选中右下角
const checkResRow = ref({});
const checkRight = (item) => {
  // console.log(item.isSelected);
  item.isSelected = !item.isSelected;
  if (item.isSelected) {
    checkResRow.value = item;
  } else {
    checkResRow.value = {};
  }
};

// 校验领出数量
const checkTakeoutConunt = (row) => {
  if (Number(row.sendNum) <= 0) {
    // this.$message.warning('领出数量必须为正数!');
    row.sendNum = 0;
  }
  if (Number(row.sendNum) > Number(row.stockpile)) {
    // this.$message.warning('领出数量不得超过库存数量!');
    row.sendNum = 0;
  }
  row.sendNum = parseFloat(row.sendNum).toFixed(3);
};

// 关闭弹框
const closeDialog = () => {
  dialogVisible.value = false;
  otherNo.value = "";
};

// 打开弹框
const submitForm = async () => {
  // currentRow.value = true; checkResRow
  if (!checkResRow.value.rsPos) {
    return ElMessage.error("请选择预留行号");
  }
  let flag = false;
  if (checkTableData.value && checkTableData.value.length > 0) {
    checkTableData.value.forEach((item) => {
      // console.log(item.sendNum, "111111111111");
      if (item.sendNum === null || Number(item.sendNum) <= 0) {
        flag = true;
      }
    });
  }
  // console.log(flag, "22222222222");
  if (flag) {
    return ElMessage.error("领出数量必须存在并且为正数!");
  }
  const data = {
    matnr: currentRow.value.matnr, //物料编码
    maktx: currentRow.value.maktx, // 物料描述
    wmsBatchMaList: checkTableData.value,
    rsPos: checkResRow.value.rsPos, //预留行号
    workerId: props.workerId, //刷卡登录人
    billNumber: currentRow.value.billNumber, //领料单号
    orderNumber: currentRow.value.orderNumber, //订单号
    materialDesc: currentRow.value.materialDesc, //物料描述
    teamTaskNumber: currentRow.value.teamTaskNumber, //班组任务编号

    rsnum: checkResRow.value.rsNum, //预留号
    aufnr: currentRow.value.prOrderNum, //生产订单号

    bwart: "261", //“领退类型” 发：261  退：262
    lgort: "H600", // 库存地点
    sortf: "06", //领料车间  “06” 或者  ‘08’
    usnam: "ABAP05", //库管员 SAP账号
    zhcno: "ZTEST0003", //领料单号
  };
  const res = await reqConfirm(data);
  if (res.code == 200) {
    console.log(res);
    ElMessage.success("领料成功");
  }
};

// 确认领料
const submitNo = () => {
  console.log(otherNo.value);
};

const getList = async () => {
  const query = {
    searchValue: props.currentSearchText,
    workerId: props.workerId,
  };
  const res = await reqLists(query);
  if (res.code == 200) {
    jobTaskData.value = res.rows;
  }
};

// tabs切换
watch(
  () => props.activeTab,
  (val) => {
    console.log("22222222222222");
    if (val == "1") {
      console.log("11111111111");
      getList();
    }
  },
  { deep: true }
);
</script>
<style lang="scss" scoped>
@import "@/styles/panel-form.scss";
.requisition-tabs {
  flex: 1;
  overflow: hidden;
  margin: 2px;
  padding: 0;
  height: calc(100vh - 123px);
  :deep(.el-table thead tr th:not(:last-child)) {
    border-right: none !important;
  }
  // 隐藏表格外层线
  :deep(.el-table--border .el-table__inner-wrapper:after),
  :deep(.el-table__border-left-patch),
  :deep(.el-table--border:after),
  :deep(.el-table--border:before),
  :deep(.el-table__inner-wrapper:before) {
    height: 0px !important;
    width: 0px !important;
  }
  // 表格样式
  .el-table {
    :deep(.el-scrollbar__wrap) {
      border-radius: 12px !important;
    }
    :deep(.el-table__body-header) th {
      overflow: hidden;
      box-shadow: 1px 16px 9px -9px rgba(255, 255, 255, 0.25) inset,
        1px -6px 13px -7px rgba(0, 0, 0, 0.25) inset,
        -4px 8px 10px 0px rgba(59, 68, 81, 0.5);
      // 6px 6px 10px 0px rgba(0, 0, 0, 0.5);
    }
    :deep(.el-table__header)th {
      overflow: hidden;
      box-shadow: 1px 16px 9px -9px rgba(255, 255, 255, 0.25) inset,
        1px -6px 13px -7px rgba(0, 0, 0, 0.25) inset,
        -4px 8px 10px 0px rgba(59, 68, 81, 0.5);
      // 6px 6px 10px 0px rgba(0, 0, 0, 0.5);
    }
    :deep(.el-table__body-header .cell) {
      color: #fff;
    }

    :deep(.el-table thead tr th:not(:last-child)) {
      border-right: none !important;
    }

    :deep(.el-table--border .el-table__cell) {
      border-right: none !important;
    }

    // 隐藏表格外层线
    :deep(.el-table--border .el-table__inner-wrapper:after),
    :deep(.el-table__border-left-patch),
    :deep(.el-table--border:after),
    :deep(.el-table--border:before),
    :deep(.el-table__inner-wrapper:before) {
      height: 0px !important;
      width: 0px !important;
    }
    .el-table {
      :deep(th.is-resizing) {
        border-right: none !important;
      }
    }
    :deep(.el-table th.is-resizing::after) {
      display: none !important;
    }

    /* 可以自定义高亮样式 */
    :deep(.el-table__body tr.current-row > td) {
      background-color: #469cd5 !important;
    }

    // :deep(td.el-table__cell) {
    //   background-color: #fff;
    // }

    :deep(th.el-table__cell) {
      &:first-child {
        border-top-left-radius: 10px;
        // border-bottom-left-radius: 0px !important;
      }
      &:last-child {
        border-top-right-radius: 10px;
      }
      &:nth-child(even) {
        background-color: #3f444d !important;
      }
      &:nth-child(odd) {
        background-color: #3f444d !important;
      }
      // .cell {
      //   font-size: 14px !important;
      // }
      .cell {
        font-size: 14px !important;
        display: flex;
        cursor: move;
      }
    }
    // :deep(.el-table__row) {

    // }
    :deep(td.el-table__cell) {
      &:first-child {
        border-top-left-radius: 8px;
        border-bottom-left-radius: 8px;
      }
      &:last-child {
        border-top-right-radius: 8px;
        border-bottom-right-radius: 8px;
      }
      .el-table__row {
        .cell {
          font-size: 14px !important;
          color: #333 !important;
        }
      }
      .el-table__placeholder {
        display: none;
      }
    }
    :deep(.el-table__row .el-table__cell) .cell {
      color: #333 !important;
    }
    :deep(.el-table__cell) {
      padding: 0 !important;
      color: #ffffff !important;
    }
    // :deep(.el-table__expand-icon) {
    //   display: none !important;
    // }
    // :deep(.el-table__expand-icon .cell) {
    //   display: none !important;
    // }
    /* 设置鼠标悬停时的行背景色 */
    :deep(.el-table__body tr:hover > td) {
      background-color: #98c9eb !important;
    }
    :deep(td) {
      text-align: center;
      vertical-align: middle;
    }
    // 表格阴影
    :deep(.el-table__row) {
      border-radius: 10px;
      background-color: #fff;
      box-shadow: 0px -2px 11px 0px rgba(0, 0, 0, 0.5) inset,
        0px 3px 30px 0px rgba(255, 255, 255, 0.5) inset,
        0px 3px 6px -1px rgba(0, 0, 0, 0.2);
    }
    .progress {
      display: flex;
      align-items: center;
      width: 100%; /* 外层容器宽度 */
      // height: 40px; /* 设置高度 */
      position: relative;
    }
  }
}
.footer-container {
  margin-top: 10px;
  display: flex;
  height: 40%;
  align-content: center;
  .right-footer {
    text-align: center;
    margin-left: 10px;
    max-height: 160px;
    width: 25%;
    background-color: #3f444d;
    border-color: transparent;
    color: #ffffff;
    margin-right: 8px;
    border-radius: 8px;
    box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
      -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
      2px 2px 4px 0px rgba(0, 0, 0, 0.75);

    .rowNoButton {
      width: 90%;
      margin-left: 5%;
      height: 30px;
      line-height: 30px;
      border: 1px solid #000;
      border-radius: 5px;
      background-color: #5b9bd5;
      margin-bottom: 10px;
    }
    .rowNoButtonActive {
      width: 90%;
      margin-left: 5%;
      margin-bottom: 10px;
      height: 30px;
      line-height: 30px;
      border: 1px solid #000;
      border-radius: 5px;
      background-color: #ffc000;
    }
  }
}
.tab-item {
  //   display: inline-block;
  width: 100px;
  text-align: center;
  cursor: pointer;
  color: #ffffff;
  font-size: 14px;
  border-radius: 8px;
  background-color: #3f444d;
  border-color: transparent;
  transition: all 0.3s ease;
  height: 32%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 8px;
  box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
    -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
    2px 2px 4px 0px rgba(0, 0, 0, 0.75);

  &.active {
    background-color: #469cd5;
    // box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
    //   -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
    box-shadow: inset 2px 2px 10px rgba(0, 18, 45, 0.8),
      inset -2px -2px 10px rgba(225, 246, 255, 0.3);
    color: #272f38;
    font-size: 14px;
    border-color: transparent;
  }
}
.requisition-header {
  display: flex;
  height: 60%;
}
.preset-shift-btn {
  background-color: #3f444d;
  border-color: transparent;
  color: #ffffff;
  margin-right: 8px; // 保留或根据需要调整
  border-radius: 8px;
  box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
    -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
    2px 2px 4px 0px rgba(0, 0, 0, 0.75);
  padding: 9px 20px;
  height: 36px;
  font-size: 14px;
  position: relative;
  transition: all 0.2s ease;

  &:hover {
    background-color: #4a4f58;
    border-color: transparent;
    color: #ffffff;
  }

  &:active {
    background-color: #333a44;
    box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.15) inset,
      -1px -1px 4px 0px rgba(59, 68, 81, 0.5),
      1px 1px 2px 0px rgba(0, 0, 0, 0.5);
  }
}

.search-input {
  width: 235px;
  margin-right: 8px;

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

.dialog-des {
  font-size: 16px;
  //   background-color: #3f444d;
  border-color: transparent;
  color: #ffffff;
  margin: 0 0 8px 0; // 保留或根据需要调整
  border-radius: 8px;
  //   box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
  //     -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
  //     2px 2px 4px 0px rgba(0, 0, 0, 0.75);
  padding: 9px 5px;
  // text-align: center;
  height: 36px;
}
</style>
