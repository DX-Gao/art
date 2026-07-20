import request from '@/utils/request'

// 获取车间列表信息方法
export function getList(searchName){
    return request({
        url: '/workshop/DICT/list',
        method: 'get',
        params: searchName
    })
}

// 新增车间列表信息方法
export function addList(data){
    return request({
        url: '/workshop/DICT/add',
        method: 'post',
        data: data
    })
}

// 修改车间列表信息方法
export function editList(data){
    return request({
        url: '/workshop/DICT/update',
        method: 'post',
        data: data
    })
}

// 删除车间列表信息方法
export function delList(data) {
    return request({
        url: '/workshop/DICT/delete',
        method: 'post',
        data: data
    })
}

// 分公司列表
export function branchOfficeList(query) {
    return request({
      url: '/project/company/branchList',
      method: 'get',
      params: query
    })
  }