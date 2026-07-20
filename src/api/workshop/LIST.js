import request from '@/utils/request'

// 查询VD_TEAM_WORKER_LIST列表
export function listLIST(query) {
  return request({
    url: '/team/worker/list',
    method: 'get',
    params: query
  })
}

// 查询班组信息列表
export function  teamInforList(query) {
  return request({
    url: '/team/info/list',
    method: 'get',
    params: query
  })
}

// 查询班制标识列表
export function  teamtypeList(query) {
  return request({
    url: '/team/type/dict',
    method: 'get',
    params: query
  })
}

// 查询成员列表（车间人员表）
export function listStaff(query) {
    return request({
      url: '/workshop/manager/list',
      method: 'get',
      params: query
    })
  }

// 查询VD_TEAM_WORKER_LIST详细
export function getLIST(teamName) {
  return request({
    url: '/system/LIST/' + teamName,
    method: 'get'
  })
}

// 新增VD_TEAM_WORKER_LIST
export function addLIST(data) {
  return request({
    url: '/team/worker/add',
    method: 'post',
    data: data
  })
}

// 修改VD_TEAM_WORKER_LIST
export function updateLIST(data) {
  return request({
    url: '/team/worker/update',
    method: 'post',
    data: data
  })
}

// 删除VD_TEAM_WORKER_LIST
export function delLIST(data) {
  return request({
    url: '/team/worker/delete',
    method: 'post',
    data: data
  })
}
// 是否是班组长
export function isLeader() {
  return request({
    url: '/task/assignment/getTeamLeader',
    method: 'get',
  })
}
