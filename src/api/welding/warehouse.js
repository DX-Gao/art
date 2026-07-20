import request from '@/utils/request'

// 库管列表接口
export function getLists(query) {
  return request({
    url: '/workshop/VD_WMS_INVENTORY/list',
    method: 'get',
    params: query
  })
}
// 同步接口
export function getSync(query) {
  return request({
    url: '/workshop/VD_WMS_INVENTORY/sync',
    method: 'get',
    params: query
  })
}