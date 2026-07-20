import request from '@/utils/request'

// 获取员工所有任务
export function queryList(params) {
    return request({
        url: '/report/workAndInspection/queryList',
        method: 'get',
        params: params
    })
}

// 根据员工卡号登录
export function login(params) {
    return request({
        url: '/report/workAndInspection/login',
        method: 'get',
        params: params
    })
}

// 根据任务ID查询报工报检信息
export function getReportWorkAndInspectionById(params) {
    return request({
        url: '/report/workAndInspection/getReportWorkAndInspectionById',
        method: 'get',
        params: params

    })
}

// 根据任务ID获取任务详情
export function getTaskDetailById(params) {
    return request ({
        url: '/report/workAndInspection/getTaskDetailById',
        method: 'get',
        params: params
    })
}

// 根据任务唯一ID获取执行记录和反馈
export function getTaskExecuteRecordAndFeedback(params) {
    return request ({
        url: '/report/workAndInspection/getTaskExecuteRecordAndFeedback',
        method: 'get',
        params: params
    })
}

// 开工
export function startWork(params) {
    return request ({
        url: '/report/workAndInspection/startWork',
        method: 'post',
        data: params
    })
}

// 报工
export function reportWork(params) {
    return request ({
        url: '/report/workAndInspection/reportWork',
        method: 'post',
        data: params
    })
}

// 报检
export function reportInspection(params) {
    return request ({
        url: '/report/workAndInspection/reportInspection',
        method: 'post',
        data: params
    })
}

// 报工并报检
export function reportWorkAndInspection(params) {
    return request ({
        url: '/report/workAndInspection/reportWorkAndInspection',
        method: 'post',
        data: params
    })
}

// 当班未执行
export function unreported(params) {
    return request ({
        url: '/report/workAndInspection/unreported',
        method: 'post',
        data: params
    })
}