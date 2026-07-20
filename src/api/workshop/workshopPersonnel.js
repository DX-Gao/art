import request from '@/utils/request'

/**
 * 查询车间人员管理列表
 * @param {Object} queryParams 查询参数对象
 * @returns 
 */
export function getWorkerList(queryParams) {
    return request({
        url: '/workshop/manager/list',
        method: 'get',
        params: queryParams
    })
}
/**
 * 新增车间人员
 * @param {Object} workerData 人员数据对象
 * @returns 
 */
export function addWorker(workerData) {
    return request({
        url: '/workshop/manager/add',
        method: 'post',
        data: workerData
    })
}

/**
 * 修改车间人员信息
 * @param {Object} workerData 人员数据对象
 * @returns 
 */
export function updateWorker(workerData) {
    return request({
        url: '/workshop/manager/update',
        method: 'post',
        data: workerData
    })
}

/**
 * 删除车间人员
 * @param {Array} workerNos 工号数组
 * @returns 
 */
export function deleteWorkers(workerNos) {
    return request({
        url: '/workshop/manager/delete',
        method: 'post',
        data: workerNos
    })
}

/**
 * 获取车间人员部分信息(新增用户用)
 * @param {Object} params 包含workerNo和updateBy参数
 * @returns 
 */
export function getWorkerBasicInfo(params) {
    return request({
        url: '/workshop/manager/workers',
        method: 'get',
        params: params
    })
}

/**
 * 获取车间人员工种字典
 * @returns 
 */
export function getWorkJobDictList() {
    return request({
        url: '/workshop/manager/getWorkJobList',
        method: 'get'
    })
}

/**
 * 获取车间人员岗位字典
 * @returns 
 */
export function getPostDictList() {
    return request({
        url: '/workshop/manager/getPostList',
        method: 'get'
    })
}

/**
 * 获取最大系统员工ID
 */
export function getMaxWorkerId() {
    return request({
        url: '/workshop/manager/getMaxWorkerId',
        method: 'get'
    })
}
