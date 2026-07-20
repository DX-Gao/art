<template>
    <div>
        <CustomTable
            ref="dataListRef"
            :table-key="tableKey"
            :data="tableData"
            :columns="columns"
            :loading="loadingMore"
            :loadMoreData="true"
            height="calc(100vh - 280px)"
            :show-search-icons="showSearchIcons"
            style="width: 100%; height: 100%"

        >

        </CustomTable>

    </div>
</template>


<script setup>
import { ref, computed, onMounted, reactive,defineEmits } from "vue";
import CustomTable from "@/components/CustomTableE/index.vue";

import {
  SCHJYW001_G05_get
} from "@/api/SCHJYW002/index.js";
const dataListRef = ref(null)
// 是否显搜索列
const showSearchIcons = ref(false);
const columns =ref([

{
    columnCode: "doAction",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "执行动作",
    columnOrderBy: 3,
    columnWidth: 130,
    companyId: "000000004",
    showOverflowTooltip:true,
    fieldCode: "doAction",
},
{
    columnCode: "doDis",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "执行说明",
    columnOrderBy: 3,
    columnWidth: 130,
    companyId: "000000004",
    showOverflowTooltip:true,
    fieldCode: "doDis",
},
{
    columnCode: "taskNum",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "数量",
    columnOrderBy: 3,
    columnWidth: 100,
    companyId: "000000004",
    showOverflowTooltip:true,
    fieldCode: "taskNum",
},





{
    columnCode: "taskPrt",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "百分比",
    columnOrderBy: 3,
    columnWidth: 130,
    companyId: "000000004",
    showOverflowTooltip:true,
    fieldCode: "taskPrt",
},
{
    columnCode: "doPerson",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "执行人",
    columnOrderBy: 3,
    columnWidth: 130,
    companyId: "000000004",
    showOverflowTooltip:true,
    fieldCode: "doPerson",
},
{
    columnCode: "doTime",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "执行时间",
    columnOrderBy: 3,
    columnWidth: 130,
    companyId: "000000004",
    showOverflowTooltip:true,
    fieldCode: "doTime",
},
{
    columnCode: "teamName",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "班组",
    columnOrderBy: 3,
    columnWidth: 100,
    companyId: "000000004",
    showOverflowTooltip:true,
    fieldCode: "teamName",
},
{
    columnCode: "teamBz",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "班制",
    columnOrderBy: 3,
    columnWidth: 100,
    companyId: "000000004",
    showOverflowTooltip:true,
    fieldCode: "teamBz",
},
{
    columnCode: "weldDeph",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "接头深度",
    columnOrderBy: 3,
    columnWidth: 130,
    companyId: "000000004",
    showOverflowTooltip:true,
    fieldCode: "weldDeph",
},
{
    columnCode: "rdBk",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "备注",
    columnOrderBy: 3,
    // columnWidth: 180,
    companyId: "000000004",
    showOverflowTooltip:true,
    fieldCode: "rdBk",
},
{
    columnCode: "checkNo",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "关联检验任务号",
    columnOrderBy: 3,
    columnWidth: 180,
    companyId: "000000004",
    showOverflowTooltip:true,
    fieldCode: "checkNo",
}


]);
// 表格数据
const tableData = ref([])
onMounted(()=>{
  getDataList()
})


const getDataList = async()=>{
  let res = await SCHJYW001_G05_get()
  if(res.code==200){
    tableData.value = res.data
  }

}
</script>
