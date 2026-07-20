<template>
  <el-dropdown>
    <!-- <image src="@/assets/images/cn.png" v-if="currentLang === 'zh-CN'"></image> -->
    <!-- <div> -->
    <span class="lang-select">
      <!-- <svg-icon icon-class="language" />
      <span style="margin-left: 5px">{{ currentLangText }}</span> -->
      <!-- 111 -->
      <img
        src="@/assets/images/cn.png"
        v-if="currentLang === 'zh-CN'"
        @click="handleCommand('en')"
        style="width: 22px"
      />
      <img
        src="@/assets/images/en.png"
        style="width: 22px"
        v-if="currentLang === 'en'"
        @click="handleCommand('zh-CN')"
      />
    </span>
    <!-- <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item command="zh-CN" :disabled="currentLang === 'zh-CN'">
          中文
        </el-dropdown-item>
        <el-dropdown-item command="en" :disabled="currentLang === 'en'">
          English
        </el-dropdown-item>
      </el-dropdown-menu>
    </template> -->
    <!-- </div> -->
  </el-dropdown>
</template>

<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { ElMessage } from "element-plus";
import { getElementLocale } from "@/locales";
import { checkNode } from "element-plus/es/components/cascader-panel/src/utils.mjs";

const { locale } = useI18n();

const currentLang = computed(() => locale.value);

const currentLangText = computed(() => {
  return currentLang.value === "zh-CN" ? "中文" : "English";
});

const handleCommand = async (command) => {
  locale.value = command;
  localStorage.setItem("ruoyi-lang", command);

  // 重新加载页面以应用 Element Plus 语言更改
  window.location.reload();
};
</script>

<style scoped>
.lang-select {
  cursor: pointer;
  padding: 0 12px;
  display: inline-flex;
  align-items: center;
  height: 100%;
  color: #fff;
}

.lang-select:hover {
  background: rgba(255, 255, 255, 0.1);
}
</style>
