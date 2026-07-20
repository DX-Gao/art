// 焊材数据
export let weldingMaterial = [
  {
    id: 1,
    examinationItem: "焊接方法-母材类型", // 考试项
    classIfication: "TSG", // 分类
    examinationStandards: "TSG Z6002", // 考试标准
    weldingMethod: "GTAW", // 焊接方法
    basematerialType: "T", // 母材类型
    connectionType: "G", //接头型式
    metalmaterialCode: "W01", //金属材料代号
    specimenPosition: "1G", //试件位置
    weldmetalThickness: 10, //接头金属厚度
    outerDiameter: 8, //外径
    fillermetalcategoryCode: '文本内容展示', //填料金属类别代号
    processRequirements: '焊接工艺操作要求', //焊接工艺操作要求
  },
   {
    id: 2,
    examinationItem: "焊接方法111", // 考试项
    classIfication: "TSG", // 分类
    examinationStandards: "TSG Z6002", // 考试标准
    weldingMethod: "GTAW", // 焊接方法
    basematerialType: "T", // 母材类型
    connectionType: "G", //接头型式
    metalmaterialCode: "W01", //金属材料代号
    specimenPosition: "1G", //试件位置
    weldmetalThickness: 10, //接头金属厚度
    outerDiameter: 8, //外径
    fillermetalcategoryCode: '文本内容展示', //填料金属类别代号
    processRequirements: '焊接工艺操作要求', //焊接工艺操作要求
  },
  {
    id: 3,
    // 考试项字段由 index.vue submit 时重新拼接；这里给一个可读的默认值即可
    examinationItem: "GTAW-T-G-P1-D200-F1-t12-1G-WB-WG", // 考试项
    classIfication: "CCS", // 分类
    examinationStandards: "V1.01.001版本在CCS 2025", // 考试标准
    weldingMethod: "GTAW", // 焊接方法
    basematerialType: "T(管管)", // 母材类型
    connectionType: "A", //接头型式
    basematerialGroup:'W01', //母材组别
    specimenPosition: "1G", //试件位置
    weldmetalThickness: 12, //接头金属厚度
    outerDiameter: 200, //管径
    fillermetalType: "WB", //填料金属类别
  },
  {
    id: 4,
    // 考试项字段由 index.vue submit 时重新拼接；这里给一个可读的默认值即可
    examinationItem: "GTAW-T", // 考试项
    classIfication: "CCS", // 分类
    examinationStandards: "V1.01.001版本在CCS 2025", // 考试标准
    weldingMethod: "GTAW", // 焊接方法
    basematerialType: "T(管管)", // 母材类型
    connectionType: "A", //接头型式
    basematerialGroup:'W01', //母材组别
    specimenPosition: "1G", //试件位置
    weldmetalThickness: 12, //接头金属厚度
    outerDiameter: 200, //管径
    fillermetalType: "WB", //填料金属类别
  },
  {
    id: 5,
    // 考试项字段由 index.vue submit 时重新拼接；这里给一个可读的默认值即可
    examinationItem: "GTAW-T-100", // 考试项
    classIfication: "CCS", // 分类
    examinationStandards: "V1.01.001版本在CCS 2025", // 考试标准
    weldingMethod: "GTAW", // 焊接方法
    basematerialType: "T(管管)", // 母材类型
    connectionType: "A", //接头型式
    basematerialGroup:'W01', //母材组别
    specimenPosition: "1G", //试件位置
    weldmetalThickness: 12, //接头金属厚度
    outerDiameter: 200, //管径
    fillermetalType: "WB", //填料金属类别
  },
  {
    id: 6,
    examinationItem: "ASME IX GTAW-T-G-P1-D200-F1-t12-1G-WB-WG", // 考试项
    classIfication: "ASME", // 分类
    examinationStandards: "ASME IX 2025", // 考试标准
    weldingMethod: "GTAW", // 焊接方法
    basematerialType: "T", // 母材类型
    connectionType: "G", // 接头型式
    metalCategoryCode: "P1", // 母材组别
    outerDiameter: "200", // 外径
    weldMetalCode: "F1", // 接头金属类别代号
    weldmetalThickness: "12", // 接头金属厚度
    specimenPositionCode: "1G", // 试件位置
    padCode: "WB", // 衬垫
    gasCode: "WG", // 保护气体
    singleMultiCode: "", // 单多道
    applicationScope: "", // 应用范围
    overlayType: "", // 堆焊类型
    baseMetalThickness: "", // 母材厚度
    overlayThickness: "", // 堆焊厚度
    holeBridgeSize: "", // 孔桥尺寸
    grooveDepth: "", // 坡口深度
    grooveAngle: "", // 坡口角度
    jointStructure: "", // 接头结构
    tubeDiameter: "", // 管径
    tubeThickness: "", // 管子厚度
    presetMetal: "", // 预置金属
    currentValue: "", // 电流
    b31List: '[{"method":"GTAW","basematerialType":"T","connectionType":"G","basematerialGroup":"P1","outerDiameter":200,"fillermetalCategory":"F1","weldmetalThickness":12,"specimenPosition":"1G","pad":true,"backingGas":true}]',
    b32List: "[]",
    b33List: "[]",
  },
]
//新增数据
export let addWeldingRecord = [
  {
    id: 2,
    examinationItem: "焊接方法-母材类型111", // 考试项
    classIfication: "TSG", // 分类
    examinationStandards: "TSG Z6002", // 考试标准
    weldingMethod: "GTAW", // 焊接方法
    basematerialType: "T", // 母材类型
    connectionType: "G", //接头型式
    metalmaterialCode: "W01", //金属材料代号
    specimenPosition: "1G", //试件位置
    weldmetalThickness: 10, //接头金属厚度
    outerDiameter: 8, //外径
    fillermetalcategoryCode: '文本内容展示', //填料金属类别代号
    processRequirements: '焊接工艺操作要求', //焊接工艺操作要求
  }
]
