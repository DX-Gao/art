import request from "@/utils/request";
export let dataFlag = 1; // 0: 模拟数据 1: 真实数据
import f11 from "@/assets/node/11.jpeg";
import f12 from "@/assets/node/12.jpeg";
import f13 from "@/assets/node/13.jpeg";
import f14 from "@/assets/node/14.jpeg";
import f15 from "@/assets/node/15.jpeg";
import f16 from "@/assets/node/16.jpeg";
import f17 from "@/assets/node/17.jpeg";
import f18 from "@/assets/node/18.jpeg";
import f19 from "@/assets/node/19.jpeg";
import f20 from "@/assets/node/20.jpeg";
import f21 from "@/assets/node/21.jpeg";
import f22 from "@/assets/node/22.jpeg";
import f23 from "@/assets/node/23.jpeg";
import f24 from "@/assets/node/24.jpeg";
import f25 from "@/assets/node/25.jpeg";
export let BLK_dataList ={
  tableData:[
    { id: 1, url: '', name: "D01",rule:false, },
    { id: 2, url: f12, name: "D02",rule:false, },
    { id: 3, url: f13, name: "D03",rule:false, },
    { id: 4, url: f14, name: "D04",rule:false, },
    { id: 5, url: f15, name: "D05",rule:false, },
    { id: 6, url: f16, name: "D06",rule:false, },
    { id: 7, url: f17, name: "D07" ,rule:false,},
    { id: 8, url: f18, name: "D08",rule:false, },
    { id: 9, url: f19, name: "D09",rule:false,},
    { id: 10, url: f20, name: "D10",rule:false, },
    { id: 11, url: f21, name: "D11" ,rule:false,},
    { id: 12, url: f22, name: "D12",rule:false, },
    { id: 13, url: f23, name: "D13",rule:false, },
    { id: 14, url: f24, name: "D14",rule:false, },
    { id: 15, url: f25, name: "D15",rule:false, },
    { type:'add', },
  ]
}


export function GYHJXM012_G01(query) {
  if (dataFlag == 0) {
    return {
      code: 200,
      data: {
        tableData: BLK_dataList.tableData,
        roleType: true,
      },
      msg: "查询成功",
    };
  } else {
    return request({
      url: "/project/detail/GYHJXM012_G01_get",
      method: "get",
      params: query,
    });
  }
}

export function GYHJXM012_G02(data) {
  if (dataFlag == 0) {
    return {
      code: 200,

      msg: "保存成功！",
    };
  } else {
    return request({
      url: "/project/detail/GYHJXM012_G02_post",
      method: "post",
      data: data,
    });
  }
}

// 导出封面接口
export function GYHJXM012_G03(params) {
  if (dataFlag == 0) {
    return {
      code: 200,
      msg: "导出成功！",
    };
  } else {
    return request({
      url: "/project/detail/GYHJXM012_G03_post",
      method: 'post',
      data: params,
      responseType: 'blob'

    });
  }
}

// 按项目令号导出美标细节图 Excel 文件流。
export function GYHJXM012_G04_post(data) {
  return request({
    url: "/project/detail/GYHJXM012_G04_post",
    method: "post",
    data,
    responseType: "blob",
  })
}
