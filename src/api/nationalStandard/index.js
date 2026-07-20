import request from "@/utils/request";

/**
 * 获取字段提示信息
 * @param {Object} params - 查询参数
 * @param {string} params.moduleName - 模块名称
 * @param {string} params.fieldName - 字段名称
 * @returns {Promise}
 */
export function getFieldTipInfo(params) {
  return request({
    url: "/project/vdTcPrBasicinfo/getFieldTipInfo",
    method: "get",
    params,
  });
}

/**
 * 保存字段提示信息列表
 * @param {Object} data - 保存数据
 * @param {string} data.moduleName - 模块名称
 * @param {string} data.fieldName - 字段名称
 * @param {string} data.tipContent - 提示内容
 * @returns {Promise}
 */
export function saveFieldTipInfoList(data) {
  return request({
    url: "/project/vdTcPrBasicinfo/saveFieldTipInfoList",
    method: "post",
    data,
  });
}
