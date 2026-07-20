import Mock from "mockjs";

// 仅用于模拟删除 TSG：记录被删除的 tsgId（模块级内存，刷新页面会重置）
const deletedTsgIds = new Set();

// 仅用于模拟新增/编辑 TSG：记录 upsert 后的数据（模块级内存，刷新页面会重置）
const upsertTsgById = new Map();
let nextTsgId = 1000;

export default [
  // demo测试
  {
    url: "/api/getGxlUsers",
    method: "get",
    response: ({ query }) => {
      const pageNum = Number(query?.pageNum || 1);
      const pageSize = Number(query?.pageSize || 10);
      const rows = Mock.mock({
        [`rows|${pageSize}`]: [
          {
            id: "@guid",
            name: "@cname",
            "age|20-30": 1,
            "job|1": ["前端工程师", "后端工程师", "UI工程师", "需求工程师"],
          },
        ],
      }).rows;

      return {
        code: 2,
        msg: "操作成功",
        data: {
          pageNum,
          pageSize,
          rows,
          total: 1,
        },
      };
    },
  },
  //获取筛选分类
  {
    url: "/api/getTsgClassification",
    method: "get",
    response: () => {
      return {
        code: 200,
        msg: "操作成功",
        data: {
          examinationStandardsList: [
            { label: "TSG Z6002", value: "TSG Z6002" },
          ],
          weldingMethodList: [
             { label: "SMAW", value: "SMAW" },
            { label: "GTAW", value: "GTAW" },
            { label: "GTAW-M", value: "GTAW-M" },
            { label: "GTAW-A", value: "GTAW-A" },
            { label: "SAW-M", value: "SAW-M" },
            { label: "MIG", value: "MIG" },
            { label: "MAG", value: "MAG" },
            { label: "FCAW", value: "FCAW" },
            { label: "PAW-M", value: "PAW-M" },
          ],
          basematerialTypeList: [
            { label: "P", value: "P" },
            { label: "T", value: "T" },
            { label: "PT", value: "PT" },
            { label: "P+T", value: "P+T" },
          ],
          connectionTypeList: [
            { label: "G", value: "G" },
            { label: "F", value: "F" },
          ],
          metalmaterialCodeList: [

            { label: "FeI", value: "FeI" },
            { label: "FeII", value: "FeII" },
          ],
          fillermetalcategoryCodeList: [
            { label: "Fef1", value: "Fef1" },
            { label: "Fef2", value: "Fef2" },
            { label: "Fef3", value: "Fef3" },
            { label: "Fef3J", value: "Fef3J" },
            { label: "Fef4", value: "Fef4" },
            { label: "Fef4J", value: "Fef4J" },
          ],
          specimenPositionList: [
            { label: "1G", value: "1G" },
            { label: "2G", value: "2G" },
            { label: "3G", value: "3G" },
            { label: "4G", value: "4G" },
            { label: "5G", value: "5G" },
            { label: "6G", value: "6G" },
          ],
          processRequirementsList: [
            { label: "01", value: "01" },
            { label: "02", value: "02" },
            { label: "03", value: "03" },
            { label: "10", value: "10" },
            { label: "11", value: "11" },
            { label: "12", value: "12" },
            { label: "13", value: "13" },
            { label: "14", value: "14" },
            { label: "15", value: "15" },
            { label: "16", value: "16" },
            { label: "04", value: "04" },
            { label: "05", value: "05" },
            { label: "19", value: "19" },
            { label: "20", value: "20" },
            { label: "06", value: "06" },
            { label: "07", value: "07" },
            { label: "08", value: "08" },
            { label: "09", value: "09" },
            { label: "21", value: "21" },
            { label: "22", value: "22" },
          ],
        },
      }
    }
  },
  // 删除TSG列表数据（按 tsgId）
  {
    url: "/api/deleteTsgRows",
    method: "delete",
    response: ({ query, body }) => {
      const rawId = query?.tsgId ?? body?.tsgId;
      const id = Number(rawId);

      if (!id) {
        return {
          code: 500,
          msg: "tsgId不能为空",
          data: {},
        };
      }

      deletedTsgIds.add(id);
      return {
        code: 200,
        msg: "删除成功",
        data: {},
      };
    },
  },

  // 新增TSG列表数据（addTsg）
  {
    url: "/api/addTsg",
    method: "post",
    response: ({ body }) => {
      const record = body?.data ?? body;
      const rawId = record?.id;
      let id = Number(rawId);

      // 新增时前端一般传 null，这里生成一个自增 id
      if (!Number.isFinite(id) || id <= 0) {
        id = nextTsgId++;
      }

      const nextRecord = {
        ...record,
        id,
        classIfication: record?.classIfication ?? "TSG",
      };

      deletedTsgIds.delete(id);
      upsertTsgById.set(id, nextRecord);

      return {
        code: 200,
        msg: "新增成功",
        data: nextRecord,
      };
    },
  },

  // 更新TSG列表数据（updateTsg）
  {
    url: "/api/updateTsg",
    method: "post",
    response: ({ body }) => {
      const record = body?.data ?? body;
      const id = Number(record?.id);

      if (!id) {
        return {
          code: 500,
          msg: "tsgId不能为空",
          data: {},
        };
      }
      const nextRecord = {
        ...record,
        id,
        classIfication: record?.classIfication ?? "TSG",
      };
      deletedTsgIds.delete(id);
      upsertTsgById.set(id, nextRecord);
      return {
        code: 200,
        msg: "更新成功",
        data: nextRecord,
      };
    },
  },

  // 获取TSG列表
  {
    url: "/api/getTsgList",
    method: "get",
    response: (res) => {
      const rows = Mock.mock({
        ["rows"]: [
          {
            id: 1,
            examinationItem: "焊接方法-母材类型3434", // 考试项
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
        if (upsertTsgById.has(filteredRows[i]?.id)) filteredRows.splice(i, 1);
      }
      // 2) 再把 upsert 的 TSG 记录追加回结果（跳过已删除的 id）
      for (const [id, record] of upsertTsgById.entries()) {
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
  // 获取节点清单列表
  {
    url: "/api/getNodeList",
    method: "get",
    response: (res) => {
      const rows = Mock.mock({
        ["rows"]: [
          {
            id: 1,
            gNo: 1, // 序
            hfNo: "J-001,J-002", // 接头编号
            baseMaterial: ["Q345R δ=6×15×60", "Q345R δ=10×18×80"], // 母材
            weldProcess: ["GTAW", "SMAW", "SAW"], // 焊接方法
            hcMaterial: ["ER308L Φ2.4", "E308-16 Φ3.2", "H08Mn2SiA Φ4.0"], // 焊接材料
            wpsNo: "WPS-PV-1/Rev.0", // 工艺规程编号
            pqrNo: "PQR-PV-1-2026", // 工艺评定编号
            recWpq: "QW-309.1,QW-311.1", // 推荐焊工资格
            ndtReq: "1% RT Ⅱ级,20% UT Ⅰ级", // 无损检测要求
            deStatus: 1, // 定额状态取值  0 1
            editField: "",
            children: [
              {
                id: 1.1,
                gNo: 1.1, // 序
                hfNo: "J-001", // 接头编号
                baseMaterial: ["Q345R δ=6×15×60", "Q345R δ=10×18×80"],
                weldProcess: ["GTAW", "SMAW"], // 焊接方法
                hcMaterial: ["ER308L Φ2.4", "E308-16 Φ3.2"], // 焊接材料
                wpsNo: "WPS-PV-1/Rev.0", // 工艺规程
                pqrNo: "PQR-PV-1-2026", // 工艺评定
                recWpq: "QW-309.1", // 推荐焊工资格
                ndtReq: "1% RT Ⅱ级", // 无损检测要求
                revStatus: "0.1", // 版本状态
                deStatus: 0, // 定额状态
                editField: "",
              },
              {
                id: 1.2,
                gNo: 1.2, // 序
                hfNo: "J-002", // 接头编号
                baseMaterial: ["Q345R δ=6×15×60", "Q345R δ=10×18×80"],
                weldProcess: ["SAW"], // 焊接方法
                hcMaterial: ["H08Mn2SiA Φ4.0"], // 焊接材料
                wpsNo: "WPS-PV-1/Rev.0", // 工艺规程
                pqrNo: "PQR-PV-1-2026", // 工艺评定
                recWpq: "QW-311.1", // 推荐焊工资格
                ndtReq: "20% UT Ⅰ级", // 无损检测要求
                revStatus: "0.5", // 版本状态
                deStatus: 1, // 定额状态
                editField: "",
              },
            ],
          },
          {
            id: 2,
            gNo: 2, // 序
            hfNo: "J-005,J-006,J-007", // 接头编号
            baseMaterial: ["Q355B φ57×3.5", "Q355B φ89×4"],
            weldProcess: ["SMAW+FCAW-G", "SMAW", "SAW"], // 焊接方法
            hcMaterial: [
              "E4315 Φ3.2",
              "E5015 Φ4.0",
              "E5016 Φ5.0",
              "H08MnA Φ4.0",
            ], // 焊接材料
            wpsNo: "WPS-STEEL-2/Rev.0", // 工艺规程
            pqrNo: "PQR-STEEL-2-2026", // 工艺评定
            recWpq: "QW-304.1,QW-315.2,QW-311.1", // 推荐焊工资格
            ndtReq: "20% RT Ⅱ级,1% PT Ⅰ级,50% UT Ⅱ级", // 无损检测要求
            revStatus: "2", // 版本状态取值 1 2 3 4 5
            deStatus: 0, // 定额状态取值  0 1
            editField: "",
            children: [
              {
                id: 2.1,
                gNo: 2.3, // 序
                hfNo: "J-005", // 接头编号
                baseMaterial: ["Q355B φ57×3.5", "Q355B φ89×4"],
                weldProcess: ["SMAW+FCAW-G"], // 焊接方法
                hcMaterial: ["E4315 Φ3.2", "E5015 Φ4.0"], // 焊接材料
                wpsNo: "WPS-STEEL-2/Rev.0", // 工艺规程
                pqrNo: "PQR-STEEL-2-2026", // 工艺评定
                recWpq: "QW-304.1", // 推荐焊工资格
                ndtReq: "20% RT Ⅱ级", // 无损检测要求
                revStatus: "2.1", // 版本状态
                deStatus: 1, //定额状态
                editField: "",
              },
              {
                id: 2.2,
                gNo: 2.4, // 序
                hfNo: "J-006", // 接头编号
                baseMaterial: ["Q355B φ57×3.5", "Q355B φ89×4"],
                weldProcess: ["SMAW"], // 焊接方法
                hcMaterial: ["E5016 Φ5.0"], // 焊接材料
                wpsNo: "WPS-STEEL-2/Rev.0", // 工艺规程
                pqrNo: "PQR-STEEL-2-2026", // 工艺评定
                recWpq: "QW-315.2", // 推荐焊工资格
                ndtReq: "1% PT Ⅰ级", // 无损检测要求
                revStatus: "2.2", // 版本状态
                deStatus: 0, // 定额状态
                editField: "",
              },
              {
                id: 2.3,
                gNo: 2.5, // 序
                hfNo: "J-007", // 新增接头编号
                baseMaterial: ["Q355B φ57×3.5", "Q355B φ89×4"],
                weldProcess: ["SAW"], // 新增焊接方法
                hcMaterial: ["H08MnA Φ4.0"], // 新增焊材
                wpsNo: "WPS-STEEL-2/Rev.0", // 工艺规程
                pqrNo: "PQR-STEEL-2-2026", // 工艺评定
                recWpq: "QW-311.1", // 新增焊工资格
                ndtReq: "50% UT Ⅱ级", // 新增检测要求
                revStatus: "2.3", // 新增版本状态
                deStatus: 1, // 新增定额状态
                editField: "",
              },
            ],
          },
          {
            id: 3,
            gNo: 3, // 序
            hfNo: "J-008", // 接头编号
            baseMaterial: ["Q235B δ=8×20×1", "Q355B δ=14×22×110"],
            weldProcess: ["SMAW+FCAW-G"], // 焊接方法
            hcMaterial: ["E4315 Φ3.2", "E5015 Φ4.0", "E5016 Φ5.0"], // 焊接材料
            wpsNo: "WPS-STEEL-2/Rev.0", // 工艺规程
            pqrNo: "PQR-STEEL-2-2026", // 工艺评定
            recWpq: "QW-304.1,QW-315.2", // 焊工资格
            ndtReq: "20% RT Ⅱ级,1% PT Ⅰ级", // 检测要求
            revStatus: "2", // 版本状态取值 1 2 3 4 5
            deStatus: 0, // 定额状态取值  0 1
            editField: "",
            children: [
              {
                id: 3.1,
                gNo: 3.6, // 序
                hfNo: "J-008", // 接头编号
                baseMaterial: ["Q235B δ=8×20×1", "Q355B δ=14×22×110"],
                weldProcess: ["SMAW+FCAW-G"], //   焊接方法
                hcMaterial: ["E4315 Φ3.2", "E5015 Φ4.0"], // 焊接材料
                wpsNo: "WPS-STEEL-2/Rev.0", // 工艺规程
                pqrNo: "PQR-STEEL-2-2026", // 工艺评定
                recWpq: "QW-304.1", //  焊工资格
                ndtReq: "20% RT Ⅱ级", // 检测要求
                revStatus: "1.2", // 版本状态
                deStatus: 1, // 定额状态
                editField: "",
              },
            ],
          },
          {
            id: 4,
            gNo: 4, // 序
            hfNo: "J009,J010,J011,J012,J013,J014", // 接头编号
            baseMaterial: ["Q460C δ=12×20×90", "15CrMo δ=16×22×1"],
            weldProcess: ["ESW"], // 焊接方法
            hcMaterial: ["HJ431 Φ3.0", "HJ350 Φ4.0"], // 焊接材料
            wpsNo: "WPS-MECH-4/Rev.0", // 工艺规程
            pqrNo: "PQR-MECH-4-2026", // 工艺评定
            recWpq: "QW-321.1", // 推荐焊工资格
            ndtReq: "1% TOFD Ⅰ级", // 无损检测要求
            revStatus: "", // 版本状态取值 1 2 3 4 5
            deStatus: 1, // 定额状态取值  0 1
            editField: "",
          },
          {
            id: 5,
            gNo: 5, // 序
            hfNo: "J015,J016,J017", // 接头编号
            baseMaterial: ["Q370qE δ=8×20×80", "Q420qD δ=12×20×90"],
            weldProcess: ["GMAW-P"], // 焊接方法
            hcMaterial: ["ER50-6 Φ1.2", "ER55-B2 Φ1.6"], // 焊接材料
            wpsNo: "WPS-BRIDGE-5/Rev.0", // 工艺规程
            pqrNo: "PQR-BRIDGE-5-2026", // 工艺评定
            recWpq: "QW-309.3", // 推荐焊工资格
            ndtReq: "30% CT Ⅰ级", // 无损检测要求
            revStatus: "", // 版本状态取值 1 2 3 4 5
            deStatus: 0, // 定额状态取值  0 1
            editField: "",
          },
          {
            id: 6,
            gNo: 6, // 序
            hfNo: "J018,J019", // 接头编号
            baseMaterial: ["H13 φ51×3", "4Cr5MoSiV1 δ=8×20×80"],
            weldProcess: ["LBW"], // 焊接方法
            hcMaterial: ["NiCrMo-1 Φ0.8", "NiCrFe-2 Φ1.0"], // 焊接材料
            wpsNo: "WPS-MOLD-6/Rev.0", // 工艺规程
            pqrNo: "PQR-MOLD-6-2026", // 工艺评定
            recWpq: "QW-329.1", // 推荐焊工资格
            ndtReq: "1% PAUT Ⅰ级", // 无损检测要求
            revStatus: "", // 版本状态取值 1 2 3 4 5
            deStatus: 1, // 定额状态取值 0 1
            editField: "",
          },
          {
            id: 7,
            gNo: 7, // 序
            hfNo: "J020", // 接头编号
            baseMaterial: ["20HR φ114×5", "16MnHR δ=12×20×90"],
            weldProcess: ["EBW"], // 焊接方法
            hcMaterial: ["CrNiMo-3 Φ0.6", "CrMoV-1 Φ0.7"], // 焊接材料
            wpsNo: "WPS-NUCLEAR-7/Rev.0", // 工艺规程
            pqrNo: "PQR-NUCLEAR-7-2026", // 工艺评定
            recWpq: "QW-330.1", // 推荐焊工资格
            ndtReq: "1% RT Ⅰ级+1% UT Ⅰ级", // 无损检测要求
            revStatus: "", // 版本状态取值：1 2 3 4 5
            deStatus: 0, // 定额状态取值0 1
            editField: "",
          },
          {
            id: 8,
            gNo: 8, // 序
            hfNo: "J-001,J-002", // 接头编号
            baseMaterial: ["Q345R δ=2×1250×60", "S30408 δ=4×15×60"],
            weldProcess: ["GTAW", "SMAW", "SAW"], // 焊接方法
            hcMaterial: ["ER308L Φ2.4", "E308-16 Φ3.2", "H08Mn2SiA Φ4.0"], // 焊接材料
            wpsNo: "WPS-PV-1/Rev.0", // 工艺规程编号
            pqrNo: "PQR-PV-1-2026", // 工艺评定编号
            recWpq: "QW-309.1,QW-311.1", // 推荐焊工资格
            ndtReq: "1% RT Ⅱ级,20% UT Ⅰ级", // 无损检测要求
            deStatus: 1, // 定额状态取值  0 1
            editField: "",
            children: [
              {
                id: 8.1,
                gNo: 8.7, // 序
                hfNo: "J-001", // 接头编号
                baseMaterial: ["Q345R δ=2×1250×60", "S30408 δ=4×15×60"],
                weldProcess: ["GTAW", "SMAW"], // 焊接方法
                hcMaterial: ["ER308L Φ2.4", "E308-16 Φ3.2"], // 焊接材料
                wpsNo: "WPS-PV-1/Rev.0", // 工艺规程
                pqrNo: "PQR-PV-1-2026", // 工艺评定
                recWpq: "QW-309.1", // 推荐焊工资格
                ndtReq: "1% RT Ⅱ级", // 无损检测要求
                revStatus: "0.1", // 版本状态
                deStatus: 0, // 定额状态
                editField: "",
              },
              {
                id: 8.2,
                gNo: 8.8, // 序
                hfNo: "J-002", // 接头编号
                baseMaterial: ["Q345R δ=2×1250×60", "S30408 δ=4×15×60"],
                weldProcess: ["SAW"], // 焊接方法
                hcMaterial: ["H08Mn2SiA Φ4.0"], // 焊接材料
                wpsNo: "WPS-PV-1/Rev.0", // 工艺规程
                pqrNo: "PQR-PV-1-2026", // 工艺评定
                recWpq: "QW-311.1", // 推荐焊工资格
                ndtReq: "20% UT Ⅰ级", // 无损检测要求
                revStatus: "0.5", // 版本状态
                deStatus: 1, // 定额状态
                editField: "",
              },
            ],
          },
          {
            id: 9,
            gNo: 9, // 序
            hfNo: "J-001,J-002", // 接头编号
            baseMaterial: ["Q345R φ48×3.5", "S30408 φ45×3"],
            weldProcess: ["GTAW", "SMAW", "SAW"], // 焊接方法
            hcMaterial: ["ER308L Φ2.4", "E308-16 Φ3.2", "H08Mn2SiA Φ4.0"], // 焊接材料
            wpsNo: "WPS-PV-1/Rev.0", // 工艺规程编号
            pqrNo: "PQR-PV-1-2026", // 工艺评定编号
            recWpq: "QW-309.1,QW-311.1", // 推荐焊工资格
            ndtReq: "1% RT Ⅱ级,20% UT Ⅰ级", // 无损检测要求
            deStatus: 1, // 定额状态取值  0 1
            editField: "",
            children: [
              {
                id: 9.1,
                gNo: 9.9, // 序
                hfNo: "J-001", // 接头编号
                baseMaterial: ["Q345R φ48×3.5", "S30408 φ45×3"],
                weldProcess: ["GTAW", "SMAW"], // 焊接方法
                hcMaterial: ["ER308L Φ2.4", "E308-16 Φ3.2"], // 焊接材料
                wpsNo: "WPS-PV-1/Rev.0", // 工艺规程
                pqrNo: "PQR-PV-1-2026", // 工艺评定
                recWpq: "QW-309.1", // 推荐焊工资格
                ndtReq: "1% RT Ⅱ级", // 无损检测要求
                revStatus: "0.1", // 版本状态
                deStatus: 0, // 定额状态
                editField: "",
              },
              {
                id: 9.2,
                gNo: 9.1, // 序
                hfNo: "J-002", // 接头编号
                baseMaterial: ["Q345R φ48×3.5", "S30408 φ45×3"],
                weldProcess: ["SAW"], // 焊接方法
                hcMaterial: ["H08Mn2SiA Φ4.0"], // 焊接材料
                wpsNo: "WPS-PV-1/Rev.0", // 工艺规程
                pqrNo: "PQR-PV-1-2026", // 工艺评定
                recWpq: "QW-311.1", // 推荐焊工资格
                ndtReq: "20% UT Ⅰ级", // 无损检测要求
                revStatus: "0.5", // 版本状态
                deStatus: 1, // 定额状态
                editField: "",
              },
            ],
          },
          {
            id: 10,
            gNo: 10, // 序
            hfNo: "J020,J021,J022,J023", // 接头编号
            baseMaterial: ["20HR φ219×8", "16MnHR δ=2×15×60"],
            weldProcess: ["EBW"], // 焊接方法
            hcMaterial: ["CrNiMo-3 Φ0.6", "CrMoV-1 Φ0.7"], // 焊接材料
            wpsNo: "WPS-NUCLEAR-7/Rev.0", // 工艺规程
            pqrNo: "PQR-NUCLEAR-7-2026", // 工艺评定
            recWpq: "QW-330.1", // 推荐焊工资格
            ndtReq: "1% RT Ⅰ级+1% UT Ⅰ级", // 无损检测要求
            revStatus: "", // 版本状态取值：1 2 3 4 5
            deStatus: 0, // 定额状态取值0 1
            editField: "",
          },
        ],
      }).rows;

      return {
        code: 200,
        msg: "操作成功",
        data: rows,
      };
    },
  },
  // 删除表格行
  {
    url: "/api/deleteNodeRows",
    method: "delete",
    response: ({ query, body }) => {
      const rawIds = query?.ids ?? body?.ids ?? "";
      const ids = String(rawIds)
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

      if (!ids.length) {
        return {
          code: 500,
          msg: "ids不能为空",
        };
      }

      return {
        code: 200,
        msg: "删除成功",
        data: {
          ids,
          count: ids.length,
        },
      };
    },
  },
  // 保存节点列表
  {
    url: "/api/saveNodeList",
    method: "post",
    response: ({ body }) => {
      const tableData = Array.isArray(body) ? body : body?.tableData;

      if (!Array.isArray(tableData)) {
        return {
          code: 500,
          msg: "tableData不能为空，且必须为数组",
        };
      }

      return {
        code: 200,
        msg: "保存成功",
        data: {
          count: tableData.length,
          savedAt: new Date().toISOString(),
        },
      };
    },
  },
  // 修改行数据
  {
    url: "/api/updateNodeRow",
    method: "post",
    response: ({ body }) => {
      const rowData = body?.rowData ?? body;

      if (!rowData || !rowData.id) {
        return {
          code: 500,
          msg: "rowData不能为空，且必须包含id字段",
        };
      }

      return {
        code: 200,
        msg: "更新成功",
        data: {
          ...rowData,
          updatedAt: new Date().toISOString(),
        },
      };
    },
  },
  // 获取接头编号未确定项
  {
    url: "/api/getHfNoUnTags",
    method: "get",
    response: () => {
      return {
        code: 200,
        msg: "success",
        data: [
          {
            id: "@guid",
            codeArr: [
              { name: "J-003", version: "0.8" },
              { name: "J-004", version: "0.9" },
            ],
          },
          {
            id: "@guid",
            codeArr: [
              { name: "J-024", version: "0.8" },
              { name: "J-025", version: "0.9" },
            ],
          },
          {
            id: "@guid",
            codeArr: [
              { name: "A-001", version: "0.8" },
              { name: "A-002", version: "0.9" },
            ],
          },
          {
            id: "@guid",
            codeArr: [
              { name: "B-101", version: "0.8" },
              { name: "B-102", version: "0.9" },
              { name: "B-103", version: "0.9" },
            ],
          },
        ],
      };
    },
  },
  // 获取母材待选项
  {
    url: "/api/getBaseMaterialOptions",
    method: "get",
    response: ({ query }) => {
      const info = String(query?.info ?? "")
        .trim()
        .toLowerCase();
      const data = {
        grade: [
          // 母材牌号
          "Q345R",
          "Q355B",
          "Q235B",
          "Q460C",
          "15CrMo",
          "Q370qE",
          "Q420qD",
          "H13",
          "4Cr5MoSiV1",
          "20HR",
          "16MnHR",
          "S30408",
        ],
        specs: [
          // 母材规格
          "δ=6×15×60",
          "δ=10×18×80",
          "φ57×3.5",
          "φ89×4",
          "δ=8×20×1",
          "δ=14×22×110",
          "δ=12×20×90",
          "δ=16×22×1",
          "δ=8×20×80",
          "φ51×3",
          "φ114×5",
          "δ=2×1250×60",
          "δ=4×15×60",
          "φ48×3.5",
          "φ45×3",
          "φ219×8",
          "δ=2×15×60",
        ],
      };

      if (info) {
        data.grade = (data.grade || []).filter((item) =>
          String(item ?? "")
            .toLowerCase()
            .includes(info)
        );
      }

      return {
        code: 200,
        msg: "success",
        data,
      };
    },
  },
  // 获取焊接方法的列表
  {
    url: "/api/getWeldMethodOptions",
    method: "get",
    response: () => {
      return {
        code: 200,
        msg: "success",
        data: [
          "GTAW+SMAW+SAW",
          "GTAW+SMAW",
          "SAW",
          "SMAW+FCAW-G",
          "SMAW",
          "ESW",
          "GMAW-P",
          "LBW",
          "EBW",
          "GTAW",
          "FCAW-G",
          "SMAW+SAW",
          "GTAW+SAW",
          "GMAW",
          "GTAW+GMAW",
          "FCAW",
          "SMAW+FCAW",
          "GTAW+SMAW+GMAW",
          "SAW+FCAW-G",
          "PAW",
          "RW",
        ],
      };
    },
  },
  // 获取焊接材料待选项
  {
    url: "/api/getWeldMaterialOptions",
    method: "get",
    response: ({ query }) => {
      const info = String(query?.info ?? "")
        .trim()
        .toLowerCase();

      let data = [
        "ER308L Φ2.4",
        "E308-16 Φ3.2",
        "H08Mn2SiA Φ4.0",
        "E4315 Φ3.2",
        "E5015 Φ4.0",
        "E5016 Φ5.0",
        "H08MnA Φ4.0",
        "HJ431 Φ3.0",
        "HJ350 Φ4.0",
        "ER50-6 Φ1.2",
        "ER55-B2 Φ1.6",
        "NiCrMo-1 Φ0.8",
        "NiCrFe-2 Φ1.0",
        "CrNiMo-3 Φ0.6",
        "CrMoV-1 Φ0.7",
        "ER309L Φ2.4",
        "E309-16 Φ3.2",
        "H10Mn2 Φ4.0",
        "E7018 Φ4.0",
        "ER316L Φ1.2",
        "E316-15 Φ3.2",
        "H08A Φ3.0",
        "ER80S-B2 Φ1.6",
        "E6013 Φ2.5",
        "NiMo-3 Φ1.0",
        "ERNiCrMo-4 Φ2.4",
        "E2209-16 Φ3.2",
      ];

      if (info) {
        data = data.filter((item) => item.toLowerCase().includes(info));
      }

      return {
        code: 200,
        msg: "success",
        data,
      };
    },
  },
  // 获取无损检测要求待选项
  {
    url: "/api/getNdtReqOptions",
    method: "get",
    response: ({ query }) => {
      const info = String(query?.info ?? "")
        .trim()
        .toLowerCase();

      let data = [
        "1% RT Ⅱ级,20% UT Ⅰ级",
        "1% RT Ⅱ级",
        "20% UT Ⅰ级",
        "20% RT Ⅱ级,1% PT Ⅰ级,50% UT Ⅱ级",
        "20% RT Ⅱ级",
        "1% PT Ⅰ级",
        "50% UT Ⅱ级",
        "20% RT Ⅱ级,1% PT Ⅰ级",
        "1% TOFD Ⅰ级",
        "30% CT Ⅰ级",
        "1% PAUT Ⅰ级",
        "1% RT Ⅰ级+1% UT Ⅰ级",
      ];

      if (info) {
        data = data.filter((item) => item.toLowerCase().includes(info));
      }

      return {
        code: 200,
        msg: "success",
        data,
      };
    },
  },
];
