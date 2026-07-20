import request from '@/utils/request'

// 同步协作计划与物料信息
export function syncFromSapGyData(planDate){
    return request({
        url: `/workshop/material/syncFromSapGyData/${planDate}`,
        method: 'get'
    })
}

// 列表查询协作计划同步缓存表
export function lcbQueryList(params){
    return request({
        url: '/workshop/material/logisticsCollabPlan/queryList',
        method: 'get',
        params: params
    })
}

// 更新协作计划同步缓存表
export function lcbUpdate(param){
    return request({
        url: '/workshop/material/logisticsCollabPlan/saveOrUpdate',
        method: 'post',
        data: param
    })
}

// 列表查询调度物料登记主表
export function lsQueryList(param){
    return request({
        url: '/workshop/material/logisticsScheduling/queryList',
        method: 'post',
        data: param
    })
}

// 更新调度物料登记主表
export function lsUpdate(param){
    return request({
        url: '/workshop/material/logisticsScheduling/saveOrUpdate',
        method: 'post',
        data: param
    })
}

// 登记物料接口
export function lsRegistration(param){
    return request({
        url: '/workshop/material/logisticsScheduling/registration',
        method: 'post',
        data: param
    })
}
//条件导出协作计划同步缓存表
export function lcbexportLsList(param){
    return request({
        url: '/workshop/material/logisticsCollabPlan/exportList',
        method: 'post',
        data: param
    })
}
//导出物料登记主表
export function lsexportLsList(param){
    return request({
        url: '/workshop/material/logisticsScheduling/exportList',
        method: 'post',
        data: param
    })
}

// OA工艺更改记录查询
export function listOaViewProcessChanges(param){
    return request({
        url: '/workshop/material/listOaView/processChangesViewList',
        method: 'post',
        data: param
    })
}

// OA设计更改记录查询
export function listOaViewDesignChanges(param){
    return request({
        url: '/workshop/material/listOaView/designChangesViewList',
        method: 'post',
        data: param
    })
}

// OA材料代用记录查询
export function listOaViewMaterialSubstitution(param){
    return request({
        url: '/workshop/material/listOaView/materialSubstitutionViewList',
        method: 'post',
        data: param
    })
}

// OA Ncr记录查询
export function listOaViewNcrBill(param){
    return request({
        url: '/workshop/material/listOaView/ncrBillViewList',
        method: 'post',
        data: param
    })
}

// OA辅机设计更改记录查询
export function listOaViewAuxiliaryMachineChanges(param){
    return request({
        url: '/workshop/material/listOaView/auxiliaryMachineChangesViewList',
        method: 'post',
        data: param
    })
}
// 修改建账登记
export function saveOrUpdate(param){
    return request({
        url: '/workshop/material/logisticsScheduling/saveOrUpdate',
        method: 'post',
        data: param
    })
}

// 获取同步的状态
export function getIsSyncSuess(){
    return request({
        url: '/workshop/material/getIsSyncSuess',
        method: 'get',
    })
}

// 建账登记同步
export function importBsyncFromGyData(data){
    return request({
        url: '/workshop/material/importBsyncFromGyData',
        method: 'post',
        data
    })
}

// 手动同步建账信息
export function syncScheduling(data) {
    return request({
        url: '/workshop/material/importBsyncFromGyData',
        method: 'post',
        data
    })
}

// 获取清单信息
export function queryBillNumberList(params){
    return request({
        url: '/workshop/material/logisticsCollabPlan/queryBillNumberList',
        method: 'get',
        params: params
    })
}

// 批量收料
export function MaterialCollectList(params) {
    return request({
        url: '/workshop/material/MaterialCollectList',
        method: 'get',
        params: params
    })
}

// 批量收料B区
export function MaterialCollectListB(params) {
    return request({
        url: '/workshop/material/MaterialCollectListB',
        method: 'get',
        params: params
    })
}

// 批量登记
export function batchMaterialCollectRegister(params) {
    return request({
        url: '/workshop/material/batchMaterialCollectRegister',
        method: 'post',
        data: params
    })
}

// 变更导出
export function exportOaViewList(params) {
    return request({
        url: '/workshop/material/listOaView/exportOaViewList',
        method: 'post',
        data: params,
        responseType: 'blob',
    })
}