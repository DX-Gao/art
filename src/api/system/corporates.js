import request from '@/utils/request'

// 部门列表
export function departmentList(query) {
  return request({
    url: '/system/dept/getDeptList',
    method: 'get',
    params: query
  })
}


// 新增部门
export function addDepartment(data) {
    return request({
      url: '/system/dept/add',
      method: 'post',
      data: data
    })
  }

  // 编辑部门
export function editDepartment(data) {
    return request({
      url: '/system/dept/update',
      method: 'post',
      data: data
    })
  }

  // 删除部门
export function deleteDepartment(params) {
    return request({
      url: '/system/dept/delete',
      method: 'get',
      params: params
    })
  }

  // 获取部门详细信息
export function departmentInfo(params) {
    return request({
      url: '/system/dept/detail',
      method: 'get',
      params: params
    })
  }

  // 获取部门下拉树列表
export function deptTreeSelect(params) {
    return request({
      url: '/system/dept/deptTreeList',
      method: 'get',
      params: params
    })
  }

