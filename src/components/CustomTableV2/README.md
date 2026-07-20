# CustomTableV2 高性能虚拟滚动表格组件

## 功能特性

- ✅ **虚拟滚动**：仅渲染可视区域行，支持大数据量流畅展示
- ✅ **树形结构**：支持嵌套数据的展开/收起
- ✅ **列拖拽排序**：可拖动表头调整列顺序
- ✅ **列宽调整**：拖动列边缘调整宽度
- ✅ **固定列**：支持左右固定列（sticky定位）
- ✅ **排序功能**：点击表头循环切换升序/降序/取消排序
- ✅ **搜索过滤**：每列支持独立搜索框
- ✅ **复选框选择**：支持单选/多选/全选/半选状态
- ✅ **文本溢出提示**：超长内容自动显示tooltip
- ✅ **自定义插槽**：支持列内容自定义渲染
- ✅ **Loading状态**：数据加载时显示遮罩动画
- ✅ **单元格点击事件**：支持精确到单元格的交互

---

## Props 属性

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `loading` | Boolean | `false` | 是否显示加载状态 |
| `loadingText` | String | `'加载中...'` | 加载提示文本 |
| `data` | Array | `[]` | 表格数据源（支持树形结构） |
| `columns` | Array | `[]` | 列配置数组 |
| `rowHeight` | Number | `48` | 每行高度（像素），用于虚拟滚动计算 |
| `showTotalCount` | Number | `15` | 可视区域内显示的行数 |
| `showCheckbox` | Boolean | `false` | 是否显示复选框列 |
| `treeProp` | String | `'name'` | 树形结构的标识字段名 |
| `height` | String/Number | `'720px'` | 表格高度 |

---

## Columns 列配置

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `columnCode` | String | - | 字段名（必填） |
| `columnName` | String | - | 列标题（必填） |
| `columnWidth` | Number | `120` | 列宽（像素） |
| `align` | String | `'left'` | 对齐方式：`'left'` / `'center'` / `'right'` |
| `sortable` | Boolean | `false` | 是否可排序 |
| `searchable` | Boolean | `false` | 是否可搜索 |
| `fixed` | String | - | 固定列：`'left'` / `'right'` / `undefined` |
| `showOverflowTooltip` | Boolean | `false` | 文本溢出时显示 tooltip |
{
columnCode: 'name',
columnName: '名称',
columnWidth: 120,
align: 'center',
sortable: true,
searchable: true,
fixed: 'left',
showOverflowTooltip: true
}
columnCode：数据字段标识，必填，绑定数据、搜索、插槽
columnName：表头展示文字，必填
columnWidth：自定义列宽度
align：文本对齐方式，支持 left /center/right
sortable：是否开启当前列排序功能
searchable：是否开启当前列单独搜索
fixed：列冻结，可选 left 左侧固定 /right 右侧固定
showOverflowTooltip：文本超出宽度时悬浮显示完整内容
javascript const columns = [ { columnCode: 'id', // 字段名（必填） columnName: '编号', // 列标题（必填） columnWidth: 120, // 列宽（可选，默认120） align: 'center', // 对齐方式：'left'/'center'/'right' sortable: true, // 是否可排序 searchable: true, // 是否可搜索 fixed: 'left', // 固定列：'left'/'right'/undefined showOverflowTooltip: true // 是否显示溢出提示 } ]
---

## Events 事件

| 事件名 | 回调参数 | 说明 |
|--------|----------|------|
| `selection-change` | `(selectedRows)` | 选中项变化时触发 |
| `column-order-change` | `(newColumns)` | 列顺序变化时触发 |
| `load-more` | - | 加载更多数据时触发 |
| `sort-change` | `({ columnCode, order })` | 排序变化时触发 |
| `row-click` | `(row, rowIndex)` | 行点击时触发 |
| `cell-click` | `({ row, column, event })` | 单元格点击时触发 |
| `filter-change` | `({ filters })` | 筛选条件变化时触发 |

---

## Slots 插槽

### 自定义列内容
vue <CustomTableV2 :data="tableData" :columns="columns">
<!-- 使用 columnCode 作为插槽名 -->
<template #status="{ row }"> <el-tag :type="row.status === 1 ? 'success' : 'danger'"> {{ row.status === 1 ? '启用' : '禁用' }} </el-tag> </template>
<template #action="{ row }"> <el-button size="small" @click="handleEdit(row)">编辑</el-button> </template> </CustomTableV2>
---

## 使用示例

### 基础用法

vue <template> <CustomTableV2 :data="tableData" :columns="columns" :loading="loading" height="600px" @row-click="handleRowClick" @cell-click="handleCellClick" @sort-change="handleSortChange" /> </template>
<script setup> import { ref } from 'vue' import CustomTableV2 from '@/components/CustomTableV2/index.vue' const loading = ref(false) const tableData = ref([ { id: 1, name: '张三', age: 25, department: '技术部' }, { id: 2, name: '李四', age: 30, department: '市场部' } ]) const columns = ref([ { columnCode: 'id', columnName: '编号', width: 80, sortable: true }, { columnCode: 'name', columnName: '姓名', searchable: true }, { columnCode: 'age', columnName: '年龄', align: 'center' }, { columnCode: 'department', columnName: '部门', fixed: 'right' } ]) const handleRowClick = (row, index) => { console.log('点击行:', row) } const handleCellClick = ({ row, column, event }) => { console.log('点击单元格:', row[column.columnCode]) console.log('列信息:', column) } const handleSortChange = ({ columnCode, order }) => { console.log('排序字段:', columnCode, '方向:', order) } </script>
### 树形数据

<script setup> const treeData = ref([ { id: 1, name: '部门A', children: [ { id: 11, name: '员工1' }, { id: 12, name: '员工2' } ] }, { id: 2, name: '部门B', children: [ { id: 21, name: '员工3' } ] } ]) const columns = ref([ { columnCode: 'name', columnName: '名称', fixed: 'left' } ]) </script>
<CustomTableV2 :data="treeData" :columns="columns" />
### 带复选框和固定列
vue <CustomTableV2 :data="tableData" :columns="columns" :show-checkbox="true" @selection-change="handleSelectionChange" />
<script setup> const handleSelectionChange = (selectedRows) => { console.log('已选中:', selectedRows) } </script>
---

## 注意事项

1. **性能优化**：虚拟滚动依赖 `rowHeight` 准确设置，如需动态行高需自行扩展
2. **树形数据**：子节点需包含 `children` 数组字段
3. **唯一键**：每行数据建议包含 `id` 字段，否则使用对象引用作为key
4. **固定列**：左右固定列会占用额外z-index层级，避免与自定义样式冲突
5. **搜索防抖**：内置300ms防抖，无需额外处理
6. **响应式更新**：`data` 和 `columns` 支持深度监听，修改后自动刷新

---

## 技术实现

- **虚拟滚动**：通过 `translateY` 偏移 + 切片渲染实现
- **树形扁平化**：递归遍历生成一维数组，支持展开/收起状态管理
- **列拖拽**：HTML5 Drag & Drop API
- **列宽调整**：鼠标事件监听 + 动态计算
- **固定列**：CSS `position: sticky` 实现
- **防抖搜索**：Lodash `debounce` 函数

---

## 版本历史

- **v2.0**：新增单元格点击事件、优化虚拟滚动性能
- **v1.0**：初始版本，支持基础表格功能



