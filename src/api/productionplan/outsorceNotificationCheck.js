import request from '@/utils/request'

// 委外列表查询
export function getList(params) {
    return request({
        url: '/out/notice/list',
        method: 'get',
        params: params
    })
}

// 撤销委外发出
export function cancelOut(params) {
    return request({
        url: '/out/notice/cancel',
        method: 'post',
        data: params
    })
}