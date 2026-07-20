<template>
  <div class="sidebar-container">
    <div
      v-if="(showDefaultContent || showIndex2 || route.path === '/index') && showIndex2"
    >
      <index2
        v-if="appStore.sidebar.opened || route.path === '/index'"
        @update-bottom-logo-hidden="handleIndex2BottomLogoHidden"
      ></index2>
      <div v-else></div>
    </div>
    <div v-else>
      <div class="module-tabs" v-show="appStore.sidebar.opened">
        <!-- {{ thirdLevelMenus }} -->
        <button
          v-for="(thirdMenu, index) in thirdLevelMenus"
          :key="thirdMenu.path || index"
          class="module-tab"
          :class="{ active: activeModuleTab === thirdMenu.path }"
          @click="switchModule(thirdMenu.path, thirdMenu)"
        >
          <!-- {{ thirdMenu.meta?.title || thirdMenu.name || "菜单" }} -->
          {{ currentLang === "zh-CN" ? thirdMenu.meta.title : thirdMenu.meta.titleEn }}
        </button>
      </div>

      <!-- 收起菜单时的图标 -->
      <div class="collapsed-menu-icons" v-show="!appStore.sidebar.opened">
        <div
          class="icon-item"
          v-for="(item, index) in filteredFourthLevelMenus"
          :key="item.path || index"
          :class="{
            active: activeItem === item.path || activeItem === item.name,
          }"
        >
          <!-- {{ item.meta?.icon }} -->
          <!-- <svg-icon
            :icon-class="
              activeItem === item.path || activeItem === item.name
                ? item.meta?.icon + '_select'
                : item.meta?.icon
            "
            class-name="icon"
            style="height: 25px; width: 25px; margin: 10px"
            @click="handleFourthLevelMenuClick(item)"
          /> -->
          <svg-icon
            :icon-class="item.meta?.icon"
            class-name="icon"
            style="height: 25px; width: 25px; margin: 10px"
            @click="handleFourthLevelMenuClick(item)"
          />
          <!-- <img
            @click="handleFourthLevelMenuClick(item)"
            :src="
              activeItem === item.path || activeItem === item.name
                ? getMenuIconCheck(index)
                : getMenuIcon(index)
            "
            :alt="'Menu ' + (index + 1)"
          /> -->
        </div>
        <!-- <div class="icon-item">
        <img src="@/assets/left_menuicon/left_menu1.png" alt="Menu 1" />
      </div> -->
        <!-- <div class="icon-item">
        <img src="@/assets/left_menuicon/left_menu1.png" alt="Menu 1" />
      </div>
      <div class="icon-item">
        <img
          style="width: 35px !important; height: 35px !important"
          src="@/assets/left_menuicon/left_menu2.png"
          alt="Menu 2"
        />
      </div>
      <div class="icon-item">
        <img src="@/assets/left_menuicon/left_menu3.png" alt="Menu 3" />
      </div>
      <div class="icon-item">
        <img src="@/assets/left_menuicon/left_menu4.png" alt="Menu 4" />
      </div>
      <div class="icon-item">
        <img src="@/assets/left_menuicon/left_menu5.png" alt="Menu 5" />
      </div> -->
      </div>

      <div class="card-box" v-if="appStore.sidebar.opened">
        <!-- <div class="inner-card" v-if="activeModuleTab !== 'resource'">
        <div class="icon-container">
            <div
              class="icon-item"
              :class="{ 'active': activeIcon === 'add' }"
              @click="switchIcon('add')"
            >
              <img v-if="activeIcon === 'add'" src="@/assets/left_icons/add_activ.svg" alt="Add">
              <img v-else src="@/assets/left_icons/add.svg" alt="Add">
            </div>
            <div
              class="icon-item"
              :class="{ 'active': activeIcon === 'delete' }"
              @click="switchIcon('delete')"
            >
              <img v-if="activeIcon === 'delete'" src="@/assets/left_icons/delete_activ.svg" alt="Delete">
              <img v-else src="@/assets/left_icons/delete.svg" alt="Delete">
            </div>
            <div
              class="icon-item"
              :class="{ 'active': activeIcon === 'file' }"
              @click="switchIcon('file')"
            >
              <img v-if="activeIcon === 'file'" src="@/assets/left_icons/file_activ.svg" alt="File">
              <img v-else src="@/assets/left_icons/file.svg" alt="File">
            </div>
            <div
              class="icon-item"
              :class="{ 'active': activeIcon === 'search' }"
              @click="switchIcon('search')"
            >
              <img v-if="activeIcon === 'search'" src="@/assets/left_icons/search_activ.svg" alt="Search">
              <img v-else src="@/assets/left_icons/search.svg" alt="Search">
            </div>
        </div>
      </div> -->

        <!-- 新增：搜索框容器 -->
        <div v-show="showSearchBox" class="search-box-container">
          <el-input
            v-model="searchTerm"
            placeholder="输入关键字搜索"
            clearable
            size="small"
            prefix-icon="el-icon-search"
          />
        </div>

        <!-- 列表盒子容器 -->
        <div class="list-container" :style="{ height: listContainerHeight }">
          <el-scrollbar>
            <!-- 四级菜单列表 -->
            <div class="list-wrapper">
              <!-- 调试信息 (开发环境可见) -->
              <div
                v-if="false"
                style="
                  background: #f0f0f0;
                  padding: 10px;
                  margin: 5px;
                  font-size: 12px;
                  color: #666;
                  border-radius: 4px;
                "
              >
                调试信息:<br />
                activeModuleTab: {{ activeModuleTab }}<br />
                fourthLevelMenus.length: {{ fourthLevelMenus.length }}<br />
                filteredFourthLevelMenus.length:
                {{ filteredFourthLevelMenus.length }}<br />
                searchTerm: "{{ searchTerm }}"<br />
                isLoadingFourthLevelMenus: {{ isLoadingFourthLevelMenus }}<br />
                loadError: {{ loadError }}
              </div>

              <!-- 加载中状态 -->
              <div v-if="isLoadingFourthLevelMenus" class="loading-state">
                <el-icon class="is-loading"><Loading /></el-icon>
                <span>加载中...</span>
              </div>

              <!-- 错误状态 -->
              <div v-else-if="loadError" class="error-state">
                <el-icon><Warning /></el-icon>
                <span>{{ loadError }}</span>
                <el-button size="small" type="primary" @click="loadProjectTreeData()"
                  >重试</el-button
                >
              </div>

              <!-- 未选择三级菜单的提示 -->
              <div v-else-if="!activeModuleTab" class="empty-state">
                <span>请选择上方的菜单标签页</span>
              </div>

              <!-- 有搜索但无结果 -->
              <div
                v-else-if="searchTerm.trim() && filteredFourthLevelMenus.length === 0"
                class="empty-state"
              >
                <span>搜索无结果</span>
              </div>

              <!-- 没有四级菜单项（这是主要的空状态） -->
              <div v-else-if="fourthLevelMenus.length === 0" class="empty-state">
                <span>{{ t("menu.noMoenu") }}</span>
              </div>

              <!-- 四级菜单项渲染 -->
              <!-- <template v-else>
                <div
                  v-for="(item, index) in filteredFourthLevelMenus"
                  :key="item.path || item.name || index"
                  class="list-item"
                  :class="{
                    active:
                      activeItem === item.path || activeItem === item.name,
                  }"
                >
                  <div
                    class="list-item-content"
                    @click="handleFourthLevelMenuClick(item)"
                  >
                    <span class="item-name">
                      {{
                        currentLang === "zh-CN"
                          ? item.meta.title
                          : item.meta.titleEn
                      }}
                    </span>
                  </div>
                </div>
              </template> -->
              <template v-else>
                <div
                  v-for="(item, index) in filteredFourthLevelMenus"
                  :key="item.path || item.name || index"
                  class="list-item"
                  :class="{
                    active: activeItem === item.path || activeItem === item.name,
                  }"
                >
                  <div
                    class="list-item-content"
                    @click="handleFourthLevelMenuClick(item)"
                  >
                    <span class="item-name">
                      {{ currentLang === "zh-CN" ? item.meta.title : item.meta.titleEn }}
                    </span>
                    <!-- 如果有第五级菜单，显示展开图标 -->
                    <span
                      v-if="item.children && item.children.length > 0"
                      class="toggle-icon"
                      :class="{
                        expanded: expandedFifthLevelItems.includes(
                          item.path || item.name,
                        ),
                      }"
                      @click.stop="toggleFifthLevel(item.path || item.name)"
                    >
                      ▼
                    </span>
                  </div>

                  <!-- 第五级菜单 -->
                  <div
                    v-if="item.children && item.children.length > 0"
                    class="fifth-level-list"
                    :class="{
                      visible: expandedFifthLevelItems.includes(item.path || item.name),
                    }"
                  >
                    <div
                      v-for="(fifthItem, fifthIndex) in item.children"
                      :key="fifthItem.path || fifthItem.name || fifthIndex"
                      class="fifth-level-item"
                      :class="{
                        active:
                          activeFifthItem === fifthItem.path ||
                          activeFifthItem === fifthItem.name,
                      }"
                    >
                      <div
                        class="fifth-level-content"
                        @click="handleFifthLevelMenuClick(fifthItem)"
                      >
                        <span class="bullet">•</span>
                        <span class="item-name">
                          {{
                            currentLang === "zh-CN"
                              ? fifthItem.meta.title
                              : fifthItem.meta.titleEn
                          }}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </template>
            </div>
          </el-scrollbar>
        </div>
      </div>

      <!-- 详情面板 - 暂时隐藏 -->
      <!--
    <div class="detail-panel" v-if="appStore.sidebar.opened && showDetailPanel">
      <div class="detail-header" @click="toggleDetailPanel">
        <div class="detail-title">{{ detailTitle }}</div>
        <div class="detail-toggle">
          <span class="arrow" :class="{ 'expanded': isDetailExpanded }">&#9662;</span>
        </div>
      </div>

      <div class="detail-content-wrapper" v-show="isDetailExpanded">
        <el-scrollbar height="calc(100vh - 530px)" always>
          <div v-if="detailLoading" class="loading-state" style="padding: 10px; font-size: 13px; color: #ccc;">
            <el-icon class="is-loading"><Loading /></el-icon>
            <span>加载中...</span>
          </div>
          <div v-else-if="!detailItems || detailItems.length === 0" class="empty-state" style="padding: 10px; font-size: 13px; color: #aaa;">
            <span>暂无菜单项</span>
          </div>
          <div v-else class="detail-items">
            <div
              v-for="item in detailItems"
              :key="item.id"
              class="detail-item"
              :class="{ 'active': activeDetailItem === item.id }"
              @click="switchDetailItem(item)"
            >
              <span class="bullet">•</span>
              {{ item.name }}
            </div>
          </div>
        </el-scrollbar>
      </div>
    </div>
    --></div>

    <hamburger
      :is-active="appStore.sidebar.opened"
      class="hamburger-container"
      @toggleClick="toggleSideBar"
    />
    <!-- 旧的原生菜单，默认隐藏 -->
    <el-scrollbar
      v-if="showMenuContent && !hideOriginalMenu"
      wrap-class="scrollbar-wrapper"
    >
      <el-menu
        :default-active="activeMenu"
        :collapse="isCollapse"
        :background-color="getMenuBackground"
        :text-color="getMenuTextColor"
        :unique-opened="true"
        :active-text-color="theme"
        :collapse-transition="false"
        mode="vertical"
        :class="sideTheme"
      >
        <sidebar-item
          v-for="(route, index) in filteredSidebarRoutes"
          :key="route.path + index"
          :item="route"
          :base-path="route.path"
        />
      </el-menu>
    </el-scrollbar>

    <!-- 底部Logo盒子 -->
    <!-- <div
      class="bottom-logo-box"
      v-show="!showDefaultContent && appStore.sidebar.opened && !hideBottomLogoByIndex2"
    >
      <img class="logo-image" src="@/assets/images/left_menu_logo.png" alt="Logo" />
    </div> -->
  </div>
</template>

<script setup name="Sidebar">
import { computed, ref, onMounted, onBeforeUnmount, watch, nextTick } from "vue"
import index2 from "./index2.vue"
import { useRoute, useRouter } from "vue-router"
import SidebarItem from "./SidebarItem"
import Hamburger from "@/components/Hamburger/index.vue"
import variables from "@/assets/styles/variables.module.scss"
import useAppStore from "@/store/modules/app"
import useSettingsStore from "@/store/modules/settings"
import usePermissionStore from "@/store/modules/permission"
import { projectonleInfo, deleteProjectInfo } from "@/api/maintree/lefttree"
import { isHttp } from "@/utils/validate"
import { ElMessage, ElMessageBox } from "element-plus"
// 导入ElementPlus图标
import { Loading, Warning } from "@element-plus/icons-vue"
// 导入项目树菜单API
import { projectTreeMenu } from "@/api/maintree/lefttree"
// 导入事件总线
import eventBus, { EVENT_NAMES } from "@/utils/eventBus"
import { useI18n } from "vue-i18n"
const { t } = useI18n()

const route = useRoute()
const router = useRouter()
const appStore = useAppStore()
const settingsStore = useSettingsStore()
const permissionStore = usePermissionStore()

// 获取语言
const currentLang = ref(
  localStorage.getItem("ruoyi-lang") ? localStorage.getItem("ruoyi-lang") : "zh-CN",
)

const sidebarRouters = computed(() => permissionStore.sidebarRouters)
console.log("sidebarRouters 99999999999999999fffffff", sidebarRouters.value)
const sideTheme = computed(() => settingsStore.sideTheme)
const theme = computed(() => settingsStore.theme)
const isCollapse = computed(() => !appStore.sidebar.opened)
const activeModule = computed(() => appStore.activeModule)
const showIndex2 = ref(false)
const hideBottomLogoByIndex2 = ref(false)

const handleIndex2BottomLogoHidden = hidden => {
  hideBottomLogoByIndex2.value = hidden
}

// 控制是否完全隐藏原始菜单
const hideOriginalMenu = ref(true) // 默认隐藏原始菜单

// 控制是否显示菜单内容
const showMenuContent = ref(true) // 默认显示菜单内容

// 当前激活的模块选项卡 - 修改初始值
const activeModuleTab = ref("") // 改为空字符串，等待动态设置

// 监听store中的activeResourceTab变化，自动切换到资源标签页
// watch(
//   () => appStore.activeResourceTab,
//   (newValue) => {
//     // 移除原有的资源标签页切换逻辑
//   }
// );

watch(
  () => appStore.activeTopNavMenu,
  newTopNavMenu => {
    if (newTopNavMenu !== "/soldering/project") {
      showIndex2.value = false
      hideBottomLogoByIndex2.value = false
    } else {
      showIndex2.value = true
    }
  },
  { immediate: true },
)

const showDefaultContent = computed(() => {
  const specificRoutes = [
    "/soldering/project/busec/projectManagement",
    "/soldering/project/busec/cover",
    "/soldering/project/busec/GYHJXM001",
    "/soldering/project/busec/weldedSplice",
    "/soldering/project/busec/summary",
    "/soldering/project/resource/wps",
    "/soldering/project/resource/pqr",
    "/soldering/project/resource/examination",
    "/soldering/project/resource/welderInformation",
    "/soldering/project/resource/motherLibrary",
    "/soldering/project/busec/wpsProject",
    "/soldering/project/busec/heatTreatment",
    "/soldering/project/busec/nodeWelding",
    "/soldering/project/busec/delivery",
    "/soldering/project/resource/weldingRequisition",
    "/soldering/project/resource/weldingRecord",
    "/soldering/project/resource/ncr",
    "/soldering/project/resource/Mucai",
    "/index",
  ]
  console.log("showDefaultContent", route.path)
  return specificRoutes.includes(route.path)
})

// 新增：当前激活的图标
const activeIcon = ref("add") // 默认选中"Add"图标

// 新增：控制搜索框显示
const showSearchBox = ref(false)
// 新增：搜索关键词
const searchTerm = ref("")

// 新增：当前激活的收起菜单图标
const activeCollapsedIcon = ref(1) // 默认选中第一个图标

// 新增：列表数据加载状态 - 保持但主要用于错误状态显示
const loading = ref(false)
const loadError = ref(null)

// 新增：列表数据 (从API获取) - 保持向后兼容
const listItems = ref([])

// 新增：当前激活的列表项 - 改为用于四级菜单
const activeItem = ref("") // 改为字符串，存储path

// 新增：已展开项的ID集合 - 暂时保留但不使用
const expandedItems = ref([])

// 新增：详情面板控制 - 暂时保留但不使用
const showDetailPanel = ref(false) // 默认隐藏详情面板
const isDetailExpanded = ref(true) // 默认展开详情面板
const detailTitle = ref("") // 详情面板标题
const detailLoading = ref(false) // Add this line

// 新增：详情面板列表数据 - 暂时保留但不使用
const detailItems = ref([])

// 新增：当前激活的详情列表项 - 暂时保留但不使用
const activeDetailItem = ref(5) // 默认选中第5个列表项

// 新增：获取资源菜单
const resourceMenus = computed(() => permissionStore.resourceMenus)

// 新增：当前选中的资源菜单项
const activeResourceItem = ref("")

// 新增：过滤后的资源菜单
const filteredResourceMenus = computed(() => {
  const term = searchTerm.value.trim().toLowerCase()
  if (!term) {
    return resourceMenus.value
  }

  return resourceMenus.value.filter(
    item => item.meta && item.meta.title && item.meta.title.toLowerCase().includes(term),
  )
})

// 新增：获取当前选中二级菜单的三级菜单列表（用于生成标签页）
const thirdLevelMenus = computed(() => {
  // if (route.path == "/index") {
  //   return;
  // }
  // 方法1：优先使用store中的activeTopNavMenu（响应式）
  const activeTopNavMenu = appStore.activeTopNavMenu
  if (activeTopNavMenu) {
    const menus = permissionStore.getThirdLevelMenus(activeTopNavMenu)
    if (menus && menus.length > 0) {
      return menus
    }
  }

  // 方法2：从TopNav组件获取当前选中的二级菜单路径（备用）
  const topNavComponent = document.querySelector(".topmenu-container")
  if (topNavComponent) {
    const activeMenuItem = topNavComponent.querySelector(".el-menu-item.is-active")
    if (activeMenuItem) {
      const activeMenuPath = activeMenuItem.getAttribute("index")
      if (activeMenuPath) {
        console.log("从TopNav获取的二级菜单路径:", activeMenuPath)
        const menus = permissionStore.getThirdLevelMenus(activeMenuPath)
        console.log("从TopNav路径获取的三级菜单:", menus)
        if (menus && menus.length > 0) {
          return menus
        }
      }
    }
  }

  // 方法3：如果无法从TopNav获取，则使用当前路由匹配
  const currentPath = route.path
  console.log("基于当前路径获取三级菜单:", currentPath)

  // 查找当前路径对应的二级菜单
  const topRouters = permissionStore.topbarRouters
  if (!topRouters || topRouters.length === 0) {
    console.log("没有可用的顶部路由")
    return []
  }

  // 标准化路径的辅助函数
  const normalizePath = path => {
    if (!path) return ""
    return path.replace(/^\/+/, "").replace(/\/+$/, "").toLowerCase()
  }

  const normalizedCurrentPath = normalizePath(currentPath)
  console.log("标准化的当前路径:", normalizedCurrentPath)

  // 查找匹配的二级菜单
  let bestMatch = null
  let bestScore = 0

  for (const topMenu of topRouters) {
    if (topMenu.children && topMenu.children.length > 0) {
      for (const secondMenu of topMenu.children) {
        let secondMenuFullPath = ""
        if (secondMenu.path.startsWith("/") || secondMenu.path.startsWith("http")) {
          secondMenuFullPath = secondMenu.path
        } else {
          const topMenuPath = topMenu.path.endsWith("/")
            ? topMenu.path.slice(0, -1)
            : topMenu.path
          secondMenuFullPath = `${topMenuPath}/${secondMenu.path}`
        }

        const normalizedSecondMenuPath = normalizePath(secondMenuFullPath)

        // 检查当前路径是否匹配二级菜单路径
        if (
          normalizedCurrentPath.startsWith(normalizedSecondMenuPath) &&
          normalizedSecondMenuPath
        ) {
          const score = normalizedSecondMenuPath.length
          if (score > bestScore) {
            bestScore = score
            bestMatch = secondMenu
            console.log(
              "找到更好的匹配二级菜单:",
              secondMenu,
              "路径:",
              secondMenuFullPath,
              "分数:",
              score,
            )
          }
        }
      }
    }
  }

  if (bestMatch && bestMatch.children) {
    console.log("返回最佳匹配二级菜单的三级子菜单:", bestMatch.children)
    return bestMatch.children
  }

  // 方法4：如果还是没有找到，使用第一个有子菜单的二级菜单作为备选
  console.log("没有找到匹配的二级菜单，查找第一个有子菜单的二级菜单")
  for (const topMenu of topRouters) {
    if (topMenu.children && topMenu.children.length > 0) {
      for (const secondMenu of topMenu.children) {
        if (secondMenu.children && secondMenu.children.length > 0) {
          console.log("使用第一个有子菜单的二级菜单作为备选:", secondMenu.children)
          return secondMenu.children
        }
      }
    }
  }

  console.log("没有找到任何三级菜单，返回空数组")
  return []
})

// 定义菜单图标数组
const menuIcons = [
  new URL("@/assets/left_menuicon/left_menu1.png", import.meta.url).href,
  new URL("@/assets/left_menuicon/left_menu1.png", import.meta.url).href,
  new URL("@/assets/left_menuicon/left_menu1.png", import.meta.url).href,
  new URL("@/assets/left_menuicon/left_menu1.png", import.meta.url).href,
  new URL("@/assets/left_menuicon/left_menu1.png", import.meta.url).href,
  new URL("@/assets/left_menuicon/left_menu1.png", import.meta.url).href,
]

// 选中的图标数组   定义菜单图标数组
const menuIconsCheck = [
  new URL("@/assets/left_menuicon/left_menu5.png", import.meta.url).href,
  new URL("@/assets/left_menuicon/left_menu5.png", import.meta.url).href,
  new URL("@/assets/left_menuicon/left_menu5.png", import.meta.url).href,
  new URL("@/assets/left_menuicon/left_menu5.png", import.meta.url).href,
  new URL("@/assets/left_menuicon/left_menu5.png", import.meta.url).href,
  new URL("@/assets/left_menuicon/left_menu5.png", import.meta.url).href,
]

// 获取图标路径
const getMenuIcon = index => {
  return menuIcons[index] || menuIcons[0] // 默认使用第一个图标
}
const getMenuIconCheck = index => {
  return menuIconsCheck[index] || menuIconsCheck[0] // 默认使用第一个图标
}

// 新增：当前显示的四级菜单列表
const fourthLevelMenus = computed(() => {
  if (!activeModuleTab.value) {
    return []
  }

  // 构建完整的三级菜单路径，包含当前选中的二级菜单路径
  const activeTopNavMenu = appStore.activeTopNavMenu
  let fullThirdLevelPath = activeModuleTab.value

  if (activeTopNavMenu) {
    // 确保路径格式正确
    const topNavPath = activeTopNavMenu.endsWith("/")
      ? activeTopNavMenu.slice(0, -1)
      : activeTopNavMenu
    const thirdPath = activeModuleTab.value.startsWith("/")
      ? activeModuleTab.value.slice(1)
      : activeModuleTab.value
    fullThirdLevelPath = `${topNavPath}/${thirdPath}`
  }

  return permissionStore.getFourthLevelMenus(fullThirdLevelPath)
})

// 新增：过滤后的四级菜单列表（支持搜索）
const filteredFourthLevelMenus = computed(() => {
  const term = searchTerm.value.trim().toLowerCase()
  if (!term) {
    return fourthLevelMenus.value
  }

  return fourthLevelMenus.value.filter(
    item =>
      (item.meta && item.meta.title && item.meta.title.toLowerCase().includes(term)) ||
      (item.name && item.name.toLowerCase().includes(term)),
  )
})

// 新增：四级菜单加载状态
const isLoadingFourthLevelMenus = computed(() => {
  // 如果没有选择三级菜单标签页，不显示加载状态
  if (!activeModuleTab.value) {
    return false
  }

  // 如果有选择三级菜单标签页，但还没有获取到四级菜单数据，且没有错误状态，则显示加载状态
  // 这里可以根据实际情况调整逻辑
  return false // 暂时设为false，因为四级菜单加载通常很快
})

// 添加一个导航状态标志，避免重复导航
const isNavigating = ref(false)

// 新方法：尝试使用多个可能的路径进行导航
function tryNavigatePaths(paths, item) {
  // 如果正在导航中，则忽略新的导航请求
  if (isNavigating.value) {
    return
  }

  // 添加防御性检查，确保参数是有效的
  if (!paths || !Array.isArray(paths) || paths.length === 0 || !item) {
    console.warn("导航参数无效:", { paths, item })
    return
  }

  // 设置导航状态为true
  isNavigating.value = true

  // 验证路由表中是否有匹配的路由
  const currentRoutes = router.getRoutes()
  const knownRoutes = currentRoutes.map(r => ({
    name: r.name,
    path: r.path,
    exists: true,
  }))

  // 使用async/await简化逻辑
  tryNavigatePathsSequentially(paths, item, knownRoutes)
}

// 拆分出异步导航尝试函数，使用递归方式依次尝试每个路径
async function tryNavigatePathsSequentially(paths, item, knownRoutes, index = 0) {
  // 如果已经尝试了所有路径，则结束导航
  if (index >= paths.length) {
    console.log("所有路径尝试失败")
    handleNavigationFailure(item)
    return
  }

  const path = paths[index]

  // 添加防御性检查，确保路径对象是有效的
  if (!path || !path.type || !path.value) {
    console.warn(`路径对象 [${index + 1}/${paths.length}] 无效`, path)
    // 继续尝试下一个路径
    tryNavigatePathsSequentially(paths, item, knownRoutes, index + 1)
    return
  }

  console.log(`尝试导航 [${index + 1}/${paths.length}]:`, path)

  try {
    // 根据路径类型尝试导航
    let success = false

    if (path.type === "name") {
      success = await tryNavigateByName(path, item, knownRoutes)
    } else if (path.type === "path") {
      success = await tryNavigateByPath(path, item)
    } else if (path.type === "component") {
      success = await tryNavigateByComponent(path, item)
    }

    if (success) {
      console.log(`导航成功: [${index + 1}/${paths.length}]`)
      // 重置导航状态
      isNavigating.value = false
      return
    }
  } catch (error) {
    console.warn(`导航尝试 [${index + 1}/${paths.length}] 出错:`, error.message)
  }

  // 当前路径尝试失败，尝试下一个路径
  await nextTick() // 确保DOM更新完成
  tryNavigatePathsSequentially(paths, item, knownRoutes, index + 1)
}

// 按名称导航
async function tryNavigateByName(path, item, knownRoutes) {
  const routeExists = knownRoutes.some(r => r.name === path.value)
  console.log(`路由名称 "${path.value}" ${routeExists ? "存在" : "不存在"}于路由表`)

  // 特殊处理基本信息配置
  if (
    !routeExists &&
    path.value &&
    (path.value.toLowerCase().includes("basic") ||
      path.value.toLowerCase().includes("config"))
  ) {
    try {
      await router.push({ path: "/system/configure/basiconfiguration" })
      console.log("使用基本信息配置特殊路径导航成功")
      return true
    } catch (err) {
      console.warn("特殊路径导航失败:", err.message)
    }
  }

  // 常规名称导航
  try {
    await router.push({ name: path.value })
    console.log("使用路由名称导航成功:", path.value)
    return true
  } catch (err) {
    console.warn(`路由名称导航失败 (${path.value}):`, err.message)
    return false
  }
}

// 按路径导航
async function tryNavigateByPath(path, item) {
  // 特殊处理基本信息配置
  const isSystemPath = path.value.startsWith("/system/")
  if (isSystemPath && path.value.includes("basiconfiguration")) {
    console.log("检测到基本信息配置路径:", path.value)
  }

  try {
    await router.push({ path: path.value })
    console.log("使用路径导航成功:", path.value)
    return true
  } catch (err) {
    console.warn(`路径导航失败 (${path.value}):`, err.message)

    // 如果是基本信息配置路径导航失败，尝试固定路径
    if (path.value.includes("basiconfiguration")) {
      try {
        await router.push({ path: "/system/configure/basiconfiguration" })
        console.log("使用基本信息配置备用路径导航成功")
        return true
      } catch (backupErr) {
        console.warn("基本信息配置备用路径导航失败:", backupErr.message)
      }
    }
    return false
  }
}

// 按组件导航
async function tryNavigateByComponent(path, item) {
  if (!path.value) {
    console.warn("组件路径为空")
    return false
  }

  const componentPath = path.value

  // 特殊处理基本信息配置组件
  if (
    componentPath.includes("basiconfiguration") ||
    componentPath.toLowerCase().includes("basic")
  ) {
    try {
      await router.push({ path: "/system/configure/basiconfiguration" })
      console.log("使用基本信息配置组件路径导航成功")
      return true
    } catch (err) {
      console.warn("基本信息配置组件路径导航失败:", err.message)
    }
  }

  // 尝试动态导入组件
  try {
    // 使用Promise以便更好地控制流程
    const component = await import(/* @vite-ignore */ `@/${componentPath}`).catch(err => {
      console.warn("组件导入失败:", err.message)

      // 如果可能是基本信息配置组件，尝试导入固定路径
      if (
        componentPath.toLowerCase().includes("basic") ||
        componentPath.toLowerCase().includes("config")
      ) {
        return import(/* @vite-ignore */ "@/views/configure/basiconfiguration/index.vue")
      }
      throw err
    })

    // 检查组件是否成功加载
    if (!component || (!component.default && !component)) {
      console.warn("组件加载失败:", componentPath)
      return false
    }

    console.log("组件动态导入成功")

    // 创建临时路由
    const dynamicRoute = {
      path: `/dynamic-${Date.now()}`,
      name: `Dynamic${item.name || (item.meta && item.meta.title) || "Component"}`,
      component: component.default || component,
      meta: { ...item.meta },
    }

    // 添加临时路由
    router.addRoute(dynamicRoute)

    // 等待一帧确保路由已注册
    await nextTick()

    try {
      await router.push({ name: dynamicRoute.name })
      console.log("动态组件导航成功")
      return true
    } catch (err) {
      console.error("动态组件导航失败:", err)
      return false
    }
  } catch (error) {
    console.warn("组件导入或导航失败:", error.message)
    return false
  }
}

// 导航失败处理
function handleNavigationFailure(item) {
  console.error("无法导航到菜单项:", item)

  // 检查是否已经在当前路径
  const currentPath = router.currentRoute.value.path
  const itemPath = item.path
  const fullItemPath = itemPath.startsWith("/") ? itemPath : `/${item.path}`
  const pathMatch =
    currentPath.includes(fullItemPath) || fullItemPath.includes(currentPath)

  if (pathMatch) {
    console.log("检测到已在目标路径，不再显示错误")
    isNavigating.value = false // 重置导航状态
    return // 已经在目标路径，不显示错误
  }

  // 最后的尝试：使用组件路径构建路由
  if (typeof item.component === "string" && item.component) {
    tryLastComponentBasedNavigation(item)
  } else {
    // 所有尝试都失败，重置导航状态，显示错误
    isNavigating.value = false
    // ElMessage.warning('菜单项导航失败');
  }
}

// 最后的尝试：基于组件的导航
async function tryLastComponentBasedNavigation(item) {
  console.log("最后尝试：使用组件路径构建路由导航", item.component)

  // 提取组件路径的第一部分作为模块名
  const pathParts = item.component.split("/")
  const moduleName = pathParts[0] || ""

  if (!moduleName) {
    isNavigating.value = false
    ElMessage.error("导航失败，请联系管理员")
    return
  }

  // 构建可能的路由路径
  const possiblePath = `/${moduleName}/${item.path}`
  console.log("尝试使用模块路径:", possiblePath)

  try {
    await router.push({ path: possiblePath })
    console.log(`使用模块路径 ${possiblePath} 导航成功`)
    isNavigating.value = false // 重置导航状态
  } catch (err) {
    console.warn(`模块路径导航失败 (${possiblePath}):`, err.message)

    // 再尝试直接使用component路径
    const simplePath = `/${item.component}`
    console.log("尝试使用简化组件路径:", simplePath)

    try {
      await router.push({ path: simplePath })
      console.log(`使用简化组件路径 ${simplePath} 导航成功`)
      isNavigating.value = false // 重置导航状态
    } catch (secErr) {
      console.warn(`简化组件路径导航失败 (${simplePath}):`, secErr.message)

      // 特殊处理基本信息配置
      const itemTitle = item.meta?.title || ""
      if (
        itemTitle.includes("基本信息配置") ||
        (item.name || "").toLowerCase().includes("basic")
      ) {
        try {
          await router.push({ path: "/system/configure/basiconfiguration" })
          console.log("基本信息配置特定路径导航成功")
          isNavigating.value = false // 重置导航状态
        } catch (err) {
          console.error("基本信息配置特定路径导航失败:", err)
          isNavigating.value = false // 重置导航状态
          ElMessage.error("导航失败，请联系管理员")
        }
      } else {
        console.log("页面似乎已加载，但路由导航失败 - 不显示错误")
        isNavigating.value = false // 重置导航状态
      }
    }
  }
}

// 修改原handleResourceItemClick函数以使用新的导航逻辑
function handleResourceItemClick(event, item) {
  // 添加对event的防御性检查
  if (event && typeof event.stopPropagation === "function") {
    event.stopPropagation()
  }

  // 如果正在导航中，忽略点击
  if (isNavigating.value) {
    return
  }

  if (!item) {
    return
  }

  // 立即设置当前活动的资源菜单项，确保UI立即响应
  activeResourceItem.value = item.path

  console.log("菜单项组件信息:", {
    componentValue: item.component,
    componentType: typeof item.component,
    isString: typeof item.component === "string",
  })

  // 设置详情面板相关状态
  activeDetailItem.value = item

  // 提取菜单项名称并进行格式化处理
  const itemName = item.name || (item.meta && item.meta.title) || ""
  const sanitizedName = itemName.replace(/[\s./]/g, "")

  if (!sanitizedName) {
    console.log("菜单项名称为空，无法导航")
    ElMessage.warning("菜单项无效，请联系管理员")
    return
  }

  console.log("处理菜单项:", sanitizedName)

  // 特殊处理：检测是否为基本信息配置菜单
  const isBasicConfig =
    itemName.includes("基本信息配置") ||
    sanitizedName.toLowerCase().includes("basic") ||
    (typeof item.component === "string" &&
      item.component.toLowerCase().includes("basiconfiguration"))

  console.log("是否为基本信息配置:", isBasicConfig, "组件类型:", typeof item.component)

  // 创建可能的路由导航路径数组，优先级从高到低
  const tryPaths = []

  // 如果是基本信息配置页面，优先尝试已知的有效路径
  if (isBasicConfig) {
    tryPaths.push(
      { type: "path", value: "/system/configure/basiconfiguration" },
      { type: "name", value: "Basiconfiguration" },
      { type: "name", value: "StaticBasiconfiguration" },
    )
  }

  // 常规路径尝试
  tryPaths.push(
    // 尝试使用路由名称（多种可能的格式）
    { type: "name", value: sanitizedName },
    { type: "name", value: `Static${sanitizedName}` },
    { type: "name", value: `Direct${sanitizedName}Path` },

    // 尝试使用全小写名称
    { type: "name", value: sanitizedName.toLowerCase() },

    // 尝试使用首字母大写
    {
      type: "name",
      value: sanitizedName.charAt(0).toUpperCase() + sanitizedName.slice(1),
    },

    // 尝试使用路径
    { type: "path", value: item.path },
    { type: "path", value: item.fullPath || item.path },
    { type: "path", value: `/direct-${sanitizedName.toLowerCase()}` },
  )

  // 如果有父路径信息，尝试构建完整路径
  if (item.meta && item.meta.parentPath) {
    tryPaths.push({
      type: "path",
      value: `${item.meta.parentPath}/${item.path}`,
    })
  }

  // 最后尝试动态导入组件
  if (item.component && typeof item.component === "string") {
    tryPaths.push({ type: "component", value: item.component })
  }

  // 在导航前记录当前选择状态，防止路由变化时丢失
  console.log("导航前保存资源菜单选择状态:", activeResourceItem.value)

  // 调用增强版的导航尝试函数
  tryNavigatePaths(tryPaths, item)
}

// 新增：切换模块的处理函数
function switchModule(modulePath, moduleItem) {
  activeModuleTab.value = modulePath

  // 隐藏常规菜单内容和业务数据
  showMenuContent.value = false
}

// 新增：切换图标的处理函数 - 修改
function switchIcon(iconName) {
  activeIcon.value = iconName
  if (iconName === "search") {
    showSearchBox.value = !showSearchBox.value
    if (!showSearchBox.value) {
      searchTerm.value = "" // 关闭时清空搜索词
    }
  } else {
    showSearchBox.value = false // 点击其他图标时隐藏搜索框
    searchTerm.value = ""

    if (iconName === "add") {
      // Navigate to the basic project info page in 'add' mode
      router.push({ path: "/system/role-project", query: { action: "add" } })
    } else if (iconName === "delete") {
      // 简化删除功能，现在针对四级菜单项
      if (!activeItem.value) {
        ElMessage.warning("请先选择要删除的菜单项")
        return
      }

      // 显示确认删除对话框
      ElMessageBox.confirm("确定要删除选中的菜单项吗?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(async () => {
          // 这里可以添加实际的删除逻辑
          try {
            console.log("删除菜单项:", activeItem.value)
            ElMessage.success("删除成功")
            // 清空当前激活项
            activeItem.value = ""
          } catch (error) {
            console.error("删除菜单项时出错:", error)
            ElMessage.error("删除菜单项时出错，请稍后重试")
          }
        })
        .catch(() => {
          // 用户取消删除，不做任何操作
        })
    }
  }
  // 这里可以添加其他图标切换相关的逻辑

  // 保存当前activeModule
  const currentActiveModule = appStore.activeModule
  console.log("保存当前activeModule:", currentActiveModule)
}

// 新增：切换收起菜单图标的处理函数
function switchCollapsedIcon(iconId) {
  activeCollapsedIcon.value = iconId
  // 这里可以添加其他收起菜单图标切换相关的逻辑
}

// 新增：切换列表项的处理函数 - 暂时保留但不使用
function switchItem(itemId) {
  // 暂时注释掉，保留函数签名以避免错误
  console.log("switchItem 暂时被禁用:", itemId)
  return

  /*
  activeItem.value = itemId;
  // 显示详情面板
  showDetailPanel.value = true;
  // 默认收起详情面板内容
  isDetailExpanded.value = false;

  // 查找直接匹配的项目
  let selectedItem = null;
  let isGroup = false;

  // 首先检查是否是分组
  if (itemId === 'starting' || itemId === 'finished') {
    selectedItem = listItems.value.find(item => item.id === itemId);
    isGroup = true;
  } else {
    // 遍历所有分组查找
    for (const group of listItems.value) {
      if (group.children && group.children.length > 0) {
        // 直接搜索子项
        const childItem = group.children.find(child => child.id === itemId);
        if (childItem) {
          selectedItem = childItem;
          // 确保父组被展开
          if (!expandedItems.value.includes(group.id)) {
            expandedItems.value.push(group.id);
          }
          break;
        }

        // 如果子项还有子项，继续搜索
        for (const child of group.children) {
          if (child.children && child.children.length > 0) {
            const grandChild = child.children.find(gc => gc.id === itemId);
            if (grandChild) {
              selectedItem = grandChild;
              // 确保父级被展开
              if (!expandedItems.value.includes(group.id)) {
                expandedItems.value.push(group.id);
              }
              if (!expandedItems.value.includes(child.id)) {
                expandedItems.value.push(child.id);
              }
              break;
            }
          }
        }
      }
    }
  }

  // 根据选择的列表项设置详情面板标题
  if (selectedItem) {
    // 如果是分组，取label
    detailTitle.value = selectedItem.label || selectedItem.name || '';
  } else {
    detailTitle.value = '';
  }
  */
}

// 新增：切换详情面板折叠状态 - 暂时保留但不使用
function toggleDetailPanel() {
  // 暂时注释掉
  console.log("toggleDetailPanel 暂时被禁用")
  // isDetailExpanded.value = !isDetailExpanded.value;
}

// 新增：切换详情列表项的处理函数 - 暂时保留但不使用
function switchDetailItem(item) {
  // 暂时注释掉
  console.log("switchDetailItem 暂时被禁用:", item)
  return

  /*
  console.log('切换详情列表项:', item);
  activeDetailItem.value = item.id;

  // --- 添加导航逻辑 ---
  if (item && item.path) {
    try {
      // 检查是否是外部链接
      if (isHttp(item.path)) {
        window.open(item.path, '_blank');
        console.log('打开外部链接:', item.path);
      } else {
        console.log('尝试导航到路径:', item.path);
        router.push({ path:`${item.path}`  });
      }
    } catch (error) {
      console.error('导航到详情项路径时出错:', error, '路径:', item.path);
      // 可选：在这里添加用户提示，例如使用 ElMessage
      // ElMessage.error('导航失败，页面可能不存在或路径无效。');
    }
  } else {
    console.warn('无法导航：详情项缺少有效路径或item无效。', item);
  }
  // --- 导航逻辑结束 ---
  */
}

// 新增：处理三级列表项点击 - 暂时保留但不使用
async function handleGrandChildClick(itemId) {
  // 暂时注释掉
  console.log("handleGrandChildClick 暂时被禁用:", itemId)
  return

  /*
  // 设置激活项
  activeItem.value = itemId;
  showDetailPanel.value = true; // 显示详情面板
  isDetailExpanded.value = true; // 展开详情面板
  detailLoading.value = true;   // 开始加载
  detailItems.value = [];       // 清空旧数据
  detailTitle.value = '';       // 清空旧标题

  console.log('三级列表项点击:', itemId);

  // 查找点击项以获取其名称作为标题
  let foundItem = null;
  for (const group of listItems.value) {
    if (group.children) {
      for (const child of group.children) {
        if (child.children) {
          foundItem = child.children.find(gc => gc.id === itemId);
          if (foundItem) break;
        }
      }
    }
    if (foundItem) break;
  }

  if (foundItem) {
    detailTitle.value = foundItem.label || '项目详情'; // 设置标题
  } else {
    console.warn('未找到对应的三级列表项:', itemId);
    detailTitle.value = '项目详情'; // 设置默认标题
  }

  try {
    // 请求项目详情
    const res = await projectonleInfo(itemId);
    console.log('项目详情接口响应:', res);

    if (res && res.code === 200 && res.data && Array.isArray(res.data.projectMenuList)) {
      // 假设接口返回的菜单项包含 id 和 menuName
      detailItems.value = res.data.projectMenuList.map(menu => ({
        id: menu.menuId,
        name: menu.menuName || '未命名菜单', // 使用接口返回的名称
        path: menu.remark || ''
      }));
      // 默认选中第一个详情项（如果存在）
      if (detailItems.value.length > 0) {
        activeDetailItem.value = detailItems.value[0].id;
      } else {
         activeDetailItem.value = null; // 没有详情项则不选中
      }
      console.log('更新后的详情菜单:', detailItems.value);
    } else {
      console.error('获取项目详情菜单失败:', res?.msg || '未知错误');
      detailItems.value = []; // 清空或设置错误状态
      ElMessage.error(res?.msg || '加载项目菜单失败');
    }
  } catch (error) {
    console.error('请求项目详情接口异常:', error);
    detailItems.value = []; // 清空或设置错误状态
    ElMessage.error('加载项目菜单异常');
  } finally {
    detailLoading.value = false; // 结束加载
  }

  // 注释掉原有的路由跳转逻辑
  router.push({
    path: `/system/role-project`,
    query: { id: itemId }
  });
  */
}

// 新增：切换列表项展开/收起的处理函数 - 暂时保留但不使用
function toggleExpand(itemId, event) {
  // 暂时注释掉
  console.log("toggleExpand 暂时被禁用:", itemId)
  return

  /*
  // 防御性检查确保event存在
  if (event && typeof event.stopPropagation === 'function') {
    // 阻止事件冒泡，避免触发switchItem
    event.stopPropagation();
  }

  const index = expandedItems.value.indexOf(itemId);
  if (index === -1) {
    expandedItems.value.push(itemId);
  } else {
    expandedItems.value.splice(index, 1);
  }
  */
}

// 新增：递归过滤函数
function filterItems(items, term) {
  if (!term) return items
  term = term.toLowerCase()

  return items.reduce((acc, item) => {
    // 修改：使用item.label而不是item.name进行搜索
    const itemLabelLower = (item.label || "").toLowerCase()
    const isMatch = itemLabelLower.includes(term)

    let filteredChildren = []
    if (item.children && item.children.length > 0) {
      filteredChildren = filterItems(item.children, term)
    }

    if (isMatch || filteredChildren.length > 0) {
      acc.push({
        ...item,
        // 如果父项匹配，保留所有子项；如果父项不匹配但子项匹配，只保留过滤后的子项
        children: isMatch ? item.children || [] : filteredChildren,
      })
    }

    return acc
  }, [])
}

// 新增：计算属性，用于获取过滤后的列表项
const filteredListItems = computed(() => {
  const term = searchTerm.value.trim()
  if (!term) {
    // 如果搜索词为空，确保所有父项都是展开的（如果它们之前是展开的话）
    // 或者简单返回原始列表，让展开状态由 expandedItems 控制
    return listItems.value
  }
  const filtered = filterItems(listItems.value, term)
  // 搜索时自动展开所有匹配的父节点（可选行为）
  // filtered.forEach(item => {
  //   if (item.children && item.children.length > 0 && !expandedItems.value.includes(item.id)) {
  //     expandedItems.value.push(item.id);
  //   }
  // });
  return filtered
})

// 新增：计算列表容器高度
const listContainerHeight = computed(() => {
  return showSearchBox.value ? "calc(100% - 54px - 38px)" : "100%"
})

// 新增：加载项目树数据函数 - 暂时保留但不使用
async function loadProjectTreeData(params = {}) {
  // 暂时注释掉，保留函数签名以避免错误
  console.log("loadProjectTreeData 暂时被禁用")
  return

  /*
  loading.value = true
  loadError.value = null

  try {
    const res = await projectTreeMenu(params)
    console.log('项目树数据加载结果:', res)

    if (res && res.code === 200 && res.data) {
      // 修改：处理复杂的数据结构，组合待办和完工项目
      const combinedItems = []

      // 添加待办项目
      if (res.data.starting && Array.isArray(res.data.starting) && res.data.starting.length > 0) {
        combinedItems.push({
          id: 'starting',
          label: '待办项目',
          children: res.data.starting,
          nodeType: 'group',
          isExpanded: true // 默认展开
        })

        // 默认展开待办项目
        expandedItems.value.push('starting')
      }

      // 添加完工项目
      if (res.data.finished && Array.isArray(res.data.finished) && res.data.finished.length > 0) {
        combinedItems.push({
          id: 'finished',
          label: '完工项目',
          children: res.data.finished,
          nodeType: 'group',
          isExpanded: false // 默认不展开
        })
      }

      // 将组合数据赋值给列表项
      listItems.value = combinedItems

      // 默认选中第一个待办项目（如果有）
      if (combinedItems.length > 0) {
        const firstGroup = combinedItems[0]
        if (firstGroup.children && firstGroup.children.length > 0) {
          // 选中第一个子项
          activeItem.value = firstGroup.children[0].id
          // 调用switchItem以更新详情面板
          switchItem(firstGroup.children[0].id)
        } else {
          // 如果没有子项，选中分组
          activeItem.value = firstGroup.id
          // 调用switchItem以更新详情面板
          switchItem(firstGroup.id)
        }
      }

      console.log('处理后的列表数据:', listItems.value)
    } else {
      loadError.value = res.msg || '加载菜单数据失败'
      console.error('加载菜单数据失败:', res)
    }
  } catch (error) {
    loadError.value = '加载菜单数据异常'
    console.error('加载菜单数据异常:', error)
  } finally {
    loading.value = false
  }
  */
}

// 监听模块切换，在切换到业务模块时加载数据
watch(
  () => activeModuleTab.value,
  newValue => {
    // 不再自动加载项目树数据，因为现在显示的是四级菜单
  },
)

// 组件挂载时自动选中第一项并显示详情面板
onMounted(() => {
  // 监听三级菜单变化，自动选中第一个标签页
  watch(
    () => thirdLevelMenus.value,
    newMenus => {
      // if (route.path == "/index") {
      //   return;
      // }
      if (newMenus && newMenus.length > 0) {
        if (!activeModuleTab.value) {
          if (newMenus.length > 1) {
            const firstMenu = newMenus[1]
            activeModuleTab.value = firstMenu.path
          } else {
            const firstMenu = newMenus[0]
            activeModuleTab.value = firstMenu.path
          }
        }
      }
    },
    { immediate: true },
  )

  // 新增：监听store中activeTopNavMenu的变化
  watch(
    () => appStore.activeTopNavMenu,
    newTopNavMenu => {
      // if (route.path == "/index") {
      //   return;
      // }
      if (newTopNavMenu) {
        // 重置当前选中的三级菜单标签页，让系统重新计算
        activeModuleTab.value = ""

        // 在下一个tick中重新设置，确保三级菜单已经更新
        nextTick(() => {
          if (thirdLevelMenus.value && thirdLevelMenus.value.length > 0) {
            if (thirdLevelMenus.value.length > 1) {
              const firstMenu = thirdLevelMenus.value[1]
              activeModuleTab.value = firstMenu.path
            } else {
              const firstMenu = thirdLevelMenus.value[0]
              activeModuleTab.value = firstMenu.path
            }
          }
        })
      }
    },
    { immediate: true },
  )

  // 移除原有的模块切换逻辑
  // switchModule('resource');

  // 添加事件监听，当项目保存成功时刷新菜单树
  eventBus.on(EVENT_NAMES.REFRESH_PROJECT_TREE, () => {
    // 注释掉原有的项目树加载逻辑
    // loadProjectTreeData();
  })

  // 新增：监听资源菜单变化，智能维护选中状态
  watch(
    () => resourceMenus.value,
    (newMenus, oldMenus) => {
      if (newMenus && newMenus.length > 0) {
        // 检查当前选中的资源项是否仍在新菜单中
        let shouldUpdateSelection = true
        if (activeResourceItem.value) {
          const stillExists = newMenus.find(
            item => item.path === activeResourceItem.value,
          )
          if (stillExists) {
            console.log("当前选中的资源项仍然存在，保持选择:", activeResourceItem.value)
            shouldUpdateSelection = false
          } else {
            console.log("当前选中的资源项不存在于新菜单中，需要重新选择")
          }
        }

        // 只有在需要更新选择时才自动选中第一个
        if (shouldUpdateSelection) {
          const firstItem = newMenus[0]
          activeResourceItem.value = firstItem.path
          console.log("自动选中第一个资源菜单项:", firstItem)
        }
      }
    },
    { immediate: true },
  )

  // 新增：延迟检查资源菜单是否已加载
  setTimeout(() => {
    checkAndInitializeResourceMenus()
  }, 300)

  // 新增：专门监听路由变化以更新资源菜单激活状态（处理TagsView点击）
  watch(
    () => route.path,
    (newPath, oldPath) => {
      // 延迟执行，确保资源菜单已经加载完成
      // if (route.path == "/index") {
      //   return;
      // }
      nextTick(() => {
        setTimeout(() => {
          // 使用新的综合更新函数，先更新三级菜单选择，再更新四级菜单激活状态
          updateSidebarByPath(newPath)
        }, 100)
      })
    },
    { immediate: true },
  )

  // 新增：监听资源菜单变化，也要更新激活状态
  watch(
    () => resourceMenus.value,
    newMenus => {
      if (newMenus && newMenus.length > 0) {
        setTimeout(() => {
          updateSidebarByPath(route.path)
        }, 100)
      }
    },
  )

  // 新增：监听四级菜单变化，初始化激活状态
  watch(
    () => fourthLevelMenus.value,
    newMenus => {
      if (newMenus && newMenus.length > 0) {
        setTimeout(() => {
          updateActiveFourthLevelItem(route.path)
        }, 100)
      }
    },
    { immediate: true },
  )

  // 新增：初始化时根据当前路由设置激活状态
  setTimeout(() => {
    const currentPath = route.path
    updateSidebarByPath(currentPath)
  }, 500)
})

// 新增：检查并初始化资源菜单 - 增强版
function checkAndInitializeResourceMenus() {
  console.log("检查资源菜单状态:", {
    resourceMenusCount: resourceMenus.value.length,
    activeModuleTab: activeModuleTab.value,
    activeModule: activeModule.value,
    currentPath: route.path,
    activeResourceItem: activeResourceItem.value,
  })

  // 如果用户已经有明确的资源菜单选择，且资源菜单存在，则不进行重新初始化
  if (activeResourceItem.value && resourceMenus.value.length > 0) {
    const currentSelection = resourceMenus.value.find(
      item => item.path === activeResourceItem.value,
    )
    if (currentSelection) {
      console.log("用户已有明确的资源菜单选择，跳过重新初始化:", currentSelection)
      return
    }
  }

  // 如果是资源模块但没有资源菜单，尝试触发初始化
  if (activeModuleTab.value === "resource" && resourceMenus.value.length === 0) {
    console.log("资源模块没有菜单，尝试基于当前路由初始化")

    const currentPath = route.path
    const topRouters = permissionStore.topbarRouters

    if (!topRouters || topRouters.length === 0) {
      console.log("没有可用的顶部路由，等待数据加载")
      return
    }

    // 检查TopNav组件是否有活跃的菜单选择
    const topNavComponent = document.querySelector(".topmenu-container")
    if (topNavComponent) {
      const activeMenuItem = topNavComponent.querySelector(".el-menu-item.is-active")
      if (activeMenuItem) {
        const activeMenuPath = activeMenuItem.getAttribute("index")
        if (activeMenuPath) {
          console.log("检测到TopNav活跃菜单，基于该菜单初始化资源:", activeMenuPath)
          const resourceMenus = permissionStore.extractResourceMenus(activeMenuPath)
          permissionStore.setResourceMenus(resourceMenus)
          appStore.setActiveResourceTab(true)
          return
        }
      }
    }

    // 如果没有检测到TopNav的选择，继续基于路径的匹配逻辑
    console.log("没有检测到TopNav选择，基于路径进行匹配")

    // 标准化路径的辅助函数
    const normalizePath = path => {
      if (!path) return ""
      return path.replace(/^\/+/, "").replace(/\/+$/, "").toLowerCase()
    }

    const normalizedCurrentPath = normalizePath(currentPath)

    // 查找当前路径对应的二级菜单
    let targetSecondMenu = null
    let bestMatchScore = 0

    // 遍历所有一级菜单
    for (const topMenu of topRouters) {
      if (topMenu.children && topMenu.children.length > 0) {
        for (const secondMenu of topMenu.children) {
          // 构建二级菜单的完整路径
          let secondMenuFullPath = ""
          if (secondMenu.path.startsWith("/") || secondMenu.path.startsWith("http")) {
            secondMenuFullPath = secondMenu.path
          } else {
            const topMenuPath = topMenu.path.endsWith("/")
              ? topMenu.path.slice(0, -1)
              : topMenu.path
            secondMenuFullPath = `${topMenuPath}/${secondMenu.path}`
          }

          const normalizedSecondMenuPath = normalizePath(secondMenuFullPath)

          // 检查当前路径是否匹配该二级菜单路径
          if (
            normalizedCurrentPath.startsWith(normalizedSecondMenuPath) &&
            normalizedSecondMenuPath
          ) {
            const matchScore = normalizedSecondMenuPath.length
            if (matchScore > bestMatchScore) {
              bestMatchScore = matchScore
              targetSecondMenu = {
                menu: secondMenu,
                fullPath: secondMenuFullPath,
              }
              console.log(
                "路径匹配找到二级菜单:",
                secondMenu,
                "路径:",
                secondMenuFullPath,
              )
            }
          }
        }
      }
    }

    // 如果找到了匹配的二级菜单，初始化其子菜单作为资源菜单
    if (targetSecondMenu) {
      console.log("基于路径匹配初始化资源菜单:", targetSecondMenu)
      const resourceMenus = permissionStore.extractResourceMenus(
        targetSecondMenu.fullPath,
      )
      permissionStore.setResourceMenus(resourceMenus)
      appStore.setActiveResourceTab(true)
    } else {
      // 如果没有找到匹配的二级菜单，使用第一个有子菜单的二级菜单作为备选
      console.log("没有找到匹配的二级菜单，查找第一个有子菜单的二级菜单作为备选")
      for (const topMenu of topRouters) {
        if (topMenu.children && topMenu.children.length > 0) {
          for (const secondMenu of topMenu.children) {
            if (secondMenu.children && secondMenu.children.length > 0) {
              let secondMenuFullPath = ""
              if (secondMenu.path.startsWith("/") || secondMenu.path.startsWith("http")) {
                secondMenuFullPath = secondMenu.path
              } else {
                const topMenuPath = topMenu.path.endsWith("/")
                  ? topMenu.path.slice(0, -1)
                  : topMenu.path
                secondMenuFullPath = `${topMenuPath}/${secondMenu.path}`
              }

              console.log("使用第一个有子菜单的二级菜单作为备选:", secondMenu)
              const resourceMenus =
                permissionStore.extractResourceMenus(secondMenuFullPath)
              permissionStore.setResourceMenus(resourceMenus)
              appStore.setActiveResourceTab(true)
              return
            }
          }
        }
      }
    }
  } else if (resourceMenus.value.length > 0) {
    console.log("资源菜单已存在，菜单数量:", resourceMenus.value.length)
  }
}

// 组件卸载前清理导航状态
onBeforeUnmount(() => {
  // 确保重置导航状态
  isNavigating.value = false

  // 移除事件监听器
  eventBus.off(EVENT_NAMES.REFRESH_PROJECT_TREE)

  // 清理文档事件监听
  if (document) {
    // 使用空函数作为处理程序，因为我们只是为了安全起见移除可能的事件监听
    document.removeEventListener("click", () => {})
    document.removeEventListener("mousedown", () => {})
  }

  // 清理窗口事件监听
  window.removeEventListener("resize", () => {})

  // 清理所有DOM引用以防止内存泄漏
  console.log("Sidebar组件卸载：已清理所有事件监听器")
})

// 根据当前活动模块过滤侧边栏路由
const filteredSidebarRoutes = computed(() => {
  if (!activeModule.value) {
    return sidebarRouters.value
  }

  // 找到匹配的顶级模块
  const matchedModule = sidebarRouters.value.find(
    route => route.path.replace("/", "") === activeModule.value,
  )

  if (matchedModule) {
    // 只显示匹配模块的路由
    return [matchedModule]
  }

  return sidebarRouters.value
})

// 获取菜单背景色
const getMenuBackground = computed(() => {
  // 始终返回 CSS 变量，确保在所有模式下都使用 #686868
  return "var(--sidebar-bg)"
  // if (settingsStore.isDark) {
  //   return 'var(--sidebar-bg)';
  // }
  // return sideTheme.value === 'theme-dark' ? variables.menuBg : variables.menuLightBg;
})

// 获取菜单文字颜色
const getMenuTextColor = computed(() => {
  // 始终返回白色，确保在所有模式下都使用白色
  return "#ffffff"
  // if (settingsStore.isDark) {
  //   return 'var(--sidebar-text)';
  // }
  // return sideTheme.value === 'theme-dark' ? variables.menuText : variables.menuLightText;
})

const activeMenu = computed(() => {
  const { meta, path } = route
  if (meta.activeMenu) {
    return meta.activeMenu
  }
  return path
})

// Method to toggle sidebar
function toggleSideBar() {
  appStore.toggleSideBar()
}

// 新增：更新激活状态的函数
function updateActiveResourceItem(newPath) {
  if (resourceMenus.value.length === 0) {
    return
  }

  // 标准化路径的辅助函数
  const normalizePath = path => {
    if (!path) return ""
    return path.replace(/^\/+/, "").replace(/\/+$/, "").toLowerCase()
  }

  const normalizedNewPath = normalizePath(newPath)

  // 查找匹配的资源菜单项
  let matchedMenuItem = null
  let bestMatchScore = 0

  for (const menuItem of resourceMenus.value) {
    const normalizedItemPath = normalizePath(menuItem.path)

    // 精确匹配
    if (normalizedNewPath === normalizedItemPath) {
      matchedMenuItem = menuItem
      bestMatchScore = 999 // 精确匹配给最高分
      break
    }

    // 前缀匹配（新路径以菜单项路径开头）
    if (normalizedNewPath.startsWith(normalizedItemPath) && normalizedItemPath) {
      const matchScore = normalizedItemPath.length
      if (matchScore > bestMatchScore) {
        bestMatchScore = matchScore
        matchedMenuItem = menuItem
      }
    }

    // 反向匹配（菜单项路径以新路径开头）
    if (normalizedItemPath.startsWith(normalizedNewPath) && normalizedNewPath) {
      const matchScore = normalizedNewPath.length
      if (matchScore > bestMatchScore) {
        bestMatchScore = matchScore
        matchedMenuItem = menuItem
      }
    }

    // 包含匹配
    if (normalizedNewPath.includes(normalizedItemPath) && normalizedItemPath) {
      const matchScore = normalizedItemPath.length
      if (matchScore > bestMatchScore) {
        bestMatchScore = matchScore
        matchedMenuItem = menuItem
      }
    }

    // 检查路由名称匹配
    if (menuItem.name && normalizedNewPath.includes(menuItem.name.toLowerCase())) {
      const matchScore = menuItem.name.length
      if (matchScore > bestMatchScore) {
        bestMatchScore = matchScore
        matchedMenuItem = menuItem
      }
    }
  }

  // 如果找到匹配的菜单项，更新激活状态
  if (matchedMenuItem) {
    if (matchedMenuItem.path !== activeResourceItem.value) {
      console.log("Sidebar: 🔄 更新资源菜单激活状态:", {
        from: activeResourceItem.value,
        to: matchedMenuItem.path,
        title: matchedMenuItem.meta?.title,
      })
      activeResourceItem.value = matchedMenuItem.path
      activeDetailItem.value = matchedMenuItem
    } else {
      console.log("Sidebar: ✓ 激活状态已经正确，无需更新")
    }
  } else {
    console.log("Sidebar: ❌ 没有找到匹配的资源菜单项，当前路径:", newPath)
    console.log("Sidebar: 当前激活项:", activeResourceItem.value)
    // 不清空选择，保持原有状态
  }

  // 新增：同时更新四级菜单激活状态
  updateActiveFourthLevelItem(newPath)
}

// 新增：更新四级菜单激活状态的函数
function updateActiveFourthLevelItem(newPath) {
  if (fourthLevelMenus.value.length === 0) {
    return
  }

  // 标准化路径的辅助函数
  const normalizePath = path => {
    if (!path) return ""
    return path.replace(/^\/+/, "").replace(/\/+$/, "").toLowerCase()
  }

  const normalizedNewPath = normalizePath(newPath)

  // 查找匹配的四级菜单项
  let matchedFourthMenuItem = null
  let bestMatchScore = 0

  for (const menuItem of fourthLevelMenus.value) {
    const normalizedItemPath = normalizePath(menuItem.path || "")

    // 精确匹配
    if (normalizedNewPath === normalizedItemPath && normalizedItemPath) {
      matchedFourthMenuItem = menuItem
      bestMatchScore = 999 // 精确匹配给最高分
      break
    }

    // 前缀匹配（新路径以菜单项路径开头）
    if (normalizedNewPath.startsWith(normalizedItemPath) && normalizedItemPath) {
      const matchScore = normalizedItemPath.length
      if (matchScore > bestMatchScore) {
        bestMatchScore = matchScore
        matchedFourthMenuItem = menuItem
      }
    }

    // 反向匹配（菜单项路径以新路径开头）
    if (normalizedItemPath.startsWith(normalizedNewPath) && normalizedNewPath) {
      const matchScore = normalizedNewPath.length
      if (matchScore > bestMatchScore) {
        bestMatchScore = matchScore
        matchedFourthMenuItem = menuItem
      }
    }

    // 包含匹配
    if (normalizedNewPath.includes(normalizedItemPath) && normalizedItemPath) {
      const matchScore = normalizedItemPath.length
      if (matchScore > bestMatchScore) {
        bestMatchScore = matchScore
        matchedFourthMenuItem = menuItem
      }
    }

    // 检查路由名称匹配
    if (menuItem.name && normalizedNewPath.includes(menuItem.name.toLowerCase())) {
      const matchScore = menuItem.name.length
      if (matchScore > bestMatchScore) {
        bestMatchScore = matchScore
        matchedFourthMenuItem = menuItem
      }
    }
  }

  // 如果找到匹配的四级菜单项，更新激活状态
  if (matchedFourthMenuItem) {
    const newActiveItem = matchedFourthMenuItem.path || matchedFourthMenuItem.name
    if (newActiveItem !== activeItem.value) {
      activeItem.value = newActiveItem
    }
  }
}

// 新增：测试激活状态的函数
function testActiveResourceItem() {
  console.log("=== 激活状态测试 ===")
  console.log("当前路由路径:", route.path)
  console.log("当前激活项:", activeResourceItem.value)
  console.log("当前资源菜单:", resourceMenus.value)
  console.log("====================")

  // 手动触发更新
  updateActiveResourceItem(route.path)
}

// 新增：暴露测试函数到全局（仅用于调试）
if (typeof window !== "undefined") {
  window.testSidebarActive = testActiveResourceItem
}

// 新增：四级菜单点击处理函数
function handleFourthLevelMenuClick(menuItem) {
  console.log("=== 四级菜单点击 ===")
  console.log("菜单项:", menuItem)

  if (!menuItem) {
    console.log("点击的菜单项为空")
    return
  }

  // 立即设置当前活动的四级菜单项（预先设置，确保UI立即响应）
  const newActiveItem = menuItem.path || menuItem.name
  activeItem.value = newActiveItem
  console.log("预先设置活动四级菜单项:", activeItem.value)

  // 构建可能的路由路径
  const possiblePaths = []

  // 获取当前选中的顶部菜单路径和三级菜单路径
  const activeTopNavMenu = appStore.activeTopNavMenu
  const activeThirdMenu = activeModuleTab.value

  console.log("当前顶部菜单路径:", activeTopNavMenu)
  console.log("当前三级菜单路径:", activeThirdMenu)

  // 如果菜单项有完整的path属性，直接使用
  if (menuItem.path && menuItem.path.startsWith("/")) {
    possiblePaths.push(menuItem.path)
  }

  // 基于当前选中的顶部菜单和三级菜单构建完整路径
  if (activeTopNavMenu && activeThirdMenu && menuItem.path) {
    const topNavPath = activeTopNavMenu.endsWith("/")
      ? activeTopNavMenu.slice(0, -1)
      : activeTopNavMenu
    const thirdPath = activeThirdMenu.startsWith("/")
      ? activeThirdMenu.slice(1)
      : activeThirdMenu
    const fourthPath = menuItem.path.startsWith("/")
      ? menuItem.path.slice(1)
      : menuItem.path

    const fullPath = `${topNavPath}/${thirdPath}/${fourthPath}`
    possiblePaths.push(fullPath)
    console.log("构建的完整四级菜单路径:", fullPath)
  }

  // 基于menuItem的name构建路径
  if (activeTopNavMenu && activeThirdMenu && menuItem.name) {
    const topNavPath = activeTopNavMenu.endsWith("/")
      ? activeTopNavMenu.slice(0, -1)
      : activeTopNavMenu
    const thirdPath = activeThirdMenu.startsWith("/")
      ? activeThirdMenu.slice(1)
      : activeThirdMenu

    const fullPathWithName = `${topNavPath}/${thirdPath}/${menuItem.name}`
    const fullPathWithNameLower = `${topNavPath}/${thirdPath}/${menuItem.name.toLowerCase()}`

    possiblePaths.push(fullPathWithName)
    possiblePaths.push(fullPathWithNameLower)
    console.log("基于name构建的路径:", fullPathWithName)
  }

  // 如果有component信息，尝试构建基于component的路径
  if (menuItem.component && typeof menuItem.component === "string") {
    possiblePaths.push(`/${menuItem.component}`)
    console.log("基于component构建的路径:", `/${menuItem.component}`)
  }

  console.log("所有尝试的路径列表:", possiblePaths)

  // 尝试导航到第一个可用的路径
  for (const path of possiblePaths) {
    if (path && path !== "/") {
      try {
        console.log("尝试导航到路径:", path)
        router.push({ path: path })
        console.log("导航成功:", path)
        return
      } catch (error) {
        console.warn("导航到路径失败:", path, error.message)
        continue
      }
    }
  }

  // 如果所有路径都失败，尝试基于name的路由导航
  if (menuItem.name) {
    try {
      console.log("尝试基于name导航:", menuItem.name)
      router.push({ name: menuItem.name })
      console.log("基于name导航成功:", menuItem.name)
      return
    } catch (error) {
      console.warn("基于name导航失败:", menuItem.name, error.message)
    }
  }

  // 如果所有导航尝试都失败，显示警告但不阻止用户操作
  console.warn("无法导航到四级菜单项:", menuItem)
  ElMessage.warning("页面正在开发中，暂时无法访问")
}

// 新增：根据路径自动选择正确的三级菜单标签页
function updateActiveModuleTabByPath(currentPath) {
  console.log("Sidebar: 根据路径更新三级菜单标签页:", currentPath)

  if (!currentPath || !thirdLevelMenus.value || thirdLevelMenus.value.length === 0) {
    console.log("Sidebar: 路径为空或没有三级菜单，跳过更新")
    return false
  }

  // 标准化路径的辅助函数
  const normalizePath = path => {
    if (!path) return ""
    return path.replace(/^\/+/, "").replace(/\/+$/, "").toLowerCase()
  }

  const normalizedCurrentPath = normalizePath(currentPath)
  console.log("Sidebar: 标准化后的当前路径:", normalizedCurrentPath)
  console.log(
    "Sidebar: 可用的三级菜单:",
    thirdLevelMenus.value.map(menu => ({
      path: menu.path,
      title: menu.meta?.title,
    })),
  )

  // 查找最匹配的三级菜单
  let bestMatch = null
  let bestScore = 0

  for (const menu of thirdLevelMenus.value) {
    if (!menu.path) continue

    // 构建完整的三级菜单路径
    const activeTopNavMenu = appStore.activeTopNavMenu
    let fullThirdLevelPath = menu.path

    if (activeTopNavMenu && !menu.path.startsWith("/")) {
      const topNavPath = activeTopNavMenu.endsWith("/")
        ? activeTopNavMenu.slice(0, -1)
        : activeTopNavMenu
      const thirdPath = menu.path.startsWith("/") ? menu.path.slice(1) : menu.path
      fullThirdLevelPath = `${topNavPath}/${thirdPath}`
    }

    const normalizedMenuPath = normalizePath(fullThirdLevelPath)
    console.log("Sidebar: 检查三级菜单:", {
      originalPath: menu.path,
      fullPath: fullThirdLevelPath,
      normalizedPath: normalizedMenuPath,
      title: menu.meta?.title,
    })

    // 检查当前路径是否以该三级菜单路径开头
    if (normalizedCurrentPath.startsWith(normalizedMenuPath) && normalizedMenuPath) {
      const score = normalizedMenuPath.length
      if (score > bestScore) {
        bestScore = score
        bestMatch = menu
        console.log(
          "Sidebar: ✓ 找到匹配的三级菜单:",
          menu.meta?.title,
          "匹配分数:",
          score,
        )
      }
    }
  }

  // 如果找到匹配的三级菜单，更新activeModuleTab
  if (bestMatch && bestMatch.path !== activeModuleTab.value) {
    console.log("Sidebar: 🔄 更新三级菜单标签页:", {
      from: activeModuleTab.value,
      to: bestMatch.path,
      title: bestMatch.meta?.title,
    })
    activeModuleTab.value = bestMatch.path
    return true // 返回true表示进行了更新
  } else if (bestMatch) {
    console.log("Sidebar: ✓ 三级菜单标签页已经正确，无需更新")
    return false // 返回false表示没有更新
  } else {
    console.log("Sidebar: ❌ 没有找到匹配的三级菜单，当前路径:", currentPath)
    return false
  }
}

// 新增：综合更新函数 - 先更新三级菜单选择，再更新四级菜单激活状态
function updateSidebarByPath(newPath) {
  console.log("Sidebar: 综合更新侧边栏状态，路径:", newPath)

  // 第一步：根据路径更新三级菜单标签页选择
  const tabUpdated = updateActiveModuleTabByPath(newPath)

  // 第二步：如果三级菜单标签页有更新，等待四级菜单列表更新后再更新激活状态
  if (tabUpdated) {
    console.log("Sidebar: 三级菜单标签页已更新，等待四级菜单列表更新...")
    // 使用nextTick和setTimeout确保fourthLevelMenus已经更新
    nextTick(() => {
      setTimeout(() => {
        console.log("Sidebar: 四级菜单列表应该已更新，开始更新激活状态")
        updateActiveFourthLevelItem(newPath)
      }, 100)
    })
  } else {
    // 第三步：如果三级菜单标签页没有更新，直接更新四级菜单激活状态
    updateActiveFourthLevelItem(newPath)
  }

  // 第四步：更新资源菜单激活状态（三级菜单）- 注意这里改为调用原始的更新函数
  updateActiveResourceItemOnly(newPath)
}

// 修改原有的updateActiveResourceItem函数，分离出只更新资源菜单的部分
function updateActiveResourceItemOnly(newPath) {
  console.log("Sidebar: 更新资源菜单激活状态，路径:", newPath)
  console.log("Sidebar: 当前资源菜单数量:", resourceMenus.value.length)
  console.log(
    "Sidebar: 当前资源菜单列表:",
    resourceMenus.value.map(item => ({
      path: item.path,
      title: item.meta?.title,
      name: item.name,
    })),
  )

  if (resourceMenus.value.length === 0) {
    console.log("Sidebar: 没有资源菜单，跳过激活状态更新")
    return
  }

  // 标准化路径的辅助函数
  const normalizePath = path => {
    if (!path) return ""
    return path.replace(/^\/+/, "").replace(/\/+$/, "").toLowerCase()
  }

  const normalizedNewPath = normalizePath(newPath)
  console.log("Sidebar: 标准化后的新路径:", normalizedNewPath)

  // 查找匹配的资源菜单项
  let matchedMenuItem = null
  let bestMatchScore = 0

  for (const menuItem of resourceMenus.value) {
    const normalizedItemPath = normalizePath(menuItem.path)

    // 精确匹配
    if (normalizedNewPath === normalizedItemPath) {
      matchedMenuItem = menuItem
      bestMatchScore = 999 // 精确匹配给最高分
      break
    }

    // 前缀匹配（新路径以菜单项路径开头）
    if (normalizedNewPath.startsWith(normalizedItemPath) && normalizedItemPath) {
      const matchScore = normalizedItemPath.length
      if (matchScore > bestMatchScore) {
        bestMatchScore = matchScore
        matchedMenuItem = menuItem
      }
    }

    // 反向匹配（菜单项路径以新路径开头）
    if (normalizedItemPath.startsWith(normalizedNewPath) && normalizedNewPath) {
      const matchScore = normalizedNewPath.length
      if (matchScore > bestMatchScore) {
        bestMatchScore = matchScore
        matchedMenuItem = menuItem
      }
    }

    // 包含匹配
    if (normalizedNewPath.includes(normalizedItemPath) && normalizedItemPath) {
      const matchScore = normalizedItemPath.length
      if (matchScore > bestMatchScore) {
        bestMatchScore = matchScore
        matchedMenuItem = menuItem
      }
    }

    // 检查路由名称匹配
    if (menuItem.name && normalizedNewPath.includes(menuItem.name.toLowerCase())) {
      const matchScore = menuItem.name.length
      if (matchScore > bestMatchScore) {
        bestMatchScore = matchScore
        matchedMenuItem = menuItem
      }
    }
  }

  // 如果找到匹配的菜单项，更新激活状态
  if (matchedMenuItem) {
    if (matchedMenuItem.path !== activeResourceItem.value) {
      console.log("Sidebar: 🔄 更新资源菜单激活状态:", {
        from: activeResourceItem.value,
        to: matchedMenuItem.path,
        title: matchedMenuItem.meta?.title,
      })
      activeResourceItem.value = matchedMenuItem.path
      activeDetailItem.value = matchedMenuItem
    } else {
      console.log("Sidebar: ✓ 激活状态已经正确，无需更新")
    }
  } else {
    console.log("Sidebar: ❌ 没有找到匹配的资源菜单项，当前路径:", newPath)
    console.log("Sidebar: 当前激活项:", activeResourceItem.value)
    // 不清空选择，保持原有状态
  }
}

// 新增：展开的第五级菜单项
const expandedFifthLevelItems = ref([])

// 新增：当前激活的第五级菜单项
const activeFifthItem = ref("")

// 新增：切换第五级菜单展开/收起
function toggleFifthLevel(itemId) {
  const index = expandedFifthLevelItems.value.indexOf(itemId)
  if (index === -1) {
    expandedFifthLevelItems.value.push(itemId)
  } else {
    expandedFifthLevelItems.value.splice(index, 1)
  }
}

// 新增：处理第五级菜单点击
function handleFifthLevelMenuClick(menuItem) {
  console.log("=== 五级菜单点击 ===")
  console.log("菜单项:", menuItem)

  if (!menuItem) {
    console.log("点击的菜单项为空")
    return
  }

  // 立即设置当前活动的五级菜单项（预先设置，确保UI立即响应）
  const newActiveItem = menuItem.path || menuItem.name
  activeFifthItem.value = newActiveItem
  console.log("预先设置活动五级菜单项:", activeFifthItem.value)

  // 构建可能的路由路径
  const possiblePaths = []

  // 获取当前选中的顶部菜单路径和三级菜单路径
  const activeTopNavMenu = appStore.activeTopNavMenu
  const activeThirdMenu = activeModuleTab.value

  console.log("当前顶部菜单路径:", activeTopNavMenu)
  console.log("当前三级菜单路径:", activeThirdMenu)

  // 如果菜单项有完整的path属性，直接使用
  if (menuItem.path && menuItem.path.startsWith("/")) {
    possiblePaths.push(menuItem.path)
  }

  // 基于当前选中的顶部菜单和三级菜单构建完整路径
  if (activeTopNavMenu && activeThirdMenu && menuItem.path) {
    const topNavPath = activeTopNavMenu.endsWith("/")
      ? activeTopNavMenu.slice(0, -1)
      : activeTopNavMenu
    const thirdPath = activeThirdMenu.startsWith("/")
      ? activeThirdMenu.slice(1)
      : activeThirdMenu
    const fourthPath = menuItem.path.startsWith("/")
      ? menuItem.path.slice(1)
      : menuItem.path

    const fullPath = `${topNavPath}/${thirdPath}/${fourthPath}`
    possiblePaths.push(fullPath)
    console.log("构建的完整五级菜单路径:", fullPath)
  }

  // 基于menuItem的name构建路径
  if (activeTopNavMenu && activeThirdMenu && menuItem.name) {
    const topNavPath = activeTopNavMenu.endsWith("/")
      ? activeTopNavMenu.slice(0, -1)
      : activeTopNavMenu
    const thirdPath = activeThirdMenu.startsWith("/")
      ? activeThirdMenu.slice(1)
      : activeThirdMenu

    const fullPathWithName = `${topNavPath}/${thirdPath}/${menuItem.name}`
    const fullPathWithNameLower = `${topNavPath}/${thirdPath}/${menuItem.name.toLowerCase()}`

    possiblePaths.push(fullPathWithName)
    possiblePaths.push(fullPathWithNameLower)
    console.log("基于name构建的路径:", fullPathWithName)
  }

  // 如果有component信息，尝试构建基于component的路径
  if (menuItem.component && typeof menuItem.component === "string") {
    possiblePaths.push(`/${menuItem.component}`)
    console.log("基于component构建的路径:", `/${menuItem.component}`)
  }

  console.log("所有尝试的路径列表:", possiblePaths)

  // 尝试导航到第一个可用的路径
  for (const path of possiblePaths) {
    if (path && path !== "/") {
      try {
        console.log("尝试导航到路径:", path)
        router.push({ path: path })
        console.log("导航成功:", path)
        return
      } catch (error) {
        console.warn("导航到路径失败:", path, error.message)
        continue
      }
    }
  }

  // 如果所有路径都失败，尝试基于name的路由导航
  if (menuItem.name) {
    try {
      console.log("尝试基于name导航:", menuItem.name)
      router.push({ name: menuItem.name })
      console.log("基于name导航成功:", menuItem.name)
      return
    } catch (error) {
      console.warn("基于name导航失败:", menuItem.name, error.message)
    }
  }

  // 如果所有导航尝试都失败，显示警告但不阻止用户操作
  console.warn("无法导航到五级菜单项:", menuItem)
  ElMessage.warning("页面正在开发中，暂时无法访问")
}
</script>

<style lang="scss" scoped>
// Import variables to use $base-sidebar-width
@import "@/assets/styles/variables.module.scss";

.sidebar-container {
  transition: width 0.28s;
  width: $base-sidebar-width !important;
  background-color: v-bind(getMenuBackground);
  position: fixed !important;
  font-size: 0px;
  // top: 80px !important;
  left: 0;
  z-index: 1001;
  overflow: hidden;
  // height: calc(100vh - 80px) !important;

  // 收起菜单时的图标容器
  .collapsed-menu-icons {
    display: flex;
    flex-direction: column;
    align-items: center;
    // padding-top: 20px;

    .icon-item {
      margin-bottom: 6px; // 增加图标间距
      cursor: pointer;
      border-radius: 8px;
      background: #3f444d;

      /* 默认状态-mg */
      box-shadow: -4px 6px 4px 0 rgba(255, 255, 255, 0.3) inset,
        4px -4px 4px 0 rgba(0, 0, 0, 0.35) inset, -4px -4px 12px 0 rgba(59, 68, 81, 0.75),
        6px 6px 12px 0 rgba(0, 0, 0, 0.75);
      // width: 48px; // 增加宽度
      // height: 48px; // 增加高度
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: 4px;
      transition: all 0.3s ease;

      img {
        width: 50px; // 增加图片宽度
        height: 50px; // 增加图片高度
        object-fit: contain;
      }

      &:hover {
        background-color: rgba(255, 255, 255, 0.1);
      }
      &.active {
        // background-color: rgba(248, 182, 45, 0.2);
        // box-shadow: -1px -1px 4px 0px rgba(225, 246, 255, 0.3) inset,
        //   1px 1px 4px 0px rgba(0, 18, 45, 0.8) inset;
        border-radius: 8px;
        background: #469cd5 !important;

        /* 激活状态 */
        box-shadow: 2px 2px 10px 0 rgba(0, 18, 45, 0.8) inset,
          -2px -2px 10px 0 rgba(225, 246, 255, 0.3) inset;
      }
    }
  }

  // 详情面板样式
  .detail-panel {
    width: calc(100% - 20px);
    margin: 10px;
    font-size: 14px;
    position: relative;
    z-index: 1003; // 高于底部Logo盒子的z-index

    // 详情面板头部
    .detail-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background-color: #94a0b8;
      color: #ffffff;
      padding: 7px 11px;
      border-radius: 8px;
      cursor: pointer;
      box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
        4px 4px 18px 0px rgba(0, 0, 0, 0.75);
      margin-bottom: 10px;

      .detail-title {
        font-weight: 500;
        text-align: left;
      }

      .detail-toggle {
        width: 20px;
        height: 20px;
        display: flex;
        justify-content: center;
        align-items: center;

        .arrow {
          transition: transform 0.3s ease;

          &.expanded {
            transform: rotate(180deg);
          }
        }
      }

      &:hover {
        filter: brightness(1.05);
      }
    }

    // 详情内容包装器
    .detail-content-wrapper {
      background-color: #272f38;
      border-radius: 8px;
      padding: 10px;
      box-shadow: -2px -2px 10px 0px rgba(0, 18, 45, 0.3490196078) inset,
        2px 2px 10px 0px rgba(0, 18, 45, 0.3490196078) inset,
        -4px 0px 10px 0px rgba(0, 8, 19, 0.3490196078) inset,
        4px 0px 10px 0px rgba(0, 8, 19, 0.3490196078) inset;

      // 覆盖 el-scrollbar 样式
      :deep(.el-scrollbar) {
        width: 100%;

        .el-scrollbar__bar {
          opacity: 0.3;

          &:hover {
            opacity: 0.5;
          }
        }

        .el-scrollbar__bar.is-vertical {
          width: 6px;
        }

        .el-scrollbar__thumb {
          background-color: rgba(255, 255, 255, 0.5);
          border-radius: 3px;
        }

        .el-scrollbar__wrap {
          overflow-x: hidden;
        }
      }

      // 详情项目列表
      .detail-items {
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding-right: 8px;
      }

      // 详情项目
      .detail-item {
        display: flex;
        align-items: center;
        color: #ffffff;
        padding: 7px 15px;
        cursor: pointer;
        border-radius: 8px;
        transition: all 0.3s ease;
        background-color: #3f444d;

        .bullet {
          margin-right: 8px;
        }

        &:hover {
          background-color: rgba(255, 255, 255, 0.1);
        }

        &.active {
          background-color: #febf3b;
          // color: #000000;
          font-weight: 500;
          box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
            -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
        }
      }
    }
  }

  // 底部Logo盒子样式
  .bottom-logo-box {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 120px;
    background-image: url("@/assets/images/left_menu_bg.png");
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1002;

    // .logo-image {
    //   position: relative;
    //   display: inline-block;
    //   margin-bottom: 78px;
    //   // max-width: 80%;
    //   width: 160px;
    //   height: 59px;
    //   background-color: #9c9c9c;
    //   opacity: 0.5;
    //   color: #2b2c2e;
    //   border-radius: 8px;
    //   // display: flex;
    //   // align-items: center;
    //   // justify-content: center;
    //   // max-height: 60%;
    //   // object-fit: contain;
    // }
    .logo-image {
      display: inline-block;
      margin-bottom: 78px;
      max-width: 80%;
      max-height: 60%;
      object-fit: contain;
    }
  }

  // 模块选项卡容器样式
  .module-tabs {
    display: flex;
    height: 38px;
    // width: calc(100% - 38px); // 为汉堡包按钮留出空间
    background-color: var(--sidebar-bg);
    // margin-right: 38px; // 为汉堡包按钮留出空间
  }

  // 卡片盒子样式
  .card-box {
    background-color: #272f38;
    border-radius: 12px;
    padding: 10px;
    margin: 10px;
    box-shadow: -2px -2px 10px 0px #00122d59 inset, 2px 2px 10px 0px #00122d59 inset,
      -4px 0px 10px 0px #00081359 inset, 4px 0px 10px 0px #00081359 inset;
    height: 300px;

    // 内部卡片样式
    .inner-card {
      background-color: #3f444d;
      height: 40px;
      border-radius: 8px;
      padding: 4px 6px 4px 6px;
      box-shadow: -2px -2px 10px 0px #00122d59 inset, 2px 2px 10px 0px #00122d59 inset,
        -4px 0px 10px 0px #00081359 inset, 4px 0px 10px 0px #00081359 inset;

      // 图标容器样式
      .icon-container {
        display: flex;
        justify-content: space-between;
        align-items: center;
        height: 100%;

        // 图标项样式
        .icon-item {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 30px;
          height: 30px;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.3s ease;

          img {
            width: 24px;
            height: 24px;
          }

          &:hover {
            background-color: rgba(255, 255, 255, 0.1);
          }

          &.active {
            background-color: rgba(248, 182, 45, 0.2);
            box-shadow: -1px -1px 4px 0px rgba(225, 246, 255, 0.3) inset,
              1px 1px 4px 0px rgba(0, 18, 45, 0.8) inset;
          }
        }
      }
    }

    // 新增：搜索框容器样式
    .search-box-container {
      margin-top: 8px; // 与上方元素保持间距
      padding: 0 4px; // 轻微内边距

      // 针对 el-input 的样式调整 (确保 !important)
      :deep(.el-input__wrapper) {
        // Element Plus 更新后可能使用 .el-input__wrapper
        background-color: #3f444d !important;
        box-shadow: none !important; // 移除默认的聚焦阴影等
        border-radius: 6px !important;
        height: 30px !important;
        padding: 1px 11px !important; // 调整内边距
      }
      :deep(.el-input__inner) {
        color: #ffffff !important; // 文字颜色
        height: 28px !important; // 配合 wrapper 的 padding
        line-height: 28px !important;
        background-color: transparent !important; // 内部输入框背景透明
        border: none !important; // 移除内部边框
        box-shadow: none !important; // 移除内部阴影
        caret-color: #ffffff; // 光标颜色

        &::placeholder {
          color: #a7abb1 !important; // 占位符颜色
        }
      }
      // 图标颜色和对齐 (更可靠的方式)
      :deep(.el-input__icon) {
        color: #a7abb1 !important; // 图标颜色
        line-height: 30px !important; // 尝试用 line-height 对齐图标容器内的图标
      }
      :deep(.el-input__prefix),
      :deep(.el-input__suffix) {
        line-height: 30px !important; // 容器行高
        height: 30px !important;
      }
      // 清除按钮样式 (如果需要)
      :deep(.el-input__suffix-inner .el-input__clear) {
        color: #a7abb1 !important;
        &:hover {
          color: #ffffff !important;
        }
      }
    }

    // 列表容器样式
    .list-container {
      margin-top: 5px;
      overflow: hidden; // 隐藏溢出内容

      .el-scrollbar {
        height: 100%;
        max-height: 290px; // 设置最大高度，确保不会超出卡片盒子

        // 滚动条样式
        :deep(.el-scrollbar__bar) {
          opacity: 0.3;

          &:hover {
            opacity: 0.5;
          }
        }

        :deep(.el-scrollbar__bar.is-vertical) {
          width: 6px;
        }

        :deep(.el-scrollbar__thumb) {
          background-color: rgba(255, 255, 255, 0.5);
          border-radius: 3px;
        }
      }

      .list-wrapper {
        display: flex;
        flex-direction: column;
        gap: 4px;
        // padding-right: 8px;

        // 为滚动条留出空间
      }

      // 列表项样式
      .list-item {
        background-color: #3f444d;
        color: #ffffff;
        border-radius: 8px;
        font-size: 14px;
        transition: all 0.3s ease;
        box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
          4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
          -4px -4px 10px 0px rgba(59, 68, 81, 0.5), 6px 6px 10px 0px rgba(0, 0, 0, 0.5);

        // 列表项内容
        .list-item-content {
          height: 36px;
          display: flex;
          align-items: center;
          padding: 12px 15px;
          cursor: pointer;

          &:hover {
            filter: brightness(1.1);
          }
        }

        // 第五级菜单列表
        .fifth-level-list {
          overflow: hidden;
          max-height: 0;
          transition: max-height 0.3s ease;

          &.visible {
            max-height: 500px; // 根据需要调整最大高度
          }

          .fifth-level-item {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            color: #ffffff;
            padding: 8px 12px 8px 30px; // 增加左侧缩进
            margin-top: 4px;
            cursor: pointer;
            border-radius: 6px;
            background-color: #33383f;
            transition: all 0.3s ease;

            .fifth-level-content {
              display: flex;
              align-items: center;
              width: 100%;
              cursor: pointer;

              .bullet {
                margin-right: 8px;
                font-size: 16px;
              }

              .item-name {
                flex: 1;
              }
            }

            &:hover {
              background-color: rgba(255, 255, 255, 0.1);
            }

            &.active {
              background-color: #febf3b;
              color: #000000;
              font-weight: 500;
              box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
                -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
            }
          }
        }

        &.active {
          background-color: #febf3b;
          color: #000000;
          font-weight: 500;
          box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
            -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
        }

        // 列表项展开/收起图标
        .toggle-icon {
          display: inline-flex;
          justify-content: center;
          align-items: center;
          width: 16px;
          height: 16px;
          font-size: 16px;
          line-height: 16px;
          text-align: center;
          margin-right: 8px;
          font-weight: bold;
          cursor: pointer;
          color: #ffffff;
          border-radius: 3px;
          transition: all 0.2s ease;

          &:hover {
            background-color: rgba(255, 255, 255, 0.2);
          }
        }

        // 无子项时的占位符
        .toggle-placeholder {
          width: 16px;
          margin-right: 8px;
        }

        // 子列表容器
        .sub-list {
          padding-left: 20px;
          padding-right: 10px;
          padding-bottom: 8px;

          // 子列表项
          .sub-list-item {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            color: #ffffff;
            padding: 8px 12px;
            margin-top: 4px;
            cursor: pointer;
            border-radius: 6px;
            background-color: #33383f;
            transition: all 0.3s ease;

            .sub-item-bullet {
              margin-right: 8px;
            }

            &:hover {
              background-color: rgba(255, 255, 255, 0.1);
            }

            &.active {
              background-color: #febf3b;
              color: #000000;
              font-weight: 500;
              box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
                -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
            }

            // 添加二级列表内容样式
            .sub-item-content {
              display: flex;
              align-items: center;
              width: 100%;
              cursor: pointer;
            }

            // 添加二级列表的展开/收起图标样式
            .toggle-icon-small {
              display: inline-flex;
              justify-content: center;
              align-items: center;
              width: 14px;
              height: 14px;
              font-size: 14px;
              line-height: 14px;
              text-align: center;
              margin-left: auto;
              font-weight: bold;
              cursor: pointer;
              color: #ffffff;
              border-radius: 3px;
              transition: all 0.2s ease;

              &:hover {
                background-color: rgba(255, 255, 255, 0.2);
              }
            }

            // 三级列表容器样式
            .third-list {
              width: 100%;
              padding-left: 0;
              padding-top: 4px;

              // 三级列表项样式
              .third-level-item {
                margin-left: 0;
                background-color: #292f38;
                width: 100%;
                padding-left: 15px; // 添加左侧缩进，与二级列表错开

                .sub-item-content {
                  padding: 0; // 重置内边距
                }

                .sub-item-bullet {
                  font-size: 80%; // 稍微缩小圆点大小，区分层级
                }

                &:hover {
                  background-color: rgba(255, 255, 255, 0.08);
                }

                &.active {
                  background-color: #febf3b;
                  color: #000000;
                }
              }
            }
          }
        }

        &.active {
          background-color: #febf3b;
          color: #000000;
          font-weight: 500;
          box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
            -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;

          // 子列表项在父项激活状态下的样式
          .sub-list-item {
            background-color: #e4ab30;
            color: #000000;

            &:hover {
              background-color: rgba(228, 171, 48, 0.85);
            }

            &.active {
              background-color: #febf3b;
              box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
                -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
            }
          }
        }
      }
    }
  }

  // 模块选项卡按钮样式优化
  .module-tab {
    flex: 1;
    border: none;
    border-radius: 9px; // 添加8px圆角
    background-color: #4a4a4a;
    color: #ffffff;
    font-size: 14px;
    cursor: pointer;
    outline: none;
    transition: background-color 0.3s, flex-grow 0.3s;
    padding: 8px 12px; // 添加内边距
    margin: 0 4px; // 添加外边距
    // 添加组合阴影效果
    box-shadow: 2px 2px 4px 0px #000000bf, -2px -2px 8.2px 0px #3b4451bf,
      -2px 2px 2px 0px #ffffff40 inset;

    &.active {
      flex-grow: 1.5;
      background-color: #f8b62d; // 黄色激活背景
      color: #000000; // 黑色文字
      font-weight: bold;
      // 更新：活跃状态的阴影效果
      box-shadow: -2px -2px 10px 0px #e1f6ff4d inset, 2px 2px 10px 0px #00122dcc inset;
    }

    &:hover:not(.active) {
      background-color: #5a5a5a;
    }

    &:first-child {
      margin-left: 8px; // 第一个按钮左侧多一点边距
    }

    &:last-child {
      margin-right: 8px; // 最后一个按钮右侧多一点边距
    }
  }

  .horizontal-collapse-transition {
    transition: 0s width ease-in-out, 0s padding-left ease-in-out,
      0s padding-right ease-in-out;
  }

  .hamburger-container {
    position: absolute;
    top: 50%;
    right: 0px;
    z-index: 9999;
    cursor: pointer;
    height: 28px; // 稍微调整高度
    width: 28px; // 指定宽度
    line-height: normal;
    color: v-bind(getMenuTextColor);
    display: flex;
    justify-content: center;
    align-items: center;
    color: #808181;
  }

  .scrollbar-wrapper {
    overflow-x: hidden !important;
    background-color: v-bind(getMenuBackground);
  }

  .el-scrollbar__bar.is-vertical {
    right: 5px;
  }

  .el-scrollbar {
    height: 100%;
  }

  &.has-logo {
    .el-scrollbar {
    }
  }

  .el-menu {
    border: none;
    height: 100%;
    width: 100% !important;
    background-color: v-bind(getMenuBackground);
    color: v-bind(getMenuTextColor);

    .el-menu-item,
    .el-sub-menu__title {
      &:hover {
        background-color: var(--menu-hover, rgba(0, 0, 0, 0.06)) !important;
      }
    }

    .el-menu-item {
      color: v-bind(getMenuTextColor);

      &.is-active {
        color: var(--menu-active-text, #409eff);
        background-color: var(--menu-hover, rgba(0, 0, 0, 0.06)) !important;
      }
    }

    .el-sub-menu__title {
      color: v-bind(getMenuTextColor);
    }
  }

  &.hideSidebar {
    width: 54px !important;

    .hamburger-container {
      right: 5px;
    }

    .collapsed-menu-icons {
      width: 100%;
    }
  }

  // 新增：空资源提示样式
  .empty-resource {
    padding: 20px;
    text-align: center;
    color: #ffffff;
    opacity: 0.6;
    font-size: 14px;
  }
}

// 加载状态、错误状态和空状态样式
.loading-state,
.error-state,
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  color: #ffffff;
  gap: 10px;
  font-size: 14px;

  .el-icon {
    font-size: 24px;
  }

  span {
    font-size: 14px;
    font-weight: 500;
    text-align: center;
    line-height: 1.5;
  }
}

.error-state {
  color: #ff6b6b !important;

  span {
    color: #ff6b6b !important;
  }
}

.empty-state {
  color: #c0c0c0 !important;
  font-style: italic;

  span {
    color: #c0c0c0 !important;
    font-size: 14px;
    font-weight: 500;
  }
}
</style>
