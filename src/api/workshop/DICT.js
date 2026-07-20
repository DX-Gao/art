import request from '@/utils/request'

// 查询VD_BS_WORK_JOB_DICT列表
export function listDICT(query) {
  return request({
    url: '/workshop/jobs/list',
    method: 'get',
    params: query
  })
}

// 查询VD_BS_WORK_JOB_DICT详细
export function getDICT(jobCode) {
  return request({
    url: '/workshop/jobs/' + jobCode,
    method: 'get'
  })
}

// 新增VD_BS_WORK_JOB_DICT
export function addDICT(data) {
  return request({
    url: '/workshop/jobs/add',
    method: 'post',
    data: data
  })
}

// 修改VD_BS_WORK_JOB_DICT
export function updateDICT(data) {
  return request({
    url: '/workshop/jobs/update',
    method: 'post',
    data: data
  })
}

// 删除VD_BS_WORK_JOB_DICT
export function delDICT(data) {
  return request({
    url: '/workshop/jobs/delete',
    method: 'post',
    data: data
  })
}
