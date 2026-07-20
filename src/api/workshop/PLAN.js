import request from '@/utils/request'

// 查询VD_LOGISTICS_PLAN列表
export function listPLAN(query) {
  return request({
    url: '/workshop/PLAN/list',
    method: 'get',
    params: query
  })
}

// 查询VD_LOGISTICS_PLAN详细
export function getPLAN(billNumber) {
  return request({
    url: '/system/PLAN/' + billNumber,
    method: 'get'
  })
}

// 新增VD_LOGISTICS_PLAN
export function addPLAN(data) {
  return request({
    url: '/system/PLAN',
    method: 'post',
    data: data
  })
}

// 修改VD_LOGISTICS_PLAN
export function updatePLAN(data) {
  return request({
    url: '/workshop/PLAN/update',
    method: 'post',
    data: data
  })
}

// 删除VD_LOGISTICS_PLAN
export function delPLAN(billNumber) {
  return request({
    url: '/system/PLAN/' + billNumber,
    method: 'delete'
  })
}

// 导出
export function exportPlan(){
   return request({
    url: '/workshop/PLAN/export',
    method: 'post',

  })
}

// 数据统计
export function getStatistics(){
   return request({
    url: '/workshop/PLAN/statistics',
    method: 'get',
  })
}

// 状态修改
export function updatestatus(data){
   return request({
    url: '/workshop/PLAN/updatestatus',
    method: 'post',
    data
  })
}

// 修改备注 /workshop/PLAN/updatenote
export function updateNote(data) {
  return request({
    url: '/workshop/PLAN/updatenote',
    method: 'post',
    data: data
  })
}

// 修改排序
export function updateSortOrder(data) {
  return request({
    url: '/workshop/PLAN/updatesortorder',
    method: 'post',
    data: data
  })
}

// 撤销状态
export function statusCancel(data) {
  return request({
    url: '/workshop/PLAN/statuscancel',
    method: 'post',
    data: data
  })
}

// 同步接口
export function importData() {
  return request({
    url: '/workshop/PLAN/import',
    method: 'post'
  })
}