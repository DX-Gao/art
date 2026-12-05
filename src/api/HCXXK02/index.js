import request from "@/utils/request"

let mock = false

export function HCXXK_G01_get() {
  return request({
    url: "/project/HCXXK/HCXXK_G01_get",
    method: "get",
    mock,
  })
}

/**主表列表
 * */
export function HCXXK_G02_get(params) {
  return request({
    url: "/project/HCXXK/HCXXK_G02_get",
    method: "get",
    params,
    mock,
  })
}

/**根据mcld获取详情
 * */
export function HCXXK_G03_get(params) {
  return request({
    url: "/project/HCXXK/HCXXK_G03_get",
    method: "get",
    params,
    mock,
  })
}

/**保存
 * */
export function HCXXK_G04_post(data) {
  return request({
    url: "/project/HCXXK/HCXXK_G04_post",
    method: "post",
    data,
    mock,
  })
}

/**删除
 * */
export function HCXXK_G05_post(data) {
  return request({
    url: "/project/HCXXK/HCXXK_G05_post",
    method: "post",
    data,
    mock,
  })
}

/** 体系/标准字典 */
export function HCXXK_G07_get(params) {
  return request({
    url: "/project/HCXXK/HCXXK_G07_get",
    method: "get",
    params,
    mock,
  })
}

/** 类别/组别联动 */
export function HCXXK_G08_get(params) {
  return request({
    url: "/project/HCXXK/HCXXK_G08_get",
    method: "get",
    params,
    mock,
  })
}

/** 历史值下拉 */
export function HCXXK_G09_get(params) {
  return request({
    url: "/project/HCXXK/HCXXK_G09_get",
    method: "get",
    params,
    mock,
  })
}

/** 焊材类型字典 */
export function HCXXK_G10_get(params) {
  return request({
    url: "/project/HCXXK/HCXXK_G10_get",
    method: "get",
    params,
    mock,
  })
}

/** 主次计量单位字典 */
export function HCXXK_G11_get(params) {
  return request({
    url: "/project/HCXXK/HCXXK_G11_get",
    method: "get",
    params,
    mock,
  })
}

/** 牌号查重 */
export function HCXXK_G12_get(params) {
  return request({
    url: "/project/HCXXK/HCXXK_G12_get",
    method: "get",
    params,
    mock,
  })
}

/** 表头数据 */
export function HCXXK_G13_get() {
  return request({
    url: "/project/HCXXK/HCXXK_G13_get",
    method: "get",
    mock,
  })
}
