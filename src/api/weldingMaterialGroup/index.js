import request from "@/utils/request";

// 获取列表列
export function HcLb_G01_get(params) {
  return request({
    url: "/project/HcLb/HcLb_G01_get",
    method: "get",
    params: params,
  });
}

// 获取table数据
export function HcLb_G02_get(params) {
  return request({
    url: "/project/HcLb/HcLb_G02_get",
    method: "get",
    params: params,
  });
}


// 新增 / 修改（无 id 为新增，有 id 为修改）
export function HcLb_G03_post(data) {
  return request({
    url: "/project/HcLb/HcLb_G03_post",
    method: "post",
    data: data,
  });
}
// 删除
export function HcLb_G05_post(data) {
  return request({
    url: "/project/HcLb/HcLb_G05_post",
    method: "post",
    data: data,
  });
}


// 获取所有下拉框数据
export function HcLb_G06_get(params) {
  return request({
    url: "/project/HcLb/HcLb_G06_get",
    method: "get",
    params: params,
  });
}
