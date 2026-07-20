import request from '@/utils/request'

// 新增
export function addTeam(param){
    return request({
        url: '/team/info/add',
        method: 'post',
        data: param
    })
}

// 修改
export function editTeam(param){
    return request({
        url: '/team/info/edit',
        method: 'put',
        data: param
    })
}

// 批量删除
export function removeBatchTeam(teamIds){
    return request({
        url: `/team/info/removeBatch/${teamIds.map(id => encodeURIComponent(id)).join(',')}`,
        method: 'delete'
    })
}

// 查询
export function queryListTeam(param){
    return request({
        url: '/team/info/queryList',
        method: 'post',
        data: param
    })
}

// 获取车间列表信息方法
export function getWorkSHopList(searchName){
    return request({
        url: '/workshop/DICT/list',
        method: 'get',
        params: searchName
    })
}