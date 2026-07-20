import request from '@/utils/request'

// 领退记录列表接口
export function getLists(query) {
  return request({
    url: '/workshop/VD_WMS_IN_OUT/list',
    method: 'get',
    params: query
  })
}

// 领料 领料记录查询列表
export function reqLists(query) {
  return request({
    url: '/workshop/vdWmsIn/list',
    method: 'get',
    params: query
  })
}

// 领料 查询E区列表
export function reqListE(query) {
  return request({
    url: '/workshop/vdWmsIn/listE',
    method: 'get',
    params: query
  })
}

// 领料 确认领出
export function reqConfirm(data) {
  return request({
    url: '/workshop/vdWmsIn/confirm',
    method: 'post',
    data: data
  })
}

// 领料 获取预留行号
export function getReserveRow(query) {
  return request({
    url: '/workshop/vdWmsIn/getReserveRow',
    method: 'get',
    params: query
  })
}

// 退料 确认退还
export function outConfirm(data) {
  return request({
    url: '/workshop/vdWmsOut/out',
    method: 'post',
    data: data
  })
}
// sap 未过账列表
export function getSapList(query) {
  return request({
    url: '/workshop/vdWmsSapPass/list',
    method: 'get',
    params: query
  })
}
// sap 过账接口
export function sapPass(data) {
  return request({
    url: '/workshop/vdWmsSapPass/pass',
    method: 'post',
    data: data
  })
}