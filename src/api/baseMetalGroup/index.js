import request from "@/utils/request";

// 获取列表列
export function McZb_G01_get(params) {
  return request({
    url: "/project/McZb/McZb_G01_get",
    method: "get",
    params: params,
  });
}

// 获取table数据
export function McZb_G02_get(params) {
  return request({
    url: "/project/McZb/McZb_G02_get",
    method: "get",
    params: params,
  });
}


// 新增 / 修改（无 id 为新增，有 id 为修改）
export function McZb_G03_post(data) {
  return request({
    url: "/project/McZb/McZb_G03_post",
    method: "post",
    data: data,
  });
}
// 删除
export function McZb_G05_delete(data) {
  return request({
    url: "/project/McZb/McZb_G05_post",
    method: "post",
    data: data,
  });
}


// 获取所有下拉框数据
export function McZb_G06_get(params) {
  return request({
    url: "/project/McZb/McZb_G06_get",
    method: "get",
    params: params,
  });
}
