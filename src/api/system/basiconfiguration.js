import request from '@/utils/request'

// 查询公司基本信息
export function basicCompany(companyIds) {
  return request({
    url: '/project/companyConfig/'+ companyIds,
    method: 'get',
  })
}

// 新增保存公司
export function addModifyCompanyd(data) {
    return request({
      url: '/project/companyConfig',
      method: 'post',
      data: data
    })
  }

  // 编辑保存公司
export function editModifyCompanyd(data) {
    return request({
      url: '/project/companyConfig/edit',
      method: 'post',
      data: data
    })
  }