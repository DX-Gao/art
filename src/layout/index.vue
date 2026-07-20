<template>
  <div
    :class="classObj"
    class="app-wrapper"
    :style="{ '--current-color': theme }"
  >
    <div
      v-if="device === 'mobile' && sidebar.opened"
      class="drawer-bg"
      @click="handleClickOutside"
    />
    <navbar @setLayout="setLayout" v-show="navBar.opened" />
    <!-- :class="{ narbarTag: !navbarHide }" -->
    <tags-view v-if="needTagsView" />

    <!-- :class="{ narbarContainer: !navbarHide }" -->
    <!-- <sibar v-if="!sidebar.hide" /> -->
    <sidebar v-if="!sidebar.hide" class="sidebar-container" />
    <!-- <sidebar1 v-if="!sidebar.hide" /> -->

    <div
      :class="{
        hasTagsView: needTagsView,
        sidebarHide: sidebar.hide,
      }"
      class="main-container"
    >
      <app-main />
      <settings ref="settingRef" />
    </div>
    <div v-show="!navBar.opened" class="open-navbar" @click="toggleNavbar">
      <img
        data-v-9613fc9f=""
        src="/src/assets/images/rightpanel.png"
        alt="控制面板"
      />
    </div>
  </div>
</template>

<script setup>
import { useWindowSize } from "@vueuse/core";
// import Sidebar1 from "./components/Sidebar/index2.vue";
import Sidebar from "./components/Sidebar/index.vue";
// import Sibar from "./components/Sibar/index.vue";
import { AppMain, Navbar, Settings, TagsView } from "./components";
import defaultSettings from "@/settings";

import useAppStore from "@/store/modules/app";
import useSettingsStore from "@/store/modules/settings";

const settingsStore = useSettingsStore();
const theme = computed(() => settingsStore.theme);
const sideTheme = computed(() => settingsStore.sideTheme);
const sidebar = computed(() => useAppStore().sidebar);
const device = computed(() => useAppStore().device);
const navBar = computed(() => useAppStore().navbar);
const needTagsView = computed(() => settingsStore.tagsView);
const fixedHeader = computed(() => settingsStore.fixedHeader);
// const navBar = computed(() => {
//   useAppStore().navbar;
// });
console.log(navBar, sidebar, "navBar 1111111111111111111111111");

const classObj = computed(() => ({
  hideSidebar: !sidebar.value.opened,
  openSidebar: sidebar.value.opened,
  withoutAnimation: sidebar.value.withoutAnimation,
  mobile: device.value === "mobile",
  navbarHide: !navBar.value.opened,
}));

const toggleNavbar = () => {
  useAppStore().toggleNavBar();
};

const { width, height } = useWindowSize();
const WIDTH = 992; // refer to Bootstrap's responsive design

watch(
  () => device.value,
  () => {
    if (device.value === "mobile" && sidebar.value.opened) {
      useAppStore().closeSideBar({ withoutAnimation: false });
    }
  }
);

watchEffect(() => {
  if (width.value - 1 < WIDTH) {
    useAppStore().toggleDevice("mobile");
    useAppStore().closeSideBar({ withoutAnimation: true });
  } else {
    useAppStore().toggleDevice("desktop");
  }
});

function handleClickOutside() {
  useAppStore().closeSideBar({ withoutAnimation: false });
}

const settingRef = ref(null);
function setLayout() {
  settingRef.value.openSetting();
}
</script>

<style lang="scss" scoped>
@import "@/assets/styles/mixin.scss";
@import "@/assets/styles/variables.module.scss";

.app-wrapper {
  @include clearfix;
  position: relative;
  height: 100%;
  width: 100%;

  &.mobile.openSidebar {
    position: fixed;
    top: 0;
  }
}

.drawer-bg {
  background: #000;
  opacity: 0.3;
  width: 100%;
  top: 0;
  height: 100%;
  position: absolute;
  z-index: 999;
}

.main-container {
  min-height: 100%;
  transition: margin-left 0.28s;
  margin-left: $base-sidebar-width;
  position: relative;

  &.hasTagsView {
    padding-top: 106px;
  }
  &:not(.hasTagsView) {
    padding-top: 80px;
  }
}

.sidebarHide {
  .main-container {
    margin-left: 54px;
  }
}

.mobile {
  .main-container {
    margin-left: 0px;
  }
}

.app-wrapper.sidebarHide .main-container {
  margin-left: 0;
}

.open-navbar {
  position: fixed !important;
  top: 0;
  left: 50%;
  transform: rotate(270deg);
  margin-top: -43px;
  z-index: 2000;
}
</style>
