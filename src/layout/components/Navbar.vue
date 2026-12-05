<template>
  <div class="navbar">
    <!-- <logo v-if="showLogo" :collapse="false" class="navbar-logo-container" /> -->
    <!-- <img src="@/assets/logo/icon_logo.png" class="navbar-logo-container" /> -->
    <!-- Logo容器，添加点击事件 -->
    <div class="logo-container" @click="toggleLogoMenu">
      <img src="@/assets/logo/icon_logo.png" class="navbar-logo-container" />
      <!-- 悬浮菜单 -->
      <div
        v-show="showLogoMenu"
        class="logo-dropdown-menu"
        @click.stop
        @mouseenter="handleLogoMenuMouseEnter"
        @mouseleave="handleLogoMenuMouseLeave"
      >
        <div class="menu-content">
          <!-- 菜单内容 -->
          <!-- <div class="menu-item" @click="goToHome">首页</div>
          <div class="menu-item" @click="goToDashboard">控制台</div>
          <div class="menu-item" @click="goToSettings">设置</div> -->
          <div
            class="menu-item"
            v-for="(item, index) in menuIcons"
            :key="item.path || item.menuId || index"
            style="text-align: center"
            @click="handleLogoMenuItemClick(item)"
          >
            <img :src="item.icon" class="menu-icon" style="width: 54px" />
            <p style="font-size: 10px; color: #d3d6d5">{{ item.name }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="navbar-content">
      <breadcrumb
        v-if="!settingsStore.topNav"
        id="breadcrumb-container"
        class="breadcrumb-container"
      />
      <top-nav
        v-if="settingsStore.topNav"
        id="topmenu-container"
        class="topmenu-container"
      />
      <div
        style="
          top: 5px;
          /* left: 8px; */
          right: 26%;
          transform: rotate(180deg);
          position: fixed;
        "
        v-show="navBar.opened"
        @click="toggleNavbar"
      >
        <img
          src="@/assets/images/drop-down.png"
          style="position: relative; z-index: 9999"
          class="right-menu-bg-icon"
        />
      </div>
      <div class="right-menu">
        <el-dropdown
          class="message-dropdown"
          trigger="click"
          @visible-change="visibleChange"
        >
          <div class="right-menu-bg">
            <div class="icon-container">
              <img
                src="@/assets/images/drop-down.png"
                class="right-menu-bg-icon"
              />
            </div>

            <div class="message-container">
              <div
                v-if="messages.length > 0"
                class="message-scroll-container"
                :class="{ paused: isDropdownOpen }"
              >
                <div class="messages-wrapper">
                  <div
                    v-for="(item, index) in messages"
                    :key="index"
                    class="message-content-item"
                  >
                    {{ item.noticeTitle + " " + item.createTime }}
                  </div>
                  <!-- 重复一次以实现无缝循环 -->
                  <!-- <div
                    v-for="(item, index) in messages"
                    :key="'repeat-' + index"
                    class="message-content-item"
                  >
                    {{ item.noticeTitle + " " + item.createTime }}
                  </div> -->
                </div>
              </div>
              <div v-else class="message-content">
                {{ $t("message.emptyMessage") }}
              </div>
            </div>
          </div>
          <template #dropdown>
            <el-dropdown-menu class="message-dropdown-menu">
              <div class="message-header">
                <div style="font-size: 18px">{{ $t("message.title") }}</div>
                <div v-if="total > 0">
                  {{ $t("message.total") }} {{ total }}
                  {{ $t("message.message") }}
                </div>
              </div>
              <el-tabs
                v-model="activeName"
                class="tabs"
                @tab-click="handleClick"
              >
                <el-tab-pane label="全部" name="all"></el-tab-pane>
                <el-tab-pane label="未处理" name="unprocessed"></el-tab-pane>
                <el-tab-pane label="处理中" name="processing"></el-tab-pane>
                <el-tab-pane label="已处理" name="processed"></el-tab-pane>
              </el-tabs>
              <!-- <el-divider border-style="double" /> -->
              <div class="message-list" @scroll="handleScroll">
                <template v-if="messages.length > 0">
                  <el-dropdown-item
                    v-for="(item, index) in messages"
                    :key="index"
                    @click="handleMessageClick(item)"
                  >
                    <div class="message-item">
                      <div class="message-title">
                        <div style="display: flex; align-items: center">
                          <div
                            style="
                              width: 8px;
                              height: 8px;
                              border-radius: 4px;
                              background-color: #ff4d4f;
                              margin-right: 5px;
                            "
                            v-if="item.noticeStatus == 0"
                          ></div>
                          <div style="font-size: 16px; color: #fff">
                            {{ item.noticeTitle }}
                          </div>
                        </div>

                        <div
                          style="
                            font-size: 12px;
                            color: rgba(255, 255, 255, 0.8);
                          "
                        >
                          {{ item.createTime }}
                        </div>
                      </div>
                      <div class="message-preview">
                        {{ item.noticeContent }}
                      </div>
                      <!-- <span class="message-time">{{ item.createTime }}</span> -->
                    </div>
                  </el-dropdown-item>
                  <div v-if="loading" class="message-loading">
                    {{ $t("message.loading") }}
                  </div>
                  <div v-if="finished" class="message-end">
                    {{ $t("message.noMore") }}
                  </div>
                </template>
                <div v-else class="message-empty">
                  {{ $t("message.emptyMessage") }}
                </div>
              </div>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
        <template v-if="appStore.device !== 'mobile'">
          <!-- <header-search id="header-search" class="right-menu-item" /> -->

          <!-- <screenfull id="screenfull" class="right-menu-item hover-effect" /> -->

          <!-- <el-tooltip content="主题模式" effect="dark" placement="bottom">
            <div class="right-menu-item hover-effect theme-switch-wrapper" @click="toggleTheme">
              <svg-icon v-if="settingsStore.isDark" icon-class="sunny" />
              <svg-icon v-if="!settingsStore.isDark" icon-class="moon" />
            </div>
          </el-tooltip> -->

          <!-- <el-tooltip content="布局大小" effect="dark" placement="bottom">
            <size-select id="size-select" class="right-menu-item hover-effect" />
          </el-tooltip> -->
        </template>
        <div class="avatar-container">
          <el-dropdown
            @command="handleCommand"
            class="right-menu-item hover-effect"
            trigger="click"
          >
            <div class="avatar-wrapper">
              <img :src="userStore.avatar" class="user-avatar" />
              <el-icon><caret-bottom /></el-icon>
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <router-link to="/user/profile">
                  <el-dropdown-item>{{
                    $t("personal.person")
                  }}</el-dropdown-item>
                </router-link>
                <el-dropdown-item divided>
                  <LangSelect></LangSelect>
                </el-dropdown-item>
                <!-- <el-dropdown-item command="setLayout" v-if="settingsStore.showSettings">
                  <span>布局设置</span>
                </el-dropdown-item> -->
                <el-dropdown-item divided command="logout">
                  <span>{{ $t("login.logout") }}</span>
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </div>
    </div>

    <!-- 悬浮层菜单 -->
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { ElMessageBox } from "element-plus";
import Breadcrumb from "@/components/Breadcrumb";
import TopNav from "@/components/TopNav";
import Hamburger from "@/components/Hamburger";
import Screenfull from "@/components/Screenfull";
import SizeSelect from "@/components/SizeSelect";
import HeaderSearch from "@/components/HeaderSearch";
import RuoYiGit from "@/components/RuoYi/Git";
import RuoYiDoc from "@/components/RuoYi/Doc";
import useAppStore from "@/store/modules/app";
import useUserStore from "@/store/modules/user";
import useSettingsStore from "@/store/modules/settings";
import usePermissionStore from "@/store/modules/permission";
import Logo from "./Sidebar/Logo.vue";
import { messageList } from "@/api/system/message";
import { getRouters } from "@/api/menu";
import {
  parseTopMenusFromRouters,
  resolveTopMenuTargetPath,
} from "@/utils/topMenu";
import { findFirstAccessiblePageWithRouter, buildModuleWindowUrl, openModuleWindow } from "@/utils/routeNavigation";
import LangSelect from "@/components/LangSelect";
import { useRoute, useRouter } from "vue-router";
import { useI18n } from "vue-i18n";
const { t } = useI18n();

const appStore = useAppStore();
const userStore = useUserStore();
const settingsStore = useSettingsStore();
const permissionStore = usePermissionStore();
const navBar = computed(() => useAppStore().navbar);
const router = useRouter();

const showLogo = computed(() => settingsStore.sidebarLogo);

const showLogoMenu = ref(false);
const activeName = ref("all");
const LOGO_MENU_AUTO_HIDE_MS = 5000;
let logoMenuHideTimer = null;
let logoMenuHovering = false;

function clearLogoMenuHideTimer() {
  if (logoMenuHideTimer) {
    clearTimeout(logoMenuHideTimer);
    logoMenuHideTimer = null;
  }
}

function closeLogoMenu() {
  clearLogoMenuHideTimer();
  logoMenuHovering = false;
  showLogoMenu.value = false;
}

function scheduleLogoMenuHide() {
  clearLogoMenuHideTimer();
  if (!showLogoMenu.value || logoMenuHovering) return;

  logoMenuHideTimer = setTimeout(() => {
    if (!logoMenuHovering) {
      showLogoMenu.value = false;
    }
    logoMenuHideTimer = null;
  }, LOGO_MENU_AUTO_HIDE_MS);
}

function handleLogoMenuMouseEnter() {
  logoMenuHovering = true;
  clearLogoMenuHideTimer();
}

function handleLogoMenuMouseLeave() {
  logoMenuHovering = false;
  scheduleLogoMenuHide();
}

function handleLogoMenuItemClick(item) {
  navigateLogoMenuItem(item);
}

async function navigateLogoMenuItem(item) {
  closeLogoMenu();
  if (!item?.path) {
    return;
  }

  try {
    const lastRoleId = localStorage.getItem("lastSelectedRoleId");
    if (!permissionStore.routes?.length) {
      await permissionStore.generateRoutes(lastRoleId);
    }

    localStorage.setItem("menuTitle_gy", item.name);

    const validateRoute = path =>
      router.getRoutes().some(route => route.path === path);

    let targetRoute = resolveTopMenuTargetPath(item, validateRoute);
    if (!validateRoute(targetRoute)) {
      targetRoute = findFirstAccessiblePageWithRouter(
        item.path,
        router,
        permissionStore.topbarRouters || [],
      );
    }

    const fullUrl = buildModuleWindowUrl(item, targetRoute);
    openModuleWindow(fullUrl, item.path);
  } catch (error) {
    console.error("Logo menu navigation failed:", error);
  }
}

const handleClick = (tab, event) => {
  // console.log(tab, event, activeName.value, "1111111111");
  activeName.value = tab.props.name;
  queryParams.value.pageNum = 1;
  if (activeName.value == "all") {
    queryParams.value.noticeStatus = "";
  } else if (activeName.value == "unprocessed") {
    queryParams.value.noticeStatus = "0";
  } else if (activeName.value == "processing") {
    queryParams.value.noticeStatus = "1";
  } else if (activeName.value == "processed") {
    queryParams.value.noticeStatus = "2";
  }
  getMessages(false);
};

const navbarMenuIconAssets = [
  new URL("@/assets/left_menuicon/left_menu1.png", import.meta.url).href,
  new URL("@/assets/left_menuicon/left_menu2.png", import.meta.url).href,
  new URL("@/assets/left_menuicon/left_menu3.png", import.meta.url).href,
  new URL("@/assets/left_menuicon/left_menu4.png", import.meta.url).href,
  new URL("@/assets/left_menuicon/left_menu5.png", import.meta.url).href,
];

const getNavbarMenuIcon = index =>
  navbarMenuIconAssets[index] || navbarMenuIconAssets[0];

const defaultMenuIcons = [
  {
    name: "工艺管理",
    icon: getNavbarMenuIcon(1),
    url: "/soldering/projectMange/business/projectInfo",
    path: "/soldering",
  },
  {
    name: "系统管理",
    icon: getNavbarMenuIcon(4),
    url: "/system/recource/ziyuan/groupcompany",
    path: "/tool",
  },
];

const menuIcons = ref([...defaultMenuIcons]);

async function loadMenuIcons() {
  try {
    const lastRoleId = localStorage.getItem("lastSelectedRoleId");
    const res = await getRouters(lastRoleId);
    const menus = parseTopMenusFromRouters(res?.data || []);
    if (menus.length > 0) {
      menuIcons.value = menus.map((menu, index) => ({
        ...menu,
        icon: getNavbarMenuIcon(index),
      }));
    }
  } catch (error) {
    console.error("Failed to load logo menu icons:", error);
  }
}

// 切换Logo菜单显示
const toggleLogoMenu = () => {
  if (showLogoMenu.value) {
    closeLogoMenu();
    return;
  }

  showLogoMenu.value = true;
  logoMenuHovering = false;
  scheduleLogoMenuHide();
};

// 点击菜单项
const goToHome = () => {
  // 跳转到首页逻辑
  console.log("跳转到首页");
  closeLogoMenu();
};

const goToDashboard = () => {
  // 跳转到控制台逻辑
  console.log("跳转到控制台");
  closeLogoMenu();
};

const goToSettings = () => {
  // 跳转到设置逻辑
  console.log("跳转到设置");
  closeLogoMenu();
};

// 点击其他地方关闭菜单
const handleClickOutside = (event) => {
  if (!showLogoMenu.value) return;

  const logoContainer = document.querySelector(".logo-container");
  if (logoContainer && !logoContainer.contains(event.target)) {
    closeLogoMenu();
  }
};

// 组件挂载时添加事件监听 组件挂载时获取第一条消息
onMounted(() => {
  getMessages();
  loadMenuIcons();
  document.addEventListener("click", handleClickOutside);
});

// 组件卸载时移除事件监听
onUnmounted(() => {
  clearLogoMenuHideTimer();
  document.removeEventListener("click", handleClickOutside);
});

// 消息相关数据
const messages = ref([]);
const loading = ref(false);
const finished = ref(false);
const total = ref(0);
const queryParams = ref({
  pageNum: 1,
  pageSize: 200,
  noticeStatus: "",
});
const isDropdownOpen = ref(false); // 控制下拉菜单是否打开

// 获取消息列表
function getMessages(isLoadMore = false) {
  if (loading.value) return;
  loading.value = true;
  messageList(queryParams.value)
    .then((res) => {
      if (isLoadMore) {
        messages.value = [...messages.value, ...res.rows];
      } else {
        messages.value = res.rows;
      }
      total.value = res.total;
      finished.value = messages.value.length >= total.value;
      queryParams.value.pageNum += 1;
      loading.value = false;
    })
    .catch(() => {
      loading.value = false;
    });
}

const toggleNavbar = () => {
  useAppStore().toggleNavBar();
};

// 加载更多消息
function loadMoreMessages() {
  if (finished.value || loading.value) return;
  getMessages(true);
}

// 处理滚动事件
function handleScroll(e) {
  const { scrollTop, scrollHeight, clientHeight } = e.target;
  if (scrollHeight - scrollTop - clientHeight < 50) {
    loadMoreMessages();
  }
}

// 处理消息点击
function handleMessageClick(message) {
  // 处理消息点击，可以跳转到详情页等
  console.log("Message clicked:", message);
  router.push({ path: message.path });
}

// 处理下拉菜单展开事件
function visibleChange(visible) {
  isDropdownOpen.value = visible; // 更新下拉菜单状态

  if (visible && messages.value.length <= 1 && !finished.value) {
    loadMoreMessages();
  }
}

function handleCommand(command) {
  switch (command) {
    case "setLayout":
      setLayout();
      break;
    case "logout":
      logout();
      break;
    default:
      break;
  }
}

function logout() {
  ElMessageBox.confirm(t("logout.message"), t("logout.title"), {
    confirmButtonText: t("logout.confirm"),
    cancelButtonText: t("logout.cancel"),
    type: "warning",
  })
    .then(() => {
      userStore.logOut().then(() => {
        location.href = "/index";
      });
    })
    .catch(() => {});
}

const emits = defineEmits(["setLayout"]);
function setLayout() {
  emits("setLayout");
}

function toggleTheme() {
  settingsStore.toggleTheme();
}
</script>

<style lang="scss" scoped>
// .navbar {
//   overflow: hidden;
//   position: fixed;
//   top: 0;
//   left: 0;
//   width: 100%;
//   z-index: 1002;
//   background-color: var(--navbar-bg);
//   background-image: url("@/assets/logo/navigation-lines.png");
//   background-size: 100% 95%;
//   background-repeat: no-repeat;
//   background-position: center center;
//   box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
//   display: flex;
//   align-items: center;
// }

// .navbar-logo-container {
//   height: 80px;
//   // line-height: 50px;
//   // text-align: center;
//   // overflow: hidden;
//   // flex-shrink: 0;
//   // padding-left: 15px;
//   // padding-right: 15px;
// }
.navbar {
  overflow: hidden;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1002;
  background-color: var(--navbar-bg);
  background-image: url("@/assets/logo/navigation-lines.png");
  background-size: 100% 95%;
  background-repeat: no-repeat;
  background-position: center center;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
  display: flex;
  align-items: center;
}

// Logo容器样式
.logo-container {
  position: relative;
  cursor: pointer;
  height: 80px;
  display: flex;
  align-items: center;
  padding: 0 15px;
}

.navbar-logo-container {
  height: 80px;
  // width: auto;
}

// Logo下拉菜单样式 - 左上角缺一块的效果
.logo-dropdown-menu {
  position: fixed;
  top: 57px; // 略低于logo
  left: 93px; // 与logo左边对齐
  // width: 300px;
  background: linear-gradient(141deg, transparent 10px, #272f38 0);
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 10030;
  padding-top: 10px; // 补偿左上角缺掉的部分

  &::before {
    content: "";
    position: absolute;
    top: -15px;
    left: 0;
    width: 15px;
    height: 15px;
    background: transparent;
  }
}

// 菜单内容区域
.menu-content {
  background: #272f38;
  border-radius: 8px;
  padding: 10px 0;
  // 使用clip-path创建左上角缺角效果
  clip-path: polygon(10px 0, 100% 0, 100% 100%, 0 100%, 0 10px);
  display: flex;
}

// 菜单项样式
.menu-item {
  padding: 0px 5px 10px 5px;
  color: #fff;
  cursor: pointer;
  transition: background-color 0.3s;
  font-size: 14px;

  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }

  &:not(:last-child) {
    // border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }
}

.navbar-content {
  flex-grow: 1;
  display: flex;
  justify-content: space-between;
  height: 80px;
  align-items: center;
}

.navbar-content {
  flex-grow: 1;
  display: flex;
  justify-content: space-between;
  height: 80px;
  align-items: center;
}

.breadcrumb-container {
  float: none;
}

.topmenu-container {
  // width:70%;
  width: 780px;
  background-color: #272f38;
  clip-path: polygon(0 0, calc(100% - 34px) 0, 100% 100%, 0 100%);
  padding: 0 16px 0 5px;
  border-radius: 8px;
}

.right-menu {
  width: 27%;
  float: none;
  height: 100%;
  line-height: 50px;
  display: flex;
  align-items: center;
  position: relative;

  &:focus {
    outline: none;
  }

  .right-menu-item {
    display: inline-block;
    padding: 0 8px;
    height: 100%;
    font-size: 18px;
    color: var(--navbar-text);
    vertical-align: text-bottom;

    &.hover-effect {
      cursor: pointer;
      transition: background 0.3s;

      &:hover {
        background: rgba(0, 0, 0, 0.025);
      }
    }

    &.theme-switch-wrapper {
      width: 10%;
      display: flex;
      align-items: center;

      svg {
        transition: transform 0.3s;

        &:hover {
          transform: scale(1.15);
        }
      }
    }
  }

  .right-menu-bg {
    background-image: url("@/assets/logo/right-message.png");
    background-repeat: no-repeat;
    background-size: 100% 90%;
    background-position: center right;
    height: 70px;
    width: 100%; // 保持原有宽度
    margin-bottom: 10px;
    display: flex;
    cursor: pointer;
    position: relative;
    flex: 0 0 70%; // 设置固定宽度，不伸缩
  }

  .avatar-container {
    width: 20%;
    margin-right: 40px;
    height: 100%;
    display: flex;
    align-items: center;

    .avatar-wrapper {
      margin-top: 0;
      position: relative;
      display: flex;
      align-items: center;

      .user-avatar {
        margin-top: 10px;
        cursor: pointer;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        box-shadow: -2px 2px 4px 0px rgba(255, 255, 255, 0.45) inset,
          2px -2px 4px 0px rgba(0, 0, 0, 0.35) inset,
          -2px -2px 6px 0px rgba(59, 68, 81, 0.75),
          4px 4px 6px 0px rgba(0, 0, 0, 0.75);
      }

      i {
        cursor: pointer;
        position: absolute;
        right: -20px;
        top: 25px;
        font-size: 12px;
      }
    }
  }
}

.message-dropdown {
  margin-right: 20px;
  display: inline-block; // 改为块元素，避免flex影响
  width: 100%; // 自动宽度
}

.icon-container {
  padding: 8px 0 0 8px;
  flex-shrink: 0;
  position: absolute; // 绝对定位
  top: 0;
  left: 0;
}

.message-container {
  flex: 1;
  display: flex;
  align-items: center;
  position: relative;
  height: 100%;
  margin-left: 45px;
  overflow: hidden; // 控制内容不溢出
  width: calc(100% - 60px); // 限制宽度，防止超出背景框
}

.message-scroll-container {
  width: 100%;
  height: 54px; // 减小高度，只显示一行
  overflow: hidden;
  position: relative;

  &.paused {
    animation-play-state: paused; // 当有paused类时暂停动画
  }
}

.messages-wrapper {
  position: absolute;
  display: flex;
  flex-direction: column;
  width: 100%;
  animation: scrollMessages 50s linear infinite; // 加快滚动速度
}

.message-content-item {
  color: #7ccfff;
  text-shadow: 0px 0px 2px rgba(103, 200, 255, 0.6), 0px 0px 16px #58c2ff;
  -webkit-text-stroke-width: 0.2px;
  -webkit-text-stroke-color: #7ccfff;
  font-family: "Alibaba PuHuiTi 3.0", sans-serif;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 32px;
  height: 32px; // 固定高度
  padding: 0; // 移除内边距
  margin: 0; // 移除外边距
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.message-content {
  color: #7ccfff;
  text-shadow: 0px 0px 2px rgba(103, 200, 255, 0.6), 0px 0px 16px #58c2ff;
  -webkit-text-stroke-width: 0.2px;
  -webkit-text-stroke-color: #7ccfff;
  font-family: "Alibaba PuHuiTi 3.0", sans-serif;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 32px;
  white-space: normal; // 允许文本换行
  height: 32px; // 设置固定高度为一行
  overflow: hidden;
  width: 100%;
}

@keyframes scrollMessages {
  0% {
    transform: translateY(0);
  }
  100% {
    transform: translateY(calc(-50%));
  }
}

.message-dropdown-menu {
  width: 400px;
  padding: 0;
  margin: 0;
  // border-radius: 8px;
  height: 100%;
  background: #3f444d !important;
  box-shadow: 4px 4px 18px 0 rgba(0, 0, 0, 0.75);
}

.message-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 15px;
  // border-bottom: 1px solid #c0c0c0;
  color: #fff;
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
}
.tabs {
  padding: 0px 15px;
  border-bottom: 1px solid #c0c0c0;
}

.message-list {
  max-height: 400px;
  // width: 380px;
  // overflow-y: visible;
  overflow-y: auto;
  // background: #3f444d;
  /* 隐藏 Webkit 浏览器（Chrome、Safari、Edge等）的滚动条 */
  &::-webkit-scrollbar {
    display: none; /* 隐藏滚动条 */
    width: 0 !important; /* 确保没有滚动条宽度 */
  }

  /* 隐藏 Firefox 浏览器的滚动条 */
  scrollbar-width: none; /* Firefox */

  /* 隐藏 IE/Edge 浏览器的滚动条 */
  -ms-overflow-style: none; /* IE and Edge */
  // :hover {
  //   background-color: rgba(237, 167, 15, 0.8) !important;
  // }
}

.message-item {
  padding: 5px 0;
}

.message-title {
  display: flex;
  justify-content: space-between;
  font-family: "Alibaba PuHuiTi 3.0";
  width: 370px;
  align-items: center;
  margin-bottom: 5px;
  font-weight: 400;
}

.message-time {
  font-size: 12px;
  color: #999;
}

.message-preview {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.8);
  overflow: hidden;
  text-overflow: ellipsis;
  font-family: "Alibaba PuHuiTi 3.0";
  white-space: nowrap;
  font-weight: 400;
}

.message-loading,
.message-end,
.message-empty {
  padding: 10px 0;
  text-align: center;
  color: #999;
  font-size: 14px;
}
:deep(.el-tabs__header) {
  margin: 0 0 5px !important;
}

// Logo下拉菜单样式 - 使用clip-path创建缺角效果
// .logo-dropdown-menu {
//   position: absolute;
//   top: 70px;
//   left: 15px;
//   width: 200px;
//   background: #272f38;
//   border-radius: 8px;
//   box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
//   z-index: 1003;
//   // 创建左上角缺角效果
//   clip-path: polygon(20px 0, 100% 0, 100% 100%, 0 100%, 0 20px);
// }

// .menu-content {
//   padding: 15px 0 10px 0; // 调整内边距以适应缺角
// }

// .menu-item {
//   padding: 12px 20px;
//   color: #fff;
//   cursor: pointer;
//   transition: background-color 0.3s;
//   font-size: 14px;

//   &:hover {
//     // background-color: rgba(255, 255, 255, 0.1);
//     background: #febf3b;
//   }

//   &:not(:last-child) {
//     border-bottom: 1px solid rgba(255, 255, 255, 0.1);
//   }
// }
</style>
