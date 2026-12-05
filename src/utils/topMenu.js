import iconQuality from "@/assets/logo/quality.png"
import iconSystem from "@/assets/logo/system.png"

export function resolveTopMenuIcon(metaIcon) {
  switch (metaIcon) {
    case "quality":
      return iconQuality
    case "system":
    case "production":
    case "project":
    case "weldMaterial":
    case "integrated":
    default:
      return iconSystem
  }
}

export function resolveTopMenuRoutePath(item) {
  let routePath = item.path || "/"

  if (item.children && item.children.length > 0) {
    for (const child of item.children) {
      if (child.path && child.path !== "noRedirect") {
        const childPath = child.path.startsWith("/")
          ? child.path
          : `${routePath}/${child.path}`

        if (childPath !== "/noRedirect") {
          routePath = childPath
          break
        }
      }
    }
  }

  return routePath
}

export function findValidRouteFromChildren(children = []) {
  const findValidRoute = items => {
    for (const child of items) {
      if (child.path && child.path !== "noRedirect") {
        if (child.component) {
          return `/${child.component}`
        }
        if (child.children && child.children.length > 0) {
          const nestedRoute = findValidRoute(child.children)
          if (nestedRoute) {
            return nestedRoute
          }
        }
      }
    }
    return null
  }

  return findValidRoute(children)
}

export function extractRouterList(res) {
  const data = res?.data ?? res
  if (Array.isArray(data)) return data
  if (Array.isArray(data?.data)) return data.data
  if (Array.isArray(data?.routers)) return data.routers
  if (Array.isArray(data?.rows)) return data.rows
  return []
}

export function parseTopMenusFromRouters(routerData = [], options = {}) {
  const { resolveIcon = resolveTopMenuIcon } = options
  const list = extractRouterList(routerData)

  if (!Array.isArray(list) || list.length === 0) {
    return []
  }

  return list.map(item => {
    const iconPath =
      item.meta && item.meta.icon
        ? resolveIcon(item.meta.icon)
        : resolveIcon()

    let routePath = resolveTopMenuRoutePath(item)

    if (routePath === "/noRedirect" && item.children?.length) {
      routePath = findValidRouteFromChildren(item.children) || "/system/user"
    }

    return {
      name: item.meta?.title || item.name || "δ�����˵�",
      nameEn: item.meta?.titleEn || item.name || "Unnamed Menu",
      icon: iconPath,
      route: routePath,
      path: item.path || "/",
      menuId: item.menuId || item.name || "unknown",
      children: item.children || [],
      hasPermission: true,
    }
  })
}

export function resolveTopMenuNavigatePath(menu) {
  if (menu.path === "/soldering") {
    return "/index"
  }
  if (menu.path === "/produces") {
    return "/produces/produces/production/business/SCHJYW001"
  }
  if (menu.path === "/quality") {
    return "/quality/quality/processInspection/business/GCJYW001"
  }
  return menu.route
}

export function resolveTopMenuTargetPath(menu, validateRoute) {
  let targetRoute = resolveTopMenuNavigatePath(menu)

  if (targetRoute === "/noRedirect" && menu.children?.length) {
    targetRoute = findValidRouteFromChildren(menu.children) || "/system/user"
  }

  if (typeof validateRoute === "function" && validateRoute(targetRoute)) {
    return targetRoute
  }

  return targetRoute
}

export function parseTopMenusForLogoDropdown(routerData = [], options = {}) {
  const { resolveIcon } = options

  return parseTopMenusFromRouters(routerData, resolveIcon ? { resolveIcon } : {}).map(
    menu => ({
      name: menu.name,
      nameEn: menu.nameEn,
      path: menu.path,
      route: menu.route,
      menuId: menu.menuId,
      children: menu.children,
      ...(resolveIcon ? { icon: menu.icon } : {}),
    }),
  )
}
