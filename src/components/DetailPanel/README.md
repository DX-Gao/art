# DetailPanel 详情面板组件

一个基于Element Plus的详情面板组件，用于展示和编辑表单数据，支持自适应宽度和自定义内容。

## 特性

- 支持表单数据的展示和编辑
- 自适应宽度，适合各种布局场景
- 内置加载状态和表单验证
- 支持多种表单控件类型（输入框、下拉框、文本域等）
- 支持自定义内容和操作按钮
- 提供完整的表单验证和事件处理

## 基本用法

### 基础表单模式

```vue
<template>
  <DetailPanel
    title="基本信息"
    :form-model="form"
    :form-rules="rules"
    :fields="fields"
    @save="handleSave"
  />
</template>

<script setup>
import { reactive } from 'vue'
import DetailPanel from '@/components/DetailPanel/index.vue'

const form = reactive({
  name: '',
  type: '',
  remark: ''
})

const rules = {
  name: [
    { required: true, message: '请输入名称', trigger: 'blur' }
  ],
  type: [
    { required: true, message: '请选择类型', trigger: 'change' }
  ]
}

const fields = [
  {
    label: '名称',
    prop: 'name',
    type: 'input',
    placeholder: '请输入名称'
  },
  {
    label: '类型',
    prop: 'type',
    type: 'select',
    placeholder: '请选择类型',
    options: [
      { label: '类型一', value: '1' },
      { label: '类型二', value: '2' }
    ]
  },
  {
    label: '备注',
    prop: 'remark',
    type: 'textarea',
    rows: 4
  }
]

const handleSave = () => {
  console.log('保存表单', form)
}
</script>
```

### 自定义内容模式

```vue
<template>
  <DetailPanel title="自定义内容">
    <div class="custom-content">
      <!-- 自定义内容 -->
      <div class="info-item">
        <div class="info-label">用户名:</div>
        <div class="info-value">admin</div>
      </div>
    </div>
    
    <!-- 自定义操作按钮 -->
    <template #actions>
      <div class="detail-actions">
        <el-button @click="handleRefresh">刷新</el-button>
      </div>
    </template>
  </DetailPanel>
</template>
```

## 参数说明

### Props

| 参数名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| title | String | '详细信息' | 面板标题 |
| placeholder | String | '暂无数据' | 占位提示文本 |
| loading | Boolean | false | 加载状态 |
| saveLoading | Boolean | false | 保存按钮加载状态 |
| formModel | Object | {} | 表单数据模型 |
| formRules | Object | {} | 表单验证规则 |
| fields | Array | [] | 表单字段配置 |
| showActionButtons | Boolean | true | 是否显示操作按钮 |
| showCancelButton | Boolean | true | 是否显示取消按钮 |
| width | String/Number | '100%' | 面板宽度，支持具体数值或百分比 |

### Events

| 事件名 | 说明 | 参数 |
|--------|------|------|
| save | 点击保存按钮且验证通过时触发 | - |
| cancel | 点击取消按钮时触发 | - |
| validate-error | 表单验证失败时触发 | - |

### 方法

| 方法名 | 说明 | 参数 |
|--------|------|------|
| validate | 验证表单 | - |
| resetFields | 重置表单 | - |
| clearValidate | 清除表单验证 | (props?: string \| string[]) |

### 字段配置项

`fields` 数组中的每个字段对象支持以下属性：

| 属性名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| label | String | 是 | 字段标签 |
| prop | String | 是 | 表单模型中的属性名 |
| type | String | 否 | 字段类型：'input'(默认)、'textarea'、'select'、'number'、'date' |
| placeholder | String | 否 | 输入框占位文本 |
| rows | Number | 否 | 文本域行数，默认3行 |
| options | Array | 否 | select类型的选项数组 |
| valueKey | String | 否 | select选项的值字段，默认'value' |
| labelKey | String | 否 | select选项的标签字段，默认'label' |
| min | Number | 否 | number类型的最小值 |
| max | Number | 否 | number类型的最大值 |
| step | Number | 否 | number类型的步长，默认1 |
| precision | Number | 否 | number类型的精度 |
| dateType | String | 否 | date类型的日期选择器类型，默认'date' |

### 插槽

| 插槽名 | 说明 |
|--------|------|
| default | 主内容区域，默认为表单 |
| actions | 操作按钮区域 |

## 样式定制

组件使用SCSS编写样式，可以通过以下CSS变量进行定制：

```scss
.detail-panel {
  // 自定义样式
}
``` 