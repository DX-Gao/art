import request from '@/utils/request'


// 消息列表
export function messageList(query) {
  return request({
    url: '/system/notice/list',
    method: 'get',
    params: query
  })
}