import request from "@/utils/request"


// get wps list
export function PQR_G01_post(params) {
  return request({
    url: "/project/PQR/PQR_G01_post",
    method: "post",
    data:params,
  })
}
//保存
export function PQR_G02_post(params) {
  return request({
    url: "/project/PQR/PQR_G02_post",
    method: "post",
    data:params,
  })
}
//删除
export function PQR_G03_post(params) {
  return request({
    url: "/project/PQR/PQR_G03_post",
    method: "post",
    data:params,
  })
}
//导出
export function PQR_G04_post(params) {
  return request({
    url: "/project/PQR/PQR_G04_post",
    method: "post",
    data:params,
    responseType: 'blob'
  })
}


export function PQR_G05_get(params) {
  return request({
    url: "/project/PQR/PQR_G05_get",
    method: "get",
    params,
  })
}

export function PQR_G06_get(params) {
  return request({
    url: "/project/PQR/PQR_G06_get",
    method: "get",
    params,
  })
}


export function PQR_G07_post(data) {
  return request({
          url: '/project/PQR/PQR_G07_post',
          method: 'post',
          data: data,
          headers: {
              'Content-Type': 'multipart/form-data'
          }
      })
}

//导出
export function PQR_G09_get(params) {
  return request({
    url: "/project/PQR/PQR_G09_get",
    method: "get",
    params:params,
  })
}
