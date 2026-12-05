<template>
  <div class="sidebar-container">
    <div class="tab-container">
      <div class="module-tabs">
        <button
          v-for="(thirdMenu, index) in thirdLevelMenus"
          :key="thirdMenu.path || index"
          class="module-tab"
          :class="{ active: activeModuleTab === thirdMenu.path }"
          @click="switchModule(thirdMenu.path, thirdMenu)"
        >
          {{ getmenuTitle_gy(thirdMenu) }}
        </button>
      </div>
    </div>
    <!-- 业务 -->
    <div
      v-if="activeTab === 'business'"
      class="business-container"
      :class="{ resizing: isResizing }"
      :style="{
        '--top-ratio': topRatio,
        '--bottom-ratio': 100 - topRatio,
      }"
    >
      <div ref="projectCardRef" class="card-box project-card">
        <div class="search-box-container">
          <el-input
            class="list-search"
            placeholder="输入关键字进行过滤"
            v-model="filterText"
            clearable
            @keyup.enter="getProjectListTrees"
            @clear="getProjectListTrees"
            size="small"
          />
        </div>

        <div
          class="list-container project-list-container"
          style="height: calc(100% - 35px)"
        >
          <el-scrollbar>
            <!-- 开工项目区域 - 固定在顶部 -->
            <div
              class="project-section start-projects"
              :class="{ collapsed: isStartCollapsed }"
            >
              <el-tree
                :key="startTreeKey"
                @node-click="handleStartProjectClick"
                @node-expand="handleNodeExpand"
                @node-collapse="handleNodeCollapse"
                :data="[data[0]]"
                :props="defaultProps"
                :expand-on-click-node="false"
                :filter-node-method="filterNode"
                :default-expanded-keys="!isStartCollapsed ? startDefaultExpandedKeys : []"
                node-key="id"
                ref="startTreeRef"
                class="filter-tree"
                highlight-current
              >
                <template #default="{ node }">
                  <el-tooltip
                    :content="node?.label || ''"
                    placement="top"
                    effect="dark"
                    popper-class="sidebar-tree-tooltip"
                    :visible="isTreeTipVisible(node)"
                    :disabled="!isTreeTipOverflow(node)"
                  >
                    <span
                      class="tree-node-label"
                      @mouseenter="onTreeLabelEnter($event, node)"
                      @mouseleave="onTreeLabelLeave(node)"
                    >{{ node?.label || "" }}</span>
                  </el-tooltip>
                </template>
              </el-tree>
              <!-- 添加一个提示信息，当没有数据时显示 -->
              <!-- <div
                v-if="!(data[0]?.children && data[0]?.children.length > 0)"
                class="no-data"
              >
                暂无开工项目
              </div> -->
            </div>

            <!-- 完工项目区域 - 固定在底部 -->
            <div
              class="project-section completed-projects"
              :class="{
                floating: isCompletedExpanded && isStartCollapsed,
                'sliding-up': slidingUp,
              }"
              :style="{
                marginTop:
                  isStartCollapsed && isCompletedExpanded
                    ? '0'
                    : isStartCollapsed
                    ? '0'
                    : '10px',
                position:
                  isCompletedExpanded && isStartCollapsed ? 'relative' : 'absolute',
                bottom: isCompletedExpanded && isStartCollapsed ? 'auto' : '0',
              }"
            >
              <!-- <div class="header">完工项目</div> -->
              <el-tree
                :key="completedTreeKey"
                @node-click="handleCompletedProjectClick"
                @node-expand="handleNodeExpand1"
                @node-collapse="handleNodeCollapse1"
                :data="[data[1]]"
                :props="defaultProps"
                :expand-on-click-node="false"
                :filter-node-method="filterNode"
                :default-expanded-keys="
                  isCompletedExpanded ? completedDefaultExpandedKeys : []
                "
                node-key="id"
                ref="completedTreeRef"
                accordion
                class="filter-tree"
                highlight-current
              >
                <template #default="{ node }">
                  <el-tooltip
                    :content="node?.label || ''"
                    placement="top"
                    effect="dark"
                    popper-class="sidebar-tree-tooltip"
                    :visible="isTreeTipVisible(node)"
                    :disabled="!isTreeTipOverflow(node)"
                  >
                    <span
                      class="tree-node-label"
                      @mouseenter="onTreeLabelEnter($event, node)"
                      @mouseleave="onTreeLabelLeave(node)"
                    >{{ node?.label || "" }}</span>
                  </el-tooltip>
                </template>
              </el-tree>
            </div>
          </el-scrollbar>
        </div>
      </div>

      <div
        class="dragManage"
        @pointerdown="startResize"
        @pointermove="resizePanels"
        @pointerup="stopResize"
        @pointercancel="stopResize"
      >
        <span class="drag-label">{{ projectLabel }}</span>
        <i @click="handleOpen" :class="[state ? 'open' : '']" style="cursor: pointer"></i>
      </div>

      <!-- 底部菜单栏 -->
      <div ref="bottomCardRef" class="card-box bottom-card">
        <div v-if="showBottomProjectMenuContent" class="list-container" style="height: 100%">
          <el-scrollbar style="height: 100%">
            <!-- :default-active="$route.path" -->
            <el-menu
              :default-active="defaultRouterPath"
              :key="menuKey"
              class="menu-list"
            >
              <template v-for="(item, index) in projectAllMenuList" :key="index">
                <!-- :index="`${item.path}/${projectId}`" -->
                <el-menu-item
                  :index="item.path"
                  v-show="
                    projectMenuList.indexOf(item.menuId) != -1 &&
                    (item.menuId !== 3 || systemType !== 'GBG国标')
                  "
                  @click="handleChangeMenu(item)"
                  class="list-item"
                  :class="{ active: activeMenuItem === item.menuId }"
                >
                  <span class="mana-opt">{{ item.menuName }}</span>
                </el-menu-item>
              </template>
            </el-menu>
          </el-scrollbar>
        </div>
      </div>
    </div>
    <!-- 资源 -->
    <div v-else class="body-container">
      <div class="card-box resource-card">
        <div class="inner-card">
          <div class="icon-container">
            <el-input
              v-model="searchTerm"
              class="list-search"
              size="small"
              clearable
              placeholder="请输入内容"
              @keyup.enter="handleResourceSearch"
              @clear="clearResourceSearch"
            />
          </div>
        </div>

        <div class="list-container resource-list-container">
          <el-scrollbar>
            <div class="list-wrapper">
              <div v-if="isLoadingFourthLevelMenus" class="loading-state">
                <span>加载中...</span>
              </div>
              <div v-else-if="loadError" class="error-state">
                <span>{{ loadError }}</span>
              </div>
              <div v-else-if="!activeModuleTab" class="empty-state">
                <span>请选择上方的菜单标签页</span>
              </div>
              <div
                v-else-if="
                  resourceSearchTerm.trim() && filteredFourthLevelMenus.length === 0
                "
                class="empty-state"
              >
                <span>搜索无结果</span>
              </div>
              <div v-else-if="fourthLevelMenus.length === 0" class="empty-state">
                <span>{{ t("menu.noMoenu") }}</span>
              </div>
              <el-tree
                v-else
                ref="resourceTreeRef"
                @node-click="handleResourceTreeNodeClick"
                @node-expand="handleResourceTreeNodeExpand"
                @node-collapse="handleResourceTreeNodeCollapse"
                :data="resourceTreeData"
                :props="resourceTreeProps"
                :expand-on-click-node="false"
                :default-expanded-keys="resourceDefaultExpandedKeys"
                node-key="id"
                class="filter-tree resource-filter-tree"
                highlight-current
                :current-node-key="activeResourceTreeNodeKey"
              >
                <template #default="{ node, data }">
                  <el-tooltip
                    :content="data.label || node?.label || ''"
                    placement="top"
                    effect="dark"
                    popper-class="sidebar-tree-tooltip"
                    :visible="isTreeTipVisible(node)"
                    :disabled="!isTreeTipOverflow(node)"
                  >
                    <span
                      class="tree-node-label"
                      @mouseenter="onTreeLabelEnter($event, node)"
                      @mouseleave="onTreeLabelLeave(node)"
                    >{{ data.label || node?.label || "" }}</span>
                  </el-tooltip>
                </template>
              </el-tree>
            </div>
          </el-scrollbar>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup name="sidebarIndex2">
import { ref, reactive, computed, onMounted, watch, nextTick } from "vue"
import { useRoute, useRouter } from "vue-router"
import { ElMessage, ElMessageBox } from "element-plus"
import { getProjectListTree } from "@/api/project/index.js"
import useAppStore from "@/store/modules/app"
import usePermissionStore from "@/store/modules/permission"
import { useI18n } from "vue-i18n"
import {
  findProjectNodePathByRoute,
  getProjectOrderNumberFromNode,
  getRouteProjectIdentifier,
  hasResolvedProjectIdentifier,
  resolveProjectIdentifier,
  saveProjectSelection,
} from "./projectRouteSync.js"

// 引用

const route = useRoute()
const router = useRouter()
const appStore = useAppStore()
const permissionStore = usePermissionStore()
const { t } = useI18n()
const emit = defineEmits(["update-bottom-logo-hidden"])
const treeTipOverflow = reactive({})
const treeTipVisible = reactive({})

function getTreeTipKey(node) {
  return String(node?.key ?? node?.data?.id ?? node?.label ?? "")
}

function isTreeTipOverflow(node) {
  return treeTipOverflow[getTreeTipKey(node)] === true
}

function isTreeTipVisible(node) {
  return treeTipVisible[getTreeTipKey(node)] === true
}

function onTreeLabelEnter(event, node) {
  const key = getTreeTipKey(node)
  const el = event.currentTarget
  const overflow = el.scrollWidth > el.clientWidth + 1
  treeTipOverflow[key] = overflow
  treeTipVisible[key] = overflow
}

function onTreeLabelLeave(node) {
  treeTipVisible[getTreeTipKey(node)] = false
}

// refs
const treeRef = ref(null)
const startTreeRef = ref(null)
const completedTreeRef = ref(null)
const resourceTreeRef = ref(null)
const projectCardRef = ref(null)
const bottomCardRef = ref(null)

// reactive data
const activeTab = ref("business")
const activeModuleTab = ref("")
const topRatio = ref(55)
const isResizing = ref(false)
const resizeStartY = ref(0)
const resizeStartRatio = ref(55)
const resizeAvailableHeight = ref(0)
const openTree = ref([-1])
const data = ref([
  {
    label: "开工项目",
    id: -1,
    children: [
      // { label: "Y25-F001", id: 1, deptId: 101 },
      // { label: "Y25-F002", id: 2, deptId: 102 },
    ],
  },
  {
    label: "完工项目",
    id: -2,
    children: [
      // { label: "Y24-001", id: 3, deptId: 103 },
      // { label: "Y24-002", id: 4, deptId: 104 },
    ],
  },
])
const defaultProps = ref({
  children: "children",
  label: "label",
})
const projectLabel = ref("")
const projectId = ref("")
const selectedTreeNodeId = ref("")
const isIndexPage = computed(() => route.path === "/index")
// 底部框始终保留；仅 /index 页隐藏框内菜单内容，业务页刷新后也照常显示
const showBottomProjectMenuContent = computed(() => !isIndexPage.value)
const startDefaultExpandedKeys = ref([])
const completedDefaultExpandedKeys = ref([])
const startTreeKey = ref(0)
const completedTreeKey = ref(0)
const systemType = ref("") // 体系标准
const deptId = ref(null)
const type = ref("")
const state = ref(false)
const filterText = ref("")
const searchTerm = ref("")
const resourceSearchTerm = ref("")
const orderNumber = ref("")
const isListSearch = ref(false)
const currentLang = ref(
  localStorage.getItem("ruoyi-lang") ? localStorage.getItem("ruoyi-lang") : "zh-CN",
)
const activeItem = ref("")
const activeFifthItem = ref("")
const expandedFifthLevelItems = ref([])
const loadError = ref(null)
// 默认高亮的menuId
const DEFAULT_PROJECT_MENU_ID = 3
const START_PROJECT_DEFAULT_PATH = "/soldering/project/busec/cover"
const START_PROJECT_DEFAULT_MENU_ID = 3
const defaultRouterPath = ref("")
const projectAllMenuList = ref([
  // {
  //   menuId: 1,
  //   menuName: "项目管理",
  //   path: "/soldering/project/busec/projectManagement",
  // },
  // { menuId: 1, menuName: "总控", path: "/GYHJXM001/index" },
  // { menuId: 1, menuName: "总控台 ", path: "/soldering/project/busec/GYHJXM001" },
  { menuId: 3, menuName: "封面", path: "/soldering/project/busec/cover" },
  {
    menuId: 2,
    menuName: "节点图及节点清单",
    path: "/soldering/project/busec/weldedSplice",
  },

  {
    menuId: 4,
    menuName: "焊材汇总表",
    path: "/soldering/project/busec/summary",
  },
  {
    menuId: 5,
    menuName: "WPS/PQR/WPQ",
    path: "/soldering/project/busec/wpsProject",
  },
  {
    menuId: 6,
    menuName: "热处理工艺",
    path: "/soldering/project/busec/heatTreatment",
  },
  {
    menuId: 7,
    menuName: "交付资料",
    path: "/soldering/project/busec/delivery",
  },
  {
    menuId: 8,
    menuName: "节点焊接任务",
    path: "/soldering/project/busec/nodeWelding",
  },
])
const projectMenuList = ref([1, 2, 3, 4, 5, 6, 7, 8])
const menuKey = ref(1)
const deptOptions = ref([
  { dictLabel: "生产部", dictValue: 101 },
  { dictLabel: "技术部", dictValue: 102 },
  { dictLabel: "质检部", dictValue: 103 },
])
const activeIcon = ref("add")
let activeMenuItem = ref("")

// computed
const getmenuTitle_gy = menu => {
  if (!menu) return ""
  const meta = menu.meta || {}
  return currentLang.value === "zh-CN" ? meta.title : meta.titleEn
}

const normalizeRoutePath = path => {
  if (!path) return ""
  return path.replace(/^\/+/, "").replace(/\/+$/, "").toLowerCase()
}

const getProjectMenuByPath = path => {
  const normalizedPath = normalizeRoutePath(path)
  if (!normalizedPath) return null

  return projectAllMenuList.value.find(item => {
    const menuPath = normalizeRoutePath(item.path)
    return normalizedPath === menuPath || normalizedPath.startsWith(`${menuPath}/`)
  })
}

const getDefaultProjectMenu = () => {
  const defaultMenu = projectAllMenuList.value.find(
    item => item.menuId === DEFAULT_PROJECT_MENU_ID,
  )
  if (route.path !== "/index" && defaultMenu) {
    activeMenuItem.value = defaultMenu.menuId
  }
  return defaultMenu
}

const syncActiveProjectMenuByPath = path => {
  if (path === "/index") {
    activeMenuItem.value = ""
    defaultRouterPath.value = ""
    return
  }

  const matchedMenu = getProjectMenuByPath(path) || getDefaultProjectMenu()

  if (!matchedMenu) return

  activeMenuItem.value = matchedMenu.menuId
  defaultRouterPath.value = matchedMenu.path
}

const buildFullThirdLevelPath = thirdPath => {
  if (!thirdPath) return ""
  if (thirdPath.startsWith("/") || thirdPath.startsWith("http")) {
    return thirdPath
  }

  const activeTopNavMenu = appStore.activeTopNavMenu
  if (!activeTopNavMenu) {
    return thirdPath
  }

  const topNavPath = activeTopNavMenu.endsWith("/")
    ? activeTopNavMenu.slice(0, -1)
    : activeTopNavMenu
  const normalizedThirdPath = thirdPath.startsWith("/") ? thirdPath.slice(1) : thirdPath
  return `${topNavPath}/${normalizedThirdPath}`
}

const isBusinessMenu = menu => {
  const text = `${menu?.path || ""} ${menu?.name || ""} ${menu?.meta?.title || ""}`
  return text.toLowerCase().includes("busec") || text.includes("业务")
}

const setActiveTabByMenu = menu => {
  activeTab.value = isBusinessMenu(menu) ? "business" : "resource"
}

const thirdLevelMenus = computed(() => {
  const activeTopNavMenu = appStore.activeTopNavMenu
  if (activeTopNavMenu) {
    const menus = permissionStore.getThirdLevelMenus(activeTopNavMenu)
    if (menus && menus.length > 0) {
      return menus
    }
  }

  const topNavComponent = document.querySelector(".topmenu-container")
  if (topNavComponent) {
    const activeMenuItem = topNavComponent.querySelector(".el-menu-item.is-active")
    const activeMenuPath = activeMenuItem?.getAttribute("index")
    if (activeMenuPath) {
      const menus = permissionStore.getThirdLevelMenus(activeMenuPath)
      if (menus && menus.length > 0) {
        return menus
      }
    }
  }

  const currentPath = route.path
  const topRouters = permissionStore.topbarRouters
  if (!topRouters || topRouters.length === 0) {
    return []
  }

  const normalizedCurrentPath = normalizeRoutePath(currentPath)
  let bestMatch = null
  let bestScore = 0

  for (const topMenu of topRouters) {
    if (!topMenu.children || topMenu.children.length === 0) continue

    for (const secondMenu of topMenu.children) {
      const secondMenuFullPath =
        secondMenu.path.startsWith("/") || secondMenu.path.startsWith("http")
          ? secondMenu.path
          : `${topMenu.path.endsWith("/") ? topMenu.path.slice(0, -1) : topMenu.path}/${
              secondMenu.path
            }`
      const normalizedSecondMenuPath = normalizeRoutePath(secondMenuFullPath)

      if (
        normalizedCurrentPath.startsWith(normalizedSecondMenuPath) &&
        normalizedSecondMenuPath.length > bestScore
      ) {
        bestScore = normalizedSecondMenuPath.length
        bestMatch = secondMenu
      }
    }
  }

  if (bestMatch?.children?.length) {
    return bestMatch.children
  }

  for (const topMenu of topRouters) {
    const secondMenu = topMenu.children?.find(item => item.children?.length)
    if (secondMenu) {
      return secondMenu.children
    }
  }

  return []
})

const fourthLevelMenus = computed(() => {
  if (!activeModuleTab.value || activeTab.value === "business") {
    return []
  }

  return permissionStore.getFourthLevelMenus(
    buildFullThirdLevelPath(activeModuleTab.value),
  )
})

const matchesResourceSearch = (item, term) => {
  const searchableText = [getmenuTitle_gy(item), item?.meta?.title, item?.meta?.titleEn]
    .filter(Boolean)
    .join(" ")
    .toLowerCase()

  return searchableText.includes(term)
}

const filterResourceMenuTree = (nodes, term) => {
  return nodes.reduce((result, item) => {
    const children = Array.isArray(item.children)
      ? filterResourceMenuTree(item.children, term)
      : []

    if (matchesResourceSearch(item, term) || children.length > 0) {
      result.push({
        ...item,
        children,
      })
    }

    return result
  }, [])
}

const filteredFourthLevelMenus = computed(() => {
  const term = resourceSearchTerm.value.trim().toLowerCase()
  if (!term) {
    return fourthLevelMenus.value
  }

  return filterResourceMenuTree(fourthLevelMenus.value, term)
})

const isLoadingFourthLevelMenus = computed(() => false)

const isSecondModuleActive = modulePath => {
  const secondModule = thirdLevelMenus.value[1]
  return Boolean(secondModule && modulePath === secondModule.path)
}

const emitBottomLogoHidden = modulePath => {
  emit("update-bottom-logo-hidden", isSecondModuleActive(modulePath))
}

const resourceTreeProps = {
  children: "children",
  label: "label",
}

const getResourceTreeNodeKey = (menuItem, fallback = "") => {
  return menuItem?.path || menuItem?.name || menuItem?.meta?.title || fallback
}

const normalizeResourceTreeNodes = (nodes = [], parentKey = "") => {
  return nodes.map((item, index) => {
    const id = getResourceTreeNodeKey(
      item,
      parentKey ? `${parentKey}-${index}` : `resource-${index}`,
    )
    const childNodes = Array.isArray(item.children) ? item.children : []

    return {
      ...item,
      id,
      label: getmenuTitle_gy(item),
      children: normalizeResourceTreeNodes(childNodes, id),
    }
  })
}

const resourceTreeData = computed(() => {
  return normalizeResourceTreeNodes(filteredFourthLevelMenus.value)
})

const resourceDefaultExpandedKeys = computed(() => {
  if (!resourceSearchTerm.value.trim()) {
    return expandedFifthLevelItems.value
  }

  const expandedKeys = []
  const collectParentKeys = nodes => {
    nodes.forEach(node => {
      if (node.children?.length) {
        expandedKeys.push(node.id)
        collectParentKeys(node.children)
      }
    })
  }

  collectParentKeys(resourceTreeData.value)
  return expandedKeys
})

const activeResourceTreeNodeKey = computed(
  () => activeFifthItem.value || activeItem.value,
)

const syncResourceTreeCurrentKey = () => {
  nextTick(() => {
    resourceTreeRef.value?.setCurrentKey(activeResourceTreeNodeKey.value || null)
  })
}

const normalizeProjectTreeIds = (nodes = [], parentId = "") => {
  return nodes.map(item => {
    const originalId = item.originalId ?? item.id
    const id = parentId ? `${parentId}-${item.id}` : String(item.id)
    const childNodes = Array.isArray(item.childrenList)
      ? item.childrenList.length > 1
        ? item.childrenList
        : []
      : Array.isArray(item.children)
      ? item.children
      : []
    const children = normalizeProjectTreeIds(childNodes, id)

    return {
      ...item,
      id,
      originalId,
      children,
    }
  })
}

const getOriginalNodeId = data => data?.originalId ?? data?.id

const getRootProjectId = data => {
  const id = data?.id
  if (id === undefined || id === null) return ""

  const idText = String(id)
  return idText.startsWith("-") ? idText : idText.split("-")[0]
}

const getFirstSelectableProjectNodePath = (node, currentPath = []) => {
  if (!node) return null

  const nextPath = [...currentPath, node]
  const children = Array.isArray(node.children) ? node.children : []
  if (nextPath.length >= 4 && children.length === 0) {
    return nextPath
  }

  for (const child of children) {
    const matchedPath = getFirstSelectableProjectNodePath(child, nextPath)
    if (matchedPath) {
      return matchedPath
    }
  }

  return null
}

const getDefaultProjectNodePath = treeRoot => {
  const matchedPath = getFirstSelectableProjectNodePath(treeRoot)
  if (matchedPath) {
    return matchedPath
  }

  return treeRoot ? [treeRoot] : []
}

const getRootOnlyExpandedKeys = treeRoot => {
  if (!treeRoot) return []
  const rootKey = treeRoot.id
  return rootKey !== undefined && rootKey !== null ? [rootKey] : []
}

const getProjectExpandedKeysForNode = (nodeId, treeRoot) => {
  if (!treeRoot) return []

  if (!nodeId) {
    return getRootOnlyExpandedKeys(treeRoot)
  }

  const path = findProjectNodePath(nodeId)
  const rootId = String(treeRoot.id)
  if (!path.length || String(path[0]?.id) !== rootId) {
    return getRootOnlyExpandedKeys(treeRoot)
  }

  const ancestorKeys = path.slice(0, -1).map(item => item.id)
  return ancestorKeys.length ? ancestorKeys : getRootOnlyExpandedKeys(treeRoot)
}

const shouldExpandStartProjectFirstLevelOnly = () =>
  route.path === "/index" && !hasRouteProjectIdentifier()

const getStartProjectExpandedKeys = () => {
  const root = data.value[0]
  if (!root) return []

  if (shouldExpandStartProjectFirstLevelOnly()) {
    return getRootOnlyExpandedKeys(root)
  }

  return getProjectExpandedKeysForNode(selectedTreeNodeId.value, root)
}

const getCompletedProjectExpandedKeys = () => {
  const root = data.value[1]
  if (!root) return []

  return getProjectExpandedKeysForNode(selectedTreeNodeId.value, root)
}

const refreshStartProjectExpandedKeys = () => {
  startDefaultExpandedKeys.value = getStartProjectExpandedKeys()
  if (shouldExpandStartProjectFirstLevelOnly()) {
    isStartCollapsed.value = false
    isCompletedExpanded.value = false
    slidingUp.value = false
  } else {
    isStartCollapsed.value = false
  }
}

const refreshCompletedProjectExpandedKeys = () => {
  completedDefaultExpandedKeys.value = getCompletedProjectExpandedKeys()
}

const appendExpandedTreeKey = (expandedKeysRef, key) => {
  if (key === undefined || key === null) return
  if (!expandedKeysRef.value.includes(key)) {
    expandedKeysRef.value = [...expandedKeysRef.value, key]
  }
}

const removeExpandedTreeKey = (expandedKeysRef, key) => {
  if (key === undefined || key === null) return
  expandedKeysRef.value = expandedKeysRef.value.filter(id => id !== key)
}

const expandProjectTreeToNode = (treeRef, nodeId, expandedKeysRef) => {
  const tree = treeRef.value
  if (!tree || !nodeId) return

  const path = findProjectNodePath(nodeId)
  path.slice(0, -1).forEach(node => {
    appendExpandedTreeKey(expandedKeysRef, node.id)
    const treeNode = tree.getNode?.(node.id)
    if (treeNode && !treeNode.expanded) {
      treeNode.expand?.()
    }
  })
}

const findNodePathById = (node, targetId, currentPath = []) => {
  if (!node) return null

  const nextPath = [...currentPath, node]
  if (String(node.id) === String(targetId)) {
    return nextPath
  }

  const children = Array.isArray(node.children) ? node.children : []
  for (const child of children) {
    const matchedPath = findNodePathById(child, targetId, nextPath)
    if (matchedPath) {
      return matchedPath
    }
  }

  return null
}

const findProjectNodePath = nodeId => {
  return (
    findNodePathById(data.value[0], nodeId) ||
    findNodePathById(data.value[1], nodeId) ||
    []
  )
}

const getSecondLevelSystemType = nodePath => nodePath?.[2]?.systemType || ""

const getProjectOrderNumber = data => {
  return getProjectOrderNumberFromNode(data)
}

const getResolvedProjectIdentifier = () => resolveProjectIdentifier(route)

const hasRouteProjectIdentifier = () =>
  hasResolvedProjectIdentifier(getResolvedProjectIdentifier())

const persistProjectSelection = () => {
  saveProjectSelection({
    projectNodeId: selectedTreeNodeId.value,
    orderNumber: orderNumber.value,
    projectId: projectId.value,
  })
}

const syncProjectSelectionToRouteQuery = () => {
  if (route.path === "/index") return

  const routeIdentifier = getRouteProjectIdentifier(route)
  if (hasResolvedProjectIdentifier(routeIdentifier)) return

  const resolvedIdentifier = getResolvedProjectIdentifier()
  if (!hasResolvedProjectIdentifier(resolvedIdentifier)) return

  router.replace({
    path: route.path,
    query: {
      ...route.query,
      projectId: resolvedIdentifier.projectId || projectId.value,
      orderNumber: resolvedIdentifier.orderNumber || orderNumber.value,
      projectNodeId: resolvedIdentifier.projectNodeId || selectedTreeNodeId.value,
    },
  })
}

const hydrateProjectSelectionFromRoute = () => {
  const resolvedIdentifier = getResolvedProjectIdentifier()
  if (route.path === "/index" && !hasResolvedProjectIdentifier(resolvedIdentifier)) {
    return
  }

  if (resolvedIdentifier.projectId) {
    projectId.value = resolvedIdentifier.projectId
  }
  if (resolvedIdentifier.projectNodeId) {
    selectedTreeNodeId.value = resolvedIdentifier.projectNodeId
  }
  if (resolvedIdentifier.orderNumber) {
    orderNumber.value = resolvedIdentifier.orderNumber
  }
}

const syncActiveProjectNodeByRoute = () => {
  const resolvedIdentifier = getResolvedProjectIdentifier()
  if (route.path === "/index" && !hasResolvedProjectIdentifier(resolvedIdentifier)) {
    resetProjectSelectionForIndex()
    return false
  }

  const matchedPath = findProjectNodePathByRoute(data.value, resolvedIdentifier)
  if (!matchedPath || matchedPath.length === 0) return false

  const matchedNode = matchedPath[matchedPath.length - 1]
  if (!matchedNode || getOriginalNodeId(matchedNode) < 0) return false

  const isCompletedProject = String(matchedPath[0]?.id) === "-2"
  const targetTreeRef = isCompletedProject ? completedTreeRef : startTreeRef
  const otherTreeRef = isCompletedProject ? startTreeRef : completedTreeRef
  const expandedKeys = matchedPath.slice(0, -1).map(item => item.id)
  const isCurrentSelectedNode = selectedTreeNodeId.value === matchedNode.id

  projectLabel.value = matchedNode.label || matchedNode.name || ""
  projectId.value = getRootProjectId(matchedNode)
  selectedTreeNodeId.value = matchedNode.id
  type.value = matchedNode.type
  deptId.value = matchedNode.deptId
  orderNumber.value = getProjectOrderNumber(matchedNode)
  systemType.value = getSecondLevelSystemType(matchedPath)
  persistProjectSelection()

  if (isCurrentSelectedNode) {
    nextTick(() => {
      targetTreeRef.value?.setCurrentKey(selectedTreeNodeId.value, false)
      otherTreeRef.value?.setCurrentKey(null, false)
    })
    return true
  }

  if (isCompletedProject) {
    completedDefaultExpandedKeys.value = expandedKeys
    completedTreeKey.value += 1
    isStartCollapsed.value = true
    isCompletedExpanded.value = true
  } else {
    startDefaultExpandedKeys.value = expandedKeys.length
      ? expandedKeys
      : getRootOnlyExpandedKeys(data.value[0])
    startTreeKey.value += 1
    isCompletedExpanded.value = false
  }
  slidingUp.value = false

  nextTick(() => {
    targetTreeRef.value?.setCurrentKey(selectedTreeNodeId.value, false)
    otherTreeRef.value?.setCurrentKey(null, false)
  })

  return true
}

const getActiveProjectMenuPath = () => {
  return (
    projectAllMenuList.value.find(item => item.menuId === activeMenuItem.value)?.path ||
    defaultRouterPath.value ||
    START_PROJECT_DEFAULT_PATH
  )
}

const goDefaultProjectRoute = () => {
  if (activeTab.value !== "business" || !projectId.value) {
    return
  }

  // 登录后进入 /index 首页时，仅同步左侧项目选中态，不自动跳转封面等业务页
  if (route.path === "/index") {
    return
  }

  const targetMenu = getProjectMenuByPath(route.path) || getDefaultProjectMenu()
  if (!targetMenu) return

  activeMenuItem.value = targetMenu.menuId
  defaultRouterPath.value = targetMenu.path
  router.push({
    path: targetMenu.path,
    query: {
      projectId: projectId.value,
      orderNumber: orderNumber.value || projectLabel.value,
      projectNodeId: selectedTreeNodeId.value,
    },
  })
}

const applyDefaultProjectSelection = (treeRoot, treeRef, expandedKeysRef, treeKeyRef) => {
  const defaultPath = getDefaultProjectNodePath(treeRoot)
  const defaultNode = defaultPath[defaultPath.length - 1]

  if (!defaultNode || defaultNode.id === treeRoot?.id) {
    expandedKeysRef.value = getRootOnlyExpandedKeys(treeRoot)
    treeKeyRef.value += 1
    return
  }

  expandedKeysRef.value = defaultPath.slice(0, -1).map(item => item.id)
  if (!expandedKeysRef.value.length) {
    expandedKeysRef.value = getRootOnlyExpandedKeys(treeRoot)
  }
  treeKeyRef.value += 1

  projectLabel.value = defaultNode.label || defaultNode.name || ""
  projectId.value = getRootProjectId(defaultNode)
  selectedTreeNodeId.value = defaultNode.id
  type.value = defaultNode.type
  deptId.value = defaultNode.deptId
  orderNumber.value = getProjectOrderNumber(defaultNode)
  systemType.value = getSecondLevelSystemType(defaultPath)
  persistProjectSelection()
  goDefaultProjectRoute()

  nextTick(() => {
    setTimeout(() => {
      treeRef.value?.setCurrentKey(defaultNode.id, false)
    }, 200)
  })
}

const getProjectListTrees = () => {
  const params = {
    pstatus: "0", // 开始
    searchValue: filterText.value,
  }
  getProjectListTree(params).then(res => {
    if (res.code === 200) {
      const projectTree = normalizeProjectTreeIds(res.data)
      data.value[0].children = projectTree
      refreshStartProjectExpandedKeys()
      startTreeKey.value += 1
      const syncedRouteProject = syncActiveProjectNodeByRoute()
      if (syncedRouteProject) {
        syncProjectSelectionToRouteQuery()
      }
      if (
        projectTree.length > 0 &&
        route.path !== "/index" &&
        !hasRouteProjectIdentifier() &&
        !syncedRouteProject
      ) {
        applyDefaultProjectSelection(
          data.value[0],
          startTreeRef,
          startDefaultExpandedKeys,
          startTreeKey,
        )
      }
    }
  })
  const params1 = {
    pstatus: "1", // 完工
    searchValue: filterText.value,
  }
  getProjectListTree(params1).then(res => {
    if (res.code === 200) {
      const projectTree = normalizeProjectTreeIds(res.data)
      data.value[1].children = projectTree
      refreshCompletedProjectExpandedKeys()
      completedTreeKey.value += 1
      syncActiveProjectNodeByRoute()
      // treeData2.value = res.data
    }
  })

  console.log("项目树1111111111111111111", data.value)
}

// methods
const switchModule = (modulePath, moduleItem) => {
  activeModuleTab.value = modulePath
  setActiveTabByMenu(moduleItem)
  emitBottomLogoHidden(modulePath)
  searchTerm.value = ""
  resourceSearchTerm.value = ""
  loadError.value = null
}

const handleResourceSearch = () => {
  resourceSearchTerm.value = searchTerm.value.trim()
}

const clearResourceSearch = () => {
  resourceSearchTerm.value = ""
}

const getResourceNodePathSegments = (data, node) => {
  const segments = []
  let currentNode = node

  while (currentNode && currentNode.level > 0) {
    const currentData = currentNode.data
    const segment = currentData?.path || currentData?.name
    if (segment) {
      segments.unshift(segment)
    }
    currentNode = currentNode.parent
  }

  if (segments.length === 0) {
    const segment = data?.path || data?.name
    if (segment) {
      segments.push(segment)
    }
  }

  return segments
}

const getMenuTargetPaths = (menuItem, pathSegments = []) => {
  const paths = []
  const activeTopNavMenu = appStore.activeTopNavMenu
  const activeThirdMenu = activeModuleTab.value

  if (menuItem.path && menuItem.path.startsWith("/")) {
    paths.push(menuItem.path)
  }

  if (activeTopNavMenu && activeThirdMenu && pathSegments.length > 0) {
    const topNavPath = activeTopNavMenu.endsWith("/")
      ? activeTopNavMenu.slice(0, -1)
      : activeTopNavMenu
    const thirdPath = activeThirdMenu.startsWith("/")
      ? activeThirdMenu.slice(1)
      : activeThirdMenu
    const menuPath = pathSegments
      .map(segment => String(segment).replace(/^\/+/, ""))
      .join("/")
    paths.push(`${topNavPath}/${thirdPath}/${menuPath}`)
  }

  if (activeTopNavMenu && activeThirdMenu && menuItem.path) {
    const topNavPath = activeTopNavMenu.endsWith("/")
      ? activeTopNavMenu.slice(0, -1)
      : activeTopNavMenu
    const thirdPath = activeThirdMenu.startsWith("/")
      ? activeThirdMenu.slice(1)
      : activeThirdMenu
    const menuPath = menuItem.path.startsWith("/")
      ? menuItem.path.slice(1)
      : menuItem.path
    paths.push(`${topNavPath}/${thirdPath}/${menuPath}`)
  }

  if (activeTopNavMenu && activeThirdMenu && menuItem.name) {
    const topNavPath = activeTopNavMenu.endsWith("/")
      ? activeTopNavMenu.slice(0, -1)
      : activeTopNavMenu
    const thirdPath = activeThirdMenu.startsWith("/")
      ? activeThirdMenu.slice(1)
      : activeThirdMenu
    paths.push(`${topNavPath}/${thirdPath}/${menuItem.name}`)
    paths.push(`${topNavPath}/${thirdPath}/${menuItem.name.toLowerCase()}`)
  }

  if (menuItem.component && typeof menuItem.component === "string") {
    paths.push(`/${menuItem.component}`)
  }

  return [...new Set(paths.filter(path => path && path !== "/"))]
}

const getProjectMenuQuery = () => {
  const lh = getProjectOrderNumberFromNode({
    orderNumber: orderNumber.value || projectLabel.value,
  })
  if (!projectId.value || !lh) return null
  return {
    projectId: projectId.value,
    orderNumber: lh,
    projectNodeId: selectedTreeNodeId.value,
  }
}

const shouldPreserveProjectQuery = path =>
  Boolean(projectId.value) && String(path || "").includes("/soldering/")

const navigateMenuItem = (menuItem, pathSegments = []) => {
  const paths = getMenuTargetPaths(menuItem, pathSegments)
  const projectQuery = getProjectMenuQuery()
  if (paths.length > 0) {
    const path = paths[0]
    router.push({
      path,
      query: shouldPreserveProjectQuery(path) && projectQuery ? projectQuery : {},
    })
    return
  }

  if (menuItem.name) {
    router.push({ name: menuItem.name })
    return
  }

  ElMessage.warning("页面正在开发中，暂时无法访问")
}

const handleFourthLevelMenuClick = menuItem => {
  if (!menuItem) return
  activeItem.value = menuItem.path || menuItem.name
  activeFifthItem.value = ""
  navigateMenuItem(menuItem)
}

const handleResourceTreeNodeExpand = data => {
  const itemId = data?.id
  if (!itemId) return
  if (!expandedFifthLevelItems.value.includes(itemId)) {
    expandedFifthLevelItems.value.push(itemId)
  }
}

const handleResourceTreeNodeCollapse = data => {
  const itemId = data?.id
  if (!itemId) return
  const index = expandedFifthLevelItems.value.indexOf(itemId)
  if (index !== -1) {
    expandedFifthLevelItems.value.splice(index, 1)
  }
}

const handleFifthLevelMenuClick = menuItem => {
  if (!menuItem) return
  activeFifthItem.value = menuItem.path || menuItem.name
  navigateMenuItem(menuItem)
}

const handleResourceTreeNodeClick = (data, node) => {
  const children = Array.isArray(data?.children) ? data.children : []
  if (children.length > 0) {
    activeItem.value = data.path || data.name || data.id
    activeFifthItem.value = ""
    return
  }

  if (data?.path || data?.name) {
    const pathSegments = getResourceNodePathSegments(data, node)
    if (node?.level === 1) {
      activeItem.value = data.path || data.name
      activeFifthItem.value = ""
    } else {
      activeFifthItem.value = data.path || data.name
    }
    navigateMenuItem(data, pathSegments)
  }
}

const updateActiveFourthLevelItem = newPath => {
  if (!fourthLevelMenus.value.length) return

  const normalizedNewPath = normalizeRoutePath(newPath)
  let matchedFourthMenuItem = null
  let matchedFifthMenuItem = null
  let bestMatchScore = 0
  let bestMatchDepth = 0

  for (const menuItem of fourthLevelMenus.value) {
    const menuSegment = menuItem.path || menuItem.name
    const candidates = [
      {
        item: menuItem,
        pathSegments: menuSegment ? [menuSegment] : [],
        depth: 1,
      },
      ...(menuItem.children || []).map(child => {
        const childSegment = child.path || child.name
        return {
          item: child,
          pathSegments: [menuSegment, childSegment].filter(Boolean),
          depth: 2,
        }
      }),
    ]

    for (const candidateInfo of candidates) {
      const candidate = candidateInfo.item
      const targetPaths = getMenuTargetPaths(candidate, candidateInfo.pathSegments)
      const normalizedTargetPaths = targetPaths.map(path => normalizeRoutePath(path))
      const normalizedItemPath = normalizeRoutePath(candidate.path || "")
      const normalizedName = normalizeRoutePath(candidate.name || "")
      let score = 0

      const exactTargetPath = normalizedTargetPaths.find(
        path => path && normalizedNewPath === path,
      )
      const includedTargetPath = normalizedTargetPaths.find(
        path =>
          path &&
          (normalizedNewPath.startsWith(path) || normalizedNewPath.includes(path)),
      )

      if (exactTargetPath) {
        score = 10000 + exactTargetPath.length
      } else if (includedTargetPath) {
        score = 5000 + includedTargetPath.length
      } else if (normalizedItemPath && normalizedNewPath === normalizedItemPath) {
        score = 1000 + normalizedItemPath.length
      } else if (
        normalizedItemPath &&
        (normalizedNewPath.startsWith(normalizedItemPath) ||
          normalizedNewPath.includes(normalizedItemPath))
      ) {
        score = normalizedItemPath.length
      } else if (normalizedName && normalizedNewPath.includes(normalizedName)) {
        score = normalizedName.length
      }

      if (
        score > 0 &&
        (score > bestMatchScore ||
          (score === bestMatchScore && candidateInfo.depth > bestMatchDepth))
      ) {
        bestMatchScore = score
        bestMatchDepth = candidateInfo.depth
        matchedFourthMenuItem = menuItem
        matchedFifthMenuItem = candidate === menuItem ? null : candidate
      }
    }
  }

  if (matchedFourthMenuItem) {
    activeItem.value = matchedFourthMenuItem.path || matchedFourthMenuItem.name
    if (matchedFifthMenuItem) {
      activeFifthItem.value = matchedFifthMenuItem.path || matchedFifthMenuItem.name
      const parentKey = getResourceTreeNodeKey(matchedFourthMenuItem)
      if (!expandedFifthLevelItems.value.includes(parentKey)) {
        expandedFifthLevelItems.value.push(parentKey)
      }
    } else {
      activeFifthItem.value = ""
    }
    syncResourceTreeCurrentKey()
  }
}

const syncActiveModuleByPath = currentPath => {
  const menus = thirdLevelMenus.value
  if (!menus.length) return

  const normalizedCurrentPath = normalizeRoutePath(currentPath)
  const matchedMenu = menus.find(menu => {
    const fullPath = normalizeRoutePath(buildFullThirdLevelPath(menu.path))
    return fullPath && normalizedCurrentPath.startsWith(fullPath)
  })

  const nextMenu =
    matchedMenu ||
    menus.find(menu => isBusinessMenu(menu) && activeTab.value === "business") ||
    menus.find(menu => !isBusinessMenu(menu) && activeTab.value === "resource") ||
    menus.find(menu => isBusinessMenu(menu)) ||
    menus[0]

  if (nextMenu && activeModuleTab.value !== nextMenu.path) {
    activeModuleTab.value = nextMenu.path
  }
  if (nextMenu) {
    setActiveTabByMenu(nextMenu)
  }

  nextTick(() => updateActiveFourthLevelItem(currentPath))
}

const isSearchInput = () => {
  isListSearch.value = !isListSearch.value
  activeIcon.value = isListSearch.value ? "search" : ""
}

const filterNode = (value, data) => {
  if (!value) return true
  let result = false
  let deptResult = false
  let text = getNewSearchValue(value)
  const searchStrs = text.split(" ")
  let deptIds = ""
  searchStrs.forEach(searchStr => {
    if (searchStr != "") {
      deptIds += getDeptIdByQueryText(searchStr)
    }
  })

  if (deptIds != "") {
    if (deptIds.indexOf(data.deptId) !== -1) {
      deptResult = true
    }
  }
  searchStrs.forEach(searchStr => {
    if (searchStr != "") {
      if (data.label.toUpperCase().indexOf(searchStr.toUpperCase()) !== -1) {
        result = true
      }
    }
  })
  return searchStrs.length > 1 && deptIds != ""
    ? deptResult && result
    : deptResult || result
}

const getNewSearchValue = text => {
  if (text && text != "") {
    let separators = /[,，;；　 ]+/
    let result = text.split(separators)
    return result.join(" ")
  }
  return ""
}

const getDeptIdByQueryText = queryText => {
  if (queryText == "") {
    return ""
  }
  const deptIds = deptOptions.value
    .filter(item => {
      return item.dictLabel.indexOf(queryText) >= 0
    })
    .map(item => {
      return item.dictValue
    })
  return deptIds.join(",")
}

// 添加 watch 来监听 projectId 变化并设置高亮
// 修改 watch 来监听 projectId 变化并设置高亮
watch(
  () => projectId.value,
  newVal => {
    if (newVal) {
      // 使用 nextTick 确保 DOM 已经更新
      nextTick(() => {
        // 使用 setTimeout 确保树组件完全渲染后再设置高亮
        // setTimeout(() => {
        //   try {
        //     // 分别设置两个树组件的高亮
        //     if (startTreeRef.value) {
        //       startTreeRef.value.setCurrentKey(newVal);
        //       console.log("设置开工项目树高亮", newVal);
        //     }
        //     if (completedTreeRef.value) {
        //       completedTreeRef.value.setCurrentKey(newVal);
        //       console.log("设置完工项目树高亮", newVal);
        //     }
        //   } catch (error) {
        //     console.warn("无法设置当前节点高亮:", error);
        //   }
        // }, 100); // 延迟100毫秒确保渲染完成
      })
    } else {
      // 当projectId为null时清除高亮
      nextTick(() => {
        setTimeout(() => {
          if (startTreeRef.value) {
            startTreeRef.value.setCurrentKey(null, false)
          }
          if (completedTreeRef.value) {
            completedTreeRef.value.setCurrentKey(null, false)
          }
        }, 50)
      })
    }
  },
  { immediate: true },
)

const handleNodeClick = data => {
  if (getOriginalNodeId(data) < 0) {
    projectId.value = null
    selectedTreeNodeId.value = ""
    projectLabel.value = ""
    type.value = ""
    return
  }
  projectLabel.value = data.label || data.name || ""
  projectId.value = getRootProjectId(data)
  selectedTreeNodeId.value = data.id
  type.value = data.type
  deptId.value = data.deptId
  orderNumber.value = getProjectOrderNumber(data)
  systemType.value = getSecondLevelSystemType(findProjectNodePath(data.id))
  menuKey.value = Math.random()
  if (activeTab.value === "resource") {
  }

  if (activeTab.value === "business") {
    activeMenuItem.value = DEFAULT_PROJECT_MENU_ID
    // router.push({
    //   path: "/soldering/project/busec/projectManagement",
    //   query: { projectId: getOriginalNodeId(data), orderNumber: data.orderNumber },
    // });
    router.push({
      path: "/index",
    })
  }
}

// 保持现有的响应式数据
const isStartCollapsed = ref(false)
const isCompletedExpanded = ref(false)
const slidingUp = ref(false)

// 在浏览器控制台中测试
// document
//   .querySelector(".project-section.start-projects")
//   .addEventListener("click", function (e) {
//     console.log("Direct click test:", e.target);
//   });

// 展开/收起仅控制树形展示，不触发项目跳转（避免重复路由与封面接口重复请求）
const handleNodeExpand = data => {
  appendExpandedTreeKey(startDefaultExpandedKeys, data?.id)
}

const handleNodeCollapse = data => {
  removeExpandedTreeKey(startDefaultExpandedKeys, data?.id)
}

const handleNodeExpand1 = data => {
  appendExpandedTreeKey(completedDefaultExpandedKeys, data?.id)
}

const handleNodeCollapse1 = data => {
  removeExpandedTreeKey(completedDefaultExpandedKeys, data?.id)
}

const isSelectableProjectNode = (data, node) => {
  const children = Array.isArray(data?.children) ? data.children : []
  return node?.level >= 3 && children.length === 0
}

const clearProjectSelection = treeRef => {
  projectLabel.value = ""
  projectId.value = null
  selectedTreeNodeId.value = ""
  type.value = ""
  deptId.value = null
  orderNumber.value = ""
  systemType.value = ""
  treeRef.value?.setCurrentKey(null, false)
}

const resetProjectSelectionForIndex = () => {
  clearProjectSelection(startTreeRef)
  completedTreeRef.value?.setCurrentKey(null, false)
  isStartCollapsed.value = false
  isCompletedExpanded.value = false
  slidingUp.value = false
  refreshStartProjectExpandedKeys()
  startTreeKey.value += 1
}

const selectProjectNode = (data, treeRef, delay = 100, targetPath) => {
  startTreeRef.value?.setCurrentKey(null, false)
  completedTreeRef.value?.setCurrentKey(null, false)

  const rootProjectId = getRootProjectId(data)
  const nodePath = findProjectNodePath(data.id)

  projectLabel.value = data.label || data.name || ""
  projectId.value = rootProjectId
  selectedTreeNodeId.value = data.id
  type.value = data.type
  deptId.value = data.deptId
  orderNumber.value = getProjectOrderNumber(data)
  systemType.value = getSecondLevelSystemType(nodePath)
  persistProjectSelection()

  const resolvedPath = targetPath || getActiveProjectMenuPath() || START_PROJECT_DEFAULT_PATH
  const matchedMenu =
    projectAllMenuList.value.find(item => item.path === resolvedPath) ||
    projectAllMenuList.value.find(item => item.menuId === START_PROJECT_DEFAULT_MENU_ID)
  if (matchedMenu) {
    activeMenuItem.value = matchedMenu.menuId
  }
  defaultRouterPath.value = resolvedPath

  router
    .push({
      path: resolvedPath,
      query: {
        projectId: rootProjectId,
        orderNumber: orderNumber.value,
        projectNodeId: selectedTreeNodeId.value,
      },
    })
    .then(() => {
      menuKey.value = Math.random()
      nextTick(() => {
        setTimeout(() => {
          const nodePath = findProjectNodePath(data.id)
          const isCompletedProject = String(nodePath[0]?.id) === "-2"
          const expandedKeysRef = isCompletedProject
            ? completedDefaultExpandedKeys
            : startDefaultExpandedKeys
          expandProjectTreeToNode(treeRef, data.id, expandedKeysRef)
          treeRef.value?.setCurrentKey(selectedTreeNodeId.value, false)
        }, delay)
      })
    })
}

// 修改 handleStartProjectClick 方法 - 专门处理开工项目点击
const handleStartProjectClick = (data, node) => {
  console.log("handleStartProjectClick called", data) // 添加日志确认方法被调用
  // 如果点击的是开工项目标题节点
  if (data.id === -1) {
    // 如果开工项目当前是收起状态，则展开它，并收起完工项目
    if (isStartCollapsed.value) {
      isStartCollapsed.value = false
      isCompletedExpanded.value = false
      slidingUp.value = false
    }
    // 如果开工项目当前是展开状态，则收起它
    else {
      isStartCollapsed.value = true
    }
    return
  }

  // 处理具体的开工项目节点
  if (getOriginalNodeId(data) > 0) {
    if (!isSelectableProjectNode(data, node)) {
      return
    }

    // if (selectedTreeNodeId.value === data.id) {
    //   clearProjectSelection(startTreeRef)
    //   return
    // }

    selectProjectNode(data, startTreeRef, 100, START_PROJECT_DEFAULT_PATH)
  }
}

// 修改 handleCompletedProjectClick 方法 - 专门处理完工项目点击
const handleCompletedProjectClick = (data, node) => {
  // 如果点击的是完工项目标题节点
  if (data.id === -2) {
    // 如果完工项目当前是收起状态，则展开它，并收起开工项目
    if (!isCompletedExpanded.value) {
      isCompletedExpanded.value = true // 展开完工项目
      isStartCollapsed.value = true // 收起开工项目
      slidingUp.value = true
      setTimeout(() => {
        slidingUp.value = false
      }, 300)
    }
    // 如果完工项目当前是展开状态，则收起它
    else {
      isCompletedExpanded.value = false
      slidingUp.value = false
    }
    return
  }

  // 处理具体的完工项目节点
  if (getOriginalNodeId(data) > 0) {
    if (!isSelectableProjectNode(data, node)) {
      return
    }

    if (selectedTreeNodeId.value === data.id) {
      clearProjectSelection(completedTreeRef)
      return
    }

    selectProjectNode(data, completedTreeRef, 500)
  }
}

const handleOpen = () => {
  state.value = !state.value
  topRatio.value = state.value ? 20 : 55
}

const startResize = event => {
  if (event.button !== 0 || event.target.closest("i")) return

  const availableHeight =
    (projectCardRef.value?.offsetHeight || 0) + (bottomCardRef.value?.offsetHeight || 0)
  if (!availableHeight) return

  isResizing.value = true
  state.value = false
  resizeStartY.value = event.clientY
  resizeStartRatio.value = topRatio.value
  resizeAvailableHeight.value = availableHeight
  event.currentTarget.setPointerCapture(event.pointerId)
  event.preventDefault()
}

const resizePanels = event => {
  if (!isResizing.value) return

  const offsetRatio =
    ((event.clientY - resizeStartY.value) / resizeAvailableHeight.value) * 100
  topRatio.value = Math.min(80, Math.max(20, resizeStartRatio.value + offsetRatio))
}

const stopResize = event => {
  if (!isResizing.value) return

  isResizing.value = false
  if (event.currentTarget.hasPointerCapture(event.pointerId)) {
    event.currentTarget.releasePointerCapture(event.pointerId)
  }
}

const handleAdd = parentIid => {
  console.log("新增项目", parentIid)
  projectLabel.value = "新项目"
  activeIcon.value = "add"
}

const handleSubmit = id => {
  if (id) {
    console.log("编辑项目", id)
    activeIcon.value = "edit"
    return
  }
}

const handleDel = id => {
  ElMessageBox.confirm("您确定要删除吗?", "提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  }).then(() => {
    ElMessage({
      type: "success",
      message: "删除成功!",
    })
    projectLabel.value = ""
    activeIcon.value = "delete"
  })
  activeIcon.value = "delete"
}

const handleChangeMenu = item => {
  console.log("切换菜单*************", item)
  activeMenuItem.value = item.menuId
  defaultRouterPath.value = item.path
  const query = getProjectMenuQuery()
  if (!query) {
    ElMessage({
      type: "warning",
      message: "请选择项目!",
    })
    return
  }

  router.push({
    path: item.path,
    query,
  })
}

// watch
watch(filterText, val => {
  treeRef.value?.filter(val)
})

watch(
  () => thirdLevelMenus.value,
  () => {
    emitBottomLogoHidden(activeModuleTab.value)
    syncActiveModuleByPath(route.path)
  },
  { immediate: true },
)

watch(
  () => activeModuleTab.value,
  modulePath => {
    emitBottomLogoHidden(modulePath)
  },
  { immediate: true },
)

watch(
  () => appStore.activeTopNavMenu,
  () => {
    activeModuleTab.value = ""
    nextTick(() => syncActiveModuleByPath(route.path))
  },
)

watch(
  () => [
    route.path,
    route.query?.orderNumber,
    route.query?.projectNodeId,
    route.params?.orderNumber,
    route.params?.projectNodeId,
  ],
  ([newPath]) => {
    hydrateProjectSelectionFromRoute()
    syncActiveProjectMenuByPath(newPath)
    syncActiveModuleByPath(newPath)
    syncActiveProjectNodeByRoute()
  },
  { immediate: true },
)

watch(
  () => fourthLevelMenus.value,
  () => {
    nextTick(() => {
      updateActiveFourthLevelItem(route.path)
      syncResourceTreeCurrentKey()
    })
  },
)

watch(
  () => activeResourceTreeNodeKey.value,
  () => {
    syncResourceTreeCurrentKey()
  },
)

watch(
  () => resourceTreeData.value,
  () => {
    syncResourceTreeCurrentKey()
  },
)

// lifecycle
onMounted(() => {
  getProjectListTrees()
  // 默认展开开工项目
  nextTick(() => {
    isStartCollapsed.value = false
    isCompletedExpanded.value = false
    slidingUp.value = false
  })
})
</script>
<style lang="scss" scoped>
.sidebar-container {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;

  // 添加tab样式
  .tab-container {
    flex: 0 0 auto;
    // background-color: #272f38;
    border-radius: 12px;
    margin-bottom: 10px;
    // box-shadow: -2px -2px 10px 0px #00122d59 inset, 2px 2px 10px 0px #00122d59 inset,
    //   -4px 0px 10px 0px #00081359 inset, 4px 0px 10px 0px #00081359 inset;

    .module-tabs {
      display: flex;
      height: 38px;
      // width: calc(100% - 38px); // 为汉堡包按钮留出空间
      background-color: var(--sidebar-bg);
      // margin-right: 38px; // 为汉堡包按钮留出空间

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
    }

    .tab-content {
      padding: 10px;

      .tab-pane {
        color: #ffffff;
        font-size: 14px;
        min-height: 50px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }
  }

  .body-container {
    flex: 1;
    min-height: 0;
    margin: 10px;
    overflow: hidden;

    .resource-card {
      display: flex;
      flex-direction: column;
      min-height: 0;
      box-sizing: border-box;
    }

    .resource-list-container {
      flex: 1;
      min-height: 0;
      height: auto;
      z-index: 1003;

      .el-scrollbar {
        min-height: 0;
      }

      :deep(.el-scrollbar__wrap) {
        overflow-x: hidden;
      }
    }
  }

  .card-box {
    height: 100%;
    background-color: #272f38;
    border-radius: 12px;
    padding: 10px;
    margin-bottom: 0px;
    box-shadow: -2px -2px 10px 0px #00122d59 inset, 2px 2px 10px 0px #00122d59 inset,
      -4px 0px 10px 0px #00081359 inset, 4px 0px 10px 0px #00081359 inset;

    &.bottom-card {
      margin-bottom: 0;
    }

    .inner-card {
      background-color: #3f444d;
      height: 40px;
      border-radius: 8px;
      padding: 4px 6px 4px 6px;
      box-shadow: -2px -2px 10px 0px #00122d59 inset, 2px 2px 10px 0px #00122d59 inset,
        -4px 0px 10px 0px #00081359 inset, 4px 0px 10px 0px #00081359 inset;
      margin-bottom: 10px;

      .icon-container {
        display: flex;
        justify-content: space-between;
        align-items: center;
        height: 100%;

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

    .search-box-container {
      margin-bottom: 10px;

      .list-search {
        :deep(.el-input__wrapper) {
          background-color: #3f444d !important;
          box-shadow: none !important;
          border-radius: 6px !important;
          height: 30px !important;
          padding: 1px 11px !important;
        }
        :deep(.el-input__inner) {
          color: #ffffff !important;
          height: 28px !important;
          line-height: 28px !important;
          background-color: transparent !important;
          border: none !important;
          box-shadow: none !important;
          caret-color: #ffffff;

          &::placeholder {
            color: #a7abb1 !important;
          }
        }
      }
    }

    .list-container {
      &.project-list-container {
        min-height: 0;

        :deep(.el-scrollbar__view) {
          display: flex;
          flex-direction: column;
          height: 100%;
          min-height: 0;
        }
      }

      .el-scrollbar {
        height: 100%;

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

      .filter-tree {
        background: transparent;
        max-height: 100%;
        overflow-x: hidden;
        overflow-y: auto;
        padding-right: 4px;

        &::-webkit-scrollbar {
          width: 6px;
        }

        &::-webkit-scrollbar-thumb {
          background-color: rgba(255, 255, 255, 0.45);
          border-radius: 3px;
        }

        &::-webkit-scrollbar-thumb:hover {
          background-color: rgba(255, 255, 255, 0.6);
        }

        &::-webkit-scrollbar-track {
          background-color: transparent;
        }

        :deep(.el-tree-node__content) {
          height: 36px;
          overflow: hidden;
          margin-bottom: 2px;
          // padding-left: 10px !important;
          border-radius: 6px;
          font-family: PingFangSC-Semibold;
          font-size: 12px;
          // font-weight: 700;
          line-height: 36px;
          color: #ffffff;
          // background: linear-gradient(
          //   180deg,
          //   #72727a 0%,
          //   #6b6b73 45%,
          //   #5d5d64 52%,
          //   #48494d 100%
          // );
          background-color: #3f444d;
          box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
            4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
            -4px -4px 10px 0px rgba(59, 68, 81, 0.5), 6px 6px 10px 0px rgba(0, 0, 0, 0.5);
          // color: #ffffff;
          // box-shadow: inset 0px 1px 0px 0px rgba(255, 255, 255, 0.33);

          &:hover {
            filter: brightness(1.1);
          }
        }
        :deep(> .el-tree-node > .el-tree-node__content) {
          font-weight: 700;
        }

        :deep(
            > .el-tree-node
              > .el-tree-node__children
              > .el-tree-node
              > .el-tree-node__content
          ) {
          padding-left: 8px !important;
        }
        :deep(
            > .el-tree-node
              > .el-tree-node__children
              > .el-tree-node
              > .el-tree-node__children
              > .el-tree-node
              > .el-tree-node__content
          ) {
          padding-left: 16px !important;
        }
        :deep(
            > .el-tree-node
              > .el-tree-node__children
              > .el-tree-node
              > .el-tree-node__children
              > .el-tree-node
              > .el-tree-node__children
              > .el-tree-node
              > .el-tree-node__content
          ) {
          padding-left: 36px !important;
        }

        :deep(
            > .el-tree-node
              > .el-tree-node__children
              > .el-tree-node
              > .el-tree-node__children
              > .el-tree-node
              > .el-tree-node__children
              > .el-tree-node
              > .el-tree-node__children
              > .el-tree-node
              > .el-tree-node__content
          ) {
          padding-left: 70px !important;
        }

        :deep(
            > .el-tree-node
              > .el-tree-node__children
              > .el-tree-node
              > .el-tree-node__children
              > .el-tree-node
              > .el-tree-node__children
              > .el-tree-node
              > .el-tree-node__children
              > .el-tree-node
              > .el-tree-node__content
              > .el-tree-node__expand-icon.is-leaf.el-icon
          ) {
          display: none;
        }

        :deep(
            > .el-tree-node
              > .el-tree-node__children
              > .el-tree-node
              > .el-tree-node__children
              > .el-tree-node
              > .el-tree-node__children
              > .el-tree-node
              > .el-tree-node__content
              > .el-tree-node__expand-icon.is-leaf.el-icon
          ) {
          width: 0;
          height: 0;
          padding: 0;
        }

        :deep(.el-tree-node.is-current > .el-tree-node__content) {
          background: #febf3b !important;
          color: #000000;
          font-weight: 500;
          box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
            -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
          // box-shadow: inset 0 2px 9px 4px #a55800;
          // color: #131415;
        }
      }

      .list-wrapper {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }

      .loading-state,
      .error-state,
      .empty-state {
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 80px;
        padding: 20px;
        color: #c0c0c0;
        font-size: 14px;
        text-align: center;
      }

      .error-state {
        color: #ff6b6b;
      }
    }

    .menu-list {
      background: transparent;
      border: none;

      .list-item {
        background-color: #3f444d;
        color: #ffffff;
        border-radius: 8px;
        font-size: 14px;
        transition: all 0.3s ease;
        box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
          4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
          -4px -4px 10px 0px rgba(59, 68, 81, 0.5), 6px 6px 10px 0px rgba(0, 0, 0, 0.5);

        // background-color: #3f444d;
        // color: #ffffff;
        // border-radius: 8px;
        // font-size: 14px;
        // transition: all 0.3s ease;
        // box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
        //   4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
        //   -4px -4px 10px 0px rgba(59, 68, 81, 0.5),
        //   6px 6px 10px 0px rgba(0, 0, 0, 0.5);
        height: 36px;
        margin-bottom: 4px;
        position: relative;

        &:hover {
          filter: brightness(1.1);
        }

        &.active {
          background-color: #febf3b;
          color: #000000;
          font-weight: 500;
          box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
            -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
          // background-color: #febf3b;
          // color: #000000;
          // font-weight: 500;
          // box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
          //   -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;

          .mana-opt::before {
            background: #000 !important;
          }
        }

        .mana-opt {
          display: block;
          padding: 0 15px;
          line-height: 36px;
          text-align: left;

          &::before {
            position: absolute;
            top: 16px;
            left: 25px;
            width: 5px;
            height: 5px;
            content: "";
            background-color: #fff;
            border-radius: 50%;
          }
        }
      }

      :deep(.el-menu-item.is-active) {
        background-color: #febf3b !important;
        color: #000000 !important;
        font-weight: 500;
        box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
          -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;

        .mana-opt::before {
          background: #000 !important;
        }
      }
    }
  }

  .dragManage {
    flex: 0 0 auto;
    position: relative;
    width: calc(100% - 20px);
    height: 32px;
    background: #46464e;
    border: 2px solid #707078;
    cursor: row-resize;
    border-radius: 8px;
    margin: 10px auto 10px;
    touch-action: none;
    user-select: none;

    i {
      position: absolute;
      top: 0px;
      right: 20px;
      width: 0px;
      height: 0px;
      border: 8px solid transparent;
      border-bottom: 8px solid #fff;
      cursor: auto;
      transition: transform 0.3s ease;
    }

    .drag-label {
      margin-left: 15px;
      line-height: 30px;
      font-family: PingFangSC-Semibold;
      font-size: 16px;
      font-weight: 700;
      color: #fff;
    }
  }

  .open {
    top: 10px !important;
    transform: rotate(-180deg);
  }

  :deep(.el-tree-node__content > .el-tooltip__trigger),
  .tree-node-label {
    flex: 1;
    min-width: 0;
    overflow: hidden;
  }

  .tree-node-label {
    display: block;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
}

// 在 <style> 部分添加以下样式

// 在 <style> 部分添加以下样式
.project-section {
  transition: all 0.5s ease;
  overflow-x: hidden;
  overflow-y: visible;
  position: relative;
  z-index: 10; // 父级容器拥有最高 z-index

  :deep(.filter-tree > .el-tree-node > .el-tree-node__content) {
    position: sticky;
    top: 0;
    z-index: 20;
  }

  .header {
    position: relative;
    z-index: 11;
    flex: 0 0 26px;
    height: 26px;
    padding: 0 10px;
    margin-bottom: 6px;
    border-radius: 6px;
    font-family: PingFangSC-Semibold;
    font-size: 13px;
    font-weight: 700;
    line-height: 26px;
    color: #febf3b;
    background-color: #3f444d;
    box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
      4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset, -4px -4px 10px 0px rgba(59, 68, 81, 0.5),
      6px 6px 10px 0px rgba(0, 0, 0, 0.5);
  }

  .no-data {
    height: 26px;
    padding: 0 10px;
    font-size: 13px;
    line-height: 26px;
    color: #a7abb1;
  }

  &.start-projects {
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    position: relative;
    min-height: 40px; // 确保至少有最小高度
    padding-bottom: 0;

    .filter-tree {
      flex: 1 1 auto;
      min-height: 0;
    }

    &.collapsed {
      flex: 0 0 40px;
      height: 40px !important; // 只显示标题的高度
      padding-bottom: 0; // 收起时不需要额外间距

      // 隐藏子节点，但保留根节点可见
      :deep(.el-tree-node) {
        &:not(:first-child) {
          .el-tree-node__content {
            display: none !important;
            z-index: 5; // 子节点 z-index 低于父级
          }
        }

        &:first-child {
          .el-tree-node__content {
            display: flex !important;
            z-index: 8; // 根节点 z-index 低于父级但高于其他内容
          }
        }
      }

      :deep(.el-tree-node__label) {
        display: block;
      }
    }

    // 确保展开状态下所有节点都可见
    :not(&.collapsed) {
      :deep(.el-tree-node__content) {
        display: flex !important;
        z-index: 8; // 展开时节点 z-index 低于父级
      }
    }
  }

  &.completed-projects {
    display: flex;
    flex: 0 0 auto;
    flex-direction: column;
    position: relative !important;
    bottom: auto !important;
    left: auto;
    right: auto;
    // max-height: 45%;
    min-height: 32px;

    .filter-tree {
      flex: 0 1 auto;
      min-height: 0;
      max-height: calc(100% - 32px);
    }

    &.floating {
      position: relative;
      animation: floatToTop 0.3s ease-in-out forwards;
      z-index: 9; // 浮动时 z-index 略低于父级但高于普通内容
    }

    &.expanded {
      margin-top: 0 !important;
      z-index: 8; // 展开时 z-index 低于父级
    }
  }
}

// 确保卡片容器的 z-index 适中
.card-box {
  background-color: #272f38;
  border-radius: 12px;
  padding: 10px;
  margin-bottom: 0px;
  box-shadow: -2px -2px 10px 0px #00122d59 inset, 2px 2px 10px 0px #00122d59 inset,
    -4px 0px 10px 0px #00081359 inset, 4px 0px 10px 0px #00081359 inset;
  position: relative;
  z-index: 1; // 卡片容器 z-index 较低

  .list-container {
    position: relative;
    height: 100%;
    z-index: 2; // 列表容器 z-index 略高于卡片

    .el-scrollbar {
      height: 100%;
      overflow: hidden;
      z-index: 3; // 滚动条容器 z-index 略高于列表容器

      .el-scrollbar__wrap {
        overflow-x: hidden;
      }
    }
  }

  &.bottom-card {
    margin-bottom: 0;
  }
}

.business-container {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  margin: 10px;

  .project-card,
  .bottom-card {
    height: auto;
    min-height: 0;
    transition: flex-grow 0.3s ease;
  }

  .project-card {
    flex: var(--top-ratio) 1 0;
  }

  .bottom-card {
    flex: var(--bottom-ratio) 1 0;
  }

  &.no-project-selected {
    .project-card {
      flex: 1 1 0;
    }
  }

  &.resizing {
    .project-card {
      transition: none;
    }

    .bottom-card {
      transition: none;
    }
  }
}

// 完工项目在展开时覆盖在开工项目下方
.card-box {
  .list-container {
    position: relative;
    height: 100%;

    .el-scrollbar {
      height: 100%;
      overflow: hidden;

      .el-scrollbar__wrap {
        overflow-x: hidden;
      }
    }
  }
}

@keyframes floatToTop {
  from {
    position: absolute;
    bottom: 0;
    transform: translateY(0);
  }
  to {
    position: relative;
    transform: translateY(0);
  }
}
</style>

<style lang="scss">
.sidebar-tree-tooltip.el-popper {
  background: #3f444d !important;
  border: 1px solid rgba(255, 255, 255, 0.12) !important;
  color: #ffffff !important;
  box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
    4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset, 6px 6px 10px 0px rgba(0, 0, 0, 0.5) !important;

  .el-popper__arrow::before {
    background: #3f444d !important;
    border-color: rgba(255, 255, 255, 0.12) !important;
  }
}
</style>
