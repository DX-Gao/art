<template>
  <div class="right-panel-container">
    <GridLayout
      ref="gridLayoutRef"
      v-model:showRightPanel="showRightPanel"
      :showGridIcon="showGridIcon"
      :defaultRightPanelWidth="33"
      storageKey="roleRightPanelWidth"
      @panel-toggle="handlePanelToggle"
    >
      <!-- 左侧面板内容 -->
      <template #left-panel>
        <div
          class="table-container"
          ref="tableContainerRef"
        >
        <CustomTable
            ref="dataListRef"
            :table-key="tableKey"
            :data="tableData"
            :columns="columnsList"
            :loading="loadingMore"
            :loadMoreData="true"
            :cellStyle ="cellStyle"
            :tableRowClassName="tableRowClassName"
            :show-search-icons="showSearchIcons"
            style="width: 100%; height: 100%"
            @row-click="handleRowClick"
            @load-more="handleLoadMore"
            @column-order-change="columnsChange"
        >
            <template #linghao="{ row }">
              <div @click.stop="previewLook('orderNo',row)" >
                <span class="underline">{{ row.linghao }}</span>
              </div>
            </template>
            <template #hanfeng="{ row,$index }">
              <div @click.stop="previewLook('detailsNo',row)"  @contextmenu.prevent="(e) => handleRowContextMenu(e,'weld',row,$index)">
                <span class="underline">{{ row.hanfeng }}</span>
              </div>

            </template>
            <template #wps="{ row }">
              <div @click.stop="previewLook('wps',row)">
                <span class="underline">{{ row.wps }}</span>
              </div>

            </template>

            <template #dianhan="{ row }">
              <img v-if="row.dianhan == 1" src="@/assets/tab/item1.png" />
              <img v-else src="@/assets/tab/item.png" />
            </template>
            <template #hanjie="{ row ,$index}">
            <div
                v-if="row.hanjie"
                style="display: flex; flex: 1; gap: 10px;"
            >
                <div v-for="(item,index) in row.hanjie"
                  class="hanjie-item"
                  :class="[item.status==0?'status0':item.status==1?'status1':item.status==2?'status2':item.status==3?'status3':item.status==4?'status3':item.status==6?'status6':'',item.isDrrw?'drrwClass':'',item.clickSelect?'clickClass':'',item.dblclick?'dblclickClass':'']"
                  :title="item" :key="index"
                  @click.stop="weldingOperation($index,index,item)"

                  @dblclick.stop="getDetails(row,$index,index,item)"
                  @contextmenu.prevent="(e) => handleRowContextMenu(e,'task',item,$index)"

                  @mousedown="(e) => handlePressStart(e, 'task',item, $index)"
                  @mouseup="handlePressEnd"
                  @mouseleave="handlePressEnd"
                >
                  <div :title="item.name+item.hjff+item.ncrRemark">{{ item.name }}</div>

                <img
                    v-if="item.isgth && item.gthType==1"
                    style="
                    position: absolute;
                    right: -5px;
                    top: -5px;
                    z-index: 9999;
                    "
                    :title="item.issueItem"
                    src="@/assets/tab/error.png"
                />
                <img
                    v-if="item.isgth && item.gthType==0"
                    style="
                    position: absolute;
                    right: -5px;
                    top: -5px;
                    z-index: 9999;
                    width: 16px;
                    height: 16px;
                    "
                    :title="item.issueItem+item.feedback+item.time"
                    src="@/assets/tab/error1.png"
                />
                <img
                    v-if="item.isdrrw == 1"
                    style="
                    position: absolute;
                    right: -5px;
                    bottom: -5px;
                    z-index: 9999;
                    "
                    title="质检不合格!"
                    src="@/assets/tab/right.png"
                />
                </div>
            </div>
            </template>
            <template #linggong="{ row }">
            <div
                style="
                display: flex;
                justify-content: space-between;
                align-items: center;
                "
            >
                <div :title="row.linggong" class="userList">
                {{ row.linggong }}
                </div>
                <img src="@/assets/tab/detail.png"  @click.stop="lookUser(row)"/>
            </div>
            </template>
            <template #wusun="{ row }">
            <div v-if="row.wusun" style="display: flex; gap: 10px">
                <div
                v-for="(item,key) in row.wusun"
                :key="key"
                class="wusun-item"
                :style="{
                    backgroundColor: getWusunColor(item.status),
                    border: item.status == 4 ? '3px solid #002762' : '',
                }"
                >
                <!-- {{ getWusunColor(item.status) }} -->
                <div :title="item.ncrRemark">
                  {{ item.timingMethod + item.detectionRatio + item.detectionMethod }}
                </div>
                <!-- <img
                    v-if="item.status == 4"
                    style="position: absolute; right: -12px; bottom: -5px"
                    src="@/assets/tab/right.png"
                /> -->
                <img
                v-if="item.isExclamation && item.exclamationType==0"
                    style="
                    position: absolute;
                    right: -5px;
                    top: -5px;
                    z-index: 9999;
                    "
                    :title="item.issueItem"
                    src="@/assets/tab/error.png"
                />

                <img
                v-if="item.isExclamation && item.exclamationType==1"
                    style="
                    position: absolute;
                    right: -5px;
                    top: -5px;
                    z-index: 9999;
                    width: 16px;
                    height: 16px;
                    "
                    :title="item.issueItem+item.feedback+item.time"
                    src="@/assets/tab/error1.png"
                />




                <!-- <img
                    v-if="item.status == 1"
                    style="position: absolute"
                    src="@/assets/tab/ok.png"
                /> -->
                </div>
            </div>
            </template>

            <template #beizhu="{ row,$index }">
                <div v-if="row.editField == 'beizhu'">
                    <el-input
                    v-model="row['beizhu']"
                    class="no-border-input"
                    @click.stop
                    ></el-input>
                </div>
                <div
                    class="table-cell-content empty"
                    v-else
                    @click.stop="tableEdit('beizhu', row, $index)"
                >
                    {{ row["beizhu"] }}
                </div>
            </template>

        </CustomTable>


          <!-- 底部加载中状态 -->
          <div class="loading-more" v-show="isLoading">
            <span class="loading-icon"></span>
            <span>{{ $t("common.loading") }}</span>
          </div>
        </div>
      </template>

      <!-- 右侧面板内容 -->
      <template #right-panel>
        <div class="right-content">
          <detailsView ref="detailsRef"></detailsView>
        </div>
      </template>
    </GridLayout>
    <!-- 图片预览 -->
    <previewView ref="previewRef"></previewView>
    <!-- 人员预览 -->
    <leaderLog ref="leaderRef"></leaderLog>

    <!-- 右键功能 -->
    <div
        v-show="contextMenuVisible"
        class="context-menu"
        :style="contextMenuStyle"
      >
        <div v-if="rightType=='weld'">

          <div class="context-menu-item" @click="weldSeam('look')">查看总图</div>
          <div class="context-menu-item" @click="weldSeam('close')">关闭工单</div>
        </div>
        <div v-else>

          <div class="context-menu-item" v-if="rigthData && rigthData['isPause']">暂停</div>
          <div class="context-menu-item" v-if="rigthData && rigthData['isRestart']">重新开始</div>
          <div class="context-menu-item" v-if="rigthData && rigthData['isClose']">关闭</div>
          <div class="context-menu-item" v-if="rigthData && rigthData['isCancelClose']">取消关闭</div>
          <div class="context-menu-item" v-if="rigthData && rigthData['isReset']">重置</div>
        </div>
    </div>
</div>

</template>
<script setup>
import { ref, computed, onMounted, reactive,defineEmits } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import { columns ,getTableList} from "@/api/SCHJYW002/index.js";
import CustomTable from "@/components/CustomTableE/index.vue";
import GridLayout from "@/components/GridLayout/index.vue";
import previewView from "./components/previewView.vue";
import leaderLog from "./components/leaderLog.vue";
import detailsView from "./components/detailsView.vue";
// 定义长按定时器（全局变量，避免重复触发）
let pressTimer = null
// 长按阈值（平板端建议500ms，可调整）
const LONG_PRESS_TIME = 500
const emit = defineEmits(["setProgressBar"]);
const props = defineProps({

  // 当前模式
  commandType: {
    type: Number,
    default: null,
  },
  leftData: {
    type: Array,
    default: [],
  },


});

const columnsList = ref([])

// 图片预览
const previewRef = ref(null)
const leaderRef = ref(null)

// 进度条引用
const progressBarRef = ref(null);
const tableKey = ref("control");
const gridLayoutRef = ref(null);
const showRightPanel = ref(false);
const showGridIcon = ref(true);

const numberId = ref(null)//令号id

// 新增：右键菜单状态
const rightType = ref(null)
const rigthData = ref(null)
const rigthIndex = ref(null)
const contextMenuVisible = ref(false);
const contextMenuStyle = ref({
  left: "0px",
  top: "0px",
});
const taskDetailes = ref(null)




// 表格数据
const tableDataAll = ref([]);
const tableData = ref([]);


// 当前选中项
const currentItem = ref(null);
// 是否显搜索列
const showSearchIcons = ref(false);
// 是否显示详情面板
const showDetailPanel = ref(true);
// 高级搜索框数据
const searchData = ref([]);
// 在你的响应式数据中添加蒙版状态
const isAddMode = ref(false);
const getWusunColor = (status) => {




  switch (status) {
    case "1":
      return "#FAAC57"; // 橘色 - 正在进行

    case "2":
      return "#00dc4e"; // 淡绿色 - 已合格完成状态

    case "3":
      return "#FF6969"; // 红色 - 不合格完成状态
    case "4":
      return "#CCD4DB"; // 灰色 - 不可进行状态
    case "5":
      return "#25974e "; // 深绿色 - 任务关闭
    default:
      return "#ffffff"; // 默认白色J
  }
};

// 详情面板加载状态
const detailLoading = ref(false);
// 详情表单数据
const detailForm = reactive({
  id: "",
  name: "",
  desc: "",
  createTime: "",
});


// 页面初始化获取系统信息
onMounted(() => {
  getColumns()
  document.addEventListener("click", handleGlobalClick);
  window.addEventListener("click", () => {
    contextMenuVisible.value = false;
  });
  getList()

});

// 获取列表数据
const getList = async ()=>{
  let res = await getTableList()
  if(res.code==200){
    tableDataAll.value = res.data.row
    if(numberId.value!='all'){
      tableData.value = tableDataAll.value.filter(val=>val.numberId==numberId.value)
    }else{
      let ids = props.leftData.map(res=>res.value)
      tableData.value = tableDataAll.value.filter(item => {
        // 定义需要筛选的 numberId 集合
        const targetIds = ids;
        // 判断当前项的 numberId 是否在目标集合中
        return targetIds.includes(item.numberId);
      });
    }

  }


}
// 重置表格行编辑权限
function handleGlobalClick() {

  tableData.value = tableData.value.map((item) => ({
    ...item, // 解构保留所有原有属性
    editField: "", // 重置为控字符串
  }));
}

// 处理面板切换事件
const handlePanelToggle = (isOpen) => {
  showRightPanel.value = isOpen;

  // 如果关闭右侧面板，重置新增模式
  // if (!isOpen) {
  //   isAddMode.value = false;
  //   showOverlay.value = false;
  // }

  // 如果打开右侧面板且不是新增模式，才加载数据
  if (isOpen && !isAddMode.value) {
    //     if (currentRoleId.value) {
    //       // 如果已经有选中的角色ID，设置相应的表单数据
    //       if (roleDetail.value) {
    //         editForm.value = {
    //           ...JSON.parse(JSON.stringify(roleDetail.value)),
    //           menuCheckStrictly: true,
    //         };
    //         // 设置菜单树选中状态
    //         nextTick(() => {
    //           if (menuRef.value && roleDetail.value.menuIds) {
    //             menuRef.value.setCheckedKeys(roleDetail.value.menuIds);
    //           }
    //         });
    //       }
    //     } else if (tableData.value.length > 0) {
    //       // 如果没有选中行但有数据，默认选中当前显示的第一行
    //       const firstRow = tableData.value[0];
    //       if (firstRow && firstRow.roleId) {
    //         currentRowIndex.value = 0;
    //         currentRoleId.value = firstRow.roleId;
    //         // 使用深拷贝确保数据独立性
    //         roleDetail.value = JSON.parse(JSON.stringify(firstRow));
    //         editForm.value = {
    //           ...JSON.parse(JSON.stringify(firstRow)),
    //           menuCheckStrictly: true,
    //         };
    //         // 设置菜单树选中状态
    //         nextTick(() => {
    //           if (menuRef.value && firstRow.menuIds) {
    //             menuRef.value.setCheckedKeys(firstRow.menuIds);
    //           }
    //         });
    //       }
    //     }
  }
};





// -----------------------------------------table------------------------------------------
// 获取table列
const getColumns = (type)=>{

  columnsList.value = []
  numberId.value = type
  if(type!='all'){

    let list = JSON.parse(JSON.stringify(columns))
    columnsList.value = list.filter(item => item.columnName !== '令号');
  }else{
    columnsList.value = JSON.parse(JSON.stringify(columns))
  }
  getList()

}
// 图片预览
const previewLook = (type,row)=>{
  if(type=='wps'){
    window.open('', "_blank");
  }else{
    previewRef.value.open(type,row)
  }



}
// table列背景色切换
const cellStyle = ({ row, column, rowIndex, columnIndex })=>{
  if(column.label=='接头号' && row.status=='0'){
    return {
      "background-color": "#fff",
    };
  }
  // if(column.label=='接头号' && row.status=='1'){
  //   return {
  //     "background-color": "#dc8e00",
  //   };
  // }
  if(column.label=='接头号' && row.status=='2'){
    return {
      "background-color": "#00dc4e",
    };
  }
  if(column.label=='接头号' && row.status=='3'){
    return {
      "background-color": "#cbcbcb",
    };
  }


  if(column.label=='接头号' && row.status=='5'){
    return {
      "background-color": "#2a5a3b",
    };
  }



}

// table行背景色切换
const tableRowClassName = ({ row, rowIndex })=>{
  if (row.status === '6') {
    return 'svoidClass';
  }

}

// 焊接方法及任务 状态切花
const weldingOperation = (tableIndex,index,row)=>{
  if(props.commandType==1){//领工模式

    let status = tableData.value[tableIndex].hanjie[index].status
    if(status==0){
      if(tableData.value[tableIndex].hanjie[index].isReceived==false){
        tableData.value[tableIndex].hanjie[index].isReceived=true
        tableData.value[tableIndex].hanjie[index].isdrrw = true
        tableData.value[tableIndex].hanjie[index].status = 1
        ElMessage.success('任务领取成功！')
      }
    }
    if(status==-1){
      ElMessage.info('当前任务不可进行！')
    }
    if(status==1){
      // 1. 不是我的任务 但是已被领工
      if(tableData.value[tableIndex].hanjie[index].isdrrw==false && tableData.value[tableIndex].hanjie[index].isReceived==true){

        ElMessage.success('该任务已被领取！')
        return true
      }
      // 2. 不是我的任务 但是已取消领工
      if(tableData.value[tableIndex].hanjie[index].isdrrw==false && tableData.value[tableIndex].hanjie[index].isCanceled==true){
        tableData.value[tableIndex].hanjie[index].isReceived=true
        tableData.value[tableIndex].hanjie[index].isdrrw = true
        ElMessage.success('任务领取成功！')
        return true
     }

      // 3. 是我的任务
      if(tableData.value[tableIndex].hanjie[index].isdrrw==true){
        tableData.value[tableIndex].hanjie[index].isReceived=false
        tableData.value[tableIndex].hanjie[index].isdrrw = false
        ElMessage.success('已放弃领工！')
        return true
      }
      // 4. 弃工任务
      if(tableData.value[tableIndex].hanjie[index].isReceived==false && tableData.value[tableIndex].hanjie[index].isdrrw == false){
        tableData.value[tableIndex].hanjie[index].isReceived=true
        tableData.value[tableIndex].hanjie[index].isdrrw = true
        ElMessage.success('任务领取成功！')
        return true
      }
    }
    if(status==2){
      ElMessage.info('当前任务已焊妥！')
    }
    if(status==3){
      ElMessage.info('当前任务已完成！')
    }

    if(status==4){
      ElMessage.info('当前任务已验收！')
    }
    if(status==5){
      ElMessage.info('当前任务已关闭！')
    }
    if(status==6){
      ElMessage.info('任务返修中！')
    }
  }else{//查看模式

    let type = tableData.value[tableIndex].hanjie[index].status
    if(type==-1){
      ElMessage.info('当前任务不可进行！')
      return false;
    }
    if(type==0){
      ElMessage.info('当前任务暂未开始！')
      return false;
    }
    if(showRightPanel.value){
      resetTable()
      taskDetailes.value = row
      tableData.value[tableIndex].hanjie[index].clickSelect = true
    }
  }
}
// 双击任务获取详情
const getDetails = (row,tableIndex,index,rowList)=>{
  if (!showRightPanel.value && gridLayoutRef.value && props.commandType!=1) {
        taskDetailes.value = rowList
        gridLayoutRef.value.toggleRightPanel();

        resetTable()

      tableData.value[tableIndex].hanjie[index].dblclick = true

      detailsRef.value.tabRestore()
    }else{
      resetTable()
    }
}

// 右键菜单
const handleRowContextMenu = (event,type,row,index) => {
  rightType.value = type
  rigthData.value = row
  rigthIndex.value = index
  // event.preventDefault(); // 阻止默认右键行为

  // // 设置菜单位置
  contextMenuStyle.value = {
    left: `${event.clientX}px`,
    top: `${event.clientY}px`,
  };
  contextMenuVisible.value = true;

};


	  // 长按开始：启动定时器
const handlePressStart = (e,type, item, $index) => {
  // 清除旧定时器，防止重复触发
  clearTimeout(pressTimer)
  // 启动定时器，达到阈值触发右键菜单逻辑
  pressTimer = setTimeout(() => {
    // 调用原有右键菜单方法，模拟右键事件
    handleRowContextMenu(e, 'task', item, $index)
    // 可选：添加长按视觉反馈（比如高亮）
    e.target.style.opacity = '0.8'
  }, LONG_PRESS_TIME)
}

// 长按结束：清除定时器
const handlePressEnd = (e) => {
  clearTimeout(pressTimer)
  pressTimer = null
  // 恢复视觉反馈
  e.target.style.opacity = '1'
}




// 接头号右键操作
const weldSeam = (row)=>{
  if(row=='look'){
    previewLook('detailsNo',row)
  }else{
    console.log(rigthIndex.value);
    tableData.value[rigthIndex.value].status = '5'
  }
}

// 领工人查看
const lookUser = (row)=>{
  leaderRef.value.open(row)
}

/*table修改 */
const tableEdit = async (val, row, index) => {

 tableData.value.forEach((item) => {
     item['editField'] = "";
 });
 tableData.value[index].editField = val;

};









// 切换详情面板显示/隐藏
const toggleDetailPanel = () => {
  console.log("点击切换详情面板按钮，当前状态:", showDetailPanel.value);
  showDetailPanel.value = !showDetailPanel.value;
  console.log("切换后详情面板状态:", showDetailPanel.value);
};

// 处理行点击
const handleRowClick = (row) => {

    console.log("点击行:", row);

    // if (!showRightPanel.value && gridLayoutRef.value) {
    //     gridLayoutRef.value.toggleRightPanel();
    // }


    // return false;
  // 打开详情面板
  showDetailPanel.value = true;

  // 设置当前选中项
  currentItem.value = row;

  // 加载详情数据
  loadItemDetail(row);
};
const handleLoadMore = ()=>{
    console.log('handleLoadMore');
}

// 列发生变化
const columnsChange = (newColumns) => {
  console.log(newColumns, searchData.value, "fffffff");
  // searchData.value = [];
  const newSearchData = [];
  if (newColumns && newColumns.length > 0) {
    newColumns.forEach((ele, index) => {
      searchData.value.forEach((item) => {
        console.log(ele.columnCode, item.label);
        if (ele.columnCode === item.label) {
          if (ele.columnOrderBy === 1) {
            item.order = "asc";
          } else {
            item.order = "";
          }
          newSearchData.push(item);
        }
      });
    });
  }
  searchData.value = newSearchData;
  console.log(searchData.value, "gggggggggg");
  // if (searchData.value.length > 0) {
  //   searchData.value.sort((a, b) => a.columnOrderBy - b.columnOrderBy);
  // }
  // console.log(searchData.value, "22222222222222222");
};

// 加载详情数据
const loadItemDetail = (item) => {
  if (!item) {
    console.error("loadItemDetail: 没有提供数据项");
    return;
  }

  console.log("加载详情数据:", item);
  detailLoading.value = true;
  emit('setProgressBar')


  // 模拟API请求
  setTimeout(() => {
    // 填充表单数据
    Object.keys(detailForm).forEach((key) => {
      detailForm[key] = item[key] || "";
    });

    console.log("详情表单数据加载完成:", detailForm);
    detailLoading.value = false;
    progressBarRef.value?.complete();
  }, 500);
};

// 关闭右侧抽屉
const closeRight = ()=>{
  taskDetailes.value = null
  gridLayoutRef.value.closeRight()
  resetTable()
}

const resetTable = ()=>{

  tableData.value.forEach(item => {
    if (item.hanjie && Array.isArray(item.hanjie)) {
      item.hanjie = item.hanjie.map(res => ({
        ...res,
        clickSelect: false, // 重置为false
        dblclick: false     // 重置为false
      }));
    }
  });
}

defineExpose({
  getColumns,
  closeRight
})


</script>


<style lang="scss" scoped src="./index.scss"></style>
