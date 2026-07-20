import request from '@/utils/request'

// 查询列表
export function getLists(query) {
  return request({
    url: '/ndt/result/list',
    method: 'get',
    params: query
  })
}

// 无损结果填报
export function report(data) {
  return request({
    url: '/ndt/result/report',
    method: 'post',
    data: data
  })
}