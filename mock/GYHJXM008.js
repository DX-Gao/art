import Mock from "mockjs";
let weldSeam = [{
    id: 1,
    HF_NO: "A1", //接头编号
    WPS: "SPPVWWI0201006 REV.1", //wps号版本
    version: '1', //工艺版本
    TO_LH: '25LJ311', //所属令号
    is_editable: 0, //是否可编辑任务
  },
  {
    id: 2,
    WPS: "SPPVWWI0101001 REV.1",
    HF_NO: "B4",
    version: '1', //工艺版本
    TO_LH: '25LJ311',
    is_editable: 0,
  },
  {
    id: 3,
    WPS: "SPPVWWI0201001 REV.1",
    HF_NO: "D2",
    version: '1', //工艺版本
    TO_LH: '25LJ311',
    is_editable: 0,
  },
  {
    id: 4,
    WPS: "SPPVWWI0101003 REV.1",
    HF_NO: "C1",
    version: '1', //工艺版本
    TO_LH: '25LJ311',
    is_editable: 0,
  },
]
let weldingTask = [{
    id: 1,
    fatherId: 1, //父id(接头编号id)
    orderNumber: "打底1-1", //任务名
    billNumber: "GTAW", //焊接方法
    componentName: "焊材：HJSD002-18,定额：5KG;参数: 电流130-180;电压:10-20;焊接速度:>=9cm/min", //焊接参数
    inspectionValue: 1, //报检原值  0:否 1是
    inspection: 0, //是否需报检
    weldingTaskNumber: '111', //焊接任务编号
    delType: 1, //是否可删除   0否  1是
    addType: 0, //是否是新增行   0否  1是   保存之后变成0
    editType: 0, //是否修改报检勾选框
    editField: '', //修改字段 只前端使用
  },
  {
    id: 2,
    fatherId: 1,
    orderNumber: "填充1-2",
    billNumber: "GTAW",
    componentName: "焊材：HJSD002-18,定额：5KG;参数: 电流130-180;电压:10-20;焊接速度:>=9cm/min",
    inspectionValue: 1,
    inspection: 1,
    weldingTaskNumber: '111',
    delType: 0,
    addType: 0,
    editType: 0,
    editField: '',
  },
  {
    id: 3,
    fatherId: 1,
    orderNumber: "填充1-3",
    billNumber: "GTAW",
    componentName: "焊材：HJSD002-18,定额：5KG;参数: 电流130-180;电压:10-20;焊接速度:>=9cm/min",
    inspectionValue: 1,
    inspection: 1,
    weldingTaskNumber: '111',
    delType: 0,
    addType: 0,
    editType: 0,
    editField: '',
  },
  {
    id: 4,
    fatherId: 2,
    orderNumber: "填充2-1",
    billNumber: "GTAW",
    componentName: "焊材：HJSD002-18,定额：5KG;参数: 电流130-180;电压:10-20;焊接速度:>=9cm/min",
    inspectionValue: 1,
    inspection: 1,
    weldingTaskNumber: '111',
    delType: 0,
    addType: 0,
    editType: 0,
    editField: '',
  },
  {
    id: 5,
    fatherId: 3,
    orderNumber: "填充3-1",
    billNumber: "GTAW",
    componentName: "焊材：HJSD002-18,定额：5KG;参数: 电流130-180;电压:10-20;焊接速度:>=9cm/min",
    inspectionValue: 1,
    inspection: 1,
    weldingTaskNumber: '111',
    delType: 0,
    addType: 0,
    editType: 0,
    editField: '',
  },
]
let losslessList = [{
    id: 1,
    fatherId: 1,// 父级id
    orderNumber: "打底123", //任务名
    monitor: "PT",//检测方法
    timing: '焊前',//时机
    standard: 'GB/T 3323—2019',//标准
    level: 'II级', //等级
    description: '', //描述
    taskNumber: "",// 无损任务编号
    addType: 0,//是否前端新增行  0-否 1-是 未保存钱新增的
    delType: 0,// 是否可删除 0-否 1-是 新增未保存行默认可删
    editField: '',
  },
  {
    id: 2,
    fatherId: 1,
    orderNumber: "填充23",
    monitor: "PT",
    timing: '焊前',//时机
    standard: 'GB/T 3323—2019',//标准
    level: 'II级', //等级
    description: '',
    taskNumber: "",
    addType: 0,
    delType: 0,
    editField: '',
  },
  {
    id: 3,
    fatherId: 1,
    orderNumber: "填充12",
    monitor: "RT",
    timing: '焊前',//时机
    standard: 'GB/T 3323—2019',//标准
    level: 'II级', //等级
    description: '',
    taskNumber: "",
    addType: 0,
    delType: 0,
    editField: '',
  }, {
    id: 4,
    fatherId: 2,
    orderNumber: "填充11111",
    monitor: "RT",
    timing: '焊前',//时机
    standard: 'GB/T 3323—2019',//标准
    level: 'II级', //等级
    description: '',
    taskNumber: "",
    addType: 0,
    delType: 0,
    editField: '',
  }, {
    id: 5,
    fatherId: 3,
    orderNumber: "填充10101",
    monitor: "RT",
    timing: '焊前',//时机
    standard: 'GB/T 3323—2019',//标准
    level: 'II级', //等级
    description: '',
    taskNumber: "",
    addType: 0,
    delType: 0,
    editField: '',
  },
]
export default [{
    url: "/project/weldTask/GYHJXM008_G01_get",
    method: "get",
    response: (res) => {
      return {
        code: 200,
        msg: "操作成功",
        data: {
          weldSeam,
          weldingTask,
          losslessList
        }
      };
    },
  },
    {
        url: "/project/weldTask/GYHJXM008_G02_post",
        method: "post",
        response: (res) => {
            return {
                code: 200,
                msg: "操作成功",
            };
        }
    },





]
