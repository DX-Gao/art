<template>
    <div class="right-content">
        <el-form
            ref="noticeRef"
            :model="form"
            v-if="form"
            label-width="118px"
          >
            <el-row>

              <el-col :span="8">
                <el-form-item prop="taskName" label="令号" label-width="80">
                  <el-input
                    v-model="form.taskName"
                    placeholder=""
                    disabled
                    maxlength="20"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item prop="taskName" label="接头号" label-width="80">
                  <el-input
                    v-model="form.taskName"
                    placeholder=""
                    disabled
                    maxlength="20"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item prop="taskName" label="工单" label-width="50">
                  <el-input
                    v-model="form.taskName"
                    placeholder=""
                    disabled
                    maxlength="20"
                  />
                </el-form-item>
              </el-col>





              <el-col :span="24">
                <el-form-item prop="taskName" label="任务名称" label-width="80">
                  <el-input
                    v-model="form.taskName"
                    placeholder=""
                    disabled
                    maxlength="20"
                  />
                </el-form-item>
              </el-col>

              <el-col :span="12">
                <el-form-item prop="weldProcess" label="焊接方法" label-width="80">
                  <el-input
                    v-model="form.weldProcess"
                    placeholder=""
                    disabled
                    maxlength="20"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item prop="taskTypeStr" label="类型" label-width="80">
                  <el-input
                    v-model="form.taskTypeStr"
                    placeholder=""
                    disabled
                    maxlength="20"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item prop="taskStatusStr" label="任务状态" label-width="80">
                  <el-input
                    v-model="form.taskStatusStr"
                    placeholder=""
                    disabled
                    maxlength="20"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item prop="taskNum" label="数量" label-width="80">
                  <el-input
                    v-model="form.taskNum"
                    placeholder=""
                    disabled
                    maxlength="20"
                  />
                </el-form-item>
              </el-col>

              <el-col :span="12">
                <el-form-item prop="wpsNo" label="WPS" label-width="80">
                  <el-input
                    v-model="form.wpsNo"
                    placeholder=""
                    disabled
                    maxlength="20"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item prop="wpsRev" label="版" label-width="80">
                  <el-input
                    v-model="form.wpsRev"
                    placeholder=""
                    disabled
                    maxlength="20"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item prop="pqrNo" label="PQR" label-width="80">
                  <el-input
                    v-model="form.pqrNo"
                    placeholder=""
                    disabled
                    maxlength="20"
                  />
                </el-form-item>
              </el-col>


              <el-col :span="24">
                <el-form-item prop="hcType" label="焊接材料" label-width="80">
                  <el-input
                    v-model="form.hcType"
                    placeholder=""
                    disabled
                    maxlength="20"
                  />
                </el-form-item>
              </el-col>

              <el-col :span="24">
                <el-form-item prop="taskDis" label="任务描述" label-width="80">
                  <el-input
                    v-model="form.taskDis"
                    placeholder=""
                    disabled
                    row="3"
                    type="textarea"
                    maxlength="20"
                  />
                </el-form-item>
              </el-col>

              <el-col :span="24">
                <el-form-item prop="planerRmk" label="计划员说明" label-width="80">
                  <el-input
                    v-model="form.planerRmk"
                    placeholder=""
                    row="3"
                    type="textarea"
                    maxlength="20"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item prop="taskTime" label="生成时间" label-width="80">
                  <el-input
                    v-model="form.taskTime"
                    placeholder=""
                    disabled

                    maxlength="20"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item prop="taskBk" label="备注" label-width="80">
                  <el-input
                    v-model="form.taskBk"
                    placeholder=""

                    row="3"
                    type="textarea"
                    maxlength="20"
                  />
                </el-form-item>
              </el-col>





            </el-row>
          </el-form>
    </div>
</template>

<script setup>
import { ref, computed, onMounted, reactive,defineEmits } from "vue";
import {
  SCHJYW001_G06_get
} from "@/api/SCHJYW002/index.js";
const form = ref(null)

onMounted(()=>{
  getDataList()
})


const getDataList = async()=>{
  let res = await SCHJYW001_G06_get()
  if(res.code==200){
    form.value = res.data[0]
  }

}
</script>
<style lang="scss" scoped>


.right-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      border-radius: 10px;
      background: #3f444d;
      box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
        4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
        -4px -4px 10px 0px rgba(59, 68, 81, 0.5),
        6px 6px 10px 0px rgba(0, 0, 0, 0.5);
      padding: 15px;
      overflow: auto;
      color: #333;
      &::-webkit-scrollbar {
        display: none; /* 隐藏滚动条 */
        width: 0 !important; /* 确保没有滚动条宽度 */
      }

      /* 隐藏 Firefox 浏览器的滚动条 */
      scrollbar-width: none; /* Firefox */

      /* 隐藏 IE/Edge 浏览器的滚动条 */
      -ms-overflow-style: none; /* IE and Edge */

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
      }

      .menu-form {
        flex: 1;
        overflow: auto;
        scrollbar-width: none; /* Firefox */
        -ms-overflow-style: none; /* IE/Edge */
        max-height: calc(100vh - 235px); /* 限制最大高度，防止内容溢出 */

        &::-webkit-scrollbar {
          display: none; /* Chrome/Safari/Opera */
        }

        /* 表单样式，适配右侧面板 */
        :deep(.el-form) {
          padding: 5px;
          height: 100%;
          overflow: hidden;
          display: flex;
          flex-direction: column;

          .el-form-item {
            margin-bottom: 15px;

            .el-form-item__label {
              color: #ffffff;
              font-weight: 500;
              font-size: 13px;
            }

            .el-input__wrapper,
            .el-textarea__wrapper {
              background-color: #fcfefd !important;
              border-radius: 8px !important;
              box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
                4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
              border: none !important;
            }

            .el-input__inner,
            .el-textarea__inner {
              color: #3f444d !important;
            }
          }

          /* 树选择器样式 */
          .el-tree-select {
            width: 100% !important;

            .el-select__wrapper {
              background-color: #fcfefd !important;
              border-radius: 8px !important;
              box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
                4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
              border: none !important;
            }
          }

          /* 单选按钮样式 */
          .el-radio-group {
            .el-radio {
              margin-right: 15px;
              margin-bottom: 8px;

              .el-radio__label {
                color: #ffffff;
                font-size: 13px;
              }

              .el-radio__inner {
                width: 16px !important;
                height: 16px !important;
                border-radius: 4px !important;
                background: #fcfefd !important;
                border-color: transparent !important;
                box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
                  -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
              }

              &.is-checked .el-radio__inner {
                background-color: #00558d !important;
              }
            }
          }

          /* 数字输入框样式 */
          .el-input-number {
            width: 100%;

            .el-input-number__decrease,
            .el-input-number__increase {
              background-color: #fcfefd !important;
              border-color: transparent !important;
              color: #272f38 !important;
              border-radius: 8px !important;
              box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
                -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
            }
          }

          /* 表单操作按钮 */
          .form-actions {
            display: flex;
            justify-content: flex-end;
            margin-top: 20px;
            gap: 10px;
            margin-bottom: 5px;

            .el-button {
              height: 36px;
              font-size: 14px;

              &.el-button--primary {
                background-color: #00558d;
                border-color: #00558d;
                color: #ffffff;
                box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
                  4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset;

                &:hover {
                  background-color: #006bb4;
                }
              }

              &.el-button--default {
                background-color: #3f444d;
                border-color: #3f444d;
                color: #ffffff;
                box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
                  4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset;

                &:hover {
                  background-color: #4a5058;
                }
              }
            }
          }
        }
      }
    }

    :deep(.el-form-item) {
    margin-bottom: 15px;

    .el-form-item__label {
      color: #ffffff;
      font-weight: 500;
      font-size: 13px;
    }

    .el-input__wrapper,
    .el-textarea__wrapper {
      background-color: #fcfefd !important;
      border-radius: 8px !important;
      box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
        4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
      border: none !important;
    }

    .el-input__inner,
    .el-textarea__inner {
      color: #3f444d !important;
    }
  }

  :deep(.el-textarea,) {
    background-color: #fcfefd !important;
    border-radius: 8px !important;
    box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
      4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
    border: none !important;
  }
  :deep(.el-textarea.is-disabled .el-textarea__inner){
    background-color: #fcfefd !important;
  }
</style>
