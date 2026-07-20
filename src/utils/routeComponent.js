export function withRouteComponentName(module, routeName) {
  const component = module?.default

  if (!routeName || !component || typeof component !== 'object') {
    return module
  }

  try {
    Object.defineProperty(component, 'name', {
      value: String(routeName),
      configurable: true
    })
  } catch {
    return module
  }

  return module
}
