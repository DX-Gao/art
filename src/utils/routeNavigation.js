export function findFirstAccessiblePageWithRouter(
  targetPath = null,
  routerInstance,
  topbarRouters = [],
) {
  const routes = topbarRouters || []

  if (!routerInstance || !routes.length) {
    return "/index"
  }

  let menuItem

  if (targetPath) {
    const normalizedTargetPath = targetPath.startsWith("/")
      ? targetPath
      : `/${targetPath}`

    menuItem = routes.find(item => item.path === normalizedTargetPath)

    if (!menuItem) {
      menuItem = routes.find(
        item =>
          item.path === normalizedTargetPath ||
          item.path === normalizedTargetPath.replace(/^\//, "") ||
          `/${item.path}` === normalizedTargetPath,
      )
    }

    if (!menuItem) {
      menuItem = routes[0]
    }
  } else {
    menuItem = routes[0]
  }

  if (!menuItem) {
    return "/index"
  }

  const validateRoute = path => {
    return routerInstance.getRoutes().some(route => route.path === path)
  }

  if (!menuItem.children || menuItem.children.length === 0) {
    const path = menuItem.path
    return validateRoute(path) ? path : "/index"
  }

  const firstChild = menuItem.children.find(child => !child.hidden)

  if (!firstChild) {
    const path = menuItem.path
    return validateRoute(path) ? path : "/index"
  }

  let secondLevelPath
  if (firstChild.path.startsWith("/")) {
    secondLevelPath = firstChild.path
  } else {
    const parentPath = menuItem.path.endsWith("/")
      ? menuItem.path.slice(0, -1)
      : menuItem.path
    secondLevelPath = `${parentPath}/${firstChild.path}`
  }

  if (validateRoute(secondLevelPath)) {
    if (!firstChild.children || firstChild.children.length === 0) {
      return secondLevelPath
    }
  } else {
    const parentPath = menuItem.path
    return validateRoute(parentPath) ? parentPath : "/index"
  }

  const firstGrandChild = firstChild.children.find(child => !child.hidden)

  if (!firstGrandChild) {
    return secondLevelPath
  }

  let fullPath
  if (firstGrandChild.path.startsWith("/")) {
    fullPath = firstGrandChild.path
  } else {
    const parentPath = secondLevelPath.endsWith("/")
      ? secondLevelPath.slice(0, -1)
      : secondLevelPath
    fullPath = `${parentPath}/${firstGrandChild.path}`
  }

  return validateRoute(fullPath) ? fullPath : secondLevelPath
}

export function getModuleWindowName(modulePath) {
  const key = String(modulePath || "default")
    .replace(/^\//, "")
    .replace(/[^\w-]/g, "_")

  return `dws_module_${key || "default"}`
}

export function buildModuleWindowUrl(menuItem, targetRoute) {
  const baseUrl = window.location.origin
  const modulePath = menuItem?.path || ""
  const menuTitle_gy = menuItem?.name || ""

  if (modulePath === "/soldering") {
    return `${baseUrl}/index`
  }
  if (modulePath === "/produces") {
    return `${baseUrl}/produces/produces/production/business/SCHJYW001`
  }
  if (modulePath === "/quality") {
    return `${baseUrl}/quality/quality/processInspection/business/GCJYW001`
  }

  const params = new URLSearchParams()
  if (menuTitle_gy) {
    params.set("title", menuTitle_gy)
  }
  if (modulePath) {
    params.set("targetMenu", modulePath)
  }

  const query = params.toString()
  return query ? `${baseUrl}${targetRoute}?${query}` : `${baseUrl}${targetRoute}`
}

export function openModuleWindow(fullUrl, modulePath) {
  const win = window.open(fullUrl, getModuleWindowName(modulePath))
  win?.focus()
  return win
}
