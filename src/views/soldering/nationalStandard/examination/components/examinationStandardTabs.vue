<template>
  <div v-if="tabsContext" class="examination-standard-tabs">
    <div v-for="item in tabListItems" :key="item.value" class="tab-item"
      :class="{ active: activeTabValue === item.value }" @click="onTabClick(item.value)">
      {{ item.name }}
    </div>
  </div>
</template>

<script setup>
import { computed, inject, unref } from "vue";

const examinationStandardTabsKey = "examinationStandardTabs";
const tabsContext = inject(examinationStandardTabsKey, null);

const tabListItems = computed(() =>
  tabsContext?.tabList ? unref(tabsContext.tabList) : []
);
const activeTabValue = computed(() =>
  tabsContext?.activeTab ? unref(tabsContext.activeTab) : ""
);

function onTabClick(value) {
  if (tabsContext?.activeTab) {
    tabsContext.activeTab.value = value;
  }
}
</script>

<style lang="scss" scoped>
.examination-standard-tabs {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  margin: 0 12px;
}

.tab-item {
  width: 105px;
  height: 38px;
  background-image: url(/src/assets/tab/normal.png);
  background-size: 100% 100%;
  background-repeat: no-repeat;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: "Alibaba PuHuiTi 3.0";
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
  color: #fff;
  margin-top: 9px;

  &.active {
    background-image: url(/src/assets/tab/active.png) !important;
    filter: drop-shadow(-1px -3px 4px rgba(108, 255, 228, 0.25));
    color: #39cbdf;
  }
}
</style>
