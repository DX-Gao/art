<template>
  <div class="detail-panel" :style="panelStyle">
    <!-- 面板标题 -->
    <div class="panel-title-container">
      <h3 class="panel-title">{{ title }}</h3>
    </div>
    <div class="right-content">
      <div v-if="!formModel && !$slots.default" class="info-placeholder">
        {{ placeholder }}
      </div>
      <div v-else class="panel-detail">
        <div v-if="loading" class="loading-indicator">
          加载中...
        </div>
        <div v-else class="detail-content">
          <!-- 默认插槽 - 允许自定义内容 -->
          <slot>
            <!-- 默认表单 -->
            <el-form :model="formModel" :rules="formRules" ref="formRef" class="edit-form">
              <template v-for="(field, index) in fields" :key="index">
                <div class="detail-section">
                  <div class="section-title">{{ field.label }}：</div>
                  <div class="section-value">
                    <el-form-item :prop="field.prop">
                      <!-- 根据字段类型渲染不同的表单组件 -->
                      <!-- 输入框 -->
                      <el-input 
                        v-if="field.type === 'input'" 
                        v-model="formModel[field.prop]" 
                        :placeholder="field.placeholder || '请输入' + field.label" 
                      />
                      
                      <!-- 文本域 -->
                      <el-input 
                        v-else-if="field.type === 'textarea'" 
                        v-model="formModel[field.prop]" 
                        type="textarea" 
                        :rows="field.rows || 3"
                        :placeholder="field.placeholder || '请输入' + field.label" 
                      />
                      
                      <!-- 下拉选择框 -->
                      <el-select 
                        v-else-if="field.type === 'select'" 
                        v-model="formModel[field.prop]" 
                        :placeholder="field.placeholder || '请选择' + field.label"
                        filterable
                      >
                        <el-option 
                          v-for="option in field.options" 
                          :key="option[field.valueKey || 'value']" 
                          :label="option[field.labelKey || 'label']" 
                          :value="option[field.valueKey || 'value']" 
                        />
                      </el-select>
                      
                      <!-- 数字输入框 -->
                      <el-input-number 
                        v-else-if="field.type === 'number'" 
                        v-model="formModel[field.prop]" 
                        :min="field.min" 
                        :max="field.max" 
                        :step="field.step || 1"
                        :precision="field.precision"
                        :placeholder="field.placeholder || '请输入' + field.label"
                        style="width: 100%"
                      />
                      
                      <!-- 日期选择器 -->
                      <el-date-picker 
                        v-else-if="field.type === 'date'" 
                        v-model="formModel[field.prop]" 
                        :type="field.dateType || 'date'" 
                        :placeholder="field.placeholder || '请选择' + field.label"
                        style="width: 100%"
                      />
                      
                      <!-- 默认为输入框 -->
                      <el-input 
                        v-else 
                        v-model="formModel[field.prop]" 
                        :placeholder="field.placeholder || '请输入' + field.label" 
                      />
                    </el-form-item>
                  </div>
                </div>
              </template>
              
              <!-- 操作按钮插槽 -->
              <slot name="actions">
                <div class="detail-actions" v-if="showActionButtons">
                  <el-button 
                    class="save-btn" 
                    :loading="saveLoading" 
                    @click="handleSave"
                  >
                    保存
                  </el-button>
                  <el-button 
                    v-if="showCancelButton" 
                    @click="handleCancel"
                  >
                    取消
                  </el-button>
                </div>
              </slot>
            </el-form>
          </slot>
        </div>
      </div>
    </div>
    
    <!-- 栅栏控制图标 -->
    <div class="grid-control-icon" :class="{'active': showPanel}" @click="togglePanel">
      <img src="@/assets/images/rightpanel.png" alt="控制面板" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  // 面板标题
  title: {
    type: String,
    default: '详细信息'
  },
  // 占位提示文本
  placeholder: {
    type: String,
    default: '暂无数据'
  },
  // 加载状态
  loading: {
    type: Boolean,
    default: false
  },
  // 保存按钮加载状态
  saveLoading: {
    type: Boolean,
    default: false
  },
  // 表单数据模型
  formModel: {
    type: Object,
    default: () => ({})
  },
  // 表单验证规则
  formRules: {
    type: Object,
    default: () => ({})
  },
  // 表单字段配置
  fields: {
    type: Array,
    default: () => []
  },
  // 是否显示操作按钮
  showActionButtons: {
    type: Boolean,
    default: true
  },
  // 是否显示取消按钮
  showCancelButton: {
    type: Boolean,
    default: true
  },
  // 面板宽度，支持具体数值或百分比
  width: {
    type: [String, Number],
    default: '100%'
  },
  // 是否显示面板
  showPanel: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['save', 'cancel', 'validate-error', 'toggle'])

// 表单ref
const formRef = ref(null)

// 面板样式计算属性
const panelStyle = computed(() => {
  const width = typeof props.width === 'number' ? `${props.width}px` : props.width
  return { width }
})

// 保存处理函数
const handleSave = () => {
  if (!formRef.value) {
    emit('save')
    return
  }
  
  formRef.value.validate((valid) => {
    if (valid) {
      emit('save')
    } else {
      emit('validate-error')
    }
  })
}

// 取消处理函数
const handleCancel = () => {
  emit('cancel')
}

// 切换面板处理函数
const togglePanel = () => {
  emit('toggle')
}

// 暴露方法
defineExpose({
  // 用于外部调用表单验证
  validate: () => {
    if (!formRef.value) return Promise.resolve(true)
    return new Promise((resolve) => {
      formRef.value.validate((valid) => {
        resolve(valid)
      })
    })
  },
  // 重置表单
  resetFields: () => {
    formRef.value?.resetFields()
  },
  // 清除表单验证
  clearValidate: (props) => {
    formRef.value?.clearValidate(props)
  }
})
</script>

<style lang="scss" scoped>
.detail-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
  position: relative;
  
  .panel-title-container {
    display: flex;
    margin-bottom: 10px;
  }
  
  .panel-title {
    display: flex;
    min-width: 100px;
    max-width: fit-content;
    height: 35px;
    padding: 10px 16px;
    justify-content: center;
    align-items: center;
    border-radius: 8px;
    background: #469CD5;
    box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.80) inset, -2px -2px 10px 0px rgba(225, 246, 255, 0.30) inset;
    color: #272F38;
    margin: 0;
    font-size: 14px;
    line-height: 35px;
    white-space: nowrap;
  }
  
  .right-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    border-radius: 10px;
    background: #3F444D;
    box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset, 4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset, -4px -4px 10px 0px rgba(59, 68, 81, 0.50), 6px 6px 10px 0px rgba(0, 0, 0, 0.50);
    padding: 15px;
    overflow: hidden;
    
    .info-placeholder {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      color: rgba(255, 255, 255, 0.5);
      font-size: 14px;
      text-align: center;
      padding: 20px;
      background-color: rgba(0, 0, 0, 0.1);
      border-radius: 8px;
      overflow: auto;
    }
    
    .panel-detail {
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow: auto;
      scrollbar-width: none; /* Firefox */
      -ms-overflow-style: none; /* IE/Edge */
      
      &::-webkit-scrollbar {
        display: none; /* Chrome/Safari/Opera */
      }
      
      .loading-indicator {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        color: rgba(255, 255, 255, 0.7);
      }
      
      .detail-content {
        padding: 10px;
        overflow-y: auto;
        scrollbar-width: none;
        -ms-overflow-style: none;
        
        &::-webkit-scrollbar {
          display: none;
        }
        
        .detail-section {
          margin-bottom: 20px;
          display: flex;
          flex-direction: column;
          
          .section-title {
            color: rgba(255, 255, 255, 0.8);
            font-size: 16px;
            font-weight: 500;
            margin-bottom: 8px;
            display: block;
            width: 100%;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            padding-bottom: 4px;
          }
          
          .section-value {
            color: #F4F4F4;
            font-size: 14px;
            border-radius: 4px;
            padding: 8px 10px;
            min-height: 36px;
            word-break: break-all;
            
            /* 编辑模式样式 */
            :deep(.el-form-item) {
              margin-bottom: 0;
              
              .el-form-item__content {
                margin-left: 0 !important;
              }
              
              /* 输入框和文本域样式 */
              .el-input__wrapper, .el-textarea__wrapper {
                display: flex;
                padding: 4px !important;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                border-radius: 8px !important;
                background: #272F38 !important;
                box-shadow: 4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset, 
                            -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset, 
                            2px 2px 10px 0px rgba(0, 18, 45, 0.35) inset, 
                            -2px -2px 10px 0px rgba(0, 18, 45, 0.35) inset !important;
                border: none !important;
              }
              
              /* 输入框内部元素 */
              .el-input:not(.el-select .el-input) .el-input__inner,
              .el-textarea .el-textarea__inner {
                border-radius: 8px !important;
                background: #FCFEFD !important;
                box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75), 4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
                color: #333333 !important;
                height: 36px !important;
                font-size: 14px !important;
                padding: 0 12px !important;
              }
              
              /* 文本域特殊样式 */
              .el-textarea .el-textarea__inner {
                min-height: 100px !important;
                resize: none !important;
                padding: 10px 12px !important;
              }
              
              /* 数字输入框样式 */
              .el-input-number {
                width: 100% !important;
              }
              
              /* 下拉选择框样式 */
              .el-select {
                width: 100%;
                
                .el-select__wrapper {
                  background-color: #FCFEFD !important;
                  box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
                             2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset !important;
                }

                .el-input__wrapper {
                  background-color: #FCFEFD !important;
                  border: none !important;
                  border-radius: 8px !important;
                  box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
                             2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset !important;
                  padding: 0 12px !important;
                  display: block !important;
                  flex-direction: initial !important;
                  justify-content: initial !important;
                  align-items: initial !important;
                }
                
                .el-select__inner {
                  background: #FCFEFD !important;
                  box-shadow: none !important;
                }
              }
            }
          }
        }
        
        /* 编辑按钮区域 */
        .detail-actions {
          display: flex;
          justify-content: flex-end;
          margin-top: 20px;
          gap: 10px;
          
          .el-button {
            height: 36px;
            font-size: 14px;
            border-radius: 8px;
          }
          
          .save-btn {
            background-color: #FEBF3B;
            border-color: transparent;
            color: #333333;
            box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset, 
                        4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset;
            
            &:hover {
              background-color: #ffc954;
            }
            
            &:active {
              background-color: #e5a82c;
              box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.15) inset, 
                          4px -4px 4px 0px rgba(0, 0, 0, 0.35) inset;
            }
            
            &.is-loading {
              background-color: #e5a82c;
              opacity: 0.8;
            }
          }
        }
      }
    }
  }
  
  // 栅栏控制图标
  .grid-control-icon {
    position: absolute;
    left: -45px;
    top: 50%;
    transform: translateY(-50%);
    width: 36px;
    // height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 9999;
    transition: all 0.3s ease;
    
    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
    
    &:hover {
      transform: translateY(-50%) scale(1.05);
    }
  }
}

:deep(.el-select-dropdown) {
  background-color: #3F444D !important;
  border: 1px solid rgba(255, 255, 255, 0.1) !important;
  border-radius: 8px !important;
  
  .el-select-dropdown__item {
    color: rgba(255, 255, 255, 0.8) !important;
    
    &.hover, &:hover {
      background-color: rgba(254, 191, 59, 0.2) !important;
    }
    
    &.selected {
      background-color: rgba(254, 191, 59, 0.3) !important;
      color: #FEBF3B !important;
    }
  }
}

:deep(.el-input-number) {
  width: 100% !important;
  
  .el-input-number__decrease,
  .el-input-number__increase {
    background-color: rgba(0, 0, 0, 0.2) !important;
    color: #F4F4F4 !important;
    border: none !important;
    
    &:hover {
      background-color: rgba(254, 191, 59, 0.2) !important;
      color: #FEBF3B !important;
    }
  }
}
</style> 