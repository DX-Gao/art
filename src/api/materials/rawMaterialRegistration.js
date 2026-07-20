import request from '@/utils/request'

// 建账登记列表查询
export function getList(params){
    return request({
        url: '/workshop/material/logisticsMaterial/queryList',
        method: 'get',
        params: params
    })
}

// 到场登记
export function registration(data){
    return request({
        url: '/workshop/material/logisticsMaterial/registration',
        method: 'post',
        data: data
    })
}

// 取消到场登记
export function cancelRegistration(data){
    return request({
        url: '/workshop/material/logisticsMaterial/revokeRegistration',
        method: 'post',
        data: data
    })
}

// 更新行数据
export function updateReg(data){
    return request({
        url: '/workshop/material/logisticsMaterial/update',
        method: 'post',
        data: data
    })
}
