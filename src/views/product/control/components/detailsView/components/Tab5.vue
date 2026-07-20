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

        <!-- 记录类型 -->
        <template #ltType="{ row, }">
            <div>
              {{ row['orderNumber']==1?'领':'退' }}
            </div>
        </template>

        </CustomTable>
       
    </div>
</template>


<script setup>
import { ref, computed, onMounted, reactive,defineEmits } from "vue";
import CustomTable from "@/components/CustomTableE/index.vue";
import {
  SCHJYW001_G04_get
} from "@/api/SCHJYW002/index.js";
const dataListRef = ref(null)
// 是否显搜索列
const showSearchIcons = ref(false);
const columns =ref([

{
    columnCode: "ltType",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "记录类型",
    columnOrderBy: 3,
    columnWidth: 130,
    companyId: "000000004",
  
    fieldCode: "ltType",
    slot:"ltType"
},
{
    columnCode: "hcName",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "焊材牌号",
    columnOrderBy: 3,
    columnWidth: 130,
    companyId: "000000004",

    fieldCode: "hcName",
},
{
    columnCode: "hcSize",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "焊材规格",
    columnOrderBy: 3,
    columnWidth: 130,
    companyId: "000000004",
  
    fieldCode: "hcSize",
},





{
    columnCode: "hcDis",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "特别要素",
    columnOrderBy: 3,
    columnWidth: 130,
    companyId: "000000004",

    fieldCode: "hcDis",
},
{
    columnCode: "hcNum",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "数量",
    columnOrderBy: 3,
    columnWidth: 130,
    companyId: "000000004",

    fieldCode: "hcNum",
},
{
    columnCode: "ltPerson",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "人员(领退人)",
    columnOrderBy: 3,
    columnWidth: 150,
    companyId: "000000004",

    fieldCode: "ltPerson",
},
{
    columnCode: "ltTime",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "发生时间",
    columnOrderBy: 3,
    columnWidth: 130,
    companyId: "000000004",

    fieldCode: "ltTime",
},

]);
// 表格数据
const tableData = ref([])



onMounted(()=>{
  getDataList()
})


const getDataList = async()=>{
  let res = await SCHJYW001_G04_get()
  if(res.code==200){
    tableData.value = res.data
  }

}

</script>
