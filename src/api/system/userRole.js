import request from '@/utils/request'

// 查询角色列表
export function listRole(query) {
    return request({
      url: '/system/role/list',
      method: 'get',
      params: query
    })
  }
// 新增角色
export function addRole(data) {
    return request({
        url: '/system/role/add',
        method: 'post',
        data: data
    })
}
// 修改角色
export function updateRole(data) {
    return request({
        url: '/system/role/update',
        method: 'post',
        data: data
    })
}

//批量删除角色
export function delRole(data) {
    return request({
        url: '/system/role/delete/roleIds',
        method: 'post',
        data: data
    })
}

// 授权用户选择
export function authUserSelectAll(data) {
    return request({
    url: '/system/role/authUser/selectAll',
    method: 'put',
    params: data
    })
}

// 取消用户授权角色
export function authUserCancel(data) {
return request({
    url: '/system/role/authUser/cancel',
    method: 'put',
    data: data
})
}

// 批量取消用户授权角色
export function authUserCancelAll(data) {
return request({
    url: '/system/role/authUser/cancelAll',
    method: 'put',
    params: data
})
}

// 获取角色权限信息
export function getDataSelectList(params) {
    return request({
        url: '/project/roleRow/getRoleRowList',
        method: 'get',
        params: params
    })
}
// 获取数据权限树形结构
export function getDataTreeList(data) {
    return request({
        url: `/project/roleRowDefine/dataPermission`,
        method: 'get',
        params: data
    })
}
// 获取列权限树形结构
export function getColumTreeList(data) {
    return request({
        url: `/project/roleRowDefine/columnPermission`,
        method: 'get',
        params: data
    })
}

// 保存数据权限树形结构
export function saveDataTreeList(data) {
    return request({
        url: '/project/roleRowDefine/addDataPermission',
        method: 'post',
        data: data
    })
}
// 保存列权限树形结构
export function saveColumTreeList(data) {
    return request({
        url: '/project/roleColumn/add',
        method: 'post',
        data: data
    })
}