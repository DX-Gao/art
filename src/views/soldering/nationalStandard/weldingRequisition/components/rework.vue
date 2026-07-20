
<template>
  <el-dialog
    v-model="orderVisible"
    title="焊材采购技术要求"
    width="50vw"
    @close="handleCloseDialog"
    style="background-color: #1d1e1f"
    destroy-on-close
  >
    <template #header="{ close, titleId, titleClass }">
      <el-button type="success" v-print="printObj">打印</el-button>
    </template>
  <div class="welding-material-table"  id="printdiv">
    <h2 style="text-align: center; margin-bottom: 20px;">焊材采购申购单</h2>

    <table class="custom-table">
      <thead>
      <tr>
        <th>标准/型号</th>
        <th>制式</th>
        <th>规格</th>
        <th>数量</th>
        <th>技术要求</th>
        <th>厂家/品名</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="(item, index) in tableData" :key="index">
        <td>{{ item.hcName }}</td>
        <td>{{ item.mtName }}</td>
        <td>{{ item.hcSize }}</td>
        <td>{{ item.cgNum }}</td>
        <td v-html="`${item.hcDis||''}<br/>${item.hcTssx||''}<br/>${item.kcBk||''}`"></td>
        <td>{{ item.supName }}</td>
      </tr>
      <tr>
        <td style="padding: 8px;text-align: left" colspan="6">注：<br/>
          1、上述要求(包括化学成分)均需在质保书中体现，质保书要求至少中英文对照<br/>
          2、埋弧焊丝和焊剂单独出具质保书，以及联合质保书(注明焊丝、焊剂批号)<br/>
          3、模拟热处理分别胺照620°Cx3时和620°Cx3小时x3次(不允许在一个循环内累计保温)进行
        </td>
      </tr>
      </tbody>
    </table>

    <div class="footer-info">
      <div>申购人：</div>
      <div>审核人：</div>
      <div>时间：{{ purchaseTime }}</div>
    </div>
  </div>
  </el-dialog>
</template>

<script setup>import { ref, onMounted } from 'vue'
import print from 'vue3-print-nb'
const orderVisible = ref(false);
const purchaseTime = ref('')
// 获取打印区域 DOM
const printRef = ref(null)

const printObj = {
  id: 'printdiv', // 要打印的区域 id
  popTitle: '打印标题' // 打印页标题
}
const tableData = ref([

  {
    hcName: '',
    mtName: '',
    hcSize: '',
    kcNum: '',
    kcBk: '',
    supName: '',
    note: ''
  }
])
const open = (row)=>{
  tableData.value = row
  orderVisible.value = true;
}
const handleCloseDialog = ()=>{
  orderVisible.value = false;

}

// 暴露方法
defineExpose({
  open,
  // selectData
});
onMounted(() => {
  const now = new Date()

  purchaseTime.value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`
})
</script>

<style scoped>
.el-dialog{
  transform: scale(0.8) !important;
}
.welding-material-table {
  padding: 20px;
  background: #FFFFFF;
  color: #000000;
  width: 168mm;
  min-height: 237.6mm;
  box-sizing: border-box;
  margin: 0 auto;

}

.custom-table {
  border-collapse: collapse;
  width: 100%;
}

.custom-table th,
.custom-table td {
  border: 1px solid black;
  min-width: 100px;
}

.custom-table th {
  white-space: nowrap;
  text-align: center;
}

.custom-table td {
  white-space: normal;
  text-align: center;
}

.custom-table tbody tr td:nth-child(5) {
  text-align: left;
  padding:2px;
}

.footer-info {
  margin-top: 20px;
  display: flex;
  justify-content: space-between;
}

@media print {
  .welding-material-table {
    width: 210mm;
    height: 297mm;
    padding: 10mm;
  }

  .custom-table {
    width: 100%;
  }
}
</style>
