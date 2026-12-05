import request from "@/utils/request"

let mock = false

// get node list
export function getNodeList(params) {
  return request({
    url: "/project/processList/GYHJXM013_G01_get",
    method: "get",
    params,
    mock,
  })
}

// get hfNo undetermined items
export function getHfNoUnTags(params) {
  return request({
    url: "/project/processList/GYHJXM013_G11_get",
    method: "get",
    params,
    mock,
  })
}

// get base material options
export function getBaseMaterialOptions(params = {}) {
  return request({
    url: "/project/processList/GYHJXM013_G12_get",
    method: "get",
    params,
    mock,
  })
}

// 获取焊接方法待选项。
export function getWeldMethodOptions(params) {
  return request({
    url: "/project/processList/GYHJXM013_G13_get",
    method: "get",
    params,
    mock,
  })
}

// get wps classify options
export function getWpsClassifyOptions() {
  return request({
    url: "/project/processList/GYHJXM013_G17_get",
    method: "get",
    mock,
  })
}

// delete node rows
export function deleteNodeRows(data) {
  return request({
    url: "/project/processList/GYHJXM013_G02_post",
    method: "post",
    data,
    mock,
    headers: {
      repeatSubmit: false,
    },
  })
}

// update node row
export function updateNodeRow(data) {
  return request({
    url: "/project/processList/GYHJXM013_G10_post",
    method: "post",
    data,
    mock,
  })
}

// save node list
export function saveNodeList(data) {
  return request({
    url: "/project/processList/GYHJXM013_G03_post",
    method: "post",
    data,
    mock,
  })
}

export function submitNodeVersionStatus(data) {
  return request({
    url: "/project/processList/GYHJXM013_G04_post",
    method: "post",
    data,
    mock,
  })
}

export function reviewNodeVersionStatus(data) {
  return request({
    url: "/project/processList/GYHJXM013_G05_post",
    method: "post",
    data,
    mock,
  })
}

export function approveNodeVersionStatus(data) {
  return request({
    url: "/project/processList/GYHJXM013_G06_post",
    method: "post",
    data,
    mock,
  })
}

export function rejectNodeVersionStatus(data) {
  return request({
    url: "/project/processList/GYHJXM013_G07_post",
    method: "post",
    data,
    mock,
  })
}

// 填入工艺规程到接头行。
export function fillWpsToNodeRow(data) {
  return request({
    url: "/project/processList/GYHJXM013_G08_post",
    method: "post",
    data,
    mock,
  })
}

// 将资质项填入指定接头行的推荐焊工资格
export function fillRecWpqToNodeRow(data) {
  return request({
    url: "/project/processList/GYHJXM013_G09_post",
    method: "post",
    data,
    mock,
  })
}

// get weld material options
// 获取焊接材料待选项。
export function getWeldMaterialOptions(params) {
  return request({
    url: "/project/processList/GYHJXM013_G14_get",
    method: "get",
    params,
    mock,
  })
}

// get ndt req options
export function getNdtReqOptions(params = {}) {
  return request({
    url: "/project/processList/GYHJXM013_G15_get",
    method: "get",
    params,
    mock,
  })
}

// get my qwerty
export function getmyQwerty(params = {}) {
  return request({
    url: "/myQwerty",
    method: "get",
    params,
    mock,
  })
}

// get wps smart list
export function getWpsList(params) {
  return request({
    url: "/project/processList/GYHJXM013_G16_get",
    method: "get",
    params,
    mock,
  })
}

// get quota form options
export function getQuotaFormOptions() {
  return request({
    url: "/project/processList/GYHJXM013_G18_get",
    method: "get",
    mock,
  })
}

export function getQuotaComputeOptions(params = {}) {
  return request({
    url: "/project/processList/GYHJXM013_G19_get",
    method: "get",
    params,
    mock,
  })
}

// get quota list
export function getQuotaList(data = {}) {
  return request({
    url: "/project/processList/GYHJXM013_G20_post",
    method: "post",
    data,
    // mock,
  })
}

// get quota result list
export function getQuotaResultList(params = {}) {
  return request({
    url: "/project/processList/GYHJXM013_G21_get",
    method: "get",
    params,
    mock,
  })
}

export function GYHJXM013_G22_get(params = {}) {
  return request({
    url: "/project/processList/GYHJXM013_G22_get",
    method: "get",
    params,
    // mock,
  })
}

export function calculateQuotaResult(data) {
  return request({
    url: "/project/processList/GYHJXM013_G22_post",
    method: "post",
    data,
    mock,
  })
}

export function saveQuotaResult(data) {
  return request({
    url: "/project/processList/GYHJXM013_G23_post",
    method: "post",
    data,
    mock,
  })
}

export function getQuotaWelderList(params = {}) {
  return request({
    url: "/project/processList/GYHJXM013_G24_get",
    method: "get",
    params,
    mock,
  })
}

export function getQuotaComputeImage(params = {}) {
  return request({
    url: "/project/processList/GYHJXM013_G25_get",
    method: "get",
    params,
    mock,
  })
}

// remove wps from node row
export function removeWpsFromNodeRow(data) {
  return request({
    url: "/project/processList/GYHJXM013_G26_post",
    method: "post",
    data,
    mock,
  })
}

// upgrade node version major number
export function upgradeNodeVersionStatus(data) {
  return request({
    url: "/project/processList/GYHJXM013_G27_post",
    method: "post",
    data,
    mock,
  })
}

// 获取用户权限
export function getUserPermission(params) {
  return request({
    url: "/project/processList/GYHJXM013_G28_get",
    method: "get",
    params,
    mock,
  })
}

// 保存计算结果
export function saveComputedRes(data) {
  return request({
    url: "/project/processList/GYHJXM013_G29_post",
    method: "post",
    data,
    mock,
  })
}

// 获取wps下拉选项
export function getWpsOptions(params) {
  return request({
    url: "/project/processList/GYHJXM013_G30_get",
    method: "get",
    params,
    mock,
  })
}

// 获取焊接位置下拉选项
export function getHJPositionOptions(params) {
  return request({
    url: "/project/processList/GYHJXM013_G31_get",
    method: "get",
    params,
    mock,
  })
}
// 获取焊接位置下拉选项
export function GYHJXM013_G34_get(params) {
  return request({
    url: "/project/processList/GYHJXM013_G34_get",
    method: "get",
    params,
    mock,
  })
}

export function GYHJXM013_G35_post(data) {
  return request({
    url: "/project/processList/GYHJXM013_G35_post",
    method: "post",
    data,
    // mock,
  })
}

// 获取节点细节图
export function GYHJXM013_G32_post(data) {
  return request({
    url: "/project/processList/GYHJXM013_G32_post",
    method: "post",
    data,
    mock,
  })
}

// columns(table列)
export function columnsList(data) {
  return request({
    url: "/project/processList/GYHJXM013_G09_get",
    method: "get",
    data,
  })
}

// get hfNo undetermined items
export function getHfAllTags(params) {
  return request({
    url: "/project/processList/GYHJXM013_G10_get",
    method: "get",
    params,
    mock,
  })
}

// get hfNo undetermined items
export function GYHJXM013_G17_get(params) {
  return request({
    url: "/project/processList/GYHJXM013_G17_get",
    method: "get",
    params,
    mock,
  })
}

export function GYHJXM013_G18_get(params) {
  return request({
    url: "/project/processList/GYHJXM013_G18_get",
    method: "get",
    params,
    mock,
  })
}

export function GYHJXM013_G19_get(params) {
  return request({
    url: "/project/processList/GYHJXM013_G19_get",
    method: "get",
    params,
    mock,
  })
}

export function GYHJXM013_G33_get(data) {
  return request({
    url: "/project/processList/GYHJXM013_G33_get",
    method: "post",
    data,
    headers: {
      repeatSubmit: false,
    },
  })
}

export function GYHJXM013_G36_post(data) {
  return request({
    url: "/project/processList/GYHJXM013_G36_post",
    method: "post",
    data,
  })
}

// 删除待选焊缝编号
export function GYHJXM013_G37_post(data) {
  return request({
    url: "/project/processList/GYHJXM013_G37_post",
    method: "post",
    data,
  })
}

// 按项目令号导出节点清单 Excel 文件流。
export function GYHJXM013_G40_post(data) {
  return request({
    url: "/project/processList/GYHJXM013_G40_post",
    method: "post",
    data,
    responseType: "blob",
  })
}

// 按项目令号导出美标节点清单 Excel 文件流。
export function GYHJXM013_G41_post(data) {
  return request({
    url: "/project/processList/GYHJXM013_G41_post",
    method: "post",
    data,
    responseType: "blob",
  })
}
