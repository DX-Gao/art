<template>
  <div style="position: relative">
    <el-input
      v-model="localValue"
      placeholder=""
      type="textarea"
      autosize
      clearable
      style="
        font-size: 12px;
        width: 100%;
        text-align: center;
        box-shadow: none !important;
        outline: none;
      "
    />

    <el-select
      v-if="hasConfig"
      v-model="localValue"
      filterable
      allow-create
      default-first-option
      clearable
      :reserve-keyword="false"
      :teleported="true"
      placement="bottom-start"
      style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; opacity: 1"
      @visible-change="handleVisibleChange"
    >
      <el-option v-for="opt in options" :key="opt" :label="opt" :value="opt" />
    </el-select>
  </div>
</template>

<script setup>
import { computed } from "vue"

const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
  valueKey: {
    type: String,
    required: true,
  },
  // 配置映射
  fillerConfig: {
    type: Object,
    required: true,
  },
  // 所有下拉列表数据
  fillerMetal: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(["update:modelValue"])

// 本地双向绑定
const localValue = computed({
  get() {
    return props.item[props.valueKey]
  },
  set(val) {
    props.item[props.valueKey] = val
    emit("update:modelValue", val)
  },
})

// 当前项是否有配置
const hasConfig = computed(() => {
  return !!props.fillerConfig[props.item.name]
})

// 当前对应的 options
const options = computed(() => {
  if (!hasConfig.value) return []
  const listKey = props.fillerConfig[props.item.name].list
  return props.fillerMetal[listKey] || []
})

// 下拉展开时加载数据
const handleVisibleChange = visible => {
  if (!visible) return
  if (!hasConfig.value) return

  const cfg = props.fillerConfig[props.item.name]
  // 把事件抛给父组件去请求接口
  emit("visible-change", cfg.list, cfg.type)
}
</script>
<style scoped lang="scss">
:deep(.el-select) {
  height: auto !important;
  .el-select__wrapper,
  .el-select--default .el-select__wrapper {
    background-color: transparent !important;
    box-shadow: none !important;
  }
  .el-select__suffix {
    display: none;
  }
  .el-select__wrapper.is-hovering .el-select__suffix {
    display: flex;
  }
}
</style>
