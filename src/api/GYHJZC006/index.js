import request from "@/utils/request"

let mock = false

//焊工列表
export function GYHJXM011_G01_Get(params) {
  return request({
    url: "/project/weldProcedure/GYHJXM011_G01_Get",
    method: "get",
    params,
    mock,
  })
}

//施焊记录列表
export function GYHJXM011_G02_Get(params) {
  return request({
    url: "/project/weldProcedure/GYHJXM011_G02_Get",
    method: "get",
    params,
    mock,
  })
}

// 施焊记录保存
export function GYHJXM011_G03_Post(data) {
  return request({
    url: "/project/weldProcedure/GYHJXM011_G03_Post",
    method: "post",
    data,
    mock,
  })
}
// 施焊记录日志
export function GYHJXM011_G04_Get(params) {
  return request({
    url: "/project/weldProcedure/GYHJXM011_G04_Get",
    method: "get",
    params,
    mock,
  })
}
// 表头数据
export function GYHJXM011_G09_Get(params) {
  return request({
    url: "/project/weldProcedure/GYHJXM011_G09_Get",
    method: "get",
    params,
    mock,
  })
}
