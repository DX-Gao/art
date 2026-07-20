import request from "@/utils/request";
import { columns as columnsList,tableData,orderPoolList,weldingRecord ,weldingMaterialRecord,executionRecord,taskDetails,LeaderLog} from "./mockData";
export let dataFlag = 0; // 0: 模拟数据 1: 真实数据

export let columns = JSON.parse(JSON.stringify(columnsList))  //任务明细table列

// 1.令号池
export function SCHJYW001_G01_get(query) {
    if (dataFlag == 0) {
        return {
        code: 200,
        data: orderPoolList,
        msg: "查询成功",
        };
    } else {
        return request({
            url: "/SCHJYW001_G01_get",
            method: "get",
            params: query,
        });
    }
}

// 2. 任务明细数据
export function getTableList(query) {
    if (dataFlag == 0) {
        return {
            code: 200,
            data: {
                row:tableData,
                roleType: true,
            },
            msg: "查询成功",
        };
    } else {
        return request({
        url: "/SCHJYW001_G02_get",
        method: "get",
        params: query,
        });
    }
}

// 施焊记录表
export function SCHJYW001_G03_get(query) {
    if (dataFlag == 0) {
        return {
            code: 200,
            data: weldingRecord,
            msg: "查询成功",
        };
    } else {
        return request({
        url: "/SCHJYW001_G03_get",
        method: "get",
        params: query,
        });
    }
}

// 焊材记录表
export function SCHJYW001_G04_get(query) {
    if (dataFlag == 0) {
        return {
            code: 200,
            data: weldingMaterialRecord,
            msg: "查询成功",
        };
    } else {
        return request({
        url: "/SCHJYW001_G04_get",
        method: "get",
        params: query,
        });
    }
}

// 执行记录
export function SCHJYW001_G05_get(query) {
    if (dataFlag == 0) {
        return {
            code: 200,
            data: executionRecord,
            msg: "查询成功",
        };
    } else {
        return request({
        url: "/SCHJYW001_G05_get",
        method: "get",
        params: query,
        });
    }
}

// 任务详情

export function SCHJYW001_G06_get(query) {
    if (dataFlag == 0) {
        return {
            code: 200,
            data: taskDetails,
            msg: "查询成功",
        };
    } else {
        return request({
        url: "/SCHJYW001_G06_get",
        method: "get",
        params: query,
        });
    }
}
 
export function SCHJYW001_G07_get(query) {
    if (dataFlag == 0) {
        return {
            code: 200,
            data: LeaderLog,
            msg: "查询成功",
        };
    } else {
        return request({
        url: "/SCHJYW001_G07_get",
        method: "get",
        params: query,
        });
    }
}




  
