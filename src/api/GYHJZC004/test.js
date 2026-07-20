import request from "@/utils/request";

let mock = true;

//获取PED列表
export function getPedList(params) {
  return request({
    url: "/api/getPedList",
    method: "get",
    params,
    mock,
  });
}
//删除PED列表
export function deletePedRows(tsgId) {
  return request({
    url: "/api/deletePedRows",
    method: "delete",
    params: {
      tsgId,
    },
    mock,
  });
}

//新增PED
export function addPed(data) {
  return request({
    url: "/api/addPed",
    method: "post",
    data,
    mock,
  });
}
//更新PED
export function updatePed(data) {
  return request({
    url: "/api/updatePed",
    method: "post",
    data,
    mock,
  });
}