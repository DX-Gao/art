import request from "@/utils/request";
import { reviewerList ,coverData,addData} from "./mockData";
export let dataFlag = 1; // 0: 模拟数据 1: 真实数据

// 封面数据获取
export function GYHJXM002_G01(query) {
  if (dataFlag == 0) {
    return {
      code: 200,
      data: coverData,
      msg: "查询成功",
    };
  } else {
    return request({
      url: "/project/cover/GYHJXM002_G01_get",
      method: "get",
      params: query,
      // data: query,
    });
  }
}
// / 状态// 封面状态 A 可编辑态 〉B待审核态 〉C已审核态〉D等批准态〉E已批准态
// 保存封面接口
export function GYHJXM002_G02(data) {
  if (dataFlag == 0) {
    return {
      code: 200,
      msg: "新增成功",
    };
  } else {
    return request({
      url: "/project/cover/GYHJXM002_G02_post",
      method: "post",
      data: data,
    });
  }
}

// 提交封面接口
export function GYHJXM002_G03(data) {
  if (dataFlag == 0) {
    return {
      code: 200,
      msg: "新增成功",
    };
  } else {
    return request({
      url: "/project/cover/GYHJXM002_G03_post",
      method: "post",
      data: data,
    });
  }
}

// 审核封面接口
export function GYHJXM002_G04(data) {
  if (dataFlag == 0) {
    return {
      code: 200,
      msg: "新增成功",
    };
  } else {
    return request({
      url: "/project/cover/GYHJXM002_G04_post",
      method: "post",
      data: data,
    });
  }
}

// 批准封面接口
export function GYHJXM002_G05(data) {
  if (dataFlag == 0) {
    return {
      code: 200,
      msg: "新增成功",
    };
  } else {
    return request({
      url: "/project/cover/GYHJXM002_G05_post",
      method: "post",
      data: data,
    });
  }
}

// 驳回封面接口
export function GYHJXM002_G06(data) {
  if (dataFlag == 0) {
    return {
      code: 200,
      msg: "新增成功",
    };
  } else {
    return request({
      url: "/project/cover/GYHJXM002_G06_post",
      method: "post",
      data: data,
    });
  }
}

// 升级封面接口
export function GYHJXM002_G07(data) {
  if (dataFlag == 0) {
    return {
      code: 200,
      msg: "新增成功",
    };
  } else {
    return request({
      url: "/project/cover/GYHJXM002_G07_post",
      method: "post",
      data: data,
    });
  }
}

// 导出封面接口
export function GYHJXM002_G08(params) {

    return request({
      url: "/project/cover/GYHJXM002_G08_post",
      method: 'post',
      data: params,
      responseType: 'blob'

    });

}

// 审核人列表
export function GYHJXM002_G09(query) {
  if (dataFlag == 0) {
    return {
      code: 200,
      data:reviewerList,
      msg: "新增成功",
    };
  } else {
    return request({
      url: "/project/cover/GYHJXM002_G09_get",
      method: "get",
      params: query,
    });
  }
}

// 拷贝封面数据到目标令号
export function GYHJXM002_G12(data) {
  if (dataFlag == 0) {
    return {
      code: 200,
      msg: "执行成功!",
      data: {},
    };
  } else {
    return request({
      url: "/project/cover/GYHJXM002_G12_post",
      method: "post",
      data,
    });
  }
}

// 拷贝封面的项目列表
export function GYHJXM002_G13() {
  if (dataFlag == 0) {
    return {
      code: 200,
      data: [],
      msg: "查询成功",
    };
  } else {
    return request({
      url: "/project/cover/GYHJXM002_G13_get",
      method: "get",
    });
  }
}

// 根据项目获取可拷贝的令号列表
export function GYHJXM002_G14(query) {
  if (dataFlag == 0) {
    return {
      code: 200,
      data: [],
      msg: "查询成功",
    };
  } else {
    return request({
      url: "/project/cover/GYHJXM002_G14_get",
      method: "get",
      params: query,
    });
  }
}




// 导出封面接口
export function GYHJXM002_G18_post(params) {
  if (dataFlag == 0) {
    return {
      code: 200,
      msg: "新增成功",
    };
  } else {
    return request({
      url: "/project/cover/GYHJXM002_G18_post",
      method: 'post',
      data: params,
      responseType: 'blob'

    });
  }
}
