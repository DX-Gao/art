<template>
  <div class="table-wrapper common-scroll page-container">
    <div class="form-container">
      <div class="form-title">内 部 联 络 单</div>

      <table>
        <colgroup>
          <col class="label-col" />
          <col class="value-col" />
          <col class="label-col" />
          <col class="value-col" />
        </colgroup>
        <!-- 基本信息 -->
        <tr>
          <th>发文单位</th>
          <td>
            <span class="inputSize">{{ form.senderUnit }}</span>
            <!-- <el-input
              v-model="form.senderUnit"
              class="common-cell-input"
              placeholder=""
            /> -->
          </td>
          <th>收文单位</th>
          <td>
            <span class="inputSize">{{ form.receiverUnit }}</span>
            <!-- <el-input
              v-model="form.receiverUnit"
              class="common-cell-input"
              placeholder=""
            /> -->
          </td>
        </tr>
        <tr>
          <th>工作令号</th>
          <td>
            <span class="inputSize">{{ form.LH }}</span>
            <!-- <el-input
              v-model="form.senderUnit"
              class="common-cell-input"
              placeholder=""
            /> -->
          </td>
          <th>焊缝号</th>
          <td>
            <span class="inputSize">{{ form.hfNo }}</span>
            <!-- <el-input
              v-model="form.receiverUnit"
              class="common-cell-input"
              placeholder=""
            /> -->
          </td>
        </tr>
        <tr>
          <th>发文人/日期</th>
          <td>
            <span class="inputSize">{{ form.senderInfo }}</span>
            <span class="inputSize" v-if="form.senderDate">/{{ form.senderDate }}</span>
          </td>
          <th>接收人/日期</th>
          <td>
            <span class="inputSize">{{ form.receiverInfo }}</span>
            <!-- <span class="inputSize" v-if="form.receiverInfo">/{{ form.receiverDate }}</span> -->
            <!-- <el-input
              v-model="form.receiverInfo"
              class="common-cell-input"
              placeholder=""
            /> -->
          </td>
        </tr>
        <tr>
          <th>主 题</th>
          <td colspan="3">
            <span class="inputSize">{{ form.subject }}</span>
            <!-- <el-input v-model="form.subject" class="common-cell-input" placeholder="" /> -->
          </td>
        </tr>

        <!-- 内容概述 -->
        <tr>
          <th>内容概述</th>
          <td colspan="3" class="textarea">
            <el-input
              v-model="form.content"
              type="textarea"
              :rows="4"
              class="common-textarea"
              style="box-shadow: none !important"
              placeholder="请输入内容概述"
            />
          </td>
        </tr>

        <!-- 返修工艺 -->
        <tr class="opinion-box">
          <th>返修工艺</th>
          <td colspan="3" class="highlight-box">
            <el-input
              v-model="form.rework"
              type="textarea"
              :rows="4"
              class="common-textarea"
              style="box-shadow: none !important"
              placeholder="请输入返修工艺"

            />
          </td>
        </tr>

        <tr class="opinion-box">
          <td colspan="4" class="highlight-box2">
            <div class="remark-grid">
              <div class="remark-row">
                <div class="remark-label">返工WPS</div>
                <div class="remark-value full-width">
                  <el-select
                    v-model="form.reworkWPS"
                    placeholder="请选择返修工艺"

                    @change="handleReworkWpsChange"
                  >
                    <el-option
                      v-for="item in replyOptions"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    />
                  </el-select>
                </div>
              </div>

              <div class="remark-row">
                <div class="remark-label">焊材定额</div>
                <div class="remark-value">


                  <el-input
                        v-model="form.quota"
                        class="common-cell-input"
                        placeholder="请输入焊材定额"
                      />
                  <!-- <div class="quota-grid">
                    <template
                      v-for="(item, index) in form.quotaList"
                      :key="item.id || index"
                    >
                      <div class="quota-cell">
                        <el-button
                          :icon="Delete"
                          class="quota-delete-button"
                          link
                          type="danger"
                          aria-label="删除该焊材定额"
                          @click="handleRemoveQuota(index)"
                        />
                        {{ item.weldingMethod }}
                      </div>
                      <div class="quota-cell">
                        {{ item.weldingMaterial }}
                      </div>
                      <div class="quota-cell">
                        <el-input
                          v-model="item.quota"
                          class="common-cell-input"
                          placeholder="请输入定额"
                        />
                      </div>
                    </template>
                  </div> -->
                </div>
              </div>

              <div class="remark-row">
                <div class="remark-label">推荐资质</div>
                <div class="remark-value">
                  <el-input
                        v-model="form.qualification"
                        class="common-cell-input"
                        placeholder="请输入无损检测"
                      />

                  <!-- <div class="recom-grid">
                    <template v-for="(item, index) in form.methodList" :key="index">
                      <div class="quota-cell">
                        {{ item.method }}
                      </div>
                      <div class="quota-cell">
                        {{ item.qualification }}
                      </div>
                    </template>
                  </div> -->
                </div>
              </div>

              <div class="remark-row">
                <div class="remark-label">无损检测</div>
                <div class="remark-value">
                  <div class="">
                    <div class="">
                      <el-input
                        v-model="form.losslessDetection"
                        class="common-cell-input"
                        placeholder="请输入无损检测"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </td>
        </tr>

        <tr>
          <td colspan="4" class="reply-td">
            <div class="reply-box">
              <div class="reply-left">
                <span>检查确认：</span>
                <el-input
                  v-model="form.checkConfirm"
                  type="textarea"
                  :rows="3"
                  style="box-shadow: none !important; border: none !important"
                  class="common-textarea"
                  placeholder="请输入检查确认内容"
                />
              </div>
              <div class="reply-right">
                <div class="user-info">
                  <span style="display: inline-block; width: 160px">检查人/日期：</span>
                  <el-input
                    class="common-cell-input"
                    v-model="form.userDate"
                    placeholder="请输入"
                  />
                </div>
              </div>
            </div>
          </td>
        </tr>

        <!-- 完成信息 -->
        <!-- <tr>
          <td colspan="3">
            <div class="flex-row">
              <div>
                <div>{{ form.finishTime }}</div>
                <div class="tip-text">{{ form.welderName }}</div>
                <div class="tip-text">{{ form.status }}</div>
                <div class="tip-text">施焊记录</div>
              </div>
              <div>
                <div>完成时限：<input v-model="form.deadline" class="input-text" style="width: 150px" /></div>
              </div>
            </div>
          </td>
        </tr> -->

        <!-- 检查人 -->
        <!-- <tr>
          <th>检查人/日期</th>
          <td colspan="3">
            <div class="flex-row">
              <div>{{ form.checkTime }} &nbsp;&nbsp; {{ form.checkerName }} &nbsp;&nbsp; 检验结果：{{ form.checkResult }}。</div>
              <div>{{ form.checkerInfo }}</div>
            </div>
          </td>
        </tr> -->
      </table>
    </div>

    <div class="btn-area">
      <el-button type="primary" class="onbutton" @click="handleSave('save')">保存</el-button>
      <el-button
      v-if="chkStatus==1"
        v-show="canSubmit"
        type="primary"
        @click="handleSave('submit')"
        class="onbutton"
        >受理</el-button
      >
      <el-button
      v-if="chkStatus==2"
        v-show="canCancelSubmit"
        type="primary"
        class="onbutton"
        @click="handleCancelSubmit"
        >取消受理</el-button
      >
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue"
import { ElMessage } from "element-plus"
import { Delete } from "@element-plus/icons-vue"
import {
  GYHJXM009_G07_post,
  GYHJXM009_G08_post,
  GYHJXM009_G09_post,
  // GCJYW2005_G06,
  GYHJXM009_G11_get,
} from "@/api/GYHJXM009"
import useUserStore from "@/store/modules/user"
const userStore = useUserStore()
const props = defineProps({

  chkStatus: {
    type: String,
    default: "",
  },
})
const emit = defineEmits(["handleupdate"])

const detailes = ref(null)

// 返工 WPS 下拉及其关联的定额、资质数据
const replyOptions = ref([])

// 当前记录是否允许提交
const canSubmit = ref(false)
// 当前记录是否允许取消提交，字段名遵循后端接口定义
const canCancelSubmit = ref(false)

// 表单数据（双向绑定）
const form = ref({
  senderUnit: "", // 发文单位
  receiverUnit: "", // 收文单位
  senderInfo: "", // 发文人/日期
  receiverInfo: "", //收文人/日期
  subject: "", // 主题
  content: "", // 内容
  rework: "", // 返修工艺
  reworkWPS: "", // 返工WPS
  quotaList: [
    //焊材定额
    {
      weldingMethod: "", //焊接方法
      weldingMaterial: "", // 焊材
      quota: "", // 定额(KG)
    },
    {
      weldingMethod: "", // 焊接方法
      weldingMaterial: "", // 焊材
      quota: "", // 定额(KG)
    },
  ],
  methodList: [
    // 推荐资质
    {
      method: "", // 焊接方法
      qualification: "", // 推荐资质
    },
    {
      method: "", // 焊接方法
      qualification: "", // 推荐资质
    },
  ],
  quota:'',
  qualification:"",
  losslessDetection: "", // 无损检测
  checkConfirm: "", // 检查确认
  userDate: "", // 检查人/日期
})

// 获取返工 WPS 下拉数据，供选择后回填关联信息
const getReworkWpsOptions = async detailData => {
  const res = await GYHJXM009_G11_get({
    LH: detailData?.LH,
    hfNo: detailData?.hfNo,
    ncrNo: detailData?.ncrNo,
    userId: userStore.id,
  })
  if (res.code === 200) {
    replyOptions.value = res.data || []
  } else {
    ElMessage.error(res.msg)
  }
}

// 按选中的返工 WPS 回填焊材和推荐资质，定额由用户根据实际情况填写
const handleReworkWpsChange = value => {
  const selectedWps = replyOptions.value.find(item => item.value === value)
  if (!selectedWps) return

  form.value.quotaList = (selectedWps.quotaList || []).map(item => ({
    weldingMethod: item.weldingMethod,
    weldingMaterial: item.weldingMaterial,
    quota: "",
  }))
  form.value.methodList = (selectedWps.methodList || []).map(item => ({
    ...item,
  }))
}

// 删除用户不需要的焊材定额行
const handleRemoveQuota = index => {
  form.value.quotaList.splice(index, 1)
}

// 接收父组件获取的详情数据并回显到过程检表单
const setFormData = async (row, detailData) => {
  detailes.value = detailData || {}
  canSubmit.value = row?.canSubmit === true
  canCancelSubmit.value = row?.canCancelSubmit === true
  form.value = detailData || {}

  // 详情回显后由过程检组件加载返工 WPS 下拉选项
  // await getReworkWpsOptions(detailData)
}

// 保存事件
const handleSave = async type => {
  let params = {
    LH: detailes.value.LH,
    hfNo: detailes.value.hfNo,
    ncrNo: detailes.value.ncrNo,
    userId: userStore.id, // 用户id
    formData: form.value,
  }
  let apiURL = type === "submit" ? GYHJXM009_G08_post : GYHJXM009_G07_post
  let res = await apiURL(params)
  if (res.code == 200) {
    let rowData = res.data
    ElMessage.success(res.msg)
    emit("handleupdate", rowData)

    // 在这里写接口提交逻辑
  } else {
    ElMessage.error(res.msg)
  }
}
const handleCancelSubmit = async () => {
  let params = {
    LH: detailes.value.LH,
    hfNo: detailes.value.hfNo,
    hfver: detailes.value.hfver || "",
    ncrNo: detailes.value.ncrNo,
    userId: userStore.id, // 用户id
    companyId: userStore.companyId, // 公司id
    deptId: userStore.deptId, // 部门id
  }

  let res = await GYHJXM009_G09_post(params)
  if (res.code == 200) {
    let rowData = res.data
    ElMessage.success(res.msg)
    emit("handleupdate", rowData)

    // 在这里写接口提交逻辑
  } else {
    ElMessage.error(res.msg)
  }
}

defineExpose({
  setFormData,
})
</script>

<style scoped lang="scss">
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: "Microsoft YaHei", sans-serif;
}
.page-container {
  padding: 20px;
  background-color: #f5f5f5;
}
.form-container {
  max-width: 900px;
  margin: 0 auto;
  background: #fff;
  border: 2px solid #333;
  border-radius: 4px;
  padding: 20px;
}
.form-title {
  text-align: center;
  font-size: 22px;
  font-weight: bold;
  margin-bottom: 20px;
  letter-spacing: 4px;
}
table {
  width: 100%;
  border-collapse: collapse;
  /* margin-bottom: 20px; */
}

.label-col {
  width: 18%;
}

.value-col {
  width: 32%;
}

table th,
table td {
  border: 1px solid #333;
  padding: 10px;
  font-size: 16px;
  vertical-align: middle;
}
table th {
  /* background-color: #f0f0f0; */
  text-align: right;
  width: 18%;
  font-weight: bold;
}
.input-text {
  width: 100%;
  border: none;
  outline: none;
  font-size: 16px;
  padding: 4px;
}
.input-text:focus {
  /* border-bottom: 1px solid #007bff; */
}
.textarea-large {
  width: 100%;
  min-height: 120px;
  border: none;
  outline: none;
  resize: vertical;
  font-size: 16px;
  padding: 4px;
}
.textarea-large:focus {
  /* border: 1px solid #007bff; */
}
.flex-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.highlight-box2 {
  padding: 0;
}

.remark-grid {
  width: 100%;
}

.remark-row {
  display: grid;
  grid-template-columns: 18% minmax(0, 1fr);
  min-height: 38px;
}

.remark-row + .remark-row {
  border-top: 1px solid #333;
}

.remark-label {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 6px 10px;
  border-right: 1px solid #333;
  font-size: 16px;
  font-weight: 700;
  white-space: nowrap;
}

.remark-value {
  min-width: 0;
}

.remark-wps-value,
.lossless-value {
  display: flex;
  align-items: center;
  padding: 2px 8px;
}

.remark-wps-select {
  width: 240px;
}

.quota-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.recom-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.quota-cell {
  position: relative;
  .quota-delete-button {
    position: absolute;
    top: 50%;
    left: 8px;
    transform: translateY(-50%);
  }
}

.quota-cell,
.qualification-cell {
  display: flex;
  min-height: 38px;
  align-items: center;
  justify-content: center;
  padding: 4px 8px;
  border-right: 1px solid #333;
  border-bottom: 1px solid #333;
  color: #333;
  font-size: 14px;
}

.quota-grid .quota-cell:nth-child(3n) {
  border-right: 0;
}

.quota-grid .quota-cell:nth-last-child(-n + 3) {
  border-bottom: 0;
}

.recom-grid .quota-cell:nth-child(2n) {
  border-right: 0;
}

.recom-grid .quota-cell:nth-last-child(-n + 2) {
  border-bottom: 0;
}

.quota-head,
.qualification-method {
  background: #fafafa;
}

.qualification-grid {
  display: grid;
  grid-template-columns: minmax(120px, 1fr) minmax(0, 2fr);
}
.opinion-box {
  /* border: 2px solid #0099ff !important;
  background-color: #f0f8ff; */
}
.tip-text {
  /* color: #ff4444; */
  font-size: 14px;
  margin-top: 8px;
}
.submit-btn {
  padding: 8px 24px;
  /* background: #007bff; */
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
}
.submit-btn:hover {
  /* background: #0069d9; */
}

:deep(.el-select__wrapper) {
  box-shadow: none !important;
}

.opinionClass_list {
  width: 100%;

  display: flex;
}

.opinionClass_list_date {
  display: flex;
  align-items: center;
}

.right_date {
  display: flex;
  justify-content: right;
}

/* 输入框统一样式 */
:deep(.common-cell-input .el-input__wrapper),
:deep(.full-width .el-input__wrapper),
:deep(.full-width .el-select__wrapper) {
  box-shadow: none !important;
  border-radius: 4px;
  border: none !important;
  --el-input-text-color: #333;
  color: #333 !important;
}

:deep(.common-cell-input .el-input__inner) {
  color: #333 !important;
  -webkit-text-fill-color: #333 !important;
}

:deep(.common-cell-input .el-input__inner::placeholder) {
  color: #606266 !important;
  -webkit-text-fill-color: #606266 !important;
}

:deep(.full-width) {
  width: 100% !important;
}

/* 回复意见 */

.reply-td {
  padding: 12px !important;
}

.reply-box {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.reply-left {
  width: 100%;
}

.reply-left span {
  font-weight: 500;
  margin-bottom: 6px;
  display: inline-block;
}

.reply-right {
  display: flex;
  justify-content: flex-end;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.user-info span {
  font-weight: 500;
}
:deep(.common-textarea .el-textarea__inner) {
  border: none;
  box-shadow: none !important;
  resize: none;
  color: #333 !important;
}

:deep(.el-select__icon) {
  display: none !important;
}
:deep(.el-popper.is-light) {
  border: none !important;
  background: none !important;
}
:deep(.el-select-dropdown__item) {
  padding-left: 10px !important;
}
/* .el-select__selected-item{
  color: #333 !important;
  padding-left: 10px !important;
} */

:deep(.el-popper.is-light) {
  background: #fff !important;
  border: 1px soid #333 !important;
}

.onbutton {
  padding: 4px 15px !important;
}
.btn-area {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 10px;
}

.inputSize{
  font-size: 13px;
}
</style>
