<template>
  <div id="tags-view-container" class="tags-view-container">
    <scroll-pane
      ref="scrollPaneRef"
      class="tags-view-wrapper"
      @scroll="handleScroll"
    >
      <!-- 修改为 visitedViews -->
      <router-link
        v-for="tag in filteredVisitedViews"
        :key="tag.fullPath"
        :data-path="tag.path"
        :class="isActive(tag) ? 'active' : ''"
        :to="{ path: tag.path, query: tag.query, fullPath: tag.fullPath }"
        class="tags-view-item"
        :style="activeStyle(tag)"
        @click.middle="
          !isAffix(tag) && !isFirstTag(tag) ? closeSelectedTag(tag) : ''
        "
        @contextmenu.prevent="openMenu(tag, $event)"
      >
        <!-- {{ currentLang === "zh-CN" ? tag.meta.title : tag.meta.titleEn }} -->
        {{ formatTagTitle(tag) }}
        <div v-if="isActive(tag)" class="bottom-border-left"></div>
        <div v-if="isActive(tag)" class="bottom-border-middle"></div>
        <div v-if="isActive(tag)" class="bottom-border-right"></div>
        <span
          v-if="!isAffix(tag) && !isFirstTag(tag)"
          class="el-icon-close"
          @click.prevent.stop="closeSelectedTag(tag)"
        >
          <!-- SVG Icon removed -->
        </span>
      </router-link>
    </scroll-pane>
    <ul
      v-show="visible"
      :style="{ left: left + 'px', top: top + 'px' }"
      class="contextmenu"
    >
      <li @click="refreshSelectedTag(selectedTag)">
        <refresh-right style="width: 1em; height: 1em" /> 刷新页面
      </li>
      <li
        v-if="!isAffix(selectedTag) && !isFirstTag(selectedTag)"
        @click="closeSelectedTag(selectedTag)"
      >
        <close style="width: 1em; height: 1em" /> 关闭当前
      </li>
      <li @click="closeOthersTags">
        <circle-close style="width: 1em; height: 1em" /> 关闭其他
      </li>
      <li v-if="!isFirstView()" @click="closeLeftTags">
        <back style="width: 1em; height: 1em" /> 关闭左侧
      </li>
      <li v-if="!isLastView()" @click="closeRightTags">
        <right style="width: 1em; height: 1em" /> 关闭右侧
      </li>
      <li @click="closeAllTags(selectedTag)">
        <circle-close style="width: 1em; height: 1em" /> 全部关闭
      </li>
    </ul>
  </div>
</template>

<script setup>
import ScrollPane from "./ScrollPane";
import { getNormalPath } from "@/utils/ruoyi";
import useTagsViewStore from "@/store/modules/tagsView";
import useSettingsStore from "@/store/modules/settings";
import usePermissionStore from "@/store/modules/permission";
import useAppStore from "@/store/modules/app";

const visible = ref(false);
const top = ref(0);
const left = ref(0);
const selectedTag = ref({});
const affixTags = ref([]);
const scrollPaneRef = ref(null);
const closeIconHover = ref(false);

const { proxy } = getCurrentInstance();
const route = useRoute();
const router = useRouter();

const visitedViews = computed(() => useTagsViewStore().visitedViews);
const routes = computed(() => usePermissionStore().routes);
const theme = computed(() => useSettingsStore().theme);
const appStore = useAppStore();
const sidebar = computed(() => appStore.sidebar);

// 获取语言
const currentLang = ref(
  localStorage.getItem("ruoyi-lang")
    ? localStorage.getItem("ruoyi-lang")
    : "zh-CN"
);

watch(route, () => {
  addTags();
  moveToCurrentTag();
});

watch(visible, (value) => {
  if (value) {
    document.body.addEventListener("click", closeMenu);
  } else {
    document.body.removeEventListener("click", closeMenu);
  }
});

onMounted(() => {
  initTags();
  addTags();
});

// 添加格式化标签标题的函数
function formatTagTitle(tag) {
  // 获取当前语言
  const language = currentLang.value;

  // 获取基础标题
  let title = "";
  if (language === "zh-CN") {
    title = tag.meta.title || "";
  } else {
    title = tag.meta.titleEn || tag.meta.title || "";
  }

  // 获取 orderNumber，如果存在的话
  const orderNumber = tag.query?.orderNumber || "";

  // console.log(tag,router,'tag,tag,tag,tag,tag,tag,tag')

  const hasBusec = tag.path.includes('/busec')

  // 拼接标题
  if (orderNumber && hasBusec) {
    return orderNumber + "_" + title;
  } else {
    return title;
  }
}

// function isActive(r) {
//   return r.path === route.path;
// }
function isActive(r) {
  return r.fullPath === route.fullPath;
}

function activeStyle(tag) {
  if (!isActive(tag)) return {};
  // Return empty object to prevent applying dynamic background/border
  // Styles are now handled by CSS
  return {};
}

function isAffix(tag) {
  return tag.meta && tag.meta.affix;
}

function isFirstView() {
  try {
    return (
      selectedTag.value.fullPath === "/index" ||
      selectedTag.value.fullPath === visitedViews.value[1].fullPath
    );
  } catch (err) {
    return false;
  }
}

function isLastView() {
  try {
    return (
      selectedTag.value.fullPath ===
      visitedViews.value[visitedViews.value.length - 1].fullPath
    );
  } catch (err) {
    return false;
  }
}

function filterAffixTags(routes, basePath = "") {
  let tags = [];
  routes.forEach((route) => {
    if (route.meta && route.meta.affix) {
      const tagPath = getNormalPath(basePath + "/" + route.path);
      tags.push({
        fullPath: tagPath,
        path: tagPath,
        name: route.name,
        meta: { ...route.meta },
      });
    }
    if (route.children) {
      const tempTags = filterAffixTags(route.children, route.path);
      if (tempTags.length >= 1) {
        tags = [...tags, ...tempTags];
      }
    }
  });
  return tags;
}

// function initTags() {
//   const res = filterAffixTags(routes.value);
//   affixTags.value = res;
//   for (const tag of res) {
//     // Must have tag name
//     if (tag.name) {
//       useTagsViewStore().addVisitedView(tag);
//     }
//   }
// }

// function addTags() {
//   const { name, path } = route;
//   // 允许所有路由，包括首页路由
//   if (name) {
//     useTagsViewStore().addView(route);
//   }
// }

// function moveToCurrentTag() {
//   nextTick(() => {
//     try {
//       // 防御性检查，确保scrollPaneRef存在
//       if (
//         !scrollPaneRef.value ||
//         !visitedViews.value ||
//         visitedViews.value.length === 0
//       ) {
//         return;
//       }

//       for (const r of visitedViews.value) {
//         if (r.path === route.path) {
//           // 确保当前标签存在再调用moveToTarget
//           scrollPaneRef.value.moveToTarget(r);
//           // when query is different then update
//           if (r.fullPath !== route.fullPath) {
//             useTagsViewStore().updateVisitedView(route);
//           }
//           break; // 找到匹配的标签后退出循环
//         }
//       }
//     } catch (error) {
//       console.error("Error in moveToCurrentTag:", error);
//     }
//   });
// }
function moveToCurrentTag() {
  nextTick(() => {
    try {
      if (
        !scrollPaneRef.value ||
        !visitedViews.value ||
        visitedViews.value.length === 0
      ) {
        return;
      }

      for (const r of visitedViews.value) {
        // 修改匹配条件，使用fullPath进行精确匹配
        if (r.fullPath === route.fullPath) {
          scrollPaneRef.value.moveToTarget(r);
          // 当query不同时更新
          if (r.fullPath !== route.fullPath) {
            useTagsViewStore().updateVisitedView(route);
          }
          break;
        }
      }
    } catch (error) {
      console.error("Error in moveToCurrentTag:", error);
    }
  });
}

function refreshSelectedTag(view) {
  proxy.$tab.refreshPage(view);
  if (route.meta.link) {
    useTagsViewStore().delIframeView(route);
  }
}

function closeSelectedTag(view) {
  proxy.$tab.closePage(view).then(({ visitedViews }) => {
    if (isActive(view)) {
      toLastView(visitedViews, view);
    }
  });
}

function closeRightTags() {
  proxy.$tab.closeRightPage(selectedTag.value).then((visitedViews) => {
    if (!visitedViews.find((i) => i.fullPath === route.fullPath)) {
      toLastView(visitedViews);
    }
  });
}

function closeLeftTags() {
  proxy.$tab.closeLeftPage(selectedTag.value).then((visitedViews) => {
    if (!visitedViews.find((i) => i.fullPath === route.fullPath)) {
      toLastView(visitedViews);
    }
  });
}

function closeOthersTags() {
  router.push(selectedTag.value).catch(() => {});
  proxy.$tab.closeOtherPage(selectedTag.value).then(() => {
    moveToCurrentTag();
  });
}

function closeAllTags(view) {
  proxy.$tab.closeAllPage().then(({ visitedViews }) => {
    if (affixTags.value.some((tag) => tag.path === route.path)) {
      return;
    }
    toLastView(visitedViews, view);
  });
}

function toLastView(visitedViews, view) {
  const latestView = visitedViews.slice(-1)[0];
  if (latestView) {
    router.push(latestView.fullPath);
  } else {
    // now the default is to redirect to the home page if there is no tags-view,
    // you can adjust it according to your needs.
    if (view.name === "Dashboard") {
      // to reload home page
      router.replace({ path: "/redirect" + view.fullPath });
    } else {
      router.push("/");
    }
  }
}

function openMenu(tag, e) {
  const menuMinWidth = 105;
  const offsetLeft = proxy.$el.getBoundingClientRect().left; // container margin left
  const offsetWidth = proxy.$el.offsetWidth; // container width
  const maxLeft = offsetWidth - menuMinWidth; // left boundary
  const l = e.clientX - offsetLeft + 15; // 15: margin right

  if (l > maxLeft) {
    left.value = maxLeft;
  } else {
    left.value = l;
  }

  top.value = e.clientY;
  visible.value = true;
  selectedTag.value = tag;
}

function closeMenu() {
  visible.value = false;
}

function handleScroll() {
  closeMenu();
}

// function isFirstTag(tag) {
//   return tag.path === "/index";
// }

function isFirstTag(tag) {
  return tag.fullPath === "/index";
}

function delAllVisitedViews(view) {
  return new Promise((resolve) => {
    // 保留affix标签和/index标签（控制台）
    const affixTags = visitedViews.value.filter(
      (tag) => tag.meta.affix || tag.path === "/index"
    );
    useTagsViewStore().visitedViews = affixTags;
    resolve([...visitedViews.value]);
  });
}
const showAllTabs = ref(true);

// 在 script setup 部分顶部定义可打开多个标签页的路由
const multiTabRoutes = [
  "/soldering/project/busec/projectManagement", // 项目管理
  "/soldering/project/busec/weldedSplice", // 节点图
  "/soldering/project/busec/GYHJXM001", //
  "/soldering/project/busec/cover", // 封面
  "/soldering/project/busec/summary", // 焊材汇总表
  "/soldering/project/busec/wpsProject", // 项目wps
  "/soldering/project/busec/heatTreatment", // 热处理工艺
  "/soldering/project/busec/delivery", // 交付资料
  "/soldering/project/busec/nodeWelding", // 节点焊接任务
];

/**
 * 为指定路由动态添加 multiTab 属性
 * @param {Array} routes - 路由数组
 * @returns {Array} - 更新后的路由数组
 */
function addMultiTabToRoutes(routes) {
  const updatedRoutes = JSON.parse(JSON.stringify(routes)); // 深拷贝避免修改原始数据

  function processRoutes(routesList) {
    routesList.forEach((route) => {
      // 检查当前路由路径是否在多标签页列表中
      if (multiTabRoutes.includes(route.path)) {
        if (!route.meta) {
          route.meta = {};
        }
        route.meta.multiTab = true;
      }

      // 递归处理子路由
      if (route.children && Array.isArray(route.children)) {
        processRoutes(route.children);
      }
    });
  }

  processRoutes(updatedRoutes);
  return updatedRoutes;
}

// 修改 initTags 函数
function initTags() {
  // 动态添加 multiTab 属性到路由
  const processedRoutes = addMultiTabToRoutes(routes.value);
  const res = filterAffixTags(processedRoutes);
  affixTags.value = res;
  const tagsViewStore = useTagsViewStore();
  for (const tag of res) {
    // Must have tag name
    if (tag.name) {
      tagsViewStore.addVisitedView(tag);
    }
  }
  tagsViewStore.visitedViews = [
    ...tagsViewStore.visitedViews.filter((tag) => tag.meta?.affix),
    ...tagsViewStore.visitedViews.filter((tag) => !tag.meta?.affix),
  ];
}

// 修改路由监听
// watch(route, () => {
//   // 动态为当前路由添加 multiTab 属性
//   const currentRoute = { ...route };
//   if (multiTabRoutes.includes(currentRoute.path)) {
//     if (!currentRoute.meta) {
//       currentRoute.meta = {};
//     }
//     currentRoute.meta.multiTab = true;
//   }

//   addTags(currentRoute);
//   moveToCurrentTag();
// });

// 修改路由监听，当用户明确导航到不同二级菜单时切换过滤模式

// 确保路由监听器正确工作
watch(
  () => route.fullPath,
  (newPath, oldPath) => {
    console.log("路由变化:", oldPath, "----------------------->", newPath);

    // 检查当前路由是否在多标签页路由列表中
    const currentPath = route.path;
    const isMultiTabRoute = multiTabRoutes.includes(currentPath);

    // 动态为当前路由添加 multiTab 属性
    const currentRoute = { ...route };
    if (isMultiTabRoute) {
      if (!currentRoute.meta) {
        currentRoute.meta = {};
      }
      currentRoute.meta.multiTab = true;
    }

    addTags(currentRoute);
    moveToCurrentTag();
  },
  { immediate: true, deep: true }
);

// 修改 addTags 函数以接受自定义路由对象
// function addTags(customRoute = null) {
//   const targetRoute = customRoute || route;
//   const { name, path, query, params, meta } = targetRoute;

//   // 允许所有路由，包括首页路由
//   if (name) {
//     // 检查是否为支持多标签页的路由
//     const enableMultiTab = meta?.multiTab || multiTabRoutes.includes(path);

//     if (enableMultiTab) {
//       // 对于支持多标签页的路由，使用完整信息添加
//       useTagsViewStore().addView({
//         ...targetRoute,
//         meta: {
//           ...meta,
//           multiTab: true,
//         },
//       });
//     } else {
//       useTagsViewStore().addView(targetRoute);
//     }
//   }
// }

// 修改 addTags 函数，确保它能正确处理 multiTab 路由
// function addTags(customRoute = null) {
//   const targetRoute = customRoute || route;
//   const { name, path, query, params, meta, fullPath } = targetRoute;

//   // 允许所有路由，包括首页路由
//   if (name) {
//     // 检查是否为支持多标签页的路由
//     const enableMultiTab = meta?.multiTab || multiTabRoutes.includes(path);

//     if (enableMultiTab) {
//       // 检查是否已经存在相同的完整路径标签
//       const existingTag = visitedViews.value.find(
//         (tag) => tag.fullPath === fullPath
//       );

//       if (!existingTag) {
//         // 如果不存在相同完整路径的标签，则添加新标签
//         useTagsViewStore().addView({
//           ...targetRoute,
//           meta: {
//             ...meta,
//             multiTab: true,
//           },
//         });
//       } else {
//         // 如果已存在，但当前激活的不是这个标签，也添加一次
//         if (!isActive(existingTag)) {
//           useTagsViewStore().addView({
//             ...targetRoute,
//             meta: {
//               ...meta,
//               multiTab: true,
//             },
//           });
//         }
//       }
//     } else {
//       useTagsViewStore().addView(targetRoute);
//     }
//   }
// }

// 修改 currentSecondLevelPath 计算属性，正确获取二级菜单路径
// const currentSecondLevelPath = computed(() => {
//   // 从当前路由路径获取二级路径
//   const pathParts = route.path.split("/").filter((part) => part !== "");

//   if (pathParts.length >= 2) {
//     // 返回前两级路径，例如 /soldering/project
//     return "/" + pathParts[0] + "/" + pathParts[1];
//   } else if (pathParts.length === 1) {
//     // 如果只有一级路径，返回一级路径
//     return "/" + pathParts[0];
//   }

//   return "/";
// });

const currentSecondLevelPath = computed(() => {
  const pathParts = route.path.split("/").filter((part) => part !== "");

  if (pathParts.length >= 2) {
    const result = "/" + pathParts[0] + "/" + pathParts[1];
    console.log("当前二级菜单路径:", result);
    return result;
  } else if (pathParts.length === 1) {
    const result = "/" + pathParts[0];
    console.log("当前一级菜单路径:", result);
    return result;
  }

  console.log("返回默认路径:/");
  return "/";
});

// 修改标签页过滤功能，确保在项目切换时正确显示
// const filteredVisitedViews = computed(() => {
//   // 如果当前路由是首页或没有具体的二级菜单路径，显示所有标签页
//   if (
//     route.path === "/index" ||
//     !currentSecondLevelPath.value ||
//     currentSecondLevelPath.value === "/"
//   ) {
//     return visitedViews.value;
//   }

//   // 获取当前二级菜单下的标签页
//   const currentMenuTags = visitedViews.value.filter((tag) => {
//     // 总是显示固定标签页（affix）和首页
//     if (tag.meta.affix || tag.path === "/index") {
//       return true;
//     }

//     // 检查标签页是否属于当前二级菜单
//     const tagSecondLevelPath = getSecondLevelPath(tag.path);
//     return tagSecondLevelPath === currentSecondLevelPath.value;
//   });

//   // 如果当前菜单下没有标签页，但当前路由属于该菜单，至少显示当前标签
//   if (currentMenuTags.length <= 1) {
//     const currentRouteSecondLevelPath = getSecondLevelPath(route.path);
//     if (currentRouteSecondLevelPath === currentSecondLevelPath.value) {
//       const currentTag = visitedViews.value.find(
//         (tag) => tag.fullPath === route.fullPath
//       );
//       if (currentTag) {
//         return [currentTag].concat(
//           currentMenuTags.filter(
//             (tag) => tag.meta.affix || tag.path === "/index"
//           )
//         );
//       }
//     }
//   }

//   return currentMenuTags;
// });
// 修改 filteredVisitedViews 计算属性 - 临时放宽过滤条件
// const filteredVisitedViews = computed(() => {
//   console.log(
//     "currentSecondLevelPath 222222222222222222",
//     currentSecondLevelPath
//   );
//   // 检查当前是否在多标签页路由中
//   const isOnMultiTabRoute = multiTabRoutes.some((routePath) =>
//     route.path.startsWith(routePath)
//   );

//   if (!isOnMultiTabRoute) {
//     // 如果不在多标签页路由中，显示所有标签页
//     return visitedViews.value;
//   }

//   // 如果在多标签页路由中，应用过滤
//   if (
//     route.path === "/index" ||
//     !currentSecondLevelPath.value ||
//     currentSecondLevelPath.value === "/"
//   ) {
//     return visitedViews.value;
//   }

//   const currentMenuTags = visitedViews.value.filter((tag) => {
//     // 总是显示固定标签页（affix）和首页
//     if (tag.meta.affix || tag.path === "/index") {
//       return true;
//     }

//     const tagSecondLevelPath = getSecondLevelPath(tag.path);
//     return tagSecondLevelPath === currentSecondLevelPath.value;
//   });

//   // 如果没有找到当前菜单的标签页，显示所有标签页
//   if (currentMenuTags.length === 0) {
//     return visitedViews.value;
//   }

//   return currentMenuTags;
// });
// 修改 filteredVisitedViews 计算属性 - 简化版本
const filteredVisitedViews = computed(() => {
  return visitedViews.value;
});
// 更简洁的过滤逻辑
// const filteredVisitedViews = computed(() => {
//   console.log(
//     "currentSecondLevelPath 222222222222222222",
//     currentSecondLevelPath
//   );
//   // 检查当前是否在多标签页路由中
//   const isOnMultiTabRoute = multiTabRoutes.some((routePath) =>
//     route.path.startsWith(routePath)
//   );

//   // 如果不在多标签页路由中，显示所有标签页
//   if (!isOnMultiTabRoute) {
//     return visitedViews.value;
//   }

//   // 获取当前二级菜单路径
//   const currentPathParts = route.path.split("/").filter((p) => p !== "");
//   const currentSecondLevel =
//     currentPathParts.length >= 2
//       ? "/" + currentPathParts[0] + "/" + currentPathParts[1]
//       : route.path;

//   // 过滤标签页
//   const filtered = visitedViews.value.filter((tag) => {
//     // 总是显示固定标签页和首页
//     if (tag.meta.affix || tag.path === "/index") {
//       return true;
//     }

//     // 检查标签页是否属于当前二级菜单
//     const tagPathParts = tag.path.split("/").filter((p) => p !== "");
//     const tagSecondLevel =
//       tagPathParts.length >= 2
//         ? "/" + tagPathParts[0] + "/" + tagPathParts[1]
//         : tag.path;

//     return tagSecondLevel === currentSecondLevel;
//   });

//   // 如果当前二级菜单下没有标签页，至少显示当前激活的标签
//   if (filtered.length === 0) {
//     const currentTag = visitedViews.value.find(
//       (tag) => tag.fullPath === route.fullPath
//     );
//     if (currentTag) {
//       return [currentTag];
//     }
//     return visitedViews.value;
//   }

//   return filtered;
// });

// 修改 addTags 函数
// 简化版本，专注于解决项目切换问题
// function addTags(customRoute = null) {
//   const targetRoute = customRoute || route;
//   const { name, path, query, params, meta, fullPath } = targetRoute;

//   // 允许所有路由，包括首页路由
//   if (name) {
//     // 检查是否为支持多标签页的路由
//     const isMultiTabRoute = multiTabRoutes.includes(path);

//     if (isMultiTabRoute) {
//       // 为多标签页路由强制添加标签
//       useTagsViewStore().addView({
//         ...targetRoute,
//         meta: {
//           ...meta,
//           multiTab: true,
//         },
//       });
//     } else {
//       // 对于非多标签页路由，使用原有逻辑
//       useTagsViewStore().addView(targetRoute);
//     }
//   }
// }
function addTags(customRoute = null) {
  const targetRoute = customRoute || route;
  const { name, path, query, params, meta, fullPath } = targetRoute;

  // 允许所有路由，包括首页路由
  if (name) {
    // 检查是否为支持多标签页的路由
    const isMultiTabRoute = multiTabRoutes.includes(path);

    if (isMultiTabRoute) {
      console.log("多标签页路由处理:", path, query, params);

      // 为多标签页路由强制添加新标签页，即使路径相同但参数不同
      // 创建一个带有唯一标识的路由对象
      const enhancedRoute = {
        ...targetRoute,
        meta: {
          ...meta,
          multiTab: true,
        },
        // 确保 fullpath 包含所有参数
        fullPath: fullPath,
      };

      // 检查是否已存在相同的完整路径标签
      const existingTagIndex = visitedViews.value.findIndex(
        (tag) => tag.fullPath === fullPath
      );

      if (existingTagIndex === -1) {
        // 如果不存在，则添加新标签
        useTagsViewStore().addView(enhancedRoute);
      } else {
        // 如果已存在，但在不同项目间切换，也要确保标签存在
        console.log("标签已存在，但继续处理:", fullPath);
        // 更新标签（这会移动标签到最近访问位置）
        useTagsViewStore().updateVisitedView(enhancedRoute);
      }
    } else {
      // 对于非多标签页路由，使用原有逻辑
      useTagsViewStore().addView(targetRoute);
    }
  }
}

// 为特定的多标签页路由提供强制添加功能
function forceAddMultiTabView(targetRoute) {
  const { name, path, query, params, meta, fullPath } = targetRoute;

  // 强制添加新标签页，即使是相同路由不同参数
  const newView = {
    ...targetRoute,
    // 添加一个时间戳或唯一标识，确保标签页被视为新标签
    fullPath: `${fullPath}?_t=${Date.now()}`,
    meta: {
      ...meta,
      multiTab: true,
    },
  };

  useTagsViewStore().addView(newView);
}

// 同时修改 getSecondLevelPath 函数，确保一致性
// 确保 getSecondLevelPath 函数正确提取二级路径
function getSecondLevelPath(routePath) {
  const pathParts = routePath.split("/").filter((part) => part !== "");
  if (pathParts.length >= 2) {
    const result = "/" + pathParts[0] + "/" + pathParts[1]; // 返回前两级路径，如 /soldering/project
    console.log(`路径 ${routePath} 的二级路径是: ${result}`);
    return result;
  } else if (pathParts.length === 1) {
    const result = "/" + pathParts[0];
    console.log(`路径 ${routePath} 的一级路径是: ${result}`);
    return result;
  }
  console.log(`路径 ${routePath} 返回默认路径: /`);
  return "/";
}

// 也可以创建一个方法来动态添加新的多标签页路由
function addMultiTabRoute(routePath) {
  if (!multiTabRoutes.includes(routePath)) {
    multiTabRoutes.push(routePath);
  }
}

// 以及移除多标签页路由的方法
function removeMultiTabRoute(routePath) {
  const index = multiTabRoutes.indexOf(routePath);
  if (index > -1) {
    multiTabRoutes.splice(index, 1);
  }
}
</script>

<style lang="scss" scoped>
@import "@/assets/styles/variables.module.scss";

.tags-view-container {
  height: 30px;
  width: 100%;
  // background: var(--tags-view-bg);
  background: #3f444d;
  /* 移除直接的底部边框 */
  position: fixed;
  top: 76px;
  left: 0;
  z-index: 1000;
  transition: padding-left 0.28s;
  padding-left: $base-sidebar-width;

  /* 使用伪元素创建底部边框 */
  &::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 1px;
    background-color: #7ccfff;
    z-index: 5;
    /* 保留发光效果但调整强度 */
    box-shadow: 0 0 4px 0 #7ccfff;
    /* 为活动标签的位置创建间隙 */
    background-image: linear-gradient(to right, #7ccfff, #7ccfff);
    background-size: 100% 1px;
    background-repeat: no-repeat;
  }

  .hideSidebar & {
    padding-left: 54px;
  }
  .sidebarHide & {
    padding-left: 54px;
  }
  .app-wrapper.sidebarHide & {
    padding-left: 0;
  }

  .tags-view-wrapper {
    .tags-view-item {
      display: inline-block;
      position: relative;
      cursor: pointer;
      height: 26px;
      line-height: 26px;
      margin: 4px 5px 0 0;
      color: #c0c0c0;
      padding: 0 26px 0 10px;
      font-size: 11px; /* 保留小字体 */
      background-color: transparent;
      border: none;
      z-index: 6;
      /* 优化文字渲染 */
      font-weight: 500; /* 增加字重使文字更清晰 */
      letter-spacing: 0.3px;
      -webkit-font-smoothing: antialiased; /* 提高字体渲染清晰度 */
      -moz-osx-font-smoothing: grayscale;

      &.active {
        color: #60c5ff !important;
        position: relative;
        z-index: 7;
        /* 为活动标签添加适当的文字发光效果 */
        text-shadow: 0 0 1px rgba(96, 197, 255, 0.2); /* 非常轻微的发光 */

        &::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          bottom: 0;
          width: calc(100% - 12px);
          border-top: 1px solid #7ccfff;
          /* 移除阴影 */
          z-index: 1;
        }

        &::after {
          content: "";
          position: absolute;
          right: 0;
          top: 0;
          width: 12px;
          height: 26px;
          transform-origin: bottom right;
          transform: skewX(20deg);
          border-top: 1px solid #7ccfff;
          border-right: 1px solid #7ccfff;
          /* 移除阴影 */
          z-index: 1;
        }

        .bottom-border-left {
          position: absolute;
          left: 0;
          bottom: 0;
          width: 8%;
          height: 2px;
          background-color: #3f444d;
          z-index: 8;
          /* 移除阴影 */
        }

        .bottom-border-middle {
          position: absolute;
          left: 9%;
          width: 71%;
          bottom: 0;
          height: 2px;
          background-color: #7ccfff;
          z-index: 8;
          /* 保留中间部分的发光，但减弱强度 */
          box-shadow: 0 0 3px 0 rgba(124, 207, 255, 0.5);
        }

        .bottom-border-right {
          position: absolute;
          right: 0;
          bottom: 0;
          width: 20%;
          height: 2px;
          background-color: #3f444d;
          transform-origin: bottom right;
          transform: skewX(20deg);
          z-index: 8;
          /* 移除阴影 */
        }
      }

      .el-icon-close {
        position: absolute;
        right: 5px;
        top: 50%;
        transform: translateY(-50%);
        z-index: 9;
      }
    }
  }

  .contextmenu {
    margin: 0;
    background: var(--el-bg-color-overlay, #fff);
    z-index: 3000;
    position: absolute;
    list-style-type: none;
    padding: 5px 0;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 400;
    color: var(--tags-item-text, #333);
    box-shadow: 2px 2px 3px 0 rgba(0, 0, 0, 0.3);
    border: 1px solid var(--el-border-color-light, #e4e7ed);

    li {
      margin: 0;
      padding: 7px 16px;
      cursor: pointer;

      &:hover {
        background: var(--tags-item-hover, #eee);
      }
    }
  }
}
</style>

<style lang="scss">
//reset element css of el-icon-close
.tags-view-wrapper {
  .tags-view-item {
    .el-icon-close {
      width: 16px;
      height: 16px;
      vertical-align: middle;
      border-radius: 50%;
      text-align: center;
      transition: all 0.3s cubic-bezier(0.645, 0.045, 0.355, 1);
      transform-origin: 100% 50%;
      position: relative;
      overflow: hidden;
      line-height: 7px;

      &::before,
      &::after {
        content: "";
        position: absolute;
        top: 50%;
        left: 50%;
        height: 1px;
        width: 10px;
        background-color: currentColor;
        transition: background-color 0.3s;
      }

      &::before {
        transform: translate(-50%, -50%) rotate(45deg);
      }

      &::after {
        transform: translate(-50%, -50%) rotate(-45deg);
      }

      &:hover {
        background-color: var(--tags-close-hover, #b4bccc);
        color: #fff;
        width: 12px !important;
        height: 12px !important;
      }
    }
  }
}
</style>
