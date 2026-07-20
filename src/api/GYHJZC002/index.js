import request from "@/utils/request"

// get wps list
export function WPS_G01_POST(params) {
  return request({
    url: "/project/WPS/WPS_G01_post",
    method: "post",
    data: params,
  })
}
// 获取详情
export function WPS_G02_get(params) {
  return request({
    url: "/project/WPS/WPS_G02_get",
    method: "get",
    params,
  })
}

// 保存
export function WPS_G03_post(params) {
  return request({
    url: "/project/WPS/WPS_G03_post",
    method: "post",
    data: params,
  })
}
// 提交审批
export function WPS_G05_post(params) {
  return request({
    url: "/project/WPS/WPS_G05_post",
    method: "post",
    data: params,
  })
}
// 审批
export function WPS_G06_post(params) {
  return request({
    url: "/project/WPS/WPS_G06_post",
    method: "post",
    data: params,
  })
}
// 升级
export function WPS_G07_post(params) {
  return request({
    url: "/project/WPS/WPS_G07_post",
    method: "post",
    data: params,
  })
}
// 删除
export function WPS_G04_post(params) {
  return request({
    url: "/project/WPS/WPS_G04_post",
    method: "get",
    params,
  })
}

// 导入
export function WPS_G08_post(params) {
  return request({
    url: "/project/WPS/WPS_G08_post",
    method: "post",
    data: params,
  })
}

// wps下拉数据
export function WPS_G10_get(params) {
  return request({
    url: "/project/WPS/WPS_G10_get",
    method: "get",
    params,
  })
}

// wps气体和填充金属下拉数据
export function WPS_G11_get(params) {
  return request({
    url: "/project/WPS/WPS_G11_get",
    method: "get",
    params,
  })
}

export function WPS_G09_get(params) {
  return request({
    url: "/project/WPS/WPS_G09_get",
    method: "get",
    params: params,
  })
}

export function WPS_G12_get(params) {
  return request({
    url: "/project/WPS/WPS_G12_get",
    method: "get",
    params: params,
  })
}

export function WPS_G13_get(params) {
  return request({
    url: "/project/WPS/WPS_G13_get",
    method: "get",
    params: params,
  })
}

export function WPS_G15_get(params) {
  return request({
    url: "/project/WPS/WPS_G15_get",
    method: "get",
    params: params,
  })
}

/**
 * 上传wps文件
 * */
export function WPS_G16_get(params) {
  return request({
    url: "/project/WPS/WPS_G16_get",
    method: "get",
    params: params,
  })
}
