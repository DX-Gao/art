import request from '@/utils/request'

// 查询项目结构树菜单
export function projectTreeMenu(query) {
  return request({
    url: '/system/project/tree',
    method: 'get',
    params: query
  })
}

// 查询项目某一项的详细信息
export function projectonleInfo(infoID) {
  return request({
    url: '/system/project/' + infoID,
    method: 'get'
  })
}

// 查询项目结构树菜单
export function produceList(query) {
  return request({
    url: '/system/project/queryBaseProDuction',
    method: 'get',
    params: query
  })
}

// 查询项目业务数据配置列表
export function businessdataList(query) {
  return request({
    url: '/system/project/menu',
    method: 'get',
    params: query
  })
}

// 查询岗位权限列表
export function projectPositionList(query) {
  return request({
    url: '/system/project/buildTreeByPost',
    method: 'get',
    params: query
  })
}

//新增项目信息
export function addProjectInfo(data) {
  return request({
    url: '/system/project/add',
    method: 'post',
    data
  })
}

//编辑项目信息
export function editProjectInfo(data) {
  return request({
    url: '/system/project/update',
    method: 'post',
    data
  })
}

//删除项目信息
export function deleteProjectInfo(data) {
  return request({
    url: '/system/project/delete',
    method: 'post',
    data
  })
}