import request from '@/utils/request'

// 获取封面信息
export function getCover(query) {
  return request({
    url: '/project/cover/selectVdTcPrCoverByProjectId',
    method: 'get',
    params: query
  })
}

// 新增封面信息
export function addCover(data) {
  return request({
    url: '/project/cover/add',
    method: 'post',
    data: data
  })
}
// 修改封面信息
export function editCover(data) {
  return request({
    url: '/project/cover/update',
    method: 'post',
    data: data
  })
}

// 删除封面信息
export function delCover(data) {
  return request({
    url: '/project/cover/delete',
    method: 'post',
    data: data
  })
}