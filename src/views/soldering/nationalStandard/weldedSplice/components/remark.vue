<template>
  <el-dialog title="工艺备注" v-model="remarkVisible" width="800px" top="5vh" append-to-body :close-on-click-modal="false"
  style="background-color: #1d1e1f"
    class="user-select-dialog">
    <el-input v-model="remark"
    style="width: 100%"
    :rows="10"
    type="textarea"
    placeholder="请输入备注"></el-input>

    <template #footer>
      <div class="dialog-footer">
        <el-button type="primary" @click="handleSelectUser()">确 定</el-button>
        <el-button @click="cleanRemark()">取 消</el-button>
      </div>
    </template>
  </el-dialog>

</template>
<script setup>
import { ref, watch, computed, reactive, toRaw, getCurrentInstance } from 'vue'
import { ElMessage, ElMessageBox, ElLoading } from "element-plus"
import {
  GYHJXM013_G17_get
} from "@/api/GYHJXM013"
import { useRoute } from "vue-router"
const route = useRoute()
const remarkVisible = ref(false)
const remark = ref('')
const LH = ref('')
const open = () => {
  LH.value = route.query.orderNumber
  remarkVisible.value = true
}

const handleSelectUser = async() => {
  if(!remark.value){
    ElMessage.warning('请输入备注内容')
    return
  }
  let res = await GYHJXM013_G17_get({
    LH: LH.value,
    remark: remark.value
  })
  if(res.code == 200){
    ElMessage.success('保存成功')
    remarkVisible.value = false
    remark.value = ''
  }else{
    ElMessage.error(res.msg)

  }



}
const cleanRemark = async()=>{
  remark.value = ''
  remarkVisible.value = false

}

defineExpose({
  open
})
</script>
