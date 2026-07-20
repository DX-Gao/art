import request from '@/utils/request'

// 查询岗位列表
export function postManagelist(query) {
  return request({
    url: '/system/post/list',
    method: 'get',
    params: query
  })
}

// 查询岗位详细
export function postManageDetail(postId) {
  return request({
    url: '/system/post/' + postId,
    method: 'get'
  })
}

// 新增岗位
export function addPostmanage(data) {
  return request({
    url: '/system/post/add',
    method: 'post',
    data: data
  })
}

// 修改岗位
export function updatePostmanage(data) {
  return request({
    url: '/system/post/update',
    method: 'post',
    data: data
  })
}

// 删除岗位
export function delPostmanage(query) {
  return request({
    url: '/system/post/delete',
    method: 'post',
    data: query
  })
}
