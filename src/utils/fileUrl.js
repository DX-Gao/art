const PUBLIC_FILE_ORIGIN = "http://222.92.252.98:1888"
/** 外网文件走网关的接口前缀 */
const PUBLIC_FILE_PREFIX = "/dev-api"

function isPrivateHost(hostname = "") {
  return (
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    /^10\./.test(hostname) ||
    /^192\.168\./.test(hostname) ||
    /^172\.(1[6-9]|2\d|3[0-1])\./.test(hostname)
  )
}

/** 当前页面是否从外网地址打开 */
function isPublicAccess() {
  return window.location.hostname === "222.92.252.98"
}

/**
 * 外网文件地址补上 /dev-api，已有该前缀时不重复拼接
 * @param {string} path 文件路径
 */
function toPublicFileUrl(path) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`
  if (normalizedPath === PUBLIC_FILE_PREFIX || normalizedPath.startsWith(`${PUBLIC_FILE_PREFIX}/`)) {
    return `${PUBLIC_FILE_ORIGIN}${normalizedPath}`
  }
  return `${PUBLIC_FILE_ORIGIN}${PUBLIC_FILE_PREFIX}${normalizedPath}`
}

/**
 * 去掉外网展示前缀，保留给后端的相对路径
 * @param {string} path 路径
 */
function stripPublicPrefix(path) {
  if (path === PUBLIC_FILE_PREFIX) return ""
  if (path.startsWith(`${PUBLIC_FILE_PREFIX}/`)) return path.slice(PUBLIC_FILE_PREFIX.length)
  return path
}

/** 外网访问时把文件地址改成可打开的公网地址，内网仍用接口前缀。 */
export function resolveFileUrl(url) {
  const raw = String(url ?? "").trim()
  if (!raw || raw.startsWith("data:") || raw.startsWith("blob:")) return raw

  const apiBase = String(import.meta.env.VITE_APP_BASE_API || "")
  const onPublicNetwork = isPublicAccess()

  if (/^https?:\/\//i.test(raw)) {
    try {
      const parsed = new URL(raw)
      if (onPublicNetwork && (isPrivateHost(parsed.hostname) || parsed.hostname === "222.92.252.98")) {
        return toPublicFileUrl(`${parsed.pathname}${parsed.search}${parsed.hash}`)
      }
    } catch {
      return raw
    }
    return raw
  }

  if (!onPublicNetwork) {
    if (apiBase && raw.startsWith(apiBase)) return raw
    return `${apiBase}${raw.startsWith("/") ? raw : `/${raw}`}`
  }

  const relativePath = apiBase && raw.startsWith(apiBase) ? raw.slice(apiBase.length) : raw
  return toPublicFileUrl(relativePath || "/")
}

/** 保存时去掉展示前缀，只提交相对路径。 */
export function stripFileUrl(url) {
  const raw = String(url ?? "").trim()
  if (!raw || raw.startsWith("data:") || raw.startsWith("blob:")) return raw

  const apiBase = String(import.meta.env.VITE_APP_BASE_API || "")
  if (apiBase && raw.startsWith(apiBase)) return raw.slice(apiBase.length)
  if (raw.startsWith(PUBLIC_FILE_ORIGIN)) {
    return stripPublicPrefix(raw.slice(PUBLIC_FILE_ORIGIN.length))
  }

  if (/^https?:\/\//i.test(raw)) {
    try {
      const parsed = new URL(raw)
      if (isPrivateHost(parsed.hostname) || parsed.hostname === "222.92.252.98") {
        return stripPublicPrefix(`${parsed.pathname}${parsed.search}`)
      }
    } catch {
      return raw
    }
  }
  return stripPublicPrefix(raw)
}
