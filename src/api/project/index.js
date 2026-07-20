import request from '@/utils/request'

// 获取项目信息树形结构
export function getProjectListTree (query) {
  return request({
    //url: '/project/vdTcPrBasicinfo/getProjectListByStatus',
    url: "/project/vdTcPrBasicinfo/getProjectList",
    method: 'get',
    params: query
  })
}
// 获取字典下拉框
export function getDict(query) {
  return request({
    url: '/project/dictData/dictType',
    method: 'get',
    params: query
  })
}
// 新增项目信息
export function addProject(data) {
  return request({
    url: '/project/vdTcPrBasicinfo/add',
    method: 'post',
    data: data
  })
}
// 修改项目信息
export function updateProject(data) {
  return request({
    url: '/project/vdTcPrBasicinfo/update',
    method: 'post',
    data: data
  })
}
// 获取项目详情信息
export function getProjectDetail(params){
  return request({
    url: '/project/vdTcPrBasicinfo/detail',
    method: 'get',
    params: params
  })
}
// 删除当前项目
export function delProject(data){
  return request({
    url: '/project/vdTcPrBasicinfo/delete',
    method: 'post',
    data: data
  })
}
