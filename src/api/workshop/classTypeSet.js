import request from '@/utils/request'

// 查询班制设定列表
export function listClassTypeSet(query) {
  return request({
    url: '/team/type/list',
    method: 'get',
    params: query
  })
}

//新增班制设定
export function addClassTypeSet(data) {
  return request({
    url: '/team/type/add',
    method: 'post',
    data: data
  })
}

//修改班制设定
export function updateClassTypeSet(data) {
  return request({
    url: '/team/type/update',
    method: 'post',
    data: data
  })
}

//删除班制设定
export function deleteClassTypeSet(data) {
  return request({
    url: '/team/type/delete',
    method: 'post',
    data: data
  })
}
/**
 * 预置班次
 */
export function presetClassType() {
  return request({
    url: '/team/type/preshift',
    method: 'get',
  })
}