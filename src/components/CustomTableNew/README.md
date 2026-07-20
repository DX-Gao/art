# CustomTable 自定义表格组件

一个基于Element Plus的自定义表格组件，样式完全匹配UI设计图，支持懒加载替代底部分页。

## 特性

- 完全符合UI设计图的暗色主题风格
  - 表头背景色 `#3F444D`
  - 表头阴影效果：`box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset, 4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset, -4px -4px 10px 0px rgba(59, 68, 81, 0.50), 6px 6px 10px 0px rgba(0, 0, 0, 0.50)`
  - 左上和右上角16px圆角
  - 表头列间分割线
  - 无边框设计
  - 行高和内容对齐与设计图保持一致
- 支持表头列拖动调整顺序
  - 按住表头可拖动排序，拖动时有明显的视觉反馈
  - 拖动操作不会选中文本或影响用户体验
- 懒加载机制，滚动到底部自动加载更多数据
- 支持行高亮、条纹行样式
- 内置查看/更新操作按钮，颜色为设计图中指定的 `#F59A23`
- 支持自定义列配置和插槽

## 表头拖动功能

表格组件支持完全符合UI设计图的列拖动功能：

1. **直接用鼠标按住表头**：表头会显示"可拖动"的鼠标光标
2. **拖动操作**：拖动时会有明显的视觉反馈，被拖动的列会有阴影和半透明效果
3. **目标位置指示**：目标放置位置会显示一条橙色垂直指示线
4. **拖放完成**：放开鼠标后，列会自动移动到新位置
5. **数据同步**：视图更新的同时，会触发 `column-change` 事件，您可以用它来更新数据

```javascript
// 处理列顺序变化示例
const handleColumnChange = (newColumns) => {
  // 更新列配置
  columns.value = newColumns
  
  // 可选：持久化列顺序到localStorage
  localStorage.setItem('tableColumns', JSON.stringify(
    newColumns.map(col => ({ prop: col.prop, label: col.label }))
  ))
}
```

## 使用方法

```vue
<template>
  <custom-table
    :data="tableData"
    :columns="columns"
    :loading="loading"
    :show-selection="true"
    :height="tableHeight"
    @selection-change="handleSelectionChange"
    @view="handleView"
    @edit="handleEdit"
    @load-more="loadMoreData"
    @column-change="handleColumnChange"
    ref="customTableRef"
  />
</template>

<script setup>
import { ref, computed } from 'vue'
import CustomTable from '@/components/CustomTable/index.vue'

// 表格高度，动态计算
const tableHeight = computed(() => {
  return window.innerHeight - 200 + 'px'
})

// 表格列定义
const columns = ref([
  { prop: 'id', label: 'ID', width: '100', align: 'center' },
  { prop: 'name', label: '名称', align: 'left' },
  { prop: 'desc', label: '描述', align: 'left' },
  { prop: 'createTime', label: '创建时间', width: '180', align: 'center' },
  { 
    type: 'action', 
    label: '操作', 
    width: '150', 
    align: 'center',
    showView: true,
    showEdit: true
  }
])

// 表格数据
const tableData = ref([
  {
    id: 1,
    name: '示例数据1',
    desc: '这是一条示例数据',
    createTime: '2023-01-01 12:00:00'
  }
])

// 加载状态
const loading = ref(false)

// 处理表格选择变化
const handleSelectionChange = (selection) => {
  console.log('选中项:', selection)
}

// 处理查看操作
const handleView = (row) => {
  console.log('查看行:', row)
}

// 处理编辑操作
const handleEdit = (row) => {
  console.log('编辑行:', row)
}

// 处理列顺序变化
const handleColumnChange = (newColumns) => {
  columns.value = newColumns
  console.log('列顺序已更新')
  
  // 可选：持久化列顺序
  localStorage.setItem('tableColumns', JSON.stringify(
    newColumns.map(col => ({ prop: col.prop, label: col.label }))
  ))
}

// 懒加载更多数据
const loadMoreData = () => {
  loading.value = true
  // 在此处调用API获取更多数据
  // axios.get('/api/data', { params: { page: currentPage.value } })
  //   .then(res => {
  //     tableData.value = [...tableData.value, ...res.data]
  //     loading.value = false
  //   })
  
  // 模拟API请求
  setTimeout(() => {
    const newData = generateMoreData(5, tableData.value.length)
    tableData.value = [...tableData.value, ...newData]
    loading.value = false
  }, 800)
}
</script>
```

## 属性说明

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|------|
| data | 表格数据 | Array | [] |
| columns | 列配置 | Array | [] |
| loading | 加载状态 | Boolean | false |
| height | 表格高度 | String/Number | '100%' |
| maxHeight | 表格最大高度 | String/Number | undefined |
| showSelection | 是否显示选择列 | Boolean | false |
| highlightCurrentRow | 是否高亮当前行 | Boolean | true |
| lazyLoad | 懒加载函数 | Function | null |
| showLoadingMore | 是否显示加载更多提示 | Boolean | true |
| tableLayout | 表格布局方式 | String | 'fixed' |
| defaultSort | 默认排序规则 | Object | {} |

## 列配置说明

除了基础配置外，还可以设置列对齐方式：

```javascript
{
  prop: 'id',           // 数据属性名
  label: 'ID',          // 列标题
  width: '100',         // 列宽度，注意ID列和日期列推荐固定宽度
  align: 'center',      // 对齐方式：left, center, right
  sortable: true,       // 是否可排序
  fixed: 'left',        // 固定列位置：left, right
  
  // 操作列特有属性
  type: 'action',       // 设置为操作列
  showView: true,       // 显示查看按钮
  showEdit: true,       // 显示编辑按钮
  
  // 自定义插槽
  slot: 'customSlot'    // 自定义插槽名称
}
```

## 其他事项

- **ID列建议居中**：通过设置 `align: 'center'` 可使ID列居中显示
- **日期时间列建议居中**：通过设置 `align: 'center'` 可使日期时间列居中显示
- **操作按钮颜色**：已设置为设计图指定的橙色 `#F59A23`
- **行高固定**：行高已固定为48px，符合设计图要求
- **表头行高**：表头行高固定为50px，符合设计图要求
- **内容垂直居中**：所有单元格内容已设置为垂直居中显示

## 事件说明

| 事件名称 | 说明 | 回调参数 |
|------|------|------|
| selection-change | 选择项变化时触发 | selection: 已选项数组 |
| current-change | 当前行变化时触发 | currentRow, oldCurrentRow |
| view | 点击查看按钮时触发 | row: 当前行数据 |
| edit | 点击编辑按钮时触发 | row: 当前行数据 |
| load-more | 触发加载更多时触发 | - |
| column-change | 列顺序变化时触发 | newColumns: 新的列配置数组 |

## 方法说明

通过ref获取表格实例后，可以使用以下方法：

```javascript
// 获取element表格实例
const elTable = customTableRef.value.getTable()

// 清除表格选择
customTableRef.value.clearSelection()

// 设置当前行
customTableRef.value.setCurrentRow(rowData)
```

## 样式定制

表格组件使用了符合UI设计图的样式，包括：

- 表头背景色为 `#3F444D`
- 表头带有复杂的阴影效果
- 表头左上和右上角带有16px圆角
- 表头列之间有分割线
- 表格行使用暗色背景和条纹效果
- 无边框设计

## 使用示例

完整的使用示例请参考 `src/views/example/custom-table.vue` 或 `src/views/index.vue`。 