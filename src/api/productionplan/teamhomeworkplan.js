import request from '@/utils/request'

// 获取任务池任务列表
export function getTaskList(searchName){
    return request({
        url: '/task/pool/list',
        method: 'get',
        params: searchName
    })
}

// 获取已投产清单号，令号
export function getProductionList(searchName) {
    return request({
        url: '/task/pool/productionList',
        method: 'get',
        params: searchName
    })
}

// 获取轮班计划列表
export function getTurnList(params) {
    return request ({
        url: '/shift/schedule/list',
        method: 'get',
        params: params
    })
}

// 任务新增界面，根据清单号令号查询零件列表
export function getPartList(params) {
    return request({
        url:'/task/pool/partListByTaskBillNum',
        method: 'get',
        params: params
    })
}

// 获取班制列表
export function getShiftList(params) {
    return request({
        url:'/shift/schedule/getTeamInfo',
        method: 'get',
        params: params
    })
}

// 获取班组信息列表
export function getTeamInfo(params) {
    return request({
        url:'/team/info/queryList',
        method: 'post',
        data: params
    })
}

// 导出任务池任务接口
export function exportTask(params) {
    return request({
        url:'/task/pool/export',
        method: 'post',
        data: params,
        responseType: 'blob'
    })
}

// 合并、取消合并任务池任务
export function mergeTaskList(params) {
    return request({
        url:'/task/pool/mergeOrCancel',
        method: 'post',
        data: params
    })
}

// 任务新增接口
export function createNewTask(params) {
    return request({
        url:'/task/pool/add',
        method: 'post',
        data: params
    })
}

// 任务池任务编辑
export function updateTaskList(params) {
    return request ({
        url: '/task/pool/update',
        method: 'post',
        data:params
    })
}

// 关闭任务池任务按钮
export function closeTurnTask(params) {
    return request({
        url: '/shift/schedule/pause',
        method: 'post',
        data: params
    })
}

// 任务池删除任务
export function deleteTasks(params) {
    return request({
        url: '/task/pool/delete',
        method: 'post',
        data: params
    })
}

// 获取计划员接口
export function getPlannerList(params) {
    return request({
        url: '/shift/schedule/getWorkerInfo',
        method: 'get',
        params: params
    })
}

// 根据taskId获取任务池任务
export function getTaskById(params) {
    return request({
        url: '/task/pool/' + params,
        method: 'get'
    })
}

// 编辑轮班作业计划信息
export function editTurnTask(params) {
    return request ({
        url: '/shift/schedule/update',
        method: 'post',
        data: params
    })
}

// 删除轮班作业计划
export function deleteTurnTask(params) {
    return request ({
        url: '/shift/schedule/delete',
        method: 'post',
        data: params
    })
}

// 根据teamTaskIid获取班组任务查询任务执行记录
export function getTaskExecuteRecord(params) {
    return request ({
        url: '/shift/schedule/taskExecuteRecord',
        method: 'get',
        params: params
    })
}

// 派发任务
export function addScheduleAdd(params) {
    return request ({
        url: '/shift/schedule/add',
        method: 'post',
        data: params
    })
}

// 根据teamTaskIid获取轮班计划任务
export function getTurnTaskByIid(params) {
    return request({
        url: '/shift/schedule/' + params,
        method: 'get'
    })
}

// 接头列表查询
export function getWeldSeamList(params) {
    return request({
        url: '/task/pool/weldSeamList',
        method: 'get',
        params: params
    })
}

// 无损列表查询
export function getWeldingSewingListQC(params) {
    return request({
        url: '/workshop/productPlan/getWeldingSewingListQC',
        method: 'get',
        params: params
    })
}
