import request from "@/utils/request";

// 获取列表列
export function getColumnList(params) {
  return request({
    url: "/system/columnDefine/getColumnList",
    method: "get",
    params: params,
  });
}
// 调整列表列
export function saveColumnList(data) {
  return request({
    url: "/system/columnUserinfo/save",
    method: "post",
    data: data,
  });
}
// 高级查询 下拉框
export function getCondiNameList(params) {
  return request({
    url: "/system/columnUserQuery/getCondiName",
    method: "get",
    params: params,
  });
}
// 下拉框查询详情接口
export function getColumnCondi(params) {
  return request({
    url: "/system/columnUserQuery/getColumnCondi",
    method: "get",
    params: params,
  });
}
// 高级查询保存语句
export function saveColumnUserQuery(data) {
  return request({
    url: "/system/columnUserQuery/saveColumnUserQuery",
    method: "post",
    data: data,
  });
}
// 列表查询接口
export function getColumnTestList(data) {
  return request({
    url: "/system/customer/list",
    method: "get",
    params: data,
  });
}
// 删除接口
export function deleteData(data) {
  return request({
    url: "/system/customer/delete",
    method: "post",
    data: data,
  });
}
// 添加
export function addData(data) {
  return request({
    url: "/system/customer/add",
    method: "post",
    data: data,
  });
}
// 修改
export function updateData(data) {
  return request({
    url: "/system/customer/update",
    method: "post",
    data: data,
  });
}
// 获取下拉框数据
export function getSelectData(data) {
  return request({
    url: "/system/common/getSelectData",
    method: "get",
    params: data,
  });
}

export function getDictData(dictType) {
  return request({
    url: "/system/dict/data/type/" + dictType,
    method: "get",
  });
}

// 列表查询接口--新
export function getLowCodeSelectListQuery(data) {
  return request({
    url: "/system/lowCode/selectListQuery",
    method: "get",
    params: data,
  });
}

// 添加--新
export function addLowCodeData(data) {
  return request({
    url: "/system/lowCode/add",
    method: "post",
    data: data,
  });
}

// 修改--新
export function lowCodeUpdateData(data) {
  return request({
    url: "/system/lowCode/update",
    method: "post",
    data: data,
  });
}

// 删除接口--新
export function lowCodeDeleteData(data) {
  return request({
    url: "/system/lowCode/delete",
    method: "post",
    data: data,
  });
}

// 获取下拉框数据
export function getDictDataDictType(data) {
  return request({
    url: "/project/dictData/dictType",
    method: "get",
    params: data,
  });
}
