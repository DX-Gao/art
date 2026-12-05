// 表格列配置
export const columns = [
  {
    columnCode: "gNo",
    columnDesc: "序",
    columnId: 10,
    columnName: "序",
    columnWidth: 100,
    columnNameEn: "gNo",
    columnOrderBy: 0,
    columnSort: "gNo",
    slot: "gNo",
    headerSlot: "gNo_HEADER",
    columnStatic: "left",
  },
  {
    columnCode: "hfNo",
    columnDesc: "接头编号",
    columnId: 10,
    columnName: "接头编号",
    columnWidth: 150,
    columnNameEn: "hfNo",
    columnOrderBy: 3,
    columnSort: "STRING",
    slot: "hfNo",
    columnStatic: "left",
  },
  {
    columnCode: "baseMaterial",
    columnDesc: "母材",
    columnId: 10,
    columnName: "母材",
    columnWidth: 170,
    columnNameEn: "baseMaterial",
    columnOrderBy: 3,
    columnSort: "STRING",
    slot: "baseMaterial",
    showOverflowTooltip: false,
    align: "left",
  },
  {
    columnCode: "weldProcess",
    columnDesc: "焊接方法",
    columnId: 10,
    columnName: "焊接方法",
    columnWidth: 190,
    columnNameEn: "weldProcess",
    columnOrderBy: 3,
    columnSort: "STRING",
    slot: "weldProcess",
  },
  {
    columnCode: "hcMaterial",
    columnDesc: "焊接材料",
    columnId: 10,
    columnName: "焊接材料",
    columnWidth: 220,
    columnNameEn: "hcMaterial",
    columnOrderBy: 3,
    columnSort: "STRING",
    slot: "hcMaterial",
  },
  {
    columnCode: "wpsNo",
    columnDesc: "工艺规程",
    columnId: 10,
    columnWidth: 250,
    columnName: "工艺规程",
    columnNameEn: "wpsNo",
    columnOrderBy: 3,
    columnSort: "STRING",
    slot: "wpsNo",
  },
  {
    columnCode: "pqrNo",
    columnDesc: "工艺评定",
    columnId: 10,
    columnWidth: 150,
    columnName: "工艺评定",
    columnNameEn: "pqrNo",
    columnOrderBy: 3,
    columnSort: "STRING",
    slot: "pqrNo",
  },
  {
    columnCode: "recWpq",
    columnDesc: "推荐焊工资格",
    columnId: 10,
    columnWidth: 160,
    columnName: "推荐焊工资格",
    columnNameEn: "recWpq",
    columnOrderBy: 3,
    columnSort: "STRING",
    slot: "recWpq",
  },
  {
    columnCode: "ndtReq",
    columnDesc: "无损检测要求",
    columnId: 10,
    columnName: "无损检测要求",
    columnNameEn: "ndtReq",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnWidth: 200,
    slot: "ndtReq",
  },
  {
    columnCode: "revStatus",
    columnDesc: "版本状态",
    columnId: 10,
    columnName: "版本状态",
    columnNameEn: "revStatus",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnWidth: 160,
    slot: "revStatus",
  },

  {
    columnCode: "isNcrNew",
    columnDesc: "是否NCR",
    columnId: 10,
    columnName: "是否NCR",
    columnNameEn: "isNcrNew",
    columnOrderBy: 3,
    columnSort: "STRING",
    columnWidth: 160,
    slot: "isNcrNew",
  },
  {
    columnCode: "deStatus",
    columnDesc: "定额状态",
    columnId: 10,
    columnName: "定额状态",
    columnNameEn: "deStatus",
    columnWidth: 130,
    columnOrderBy: 3,
    columnSort: "STRING",
    slot: "deStatus",
  },
  {
    columnCode: "weBk",
    columnDesc: "工艺员备注",
    columnId: 10,
    columnName: "工艺员备注",
    columnNameEn: "weBk",
    columnOrderBy: 3,
    columnSort: "STRING",
  },
  // {
  //   columnCode: "NCR_MARK",
  //   columnDesc: "NCR 接头标记",
  //   columnId: 10,
  //   columnName: "NCR 接头标记",
  //   columnNameEn: "NCR_MARK",
  //   columnWidth: 160,
  //   columnOrderBy: 3,
  //   columnSort: "STRING",
  //   slot: "NCR_MARK",
  // },
]

export const tableList = [
  {
    id: 1,
    gNo: 1, // 序
    hfNo: "J-001,J-002", // 接头编号
    baseMaterial: [
      // 母材
      {
        baseName: "Q345R", // 压力容器专用碳钢
        model: "低合金高强度钢",
        modelId: 1,
        baseNameId: 2,
      },
      {
        baseName: "S30408", // 奥氏体不锈钢
        model: "奥氏体不锈钢",
        modelId: 3,
        baseNameId: 4,
      },
    ],
    weldProcess: "GTAW(氩弧焊),SMAW(手工电弧焊),SAW(埋弧焊)", // 焊接方法
    hcMaterial: "ER308L Φ2.4,E308-16 Φ3.2,H08Mn2SiA Φ4.0", // 焊接材料
    wpsNo: "WPS-PV-001/Rev.0", // 工艺规程编号
    pqrNo: "PQR-PV-001-2026", // 工艺评定编号
    recWpq: ["QW-309.1", "QW-311.1"], // 推荐焊工资格
    ndtReq: "100% RT Ⅱ级,20% UT Ⅰ级", // 无损检测要求
    deStatus: 1, // 定额状态取值  0 1
    editField: "",
    children: [
      {
        id: 1.1,
        gNo: 1.1, // 序
        hfNo: "J-001", // 接头编号
        baseMaterial: [
          // 母材
          {
            baseName: "Q345R",
            model: "中合金高强度钢",
            modelId: 5,
            baseNameId: 6,
          },
          {
            baseName: "S30408",
            model: "不锈钢",
            modelId: 7,
            baseNameId: 8,
          },
        ],
        weldProcess: "GTAW(氩弧焊),SMAW(手工电弧焊)", // 焊接方法
        hcMaterial: "ER308L Φ2.4,E308-16 Φ3.2", // 焊接材料
        wpsNo: "WPS-PV-001/Rev.0", // 工艺规程
        pqrNo: "PQR-PV-001-2026", // 工艺评定
        recWpq: ["QW-309.1"], // 推荐焊工资格
        ndtReq: "100% RT Ⅱ级", // 无损检测要求
        revStatus: "Rev.0.1", // 版本状态
        deStatus: 0, // 定额状态
        editField: "",
      },
      {
        id: 1.2,
        gNo: 1.2, // 序
        hfNo: "J-002", // 接头编号
        baseMaterial: [
          // 母材
          {
            baseName: "Q345R",
            model: "高合金高强度钢",
            modelId: 9,
            baseNameId: 10,
          },
          {
            baseName: "S30408",
            model: "碳钢",
            modelId: 11,
            baseNameId: 12,
          },
        ],
        weldProcess: "SAW(埋弧焊)", // 焊接方法
        hcMaterial: "H08Mn2SiA Φ4.0", // 焊接材料
        wpsNo: "WPS-PV-001/Rev.0", // 工艺规程
        pqrNo: "PQR-PV-001-2026", // 工艺评定
        recWpq: ["QW-311.1"], // 推荐焊工资格
        ndtReq: "20% UT Ⅰ级", // 无损检测要求
        revStatus: "Rev.0.5", // 版本状态
        deStatus: 1, // 定额状态
        editField: "",
      },
    ],
  },

  {
    id: 2,
    gNo: 2, // 序
    hfNo: "J-005,J-006,J-007", // 接头编号
    baseMaterial: [
      // 母材
      {
        baseName: "Q235B",
        model: "碳素结构钢",
        modelId: 13,
        baseNameId: 14,
      },
      {
        baseName: "Q355B",
        model: "低合金结构钢",
        modelId: 15,
        baseNameId: 16,
      },
    ],
    weldProcess: "SMAW(手工电弧焊)+FCAW-G(药芯焊丝气保焊),SMAW(手工电弧焊),SAW(埋弧焊)", // 焊接方法
    hcMaterial: "E4315 Φ3.2,E5015 Φ4.0,E5016 Φ5.0,H08MnA Φ4.0", // 焊接材料
    wpsNo: "WPS-STEEL-002/Rev.0", // 工艺规程
    pqrNo: "PQR-STEEL-002-2026", // 工艺评定
    recWpq: ["QW-304.1", "QW-315.2", "QW-311.1"], // 推荐焊工资格
    ndtReq: "20% RT Ⅱ级,100% PT Ⅰ级,50% UT Ⅱ级", // 无损检测要求
    revStatus: "2", // 版本状态取值 1 2 3 4 5
    deStatus: 0, // 定额状态取值  0 1
    editField: "",
    children: [
      {
        id: 2.1,
        gNo: 2.3, // 序
        hfNo: "J-005", // 接头编号
        baseMaterial: [
          // 母材
          {
            baseName: "Q235B",
            model: "碳素结构钢",
            modelId: 17,
            baseNameId: 18,
          },
          {
            baseName: "Q355B",
            model: "低合金结构钢",
            modelId: 19,
            baseNameId: 20,
          },
        ],
        weldProcess: "SMAW(手工电弧焊)+FCAW-G(药芯焊丝气保焊)", // 焊接方法
        hcMaterial: "E4315 Φ3.2,E5015 Φ4.0", // 焊接材料
        wpsNo: "WPS-STEEL-002/Rev.0", // 工艺规程
        pqrNo: "PQR-STEEL-002-2026", // 工艺评定
        recWpq: ["QW-304.1"], // 推荐焊工资格
        ndtReq: "20% RT Ⅱ级", // 无损检测要求
        revStatus: "Rev.2.1", // 版本状态
        deStatus: 1, //定额状态
        editField: "",
      },
      {
        id: 2.2,
        gNo: 2.4, // 序
        hfNo: "J-006", // 接头编号
        baseMaterial: [
          // 母材
          {
            baseName: "Q235B",
            model: "碳素结构钢",
            modelId: 21,
            baseNameId: 22,
          },
          {
            baseName: "Q355B",
            model: "结构钢",
            modelId: 23,
            baseNameId: 24,
          },
        ],
        weldProcess: "SMAW(手工电弧焊)", // 焊接方法
        hcMaterial: "E5016 Φ5.0", // 焊接材料
        wpsNo: "WPS-STEEL-002/Rev.0", // 工艺规程
        pqrNo: "PQR-STEEL-002-2026", // 工艺评定
        recWpq: ["QW-315.2"], // 推荐焊工资格
        ndtReq: "100% PT Ⅰ级", // 无损检测要求
        revStatus: "Rev.2.2", // 版本状态
        deStatus: 0, // 定额状态
        editField: "",
      },
      {
        id: 2.3,
        gNo: 2.5, // 序
        hfNo: "J-007", // 新增接头编号
        baseMaterial: [
          // 母材
          {
            baseName: "Q235B",
            model: "碳素结构钢",
            modelId: 25,
            baseNameId: 26,
          },
          {
            baseName: "Q355B",
            model: "圆钢",
            modelId: 27,
            baseNameId: 28,
          },
        ],
        weldProcess: "SAW(埋弧焊)", // 新增焊接方法
        hcMaterial: "H08MnA Φ4.0", // 新增焊材
        wpsNo: "WPS-STEEL-002/Rev.0", // 工艺规程
        pqrNo: "PQR-STEEL-002-2026", // 工艺评定
        recWpq: ["QW-311.1"], // 新增焊工资格
        ndtReq: "50% UT Ⅱ级", // 新增检测要求
        revStatus: "Rev.2.3", // 新增版本状态
        deStatus: 1, // 新增定额状态
        editField: "",
      },
    ],
  },
  {
    id: 3,
    gNo: 3, // 序
    hfNo: "J-008", // 接头编号
    baseMaterial: [
      // 母材
      {
        baseName: "Q235B", // 子节点
        model: "碳素结构钢",
        modelId: 29,
        baseNameId: 30,
      },
      {
        baseName: "Q355B", // 子节点
        model: "合金钢",
        modelId: 31,
        baseNameId: 32,
      },
    ],
    weldProcess: "SMAW(手工电弧焊)+FCAW-G(药芯焊丝气保焊)", // 焊接方法
    hcMaterial: "E4315 Φ3.2,E5015 Φ4.0,E5016 Φ5.0", // 焊接材料
    wpsNo: "WPS-STEEL-002/Rev.0", // 工艺规程
    pqrNo: "PQR-STEEL-002-2026", // 工艺评定
    recWpq: ["QW-304.1", "QW-315.2"], // 焊工资格
    ndtReq: "20% RT Ⅱ级,100% PT Ⅰ级", // 检测要求
    revStatus: "2", // 版本状态取值 1 2 3 4 5
    deStatus: 0, // 定额状态取值  0 1
    editField: "",
    children: [
      {
        id: 3.1,
        gNo: 3.6, // 序
        hfNo: "J-008", // 接头编号
        baseMaterial: [
          // 母材
          {
            baseName: "Q235B",
            model: "碳素结构钢",
            modelId: 33,
            baseNameId: 34,
          },
          {
            baseName: "Q355B",
            model: "低合金碳钢",
            modelId: 35,
            baseNameId: 36,
          },
        ],
        weldProcess: "SMAW(手工电弧焊)+FCAW-G(药芯焊丝气保焊)", //   焊接方法
        hcMaterial: "E4315 Φ3.2,E5015 Φ4.0", // 焊接材料
        wpsNo: "WPS-STEEL-002/Rev.0", // 工艺规程
        pqrNo: "PQR-STEEL-002-2026", // 工艺评定
        recWpq: ["QW-304.1"], //  焊工资格
        ndtReq: "20% RT Ⅱ级", // 检测要求
        revStatus: "Rev.1.2", // 版本状态
        deStatus: 1, // 定额状态
        editField: "",
      },
    ],
  },

  {
    id: 4,
    gNo: 4, // 序
    hfNo: "J009,J010,J011,J012,J013,J014", // 接头编号
    baseMaterial: [
      // 母材
      {
        baseName: "Q460C",
        model: "高强度结构钢",
        modelId: 37,
        baseNameId: 38,
      },
      {
        baseName: "15CrMo",
        model: "合金圆钢",
        modelId: 39,
        baseNameId: 40,
      },
    ],
    weldProcess: "ESW(电渣焊)", // 焊接方法
    hcMaterial: "HJ431 Φ3.0,HJ350 Φ4.0", // 焊接材料
    wpsNo: "WPS-MECH-004/Rev.0", // 工艺规程
    pqrNo: "PQR-MECH-004-2026", // 工艺评定
    recWpq: ["QW-321.1"], // 推荐焊工资格
    ndtReq: "100% TOFD Ⅰ级", // 无损检测要求
    revStatus: "", // 版本状态取值 1 2 3 4 5
    deStatus: 1, // 定额状态取值  0 1
    editField: "",
  },

  {
    id: 5,
    gNo: 5, // 序
    hfNo: "J015,J016,J017", // 接头编号
    baseMaterial: [
      // 母材
      {
        baseName: "Q370qE",
        model: "桥梁用结构钢",
        modelId: 41,
        baseNameId: 42,
      },
      {
        baseName: "Q420qD",
        model: "高强度桥梁钢",
        modelId: 43,
        baseNameId: 44,
      },
    ],
    weldProcess: "GMAW-P(脉冲气保焊)", // 焊接方法
    hcMaterial: "ER50-6 Φ1.2,ER55-B2 Φ1.6", // 焊接材料
    wpsNo: "WPS-BRIDGE-005/Rev.0", // 工艺规程
    pqrNo: "PQR-BRIDGE-005-2026", // 工艺评定
    recWpq: ["QW-309.3"], // 推荐焊工资格
    ndtReq: "30% CT Ⅰ级", // 无损检测要求
    revStatus: "", // 版本状态取值 1 2 3 4 5
    deStatus: 0, // 定额状态取值  0 1
    editField: "",
  },

  {
    id: 6,
    gNo: 6, // 序
    hfNo: "J018,J019", // 接头编号
    baseMaterial: [
      // 母材
      {
        baseName: "H13",
        model: "热作模具钢",
        modelId: 45,
        baseNameId: 46,
      },
      {
        baseName: "4Cr5MoSiV1",
        model: "合金模具钢",
        modelId: 47,
        baseNameId: 48,
      },
    ],
    weldProcess: "LBW(激光焊)", // 焊接方法
    hcMaterial: "NiCrMo-1 Φ0.8,NiCrFe-2 Φ1.0", // 焊接材料
    wpsNo: "WPS-MOLD-006/Rev.0", // 工艺规程
    pqrNo: "PQR-MOLD-006-2026", // 工艺评定
    recWpq: ["QW-329.1"], // 推荐焊工资格
    ndtReq: "100% PAUT Ⅰ级", // 无损检测要求
    revStatus: "", // 版本状态取值 1 2 3 4 5
    deStatus: 1, // 定额状态取值 0 1
    editField: "",
  },

  {
    id: 7,
    gNo: 7, // 序
    hfNo: "J020,J021,J022,J023", // 接头编号
    baseMaterial: [
      // 母材
      {
        baseName: "20HR",
        model: "核电用碳素钢",
        modelId: 49,
        baseNameId: 50,
      },
      {
        baseName: "16MnHR",
        model: "核电用低合金钢",
        modelId: 51,
        baseNameId: 52,
      },
    ],
    weldProcess: "EBW(电子束焊)", // 焊接方法
    hcMaterial: "CrNiMo-3 Φ0.6,CrMoV-1 Φ0.7", // 焊接材料
    wpsNo: "WPS-NUCLEAR-007/Rev.0", // 工艺规程
    pqrNo: "PQR-NUCLEAR-007-2026", // 工艺评定
    recWpq: ["QW-330.1"], // 推荐焊工资格
    ndtReq: "100% RT Ⅰ级+100% UT Ⅰ级", // 无损检测要求
    revStatus: "", // 版本状态取值：1 2 3 4 5
    deStatus: 0, // 定额状态取值0 1
    editField: "",
  },
]
