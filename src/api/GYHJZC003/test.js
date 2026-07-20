import request from "@/utils/request"

let mock = true

//获取焊接方法下拉列表
export function Test_G13_get(params) {
  return request({
    url: "/project/Test/Test_G13_get",
    method: "GET",
    params,
  })
}
//获取焊接方法下拉列表
export function Test_G12_get(params) {
  return request({
    url: "/project/Test/Test_G12_get",
    method: "GET",
    params,
  })
}
//获取接头形式下拉列表
export function Test_G11_get(params) {
  return request({
    url: "/project/Test/Test_G11_get",
    method: "GET",
    params,
  })
}
//获取母材类型下拉列表
export function Test_G10_get(params) {
  return request({
    url: "/project/Test/Test_G10_get",
    method: "GET",
    params,
  })
}
//获取列表
export function Test_G02_post(params) {
  return request({
    url: "/project/Test/Test_G02_post",
    method: "post",
    data: params,
  })
}
//获取详情
export function Test_G03_get(params) {
  return request({
    url: "/project/Test/Test_G03_get",
    method: "get",
    params,
  })
}
//保存考试项

export function Test_G04_post(params) {
  return request({
    url: "/project/Test/Test_G04_post",
    method: "post",
    data: params,
  })
}
//获取下拉列表
export function Test_G01_post(params) {
  return request({
    url: "/project/Test/Test_G01_post",
    method: "post",
    data: params,
  })
}
//删除
export function Test_G06_get(params) {
  return request({
    url: "/project/Test/Test_G06_get",
    method: "get",
    params,
  })
}

// get TSG List
export function getTsgList(params) {
  return request({
    url: "/api/getTsgList",
    method: "get",
    params,
    mock,
  })
}
//删除 TSG 列表
export function deleteTsgRows(tsgId) {
  return request({
    url: "/api/deleteTsgRows",
    method: "delete",
    params: {
      tsgId,
    },
    mock,
  })
}
//新增TSG
export function addTsg(data) {
  return request({
    url: "/api/addTsg",
    method: "post",
    data,
    mock,
  })
}
//更新TSG
export function updateTsg(data) {
  return request({
    url: "/api/updateTsg",
    method: "post",
    data,
    mock,
  })
}
//获取TSG筛选分类
export function getTsgCategoryList(params) {
  return request({
    url: "/api/getTsgCategoryList",
    method: "get",
    params,
    mock,
  })
}

// 获取TSG筛选下拉数据（包含 weldingMethod/basematerialType 等）
export function getTsgClassification(params = {}) {
  return request({
    url: "/api/getTsgClassification",
    method: "get",
    params,
    mock,
  })
}

/*焊工资质项*/
export function WelderQual_G01_post(params = {}) {
  return request({
    url: "/project/WelderQual/WelderQual_G01_post",
    method: "post",
    data: params,
  })
}
// demo api
export function getGxlUsers(params) {
  return request({
    url: "/api/getGxlUsers",
    method: "get",
    params,
    mock,
  })
}

// get node list
export function getNodeList(params) {
  return request({
    url: "/api/getNodeList",
    method: "get",
    params,
    mock,
  })
}

// get hfNo undetermined items
export function getHfNoUnTags() {
  return request({
    url: "/api/getHfNoUnTags",
    method: "get",
    mock,
  })
}

// get base material options
export function getBaseMaterialOptions(params = {}) {
  return request({
    url: "/api/getBaseMaterialOptions",
    method: "get",
    params,
    mock,
  })
}

// get weld method options
export function getWeldMethodOptions() {
  return request({
    url: "/api/getWeldMethodOptions",
    method: "get",
    mock,
  })
}

// delete node rows
export function deleteNodeRows(ids) {
  return request({
    url: "/api/deleteNodeRows",
    method: "delete",
    params: {
      ids,
    },
    mock,
  })
}

// update node row
export function updateNodeRow(data) {
  return request({
    url: "/api/updateNodeRow",
    method: "post",
    data,
    mock,
  })
}

// save node list
export function saveNodeList(data) {
  return request({
    url: "/api/saveNodeList",
    method: "post",
    data,
    mock,
  })
}

// 获取焊接材料待选项
export function getWeldMaterialOptions(params = {}) {
  return request({
    url: "/api/getWeldMaterialOptions",
    method: "get",
    params,
    mock,
  })
}

// 获取无损检测要求待选项
export function getNdtReqOptions(params = {}) {
  return request({
    url: "/api/getNdtReqOptions",
    method: "get",
    params,
    mock,
  })
}



// 获取无损检测要求待选项
export function Test_G09_get(params) {
  return request({
    url: "/project/Test/Test_G09_get",
    method: "get",
    params,
  })
}