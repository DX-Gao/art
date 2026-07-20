// 顶部菜单配置
export const BREADCRUMB_LIST = [
  { name: "全部", value: "0" },
  { name: "进行中", value: "1" },
  { name: "历史", value: "2" },
]
// 项目状态配置
export const XM_STATUS_OPTIONS = [
  { name: "未开始", value: "1" },
  { name: "进行中", value: "2" },
  { name: "结项", value: "3" },
  { name: "关闭", value: "4" },
]

// 上传相关配置
export const UPLOAD_CONFIG = {
  fileTypes: ".doc,.docx,.pdf,.xls,.xlsx,.jpg,.png",
  maxFileCount: 5,
  importFileTypes: ".xlsx, .xls",
  importMaxFileCount: 1,
}

// 表单校验规则
export const FORM_RULES = {
  xmNo: [
    { required: true, message: "不能为空", trigger: "blur" },
    { max: 20, message: "长度不可大于20", trigger: "blur" },
  ],
  xmName: [{ required: true, message: "不能为空", trigger: "change" }],
  khName: [{ required: true, message: "不能为空", trigger: "change" }],
  xmSTime: [{ required: true, message: "不能为空", trigger: "change" }],
  xmETime: [{ required: true, message: "不能为空", trigger: "change" }],
  xmSubmitTime: [{ required: true, message: "不能为空", trigger: "change" }],
}
