import request from "@/utils/request";
export let dataFlag = 1; // 0: 模拟数据 1: 真实数据

// ==================== 全局数据存储中心 ====================
/**
 * 全局数据存储对象
 * 用于模拟后端数据库，所有操作都会修改这个对象
 * 页面刷新后数据不会丢失（因为存储在模块全局变量中）
 */
export const globalDataStore = {
  // 项目基本信息
  projectInfo: {
    projectId: "WJ20260228001",
    lh: "HJT-2026-001",
    projectNo: "XMNO-2026-001",
    projectName: "核电站主管道焊接项目",
    productDrawingNo: "CGN-WJ-2026-001",
    version: "001",
    productNo: "REV.1",
    productName: "4级入口缓冲罐",
    status: "0",
    pendingReviewer: "",
    editor: "", // 编辑人（用户编码）
    reviewer: "" // 审核人（用户编码）
  },
  
  // 版本列表数据（按版本号从高到低排序）
  versions: [
    {
      id: '001',
      name: '001版',
      lh: 'HJT-2026-001',
      version: '001',
      approvals: [
        // 初始为空，保存时添加"编"记录，提交时添加"制"记录，审核时添加"审"记录，批准时添加"批"记录
      ],
      images: [
        // 图片数据，通过保存操作添加
      ]
    },
    {
      id: '002',
      name: '002版',
      lh: 'HJT-2026-001',
      version: '002',
      approvals: [
        // 初始为空，保存时添加"编"记录，提交时添加"制"记录，审核时添加"审"记录，批准时添加"批"记录
      ],
      images: [
        // 图片数据，通过保存操作添加
      ]
    }
  ],
  
  // 图片ID计数器（用于生成新图片的ID）
  imageIdCounter: 1
};

// 辅助函数：根据版本ID查找版本对象
function findVersionById(versionId) {
  return globalDataStore.versions.find(v => v.id === versionId);
}

// 辅助函数：生成新的图片ID
function generateImageId() {
  return ++globalDataStore.imageIdCounter;
}

// 辅助函数：格式化日期为 YYMMDD 格式
function formatDate(date = new Date()) {
  const year = date.getFullYear().toString().slice(-2);
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  return `${year}${month}${day}`;
}

// 辅助函数：生成下一个版本号
function getNextVersion(currentVersion) {
  // 将版本号转换为数字，加1后再转回字符串
  const versionNum = parseInt(currentVersion, 10);
  const nextVersionNum = versionNum + 1;
  // 保持三位数格式，例如 001 -> 002, 009 -> 010
  return nextVersionNum.toString().padStart(3, '0');
}

// ==================== 全局数据存储中心结束 ====================

// 模拟的焊接接头图表单数据（保留用于兼容性，实际使用 globalDataStore.projectInfo）
export let productData = globalDataStore.projectInfo;

// 获取项目产品令号信息
export function GYHJXM003_G01(query) {
  if (dataFlag == 0) {
    // 从全局数据存储中读取项目信息
    return {
      code: 200,
      data: { ...globalDataStore.projectInfo }, // 返回副本，避免直接修改
      msg: "查询成功",
    };
  } else {
    return request({
      url: "/project/vdTcPrBasicinfo/GYHJXM003_G01_get",
      method: "get",
      params: query,
    });
  }
}

//获取令号下的图组版本列表信息
export function GYHJXM003_G02(query) {
  if (dataFlag == 0) {
    // 从全局数据存储中读取版本列表（返回副本，避免直接修改）
    const versionListData = globalDataStore.versions.map(v => ({
      id: v.id,
      name: v.name,
      lh: v.lh,
      version: v.version,
      approvals: [...v.approvals] // 返回副本
    }));
    
    return {
      code: 200,
      data: versionListData,
      msg: "查询成功",
    };
  } else {
    return request({
      url: "/project/vdTcPrBasicinfo/GYHJXM003_G02_get",
      method: "get",
      params: query,
    });
  }
}

// 获取某版本图组 列表
export function GYHJXM003_G03(data) {
  if (dataFlag == 0) {
    // 从全局数据存储中读取指定版本的图片列表
    const version = findVersionById(data.versionId);
    const images = version ? [...version.images] : []; // 返回副本
    
    return {
      code: 200,
      data: images,
      msg: "查询成功",
    };
  } else {
    return request({
      url: "/project/vdTcPrBasicinfo/GYHJXM003_G03_post",
      method: "post",
      params: data,
    });
  }
}

// 新增图片
// 参数说明：
// - lh: 令号（必填）
// - versionId: 版本ID（必填）
// - file: 图片文件（必填）
// - orderBy: 插入位置的序号（必填）
export function GYHJXM003_G04(data) {
  if (dataFlag == 0) {
    // 模拟上传成功
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          code: 200,
          msg: "上传成功",
          data: {
            glId: Date.now(), // 模拟生成的图片ID
            picUrl: data.get('imageUrl') || '/src/assets/node/5.jpeg', // 模拟返回的图片URL
            lh: data.get('lh'),
            version: data.get('versionId'),
            orderBy: parseInt(data.get('orderBy'))
          }
        });
      }, 500);
    });
  } else {
    return request({
      url: "/project/vdTcPrBasicinfo/GYHJXM003_G04_post",
      method: "post",
      data: data,
    });
  }
}

// 删除图片
// 参数说明：
// - lh: 令号（必填）
// - versionId: 版本ID（必填）
// - glId: 图片ID（必填）
export function GYHJXM003_G05(data) {
  if (dataFlag == 0) {
    // 模拟删除成功
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          code: 200,
          msg: "删除成功"
        });
      }, 300);
    });
  } else {
    return request({
      url: "/project/vdTcPrBasicinfo/GYHJXM003_G05_post",
      method: "post",
      data: data,
    });
  }
}

// 切换图片顺序
// 参数说明：
// - lh: 令号（必填）
// - versionId: 版本ID（必填）
// - images: 完整的图片顺序列表（必填），格式：[{ glId: 1, orderBy: 1 }, ...]
export function GYHJXM003_G06(data) {
  if (dataFlag == 0) {
    // 模拟保存排序成功
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          code: 200,
          msg: "保存排序成功"
        });
      }, 300);
    });
  } else {
    return request({
      url: "/project/vdTcPrBasicinfo/GYHJXM003_G06_post",
      method: "post",
      data: data,
    });
  }
}

// 保存当前图组（保存表单数据和图片数据）
// 参数说明：
// - projectId: 项目ID（修改时必填，新增时可为空）
// - lh: 令号（必填）
// - projectNo: 项目编号（必填）
// - productDrawingNo: 产品图号（必填）
// - version: 版本（必填）
// - productNo: 产品编号（必填）
// - images: 图片数据数组（可选），格式：[{ glId, lh, version, orderBy, picUrl }, ...]
export function GYHJXM003_G07(data) {
  if (dataFlag == 0) {
    return new Promise((resolve) => {
      setTimeout(() => {
        // 如果是新增（没有projectId），生成一个新的projectId
        const isNew = !data.projectId;
        const newProjectId = isNew ? `WJ${Date.now()}` : data.projectId;
        
        // 更新全局数据存储中的项目信息
        globalDataStore.projectInfo = {
          ...globalDataStore.projectInfo,
          projectId: newProjectId,
          lh: data.lh,
          projectNo: data.projectNo,
          productDrawingNo: data.productDrawingNo,
          version: data.version,
          productNo: data.productNo
        };
        
        // 查找或创建对应版本
        let version = findVersionById(data.version);
        if (!version) {
          // 如果版本不存在，创建新版本
          version = {
            id: data.version,
            name: `${data.version}版`,
            lh: data.lh,
            version: data.version,
            approvals: [],
            images: []
          };
          globalDataStore.versions.unshift(version); // 添加到数组开头（最新版本）
        }
        
        // 更新版本的图片数据
        if (data.images && Array.isArray(data.images)) {
          version.images = data.images.map((img, index) => ({
            glId: img.glId || generateImageId(),
            lh: data.lh,
            version: data.version,
            orderBy: index + 1,
            picUrl: img.picUrl
          }));
        }
        
        // 检查是否已有"编"状态记录
        const hasEditor = version.approvals.some(a => a.role === '编');
        if (!hasEditor) {
          // 添加"编"状态记录
          version.approvals.push({
            name: '当前用户', // 实际应该从登录信息获取
            role: '编',
            date: formatDate()
          });
        } else {
          // 更新"编"状态记录的日期
          const editorRecord = version.approvals.find(a => a.role === '编');
          if (editorRecord) {
            editorRecord.date = formatDate();
          }
        }
        
        resolve({
          code: 200,
          msg: isNew ? "保存成功" : "更新成功",
          data: {
            projectId: newProjectId,
            lh: data.lh,
            projectNo: data.projectNo,
            productDrawingNo: data.productDrawingNo,
            version: data.version,
            productNo: data.productNo
          }
        });
      }, 500);
    });
  } else {
    return request({
      url: "/project/vdTcPrBasicinfo/GYHJXM003_G07_post",
      method: "post",
      data: data,
    });
  }
}

// 提交当前图组（提交审核）
// 参数说明：
// - projectId: 项目ID（必填）
// - lh: 令号（必填）
// - projectNo: 项目编号（必填）
// - productDrawingNo: 产品图号（必填）
// - version: 版本（必填）
// - productNo: 产品编号（必填）
// - pendingReviewer: 待审核人用户ID（必填）
// - status: 状态（必填，固定为"1"）
// - images: 图片数据数组（可选），格式：[{ glId, lh, version, orderBy, picUrl }, ...]
export function GYHJXM003_G08(data) {
  if (dataFlag == 0) {
    return new Promise((resolve) => {
      setTimeout(() => {
        // 更新全局数据存储中的项目信息
        globalDataStore.projectInfo = {
          ...globalDataStore.projectInfo,
          status: "1", // 已提交待审核
          pendingReviewer: data.pendingReviewer
        };
        
        // 查找对应版本
        const version = findVersionById(data.version);
        if (version) {
          // 更新版本的图片数据
          if (data.images && Array.isArray(data.images)) {
            version.images = data.images.map((img, index) => ({
              glId: img.glId || generateImageId(),
              lh: data.lh,
              version: data.version,
              orderBy: index + 1,
              picUrl: img.picUrl
            }));
          }
          
          // 添加"制"状态记录
          const hasSubmitter = version.approvals.some(a => a.role === '制');
          if (!hasSubmitter) {
            version.approvals.push({
              name: '当前用户', // 实际应该从登录信息获取
              role: '制',
              date: formatDate()
            });
          }
        }
        
        resolve({
          code: 200,
          msg: "提交成功",
          data: {
            ...data,
            status: "1" // 已提交待审核
          }
        });
      }, 500);
    });
  } else {
    return request({
      url: "/project/vdTcPrBasicinfo/GYHJXM003_G08_post",
      method: "post",
      data: data,
    });
  }
}
// 审核
// 参数说明：
// - projectId: 项目ID（必填）
// - lh: 令号（必填）
// - projectNo: 项目编号（必填）
// - productDrawingNo: 产品图号（必填）
// - version: 版本（必填）
// - productNo: 产品编号（必填）
// - userId: 审核人用户ID（必填）
// - userName: 审核人姓名（必填）
export function GYHJXM003_G09(data) {
  if (dataFlag == 0) {
    return new Promise((resolve) => {
      setTimeout(() => {
        // 查找对应版本
        const version = findVersionById(data.version);
        if (version) {
          // 添加"审"状态记录
          const hasReviewer = version.approvals.some(a => a.role === '审');
          if (!hasReviewer) {
            version.approvals.push({
              name: data.userName,
              role: '审',
              date: formatDate()
            });
          }
        }
        
        // 更新全局数据存储中的项目信息
        globalDataStore.projectInfo = {
          ...globalDataStore.projectInfo,
          status: "2", // 审核通过
          pendingReviewer: "" // 清空待审核人
        };
        
        resolve({
          code: 200,
          msg: "审核成功",
          data: {
            reviewer: data.userName,
            reviewDate: formatDate(),
            status: "2", // 审核通过
            pendingReviewer: "" // 清空待审核人
          }
        });
      }, 500);
    });
  } else {
    return request({
      url: "/project/vdTcPrBasicinfo/GYHJXM003_G09_post",
      method: "post",
      data: data,
    });
  }
}

// 批准
// 参数说明：
// - projectId: 项目ID（必填）
// - lh: 令号（必填）
// - projectNo: 项目编号（必填）
// - productDrawingNo: 产品图号（必填）
// - version: 版本（必填）
// - productNo: 产品编号（必填）
// - userId: 批准人用户ID（必填）
// - userName: 批准人姓名（必填）
export function GYHJXM003_G10(data) {
  if (dataFlag == 0) {
    return new Promise((resolve) => {
      setTimeout(() => {
        // 查找对应版本
        const version = findVersionById(data.version);
        if (version) {
          // 添加"批"状态记录
          const hasApprover = version.approvals.some(a => a.role === '批');
          if (!hasApprover) {
            version.approvals.push({
              name: data.userName,
              role: '批',
              date: formatDate()
            });
          }
        }
        
        // 更新全局数据存储中的项目信息
        globalDataStore.projectInfo = {
          ...globalDataStore.projectInfo,
          status: "2", // 审核通过
          pendingReviewer: "" // 清空待审核人
        };
        
        resolve({
          code: 200,
          msg: "批准成功",
          data: {
            reviewer: data.userName,
            reviewDate: formatDate(),
            status: "2", // 审核通过
            pendingReviewer: "" // 清空待审核人
          }
        });
      }, 500);
    });
  } else {
    return request({
      url: "/project/vdTcPrBasicinfo/GYHJXM003_G10_post",
      method: "post",
      data: data,
    });
  }
}

// 驳回
// 参数说明：
// - projectId: 项目ID（必填）
// - lh: 令号（必填）
// - projectNo: 项目编号（必填）
// - productDrawingNo: 产品图号（必填）
// - version: 版本（必填）
// - productNo: 产品编号（必填）
// - userId: 驳回人用户ID（必填）
// - userName: 驳回人姓名（必填）
// - rejectReason: 驳回原因（必填）
export function GYHJXM003_G11(data) {
  if (dataFlag == 0) {
    return new Promise((resolve) => {
      setTimeout(() => {
        // 查找对应版本
        const version = findVersionById(data.version);
        if (version) {
          // 添加"驳"状态记录
          const hasRejecter = version.approvals.some(a => a.role === '驳');
          if (!hasRejecter) {
            version.approvals.push({
              name: data.userName,
              role: '驳',
              date: formatDate()
            });
          }
        }
        
        // 更新全局数据存储中的项目信息
        globalDataStore.projectInfo = {
          ...globalDataStore.projectInfo,
          status: "3", // 驳回
          pendingReviewer: "", // 清空待审核人
          rejectReason: data.rejectReason
        };
        
        resolve({
          code: 200,
          msg: "驳回成功",
          data: {
            status: "3", // 驳回
            pendingReviewer: "", // 清空待审核人
            rejectReason: data.rejectReason
          }
        });
      }, 500);
    });
  } else {
    return request({
      url: "/project/vdTcPrBasicinfo/GYHJXM003_G11_post",
      method: "post",
      data: data,
    });
  }
}

// 升级版本
// 参数说明：
// - projectId: 项目ID（必填）
// - lh: 令号（必填）
// - projectNo: 项目编号（必填）
// - productDrawingNo: 产品图号（必填）
// - version: 当前版本（必填）
// - productNo: 产品编号（必填）
export function GYHJXM003_G12(data) {
  if (dataFlag == 0) {
    return new Promise((resolve) => {
      setTimeout(() => {
        // 生成新版本号
        const newVersion = getNextVersion(data.version);
        
        // 检查新版本是否已存在
        const existingVersion = findVersionById(newVersion);
        if (existingVersion) {
          resolve({
            code: 400,
            msg: `版本 ${newVersion} 已存在，无法升版`
          });
          return;
        }
        
        // 创建新版本对象
        const newVersionObj = {
          id: newVersion,
          name: `${newVersion}版`,
          lh: data.lh,
          version: newVersion,
          approvals: [], // 新版本的审批记录为空
          images: [] // 新版本的图片为空
        };
        
        // 将新版本添加到版本列表的开头（最新版本）
        globalDataStore.versions.unshift(newVersionObj);
        
        // 更新项目信息中的版本号和状态
        globalDataStore.projectInfo = {
          ...globalDataStore.projectInfo,
          version: newVersion,
          status: "0", // 新版本状态为"编辑中"
          pendingReviewer: "" // 清空待审核人
        };
        
        resolve({
          code: 200,
          msg: `升版成功，当前版本：${newVersion}`,
          data: {
            version: newVersion,
            status: "0",
            versionInfo: newVersionObj
          }
        });
      }, 500);
    });
  } else {
    return request({
      url: "/project/vdTcPrBasicinfo/GYHJXM003_G12_post",
      method: "post",
      data: data,
    });
  }
}


// export function GYHJXM002_G09_get(params) {

//   return request({
//     url: "/project/vdTcPrBasicinfo/GYHJXM002_G09_get",
//     method: "get",
//     params: params,
//   });

// }


// 导出封面接口
export function GYHJXM003_G14(params) {
  
    return request({
      url: "/project/vdTcPrBasicinfo/GYHJXM003_G14_post",
      method: 'post',
      data: params,
      responseType: 'blob'

    });
  
}

// 按项目令号 LH 和版本 version 导出国标接头总图 Excel 文件流。
export function GYHJXM003_G16_post(data) {
  return request({
    url: "/project/vdTcPrBasicinfo/GYHJXM003_G16_post",
    method: "post",
    data,
    responseType: "blob",
  });
}

// 按项目令号 LH 和版本 version 导出美标接头总图 Excel 文件流。
export function GYHJXM003_G17_post(data) {
  return request({
    url: "/project/vdTcPrBasicinfo/GYHJXM003_G17_post",
    method: "post",
    data,
    responseType: "blob",
  });
}

// 按项目令号 LH 导出封面 Excel 文件流。
export function GYHJXM003_G18_post(data) {
  return request({
    url: "/project/vdTcPrBasicinfo/GYHJXM003_G18_post",
    method: "post",
    data,
    responseType: "blob",
  });
}
