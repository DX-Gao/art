<template>
  <el-menu
    :default-active="activeMenu"
    mode="horizontal"
    @select="handleSelect"
    :ellipsis="false"
    class="topmenu-container"
  >
    <template v-for="(item, index) in filteredTopMenus" :key="item.path">
      <el-menu-item
        :class="[
          getMenuItemClass(index, filteredTopMenus.length),
          { 'is-active': item.path === activeMenu },
        ]"
        :index="item.path"
      >
        <!-- {{ item.meta }} -->
        {{ currentLang === "zh-CN" ? item.meta.title : item.meta.titleEn }}
      </el-menu-item>
    </template>
  </el-menu>
</template>

<script setup>
import { constantRoutes } from "@/router";
import { isHttp } from "@/utils/validate";
import useAppStore from "@/store/modules/app";
import useSettingsStore from "@/store/modules/settings";
import usePermissionStore from "@/store/modules/permission";
import {
  computed,
  ref,
  onMounted,
  onBeforeUnmount,
  nextTick,
  watch,
} from "vue";
import { useRoute, useRouter } from "vue-router";

// 当前激活菜单的 index
const currentIndex = ref(null);
// 用户选择的菜单路径（新增）
const userSelectedMenuPath = ref("");

// 获取语言
const currentLang = ref(
  localStorage.getItem("ruoyi-lang")
    ? localStorage.getItem("ruoyi-lang")
    : "zh-CN"
);
// 新增方法：获取菜单项的动态类名
const getMenuItemClass = (itemIndex, totalItems) => {
  const baseIndex = itemIndex + 1; // 1-based index for easier comparison with rules

  if (totalItems === 1) {
    return "menu-item-1";
  }
  if (totalItems === 2) {
    if (baseIndex === 1) return "menu-item-1";
    if (baseIndex === 2) return "menu-item-2";
  }
  if (totalItems === 3) {
    if (baseIndex === 1) return "menu-item-1";
    if (baseIndex === 2) return "menu-item-2";
    if (baseIndex === 3) return "menu-item-3";
  }
  if (totalItems === 4) {
    if (baseIndex === 1) return "menu-item-1";
    if (baseIndex === 2) return "menu-item-2";
    if (baseIndex === 3) return "menu-item-3";
    if (baseIndex === 4) return "menu-item-4";
  }
  if (totalItems === 5) {
    if (baseIndex === 1) return "menu-item-1";
    if (baseIndex === 2) return "menu-item-2";
    if (baseIndex === 3) return "menu-item-3";
    if (baseIndex === 4) return "menu-item-4";
    if (baseIndex === 5) return "menu-item-5";
  }
  // For 6 or more items, or if no specific rule matched for fewer items (fallback)
  if (baseIndex >= 1 && baseIndex <= 6) {
    return `menu-item-${baseIndex}`;
  }
  return ""; // No specific class if more than 6 items and no rule applies
};

// 隐藏侧边栏路由
const hideList = ["/index", "/user/profile"];

const appStore = useAppStore();
const settingsStore = useSettingsStore();
const permissionStore = usePermissionStore();
const route = useRoute();
const router = useRouter();

// 主题颜色
const theme = computed(() => settingsStore.theme);
// 所有的路由信息
const routers = computed(() => permissionStore.topbarRouters);
// 当前活动模块
const activeModule = computed(() => appStore.activeModule);

// 顶部显示菜单
const topMenus = computed(() => {
  let topMenus = [];
  routers.value.map((menu) => {
    if (menu.hidden !== true) {
      // 兼容顶部栏一级菜单内部跳转
      if (menu.path === "/") {
        topMenus.push(menu.children[0]);
      } else {
        topMenus.push(menu);
      }
    }
  });
  return topMenus;
});

// 根据当前活动模块过滤顶部菜单
const filteredTopMenus = computed(() => {
  console.log("Active Module:", activeModule.value);
  if (!activeModule.value) {
    return topMenus.value;
  }

  let result = [];

  // 先找到当前活动模块的菜单
  const activeModuleMenu = routers.value.find((menu) => {
    const menuPath = (menu.path || "").replace(/^\//, "");
    const currentModule = activeModule.value.replace(/^\//, "");
    return (
      menuPath === currentModule || menuPath.startsWith(currentModule + "/")
    );
  });

  console.log("Found active module menu:", activeModuleMenu);

  // 如果找到活动模块菜单，提取其子菜单
  if (activeModuleMenu && activeModuleMenu.children) {
    // 获取该模块的子菜单
    activeModuleMenu.children.forEach((child) => {
      if (!child.hidden) {
        // 复制子菜单项，但保留原路径结构
        const childMenu = { ...child };

        // 确保路径是完整的
        if (
          childMenu.path &&
          !childMenu.path.startsWith("/") &&
          !childMenu.path.startsWith("http")
        ) {
          childMenu.path = `${activeModuleMenu.path}/${childMenu.path}`;
        }

        // 确保子菜单有元数据
        if (!childMenu.meta && activeModuleMenu.meta) {
          childMenu.meta = { ...activeModuleMenu.meta };
        }

        // 设置子菜单的标题，如果没有则使用名称
        if (childMenu.meta && !childMenu.meta.title && childMenu.name) {
          childMenu.meta.title = childMenu.name;
        }

        console.log("Adding child menu to top bar:", childMenu);
        result.push(childMenu);
      }
    });

    console.log("Added child menus to top nav:", result);
  }

  console.log("Final filtered top menus:", result);
  return result;
});

// 设置子路由
const childrenMenus = computed(() => {
  let childrenMenus = [];
  routers.value.map((router) => {
    for (let item in router.children) {
      if (router.children[item].parentPath === undefined) {
        if (router.path === "/") {
          router.children[item].path = "/" + router.children[item].path;
        } else {
          if (!isHttp(router.children[item].path)) {
            router.children[item].path =
              router.path + "/" + router.children[item].path;
          }
        }
        router.children[item].parentPath = router.path;
      }
      childrenMenus.push(router.children[item]);
    }
  });
  return constantRoutes.concat(childrenMenus);
});

// 新增：当前激活的菜单路径
const activeMenuPath = ref("");

// 默认激活的菜单
const activeMenu = computed(() => {
  // 如果用户已选择菜单，优先使用用户选择的菜单
  if (userSelectedMenuPath.value) {
    console.log("Using user selected menu path:", userSelectedMenuPath.value);
    return userSelectedMenuPath.value;
  }

  const path = route.path;
  let activePath = path;

  // 特殊处理 /index 路由，使其激活焊接工艺菜单
  if (path === "/index") {
    // 查找焊接工艺菜单项
    const solderingMenu = filteredTopMenus.value.find(
      (item) =>
        item.path === "/soldering" ||
        item.meta?.title === "焊接工艺" ||
        item.meta?.titleEn === "SolderingProcess"
    );

    if (solderingMenu) {
      activePath = solderingMenu.path;
      console.log(
        "Special handling for /index route: activating soldering menu:",
        activePath
      );
      // 更新用户选择的菜单路径
      userSelectedMenuPath.value = activePath;
      // 更新store中的激活菜单
      appStore.setActiveTopNavMenu(activePath);
    } else {
      console.log("Welding process menu not found, using default logic");
    }
  }

  // 其余逻辑保持不变...
  if (path !== '/index') { // 对于非 /index 路径继续原来的逻辑
    // 检查当前路径是否匹配任何顶部菜单项
    const matchingMenuItem = filteredTopMenus.value.find(
      (item) =>
        path === item.path ||
        (path.startsWith(item.path + "/") && item.path !== "/")
    );

    if (matchingMenuItem) {
      // 如果找到匹配的菜单项，直接使用其路径
      console.log(
        "Found matching menu item for path",
        path,
        ":",
        matchingMenuItem
      );
      activePath = matchingMenuItem.path;
      // 始终保持侧边栏可见
      appStore.toggleSideBarHide(false);
    } else if (
      path !== undefined &&
      path.lastIndexOf("/") > 0 &&
      hideList.indexOf(path) === -1
    ) {
      // 原来的逻辑：提取父路径作为活动路径
      const tmpPath = path.substring(1, path.length);
      if (!route.meta.link) {
        activePath = "/" + tmpPath.substring(0, tmpPath.indexOf("/"));
        appStore.toggleSideBarHide(false);
      }
    } else if (!route.children) {
      activePath = path;
      // 始终保持侧边栏可见
      appStore.toggleSideBarHide(false);
    }
  }

  console.log("Active menu path:", activePath, "for current path:", path);
  activeRoutes(activePath);
  return activePath;
});

function handleSelect(key, keyPath) {
  console.log("Menu selected:", key, keyPath);
  currentIndex.value = key;
  // 更新用户选择的菜单路径
  userSelectedMenuPath.value = key;
  console.log("Updated user selected menu path:", userSelectedMenuPath.value);

  // 设置活跃的顶部菜单路径到store中
  appStore.setActiveTopNavMenu(key);

  // 查找顶部菜单项
  const menuItem = filteredTopMenus.value.find((item) => item.path === key);
  console.log("Selected menu item:", menuItem);

  try {
    // 提取选中顶部菜单的子菜单作为资源菜单（三级菜单）
    const resourceMenus = permissionStore.extractResourceMenus(key);
    console.log("Resource menus extracted for path", key, ":", resourceMenus);
    permissionStore.setResourceMenus(resourceMenus);

    // 新增：激活左侧资源标签页
    appStore.setActiveResourceTab(true);

    // 新增：强制触发Sidebar更新
    nextTick(() => {
      console.log("TopNav: 强制触发nextTick，确保Sidebar更新");
      // 可以在这里添加强制刷新逻辑
    });

    // 阻止HTTP链接的特殊处理，其他链接不进行跳转
    if (isHttp(key)) {
      // 对于外部链接，仍然在新窗口打开
      window.open(key, "_blank");
      return;
    }

    // 注意：我们不再进行路由跳转，只是更新子菜单

    // 始终保持侧边栏可见
    appStore.toggleSideBarHide(false);
  } catch (error) {
    console.error("Error in handleSelect:", error);
  }
}

function activeRoutes(key) {
  let routes = [];
  if (childrenMenus.value && childrenMenus.value.length > 0) {
    childrenMenus.value.map((item) => {
      if (key == item.parentPath || (key == "index" && "" == item.path)) {
        routes.push(item);
      }
    });
  }
  if (routes.length > 0) {
    permissionStore.setSidebarRouters(routes);
  } else {
    // 即使没有子路由也保持侧边栏可见
    appStore.toggleSideBarHide(false);
  }
  return routes;
}

// 监听路由变化，重置用户选择的菜单路径
onMounted(() => {
  // 初始加载时，如果是 /index 路由，特别处理
  if (route.path === "/index") {
    // 查找焊接工艺菜单并激活
    const solderingMenu = filteredTopMenus.value.find(
      (item) =>
        item.path === "/soldering" ||
        item.meta?.title === "焊接工艺" ||
        item.meta?.titleEn === "SolderingProcess"
    );

    if (solderingMenu) {
      userSelectedMenuPath.value = solderingMenu.path;
      appStore.setActiveTopNavMenu(solderingMenu.path);

      // 提取并设置资源菜单
      try {
        const resourceMenus = permissionStore.extractResourceMenus(
          solderingMenu.path
        );
        permissionStore.setResourceMenus(resourceMenus);
        appStore.setActiveResourceTab(true);
      } catch (error) {
        console.error("Error extracting resource menus for soldering:", error);
      }
    }
  }

  // 初始加载时，根据当前路由设置初始菜单
  if (route.path && route.path !== "/index") {
    userSelectedMenuPath.value = activeMenu.value;
  }

  // 添加路由变化监听
  router.afterEach((to, from) => {
    console.log("TopNav: Route changed from", from.path, "to", to.path);

    // 检查路由变化是否是由于点击左侧菜单项引起的
    const isNavigatingToSubMenu =
      userSelectedMenuPath.value &&
      to.path.includes(userSelectedMenuPath.value.replace(/^\/+/, ""));

    if (isNavigatingToSubMenu) {
      console.log(
        "TopNav: 检测到子菜单导航，保持当前菜单选择:",
        userSelectedMenuPath.value
      );
      // 如果是导航到当前选择菜单的子页面，不重置用户选择
      return;
    }

    // 只有当路由变化不是子菜单导航时，才考虑重置
    // 检查新路径是否还在当前选择的菜单范围内
    let shouldMaintainSelection = false;

    if (userSelectedMenuPath.value && filteredTopMenus.value.length > 0) {
      const currentSelectedMenu = filteredTopMenus.value.find(
        (menu) => menu.path === userSelectedMenuPath.value
      );
      if (currentSelectedMenu) {
        // 标准化路径进行比较
        const normalizePath = (path) =>
          path.replace(/^\/+/, "").replace(/\/+$/, "");
        const normalizedToPath = normalizePath(to.path);
        const normalizedMenuPath = normalizePath(currentSelectedMenu.path);

        // 如果新路径仍然属于当前选择的菜单，保持选择
        if (normalizedToPath.startsWith(normalizedMenuPath)) {
          shouldMaintainSelection = true;
          console.log(
            "TopNav: 新路径仍属于当前菜单，保持选择:",
            userSelectedMenuPath.value
          );
        }
      }
    }

    if (!shouldMaintainSelection) {
      console.log("TopNav: 路由变化超出当前菜单范围，重置用户选择");
      // 路由变化时重置用户选择的菜单路径
      userSelectedMenuPath.value = "";
    }
  });

  // 新增：监听activeMenu变化，自动更新store中的activeTopNavMenu
  watch(
    () => activeMenu.value,
    (newActiveMenu, oldActiveMenu) => {
      console.log(
        "TopNav: activeMenu变化:",
        oldActiveMenu,
        "->",
        newActiveMenu
      );

      // 如果activeMenu发生了变化，并且不是由用户手动选择引起的，则自动更新store
      if (newActiveMenu && newActiveMenu !== oldActiveMenu) {
        console.log(
          "TopNav: 自动更新store中的activeTopNavMenu:",
          newActiveMenu
        );
        appStore.setActiveTopNavMenu(newActiveMenu);

        // 同时提取和设置资源菜单
        try {
          const resourceMenus =
            permissionStore.extractResourceMenus(newActiveMenu);
          console.log("TopNav: 自动提取资源菜单:", resourceMenus);
          permissionStore.setResourceMenus(resourceMenus);
          appStore.setActiveResourceTab(true);
        } catch (error) {
          console.error("TopNav: 自动提取资源菜单时出错:", error);
        }
      }
    },
    { immediate: true }
  );

  // 修改：优先使用基于当前路径的初始化方法
  setTimeout(() => {
    console.log("TopNav: 开始初始化顶部菜单");
    // 首先尝试根据当前路径初始化
    initializeTopMenuByCurrentPath();
  }, 200);
});

// 新增：初始化默认资源菜单
function initializeDefaultResourceMenus() {
  console.log("开始初始化默认资源菜单");

  // 获取当前路由信息
  const currentPath = route.path;
  console.log("当前路径:", currentPath);

  // 如果用户还没有选择菜单，并且有可用的顶部菜单
  if (!userSelectedMenuPath.value && filteredTopMenus.value.length > 0) {
    console.log("可用的顶部菜单:", filteredTopMenus.value);

    // 标准化路径的辅助函数
    const normalizePath = (path) => {
      if (!path) return "";
      return path.replace(/^\/+/, "").replace(/\/+$/, "");
    };

    const normalizedCurrentPath = normalizePath(currentPath);

    // 根据当前路径查找最匹配的顶部菜单项
    let targetTopMenu = null;
    let bestMatchScore = 0;

    for (const menu of filteredTopMenus.value) {
      const normalizedMenuPath = normalizePath(menu.path);

      // 检查当前路径是否以该菜单路径开头
      if (
        normalizedCurrentPath.startsWith(normalizedMenuPath) &&
        normalizedMenuPath
      ) {
        const matchScore = normalizedMenuPath.length;
        if (matchScore > bestMatchScore) {
          bestMatchScore = matchScore;
          targetTopMenu = menu;
        }
      }
    }

    // 如果没有找到匹配的菜单，使用第一个菜单作为备选
    if (!targetTopMenu) {
      targetTopMenu = filteredTopMenus.value[0];
      console.log(
        "没有找到匹配的顶部菜单，使用第一个菜单作为备选:",
        targetTopMenu
      );
    } else {
      console.log("找到匹配的顶部菜单:", targetTopMenu);
    }

    // 初始化选中的顶部菜单的子菜单作为资源菜单
    if (targetTopMenu && targetTopMenu.path) {
      try {
        console.log("正在初始化顶部菜单的子菜单作为资源菜单:", targetTopMenu);

        // 提取该顶部菜单的子菜单作为资源菜单（这是三级菜单）
        const resourceMenus = permissionStore.extractResourceMenus(
          targetTopMenu.path
        );
        console.log("自动提取的资源菜单（三级菜单）:", resourceMenus);
        permissionStore.setResourceMenus(resourceMenus);

        // 更新用户选择的菜单路径为该顶部菜单
        userSelectedMenuPath.value = targetTopMenu.path;
        console.log("自动设置用户选择的菜单路径:", targetTopMenu.path);

        // 设置store中的activeTopNavMenu
        appStore.setActiveTopNavMenu(targetTopMenu.path);

        // 激活左侧资源标签页
        appStore.setActiveResourceTab(true);

        console.log("自动初始化顶部菜单的子菜单完成");
      } catch (error) {
        console.error("自动初始化顶部菜单的子菜单时出错:", error);
      }
    }
  } else if (userSelectedMenuPath.value) {
    console.log("用户已选择菜单，跳过自动初始化:", userSelectedMenuPath.value);
  } else {
    console.log("没有可用的顶部菜单，等待数据加载");
    // 如果还没有菜单数据，再等待一会儿重试
    setTimeout(() => {
      if (filteredTopMenus.value.length > 0) {
        console.log("延迟重试初始化菜单");
        initializeDefaultResourceMenus();
      }
    }, 1000); // 增加重试间隔到1秒
  }
}

// 新增：根据当前路径推断并设置正确的顶部菜单激活状态
function initializeTopMenuByCurrentPath() {
  console.log("TopNav: 根据当前路径初始化顶部菜单激活状态");

  const currentPath = route.path;
  console.log("TopNav: 当前路径:", currentPath);

  if (
    !currentPath ||
    !filteredTopMenus.value ||
    filteredTopMenus.value.length === 0
  ) {
    console.log("TopNav: 路径为空或没有顶部菜单，跳过初始化");
    return;
  }

  // 标准化路径的辅助函数
  const normalizePath = (path) => {
    if (!path) return "";
    return path.replace(/^\/+/, "").replace(/\/+$/, "");
  };

  const normalizedCurrentPath = normalizePath(currentPath);
  console.log("TopNav: 标准化后的当前路径:", normalizedCurrentPath);

  // 查找最匹配的顶部菜单项
  let targetTopMenu = null;
  let bestMatchScore = 0;

  for (const menu of filteredTopMenus.value) {
    const normalizedMenuPath = normalizePath(menu.path);

    // 检查当前路径是否以该菜单路径开头
    if (
      normalizedCurrentPath.startsWith(normalizedMenuPath) &&
      normalizedMenuPath
    ) {
      const matchScore = normalizedMenuPath.length;
      if (matchScore > bestMatchScore) {
        bestMatchScore = matchScore;
        targetTopMenu = menu;
      }
    }
  }

  if (targetTopMenu) {
    console.log(
      "TopNav: 根据路径找到匹配的顶部菜单:",
      targetTopMenu.meta?.title
    );

    // 设置用户选择的菜单路径
    userSelectedMenuPath.value = targetTopMenu.path;

    // 设置store中的activeTopNavMenu
    appStore.setActiveTopNavMenu(targetTopMenu.path);

    // 提取并设置资源菜单
    try {
      const resourceMenus = permissionStore.extractResourceMenus(
        targetTopMenu.path
      );
      console.log("TopNav: 根据匹配菜单提取的资源菜单:", resourceMenus);
      permissionStore.setResourceMenus(resourceMenus);
      appStore.setActiveResourceTab(true);
    } catch (error) {
      console.error("TopNav: 提取资源菜单时出错:", error);
    }
  } else {
    console.log("TopNav: 未找到匹配的顶部菜单，使用第一个菜单");
    // 如果没有找到匹配的菜单，初始化第一个菜单
    initializeDefaultResourceMenus();
  }
}
</script>

<style lang="scss">
.topmenu-container.el-menu--horizontal {
  border: none !important; /* Remove default menu border */
  background-color: transparent; /* Ensure menu background is transparent */
  display: flex; /* Use flexbox for alignment */
  align-items: center; /* Vertically center items in the menu bar */
}

.topmenu-container.el-menu--horizontal > .el-menu-item {
  font-size: 16px !important;
  letter-spacing: 1px;
  display: inline-block;
  float: none;
  height: 51px !important; /* Increased height */
  line-height: 51px !important; /* Match height */
  color: #ffffff !important;
  padding: 0 20px !important; /* 减小padding以适应固定宽度 */
  margin: 0 !important; /* Ensure no margin */
  width: 130px !important; /* 添加固定宽度确保背景图片完整显示 */
  background-color: transparent !important;
  background-size: 100% 100% !important; /* 修改为100% 100%确保图片完整填充 */
  background-repeat: no-repeat !important;
  background-position: center !important;
  transition: filter 0.3s ease;
  vertical-align: top; /* Or baseline, adjust as needed */
  text-align: center; /* Ensure text is centered */
}

/* 普通状态下的菜单项背景图片 */
.topmenu-container.el-menu--horizontal > .menu-item-1 {
  background-image: url("@/assets/menu-button/menu01.png") !important;
}
.topmenu-container.el-menu--horizontal > .menu-item-2 {
  background-image: url("@/assets/menu-button/menu02.png") !important;
}
.topmenu-container.el-menu--horizontal > .menu-item-3 {
  background-image: url("@/assets/menu-button/menu03.png") !important;
}
.topmenu-container.el-menu--horizontal > .menu-item-4 {
  background-image: url("@/assets/menu-button/menu04.png") !important;
}
.topmenu-container.el-menu--horizontal > .menu-item-5 {
  background-image: url("@/assets/menu-button/menu05.png") !important;
}
.topmenu-container.el-menu--horizontal > .menu-item-6 {
  background-image: url("@/assets/menu-button/menu06.png") !important;
}

/* 激活状态下的菜单项背景图片 */
.topmenu-container.el-menu--horizontal > .menu-item-1.is-active {
  background-image: url("@/assets/menu-button/mene01.png") !important;
}
.topmenu-container.el-menu--horizontal > .menu-item-2.is-active {
  background-image: url("@/assets/menu-button/mene02.png") !important;
}
.topmenu-container.el-menu--horizontal > .menu-item-3.is-active {
  background-image: url("@/assets/menu-button/mene03.png") !important;
}
.topmenu-container.el-menu--horizontal > .menu-item-4.is-active {
  background-image: url("@/assets/menu-button/mene04.png") !important;
}
.topmenu-container.el-menu--horizontal > .menu-item-5.is-active {
  background-image: url("@/assets/menu-button/mene05.png") !important;
}
.topmenu-container.el-menu--horizontal > .menu-item-6.is-active {
  background-image: url("@/assets/menu-button/mene06.png") !important;
}

/* Remove active state bottom border and default color */
.topmenu-container.el-menu--horizontal > .el-menu-item.is-active,
.el-menu--horizontal > .el-sub-menu.is-active .el-submenu__title {
  border-bottom: none !important;
  color: #000000 !important; /* 将激活状态的颜色改为黑色 */
  font-weight: bold; /* Make active text bold */
  filter: none !important; /* 移除任何过滤器效果 */
}

/* Adjust sub-menu title styling if needed - keeping minimal changes for now */
.topmenu-container.el-menu--horizontal > .el-sub-menu .el-sub-menu__title {
  float: left;
  height: 45px !important; /* Match item height */
  line-height: 45px !important; /* Match item height */
  color: #ffffff !important;
  padding: 0 15px !important; /* Adjust padding */
  margin: 0 !important; /* Remove margin */
  border: none !important;
  background-color: transparent !important;
}

/* Hover effect - 完全移除悬停效果 */
.topmenu-container.el-menu--horizontal > .el-menu-item:not(.is-disabled):focus,
.topmenu-container.el-menu--horizontal > .el-menu-item:not(.is-disabled):hover,
.topmenu-container.el-menu--horizontal > .el-submenu .el-submenu__title:hover {
  background-color: transparent !important; /* 确保透明背景 */
  color: #ffffff !important; /* 保持文字颜色不变 */
  filter: none !important; /* 移除亮度过滤器 */
}

/* 添加暗黑模式覆盖样式 */
.dark
  .topmenu-container.el-menu--horizontal
  > .el-menu-item:not(.is-disabled):hover,
.dark
  .topmenu-container.el-menu--horizontal
  > .el-menu-item:not(.is-disabled):focus,
.dark
  .topmenu-container.el-menu--horizontal
  > .el-sub-menu
  .el-sub-menu__title:hover {
  background-color: transparent !important;
  filter: none !important;
}

/* Adjust arrow style if needed */
.topmenu-container .el-sub-menu .el-sub-menu__icon-arrow {
  position: static;
  vertical-align: middle;
  margin-left: 8px;
  margin-top: 0px;
  color: #ffffff; /* Make arrow white */
}
</style>
