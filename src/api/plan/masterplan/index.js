import request from '@/utils/request'

// 查询主计划列表
export function getLists(query) {
  return request({
    url: '/workshop/mainplan/list',
    method: 'get',
    params: query
  })
}

// 编辑主计划列表接口
export function updateMainplan(data) {
  return request({
    url: '/workshop/mainplan/update',
    method: 'post',
    data: data
  })
}

// 查询甘特
export function getGantt(params) {
  return request({
    url: '/workshop/mainplan/gantt',
    method: 'get',
    params: params
  })
}

// 编辑甘特图
export function updateGantt(data){
return request({
    url: '/workshop/mainplan/updateGantt',
    method: 'post',
    data: data
  })
}

// 固定/取消固定节点
export function updateFixed(data){
  return request({
    url: '/workshop/mainplan/updateFixed',
    method: 'post',
    data: data
  })
}