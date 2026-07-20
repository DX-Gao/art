import request from "@/utils/request";

let mock = false;

// demo api
export function getHcRequisition(params) {
  return request({
    url: "/hck/HCKYW001/HCKYW001_G01_get",
    method: "post",
    data:params,
    mock,
  });
}
//新增焊材申请
export function addHcRequisition(params) {
  return request({
    url: "/hck/HCKYW001/HCKYW001_G03_Post",
    method: "post",
    data: params,
    mock,
  });
}
//编辑焊材申请
export function editHcRequisition(params) {
  return request({
    url: "/hck/HCKYW001/HCKYW001_G02_Post",
    method: "post",
    data: params,
    mock,
  });
}
// 删除单条记录
// export function deleteRequisition(id) {
//   return request({
//     url: "/api/deleteHcRequisition",
//     method: "delete",
//     data: { ids: id }
//   });
// }

// 批量删除
export function batchDeleteRequisitions(ids) {
  return request({
    url: "/hck/HCKYW001/HCKYW001_G04_Post",
    method: "post",
    data: ids,
    mock,
  });
}


//修改状态
export function HCKYW001_G05_Post(params) {
  return request({
    url: "/hck/HCKYW001/HCKYW001_G05_Post",
    method: "post",
    data:params,
    mock,
  });
}
//焊材类型查询
export function HCKYW001_G07_Post(params) {
  return request({
    url: "/hck/HCKYW001/HCKYW001_G07_Post",
    method: "post",
    data:params,
  });
}
