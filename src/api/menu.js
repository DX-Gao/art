import request from '@/utils/request'

// 获取路由
export const getRouters = (roleId) => {
  return request({
    url: '/getRouters',
    method: 'get',
    params: roleId ? { roleId } : undefined
  })
}