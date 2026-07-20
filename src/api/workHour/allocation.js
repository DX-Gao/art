import request from '@/utils/request'

// 工时分配查询列表
export function getAllocationList(query) {
  return request({
    url: '/workHour/allocation/queryList',
    method: 'get',
    params: query
  })
}

// 工时分配查询详情
export function getWorkHourAllocationByTeamTaskNumber(query) {
  return request({
    url: '/workHour/allocation/getWorkHourAllocationByTeamTaskNumber',
    method: 'get',
    params: query
  })
}

// 工时分配保存
export function saveWorkHourAllocation(data) {
  return request({
    url: '/workHour/allocation/confirmWorkHourAllocation',
    method: 'post',
    data: data
  })
}

// 扣减工时
export function deductWorkHour(data) {
  return request({
    url: '/workHour/allocation/deductWorkHour',
    method: 'post',
    data: data
  })
}

// 工时查询列表
export function queryWorkHourList(query) {
  return request({
    url: '/workHour/allocation/queryWorkHourList',
    method: 'get',
    params: query
  })
}

// 汇总信息查看
export function querySummary() {
  return request({
    url: '/workHour/allocation/querySummary',
    method: 'get',
  })
}