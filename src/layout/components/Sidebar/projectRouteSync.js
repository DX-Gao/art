const normalizeRouteValue = value => {
  const rawValue = Array.isArray(value) ? value[0] : value
  return rawValue === undefined || rawValue === null ? "" : String(rawValue).trim()
}

export const PROJECT_SELECTION_STORAGE_KEY = "gy-sidebar-project-selection"

export const getRouteProjectIdentifier = route => ({
  orderNumber: normalizeRouteValue(
    route?.query?.orderNumber ?? route?.params?.orderNumber,
  ),
  projectNodeId: normalizeRouteValue(
    route?.query?.projectNodeId ?? route?.params?.projectNodeId,
  ),
  projectId: normalizeRouteValue(route?.query?.projectId ?? route?.params?.projectId),
})

export const saveProjectSelection = payload => {
  const projectNodeId = normalizeRouteValue(payload?.projectNodeId)
  if (!projectNodeId) return

  try {
    sessionStorage.setItem(
      PROJECT_SELECTION_STORAGE_KEY,
      JSON.stringify({
        projectNodeId,
        orderNumber: normalizeRouteValue(payload?.orderNumber),
        projectId: normalizeRouteValue(payload?.projectId),
      }),
    )
  } catch {
    // ignore quota / private mode errors
  }
}

export const loadProjectSelection = () => {
  try {
    const raw = sessionStorage.getItem(PROJECT_SELECTION_STORAGE_KEY)
    if (!raw) return null

    const parsed = JSON.parse(raw)
    return {
      projectNodeId: normalizeRouteValue(parsed?.projectNodeId),
      orderNumber: normalizeRouteValue(parsed?.orderNumber),
      projectId: normalizeRouteValue(parsed?.projectId),
    }
  } catch {
    return null
  }
}

/** 路由参数优先，其次 sessionStorage（刷新后 URL 丢参时恢复上次选中令号） */
export const resolveProjectIdentifier = (route, storedSelection = loadProjectSelection()) => {
  const routeIdentifier = getRouteProjectIdentifier(route)

  if (routeIdentifier.projectNodeId || routeIdentifier.orderNumber) {
    return routeIdentifier
  }

  if (storedSelection?.projectNodeId || storedSelection?.orderNumber) {
    return storedSelection
  }

  return routeIdentifier
}

export const hasResolvedProjectIdentifier = identifier =>
  Boolean(identifier?.projectNodeId || identifier?.orderNumber)

/** 从路由解析项目令号（LH），供业务页请求前校验 */
export const getProjectLH = route => getRouteProjectIdentifier(route).orderNumber

export const hasProjectLH = route => Boolean(getProjectLH(route))

export const getProjectOrderNumberFromNode = node => {
  return normalizeRouteValue(
    node?.orderNumber ?? node?.name ?? node?.number ?? node?.label,
  )
}

const nodeIdMatches = (node, projectNodeId) => {
  if (!projectNodeId) return false
  return [node?.id, node?.originalId]
    .map(value => normalizeRouteValue(value))
    .some(value => value === projectNodeId)
}

const nodeOrderNumberMatches = (node, orderNumber) => {
  if (!orderNumber) return false
  return getProjectOrderNumberFromNode(node) === orderNumber
}

const walkProjectTree = (node, predicate, currentPath = []) => {
  if (!node) return null

  const nextPath = [...currentPath, node]
  if (predicate(node)) {
    return nextPath
  }

  const children = Array.isArray(node.children) ? node.children : []
  for (const child of children) {
    const matchedPath = walkProjectTree(child, predicate, nextPath)
    if (matchedPath) {
      return matchedPath
    }
  }

  return null
}

const getRootProjectIdFromNode = node => {
  const id = node?.id
  if (id === undefined || id === null) return ""

  const idText = String(id)
  return idText.startsWith("-") ? idText : idText.split("-")[0]
}

const isSelectableProjectLeaf = node => {
  const children = Array.isArray(node?.children) ? node.children : []
  return children.length === 0 && getRootProjectIdFromNode(node) && !String(node.id).startsWith("-")
}

export const findProjectNodePathByRoute = (roots = [], routeIdentifier = {}) => {
  const projectNodeId = normalizeRouteValue(routeIdentifier.projectNodeId)
  const orderNumber = normalizeRouteValue(routeIdentifier.orderNumber)
  const projectId = normalizeRouteValue(routeIdentifier.projectId)
  if (!projectNodeId && !orderNumber && !projectId) return null

  const projectRoots = Array.isArray(roots) ? roots : []

  if (projectNodeId) {
    for (const root of projectRoots) {
      const matchedPath = walkProjectTree(root, node =>
        nodeIdMatches(node, projectNodeId),
      )
      if (matchedPath) return matchedPath
    }
  }

  if (orderNumber) {
    for (const root of projectRoots) {
      const matchedPath = walkProjectTree(root, node =>
        nodeOrderNumberMatches(node, orderNumber),
      )
      if (matchedPath) return matchedPath
    }
  }

  if (projectId) {
    for (const root of projectRoots) {
      const matchedPath = walkProjectTree(
        root,
        node =>
          isSelectableProjectLeaf(node) && getRootProjectIdFromNode(node) === projectId,
      )
      if (matchedPath) return matchedPath
    }
  }

  return null
}
