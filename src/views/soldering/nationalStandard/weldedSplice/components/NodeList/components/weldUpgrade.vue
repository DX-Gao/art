<template>
  <el-dialog
    title="焊缝升级"
    v-model="selectUserVisible"
    width="560px"
    top="15vh"
    :close-on-click-modal="false"
    append-to-body
    destroy-on-close
    @closed="handleClosed"
  >
    <div v-if="listHF.length" class="upgrade-list">
      <div v-for="(item, index) in listHF" :key="`${item}-${index}`" class="upgrade-item">
        {{ item }}
      </div>
    </div>
    <div v-if="tipText" class="upgrade-tip">{{ tipText }}</div>
    <div v-if="!listHF.length && !tipText" class="upgrade-empty">暂无未完成任务</div>

    <template #footer>
      <el-button @click="handleCancel">取 消</el-button>
      <el-button type="primary" @click="setConfirm">确认关闭并升级</el-button>
    </template>
  </el-dialog>
</template>
<script setup>
import { ref } from "vue"

const selectUserVisible = ref(false)
const listHF = ref([])
const tipText = ref("")
let pendingResolve = null

function resolvePending(confirmed) {
  if (!pendingResolve) return
  const resolve = pendingResolve
  pendingResolve = null
  resolve(confirmed)
}

function parseUpgradeMsg(raw = "") {
  const text = String(raw ?? "").trim()
  if (!text) {
    return { tip: "", items: [] }
  }

  if (Array.isArray(raw)) {
    const items = raw
      .map(item => {
        if (typeof item === "string") return item.trim()
        const hfNo = String(item?.hfNo ?? "").trim()
        const taskName = String(item?.taskName ?? "").trim()
        if (hfNo && taskName) return `焊缝：${hfNo} 存在未完成的 ${taskName}`
        return hfNo || taskName
      })
      .filter(Boolean)
    return {
      tip: "存在未完成任务，是否强制关闭？",
      items,
    }
  }

  const questionMatch = text.match(/存在未完成[^；]*$/)
  const tip = questionMatch?.[0] || "存在未完成任务，是否强制关闭？"
  const body = questionMatch ? text.slice(0, questionMatch.index).replace(/[，,；;]+$/, "") : text
  const items = body
    .split(/；/)
    .flatMap(part => part.split(/(?=焊缝[:：])/))
    .map(item => item.trim())
    .filter(Boolean)

  return { tip, items }
}

const open = (payload = "") => {
  const { tip, items } = parseUpgradeMsg(payload)
  tipText.value = tip
  listHF.value = items
  selectUserVisible.value = true
  return new Promise(resolve => {
    pendingResolve = resolve
  })
}

const handleCancel = () => {
  selectUserVisible.value = false
  resolvePending(false)
}

const handleClosed = () => {
  resolvePending(false)
}

const setConfirm = () => {
  selectUserVisible.value = false
  resolvePending(true)
}

defineExpose({
  open,
})
</script>
<style lang="scss" scoped>
.upgrade-list {
  max-height: 280px;
  overflow-y: auto;
}

.upgrade-item {
  padding: 6px 0;
  color: #fff;
  font-size: 14px;
  line-height: 1.6;
}

.upgrade-tip {
  margin-top: 12px;
  color: #fff;
  font-size: 14px;
  line-height: 1.6;
}

.upgrade-empty {
  padding: 16px 0;
  color: #909399;
  font-size: 14px;
}
</style>
