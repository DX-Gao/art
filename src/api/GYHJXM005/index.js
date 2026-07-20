import request from "@/utils/request";
let mock = true;

// columns 查询
export function GYHJXM005_columns(params) {
  return request({
    url: "/api/GYHJXM005_columns",
    method: "get",
    params,
    mock,
  });
}


export function GYHJXM005_G01(params) {
  return request({
    url: "/api/GYHJXM005_G01_get",
    method: "get",
    params,
    mock,
  });
}




// 导出封面接口
export function GYHJXM005_G02(params) {
  return request({
    url: "/project/GYHJXM005_G02_post",
    method: 'post',
    data: params,
    responseType: 'blob'
  });
}
