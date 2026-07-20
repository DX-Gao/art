<template>
    <div >
        <el-tabs type="border-card" v-model="tabValue">
            <el-tab-pane label="任务详情" name="details">
                <Tab1 class="right-content"></Tab1>
            </el-tab-pane>
            <el-tab-pane label="执行记录" name="execution">
                <Tab2 ></Tab2>
            </el-tab-pane>
            <el-tab-pane label="焊材记录" name="weldingMaterial"><Tab3></Tab3></el-tab-pane>
            <el-tab-pane label="施焊记录表" name="welding"><Tab4></Tab4></el-tab-pane>


            <el-tab-pane label="领退记录号" name="returnRecord"><Tab5></Tab5></el-tab-pane>
        </el-tabs>
        </div>
</template>
<script setup>
import { ref, computed, onMounted, reactive,defineEmits } from "vue";
import Tab1 from "./Tab1.vue";
import Tab2 from "./Tab2.vue";
import Tab3 from "./Tab3.vue";
import Tab4 from "./Tab4.vue";
import Tab5 from "./Tab5.vue";

const tabValue = ref('details')

onMounted(()=>{
    tabValue.value = 'details'
})

const tabRestore = ()=>{
    tabValue.value = 'details'
}
defineExpose({
    tabRestore
})
</script>
<style lang="scss" scoped>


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

    :deep(.el-descriptions__content.el-descriptions__cell.is-bordered-content){
        background: #fff !important;
    color: #000 !important;
    }
</style>