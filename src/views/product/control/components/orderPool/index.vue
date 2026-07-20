<template>
    <el-dialog
      v-model="orderVisible"
      title="令号池"
      width="35%"
      @close="handleCloseDialog"
      style="background-color: #1d1e1f"
      destroy-on-close
    >
      <div class="content">
        <!-- 检索区域 -->
        <div class="search">
          <el-input
            maxlength="200"
            class="search-input"
            placeholder="请输入令号名称/ID查询"
            v-model="searchValue"
            clearable
            @clear="handleSearch"
          >
            <template #prefix>
              <el-icon class="search-icon"><Search /></el-icon>
            </template>
          </el-input>
          <el-button 
            class="btn-style" 
            style="width: 80px; margin-left: 10px"
            @click="handleSearch"
          >
            检索
          </el-button>
        </div>
  
        <!-- 令号选择区域：保留空对象原生渲染 -->
        <div class="order_cont">
          <!-- 左侧已选列表 -->
          <div class="order_left">
            <div v-if="selectData.length === 0" class="empty-tip">
              暂无已选令号
            </div>
            <div 
              v-for="(item, index) in selectData" 
              :key="`selected-${item.id}`"
              class="order_lselect"
              @dblclick="getItem(item, index, 'left')"
              :class="{ 'hover-item': hoverLeftIdx === index }"
              @mouseenter="hoverLeftIdx = index"
              @mouseleave="hoverLeftIdx = -1"
            >
              {{ item.name }}
            </div>
          </div>
  
          <!-- 右侧令号池：直接渲染含空对象的数组（无分隔线） -->
          <div class="order_rightc">
            <div v-if="filteredDataList.length === 0 && searchValue" class="empty-tip">
              未匹配到相关令号
            </div>
            <div v-if="filteredDataList.length === 0 && !searchValue" class="empty-tip">
              令号池为空
            </div>
            
            <!-- 原生渲染：包含空对象，空对象仅占位不交互 -->
            <div 
              v-for="(item, index) in filteredDataList" 
              :key="item.id ? `item-${item.id}` : `empty-${index}`"
              :class="{
                'order_rightc_item': Object.keys(item).length > 0,
                'empty-placeholder': Object.keys(item).length === 0,
                'hover-item': hoverRightIdx === index && Object.keys(item).length > 0
              }"
              @dblclick="Object.keys(item).length > 0 && getItem(item, index, 'right')"
              @mouseenter="hoverRightIdx = index"
              @mouseleave="hoverRightIdx = -1"
            >
              {{ Object.keys(item).length > 0 ? item.name : '' }}
            </div>
          </div>
        </div>
      </div>
    </el-dialog>
  </template>
  
  <script setup>
  import { ref, computed, onMounted, watch,defineEmits } from "vue";
  import { Search } from "@element-plus/icons-vue";
  import { ElMessage, ElMessageBox } from "element-plus";
  import {
  SCHJYW001_G01_get
} from "@/api/SCHJYW002/index.js";
  const emit = defineEmits(["getOrderPool"]);
  let orderPoolList = []
  
  // 弹窗显隐
  const orderVisible = ref(false);
  // 检索值
  const searchValue = ref("");
  // 原始令号池（深拷贝，完整保留空对象）
  const originDataList = ref([]);
  // 已选列表
  const selectData = ref([]);
  // 悬浮索引
  const hoverLeftIdx = ref(-1);
  const hoverRightIdx = ref(-1);
  
  // 初始化：深拷贝源数据，保留所有空对象

  
  // 检索过滤后的令号池（保留空对象，仅过滤不匹配的令号项）

const filteredDataList = computed(() => {
    if (!searchValue.value.trim()) {
      return originDataList.value; // 无检索值：返回完整数组（含空对象）
    }
  
    const keyword = searchValue.value.trim().toLowerCase();
    // 过滤逻辑：保留空对象 + 匹配的令号项
    return originDataList.value.map(item => {
      if (Object.keys(item).length === 0) {
        return item; // 空对象直接保留
      }
      // 匹配name或id则保留，否则返回null
      const isMatch = item.name.toLowerCase().includes(keyword) || item.id.toString().includes(keyword);
      return isMatch ? item : null;
    }).filter(item => item !== null); // 移除不匹配的令号项
  });
  
  // 检索处理
  const handleSearch = () => {};

  // 核心优化：找到令号原本所属的空对象前的位置
  const findOriginalGroupPosition = (row) => {
    // 1. 先找原始数组中该令号的初始位置（用于定位所属分组）
    const originIndex = orderPoolList.findIndex(item => item.id === row.id);
    if (originIndex === -1) return 0; // 未找到则默认插在开头

    // 2. 向前找最近的空对象，确定所属分组；若没有则插在开头
    let insertPos = 0;
    for (let i = originIndex; i >= 0; i--) {
      if (Object.keys(orderPoolList[i]).length === 0) {
        insertPos = i + 1; // 插在空对象的下一位（空对象前面的区域）
        break;
      }
    }

    // 3. 校验当前originDataList中该位置是否合理（避免空对象位置变化）
    // 向后找第一个空对象，确保插在当前分组内
    for (let i = insertPos; i < originDataList.value.length; i++) {
      if (Object.keys(originDataList.value[i]).length === 0) {
        return insertPos;
      }
    }
    return insertPos;
  };
  
  // 令号双向切换核心逻辑（优化切回位置）
  const getItem = (row, index, type) => {
    // 左侧已选 → 切回右侧原分组（空对象前面）
    if (type === "left") {
      // 1. 从已选列表删除
      selectData.value.splice(index, 1);
      // 2. 精准找到原分组位置（空对象前面）
      const targetPos = findOriginalGroupPosition(row);
      // 3. 插回原分组位置，而非简单的index位置
      originDataList.value.splice(targetPos, 0, row);
    } 
    // 右侧令号池 → 添加到左侧已选
    else if (type === "right") {
      // 1. 重复校验
      const isDuplicate = selectData.value.some(item => item.id === row.id);
      if (isDuplicate) {
        ElMessage?.warning(`已选择令号【${row.name}】，请勿重复添加`);
        return;
      }
      // 2. 添加到已选列表
      selectData.value.push(row);
      // 3. 从原数组删除（仅删除令号项，空对象保留）
      originDataList.value.splice(index, 1);
    }

    let list = {
        selectData:selectData.value,
        originDataList:originDataList.value
    }
    localStorage.setItem('orderPool',JSON.stringify(list))
  };
  
  // 打开弹窗
  const open = (type, row) => {
    orderVisible.value = true;
    searchValue.value = "";

    
    let data = localStorage.getItem('orderPool')
    if(data){
        let dataList = JSON.parse(data)
        originDataList.value = dataList.originDataList
        selectData.value = dataList.selectData

    }else{
      getOrderPool()
        
        selectData.value = []
    }
  };

  const getOrderPool = async()=>{
    let res = await SCHJYW001_G01_get()
    if(res.code==200){
      originDataList.value = res.data
      orderPoolList= res.data
    }
    
  }


  // 关闭弹窗：重置状态，恢复原始数据（含空对象）
  const handleCloseDialog = () => {
    orderVisible.value = false;
    searchValue.value = "";
    hoverLeftIdx.value = -1;
    hoverRightIdx.value = -1;
    // 恢复完整的原始数据（含所有空对象）
    originDataList.value = JSON.parse(JSON.stringify(orderPoolList));
    // 可选：清空已选列表
    // selectData.value = [];
    emit('getOrderPool')
  }
  
  // 监听弹窗关闭
  watch(orderVisible, (val) => {
    if (!val) handleCloseDialog();
  });
  
  // 暴露方法
  defineExpose({
    open,
    selectData
  });
  </script>
  
  <style lang="scss" scoped>
  .content {
    overflow: auto;
    padding: 8px 0;
    max-height: 480px;
  }
  
  .search {
    display: flex;
    align-items: center;
    margin-bottom: 12px;
  }
  
  .search-input {
    width: 235px;
    margin-right: 8px;
  
    :deep(.el-input__wrapper) {
      background-color: #ccd4db;
      border: none;
      border-radius: 8px;
      box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
        2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset;
      padding: 0 12px;
      height: 36px;
    }
  
    :deep(.el-input__inner) {
      color: #333333;
      height: 36px;
      font-size: 14px;
  
      &::placeholder {
        color: rgba(0, 0, 0, 0.4);
      }
    }
  
    :deep(.search-icon) {
      color: rgba(0, 0, 0, 0.5);
    }
  }
  
  .btn-style {
    background-color: #3f444d !important;
    border-color: transparent !important;
    color: #ffffff !important;
    border-radius: 8px !important;
    box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
      -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
      2px 2px 4px 0px rgba(0, 0, 0, 0.75) !important;
    padding: 6px 20px !important;
    height: 36px !important;
    line-height: 1 !important;
    cursor: pointer;
  }
  
  :deep(.btn-style:hover) {
    background-color: #4a4f59 !important;
    color: #fff !important;
  }
  
  .order_cont {
    display: flex;
    justify-content: space-between;
    margin-top: 10px;
    width: 100%;
    // height: calc(100% - 50px);
  }
  
  .order_left {
    width: 25%;
    max-height: 400px;
    overflow: auto;
    color: #fff;
  
    .empty-tip {
      color: #999;
      font-size: 12px;
      text-align: center;
      padding: 20px 0;
      user-select: none;
    }
  }
  
  .order_rightc {
    width: 74%;
    max-height: 400px;
    overflow: auto;
    display: flex;
    flex-wrap: wrap; // 保持你的原始布局：横向换行
    color: #fff;
  
    .empty-tip {
      color: #999;
      font-size: 12px;
      text-align: center;
      padding: 20px 0;
      user-select: none;
      width: 100%;
    }
  
    // 空对象占位样式（仅留白，无视觉元素）
    .empty-placeholder {
      width: 125px;
      height: 42px; // 与令号项高度一致，保证布局对齐
      margin-right: 20px;
      margin-bottom: 10px;
      pointer-events: none; // 空对象不响应任何交互
    }
  }
  
  // 令号项样式（完全保留你的原始样式）
  .order_rightc_item,
  .order_lselect {
    margin-right: 20px;
    padding: 10px 20px;
    border: 1px solid #ffffff;
    color: #ffffff;
    border-radius: 10px;
    margin-bottom: 10px;
    cursor: pointer;
    width: 125px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    transition: all 0.2s ease;
    user-select: none;
  
    &.hover-item {
      background-color: rgba(255, 255, 255, 0.1);
      border-color: #409eff;
    }
  }
  
  // 滚动条优化
  :deep(.order_left::-webkit-scrollbar),
  :deep(.order_rightc::-webkit-scrollbar) {
    width: 6px;
    height: 6px;
  }
  
  :deep(.order_left::-webkit-scrollbar-thumb),
  :deep(.order_rightc::-webkit-scrollbar-thumb) {
    background-color: #444;
    border-radius: 3px;
  }
  
  :deep(.order_left::-webkit-scrollbar-track),
  :deep(.order_rightc::-webkit-scrollbar-track) {
    background-color: #2c2d2e;
  }
  </style>