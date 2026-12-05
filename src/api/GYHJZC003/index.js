import request from "@/utils/request"
import { weldingMaterial, addWeldingRecord } from "./mockData.js"
export let dataFlag = 0 // 0: 模拟数据 1: 真实数据
/*焊工资质项*/
export function WelderQual_G01_post(params = {}) {
  return request({
    url: "/project/WelderQual/WelderQual_G01_post",
    method: "post",
    data: params,
  })
}
/*根据姓名，钢印号获取焊工信息*/
export function WelderQual_G02_get(params = {}) {
  return request({
    url: "/project/WelderQual/WelderQual_G02_get",
    method: "get",
    params,
  })
}
/*保存*/
export function WelderQual_G03_save(params = {}) {
  return request({
    url: "/project/WelderQual/WelderQual_G03_save",
    method: "post",
    data: params,
  })
}
/*删除*/
export function WelderQual_G04_delete(params = {}) {
  return request({
    url: "/project/WelderQual/WelderQual_G04_delete",
    method: "post",
    data: params,
  })
}
/*焊工资质一览表获取*/
export function WelderQual_G07_get(data = {}) {
  return request({
    url: "/project/WelderQual/WelderQual_G07_post",
    method: "post",
    data,
  })
}
/*保存导入模板中导入的焊工信息 */
export function WelderQual_G06_post(params = {}) {
  return request({
    url: "/project/WelderQual/WelderQual_G06_post",
    method: "post",
    data: params,
  })
}
// 用户头像上传
export function upload(data) {
  return request({
    url: "/common/upload",
    method: "post",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    data: data,
  })
}
/*焊工资质一获取标准下拉*/
export function WelderQual_G10_get(params = {}) {
  return request({
    url: "/project/WelderQual/WelderQual_G10_get",
    method: "get",
    params,
  })
}
/*焊工资质一获取证书项下拉*/
export function WelderQual_G11_get(params = {}) {
  return request({
    url: "/project/WelderQual/WelderQual_G11_get",
    method: "get",
    params,
  })
}
export function WelderQual_G12_get(params = {}) {
  return request({
    url: "/project/WelderQual/WelderQual_G12_get",
    method: "get",
    params,
  })
}

export function WelderQual_G09_get(params = {}) {
  return request({
    url: "/project/WelderQual/WelderQual_G09_get",
    method: "get",
    params,
  })
}


export function WelderQual_G13_get(params = {}) {
  return request({
    url: "/project/WelderQual/WelderQual_G13_get",
    method: "get",
    params,
  })
}


// 导出接口
export function WelderQual_G05_export(params) {
  return request({
    url: "/project/WelderQual/WelderQual_G05_export",
    method: 'post',
    data: params,
    responseType: 'blob'
  });
}




/*
// 1.TSG
export function GYHJZC003_G01_get(query) {
    if (dataFlag == 0) {
        return {
        code: 200,
        data: weldingMaterial,
        msg: "查询成功",
        };
    } else {
        return request({
            url: "/api/GYHJZC003_G01_get",
            method: "get",
            params: query,
        });
    }
}

//新增
export function GYHJZC003_G01_post(query) {
    if (dataFlag == 0) {
        return {
            code: 200,
            data: addWeldingRecord,
            msg: "操作成功",
        };
    } else {
        return request({
            url: "/api/GYHJZC003_G01_post",
            method: "post",
            params: query,
        });
    }
}



export function SCHJYW002_G08_delete(id) {
    if (dataFlag == 0) {
        return {
            code: 200,
            data: true,
            msg: "操作成功",
        };
    } else {
        return request({
            url: '/SCHJYW002_G08_delete/' + id,
            method: 'delete'
        });
    }
}
*/
