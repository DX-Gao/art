import request from '@/utils/request'

// 查询业务列表
export function listBusiness(query) {
    return request({
        url: '/system/business/list',
        method: 'get',
        params: query
    })
}
// 新增业务
export function addBusiness(data) {
    return request({
        url: '/system/business/add',
        method: 'post',
        data: data
    })
}
// 修改业务
export function updateBusiness(data) {
    return request({
        url: '/system/business/update',
        method: 'post',
        data: data
    })
}

//删除业务
export function delBusiness(data) {
    return request({
        url: '/system/business/delete',
        method: 'post',
        data: data
    })
}

//导入业务
export function importBusiness(data) {
    return request({
        url: '/system/business/import',
        method: 'post',
        data: data,
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    })
}

//导出业务
export function exportBusiness(query) {
    return request({
        url: '/system/business/export',
        method: 'get',
        params: query
    })
}