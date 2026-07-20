import request from "@/utils/request";
export let dataFlag = 1; // 0: 模拟数据 1: 真实数据
import { BLK_dataList as BLK_dataLists,columns } from "./mockData";
export let BLK_dataList = BLK_dataLists;
// 查询项目管理列表接口
export function XM001_G01(query) {
  if (dataFlag == 0) {
    return {
      code: 200,
      data: BLK_dataList,
      msg: "查询成功",
    };
  } else {
    return request({
      url: "/project/Xm001/XM001_G01_get",
      method: "post",
      // params: query,
       data: query,
    });
  }
}
//新增项目信息接口
export function XM001_G02(data) {
  if (dataFlag == 0) {
    return {
      code: 200,
      msg: "新增成功",
    };
  } else {
    return request({
      url: "/project/Xm001/XM001_G02_post",
      method: "post",
      data: data,
    });
  }
}

//修改项目信息接口
export function XM001_G03(data) {
  if (dataFlag == 0) {
    return {
      code: 200,
      msg: "新增成功",
    };
  } else {
    return request({
      url: "/project/Xm001/XM001_G03_post",
      method: "post",
      data: data,
    });
  }
  // return request({
  //   url: "XM001_G03_post",
  //   method: "post",
  //   data: data,
  // });
}

//项目信息导入接口
export function XM001_G04(data) {
  return request({
    url: "/project/Xm001/XM001_G04_post",
    method: "post",
    data: data,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
}

//项目信息导出接口
export function XM001_G05(data) {
  return request({
    url: "/project/Xm001/XM001_G05_post",
    method: "post",
    data: data,
    responseType: 'blob',
  });
}

// 下载项目信息导入模板
export function XM001_G06(data) {
  return request({
    url: "/project/vdTcPrBasicinfo/XM001_G06_post",
    method: "post",
    data: data,
  });
}

//项目信息删除接口
export function XM001_G07(data) {
  if (dataFlag == 0) {
    return {
      code: 200,
      msg: "删除成功",
    };
  } else {
    return request({
      url: "/project/Xm001/XM001_G07_post/"+data.xmId,
      method: "post",
      data: {},
    });
  }
}

// 获取项目信息详情接口
export function XM001_G08(params) {
  return request({
    url: "/project/Xm001/XM001_G08_get",
    method: "get",
    params: params,
  });
}
// 获取表头接口
export function XM001_G09(params) {
  if (dataFlag == 0) {
    return {
      code: 200,
      data: columns,
      msg: "查询成功",
    };
  } else {
    return request({
      url: "/project/Xm001/XM001_G09_get",
      method: "get",
      params: params,
    });
  }
}


//获取客户名称接口
export function Xm002_getColumnCondi() {
  return request({
      url: "/project/Xm001/Xm002_getColumnCondi",
      method: "get",
  });
}

//获取客户名称接口
export function XM001_G55(params) {
  if (dataFlag == 0) {
    return {
      code: 200,
      data: [
        {
          value: "中广核",
          name: "中广核",
        },
      ],
      msg: "获取成功",
    };
  } else {
    return request({
      url: "/project/vdTcPrBasicinfo/XM001_G55_get",
      method: "get",
      params: params,
    });
  }
}

//获取负责公司接口
export function XM001_G56(params) {
  if (dataFlag == 0) {
    return {
      code: 200,
      data: [
        {
          name: "中广核",
          value: "c01",
        },
        {
          name: "公司2",
          value: "c02",
        },
        {
          name: "公司3",
          value: "c03",
        },
      ],
      msg: "获取成功",
    };
  } else {
    return request({
      url: "/project/Xm001/XM001_G56_get",
      method: "get",
      params:params
    });
  }
}

//获取负责人接口
export function XM001_G57(params) {
  if (dataFlag == 0) {
    return {
      code: 200,
      data: [
        {
          name: "李峰",
          value: "r01",
        },
        {
          name: "人员2",
          value: "r02",
        },
        {
          name: "人员3",
          value: "r03",
        },
      ],
      msg: "获取成功",
    };
  } else {
    return request({
      url: "/project/Xm001/XM001_G57_get",
      method: "get",
      params: params,
    });
  }
}

//获取监造单位接口
export function XM001_G58(params) {
  if (dataFlag == 0) {
    return {
      code: 200,
      data: [
        {
          name: "中电",
          value: "d01",
        },
        {
          name: "单位2",
          value: "d02",
        },
        {
          name: "单位3",
          value: "d03",
        },
      ],
      msg: "获取成功",
    };
  } else {
    return request({
      url: "/project/Xm001/XM001_G58_get",
      method: "get",
      params: params,
    });
  }
}

//获取监造人接口
export function XM001_G59(params) {
  if (dataFlag == 0) {
    return {
      code: 200,
      data: [
        {
          name: "张芬",
          value: "r01",
        },
        {
          name: "人员2",
          value: "r02",
        },
        {
          name: "人员3",
          value: "r03",
        },
      ],
      msg: "获取成功",
    };
  } else {
    return request({
      url: "/project/Xm001/XM001_G59_get",
      method: "get",
      params: params,
    });
  }
}

// 文件上传接口（可与产品 令号页面共用）
export function XM001_G60(data) {
  return request({
    url: "/project/Xm001/XM001_G60_post",
    method: "post",
    data: data,
  });
}

export function Xm001_getColumnCondi() {
  return request({
    url: "/project/Xm001/Xm001_getColumnCondi",
    method: "get",
  });
}
