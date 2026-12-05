import request from "@/utils/request";

let mock = false;

// demo api
export function getGxlUsers(params) {
  return request({
    url: "/hck/HCKYW002/HCKYW002_G01_get",
    method: "post",
    data:params,
    headers: {
      'Content-Type': 'application/json'
    },
    mock,
  });
}
// 获取出入库列表
export function getChuList(params) {
  return request({
    url: "/hck/HCKYW002/HCKYW002_G05_get",
    method: "post",
    data:params,
    mock,
  });
}
// 焊材库出入事务保存
export function HCKYW002_G02_Post(params) {
  return request({
    url: "/hck/HCKYW002/HCKYW002_G02_Post",
    method: "post",
    data:params,
    mock,
  });
}
// 根据焊材牌号查询产出要素描述~
export function HCKYW002_G06_get(params) {
  return request({
    url: "/hck/HCKYW002/HCKYW002_G06_get",
    method: "post",
    data:params,
    mock,
  });
}
// 一级库存管理获取指定令号
export function HCKYW002_G07_get(params) {
  return request({
    url: "/hck/HCKYW002/HCKYW002_G07_get",
    method: "post",
    data:params,
    mock,
  });
}
// 获取焊材信息
export function HCKYW009_G01_get(params) {
  return request({
    url: "/hck/HCKYW009/HCKYW009_G01_get",
    method: "post",
    data:params,
    mock,
  });
}
//获取仓库
export function HCKYW009_G02_get(params) {
  return request({
    url: "/hck/HCKYW009/HCKYW009_G02_get",
    method: "post",
    data:params,
  });
}
//获取货位
export function HCKYW009_G03_get(params) {
  return request({
    url: "/hck/HCKYW009/HCKYW009_G03_get",
    method: "post",
    data:params,
  });
}

//获取厂家
export function HCKYW001_G06_Get(params) {
  return request({
    url: "/hck/HCKYW001/HCKYW001_G06_Get",
    method: "get",
    params,
  });
}

//获取类型字典
export function HCKYW001_G07_Post(params) {
  return request({
    url: "/hck/HCKYW001/HCKYW001_G07_Post",
    method: "post",
    data:params,
  });
}


//获取下拉菜单
export function getWeldingMaterialOptions(params) {
  return request({
    url: "/api/getWeldingMaterialOptions",
    method: "get",
    params,
    mock,
  });
}
export function HCKYW001_G11_get(params) {
  return request({
    url: "/hck/HCKYW001/HCKYW001_G11_get",
    method: "post",
    data:params,
  });
}
//获取项目列表
export function HCKYW001_getProject(params) {
  return request({
    url: "/hck/HCKYW001/HCKYW001_getProject",
    method: "get",
    params,
  });
}
