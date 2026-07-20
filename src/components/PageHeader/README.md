# PageHeader 组件

这是一个页面顶部的综合性组件，包含图标导航、搜索功能和操作按钮，可以在系统的任何页面使用。

## 功能特性

- 左侧图标导航区，支持图标切换和激活状态
- 中间搜索区域，包含搜索框和按钮
- 右侧操作图标区，支持常见的增删改查操作
- 响应式设计，适应不同屏幕大小
- 符合系统UI设计风格，有统一的深色背景和阴影效果

## 使用方法

### 基本使用

```vue
<template>
  <div class="app-container">
    <page-header 
      @search="handleSearch"
      @reset="handleReset"
      @action="handleAction"
      @icon-click="handleIconClick"
    />
    
    <!-- 页面内容 -->
  </div>
</template>

<script setup>
import PageHeader from '@/components/PageHeader/index.vue'

// 处理左侧图标点击
const handleIconClick = (icon) => {
  console.log('点击图标:', icon)
  // 执行对应的导航或功能切换...
}

// 处理搜索
const handleSearch = (searchValue) => {
  console.log('搜索内容:', searchValue)
  // 执行搜索逻辑...
}

// 处理重置
const handleReset = () => {
  console.log('重置搜索')
  // 执行重置逻辑...
}

// 处理操作按钮
const handleAction = (actionInfo) => {
  const { type, searchValue } = actionInfo
  console.log('操作类型:', type, '搜索内容:', searchValue)
  
  switch (type) {
    case 'add':
      // 处理新增
      break
    case 'edit':
      // 处理修改
      break
    case 'delete':
      // 处理删除
      break
    // ...更多操作
  }
}
</script>
```

### 自定义配置

```vue
<template>
  <div class="app-container">
    <page-header 
      :default-active-icon="'folder'"
      :show-reset="true"
      :show-add="true"
      :show-edit="true"
      :show-delete="true"
      :show-import="true" 
      :show-export="true"
      :show-print="false"
      :has-selected="!!selectedRow"
      @search="handleSearch"
      @reset="handleReset"
      @action="handleAction"
      @icon-click="handleIconClick"
    >
      <!-- 自定义额外按钮 -->
      <template #extra-buttons>
        <div class="icon-item" @click="handleCustomAction">
          <el-icon><refresh /></el-icon>
        </div>
      </template>
    </page-header>
    
    <!-- 页面内容 -->
  </div>
</template>

<script setup>
import PageHeader from '@/components/PageHeader/index.vue'
import { Refresh } from '@element-plus/icons-vue'
import { ref } from 'vue'

const selectedRow = ref(null)

// 处理搜索、重置和操作的函数...

const handleCustomAction = () => {
  // 处理自定义按钮点击
}

const handleIconClick = (icon) => {
  // 处理左侧图标点击
}
</script>
```

## 组件属性

| 属性名 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| searchPlaceholder | String | '请输入搜索内容' | 搜索框占位文本 |
| showReset | Boolean | true | 是否显示重置按钮 |
| showAdd | Boolean | true | 是否显示新增按钮 |
| showEdit | Boolean | true | 是否显示修改按钮 |
| showDelete | Boolean | true | 是否显示删除按钮 |
| showImport | Boolean | false | 是否显示导入按钮 |
| showExport | Boolean | false | 是否显示导出按钮 |
| showPrint | Boolean | false | 是否显示打印按钮 |
| hasSelected | Boolean | false | 是否有选中项(控制修改/删除按钮是否可用) |
| defaultActiveIcon | String | 'home' | 默认激活的左侧图标名称 |

## 组件事件

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| search | searchValue | 搜索事件，参数为搜索内容 |
| reset | - | 重置事件 |
| clear | - | 清空搜索框事件 |
| action | { type, searchValue } | 操作按钮事件，参数为操作类型和搜索内容 |
| icon-click | iconName | 左侧图标点击事件，参数为图标名称 |

## 组件插槽

| 插槽名 | 说明 |
| --- | --- |
| extra-buttons | 额外的自定义按钮 | 