import request from '@/utils/request'

// 获取demo页列表列
export function getColumnList(params) {
  return request({
    url: '/system/columnDefine/getColumnList',
    method: 'get',
    params: params
  })
}
// 调整列表列
export function saveColumnList(data) {
  return request({
    url: '/system/columnUserinfo/save',
    method: 'post',
    data: data
  })
}


export function updateColumnWidth(data) {
  return request({
    url: '/system/lowCode/updateColumnWidth',
    method: 'post',
    data: data
  })
}


// 高级查询 下拉框
export function getCondiNameList(params) {
  return request({
    url: '/system/columnUserQuery/getCondiName',
    method: 'get',
    params: params
  })
}
// 下拉框查询详情接口
export function getColumnCondi(params) {
  return request({
    url: '/system/columnUserQuery/getColumnCondi',
    method: 'get',
    params: params
  })
}
// 高级查询保存语句
export function saveColumnUserQuery(data) {
  return request({
    url: '/system/columnUserQuery/saveColumnUserQuery',
    method: 'post',
    data: data
  })
}
// 列表查询接口
export function getColumnTestList(data) {
  return request({
    url: '/system/common/getColumnList',
    method: 'get',
    params: data
  })
}
// 删除接口
export function deleteSelect(data) {
  return request({
    url: '/system/columnUserQuery/delete',
    method: 'post',
    data: data
  })
}
