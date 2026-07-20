import request from '@/utils/request'

// 数据角色列表
export function listRoleList(query) {
  return request({
    url: '/system/role/roleListAll',
    method: 'get',
    params: query
  })
}
// 数据模块树形结构
export function listDataTree(query) {
  return request({
    url: '/system/dataModel/selectVdSysDataModelTree',
    method: 'get',
    params: query
  })
}

// 查询集团-分公司-部门-用户树形结构
export function listDeptTree(query) {
  return request({
    url: '/project/company/companyDeptUserTree',
    method: 'get',
    params: query
  })
}
// 获取页面所有的字段列表
export function listFieldList(query) {
  return request({
    url: '/system/columnDefine/getColumnListAll',
    method: 'get',
    params: query
  })
}

// 查询当前角色-当前页面的查、改、删人员集合
export function listRoleUser(query){
  return request({
    url: '/system/roleModel/operationList',
    method: 'get',
    params: query
  })
}

// 获取当前角色选中的数据模块
export function listRoleData(query) {
  return request({
    url: '/system/roleModel/selectBillNameList',
    method: 'get',
    params: query
  })
}

// 当前列选中
export function listRoleSelect(query) {
  return request({
    url: '/project/roleColumn/list',
    method: 'get',
    params: query
  })
}

// 修改G与D的关系
export function updateRoleModel(data) {
  return request({
    url: '/system/roleModel/add',
    method: 'post',
    data: data
  })
}

// 查改删的保存
export function updateCompany(data){
  return request({
    url: '/system/roleModel/save',
    method: 'post',
    data: data
  })
}
// 列修改接口
export function updateColumn(data){
  return request({
    url: '/project/roleColumn/add',
    method: 'post',
    data: data
  })
}