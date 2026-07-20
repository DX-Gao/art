import request from '@/utils/request'

// 获取轮班作业计划列表
export function getShiftTask(params){
    return request({
        url: '/task/assignment/getShiftTask',
        method: 'get',
        params: params
    })
}

// 获取当日班制列表
export function getTodayShiftType(params) {
    return request({
        url: '/task/assignment/getTodayShiftType',
        method: 'get',
        params: params
    })
}

// 获取变更列表
export function getChangeTask(params) {
    return request({
        url: '/task/assignment/getChangeTask',
        method: 'get',
        params: params
    })
}

//导出接口
export function taskExport(params) {
    return request({
        url: '/task/assignment/export',
        method: 'post',
        data: params,
        responseType: 'blob'
    })
}

// 任务派工记录列表
export function getTaskToWorkerRecord(params) {
    return request({
        url: '/task/assignment/getTaskToWorkerRecord',
        method: 'get',
        params: params
    })
}

// 根据登录用户获取班组列表
export function getTeamInfo(params) {
    return request({
        url: '/task/assignment/getTeamList',
        method: 'get',
        params: params
    })
}

// 根据班制、班组获取班组成员
export function getTeamMember(params) {
    return request({
        url: '/task/assignment/getTeamMember',
        method: 'get',
        params: params
    })
}

// 派工
export function dispatchTask(params) {
    return request({
        url: '/task/assignment/dispatch',
        method: 'post',
        data: params
    })
}

// 根据teamTaskIid获取轮班任务
export function getTeamTaskById(params) {
    return request({
        url: '/task/assignment/getTeamTask',
        method: 'get',
        params: params
    })
}

// 取消派工
export function cancelDispatch(params) {
    return request ({
        url: '/task/assignment/cancelDispatch',
        method: 'post',
        params: params
    })
}