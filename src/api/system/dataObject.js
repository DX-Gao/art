import request from '@/utils/request'

// 数据对象列表
export function listObjectList(query) {
  return request({
    url: '/system/dataModel/list',
    method: 'get',
    params: query
  })
}

//数据对象新增
export function addObjectList(data) {
  return request({
    url: '/system/dataModel/add',
    method: 'post',
    data: data
  })
}

// 修改
export function updateObjectList(data) {
  return request({
    url: '/system/dataModel/update',
    method: 'post',
    data: data
  })
}

// 删除
export function delObjectList(data) {
  return request({
    url: '/system/dataModel/delete',
    method: 'post',
    data: data
  })
}

// 获取页面下拉框
export function getMenuList() {
  return request({
    url: '/system/menu/selectMenuList',
    method: 'get'
  })
}