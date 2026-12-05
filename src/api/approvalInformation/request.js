/**
 * 客户管理 index 页专用 request：null/undefined 以空字符串提交（不改页面代码）
 */
import baseRequest from "@/utils/request"

export default function request(config) {
  return baseRequest({
    ...config,
    sanitizeEmpty: true,
  })
}
