<template>
    <div class="right-content">
        <div class="form_list" v-for="(item,index) in formList" :key="index">
            <el-descriptions

            direction="vertical"
            :column="5"
            size="default"
            border
        >
            <el-descriptions-item label="层道/接头">{{item.layer}}</el-descriptions-item>
            <el-descriptions-item label="钢印号">{{item.embossedNumber}}</el-descriptions-item>
            <el-descriptions-item label="焊接方法" >{{}}</el-descriptions-item>
            <el-descriptions-item label="焊材牌号">{{item.hcName1}}</el-descriptions-item>
            <el-descriptions-item label="焊材编号">{{}}</el-descriptions-item>
            <el-descriptions-item label="规格">{{}}</el-descriptions-item>
            <el-descriptions-item label="预热温度">{{}}</el-descriptions-item>
            <el-descriptions-item label="房间温度">{{}}</el-descriptions-item>
            <el-descriptions-item label="电流">{{item.weldCurt}}</el-descriptions-item>
            <el-descriptions-item label="电源极性">{{}}</el-descriptions-item>

            <el-descriptions-item label="电压">{{item.weldVolt}}</el-descriptions-item>
            <el-descriptions-item label="速度">{{item.weldSped}}</el-descriptions-item>
            <el-descriptions-item label="气体">{{item.layer}}</el-descriptions-item>
            <el-descriptions-item label="焊剂/气体流量">{{item.weldGas}}</el-descriptions-item>
            <el-descriptions-item label="照片">
                <el-image
      style="width: 100px; height: 100px"
      :src="item.url"
      :zoom-rate="1.2"
      :max-scale="7"
      :min-scale="0.2"
      :preview-src-list="[item.url]"
      show-progress
      :initial-index="4"
      fit="cover"
    />

            </el-descriptions-item>

        </el-descriptions>
        </div>

    </div>
</template>

<script setup>
import { ref, computed, onMounted, reactive,defineEmits } from "vue";

import {
  SCHJYW001_G03_get
} from "@/api/SCHJYW002/index.js";
const formList = ref([])


onMounted(()=>{
  getDataList()
})


const getDataList = async()=>{
  let res = await SCHJYW001_G03_get()
  if(res.code==200){
    formList.value = res.data
  }

}


</script>

<style lang="scss" scoped>



.right-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    border-radius: 10px;
    height: calc(100vh - 260px);
    overflow: auto;
    background: #3f444d;
    box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
    4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
    -4px -4px 10px 0px rgba(59, 68, 81, 0.5),
    6px 6px 10px 0px rgba(0, 0, 0, 0.5);
    padding: 15px;
    overflow: auto;
    color: #333;
    &::-webkit-scrollbar {
    display: none; /* 隐藏滚动条 */
    width: 0 !important; /* 确保没有滚动条宽度 */
    }

    /* 隐藏 Firefox 浏览器的滚动条 */
    scrollbar-width: none; /* Firefox */

    /* 隐藏 IE/Edge 浏览器的滚动条 */
    -ms-overflow-style: none; /* IE and Edge */

}
.form_list{
    margin-bottom: 20px;
}

.imgClass{
    width: 50px;
}

    </style>
