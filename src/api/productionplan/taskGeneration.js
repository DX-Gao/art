import request from '@/utils/request'

// 获取计划总览列表查询
export function getPartList(params) {
    return request({
        url: '/workshop/productPlan/queryList',
        method: 'get',
        params: params
    })
}

// 部件作业进度列表查询
export function queryPartProgressList(params) {
    return request({
        url: '/workshop/productPlan/queryPartProgressList',
        method: 'get',
        params: params
    })
}

// 工序列表查询
export function getProcessListData(params) {
    return request({
        url: '/workshop/productPlan/getprocessList',
        method: 'get',
        params: params
    })
}

// 更新零组件备注
export function updateComponentRemark(params) {
    return request ({
        url: '/workshop/productPlan/updatePartProgress',
        method: 'post',
        data: params
    })
}

// 新增工序
export function addNewProcess(params) {
    return request ({
        url: '/workshop/productPlan/addProcess',
        method: 'post',
        data: params
    })
}

// 删除工序
export function delAddProcess(params) {
    return request ({
        url: '/workshop/productPlan/deleteProcess',
        method: 'post',
        data: params
    })
}

// 设置工序委委外
export function setProcessOutSourcing(params) {
    return request ({
        url: '/workshop/productPlan/setProcessOutSourcing',
        method: 'post',
        data: params
    })
}

// 撤销委外设置
export function cancelProcessOutSourcing(params) {
    return request ({
        url: '/workshop/productPlan/cancelProcessOutSourcing',
        method: 'post',
        data: params
    })
}

// 委外通知
export function notifyOutSourcing(params) {
    return request ({
        url: '/workshop/productPlan/notifyOutSourcing',
        method: 'post',
        data: params
    })
}

// 强制关闭
export function forceCloseProcess(params) {
    return request ({
        url: '/workshop/productPlan/forceCloseProcess',
        method: 'post',
        data: params
    })
}

// 激活生成任务
export function activeGenerateTask(params) {
    return request ({
        url: '/workshop/productPlan/activeGenerateTask',
        method: 'post',
        data: params
    })
}

// 工序指定设备，备注
export function updateProgress(params) {
    return request ({
        url: '/workshop/productPlan/updateProcess',
        method: 'post',
        data: params
    })
}

// 载入工序简称列表
export function getProdBasic(params) {
    return request ({
        url: '/system/prodBasic/list',
        method: 'get',
        data:params
    })
}

// 查询接头列表
export function getWeldingList(params) {
    return request ({
        url: '/workshop/productPlan/getWeldingSewingList',
        method: 'get',
        params: params
    })
}

// 绑定接头信息
export function addWeldingSewing(params) {
    return request ({
        url: '/workshop/productPlan/addWeldingSewing',
        method: 'post',
        data: params
    })
}

// 绑定工种信息
export function getJobList(params) {
    return request ({
        url: '/workshop/jobs/list',
        method: 'get',
        params: params
    })
}

// 根据taskWeldSysDes获取已有接头列表
export function getWeldingSewingDetail(params) {
    return request ({
        url: '/workshop/productPlan/getWeldingSewingDetail',
        method: 'get',
        params: params
    })
}

//判断接头是否可以取消选择
export function checkWeldingSewing(params) {
    return request ({
        url: '/workshop/productPlan/checkWeldingSewing',
        method: 'post',
        data: params
    })
}

// 同步最新接头工艺
export function syncWeldingSewing(data) {
    return request ({
        url: '/workshop/productPlan/syncWeldingSewing',
        method: 'post',
        data: data
    })
}

// 根据WPS编号获取焊接方法及焊材
export function getWeldMethodAndMaterial(params) {
    return request ({
        url: '/workshop/productPlan/getWeldMethodAndMaterial',
        method: 'get',
        params: params
    })
}
