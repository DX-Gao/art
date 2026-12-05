import request from "@/utils/request"

let mock = false

export function MCXXK_G01_get() {
  return request({
    url: "/project/MCXXK/MCXXK_G01_get",
    method: "get",
    mock,
  })
}

/**主表列表
 * */
export function MCXXK_G02_get(params) {
  return request({
    url: "/project/MCXXK/MCXXK_G02_get",
    method: "get",
    params,
    mock,
  })
}

/**根据mcld获取详情
 * */
export function MCXXK_G03_get(params) {
  return request({
    url: "/project/MCXXK/MCXXK_G03_get",
    method: "get",
    params,
    mock,
  })
}

/**保存
 * */
export function MCXXK_G04_post(data) {
  return request({
    url: "/project/MCXXK/MCXXK_G04_post",
    method: "post",
    data,
    mock,
  })
}

/**删除
 * */
export function MCXXK_G05_post(data) {
  return request({
    url: "/project/MCXXK/MCXXK_G05_post",
    method: "post",
    data,
    mock,
  })
}

/** 新增母材前校验牌号是否已经存在。 */
export function MCXXK_G06_get(params) {
  return request({
    url: "/project/MCXXK/MCXXK_G06_get",
    method: "get",
    params,
    mock,
  })
}

/** 体系/标准字典 */
export function MCXXK_G07_get(params) {
  return request({
    url: "/project/MCXXK/MCXXK_G07_get",
    method: "get",
    params,
    mock,
  })
}

/** 类别/组别联动 */
export function MCXXK_G08_get(params) {
  return request({
    url: "/project/MCXXK/MCXXK_G08_get",
    method: "get",
    params,
    mock,
  })
}

/** 历史值下拉 */
export function MCXXK_G09_get(params) {
  return request({
    url: "/project/MCXXK/MCXXK_G09_get",
    method: "get",
    params,
    mock,
  })
}

/** 牌号查重 */
export function MCXXK_G10_get(params) {
  return request({
    url: "/project/MCXXK/MCXXK_G10_get",
    method: "get",
    params,
    mock,
  })
}

/** 表头数据 */
export function MCXXK_G13_get() {
  return request({
    url: "/project/MCXXK/MCXXK_G13_get",
    method: "get",
    mock,
  })
}
