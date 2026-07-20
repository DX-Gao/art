<template>
  <el-dialog v-model="visible" title="预览" width="40%" @close="handleCloseDialog" style="background-color: #1d1e1f">
    <div>
      <div style="display: flex; align-items: center; margin-bottom: 4px">
        <div v-for="item in wpsList" :key="item.id" class="tab-item" :class="{ active: tabValue == item.id }"
          @click="getTabs(item)">
          {{ item.name }}
        </div>
      </div>
      <div class="preview-box">
        <VuePdfApp
      :pdf="previewUrl"
      :page-scale="100"
      @loaded="onPdfLoaded"
      @page-change="onPageChange"
      style="width: 100%; height: 700px"
    />

        <!-- <embed :src="previewUrl" type="application/pdf" width="100%" height="600px" /> -->
      </div>

    </div>




  </el-dialog>
</template>
<script setup>

import { ref, computed, onMounted, reactive, defineEmits } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import {

  GYHJXM013_G18_get
} from "@/api/GYHJXM013"
import VuePdfApp from "vue3-pdf-app"
import "vue3-pdf-app/dist/icons/main.css"
const visible = ref(false);
const wpsList = ref([])
const tabValue = ref(null)
const previewUrl = ref('')

const LHVlue = ref(null)
const hfNoValue = ref(null)
const open = (LH, hfNo) => {
  hfNoValue.value = hfNo
  LHVlue.value = LH
  visible.value = true
  getWpsList()
}





// 暂时不需要调用接口
const getWpsList = async () => {
  let params = {
    LH: LHVlue.value,
    hfNo: hfNoValue.value
  }
  let res = await GYHJXM013_G18_get(params)
  if (res.code == 200) {
    let list = res.data.map(val => {
      if (!val) {
        return {
          name: '',
          fileUrl: ''
        }
      }
      const fileName = val.split('/').pop()
      const prefix = fileName.split('_')[0]

      return {
        id: new Date(),
        name: prefix,
        fileUrl: import.meta.env.VITE_APP_BASE_API + val
      }
    })
    wpsList.value = list
    if (wpsList.value.length > 0) {
      getTabs(wpsList.value[0])
    }
  }



}

const getTabs = (item) => {
  tabValue.value = item.id

  previewUrl.value = item.fileUrl
}

const handleCloseDialog = () => {
  visible.value = false
}



// 可选：监听页面加载事件
const onPdfLoaded = pdf => {
  console.log("PDF 加载完成", pdf)
}

// 可选：监听翻页事件
const onPageChange = pageNum => {
  console.log("当前页码", pageNum)
}
defineExpose({
  open

});

</script>

<style lang="scss" scoped>
.tab-item {
  display: inline-block;
  // width: 100px;
  padding: 0 10px;
  height: 36px;
  line-height: 36px;
  text-align: center;
  cursor: pointer;
  color: #ffffff;
  font-size: 14px;
  border-radius: 8px 8px 0 0;
  background-color: #3f444d;
  border-color: transparent;
  transition: all 0.3s ease;
  margin-right: 3px;
  box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
    -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
    2px 2px 4px 0px rgba(0, 0, 0, 0.75);

  &.active {
    background-color: #469cd5;
    box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
      -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
    color: #272f38;
    font-size: 14px;
    border-color: transparent;
  }
}


.preview-box {
  width: 100%;
  height: 600px;
  overflow: auto;
}

.preview-iframe {
  width: 100%;
  height: 100%;
}
</style>
