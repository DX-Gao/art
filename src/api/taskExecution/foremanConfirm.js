import request from '@/utils/request'

// 获取工长确认列表
export function list(params) {
    return request({
        url: '/foreman/confirmed/list',
        method: 'get',
        params: params
    })
}


// 工长确认
export function confirm(params) {
    return request({
        url: '/foreman/confirmed/confirm',
        method: 'post',
        data: params
    })
}

// 撤销确认
export function cancelTask(params) {
    return request({
        url: '/foreman/confirmed/cancel',
        method: 'post',
        data: params
    })
}

// 撤销报工
export function manageCancel(params) {
    return request({
        url: '/foreman/confirmed/manageCancel',
        method: 'post',
        data: params
    })
}

// 根据IID更新数据
export function updateByIid(params) {
    return request({
        url: '/foreman/confirmed/searchByExecuteRecordIid',
        method: 'post',
        data: params
    })
}

// 根据IID更新工长备注
export function updateRemark(params) {
    return request({
        url: '/foreman/confirmed/updateTeamTaskExeRecord',
        method: 'post',
        data: params
    })
}

// 获取非容器检查站的班组列表
export function queryList(params) {
    return request({
        url: '/foreman/confirmed/teamList',
        method: 'post',
        data: params
    })
}