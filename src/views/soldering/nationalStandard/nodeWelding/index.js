import request from "@/utils/request";
export let dataFlag = 0; // 0: 模拟数据 1: 真实数据


export let BLK_dataList = {
    tableList:[
        {
          id:1,
          WPS: "SPPVWWI0201006 REV.1",
          xiudingNo: "A1",
          attachment: "1",
          TO_LH:'25LJ311',
          is_editable:0,
      
        },
        {
          id:2,
          WPS: "SPPVWWI0101001 REV.1",
          xiudingNo: "B4",
          attachment: "1",
          TO_LH:'25LJ311',
          is_editable:0,
        },
        {
          id:3,
          WPS: "SPPVWWI0201001 REV.1",
          xiudingNo: "D2",
          attachment: "1",
          TO_LH:'25LJ311',
          is_editable:0,
        },
        {
          id:4,
          WPS: "SPPVWWI0101003 REV.1",
          xiudingNo: "C1",
          attachment: "1",
          TO_LH:'25LJ311',
          is_editable:0,
        },
    ],
    weldingList:[
        {
            id:1,
            fatherId:1,
            orderNumber: "打底1-1",
            billNumber: "GTAW",
            componentName:
              "焊材：HJSD002-18,定额：5KG;参数: 电流130-180;电压:10-20;焊接速度:>=9cm/min",
            inspectionValue:1,
            inspection:0,
            weldingTaskNumber:'111',
            delType:1,
            addType:0,
            editType:0,
            editField:'',
          },
          {
            id:2,
            fatherId:1,
            orderNumber: "填充1-2",
            billNumber: "GTAW",
            componentName:
              "焊材：HJSD002-18,定额：5KG;参数: 电流130-180;电压:10-20;焊接速度:>=9cm/min",
            inspectionValue:1,
            inspection:1,
            weldingTaskNumber:'111',
            delType:0,
            addType:0,
            editType:0,
            editField:'',
          },
          {
            id:3,
            fatherId:1,
            orderNumber: "填充1-3",
            billNumber: "GTAW",
            componentName:
              "焊材：HJSD002-18,定额：5KG;参数: 电流130-180;电压:10-20;焊接速度:>=9cm/min",
            inspectionValue:1,
            inspection:1,
            weldingTaskNumber:'111',
            delType:0,
            addType:0,
            editType:0,
            editField:'',
          },
          {
            id:4,
            fatherId:2,
            orderNumber: "填充2-1",
            billNumber: "GTAW",
            componentName:
              "焊材：HJSD002-18,定额：5KG;参数: 电流130-180;电压:10-20;焊接速度:>=9cm/min",
            inspectionValue:1,
            inspection:1,
            weldingTaskNumber:'111',
            delType:0,
            addType:0,
            editType:0,
            editField:'',
          },
          {
            id:5,
            fatherId:3,
            orderNumber: "填充3-1",
            billNumber: "GTAW",
            componentName:
              "焊材：HJSD002-18,定额：5KG;参数: 电流130-180;电压:10-20;焊接速度:>=9cm/min",
            inspectionValue:1,
            inspection:1,
            weldingTaskNumber:'111',
            delType:0,
            addType:0,
            editType:0,
            editField:'',
          },
    ],
    losslessList:[
        {
            id:1,
            fatherId:1,
            orderNumber: "打底123",
            monitor: "PT",
            timing:'',
            standard:'',
            level:'',
            description:'',
            taskNumber:"",
            addType:0,
            delType:0, 
            editField:'',
        },
        {
            id:2,
            fatherId:1,
            orderNumber: "填充23",
            monitor: "PT",
            timing:'',
            standard:'',
            level:'',
            description:'',
            taskNumber:"",
            addType:0,
            delType:1, 
            editField:'',
        },
        {
            id:3,
            fatherId:1,
            orderNumber: "填充12",
            monitor: "RT",
            timing:'',
            standard:'',
            level:'',
            description:'',
            taskNumber:"",
            addType:0,
            delType:0, 
            editField:'',
        },{
            id:4,
            fatherId:2,
            orderNumber: "填充11111",
            monitor: "RT",
            timing:'',
            standard:'',
            level:'',
            description:'',
            taskNumber:"",
            addType:0,
            delType:0, 
            editField:'',
        },{
            id:5,
            fatherId:3,
            orderNumber: "填充10101",
            monitor: "RT",
            timing:'',
            standard:'',
            level:'',
            description:'',
            taskNumber:"",
            addType:0,
            delType:0, 
            editField:'',
        },
    ]
}

  // 焊材汇总表列表接口
export function GYHJXM008_G01(query) {
    if (dataFlag == 0) {
      return {
        code: 200,
        data: {
            weldSeam: BLK_dataList.tableList,
            weldingTask:BLK_dataList.weldingList,//焊接任务
            losslessTask:BLK_dataList.losslessList,
            roleType: true,
        },
        msg: "查询成功",
      };
    } else {
      return request({
        url: "/GYHJXM008_G01_get",
        method: "get",
        params: query,
      });
    }
  }


  
  // 焊材汇总表列表接口
export function GYHJXM008_G02(data) {
  if (dataFlag == 0) {
    return {
      code: 200,
      data: {
         type:1,
      },
      msg: "查询成功",
    };
  } else {
    return request({
      url: "/GYHJXM008_G02_POST",
      method: "post",
      data,
    });
  }
}