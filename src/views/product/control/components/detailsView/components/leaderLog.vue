<template>
    <el-dialog
      v-model="userVisible"
      title="领工日志"
      width="40%"
      @close="handleCloseDialog"
      style="background-color: #1d1e1f"
    >
      <div class="content">
        <!-- @row-click="handleRowClick"
            @load-more="handleLoadMore"
            @column-order-change="columnsChange" -->
        <CustomTable
            ref="dataListRef"
            :table-key="tableKey"
            :data="tableData"
            :columns="columns"
            :loading="loadingMore"
            :loadMoreData="true"
            :height="500"
            :show-search-icons="showSearchIcons"
            style="width: 100%; height: 100%"
            
        >

        </CustomTable>
       
      </div>
         
    </el-dialog>
</template>
<script setup>

import { ref, computed, onMounted, reactive,defineEmits } from "vue";
import CustomTable from "@/components/CustomTableE/index.vue";
import {
    SCHJYW001_G07_get,
    dataFlag
} from "@/api/SCHJYW002/index.js";

const userVisible = ref(false)
const tableKey = ref("control");
const loadingMore = ref(false)
// 是否显搜索列
const showSearchIcons = ref(false);
const columns =ref([

{
    columnCode: "gongHao",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "工号",
    columnOrderBy: 3,
    columnWidth: 180,
    companyId: "000000004",
    showOverflowTooltip:true,
    fieldCode: "gongHao",
},
{
    columnCode: "name",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "姓名",
    columnOrderBy: 3,
    columnWidth: 180,
    companyId: "000000004",
    showOverflowTooltip:true,
    fieldCode: "name",
},
{
    columnCode: "leadDate",
    columnId: 10,
    columnIsOrdery: 0,
    columnIsQuery: 0,
    columnName: "领工时间",
    columnOrderBy: 3,
    // columnWidth: 180,
    companyId: "000000004",
    showOverflowTooltip:true,
    fieldCode: "leadDate",
}

]);
// 表格数据
const tableData = ref([])
const fatherId = ref(null)
const open = (row)=>{
    if(row){
        fatherId.value = row.id
    }
    userVisible.value = true
    getDataList()
}


const getDataList = async()=>{
    let params = {
        id:fatherId.value
    }
    let res = await SCHJYW001_G07_get(params)
    if(res.code==200){
        if(dataFlag==0){
            tableData.value = res.data.filter(val=>val.fatherId==fatherId.value)
        }else{
            tableData.value = res.data
        }
    }
}



// 关闭弹窗
const handleCloseDialog = ()=>{
    userVisible.value = false

}

defineExpose({
    open
    
});

</script>

<style lang="scss" scoped>
.content{
    max-height: 700px;
    
    overflow: auto;
}
.imgList{
    width: 100%;
    margin-bottom: 10px;
    img{
        width: 100%;
    }
}



</style>