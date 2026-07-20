<template>
  <el-dialog
    v-model="imgVisible"
    title="日志查看"
    width="50%"
    :align-center="true"
    @close="handleCloseDialog"
    style="background-color: #1d1e1f"
  >
    <div>
      <CustomTable
        ref="customTableRef"
        :data="tableData"
        :columns="tableColumns"
        :loading="loading"
        :showSelectionColumn="false"
        :showSearchIcons="false"
        :showTotalCount="false"
      >
        <template #LH="{ row }">
          <div @click.stop="previewLook('orderNo', row)">
            <span class="underline">{{ row.LH }}</span>
          </div>
        </template>
        <!-- @contextmenu.prevent="(e) => handleRowContextMenu(e,'weld',row,$index)" -->
        <template #hfNo="{ row }">
          <div @click.stop="previewLook('detailsNo', row)">
            <span class="underline">{{ row.hfNo }}</span>
          </div>
        </template>

        <template #task="{ row }">
          <div v-if="row.task" style="display: flex; gap: 10px; align-items: center">
            <!-- border: item.status == 4 ? '3px solid #002762' : '', -->
            <!-- :class="item.taskId == row.taskId ? 'activeClass' : ''" -->
            <div
              v-for="(item, index) in row.task"
              :key="index"
              class="process-item"
              :style="{
                backgroundColor: getWusunColor(item.status),
              }"
            >
              {{ item.name }}

              <img
                v-if="item.isGth && item.gthType == 1"
                style="position: absolute; right: -5px; top: -5px; z-index: 9999"
                :title="item.issueItem"
                src="@/assets/tab/error.png"
              />
              <img
                v-if="item.isGth && item.gthType == 0"
                style="
                  position: absolute;
                  right: -5px;
                  top: -5px;
                  z-index: 9999;
                  width: 16px;
                  height: 16px;
                "
                :title="item.issueItem + item.feedBack + item.time"
                src="@/assets/tab/error1.png"
              />
            </div>
          </div>
        </template>

        <template #testResults="{ row }">
          <span v-if="row.testResults == '1'" class="exception common-green-tag"
            >合格</span
          >
          <span v-if="row.testResults == '2'" class="exception common-red-tag"
            >不合格</span
          >
        </template>

        <template #status="{ row }">
          <span v-if="row.status == '0'" class="exception common-blue-tag"
            >无损检未提交</span
          >
          <span v-if="row.status == '1'" class="exception common-orange-tag"
            >无损检已提交</span
          >
          <span v-if="row.status == '2'" class="exception common-red-tag"
            >无损检已撤回</span
          >
          <span v-if="row.status == '3'" class="exception common-purple-tag"
            >过程检未提交</span
          >
          <span v-if="row.status == '4'" class="exception common-cyan-tag"
            >过程检已提交</span
          >
          <span v-if="row.status == '5'" class="exception common-yellow-tag"
            >焊接工艺未提交</span
          >
          <span v-if="row.status == '6'" class="exception common-green-tag"
            >焊接工艺已提交</span
          >
          <span v-if="row.status == '7'" class="exception common-yg-tag"
            >过程检已撤销</span
          >
          <span v-if="row.status == '8'" class="exception common-dblue-tag"
            >焊接工艺已撤销</span
          >
        </template>
      </CustomTable>
    </div>
  </el-dialog>
</template>
<script setup>
import { ref, computed, onMounted, watch, nextTick } from "vue"
import { GYHJXM009_G10_get } from "@/api/GYHJXM009/index.js"
import CustomTable from "@/components/CustomTableE/index.vue"
const imgVisible = ref(false)
const tableData = ref([])
const tableColumns = ref([])
const loading = ref(false)
import useUserStore from "@/store/modules/user"
const userStore = useUserStore()

const selectRow = ref({})
const open = row => {
  selectRow.value = row
  imgVisible.value = true
  getColumnList()
  getTableList()
}

const getTableList = async () => {
  let res = await GYHJXM009_G10_get({
    ncrNo: selectRow.value.ncrNo, // NCR编号
    LH: selectRow.value.LH,
    hfNo: selectRow.value.hfNo,

    userId: userStore.id, // 用户id
  })
  if (res.code === 200) {
    tableData.value = res.data
  }
}

const columnSlotMap = {
  status: "status",
}
const getColumnList = async () => {
  // let res = await GCJYW2005_G08_get()
  // if (res.code == 200) {
  //   if (res?.data?.length) {
  //     res.data.forEach(item => {
  //       item.slot = columnSlotMap[item.columnCode]
  //     })
  //   }
  //   tableColumns.value = res.data
  // }
  tableColumns.value = [
    {
      columnCode: "LH",
      columnDesc: "令号",
      columnId: 10,
      columnName: "令号",
      columnNameEn: "LH",
    },
    {
      columnCode: "hfNo",
      columnDesc: "焊缝编号",
      columnId: 10,
      columnName: "焊缝编号",
      columnNameEn: "hfNo",
    },
    {
      columnCode: "ncrNo",
      columnDesc: "NCR编号",
      columnId: 10,
      columnName: "NCR编号",
      columnNameEn: "ncrNo",
    },
    {
      columnCode: "status",
      columnDesc: "状态",
      columnId: 10,
      columnName: "状态",
      columnNameEn: "status",
      slot: "status",
    },
    {
      columnCode: "crateBy",
      columnDesc: "创建人",
      columnId: 10,
      columnName: "创建人",
      columnNameEn: "crateBy",
    },
    {
      columnCode: "subPerson",
      columnDesc: "提交人",
      columnId: 10,
      columnName: "提交人",
      columnNameEn: "subPerson",
    },
    {
      columnCode: "updateBy",
      columnDesc: "修改人",
      columnId: 10,
      columnName: "修改人",
      columnNameEn: "updateBy",
    },
  ]
}

const handleCloseDialog = () => {
  imgVisible.value = false
}

// 设置状态样式
function getStatusClass(status) {
  const taskStatusClassMap = {
    0: "common-orange-tag",
    1: "common-blue-tag",
    2: "common-red-tag",
    3: "common-purple-tag",
    4: "common-cyan-tag",
    5: "common-yellow-tag",
    6: "common-green-tag",
    7: "common-yg-tag",
    8: "common-dblue-tag",
  }
  return taskStatusClassMap[status]
}

// 任务背景色
const getWusunColor = status => {
  const s = Number(status)
  switch (s) {
    case 1:
      return "#faac57" // 橘色 - 正在进行中
    case 2:
      return "#00db4d" // 淡绿色 - 焊妥
    case 3:
      return "#25974e" // 深绿色 - 焊妥直接完成(不需要检)
    case 4:
      return "#25974e" // 深绿色 - 焊妥并检验
    case 5:
      return "#6a6a6a" // 任务关闭 （强制关闭）
    case 6:
      return "#ffff00" // 返修中
    default:
      return "#ccc" // 默认白色J
  }
}

defineExpose({
  open,
})
</script>

<style lang="scss" scoped></style>
