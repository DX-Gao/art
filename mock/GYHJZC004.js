import Mock from "mockjs";

// 仅用于模拟删除 TSG：记录被删除的 tsgId（模块级内存，刷新页面会重置）
const deletedPedIds = new Set();

// 仅用于模拟新增/编辑 TSG：记录 upsert 后的数据（模块级内存，刷新页面会重置）
const upsertPedById = new Map();
let nextTsgId = 1000;

export default [
  //获取PED列表
  {
    url: "/api/getPedList",
    method: "get",
    response: (res) => {
      const rows = Mock.mock({
        ["rows"]: [
          {
            id: 1,
            examinationItem: "焊接方法-母材类型3434", // 考试项
            classIfication: "PED", // 分类
            examinationStandards: "PED Z6002", // 考试标准
            weldingMethod: "GTAW | GTAW-A", // 焊接方法
            basematerialType: "T", // 母材类型
            connectionType: "BW", //接头型式
            fillermetalgroup: "W02", //填充金属组别
            fillermetalType: "WB",//填充金属类型
            specimenPosition: "1G", //焊接位置
            weldmetalThickness: 10, //接头金属厚度
            outerDiameter: 8, //外径
            weldDetails: 'fb,gb | sl,ml', //接头细节
            weldingMethods: [
              //面板数据
              {
                basematerialType: "T",
                connectionType: "BW",
                fillermetalType: ['WB'],
                fillermetalgroup: ['W02'],
                method: "GTAW",
                outerDiameter: 8,
                specimenPosition: "5G",
                weldDetails: ['fb','gb'],
                weldmetalThickness: 10,
              },
              {
                basematerialType: "",
                connectionType: "",
                fillermetalType: [],
                fillermetalgroup: [],
                method: "GTAW-A",
                outerDiameter: null,
                specimenPosition: "",
                weldDetails: ['sl','ml'],
                weldmetalThickness: null,
              }
            ]
          },
          {
            id: 2,
            examinationItem: "焊接方法-母材类型3434", // 考试项
            classIfication: "PED", // 分类
            examinationStandards: "PED Z6002", // 考试标准
            weldingMethod: "GTAW | GTAW-A", // 焊接方法
            basematerialType: "T", // 母材类型
            connectionType: "BW", //接头型式
            fillermetalgroup: "W01", //填充金属组别
            fillermetalType: "WB",//填充金属类型
            specimenPosition: "1G", //焊接位置
            weldmetalThickness: 5, //接头金属厚度
            outerDiameter: 4, //外径
            weldDetails: 'fb,gb | sl,ml', //接头细节
            weldingMethods: [
              //面板数据
              {
                basematerialType: "T",
                connectionType: "BW",
                fillermetalType: ['WB'],
                fillermetalgroup: ['W01'],
                method: "GTAW",
                outerDiameter: 4,
                specimenPosition: "5G",
                weldDetails: ['fb','gb'],
                weldmetalThickness: 5,
              },
              {
                basematerialType: "",
                connectionType: "",
                fillermetalType: "",
                fillermetalgroup: "",
                method: "GTAW-A",
                outerDiameter: null,
                specimenPosition: "",
                weldDetails: ['sl','ml'],
                weldmetalThickness: null,
              }
            ]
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
            basematerialGroup: 'W01', //母材组别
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
            basematerialGroup: 'W01', //母材组别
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
            basematerialGroup: 'W01', //母材组别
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
        ],
      }).rows;

      // 只过滤已删除的 TSG 行，其它分类保持不变
      const filteredRows = rows.filter(
        (r) => r.classIfication !== "TSG" || !deletedTsgIds.has(r.id)
      );

      // 合并新增/编辑后的 TSG 行
      // 1) 先把会被更新/新增的 id 从 base rows 中移除，避免重复
      for (let i = filteredRows.length - 1; i >= 0; i--) {
        if (upsertPedById.has(filteredRows[i]?.id)) filteredRows.splice(i, 1);
      }
      // 2) 再把 upsert 的 TSG 记录追加回结果（跳过已删除的 id）
      for (const [id, record] of upsertPedById.entries()) {
        if (record?.classIfication === "TSG" && !deletedTsgIds.has(id)) {
          filteredRows.push(record);
        }
      }

      return {
        code: 200,
        msg: "操作成功",
        data: filteredRows,
      };
    },
  },
  // 删除PED列表数据（按 pedId）
  {
    url: "/api/deletePedRows",
    method: "delete",
    response: ({ query, body }) => {
      const rawId = query?.pedId ?? body?.pedId;
      const id = Number(rawId);

      if (!id) {
        return {
          code: 500,
          msg: "pedId不能为空",
          data: {},
        };
      }

      deletedPedIds.add(id);
      return {
        code: 200,
        msg: "删除成功",
        data: {},
      };
    },
  },
  // 新增PED列表数据（addPed）
  {
    url: "/api/addPed",
    method: "post",
    response: ({ body }) => {
      const record = body?.data ?? body;
      const rawId = record?.id;
      let id = Number(rawId);

      // 新增时前端一般传 null，这里生成一个自增 id
      if (!Number.isFinite(id) || id <= 0) {
        id = nextPedId++;
      }

      const nextRecord = {
        ...record,
        id,
        classIfication: record?.classIfication ?? "PED",
      };

      deletedPedIds.delete(id);
      upsertPedById.set(id, nextRecord);

      return {
        code: 200,
        msg: "新增成功",
        data: nextRecord,
      };
    },
  },

  // 更新PED列表数据（updateTsg）
  {
    url: "/api/updatePed",
    method: "post",
    response: ({ body }) => {
      const record = body?.data ?? body;
      const id = Number(record?.id);

      if (!id) {
        return {
          code: 500,
          msg: "pedId不能为空",
          data: {},
        };
      }
      const nextRecord = {
        ...record,
        id,
        classIfication: record?.classIfication ?? "PED",
      };
      deletedPedIds.delete(id);
      upsertPedById.set(id, nextRecord);
      return {
        code: 200,
        msg: "更新成功",
        data: nextRecord,
      };
    },
  },
]
