import request from '@/utils/request'
import { da } from 'element-plus/es/locales.mjs'

// 集团列表
export function companyList(query) {
  return request({
    url: '/project/company/list',
    method: 'get',
    params: query
  })
}

// 获取集团公司详细信息
export function companyInfo(id) {
    return request({
      url: '/project/company/'+ id,
      method: 'get',
    })
  }

// 新增集团公司
export function addgroupCompany(data) {
    return request({
      url: '/project/company/addGroupCompany',
      method: 'post',
      data: data
    })
  }

  // 编辑集团公司
export function editgroupCompany(data) {
    return request({
      url: '/project/company/edit',
      method: 'post',
      data: data
    })
  }

  // 删除集团公司
  export function deletegroupCompany(data) {
    return request({
      url: '/project/company/remove',
      method: 'post',
      data:data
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

// 新增分公司
export function addBranchOffice(data) {
  return request({
    url: '/project/company/addBranchCompany',
    method: 'post',
    data: data
  })
}

// 删除分公司
export function deleteBranchOffice(data) {
  return request({
    url: '/project/company/deleteBranchCompany',
    method: 'post',
    data: data
  })
}