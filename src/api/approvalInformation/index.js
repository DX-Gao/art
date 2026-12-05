import request from "./request";

// 获取列表列
export function getColumnList(params) {
  return request({
    url: "/project/Splc/Splc_G01_get",
    method: "get",
    params: params,
  });
}


// 获取当前table数据
export function Splc_G02_get(params) {
  return request({
    url: "/project/Splc/Splc_G02_get",
    method: "get",
    params: params,
  });
}


// 数据保存 可多行保存修改哪几行就绑定哪几行
export function Splc_G03_post(data) {
  return request({
    url: "/project/Splc/Splc_G03_post",
    method: "post",
    data: data,
  });
}


// 删除选中行
export function Splc_G04_get(params) {
  return request({
    url: "/project/Splc/Splc_G04_get",
    method: "get",
    params: params,
  });
}


// 获取下拉框数据
export function Splc_G05_post(data) {
  return request({
    url: "/project/Splc/Splc_G05_post",
    method: "post",
    data: data,
  });
}

