<template>
  <div class="basicinfo-container">
    <progress-bar ref="progressBarRef"></progress-bar>
    <!-- 页面头部 -->
    <div class="header-container">
      <page-header 
      :show-import="true"
      :show-export="true"
      :show-add-icon="false"
      :show-delete-icon="false"
      :show-file-icon="true"
      :show-search-icon="false"
      :show-search-box="false"
      :show-refresh-icon="true"
      :custom-actions="[{ key: 'save', icon: 'Check', label: '保存' }]"
      @search="handleSearch"
      @reset="handleReset"
      @action="handleAction"
      @icon-click="handleIconClick"
    >
      <template #extra-buttons>
        <div class="icon-item" @click="handleRefresh">
          <el-icon><refresh /></el-icon>
        </div>
      </template>
    </page-header>
    </div>
    
    <!-- 使用栅栏布局组件 -->
    <GridLayout 
      ref="gridLayoutRef"
      v-model:showRightPanel="showRightPanel"
      :showGridIcon="true"
      :defaultShowRightPanel="true" 
      :defaultRightPanelWidth="33"
      storageKey="basicProjectInfoRightPanelWidth"
      @panel-toggle="handlePanelToggle"
    >
      <!-- 左侧面板内容：项目基本信息 -->
      <template #left-panel>
        <div class="left-panel-content">
          <div class="panel-title">项目基本信息</div>
          <div class="form-container">
            <el-form :model="projectForm" label-width="100px" class="project-form">
              <el-form-item label="用户">
                <div class="input-wrapper">
                  <el-input v-model="projectForm.user" placeholder="输入内容" />
                </div>
              </el-form-item>
              <el-form-item label="项目名称" required>
                <div class="input-wrapper">
                  <el-input v-model="projectForm.projectName" placeholder="输入内容" />
                </div>
              </el-form-item>
              <el-form-item label="项目编号">
                <div class="input-wrapper">
                  <el-input v-model="projectForm.projectNumber" placeholder="输入内容" />
                </div>
              </el-form-item>
              <el-form-item label="工作令号" required>
                <div class="input-wrapper">
                  <el-input v-model="projectForm.workOrder" placeholder="输入内容" :disabled="!!id"/>
                </div>
              </el-form-item>
              <el-form-item label="设备位号">
                <div class="input-wrapper">
                  <el-input v-model="projectForm.equipmentNumber" placeholder="输入内容" />
                </div>
              </el-form-item>
              <el-form-item label="设备名称">
                <div class="input-wrapper">
                  <el-input v-model="projectForm.equipmentName" placeholder="输入内容" />
                </div>
              </el-form-item>
              <el-form-item label="图号">
                <div class="input-wrapper">
                  <el-input v-model="projectForm.drawingNumber" placeholder="输入内容" />
                </div>
              </el-form-item>
              <el-form-item label="负责人">
                <div class="input-wrapper">
                  <el-input v-model="projectForm.projectManager" placeholder="输入负责人名称" />
                </div>
              </el-form-item>
              <el-form-item label="标准体系" required>
                <div class="input-wrapper">
                  <el-select v-model="projectForm.standardSystem" placeholder="请选择" class="full-width">
                    <el-option label="国标" value="国标" />
                    <el-option label="美标" value="美标" />
                    <el-option label="欧标" value="欧标" />
                  </el-select>
                </div>
              </el-form-item>
              <el-form-item label="容器类别">
                <div class="input-wrapper">
                  <el-select v-model="projectForm.containerType" placeholder="请选择" class="full-width">
                    <el-option label="I" value="I" />
                    <el-option label="II" value="II" />
                    <el-option label="III" value="III" />
                    <el-option label="IIII" value="IIII" />
                  </el-select>
                </div>
              </el-form-item>
              <el-form-item label="项目状态" required>
                <div class="input-wrapper">
                  <el-select v-model="projectForm.projectStatus" placeholder="请选择" class="full-width">
                    <el-option label="开工" value="开工" />
                    <el-option label="完工" value="完工" />
                  </el-select>
                </div>
              </el-form-item>
              <el-form-item label="父级项目">
                <div class="input-wrapper">
                  <el-select v-model="projectForm.parentProject" placeholder="请选择" class="full-width">
                    <el-option label="待办项目" value="待办项目" />
                    <el-option label="完工项目" value="完工项目" />
                  </el-select>
                </div>
              </el-form-item>
              <el-form-item label="生产基地" required>
                <div class="input-wrapper">
                  <el-select v-model="projectForm.productionBase" placeholder="请选择" class="full-width">
                    <el-option
                      v-for="item in productionBaseOptions"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    />
                  </el-select>
                </div>
              </el-form-item>
            </el-form>
          </div>
        </div>
      </template>
      
      <!-- 右侧面板内容：项目业务数据配置与权限 -->
      <template #right-panel>
        <div class="right-panel-content">
          <!-- 项目业务数据配置 -->
          <div class="config-section">
            <div class="panel-title">项目业务数据配置</div>
            <div class="button-list">
              <div 
                v-for="item in businessDataList" 
                :key="item.menuId"
                :class="[selectedBusinessData[String(item.menuId)] == true ? 'selected-item' : 'unselected-item']"
                @click="toggleBusinessData(item.menuId)"
              >
                {{ item.menuName }}
              </div>
            </div>
          </div>
          
          <!-- 权限设置 -->
          <div class="permission-section">
            <div class="panel-title">权限</div>
              <el-form class="permission-form">
                <el-form-item>
                  <el-input v-model="permissionSearch" placeholder="输入名称过滤岗位" class="permission-search" />
                </el-form-item>
                <div class="permission-tree-container">
                  <el-tree
                    ref="positionTreeRef"
                    :data="positionTreeData"
                    :props="treeProps" 
                    show-checkbox
                    node-key="id"  
                    :default-checked-keys="checkedPositionKeys"
                    :filter-node-method="filterNode" 
                    class="permission-tree" 
                    default-expand-all 
                  />
                </div>
              </el-form>
            </div>
        </div>
      </template>
    </GridLayout>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import PageHeader from '@/components/PageHeader/index.vue'
import GridLayout from '@/components/GridLayout/index.vue'
import { projectonleInfo, produceList, businessdataList, projectPositionList,addProjectInfo,editProjectInfo } from '@/api/maintree/lefttree'
import { ElMessage } from 'element-plus'
import ProgressBar from '@/components/ProgressBar/index.vue'
import eventBus, { EVENT_NAMES } from '@/utils/eventBus'

const route = useRoute()
const id = ref('')

// 进度条引用
const progressBarRef = ref(null);

// 栅栏右侧面板控制
const showRightPanel = ref(true)
const gridLayoutRef = ref(null)

// 项目表单数据
const projectForm = ref({
  user: '',
  projectName: '',
  projectNumber: '',
  workOrder: '',
  equipmentNumber: '',
  equipmentName: '',
  drawingNumber: '',
  projectManager: '',
  standardSystem: '',
  containerType: '',
  projectStatus: '',
  parentProject: '',
  productionBase: ''
})

// 生产基地选项
const productionBaseOptions = ref([])

// 新增：岗位权限 Tree 状态
const positionTreeData = ref([]); 
const checkedPositionKeys = ref([]); 
const positionTreeRef = ref(null); 
// 修改 treeProps 以匹配 API 结构
const treeProps = { 
  label: 'name', // 修改: 使用 name 字段作为标签
  children: 'children' 
};
const permissionSearch = ref(''); 

// 项目业务数据配置状态
const businessDataList = ref([]); 
const selectedBusinessData = ref({}); 

// 新增：获取岗位权限树数据
const fetchPositionList = async () => {
  try {
    console.log('尝试获取岗位权限树数据...');
    const res = await projectPositionList({}); // 调用 API
    console.log('岗位权限树 API 响应:', res);

    if (res && Array.isArray(res.data)) {
      positionTreeData.value = res.data; 
      // console.log('岗位权限树数据已加载:', JSON.stringify(positionTreeData.value, null, 2));
    } else {
      console.error('岗位权限树 API 响应格式不正确或数据为空:', res);
      positionTreeData.value = [];
    }
  } catch (error) {
    console.error('获取岗位权限树数据时出错:', error);
    positionTreeData.value = [];
  }
};

// 获取项目业务数据配置列表
const fetchBusinessDataList = async () => {
  try {
    console.log('尝试获取项目业务数据配置列表...');
    const res = await businessdataList({}); // 调用 API (假设不需要参数)
    console.log('业务数据配置列表 API 响应:', res);

    if (res && Array.isArray(res.data)) {
      businessDataList.value = res.data;
      const initialSelection = {};
      res.data.forEach(item => {
        if (item.menuId !== null && item.menuId !== undefined) {
          initialSelection[String(item.menuId)] = false;
        }
      });
      selectedBusinessData.value = initialSelection;
      console.log('业务数据列表已加载:', businessDataList.value);
      console.log('业务数据选中状态初始化完成:', JSON.stringify(selectedBusinessData.value, null, 2));
    } else {
      console.error('业务数据配置列表 API 响应格式不正确或数据为空:', res);
      businessDataList.value = [];
      selectedBusinessData.value = {};
      // ElMessage.error('加载业务数据配置列表失败：响应格式不正确。'); // 暂时注释
    }
  } catch (error) {
    console.error('获取业务数据配置列表时出错:', error);
    businessDataList.value = [];
    selectedBusinessData.value = {};
    // ElMessage.error(`加载业务数据配置列表失败: ${error.message || '未知错误'}`); // 暂时注释
  }
};

// 获取项目信息的函数 - 添加处理默认选中权限
const fetchProjectInfo = async () => {
  progressBarRef.value?.start(); 
  try {
    if (!id.value) {
      console.warn('项目ID不存在，无法获取项目信息。')
      return;
    }
    
    console.log(`尝试使用 ID ${id.value} 获取项目信息...`) 
    const res = await projectonleInfo(id.value) 
    console.log('项目详情 API 响应:', res)
    
    if (res && res.data) { 
       // 重置表单
       Object.assign(projectForm.value, {
         user: '', projectName: '', projectNumber: '', workOrder: '',
         equipmentNumber: '', equipmentName: '', drawingNumber: '',
         projectManager: '',
         standardSystem: '', containerType: '',
         projectStatus: '', parentProject: '', productionBase: '' 
       });

       const data = res.data;
       projectForm.value.user = data.customerName || '';
       projectForm.value.projectName = data.projectName || '';
       projectForm.value.projectNumber = data.projectNo || ''; 
       projectForm.value.workOrder = data.workId || '';
       projectForm.value.equipmentNumber = data.productNo || '';
       projectForm.value.equipmentName = data.produceName || '';
       projectForm.value.drawingNumber = data.imageNo || '';
       projectForm.value.projectManager = data.projectManager || '';
       
       if (data.ascriptionType === 1) {
         projectForm.value.standardSystem = '国标';
       } else if (data.ascriptionType === 2) {
         projectForm.value.standardSystem = '美标';
       } else if (data.ascriptionType === 3) {
         projectForm.value.standardSystem = '欧标';
       } else {
         projectForm.value.standardSystem = ''; 
       }

       if (data.packType === 0) {
         projectForm.value.containerType = 'I';
       } else if (data.packType === 1) {
         projectForm.value.containerType = 'II';
       } else if (data.packType === 2) {
         projectForm.value.containerType = 'III';
       } else if (data.packType === 3) { 
         projectForm.value.containerType = 'IIII';
       } else {
         projectForm.value.containerType = ''; 
       }

       if (data.state == 1) {
         projectForm.value.projectStatus = '开工';
       } else if (data.state == 2) {
         projectForm.value.projectStatus = '完工';
       } else {
         projectForm.value.projectStatus = ''; 
       }

       if (data.state == 1) {
         projectForm.value.parentProject = '待办项目';
       } else if (data.state == 2) {
         projectForm.value.parentProject = '完工项目';
       } else {
         projectForm.value.parentProject = '';
       }
       console.log(`项目状态 (state: ${data.state}) 对应的父级项目名称已设置:`, projectForm.value.parentProject);

       projectForm.value.productionBase = data.deptId !== null && data.deptId !== undefined ? String(data.deptId) : ''; 
       console.log(`生产基地 ID (deptId: ${data.deptId}) 已转换为字符串并赋值给 v-model:`, projectForm.value.productionBase, typeof projectForm.value.productionBase);

       // 处理项目业务数据配置的选中状态
       if (data.projectMenuList && Array.isArray(data.projectMenuList)) {
         console.log('开始处理 projectMenuList (详细结构):', JSON.stringify(data.projectMenuList, null, 2));
         console.log('处理前 selectedBusinessData:', JSON.stringify(selectedBusinessData.value, null, 2));
         data.projectMenuList.forEach(menuItem => { 
           const idFromDetails = menuItem.menuId; // **修正：假设 ID 在 menuItem.menuId**
           const originalMenuItem = menuItem; 
           const key = String(idFromDetails); 
           const keyExists = key in selectedBusinessData.value;
           const currentValue = selectedBusinessData.value[key]; 
           console.log(`  - 处理 menuItem: ${JSON.stringify(originalMenuItem)}`); 
           console.log(`    - 提取的 ID: ${idFromDetails} (类型: ${typeof idFromDetails}), 转换为 key: "${key}"`);
           console.log(`    - Key "${key}" 是否存在于 selectedBusinessData? ${keyExists}`);
           if (keyExists) {
             console.log(`    - 当前 selectedBusinessData["${key}"] 的值: ${currentValue}`);
             selectedBusinessData.value[key] = true; 
             console.log(`    - 更新后 selectedBusinessData["${key}"] 的值: ${selectedBusinessData.value[key]}`);
           } else {
             console.warn(`    - Key "${key}" (来自 ID: ${idFromDetails}) 未找到或无效，无法设置选中状态。`); 
           }
         });
         console.log('处理 projectMenuList 循环结束后的 selectedBusinessData:', JSON.stringify(selectedBusinessData.value, null, 2));
       } else {
         console.log('详情接口未返回有效的 projectMenuList 数组。');
       }

       // 新增：处理岗位权限默认选中状态 (假设字段为 checkedPositionIds)
       if (data.checkedPositionIds && Array.isArray(data.checkedPositionIds)) {
         console.log('详情接口返回的 checkedPositionIds:', data.checkedPositionIds);
         // 将 ID 转为字符串，与 node-key (假设为 id 字符串) 匹配
         checkedPositionKeys.value = data.checkedPositionIds.map(id => String(id)); 
         console.log('默认选中的岗位权限 Keys (字符串):', checkedPositionKeys.value);
       } else {
         console.log('详情接口未返回有效的 checkedPositionIds 数组，无默认选中项。');
         checkedPositionKeys.value = []; // 确保清空
       }

       console.log('项目表单已根据映射规则更新:', projectForm.value) 
    } else {
       console.error('项目详情 API 响应格式不正确或数据为空:', res)
    }
  } catch (error) {
    console.error('获取项目信息时出错:', error)
  }
  finally {
    progressBarRef.value?.complete();
  }
}

// 获取生产基地列表
const fetchProductionBases = async () => {
  try {
    console.log('尝试获取生产基地列表...') 
    const res = await produceList({}) 
    console.log('生产基地列表 API 响应:', res) 

    if (res && Array.isArray(res.data)) { 
      productionBaseOptions.value = res.data.map(item => ({
        label: item.dictLabel, 
        value: item.dictValue !== null && item.dictValue !== undefined ? String(item.dictValue) : '' 
      }))
      console.log('生产基地选项已更新 (确保 value 为字符串):\n', JSON.stringify(productionBaseOptions.value, null, 2)); 
    } else {
      console.error('生产基地列表 API 响应格式不正确或数据为空:', res)
      productionBaseOptions.value = [] 
      // ElMessage.error('加载生产基地列表失败：响应格式不正确。'); // 暂时注释
    }
  } catch (error) {
    console.error('获取生产基地列表时出错:', error)
    productionBaseOptions.value = [] 
    // ElMessage.error(`加载生产基地列表失败: ${error.message || '未知错误'}`); // 暂时注释
  }
}

// 新增：切换业务数据配置项选中状态
const toggleBusinessData = (menuId) => {
  const key = String(menuId); // 确保使用字符串 key
  if (key in selectedBusinessData.value) {
    selectedBusinessData.value[key] = !selectedBusinessData.value[key];
    console.log(`切换业务数据项 ${key} 状态为: ${selectedBusinessData.value[key]}`);
  } else {
     console.warn(`尝试切换未知的业务数据项 ID: ${menuId} (key: ${key})`);
  }
};

// 修改 onMounted 以添加 fetchPositionList 调用
onMounted(async () => {
  try { 
    // 先获取静态/基础数据
    await fetchBusinessDataList(); 
    await fetchProductionBases();
    await fetchPositionList(); // 新增调用

    // 然后根据路由 ID 获取项目特定数据
    if (route.query.id) {
      id.value = route.query.id;
      console.log('获取到传递的ID:', id.value);
      await fetchProjectInfo(); 
    } else {
       console.warn('在路由查询参数中未找到 ID。');
    }
  } catch(error) {
     console.error('onMounted 期间发生错误:', error);
  } finally {
     if (gridLayoutRef.value) {
       gridLayoutRef.value.updatePanelSizes();
     }
  }
});

// 新增：监听搜索框变化以过滤树
watch(permissionSearch, (val) => {
  positionTreeRef.value?.filter(val);
});

// 新增：树节点过滤方法
const filterNode = (value, data) => {
  if (!value) return true;
  // 修改: 使用 name 字段进行过滤，并确保 data.name 存在
  return data && data.name && data.name.includes(value); 
};

// 处理页面头部搜索
const handleSearch = (searchValue) => {
  console.log('搜索项目:', searchValue)
}

// 处理页面头部清空搜索
const handleReset = () => {
  console.log('清空搜索')
}

// 刷新功能
const handleRefresh = async () => {
  console.log('执行刷新操作');
  progressBarRef.value?.start(); // 开始进度条
  
  try {
    if (!id.value) {
      // 新增模式：重置所有表单
      console.log('新增模式：重置表单');
      resetForm();
      ElMessage.success('表单已重置');
    } else {
      // 详情模式：重新刷新页面数据
      console.log('详情模式：重新获取项目信息');
      await fetchProjectInfo();
      ElMessage.success('数据已刷新');
    }
  } catch (error) {
    console.error('刷新操作失败:', error);
    ElMessage.error(`刷新失败: ${error.message || '未知错误'}`);
  } finally {
    progressBarRef.value?.complete(); // 结束进度条
  }
};

// 处理页面头部图标点击
const handleIconClick = async (icon) => {
  console.log('点击图标:', icon)
  switch (icon) {
    case 'add':
      console.log('新增项目')
      break
    case 'delete':
      console.log('删除项目')
      break
    case 'file':
      if (!id.value) {
        console.log('检测到新增模式下的 "文件" 图标点击，执行保存操作');
        await saveNewProject();
      } else {
        console.log('检测到编辑模式下的 "文件" 图标点击，执行保存操作');
        await saveEditProject();
      }
      break
    case 'export':
      console.log('导出项目')
      break
    case 'refresh':
      console.log('检测到图标栏的刷新按钮点击')
      await handleRefresh()
      break
    default:
       console.log('未知的图标 key:', icon);
  }
}

// 处理栅栏面板切换
const handlePanelToggle = (showPanel) => {
  console.log('面板显示状态:', showPanel)
}

// 新增：处理 'save' 动作 (现在实际由 handleIconClick 处理，此函数可简化或移除相关逻辑)
const handleAction = async (actionKey) => {
  console.log('处理操作:', actionKey);
  if (actionKey === 'save') {
    if (!id.value) {
      console.log('检测到新增模式下的保存操作');
      await saveNewProject();
    } else {
      console.log('检测到编辑模式下的保存操作');
      await saveEditProject();
    }
  } else {
    console.log('未知的操作 key:', actionKey);
  }
};

// 新增：保存新项目
const saveNewProject = async () => {
  console.log('开始执行 saveNewProject');
  progressBarRef.value?.start(); // 开始进度条

  try {
    // 7. 数据收集
    const formData = projectForm.value;
    console.log('表单数据:', formData);

    const selectedMenuIds = Object.entries(selectedBusinessData.value)
      .filter(([, isSelected]) => isSelected)
      .map(([menuId]) => {
         const id = parseInt(menuId, 10);
         console.log(`解析 menuId: "${menuId}" -> ${id}`);
         return isNaN(id) ? null : id; // 转换为数字，处理潜在的NaN
      })
      .filter(id => id !== null); // 过滤掉无效的ID
    console.log('选中的业务数据 Menu IDs (数字):', selectedMenuIds);

    // 获取选中岗位 ID (确保 tree ref 存在)
    let selectedPositionIds = [];
    if (positionTreeRef.value) {
      // getCheckedKeys(false) 只获取选中的叶子节点 key
      // 假设 node-key="id" 且 id 是数字或可以转为数字的字符串
      selectedPositionIds = positionTreeRef.value.getCheckedKeys(false)
        .map(key => {
           const id = parseInt(key, 10);
           console.log(`解析 position key: "${key}" -> ${id}`);
           return isNaN(id) ? null : id; // 转换为数字，处理 NaN
        })
        .filter(id => id !== null); // 过滤掉无效的ID
    } else {
       console.warn('无法访问岗位权限树 (positionTreeRef is null)');
    }
    console.log('选中的岗位 Position IDs (数字):', selectedPositionIds);


    // 8. 数据校验 (基础示例)
    if (!formData.projectName) {
      ElMessage.warning('请填写项目名称');
      progressBarRef.value?.complete();
      return;
    }
    if (!formData.workOrder && !id.value) { // 新增时工作令号可能是必填? (当前表单禁用，可能由后端生成)
       // ElMessage.warning('请填写工作令号');
       // progressBarRef.value?.complete();
       // return;
       console.warn("工作令号字段被禁用，未在前端校验。");
    }
     if (!formData.standardSystem) {
       ElMessage.warning('请选择标准体系');
       progressBarRef.value?.complete();
       return;
     }
     if (!formData.projectStatus) {
       ElMessage.warning('请选择项目状态');
       progressBarRef.value?.complete();
       return;
     }
     if (!formData.productionBase) {
       ElMessage.warning('请选择生产基地');
       progressBarRef.value?.complete();
       return;
     }
     // ... 可添加更多校验规则 ...

    // 9. 构造 API 请求体 (Payload) - 基于假设
     const deptIdValue = parseInt(formData.productionBase, 10);
     if (isNaN(deptIdValue)){
        ElMessage.error('生产基地选择无效');
        progressBarRef.value?.complete();
        return;
     }

    const payload = {
      customerName: formData.user || null, // 允许为空
      projectName: formData.projectName,
      projectNo: formData.projectNumber || null, // 允许为空
      workId: formData.workOrder || null, // 添加工作令号
      productNo: formData.equipmentNumber || null, // 设备位号 -> 产品号? 需确认
      produceName: formData.equipmentName || null, // 设备名称 -> 产品名称?
      imageNo: formData.drawingNumber || null,
      projectManager: formData.projectManager || null,
      ascriptionType: mapStandardSystemToCode(formData.standardSystem),
      packType: mapContainerTypeToCode(formData.containerType), // 可能允许为空
      state: mapProjectStatusToCode(formData.projectStatus),
      // parentProject 在新增时通常不传或传默认值，这里不传
      deptId: deptIdValue, // 生产基地 ID (数字)
      // 假设 API 需要 projectMenuList 结构
      projectMenuList: selectedMenuIds.map(id => {
        // 查找对应菜单项以获取 menuName 和 projectNo
        const menuItem = businessDataList.value.find(item => item.menuId === id);
        return {
          menuId: id,
          projectNo: menuItem ? menuItem.projectNo : null, // 使用菜单项的projectNo
          menuName: menuItem ? menuItem.menuName : null
        };
      }),
    };
    console.log('构造的 API Payload:', JSON.stringify(payload, null, 2));

    // 10. 调用 API
    console.log('准备调用 addProjectInfo API...');
    const response = await addProjectInfo(payload);
    console.log('addProjectInfo API 响应:', response);

    // 根据实际 API 响应判断成功与否，这里假设成功时没有特定错误码/标记
    ElMessage.success('项目新增成功');
    // 触发事件总线，通知刷新左侧菜单树
    eventBus.emit(EVENT_NAMES.REFRESH_PROJECT_TREE);
    // 可以在此添加成功后的操作，例如：
    resetForm();
    // 2. 跳转到列表页或项目详情页 (router.push(...))
    // 3. 刷新当前项目树 (需要事件总线或 Pinia store)

  } catch (error) {
    console.error('新增项目时出错:', error);
    // 尝试解析后端可能返回的错误信息
    const errorMsg = error?.response?.data?.message || error?.message || '未知错误';
    // ElMessage.error(`项目新增失败: ${errorMsg}`);
  } finally {
    progressBarRef.value?.complete(); // 结束进度条
    console.log('saveNewProject 执行完毕');
  }
};

// 新增：保存编辑后的项目
const saveEditProject = async () => {
  console.log('开始执行 saveEditProject');
  progressBarRef.value?.start(); // 开始进度条

  try {
    // 数据收集
    const formData = projectForm.value;
    console.log('表单数据:', formData);

    const selectedMenuIds = Object.entries(selectedBusinessData.value)
      .filter(([, isSelected]) => isSelected)
      .map(([menuId]) => {
         const id = parseInt(menuId, 10);
         console.log(`解析 menuId: "${menuId}" -> ${id}`);
         return isNaN(id) ? null : id; // 转换为数字，处理潜在的NaN
      })
      .filter(id => id !== null); // 过滤掉无效的ID
    console.log('选中的业务数据 Menu IDs (数字):', selectedMenuIds);

    // 获取选中岗位 ID
    let selectedPositionIds = [];
    if (positionTreeRef.value) {
      selectedPositionIds = positionTreeRef.value.getCheckedKeys(false)
        .map(key => {
           const id = parseInt(key, 10);
           console.log(`解析 position key: "${key}" -> ${id}`);
           return isNaN(id) ? null : id;
        })
        .filter(id => id !== null);
    } else {
       console.warn('无法访问岗位权限树 (positionTreeRef is null)');
    }
    console.log('选中的岗位 Position IDs (数字):', selectedPositionIds);

    // 数据校验
    if (!formData.projectName) {
      ElMessage.warning('请填写项目名称');
      progressBarRef.value?.complete();
      return;
    }
    if (!formData.standardSystem) {
      ElMessage.warning('请选择标准体系');
      progressBarRef.value?.complete();
      return;
    }
    if (!formData.projectStatus) {
      ElMessage.warning('请选择项目状态');
      progressBarRef.value?.complete();
      return;
    }
    if (!formData.productionBase) {
      ElMessage.warning('请选择生产基地');
      progressBarRef.value?.complete();
      return;
    }

    // 构造 API 请求体
    const deptIdValue = parseInt(formData.productionBase, 10);
    if (isNaN(deptIdValue)){
      ElMessage.error('生产基地选择无效');
      progressBarRef.value?.complete();
      return;
    }

    const payload = {
      projectId: id.value, // 添加项目ID
      customerName: formData.user || null,
      projectName: formData.projectName,
      projectNo: formData.projectNumber || null,
      workId: formData.workOrder || null,
      productNo: formData.equipmentNumber || null,
      produceName: formData.equipmentName || null,
      imageNo: formData.drawingNumber || null,
      projectManager: formData.projectManager || null,
      ascriptionType: mapStandardSystemToCode(formData.standardSystem),
      packType: mapContainerTypeToCode(formData.containerType),
      state: mapProjectStatusToCode(formData.projectStatus),
      deptId: deptIdValue,
      projectMenuList: selectedMenuIds.map(id => {
        const menuItem = businessDataList.value.find(item => item.menuId === id);
        return {
          menuId: id,
          projectNo: menuItem ? menuItem.projectNo : null,
          menuName: menuItem ? menuItem.menuName : null
        };
      }),
      checkedPositionIds: selectedPositionIds // 添加选中的岗位ID
    };
    console.log('构造的编辑 API Payload:', JSON.stringify(payload, null, 2));

    // 调用编辑 API
    console.log('准备调用 editProjectInfo API...');
    const response = await editProjectInfo(payload);
    console.log('editProjectInfo API 响应:', response);

    ElMessage.success('项目编辑成功');
    // 触发事件总线，通知刷新左侧菜单树
    eventBus.emit(EVENT_NAMES.REFRESH_PROJECT_TREE);

  } catch (error) {
    console.error('编辑项目时出错:', error);
    const errorMsg = error?.response?.data?.message || error?.message || '未知错误';
    ElMessage.error(`项目编辑失败: ${errorMsg}`);
  } finally {
    progressBarRef.value?.complete(); // 结束进度条
    console.log('saveEditProject 执行完毕');
  }
};

// 辅助映射函数
const mapStandardSystemToCode = (system) => {
  switch (system) {
    case '国标': return 1;
    case '美标': return 2;
    case '欧标': return 3;
    default: return null; // 或者抛出错误，或返回默认值
  }
};

const mapContainerTypeToCode = (type) => {
  switch (type) {
    case 'I': return 0;
    case 'II': return 1;
    case 'III': return 2;
    case 'IIII': return 3;
    default: return null;
  }
};

const mapProjectStatusToCode = (status) => {
  switch (status) {
    case '开工': return 1;
    case '完工': return 2; // 注意：新增时状态通常是'开工'，但映射需完整
    default: return null;
  }
};

// 新增：重置表单函数
const resetForm = () => {
  // 重置项目表单
  Object.assign(projectForm.value, {
    user: '',
    projectName: '',
    projectNumber: '',
    workOrder: '',
    equipmentNumber: '',
    equipmentName: '',
    drawingNumber: '',
    projectManager: '',
    standardSystem: '',
    containerType: '',
    projectStatus: '',
    parentProject: '',
    productionBase: ''
  });
  
  // 重置业务数据选择状态
  Object.keys(selectedBusinessData.value).forEach(key => {
    selectedBusinessData.value[key] = false;
  });
  
  // 重置岗位权限选择
  if (positionTreeRef.value) {
    positionTreeRef.value.setCheckedKeys([]);
  }
  
  console.log('表单已重置');
};
</script>

<style lang="scss">
html,
body {
  height: 100%;
  margin: 0;
  padding: 0;
  overflow: hidden;
}
</style>

<style lang="scss" scoped>
.basicinfo-container {
  margin: 0px 10px 10px 10px;
  padding: 10px;
  border-radius: 8px;
  background-color: #272F38;
  position: absolute; 
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  // height: 100%;
  // width: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  
  .header-container {
    // margin-bottom: 10px;
  }
  
  // 面板标题样式
  .panel-title {
    display: flex;
    min-width: 100px;
    max-width: fit-content;
    height: 35px;
    padding: 0 16px;
    justify-content: center;
    align-items: center;
    border-radius: 8px;
    background: #469CD5;
    box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.80) inset, -2px -2px 10px 0px rgba(225, 246, 255, 0.30) inset;
    color: #272F38;
    margin-bottom: 10px;
    font-size: 14px;
    line-height: 35px;
    white-space: nowrap;
  }
  
  // 左侧面板内容
  .left-panel-content {
    height: 100%;
    padding:0px 0px 0px 0px;
    
    .form-container {
      height: calc(100% - 50px);
      overflow-y: auto;
      border-radius: 10px;
      background: #3F444D;
      box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset, 4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset, -4px -4px 10px 0px rgba(59, 68, 81, 0.50), 6px 6px 10px 0px rgba(0, 0, 0, 0.50);
      padding: 29px 65px 10px;
      scrollbar-width: none; /* Firefox */
      &::-webkit-scrollbar { 
        display: none; /* WebKit */
      }
      
      .project-form {
        :deep(.el-form-item) {
          margin-bottom: 20px;
          align-items: center; /* Add vertical alignment */
          
          .el-form-item__label {
            color: #FFFFFF; /* Change label color to white */
          }

          .input-wrapper {
            display: flex;
            padding: 4px !important; /* Use !important cautiously, ensure it's necessary */
            flex-direction: column;
            justify-content: center;
            align-items: stretch; /* Ensure children fill width */
            border-radius: 8px !important;
            background: #272F38 !important;
            box-shadow: 4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset, 
                        -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset, 
                        2px 2px 10px 0px rgba(0, 18, 45, 0.35) inset, 
                        -2px -2px 10px 0px rgba(0, 18, 45, 0.35) inset !important;
            border: none !important;
            width: 100% !important; /* Ensure wrapper takes full width */

            .el-input__wrapper {
              background-color: #FCFEFD !important;
              box-shadow: -6px -6px 18px rgba(59,68,81,0.75),
                          4px 4px 18px rgba(0,0,0,0.75) !important;
              border-radius: 8px;
              height: 36px;
              .el-input__inner { 
                color: #2d2d2d;
              }
            }

            .el-select {
              width: 100%;
              .el-select__wrapper {
                background-color: #FCFEFD !important;
                box-shadow: -6px -6px 18px rgba(59,68,81,0.75),
                            4px 4px 18px rgba(0,0,0,0.75) !important;
                border-radius: 8px;
                height: 36px;
              }
              .el-select__placeholder{
                height: 34px;
                line-height: 34px;
                color: #2d2d2d;
              }
              .el-input__inner {
                height: 34px;
                line-height: 34px;
                color: #2d2d2d;
              }
              
              &.is-disabled {
                opacity: 0.6;
              }
            }
          }
        }
      }
    }
  }
  
  // 右侧面板内容
  .right-panel-content {
    height: 100%;
    max-height: 100%;
    padding:0px 10px 0px 0px;
    display: flex;
    flex-direction: row;
    gap: 15px;
    overflow: hidden;
    
    // 业务数据配置区域
    .config-section {
      width: 50%;
      display: flex;
      flex-direction: column;
      
      .button-list {
        border-radius: 10px;
        background: #3F444D;
        box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset, 4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset, -4px -4px 10px 0px rgba(59, 68, 81, 0.50), 6px 6px 10px 0px rgba(0, 0, 0, 0.50);
        padding: 32px 52px 15px 52px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        height: calc(100% - 50px);
        overflow-y: auto;
        
        .selectable-item { /* Base style */
          width: 100%;
          border-radius: 8px;
          color: #272F38;
          border: none;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 500;
          cursor: pointer;
          transition: background-color 0.3s, opacity 0.3s;
        }

        .selected-item {
          @extend .selectable-item; 
          background: #F8B62D;
          box-shadow: -2px -2px 10px 0px rgba(225, 246, 255, 0.3019607843) inset, 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset; 
          /* Optional: Add hover/active specific to selected state */
          /* &:hover { background: #FEBF3B; } */
          /* &:active { background: #E69C00; } */
        }
        
        .unselected-item {
           @extend .selectable-item;
           background-color: #69727D; 
           opacity: 0.6;
           /* Optional: Add hover/active specific to unselected state */
           /* &:hover { background-color: #7A838F; } */
        }
      }
    }
    
    // 权限设置区域
    .permission-section {
      width: 50%;
      display: flex;
      flex-direction: column;
      
      .permission-form {
        border-radius: 10px;
        background: #3F444D;
        box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset, 4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset, -4px -4px 10px 0px rgba(59, 68, 81, 0.50), 6px 6px 10px 0px rgba(0, 0, 0, 0.50);
        padding: 15px;
        height: calc(100% - 50px);
        overflow-y: auto; /* 保持 form 整体可滚动 */
        
        .permission-search {
          margin-bottom: 5px;
          height: 38px;
          /* 应用 userRole 的搜索框样式 */
          :deep(.el-input__wrapper) {
            background-color: #CCD4DB !important;
            border: none !important;
            border-radius: 8px !important;
            box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
                        2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset !important;
            padding: 0 12px !important;
            
            &.is-focus {
              box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
                          2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset,
                          0 0 0 1px #F8B62D !important; /* 使用项目主色调 F8B62D */
            }
          }
          :deep(.el-input__inner) {
             color: #333333 !important; /* 确保输入文字颜色 */
             &::placeholder {
                color: rgba(0, 0, 0, 0.4) !important; /* 确保 placeholder 颜色 */
             }
          }
        }
        
        .permission-tree-container {
          margin-top: 5px; 
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: #272F38 none; 
          border-radius: 8px; 
          padding: 10px; 
          box-shadow: 4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset, 
                      -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset, 
                      2px 2px 10px 0px rgba(0, 18, 45, 0.35) inset, 
                      -2px -2px 10px 0px rgba(0, 18, 45, 0.35) inset; 
          height: calc(100% - 66px); // 可能需要调整以适应布局
          overflow-y: auto; 
          scrollbar-width: thin; 

          &::-webkit-scrollbar { width: 6px; }
          &::-webkit-scrollbar-thumb { background-color: rgba(255, 255, 255, 0.2); border-radius: 3px; }
          &::-webkit-scrollbar-track { background-color: rgba(0, 0, 0, 0.1); border-radius: 3px; }

          .permission-tree {
             background: transparent;
             :deep(.el-tree-node__content) {
                color: #CCD4DB; // 设置节点内容基础颜色
                &:hover { background-color: rgba(255, 255, 255, 0.05); }
                // 调整选中项背景色，使其更明显
                &.is-current > .el-tree-node__label { color: #F8B62D; } // 仅高亮文字
             }
             :deep(.el-tree-node__label) { color: inherit; } // 继承父级颜色
             :deep(.el-checkbox__inner) { background-color: #CCD4DB; border-color: #888; }
             :deep(.is-checked > .el-tree-node__content) {
                // background-color: rgba(248, 182, 45, 0.1); // 可选：为选中行添加淡黄色背景
             }
             :deep(.el-checkbox.is-checked .el-checkbox__inner) { background-color: #F8B62D; border-color: #F8B62D; }
             :deep(.el-checkbox.is-indeterminate .el-checkbox__inner) { background-color: #F8B62D; border-color: #F8B62D; }
             // 可能需要针对 focus 状态进行样式调整
             :deep(.el-tree-node:focus > .el-tree-node__content) {
                background-color: rgba(255, 255, 255, 0.1); // 示例：获得焦点时背景
             }
          }
        }
      }
    }
  }
}
</style>
