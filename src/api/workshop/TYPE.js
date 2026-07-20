import request from '@/utils/request'

// 查询VD_TEAM_SHIFT_TYPE列表
export function listTYPE(query) {
  return request({
    url: '/team/type/list',
    method: 'get',
    params: query
  })
}

//预置班次按钮点
export function Prearrangedshifts(query) {
  return request({
    url: '/team/type/preshift',
    method: 'get',
    params: query
  })
}

// 查询VD_TEAM_SHIFT_TYPE详细
export function getTYPE(shiftTypeIid) {
  return request({
    url: '/workshop/TYPE/' + shiftTypeIid,
    method: 'get'
  })
}

// 新增VD_TEAM_SHIFT_TYPE
export function addTYPE(data) {
  return request({
    url: '/team/type/add',
    method: 'post',
    data: data
  })
}

// 修改VD_TEAM_SHIFT_TYPE
export function updateTYPE(data) {
  return request({
    url: '/team/type/update',
    method: 'post',
    data: data
  })
}

// 删除VD_TEAM_SHIFT_TYPE
export function delTYPE(data) {
  return request({
    url: '/team/type/delete',
    method: 'post',
    data: data
  })
}
