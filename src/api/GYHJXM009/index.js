import request from "@/utils/request"
let mock = false

// NCR管理列表
export function GYHJXM009_G01_get(params) {
  return request({
    url: "/project/nondestructive/GYHJXM009_G01_get",
    method: "get",
    params,
    mock,
  })
}

// 获取表数据
export function GYHJXM009_G02_get(params) {
  return request({
    url: "/project/nondestructive/GYHJXM009_G02_get",
    method: "get",
    params,
    mock,
  })
}

// 保存NCR 表单（无损的返修单）
export function GYHJXM009_G03_post(data) {
  return request({
    url: "/project/nondestructive/GYHJXM009_G03_post",
    method: "post",
    data,
    mock,
  })
}
// 提交NCR 表单（无损的返修单）
export function GYHJXM009_G04_post(data) {
  return request({
    url: "/project/nondestructive/GYHJXM009_G04_post",
    method: "post",
    data,
    mock,
  })
}
// 取消提交NCR 表单（无损的返修单）
export function GYHJXM009_G05_post(data) {
  return request({
    url: "/project/nondestructive/GYHJXM009_G05_post",
    method: "post",
    data,
    mock,
  })
}

// 获取ncr表单详情
export function GYHJXM009_G06_get(params) {
  return request({
    url: "/project/nondestructive/GYHJXM009_G06_get",
    method: "get",
    params,
    mock,
  })
}

// 保存NCR 表单（过程的联络单）
export function GYHJXM009_G07_post(data) {
  return request({
    url: "/project/nondestructive/GYHJXM009_G07_post",
    method: "post",
    data,
    mock,
  })
}
// 提交NCR 表单（过程的联络单）
export function GYHJXM009_G08_post(data) {
  return request({
    url: "/project/nondestructive/GYHJXM009_G08_post",
    method: "post",
    data,
    mock,
  })
}
// 取消提交NCR 表单（过程的联络单）
export function GYHJXM009_G09_post(data) {
  return request({
    url: "/project/nondestructive/GYHJXM009_G09_post",
    method: "post",
    data,
    mock,
  })
}

// 日志
export function GYHJXM009_G10_get(params) {
  return request({
    url: "/project/nondestructive/GYHJXM009_G10_get",
    method: "GET",
    params,
    mock,
  })
}

// 获取返工WPS数据
export function GYHJXM009_G11_get(params) {
  return request({
    url: "/project/nondestructive/GYHJXM009_G11_get",
    method: "GET",
    params,
    mock,
  })
}

// 获取片号、焊接方法下拉数据
export function GYHJXM009_G12_get(params) {
  return request({
    url: "/project/nondestructive/GYHJXM009_G12_get",
    method: "GET",
    params,
    mock,
  })
}
