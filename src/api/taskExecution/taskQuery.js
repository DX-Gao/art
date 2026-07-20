import request from '@/utils/request'

// 获取任务查询列表
export function taskList(params) {
    return request ({
        url: '/task/query/list',
        method: 'get',
        params: params
    })
}