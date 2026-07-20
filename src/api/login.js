import request from '@/utils/request'

// 登录方法
export function login(username, password, code, uuid) {
  const data = {
    username,
    password,
    code,
    uuid
  }
  return request({
    url: '/login',
    headers: {
      isToken: false,
      repeatSubmit: false
    },
    method: 'post',
    data: data
  })
}

// 注册方法
export function register(data) {
  return request({
    url: '/register',
    headers: {
      isToken: false
    },
    method: 'post',
    data: data
  })
}

// 获取用户详细信息
export function getInfo(roleId) {
  return request({
    url: '/getInfo',
    method: 'get',
    params: roleId ? { roleId } : undefined
  })
}

// 退出方法
export function logout() {
  return request({
    url: '/logout',
    method: 'post'
  })
}

// 获取验证码
export function getCodeImg() {
  return request({
    url: '/captchaImage',
    headers: {
      isToken: false
    },
    method: 'get',
    timeout: 20000
  })
}

// 获取用户角色信息
export function getRoleInfo(data) {
  return request({
    url: '/getRoles',
    headers: {
      isToken: false
    },
    method: 'get',
    params: {
      userName: data.userName || data.username,
      roleId: data.roleId || ''
    }
  })
}
// 判断用户是否过期 /isExpired
export function getIsExpired(params) {
  return request({
    url: '/isExpired',
    method: 'get',
    params: params
  })
}