import request from '@/utils/request'

// 查询列表
export function getLists(query) {
  return request({
    url: '/quality/test/queryList',
    method: 'get',
    params: query
  })
}

// 查询详情
export function getInfo(query) {
  return request({
    url: '/quality/test/queryDetail',
    method: 'get',
    params: query
  })
}
// 检验结果填报
export function execute(data) {
  return request({
    url: '/quality/test/execute',
    method: 'post',
    data: data
  })
}

// 撤销检验结果填报
export function cancelExecute(data) {
  return request({
    url: '/quality/test/cancel',
    method: 'post',
    data: data
  })
}

// 驳回报检
export function rejectExecute(data) {
  return request({
    url: '/quality/test/reject',
    method: 'post',
    data: data
  })
}