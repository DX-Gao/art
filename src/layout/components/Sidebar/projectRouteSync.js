const normalizeRouteValue = value => {
  const rawValue = Array.isArray(value) ? value[0] : value
  return rawValue === undefined || rawValue === null ? "" : String(rawValue).trim()
}

export const getRouteProjectIdentifier = route => ({
  orderNumber: normalizeRouteValue(
    route?.query?.orderNumber ?? route?.params?.orderNumber,
  ),
  projectNodeId: normalizeRouteValue(
    route?.query?.projectNodeId ?? route?.params?.projectNodeId,
  ),
})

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

export const findProjectNodePathByRoute = (roots = [], routeIdentifier = {}) => {
  const projectNodeId = normalizeRouteValue(routeIdentifier.projectNodeId)
  const orderNumber = normalizeRouteValue(routeIdentifier.orderNumber)
  if (!projectNodeId && !orderNumber) return null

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

  return null
}
