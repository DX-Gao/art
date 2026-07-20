import request from '@/utils/request'

// 查询公告列表
export function listNotice(query) {
  return request({
    url: '/system/notice/list',
    method: 'get',
    params: query
  })
}

// 查询公告详细
export function getNotice(params) {
  return request({
    url: '/system/notice/detail' ,
    method: 'get',
    params: params
  })
}

// 新增公告
export function addNotice(data) {
  return request({
    url: '/system/notice/add',
    method: 'post',
    data: data
  })
}

// 修改公告
export function updateNotice(data) {
  return request({
    url: '/system/notice/update',
    method: 'post',
    data: data
  })
}

// 删除公告
export function delNotice(data) {
  return request({
    url: '/system/notice/delete',
    method: 'post',
    data: data
  })
}

//保存wps
export function saveWpsForm(data){
  return request({
    url:'/system/notice/saveWpsForm',
    method:'post',
    data:data
  })
}
