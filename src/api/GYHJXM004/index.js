import request from "@/utils/request";
let mock = false;

// 焊材汇总表列表
export function GYHJXM004_G01(params) {
  return request({
    url: "/project/weldMatSummary/GYHJXM004_G01_get",
    method: "get",
    params,
    mock,
  });
}


export function tableColumns(params) {
  return request({
    url: "/project/tableColumns",
    method: "get",
    params,
    mock:true,
  });
}

// 指定供应商获取列表
export function GYHJXM004_G02(params) {
  return request({
    url: "/project/weldMatSummary/GYHJXM004_G02_get",
    method: "get",
    params,
    mock,
  });
}


export function GYHJXM004_G03(data) {
  return request({
    url: "/project/weldMatSummary/GYHJXM004_G03_post",
    method: "post",
    data,
    mock,
  });
}

// 导出接口
export function GYHJXM004_G04(params) {
  return request({
    url: "/project/weldMatSummary/GYHJXM004_G04_post",
    method: 'post',
    data: params,
    responseType: 'blob'
  });
}



export function GYHJXM004_G05(params) {
  return request({
    url: "/project/weldMatSummary/GYHJXM004_G05_get",
    method: "get",
    params,
  });
}



export function GYHJXM004_G06(params) {
  return request({
    url: "/project/weldMatSummary/GYHJXM004_G06_get",
    method: "get",
    params,
  });
}


export function GYHJXM004_G07_post(data = {}) {
  return request({
    url: "/project/weldMatSummary/GYHJXM004_G07_post",
    method: "post",
    data,
    // mock,
  })
}

export function GYHJXM004_G08_post(data = {}) {
  return request({
    url: "/project/weldMatSummary/GYHJXM004_G08_post",
    method: "post",
    data,
    // mock,
  })
}




export function GYHJXM004_G09_post(data = {}) {
  return request({
    url: "/project/weldMatSummary/GYHJXM004_G09_post",
    method: "post",
    data,
    // mock,
  })
}




export function GYHJXM004_G10(params) {
  return request({
    url: "/project/weldMatSummary/GYHJXM004_G10_get",
    method: "get",
    params,
  });
}
