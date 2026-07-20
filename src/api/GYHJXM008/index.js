import request from "@/utils/request";
let mock = false;

// 接头数据列表
export function GYHJXM008_G01(params) {
  return request({
    url: "/project/weldTask/GYHJXM008_G01_get",
    method: "get",
    params,
    mock,
  });
}

// 焊接任务
export function GYHJXM008_G02(data) {
  return request({
    url: "/project/weldTask/GYHJXM008_G02_post",
    method: "post",
    data,
    mock,
  });
}


export function GYHJXM008_G09_get(params) {
  return request({
    url: "/project/weldTask/GYHJXM008_G09_get",
    method: "get",
    params,

  });
}


