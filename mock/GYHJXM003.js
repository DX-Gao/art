import Mock from "mockjs"

let G01List = [
  {
    id: 1,
    gNo: 1, // 序
    hfNo: "J-001,J-002", // 接头编号
    baseMaterial: ["Q345R Φ3.2", "Q345R Φ4.1"], // 母材
    weldProcess: ["GTAW", "SMAW", "SAW"], // 焊接方法
    hcMaterial: ["ER308L Φ2.4", "E308-16 Φ3.2", "H08Mn2SiA Φ4.0"], // 焊接材料
    wpsNo: "WPS-PV-1/Rev.0", // 工艺规程编号
    pqrNo: "PQR-PV-1-2026", // 工艺评定编号
    recWpq: ["QW-309.1", "QW-311.1"], // 推荐焊工资格
    ndtReq: ["1% RT Ⅱ级", "20% UT Ⅰ级"], // 无损检测要求
    deStatus: 1, // 定额状态取值  0 1
    editField: "",
    children: [
      {
        id: 1.1,
        gNo: 1.1, // 序
        hfNo: "J-001", // 接头编号
        baseMaterial: ["Q345R Φ3.2", "Q345R Φ4.1"],
        weldProcess: ["GTAW", "SMAW", "SAW"], // 焊接方法
        hcMaterial: ["ER308L Φ2.4", "E308-16 Φ3.2", "H08Mn2SiA Φ4.0"], // 焊接材料
        wpsNo: "WPS-PV-1/Rev.0", // 工艺规程
        pqrNo: "PQR-PV-1-2026", // 工艺评定
        recWpq: ["QW-309.1", "QW-311.1"], // 推荐焊工资格
        ndtReq: ["1% RT Ⅱ级", "20% UT Ⅰ级"], // 无损检测要求
        revStatus: "0.1", // 版本状态
        deStatus: 0, // 定额状态
        editField: "",
      },
      {
        id: 1.2,
        gNo: 1.2, // 序
        hfNo: "J-002", // 接头编号
        baseMaterial: ["Q345R Φ3.2", "Q345R Φ4.1"],
        weldProcess: ["GTAW", "SMAW", "SAW"], // 焊接方法
        hcMaterial: ["ER308L Φ2.4", "E308-16 Φ3.2", "H08Mn2SiA Φ4.0"], // 焊接材料
        wpsNo: "WPS-PV-1/Rev.0", // 工艺规程
        pqrNo: "PQR-PV-1-2026", // 工艺评定
        recWpq: ["QW-309.1", "QW-311.1"], // 推荐焊工资格
        ndtReq: ["1% RT Ⅱ级", "20% UT Ⅰ级"], // 无损检测要求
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
    baseMaterial: ["Q355B Φ3.5", "Q355B Φ0.8"],
    weldProcess: ["SMAW+FCAW-G", "SMAW", "SAW"], // 焊接方法
    hcMaterial: ["E4315 Φ3.2", "E5015 Φ4.0", "E5016 Φ5.0", "H08MnA Φ4.0"], // 焊接材料
    wpsNo: "WPS-STEEL-2/Rev.0", // 工艺规程
    pqrNo: "PQR-STEEL-2-2026", // 工艺评定
    recWpq: ["QW-304.1", "QW-315.2", "QW-311.1"], // 推荐焊工资格
    ndtReq: ["20% RT Ⅱ级", "1% PT Ⅰ级", "50% UT Ⅱ级"], // 无损检测要求
    revStatus: "2", // 版本状态取值 1 2 3 4 5
    deStatus: 0, // 定额状态取值  0 1
    editField: "",
    children: [
      {
        id: 2.1,
        gNo: 2.3, // 序
        hfNo: "J-005", // 接头编号
        baseMaterial: ["Q355B Φ3.5", "Q355B Φ0.8"],
        weldProcess: ["SMAW+FCAW-G", "SMAW", "SAW"], // 焊接方法
        hcMaterial: ["E4315 Φ3.2", "E5015 Φ4.0", "E5016 Φ5.0", "H08MnA Φ4.0"], // 焊接材料
        wpsNo: "WPS-STEEL-2/Rev.0", // 工艺规程
        pqrNo: "PQR-STEEL-2-2026", // 工艺评定
        recWpq: ["QW-304.1", "QW-315.2", "QW-311.1"], // 推荐焊工资格
        ndtReq: ["20% RT Ⅱ级", "1% PT Ⅰ级", "50% UT Ⅱ级"], // 无损检测要求
        revStatus: "2.1", // 版本状态
        deStatus: 1, //定额状态
        editField: "",
      },
      {
        id: 2.2,
        gNo: 2.4, // 序
        hfNo: "J-006", // 接头编号
        baseMaterial: ["Q355B Φ3.5", "Q355B Φ0.8"],
        weldProcess: ["SMAW+FCAW-G", "SMAW", "SAW"], // 焊接方法
        hcMaterial: ["E4315 Φ3.2", "E5015 Φ4.0", "E5016 Φ5.0", "H08MnA Φ4.0"], // 焊接材料
        wpsNo: "WPS-STEEL-2/Rev.0", // 工艺规程
        pqrNo: "PQR-STEEL-2-2026", // 工艺评定
        recWpq: ["QW-304.1", "QW-315.2", "QW-311.1"], // 推荐焊工资格
        ndtReq: ["20% RT Ⅱ级", "1% PT Ⅰ级", "50% UT Ⅱ级"], // 无损检测要求
        revStatus: "2.2", // 版本状态
        deStatus: 0, // 定额状态
        editField: "",
      },
      {
        id: 2.3,
        gNo: 2.5, // 序
        hfNo: "J-007", // 新增接头编号
        baseMaterial: ["Q355B Φ3.5", "Q355B Φ0.8"],
        weldProcess: ["SMAW+FCAW-G", "SMAW", "SAW"], // 新增焊接方法
        hcMaterial: ["E4315 Φ3.2", "E5015 Φ4.0", "E5016 Φ5.0", "H08MnA Φ4.0"], // 新增焊材
        wpsNo: "WPS-STEEL-2/Rev.0", // 工艺规程
        pqrNo: "PQR-STEEL-2-2026", // 工艺评定
        recWpq: ["QW-304.1", "QW-315.2", "QW-311.1"], // 新增焊工资格
        ndtReq: ["20% RT Ⅱ级", "1% PT Ⅰ级", "50% UT Ⅱ级"], // 新增检测要求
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
    baseMaterial: ["Q235B T0.5", "Q355B T2.6"],
    weldProcess: ["SMAW+FCAW-G"], // 焊接方法
    hcMaterial: ["E4315 Φ3.2", "E5015 Φ4.0", "E5016 Φ5.0"], // 焊接材料
    wpsNo: "", // 工艺规程
    pqrNo: "PQR-STEEL-2-2026", // 工艺评定
    recWpq: ["QW-304.1", "QW-315.2"], // 焊工资格
    ndtReq: ["20% RT Ⅱ级", "1% PT Ⅰ级"], // 检测要求
    revStatus: "2", // 版本状态取值 1 2 3 4 5
    deStatus: 0, // 定额状态取值  0 1
    editField: "",
    children: [
      {
        id: 3.1,
        gNo: 3.6, // 序
        hfNo: "J-008", // 接头编号
        baseMaterial: ["Q235B T0.5", "Q355B T2.6"],
        weldProcess: ["SMAW+FCAW-G"], //   焊接方法
        hcMaterial: ["E4315 Φ3.2", "E5015 Φ4.0", "E5016 Φ5.0"], // 焊接材料
        wpsNo: "WPS-STEEL-2/Rev.0", // 工艺规程
        pqrNo: "PQR-STEEL-2-2026", // 工艺评定
        recWpq: ["QW-304.1", "QW-315.2"], //  焊工资格
        ndtReq: ["20% RT Ⅱ级", "1% PT Ⅰ级"], // 检测要求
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
    baseMaterial: ["Q460C T5.5", "15CrMo T5.1"],
    weldProcess: ["ESW"], // 焊接方法
    hcMaterial: ["HJ431 Φ3.0", "HJ350 Φ4.0"], // 焊接材料
    wpsNo: "", // 工艺规程
    pqrNo: "PQR-MECH-4-2026", // 工艺评定
    recWpq: ["QW-321.1"], // 推荐焊工资格
    ndtReq: ["1% TOFD Ⅰ级"], // 无损检测要求
    revStatus: "", // 版本状态取值 1 2 3 4 5
    deStatus: 1, // 定额状态取值  0 1
    editField: "",
  },
  {
    id: 5,
    gNo: 5, // 序
    hfNo: "J015,J016,J017", // 接头编号
    baseMaterial: ["Q370qE Φ1.3", "Q420qD T5.5"],
    weldProcess: ["GMAW-P"], // 焊接方法
    hcMaterial: ["ER50-6 Φ1.2", "ER55-B2 Φ1.6"], // 焊接材料
    wpsNo: "WPS-BRIDGE-5/Rev.0", // 工艺规程
    pqrNo: "PQR-BRIDGE-5-2026", // 工艺评定
    recWpq: ["QW-309.3"], // 推荐焊工资格
    ndtReq: ["30% CT Ⅰ级"], // 无损检测要求
    revStatus: "", // 版本状态取值 1 2 3 4 5
    deStatus: 0, // 定额状态取值  0 1
    editField: "",
  },
  {
    id: 6,
    gNo: 6, // 序
    hfNo: "J018,J019", // 接头编号
    baseMaterial: ["H13 Φ1.6", "4Cr5MoSiV1 Φ1.3"],
    weldProcess: ["LBW"], // 焊接方法
    hcMaterial: ["NiCrMo-1 Φ0.8", "NiCrFe-2 Φ1.0"], // 焊接材料
    wpsNo: "WPS-MOLD-6/Rev.0", // 工艺规程
    pqrNo: "PQR-MOLD-6-2026", // 工艺评定
    recWpq: ["QW-329.1"], // 推荐焊工资格
    ndtReq: ["1% PAUT Ⅰ级"], // 无损检测要求
    revStatus: "", // 版本状态取值 1 2 3 4 5
    deStatus: 1, // 定额状态取值 0 1
    editField: "",
  },
  {
    id: 7,
    gNo: 7, // 序
    hfNo: "J020", // 接头编号
    baseMaterial: ["20HR T2.2", "16MnHR T5.5"],
    weldProcess: ["EBW"], // 焊接方法
    hcMaterial: ["CrNiMo-3 Φ0.6", "CrMoV-1 Φ0.7"], // 焊接材料
    wpsNo: "WPS-NUCLEAR-7/Rev.0", // 工艺规程
    pqrNo: "PQR-NUCLEAR-7-2026", // 工艺评定
    recWpq: ["QW-330.1"], // 推荐焊工资格
    ndtReq: ["1% RT Ⅰ级+1% UT Ⅰ级"], // 无损检测要求
    revStatus: "", // 版本状态取值：1 2 3 4 5
    deStatus: 0, // 定额状态取值0 1
    editField: "",
  },
  {
    id: 8,
    gNo: 8, // 序
    hfNo: "S-001,S-002", // 接头编号
    baseMaterial: ["Q345R T6.2", "S30408 T5.2"],
    weldProcess: ["GTAW", "SMAW", "SAW"], // 焊接方法
    hcMaterial: ["ER308L Φ2.4", "E308-16 Φ3.2", "H08Mn2SiA Φ4.0"], // 焊接材料
    wpsNo: "WPS-PV-1/Rev.0", // 工艺规程编号
    pqrNo: "PQR-PV-1-2026", // 工艺评定编号
    recWpq: ["QW-309.1", "QW-311.1"], // 推荐焊工资格
    ndtReq: ["1% RT Ⅱ级", "20% UT Ⅰ级"], // 无损检测要求
    deStatus: 1, // 定额状态取值  0 1
    editField: "",
    children: [
      {
        id: 8.1,
        gNo: 8.7, // 序
        hfNo: "J-001", // 接头编号
        baseMaterial: ["Q345R T6.2", "S30408 T5.2"],
        weldProcess: ["GTAW", "SMAW", "SAW"], // 焊接方法
        hcMaterial: ["ER308L Φ2.4", "E308-16 Φ3.2", "H08Mn2SiA Φ4.0"], // 焊接材料
        wpsNo: "WPS-PV-1/Rev.0", // 工艺规程
        pqrNo: "PQR-PV-1-2026", // 工艺评定
        recWpq: ["QW-309.1", "QW-311.1"], // 推荐焊工资格
        ndtReq: ["1% RT Ⅱ级", "20% UT Ⅰ级"], // 无损检测要求
        revStatus: "0.1", // 版本状态
        deStatus: 0, // 定额状态
        editField: "",
      },
      {
        id: 8.2,
        gNo: 8.8, // 序
        hfNo: "J-002", // 接头编号
        baseMaterial: ["Q345R T6.2", "S30408 T5.2"],
        weldProcess: ["GTAW", "SMAW", "SAW"], // 焊接方法
        hcMaterial: ["ER308L Φ2.4", "E308-16 Φ3.2", "H08Mn2SiA Φ4.0"], // 焊接材料
        wpsNo: "WPS-PV-1/Rev.0", // 工艺规程
        pqrNo: "PQR-PV-1-2026", // 工艺评定
        recWpq: ["QW-309.1", "QW-311.1"], // 推荐焊工资格
        ndtReq: ["1% RT Ⅱ级", "20% UT Ⅰ级"], // 无损检测要求
        revStatus: "0.5", // 版本状态
        deStatus: 1, // 定额状态
        editField: "",
      },
    ],
  },
  {
    id: 9,
    gNo: 9, // 序
    hfNo: "S-004,S-005", // 接头编号
    baseMaterial: ["Q345R Φ5.2", "S30408 Φ3.8"],
    weldProcess: ["GTAW", "SMAW", "SAW"], // 焊接方法
    hcMaterial: ["ER308L Φ2.4", "E308-16 Φ3.2", "H08Mn2SiA Φ4.0"], // 焊接材料
    wpsNo: "WPS-PV-1/Rev.0", // 工艺规程编号
    pqrNo: "PQR-PV-1-2026", // 工艺评定编号
    recWpq: ["QW-309.1", "QW-311.1"], // 推荐焊工资格
    ndtReq: ["1% RT Ⅱ级", "20% UT Ⅰ级"], // 无损检测要求
    deStatus: 1, // 定额状态取值  0 1
    editField: "",
    children: [
      {
        id: 9.1,
        gNo: 9.9, // 序
        hfNo: "J-001", // 接头编号
        baseMaterial: ["Q345R Φ5.2", "S30408 Φ3.8"],
        weldProcess: ["GTAW", "SMAW", "SAW"], // 焊接方法
        hcMaterial: ["ER308L Φ2.4", "E308-16 Φ3.2", "H08Mn2SiA Φ4.0"], // 焊接材料
        wpsNo: "WPS-PV-1/Rev.0", // 工艺规程
        pqrNo: "PQR-PV-1-2026", // 工艺评定
        recWpq: ["QW-309.1", "QW-311.1"], // 推荐焊工资格
        ndtReq: ["1% RT Ⅱ级", "20% UT Ⅰ级"], // 无损检测要求
        revStatus: "0.1", // 版本状态
        deStatus: 0, // 定额状态
        editField: "",
      },
      {
        id: 9.2,
        gNo: 9.1, // 序
        hfNo: "J-002", // 接头编号
        baseMaterial: ["Q345R Φ5.2", "S30408 Φ3.8"],
        weldProcess: ["GTAW", "SMAW", "SAW"], // 焊接方法
        hcMaterial: ["ER308L Φ2.4", "E308-16 Φ3.2", "H08Mn2SiA Φ4.0"], // 焊接材料
        wpsNo: "WPS-PV-1/Rev.0", // 工艺规程
        pqrNo: "PQR-PV-1-2026", // 工艺评定
        recWpq: ["QW-309.1", "QW-311.1"], // 推荐焊工资格
        ndtReq: ["1% RT Ⅱ级", "20% UT Ⅰ级"], // 无损检测要求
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
    baseMaterial: ["20HR Φ1.9", "16MnHR Φ2.6"],
    weldProcess: ["EBW"], // 焊接方法
    hcMaterial: ["CrNiMo-3 Φ0.6", "CrMoV-1 Φ0.7"], // 焊接材料
    wpsNo: "WPS-NUCLEAR-7/Rev.0", // 工艺规程
    pqrNo: "PQR-NUCLEAR-7-2026", // 工艺评定
    recWpq: ["QW-330.1"], // 推荐焊工资格
    ndtReq: ["1% RT Ⅰ级+1% UT Ⅰ级"], // 无损检测要求
    revStatus: "", // 版本状态取值：1 2 3 4 5
    deStatus: 0, // 定额状态取值0 1
    editField: "",
  },
]

let G11List = [
  {
    id: "@guid",
    codeArr: [
      { hfNo: "J-003", revStatus: "0.8" },
      { hfNo: "J-004", revStatus: "0.9" },
    ],
  },
  {
    id: "@guid",
    codeArr: [
      { hfNo: "J-024", revStatus: "0.8" },
      { hfNo: "J-025", revStatus: "0.9" },
    ],
  },
  {
    id: "@guid",
    codeArr: [
      { hfNo: "A-001", revStatus: "0.8" },
      { hfNo: "A-002", revStatus: "0.9" },
    ],
  },
  {
    id: "@guid",
    codeArr: [
      { hfNo: "B-101", revStatus: "0.8" },
      { hfNo: "B-102", revStatus: "0.9" },
      { hfNo: "B-103", revStatus: "0.9" },
    ],
  },
]

const createG11GroupId = () =>
  `g11_${Date.now()}_${Math.random().toString(16).slice(2, 8)}`

const buildDeletedRevStatusForG11 = (revStatus = "") => {
  const normalized = String(revStatus ?? "").trim()
  const match = normalized.match(/^(.*?)(\d)$/)

  if (!match) return normalized

  const [, prefix, lastDigitText] = match
  const lastDigit = Number(lastDigitText)
  return `${prefix}${lastDigit >= 3 ? "9" : "8"}`
}

const appendDeletedRowsToG11List = (rows = []) => {
  rows.forEach(item => {
    const hfNo = String(item?.hfNo ?? "").trim()
    if (!hfNo) return

    const revStatus = buildDeletedRevStatusForG11(item?.revStatus)
    const firstLetter = hfNo.charAt(0).toLowerCase()

    const targetGroup = G11List.find(group =>
      (group.codeArr || []).some(
        codeItem =>
          String(codeItem?.hfNo ?? "")
            .charAt(0)
            .toLowerCase() === firstLetter,
      ),
    )

    if (targetGroup) {
      const currentIndex = (targetGroup.codeArr || []).findIndex(
        codeItem => String(codeItem?.hfNo ?? "").trim() === hfNo,
      )

      if (currentIndex >= 0) {
        targetGroup.codeArr[currentIndex] = {
          ...targetGroup.codeArr[currentIndex],
          hfNo,
          revStatus,
        }
        return
      }

      targetGroup.codeArr.push({
        hfNo,
        revStatus,
      })
      return
    }

    G11List.push({
      id: createG11GroupId(),
      codeArr: [
        {
          hfNo,
          revStatus,
        },
      ],
    })
  })
}

const removeDeletedRowsFromG01List = (rows = []) => {
  const deletedKeySet = new Set(
    rows
      .map(item => {
        const hfNo = String(item?.hfNo ?? "").trim()
        const revStatus = String(item?.revStatus ?? "").trim()
        return hfNo ? `${hfNo}__${revStatus}` : ""
      })
      .filter(Boolean),
  )

  const isDeletedRow = row => {
    const hfNo = String(row?.hfNo ?? "").trim()
    const revStatus = String(row?.revStatus ?? "").trim()
    return deletedKeySet.has(`${hfNo}__${revStatus}`)
  }

  G01List = (G01List || []).reduce((result, row) => {
    if (!row) return result

    if (Array.isArray(row.children) && row.children.length) {
      const nextChildren = row.children.filter(child => !isDeletedRow(child))

      if (!nextChildren.length) {
        return result
      }

      result.push({
        ...row,
        hfNo: nextChildren.map(child => child.hfNo).join(","),
        children: nextChildren,
      })
      return result
    }

    if (!isDeletedRow(row)) {
      result.push(row)
    }

    return result
  }, [])
}

// 升级版本号主版本位：Rev.X.Y -> Rev.(X+1).1；接口只返回数字部分。
const buildUpgradedRevStatus = (revStatus = "") => {
  const normalized = String(revStatus ?? "")
    .trim()
    .replace(/^Rev\.?/i, "")
  const [majorText = "0"] = normalized.split(".")
  const major = Number(majorText)
  const nextMajor = Number.isFinite(major) ? major + 1 : 1
  return `${nextMajor}.1`
}

export default [
  /**
   * 接口名称: /project/processList/GYHJXM013_G01_get
   * 参数值: LH
   * 参数类型: query string
   * 参数含义: 节点清单关键字查询
   */
  {
    url: "/project/processList/GYHJXM013_G01_get",
    method: "get",
    response: res => {
      // G01List.push(
      //   ...Array.from({ length: 15 }, (_, index) => {
      //     const rowNo = index + 11;
      //     const tagBase = String(rowNo).padStart(3, "0");
      //     const parentHfNo = [`J-${tagBase}A`, `J-${tagBase}B`];
      //     const baseMaterial =
      //       index % 2 === 0
      //         ? ["Q345R Φ3.2", "S30408 Φ2.6"]
      //         : ["Q355B Φ4.0", "16MnHR Φ3.5"];
      //     const weldProcess =
      //       index % 3 === 0
      //         ? ["GTAW", "SMAW"]
      //         : index % 3 === 1
      //         ? ["SMAW", "SAW"]
      //         : ["GMAW-P", "FCAW-G"];
      //     const hcMaterial =
      //       index % 3 === 0
      //         ? ["ER308L Φ2.4", "E308-16 Φ3.2"]
      //         : index % 3 === 1
      //         ? ["E5015 Φ4.0", "H08MnA Φ4.0"]
      //         : ["ER50-6 Φ1.2", "E71T-1 Φ1.2"];
      //     const recWpq =
      //       index % 2 === 0
      //         ? ["QW-309.1", "QW-311.1"]
      //         : ["QW-304.1", "QW-315.2"];
      //     const ndtReq =
      //       index % 2 === 0
      //         ? ["1% RT Ⅱ级", "20% UT Ⅰ级"]
      //         : ["20% RT Ⅱ级", "1% PT Ⅰ级"];
      //     const revStatus = String((index % 5) + 1);
      //     const deStatus = index % 2;

      //     return {
      //       id: rowNo,
      //       gNo: rowNo,
      //       hfNo: parentHfNo.join(","),
      //       baseMaterial,
      //       weldProcess,
      //       hcMaterial,
      //       wpsNo: `WPS-MOCK-${tagBase}/Rev.0`,
      //       pqrNo: `PQR-MOCK-${tagBase}-2026`,
      //       recWpq,
      //       ndtReq,
      //       revStatus,
      //       deStatus,
      //       editField: "",
      //       children: parentHfNo.map((hfNo, childIndex) => ({
      //         id: Number(`${rowNo}.${childIndex + 1}`),
      //         gNo: Number(`${rowNo}.${childIndex + 1}`),
      //         hfNo,
      //         baseMaterial,
      //         weldProcess,
      //         hcMaterial,
      //         wpsNo: `WPS-MOCK-${tagBase}/Rev.0`,
      //         pqrNo: `PQR-MOCK-${tagBase}-2026`,
      //         recWpq,
      //         ndtReq,
      //         // revStatus: `${revStatus}.${childIndex + 1}`,
      //         revStatus: `${revStatus}.1`,
      //         deStatus: childIndex % 2,
      //         editField: "",
      //       })),
      //     };
      //   })
      // );

      return {
        code: 200,
        msg: "操作成功",
        data: G01List,
      }
    },
  },
  /**
   * 接口名称: /project/processList/GYHJXM013_G02_post
   * 参数值: userId="1", LH="26LJ0011", data=[{ hfNo:"J-001", revStatus:"0.1" }]
   * 参数类型: body string|array
   * 参数含义: 根据令号和接头编号/版本状态删除节点行数据
   */
  {
    url: "/project/processList/GYHJXM013_G02_post",
    method: "post",
    response: ({ body }) => {
      const userId = String(body?.userId ?? "").trim()
      const LH = String(body?.LH ?? "").trim()
      const data = Array.isArray(body?.data)
        ? body.data
            .map(item => ({
              hfNo: String(item?.hfNo ?? "").trim(),
              revStatus: String(item?.revStatus ?? "").trim(),
            }))
            .filter(item => item.hfNo)
        : []

      if (!userId || !LH || !data.length) {
        return {
          code: 500,
          msg: "userId、LH和data不能为空",
        }
      }

      appendDeletedRowsToG11List(data)
      removeDeletedRowsFromG01List(data)

      return {
        code: 200,
        msg: "删除成功",
        data: {
          userId,
          LH,
          list: data,
          count: data.length,
        },
      }
    },
  },
  /**
   * 接口名称: /project/processList/GYHJXM013_G03_post
   * 参数值: { userId:"1", LH:"26LJ0011", tableData:[{ id: 1, hfNo: "J-001" }] }
   * 参数类型: body array/object
   * 参数含义: 整体保存节点清单数据
   */
  {
    url: "/project/processList/GYHJXM013_G03_post",
    method: "post",
    response: ({ body }) => {
      const userId = String(body?.userId ?? "").trim()
      const LH = String(body?.LH ?? "").trim()
      const tableData = Array.isArray(body) ? body : body?.tableData

      if (!userId) {
        return {
          code: 500,
          msg: "userId不能为空",
        }
      }

      if (!LH) {
        return {
          code: 500,
          msg: "LH不能为空",
        }
      }

      if (!Array.isArray(tableData)) {
        return {
          code: 500,
          msg: "tableData不能为空，且必须为数组",
        }
      }

      const childRows = tableData.reduce((result, row) => {
        const children =
          Array.isArray(row?.children) && row.children.length ? row.children : [row]
        children.forEach(item => {
          result.push(item)
        })
        return result
      }, [])

      return {
        code: 200,
        msg: "提示信息",
        data: {
          result: "OK",
          msg: "",
          ckNgData: [],
          okData: childRows
            .map(item => ({
              LH,
              hfNo: String(item?.hfNo ?? "").trim(),
              revStatus: String(item?.revStatus ?? "").trim(),
            }))
            .filter(item => item.hfNo),
          userId,
          LH,
          count: tableData.length,
          savedAt: new Date().toISOString(),
        },
      }
    },
  },
  // 接口名称: /project/processList/GYHJXM013_G04_post
  // 参数值: { userId:"1", reviewerId:"", LH:"26LJ0011", data:[{ hfNo:"J-001", revStatus:"1.1" }] }
  // 参数类型: body object
  // 参数含义: 节点版本状态提交
  {
    url: "/project/processList/GYHJXM013_G04_post",
    method: "post",
    response: ({ body }) => {
      const userId = String(body?.userId ?? "").trim()
      const reviewerId = String(body?.reviewerId ?? "").trim()
      const LH = String(body?.LH ?? "").trim()
      const rows = Array.isArray(body?.data) ? body.data : []

      if (!userId) {
        return {
          code: 500,
          msg: "userId不能为空",
        }
      }

      if (!LH) {
        return {
          code: 500,
          msg: "LH不能为空",
        }
      }

      if (!rows.length) {
        return {
          code: 500,
          msg: "data不能为空",
        }
      }

      const nextRows = rows.map(item => {
        const revStatus = String(item?.revStatus ?? "").trim()
        const lastDigit = revStatus.slice(-1)
        const nextRevStatus =
          (lastDigit === "1" || lastDigit === "5") && /\d/.test(lastDigit)
            ? `${revStatus.slice(0, -1)}2`
            : revStatus

        return {
          hfNo: String(item?.hfNo ?? "").trim(),
          revStatus: nextRevStatus,
        }
      })

      return {
        code: 200,
        msg: "操作成功",
        data: {
          result: "OK",
          msg: "",
          reviewerId,
          okData: nextRows,
          ckNgData: [],
        },
      }
    },
  },
  // 接口名称: /project/processList/GYHJXM013_G27_post
  // 参数值: { userId:"1", reviewerId:"", LH:"26LJ0011", data:[{ hfNo:"J-001", revStatus:"0.4" }] }
  // 参数类型: body object
  // 参数含义: 节点版本升级；入参与返回结构同G04，返回的新版本状态用于前端匹配表格行并回写
  {
    url: "/project/processList/GYHJXM013_G27_post",
    method: "post",
    response: ({ body }) => {
      const userId = String(body?.userId ?? "").trim()
      const reviewerId = String(body?.reviewerId ?? "").trim()
      const LH = String(body?.LH ?? "").trim()
      const rows = Array.isArray(body?.data) ? body.data : []

      if (!userId) {
        return {
          code: 500,
          msg: "userId不能为空",
        }
      }

      if (!LH) {
        return {
          code: 500,
          msg: "LH不能为空",
        }
      }

      if (!rows.length) {
        return {
          code: 500,
          msg: "data不能为空",
        }
      }

      const nextRows = rows.map(item => ({
        hfNo: String(item?.hfNo ?? "").trim(),
        revStatus: buildUpgradedRevStatus(item?.revStatus),
      }))

      return {
        code: 200,
        msg: "操作成功",
        data: {
          result: "OK",
          msg: "",
          reviewerId,
          okData: nextRows,
          ckNgData: [],
        },
      }
    },
  },
  // 接口名称: /project/processList/GYHJXM013_G05_post
  // 参数值: { userId:"1", reviewerId:"", LH:"26LJ0011", data:[{ hfNo:"J-001", revStatus:"2.1" }] }
  // 参数类型: body object
  // 参数含义: 节点版本状态审批
  // 接口名称: /project/processList/GYHJXM013_G07_post
  // 参数值: { userId:"1", reviewerId:"", LH:"26LJ0011", data:[{ hfNo:"J-001", revStatus:"4.1" }] }
  // 参数类型: body object
  // 参数含义: 节点版本状态驳回
  ...["review", "reject"].map(action => ({
    url: {
      review: "/project/processList/GYHJXM013_G05_post",
      reject: "/project/processList/GYHJXM013_G07_post",
    }[action],
    method: "post",
    response: ({ body }) => {
      const userId = String(body?.userId ?? "").trim()
      const reviewerId = String(body?.reviewerId ?? "").trim()
      const LH = String(body?.LH ?? "").trim()
      const rows = Array.isArray(body?.data) ? body.data : []

      if (!userId) {
        return {
          code: 500,
          msg: "userId不能为空",
        }
      }

      if (!LH) {
        return {
          code: 500,
          msg: "LH不能为空",
        }
      }

      if (!rows.length) {
        return {
          code: 500,
          msg: "data不能为空",
        }
      }

      const updateRevStatus = (revStatus = "") => {
        const currentStatus = String(revStatus ?? "").trim()
        const lastDigit = currentStatus.slice(-1)
        if (!/\d/.test(lastDigit)) return currentStatus

        let nextDigit = lastDigit
        if (action === "submit" && (lastDigit === "1" || lastDigit === "5")) {
          nextDigit = "2"
        } else if (action === "review" && lastDigit === "2") {
          nextDigit = "3"
        } else if (action === "approve" && lastDigit === "3") {
          nextDigit = "4"
        } else if (action === "reject" && ["2", "3", "4"].includes(lastDigit)) {
          nextDigit = "5"
        }

        return nextDigit === lastDigit
          ? currentStatus
          : `${currentStatus.slice(0, -1)}${nextDigit}`
      }

      const nextRows = rows.map(item => ({
        id: item?.id,
        hfNo: String(item?.hfNo ?? "").trim(),
        revStatus: updateRevStatus(item?.revStatus),
      }))

      return {
        code: 200,
        msg: "操作成功",
        data: {
          result: "OK",
          msg: "",
          reviewerId,
          okData: nextRows,
          ckNgData: [],
          action,
          count: rows.length,
          updatedAt: new Date().toISOString(),
        },
      }
    },
  })),
  // 接口名称: /project/processList/GYHJXM013_G06_post
  // 参数值: { LH:"26LJ0011", data:["J-001", "J-002"] }
  // 参数类型: body object
  // 参数含义: 节点版本状态批准下发。该接口单独维护，便于后续补充独立入参与返回结构。
  {
    url: "/project/processList/GYHJXM013_G06_post",
    method: "post",
    response: ({ body }) => {
      const LH = String(body?.LH ?? "").trim()
      const hfNoList = Array.isArray(body?.data)
        ? body.data
            .map(item =>
              typeof item === "string" ? item : String(item?.hfNo ?? "").trim(),
            )
            .map(item => String(item ?? "").trim())
            .filter(Boolean)
        : []

      if (!LH) {
        return {
          code: 500,
          msg: "LH不能为空",
        }
      }

      if (!hfNoList.length) {
        return {
          code: 500,
          msg: "data不能为空",
        }
      }

      return {
        code: 200,
        msg: "成功",
        data: hfNoList.map(hfNo => ({
          workOrderNo: null,
          message: "批准下发成功",
          weldTaskCount: null,
          ndtTaskCount: null,
          originalHfNo: hfNo,
          revStatus: "0.4",
        })),
      }
    },
  },
  // 接口名称: /project/processList/GYHJXM013_G08_post
  // 参数值: { LH:"26LJ0011", hfData:[{ hfNo:"J-011A", revStatus:"0.1",gNo: 1 }, { hfNo:"J-011B", revStatus:"0.5",gNo: 2 }], wpsNo:"WPS-PV-1/Rev.0" }
  // 参数类型: body object
  // 参数含义: 将选中WPS编号填入指定行的工艺规程中
  {
    url: "/project/processList/GYHJXM013_G08_post",
    method: "post",
    response: ({ body }) => {
      const LH = String(body?.LH ?? "").trim()
      const rows = Array.isArray(body?.hfData)
        ? body.hfData.map(item => ({
            hfNo: String(item?.hfNo ?? "").trim(),
            revStatus: String(item?.revStatus ?? "").trim(),
          }))
        : []
      const wpsNo = String(body?.wpsNo ?? "").trim()

      if (!LH && !rows.length && !wpsNo) {
        return {
          code: 500,
          msg: "参数不能为空",
        }
      }

      if (!LH) {
        return {
          code: 500,
          msg: "LH不能为空",
        }
      }

      if (!rows.length) {
        return {
          code: 500,
          msg: "hfData不能为空",
        }
      }

      if (rows.some(item => !item.hfNo)) {
        return {
          code: 500,
          msg: "hfNo不能为空",
        }
      }

      if (rows.some(item => !item.revStatus)) {
        return {
          code: 500,
          msg: "revStatus不能为空",
        }
      }

      if (!wpsNo) {
        return {
          code: 500,
          msg: "wpsNo不能为空",
        }
      }

      return {
        code: 200,
        msg: "填入成功",
        data: {
          LH,
          hfData: rows,
          wpsNo,
          count: rows.length,
          updatedAt: new Date().toISOString(),
        },
      }
    },
  },
  // 接口名称: /project/processList/GYHJXM013_G09_post
  // 参数值: [{ LH:"26LJ0011", hfNo:"J-011A", recWpq:"QW-309.1", revStatus:"0.1" }, { LH:"26LJ0011", hfNo:"J-011B", recWpq:"QW-309.2", revStatus:"0.5" }]
  // 参数类型: body array
  // 参数含义: 根据子行数据逐条保存推荐焊工资格
  {
    url: "/project/processList/GYHJXM013_G09_post",
    method: "post",
    response: ({ body }) => {
      const rows = Array.isArray(body)
        ? body.map(item => ({
            LH: String(item?.LH ?? "").trim(),
            hfNo: String(item?.hfNo ?? "").trim(),
            recWpq: String(item?.recWpq ?? "").trim(),
            revStatus: String(item?.revStatus ?? "").trim(),
          }))
        : []

      if (!rows.length) {
        return {
          code: 500,
          msg: "参数不能为空，且必须为数组",
        }
      }

      if (rows.some(item => !item.LH)) {
        return {
          code: 500,
          msg: "LH不能为空",
        }
      }

      if (rows.some(item => !item.hfNo)) {
        return {
          code: 500,
          msg: "hfNo不能为空",
        }
      }

      if (rows.some(item => !item.revStatus)) {
        return {
          code: 500,
          msg: "revStatus不能为空",
        }
      }

      if (rows.some(item => !item.recWpq && item.recWpq !== "")) {
        return {
          code: 500,
          msg: "recWpq不能为空",
        }
      }

      return {
        code: 200,
        msg: "填入成功",
        data: {
          rows,
          count: rows.length,
          updatedAt: new Date().toISOString(),
        },
      }
    },
  },
  // 接口名称: /project/processList/GYHJXM013_G10_post
  // 参数值: rowData={ id: 1, wpsNo: "WPS-PV-001/Rev.0" }
  // 参数类型: body object
  // 参数含义: 更新单条节点行数据
  {
    url: "/project/processList/GYHJXM013_G10_post",
    method: "post",
    response: ({ body }) => {
      const rowData = body?.rowData ?? body

      if (!rowData || !rowData.id) {
        return {
          code: 500,
          msg: "rowData不能为空，且必须包含id字段",
        }
      }

      return {
        code: 200,
        msg: "更新成功",
        data: {
          ...rowData,
          updatedAt: new Date().toISOString(),
        },
      }
    },
  },
  // 接口名称: /project/processList/GYHJXM013_G11_get
  // 参数值: LH="26LJ0011"
  // 参数类型: query string
  // 参数含义: 获取接头编号未确定项列表
  {
    url: "/project/processList/GYHJXM013_G11_get",
    method: "get",
    response: ({ query }) => {
      const LH = String(query?.LH ?? "").trim()

      if (!LH) {
        return {
          code: 500,
          msg: "LH不能为空",
        }
      }

      return {
        code: 200,
        msg: "success",
        data: G11List,
      }
    },
  },
  // 接口名称: /project/processList/GYHJXM013_G12_get
  // 参数值: LH="26LJ0011"
  // 参数类型: query string
  // 参数含义: 获取母材待选项
  {
    url: "/project/processList/GYHJXM013_G12_get",
    method: "get",
    response: ({ query }) => {
      const LH = String(query?.LH ?? "").trim()

      if (!LH) {
        return {
          code: 500,
          msg: "LH不能为空",
          data: [],
        }
      }

      const data = [
        { grade: "Q345R", specs: ["Φ3.2", "Φ4.1", "T2.6"] },
        { grade: "Q355B", specs: ["Φ3.5", "T0.5", "T2.2"] },
        {
          grade: "Q235B",
          specs: [
            "Φ0.8",
            "Φ1.3",
            "Φ3.2",
            "Φ4.1",
            "T2.6",
            "Φ3.5",
            "T0.5",
            "T2.2",
            "T5.1",
            "T5.2",
            "Φ1.6",
            "T2.6",
            "Φ3.5",
            "T5.1",
            "Φ1.6",
            "Φ2.6",
            "T5.5",
            "T6.2",
          ],
        },
        { grade: "Q460C", specs: ["T5.1", "T5.2"] },
        { grade: "15CrMo", specs: ["Φ5.2", "Φ3.8"] },
        { grade: "Q370qE", specs: ["T5.5", "T6.2"] },
        { grade: "Q420qD", specs: ["Φ1.9", "Φ2.6"] },
        { grade: "H13", specs: ["Φ1.6", "T2.6"] },
        { grade: "4Cr5MoSiV1", specs: ["Φ3.2", "T5.5"] },
        { grade: "20HR", specs: ["T0.5", "Φ4.1"] },
        { grade: "16MnHR", specs: ["Φ3.5", "T5.1"] },
        { grade: "S30408", specs: ["Φ1.6", "Φ2.6"] },
      ]

      return {
        code: 200,
        msg: "success",
        data,
      }
    },
  },
  // 接口名称: /project/processList/GYHJXM013_G13_get
  // 参数值: LH="26LJ0011"
  // 参数类型: query string
  // 参数含义: 根据令号获取焊接方法列表
  {
    url: "/project/processList/GYHJXM013_G13_get",
    method: "get",
    response: ({ query }) => {
      const LH = String(query?.LH ?? "").trim()

      if (!LH) {
        return {
          code: 500,
          msg: "LH不能为空",
          data: [],
        }
      }

      return {
        code: 200,
        msg: "success",
        data: ["GTAW", "SMAW", "SAW", "SMAW+FCAW-G", "ESW", "GMAW-P", "LBW", "EBW"],
      }
    },
  },
  // 接口名称: /project/processList/GYHJXM013_G14_get
  // 参数值: LH="26LJ0011"
  // 参数类型: query string
  // 参数含义: 根据令号获取焊接材料待选项
  {
    url: "/project/processList/GYHJXM013_G14_get",
    method: "get",
    response: ({ query }) => {
      const LH = String(query?.LH ?? "").trim()

      if (!LH) {
        return {
          code: 500,
          msg: "LH不能为空",
          data: [],
        }
      }

      return {
        code: 200,
        msg: "success",
        data: [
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
        ],
      }
    },
  },
  // 接口名称: /project/processList/GYHJXM013_G15_get
  // 参数值: LH="26LJ0011"
  // 参数类型: query string
  // 参数含义: 获取无损检测要求待选项
  {
    url: "/project/processList/GYHJXM013_G15_get",
    method: "get",
    response: ({ query }) => {
      const LH = String(query?.LH ?? "").trim()

      if (!LH) {
        return {
          code: 500,
          msg: "LH不能为空",
          data: [],
        }
      }

      const data = [
        "1% RT Ⅱ级",
        "20% UT Ⅰ级",
        "20% RT Ⅱ级",
        "1% PT Ⅰ级",
        "50% UT Ⅱ级",
        "1% TOFD Ⅰ级",
        "30% CT Ⅰ级",
        "1% PAUT Ⅰ级",
        "1% RT Ⅰ级+1% UT Ⅰ级",
      ]

      return {
        code: 200,
        msg: "success",
        data,
      }
    },
  },
  // 接口名称: /project/processList/GYHJXM013_G16_get
  // 参数值: LH="26LJ0011", wpsNo="", classifyId="", baseMaterial="Q345R"
  // 参数类型: query string
  // 参数含义: 获取WPS智选筛选结果列表
  {
    url: "/project/processList/GYHJXM013_G16_get",
    method: "get",
    response: ({ query }) => {
      const LH = String(query?.LH ?? "").trim()

      if (!LH) {
        return {
          code: 500,
          msg: "LH不能为空",
          data: [],
        }
      }

      let rows = [
        {
          id: 1,
          wpsNo: "WPS-PV-001/Rev.0",
          revisionNo: "Rev.0",
          pqrNo: "PQR-PV-001-2026",
          baseMaterial: "Q345R+S30408",
          jointType: "对接接头",
          weldProcess: "GTAW+SMAW",
          fillerMetal: "ER308L Φ2.4 / E308-16 Φ3.2",
          baseMaterialThickness: "6-12mm",
          weldMetalThickness: "4-8mm",
          impact: "-20℃ / 47J",
          heatTreatment: "否",
          productionBase: "无锡基地",
          insulationTemperature: "120-150℃",
        },
        {
          id: 2,
          wpsNo: "WPS-PV-002/Rev.1",
          revisionNo: "Rev.1",
          pqrNo: "PQR-PV-002-2026",
          baseMaterial: "Q345R",
          jointType: "角接接头",
          weldProcess: "SMAW",
          fillerMetal: "E5015 Φ4.0",
          baseMaterialThickness: "10-24mm",
          weldMetalThickness: "6-12mm",
          impact: "常温",
          heatTreatment: "是",
          productionBase: "常州基地",
          insulationTemperature: "100-120℃",
        },
        {
          id: 3,
          wpsNo: "WPS-STEEL-003/Rev.0",
          revisionNo: "Rev.0",
          pqrNo: "PQR-STEEL-003-2026",
          baseMaterial: "Q355B+Q355B",
          jointType: "对接接头",
          weldProcess: "SMAW+FCAW-G",
          fillerMetal: "E4315 Φ3.2 / ER50-6 Φ1.2",
          baseMaterialThickness: "8-20mm",
          weldMetalThickness: "5-10mm",
          impact: "-20℃ / 34J",
          heatTreatment: "否",
          productionBase: "江阴基地",
          insulationTemperature: "80-100℃",
        },
        {
          id: 4,
          wpsNo: "WPS-BRIDGE-004/Rev.2",
          revisionNo: "Rev.2",
          pqrNo: "PQR-BRIDGE-004-2026",
          baseMaterial: "Q370qE+Q420qD",
          jointType: "T型接头",
          weldProcess: "GMAW-P",
          fillerMetal: "ER50-6 Φ1.2",
          baseMaterialThickness: "12-28mm",
          weldMetalThickness: "6-14mm",
          impact: "-40℃ / 41J",
          heatTreatment: "否",
          productionBase: "南京基地",
          insulationTemperature: "90-110℃",
        },
        {
          id: 5,
          wpsNo: "WPS-MECH-005/Rev.0",
          revisionNo: "Rev.0",
          pqrNo: "PQR-MECH-005-2026",
          baseMaterial: "15CrMo+15CrMo",
          jointType: "管板接头",
          weldProcess: "GTAW+SAW",
          fillerMetal: "ER80S-B2 Φ1.6 / H08A Φ3.0",
          baseMaterialThickness: "14-30mm",
          weldMetalThickness: "8-16mm",
          impact: "常温",
          heatTreatment: "是",
          productionBase: "张家港基地",
          insulationTemperature: "180-220℃",
        },
        {
          id: 6,
          wpsNo: "WPS-NUCLEAR-006/Rev.1",
          revisionNo: "Rev.1",
          pqrNo: "PQR-NUCLEAR-006-2026",
          baseMaterial: "20HR+16MnHR",
          jointType: "对接接头",
          weldProcess: "EBW",
          fillerMetal: "CrNiMo-3 Φ0.6",
          baseMaterialThickness: "2-8mm",
          weldMetalThickness: "2-6mm",
          impact: "-10℃ / 27J",
          heatTreatment: "否",
          productionBase: "上海基地",
          insulationTemperature: "60-80℃",
        },
        {
          id: 7,
          wpsNo: "WPS-MOLD-007/Rev.0",
          revisionNo: "Rev.0",
          pqrNo: "PQR-MOLD-007-2026",
          baseMaterial: "H13+4Cr5MoSiV1",
          jointType: "堆焊接头",
          weldProcess: "LBW",
          fillerMetal: "NiCrMo-1 Φ0.8",
          baseMaterialThickness: "3-10mm",
          weldMetalThickness: "1-3mm",
          impact: "常温",
          heatTreatment: "是",
          productionBase: "苏州基地",
          insulationTemperature: "200-250℃",
        },
        {
          id: 8,
          wpsNo: "WPS-SS-008/Rev.3",
          revisionNo: "Rev.3",
          pqrNo: "PQR-SS-008-2026",
          baseMaterial: "S30408+S30408",
          jointType: "角接接头",
          weldProcess: "GTAW",
          fillerMetal: "ER308L Φ2.4",
          baseMaterialThickness: "2-6mm",
          weldMetalThickness: "2-4mm",
          impact: "常温",
          heatTreatment: "否",
          productionBase: "杭州基地",
          insulationTemperature: "室温",
        },
        {
          id: 9,
          wpsNo: "WPS-DUPLEX-009/Rev.0",
          revisionNo: "Rev.0",
          pqrNo: "PQR-DUPLEX-009-2026",
          baseMaterial: "2205+2205",
          jointType: "对接接头",
          weldProcess: "GTAW+GMAW",
          fillerMetal: "E2209-16 Φ3.2 / ER2209 Φ1.2",
          baseMaterialThickness: "5-18mm",
          weldMetalThickness: "4-10mm",
          impact: "-46℃ / 54J",
          heatTreatment: "否",
          productionBase: "南通基地",
          insulationTemperature: "100-130℃",
        },
        {
          id: 10,
          wpsNo: "WPS-ALLOY-010/Rev.1",
          revisionNo: "Rev.1",
          pqrNo: "PQR-ALLOY-010-2026",
          baseMaterial: "12Cr1MoV+12Cr1MoV",
          jointType: "承插接头",
          weldProcess: "GTAW+SMAW",
          fillerMetal: "ERNiCrMo-4 Φ2.4 / E7018 Φ4.0",
          baseMaterialThickness: "8-22mm",
          weldMetalThickness: "5-12mm",
          impact: "常温",
          heatTreatment: "是",
          productionBase: "镇江基地",
          insulationTemperature: "150-180℃",
        },
      ]

      const filterFields = [
        "wpsNo",
        "classifyId",
        "remark",
        "baseMaterial",
        "weldProcess",
        "fillerMetal",
        "baseMaterialThickness",
        "weldMetalThickness",
        "impact",
        "heatTreatment",
        "insulationTemperature",
      ]

      const normalize = value =>
        String(value ?? "")
          .trim()
          .toLowerCase()

      const containsText = (source, target) =>
        normalize(source).includes(normalize(target))

      const parseMultiValue = value =>
        String(value ?? "")
          .split(",")
          .map(item => item.trim())
          .filter(Boolean)

      const classifyIdMap = {
        1: ["压力容器", "容器"],
        2: ["钢结构", "桥梁"],
        3: ["管道", "机械"],
        4: ["模具", "堆焊"],
        5: ["核电", "能源"],
      }

      rows = rows.map((item, index) => ({
        ...item,
        classifyId:
          item.classifyId ?? String((index % Object.keys(classifyIdMap).length) + 1),
        remark:
          item.remark ??
          [
            item.jointType,
            item.productionBase,
            item.heatTreatment === "是" ? "需热处理" : "免热处理",
          ].join(" / "),
      }))

      rows = rows.filter(item =>
        filterFields.every(field => {
          const queryValue = query?.[field]

          if (!normalize(queryValue)) {
            return true
          }

          if (field === "classifyId") {
            const classifyText = classifyIdMap[item.classifyId] || []
            return (
              containsText(item.classifyId, queryValue) ||
              classifyText.some(text => containsText(text, queryValue))
            )
          }

          if (field === "wpsNo") {
            return containsText(item[field], queryValue)
          }

          const values = parseMultiValue(queryValue)

          return values.some(value => containsText(item[field], value))
        }),
      )

      return {
        code: 200,
        msg: "操作成功",
        data: rows,
      }
    },
  },
  // 接口名称: /project/processList/GYHJXM013_G17_get
  // 参数值: 无
  // 参数类型: 无
  // 参数含义: 获取WPS分类及筛选待选项
  {
    url: "/project/processList/GYHJXM013_G17_get",
    method: "get",
    response: () => {
      return {
        code: 200,
        msg: "success",
        data: {
          classifyIdOptions: [
            { value: "1", name: "压力容器" },
            { value: "2", name: "钢结构/桥梁" },
            { value: "3", name: "管道/机械" },
            { value: "4", name: "模具/堆焊" },
            { value: "5", name: "核电/能源" },
          ],
          remarkOptions: [
            {
              value: "1",
              name: "对接接头 / 无锡基地 / 免热处理",
            },
            {
              value: "2",
              name: "角接接头 / 常州基地 / 需热处理",
            },
            {
              value: "3",
              name: "对接接头 / 江阴基地 / 免热处理",
            },
            {
              value: "4",
              name: "T型接头 / 南京基地 / 免热处理",
            },
            {
              value: "5",
              name: "管板接头 / 张家港基地 / 需热处理",
            },
            {
              value: "6",
              name: "堆焊接头 / 苏州基地 / 需热处理",
            },
          ],
          baseMaterialOptions: [
            { value: "1", name: "Q345R+S30408" },
            { value: "2", name: "Q345R" },
            { value: "3", name: "Q355B+Q355B" },
            { value: "4", name: "Q370qE+Q420qD" },
            { value: "5", name: "15CrMo+15CrMo" },
            { value: "6", name: "20HR+16MnHR" },
            { value: "7", name: "H13+4Cr5MoSiV1" },
            { value: "8", name: "S30408+S30408" },
            { value: "9", name: "2205+2205" },
            { value: "10", name: "12Cr1MoV+12Cr1MoV" },
          ],
          weldProcessOptions: [
            { value: "1", name: "GTAW+SMAW" },
            { value: "2", name: "SMAW" },
            { value: "3", name: "SMAW+FCAW-G" },
            { value: "4", name: "GMAW-P" },
            { value: "5", name: "GTAW+SAW" },
            { value: "6", name: "EBW" },
            { value: "7", name: "LBW" },
            { value: "8", name: "GTAW" },
            { value: "9", name: "GTAW+GMAW" },
          ],
          fillerMetalOptions: [
            {
              value: "1",
              name: "ER308L Φ2.4 / E308-16 Φ3.2",
            },
            { value: "2", name: "E5015 Φ4.0" },
            {
              value: "3",
              name: "E4315 Φ3.2 / ER50-6 Φ1.2",
            },
            { value: "4", name: "ER50-6 Φ1.2" },
            {
              value: "5",
              name: "ER80S-B2 Φ1.6 / H08A Φ3.0",
            },
            { value: "6", name: "CrNiMo-3 Φ0.6" },
            { value: "7", name: "NiCrMo-1 Φ0.8" },
            { value: "8", name: "ER308L Φ2.4" },
            {
              value: "9",
              name: "E2209-16 Φ3.2 / ER2209 Φ1.2",
            },
            {
              value: "10",
              name: "ERNiCrMo-4 Φ2.4 / E7018 Φ4.0",
            },
          ],
          baseMaterialThicknessOptions: [
            { value: "1", name: "2-6mm" },
            { value: "2", name: "2-8mm" },
            { value: "3", name: "3-10mm" },
            { value: "4", name: "5-18mm" },
            { value: "5", name: "6-12mm" },
            { value: "6", name: "8-20mm" },
            { value: "7", name: "8-22mm" },
            { value: "8", name: "10-24mm" },
            { value: "9", name: "12-28mm" },
            { value: "10", name: "14-30mm" },
          ],
          weldMetalThicknessOptions: [
            { value: "1", name: "1-3mm" },
            { value: "2", name: "2-4mm" },
            { value: "3", name: "2-6mm" },
            { value: "4", name: "4-8mm" },
            { value: "5", name: "4-10mm" },
            { value: "6", name: "5-10mm" },
            { value: "7", name: "5-12mm" },
            { value: "8", name: "6-12mm" },
            { value: "9", name: "6-14mm" },
            { value: "10", name: "8-16mm" },
          ],
          impactOptions: [
            { value: "1", name: "常温" },
            { value: "2", name: "-10℃ / 27J" },
            { value: "3", name: "-20℃ / 34J" },
            { value: "4", name: "-20℃ / 47J" },
            { value: "5", name: "-40℃ / 41J" },
            { value: "6", name: "-46℃ / 54J" },
          ],
          heatTreatmentOptions: [
            { value: "1", name: "是" },
            { value: "2", name: "否" },
          ],
          insulationTemperatureOptions: [
            { value: "1", name: "室温" },
            { value: "2", name: "60-80℃" },
            { value: "3", name: "80-100℃" },
            { value: "4", name: "90-110℃" },
            { value: "5", name: "100-120℃" },
            { value: "6", name: "100-130℃" },
            { value: "7", name: "120-150℃" },
            { value: "8", name: "150-180℃" },
            { value: "9", name: "180-220℃" },
            { value: "10", name: "200-250℃" },
          ],
        },
      }
    },
  },
  // 接口名称: /project/processList/GYHJXM013_G18_get
  // 参数值: 无
  // 参数类型: 无
  // 参数含义: 获取焊工资质查询表单下拉选项
  {
    url: "/project/processList/GYHJXM013_G18_get",
    method: "get",
    response: () => {
      return {
        code: 200,
        msg: "success",
        data: {
          testPositionOptions: [
            { value: "1", name: "1G" },
            { value: "2", name: "2G" },
            { value: "3", name: "3G" },
            { value: "4", name: "4G" },
            { value: "5", name: "5G" },
            { value: "6", name: "6G" },
            { value: "7", name: "水平固定" },
            { value: "8", name: "垂直固定" },
          ],
          weldMetalThicknessOptions: [
            { value: "1", name: "1-3mm" },
            { value: "2", name: "2-4mm" },
            { value: "3", name: "2-6mm" },
            { value: "4", name: "4-8mm" },
            { value: "5", name: "4-10mm" },
            { value: "6", name: "5-10mm" },
            { value: "7", name: "6-12mm" },
            { value: "8", name: "8-16mm" },
          ],
        },
      }
    },
  },
  // 接口名称: /project/processList/GYHJXM013_G19_get
  // 参数值: computeType="butt"
  // 参数类型: query string
  // 参数含义: 获取全部计算类型及其对应下拉项
  {
    url: "/project/processList/GYHJXM013_G19_get",
    method: "get",
    response: () => {
      const computeTypeOptions = [
        { value: "1", name: "对接接头" },
        { value: "2", name: "管头接头" },
        { value: "3", name: "堆接头" },
        { value: "4", name: "角接头" },
        { value: "5", name: "D类接头" },
      ]
      const methodOptions = [
        { value: "1", name: "GTAW(V型)" },
        { value: "2", name: "SMAW(Y型)" },
        { value: "3", name: "SAW(Y型)" },
        { value: "4", name: "FCAW(V型)" },
        { value: "5", name: "GTAW(X型)" },
        { value: "6", name: "SMAW(X型)" },
        { value: "7", name: "SAW(X型)" },
        { value: "8", name: "FCAW(X型)" },
      ]
      const dMethodOptions = [
        { value: "1", name: "GTAW（V型外坡口）" },
        { value: "2", name: "GTAW（V型内坡口）" },
        { value: "3", name: "GTAW（X型坡口）" },
        { value: "4", name: "SMAW（V型内坡口）" },
        { value: "5", name: "SMAW（X型坡口）" },
        { value: "6", name: "GTAW+SMAW（V型外坡口）" },
        { value: "7", name: "GTAW+SMAW（V型内坡口）" },
        { value: "8", name: "GTAW+SMAW（X型坡口）" },
      ]
      const reinforcementTypeOptions = [
        { value: "1", name: "均无" },
        { value: "2", name: "有内伸管" },
        { value: "3", name: "有补强圈" },
      ]

      return {
        code: 200,
        msg: "操作成功",
        data: {
          computeTypeOptions,
          methodOptions,
          dMethodOptions,
          reinforcementTypeOptions,
        },
      }
    },
  },
  // 接口名称: /project/processList/GYHJXM013_G20_get
  // 参数值: weldMethod="GTAW", // 焊接方法  materialType="Ti II",  // 材料类别 testPosition: 1,  // 焊接位置 weldMetalThickness: '100'  // 接头金属厚度
  // 参数类型: query string
  // 参数含义: 获取焊工资质推送列表
  {
    url: "/project/processList/GYHJXM013_G20_get",
    method: "get",
    response: ({ query }) => {
      const weldMethod = String(query?.weldMethod ?? "")
        .trim()
        .toLowerCase()
      const materialType = String(query?.materialType ?? "")
        .trim()
        .toLowerCase()
      const testPosition = String(query?.testPosition ?? "")
        .trim()
        .toLowerCase()
      const weldMetalThickness = String(query?.weldMetalThickness ?? "")
        .trim()
        .toLowerCase()
      let rows = [
        {
          id: 1,
          qualificationItem: "GTAW-6G-Ti-II-1-3",
          specifiedCertificate: false,
          welderCount: 3,
        },
        {
          id: 2,
          qualificationItem: "GTAW-5G-Ti-II-2-6",
          specifiedCertificate: true,
          welderCount: 2,
        },
        {
          id: 3,
          qualificationItem: "SMAW-3G-CS-4-10",
          specifiedCertificate: false,
          welderCount: 4,
        },
        {
          id: 4,
          qualificationItem: "GMAW-2G-SS-2-4",
          specifiedCertificate: false,
          welderCount: 2,
        },
        {
          id: 5,
          qualificationItem: "GTAW-水平固定-Ti-II-6-12",
          specifiedCertificate: true,
          welderCount: 3,
        },
        {
          id: 6,
          qualificationItem: "SMAW-垂直固定-CS-8-16",
          specifiedCertificate: false,
          welderCount: 5,
        },
        {
          id: 7,
          qualificationItem: "GMAW-1G-Al-1-3",
          specifiedCertificate: false,
          welderCount: 2,
        },
        {
          id: 8,
          qualificationItem: "GTAW-4G-Ti-II-5-10",
          specifiedCertificate: true,
          welderCount: 4,
        },
      ]

      rows = rows.filter(item => {
        const qualificationText = String(item?.qualificationItem ?? "").toLowerCase()

        if (weldMethod && !qualificationText.includes(weldMethod)) {
          return false
        }

        if (
          materialType &&
          !qualificationText.includes(materialType.replace(/\s+/g, "-"))
        ) {
          return false
        }

        if (testPosition && !qualificationText.includes(testPosition)) {
          return false
        }

        if (weldMetalThickness) {
          const [minText = "", maxText = ""] = qualificationText.split("-").slice(-2)
          const minValue = Number(minText)
          const maxValue = Number(maxText)
          const thicknessValue = Number(weldMetalThickness)

          if (
            Number.isFinite(thicknessValue) &&
            Number.isFinite(minValue) &&
            Number.isFinite(maxValue) &&
            (thicknessValue < minValue || thicknessValue > maxValue)
          ) {
            return false
          }
        }

        return true
      })

      return {
        code: 200,
        msg: "操作成功",
        data: rows,
      }
    },
  },
  // 接口名称: /project/processList/GYHJXM013_G21_get
  // 参数值: LH="26LJ0011", hfNo="J-001", wpsNo="WPS-PV-001/Rev.0"
  // 参数类型: query string
  // 参数含义: 根据令号、接头编号、工艺规程获取焊材定额计算结果列表
  {
    url: "/project/processList/GYHJXM013_G21_get",
    method: "get",
    response: ({ query }) => {
      const LH = String(query?.LH ?? "").trim()
      const firstHfNo = String(query?.hfNo ?? "")
        .split(",")
        .map(item => item.trim())
        .filter(Boolean)[0]
      const firstWpsNo = String(query?.wpsNo ?? "")
        .split(",")
        .map(item => item.trim())
        .filter(Boolean)[0]

      if (!LH) {
        return {
          code: 500,
          msg: "LH不能为空",
        }
      }

      if (!firstHfNo) {
        return {
          code: 500,
          msg: "hfNo不能为空",
        }
      }

      if (!firstWpsNo) {
        return {
          code: 500,
          msg: "wpsNo不能为空",
        }
      }

      const rowSeed = `${LH}-${firstHfNo}-${firstWpsNo}`
      const rowBaseNum =
        (rowSeed.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0) % 9) + 1

      return {
        code: 200,
        msg: "操作成功",
        data: {
          LH,
          hfNo: firstHfNo,
          wpsNo: firstWpsNo,
          weldProcess: "GTAW",
          mname: "ERNiCrMo-4",
          packagestd: "Φ1.6",
          computedNum: Number((rowBaseNum * 1.25).toFixed(2)),
        },
      }
    },
  },
  // 接口名称: /project/processList/GYHJXM013_G22_post
  // 参数值: LH="26LJ0011", type=1, computeType="1", formData={ method:"1", thickness:12, length:180 }, resultItems=[{ id:"1-1", LH:"26LJ0011", hfNo:"J-001", wpsNo:"WPS-PV-001/Rev.0", computedNum:1.25 }]
  // 参数类型: body number|string|object
  // 参数含义: 根据type区分计算(1)或均分(2)，并按计算类型和整批结果项返回结果；默认取resultItems第一项作为当前计算项
  {
    url: "/project/processList/GYHJXM013_G22_post",
    method: "post",
    response: ({ body }) => {
      const LH = String(body?.LH ?? "").trim()
      const type = Number(body?.type || 0)
      const computeType = String(body?.computeType || "").trim()
      const formData =
        body?.formData && typeof body.formData === "object" ? body.formData : null
      const resultItems = Array.isArray(body?.resultItems) ? body.resultItems : []
      const activeResultItem = resultItems[0] || null
      if (
        !LH ||
        ![1, 2].includes(type) ||
        !computeType ||
        !formData ||
        !resultItems.length ||
        !activeResultItem?.id
      ) {
        return {
          code: 500,
          msg: "LH、type、computeType、formData、resultItems不能为空",
        }
      }

      const numericTotal = Object.values(formData).reduce((sum, item) => {
        const value = Number(item)
        return Number.isFinite(value) ? sum + value : sum
      }, 0)
      const filledCount = Object.values(formData).filter(
        item => String(item ?? "").trim() !== "",
      ).length
      const base = Number(activeResultItem?.computedNum ?? 0)
      const result =
        type === 1
          ? Number(
              (
                base +
                filledCount * 0.2 +
                numericTotal * 0.01 +
                Number(computeType || 0) * 0.03
              ).toFixed(2),
            )
          : Number(
              ((base || filledCount || Number(computeType || 0)) / 2 + 0.25).toFixed(2),
            )
      return {
        code: 200,
        msg: type === 1 ? "计算成功" : "均分成功",
        data: [
          {
            hjFf: "SMAW",
            hcHjPh: "J507RH",
            hcGg: "Φ4.0",
            yl: 10,
          },
          {
            hjFf: "SMAW",
            hcHjPh: "A302",
            hcGg: "Φ3.2",
            yl: 7,
          },
          {
            hjFf: "SAW",
            hcHjPh: "ER55-Ni1",
            hcGg: "Φ2.0",
            yl: 5,
          },
          {
            hjFf: "SAW",
            hcHjPh: "",
            hcGg: "",
            yl: 3,
          },
        ],
      }
    },
  },
  // 接口名称: /project/processList/GYHJXM013_G23_post
  // 参数值: rowId=1, resultItems=[{ id:"1-1", computedNum:2.13 }]
  // 参数类型: body number|array
  // 参数含义: 保存焊材定额结果并更新左侧定额状态
  {
    url: "/project/processList/GYHJXM013_G23_post",
    method: "post",
    response: ({ body }) => {
      const rowId = body?.rowId
      const resultItems = Array.isArray(body?.resultItems) ? body.resultItems : []

      if (!rowId) {
        return {
          code: 500,
          msg: "rowId不能为空",
        }
      }

      return {
        code: 200,
        msg: "保存成功",
        data: {
          rowId,
          deStatus: "1",
          resultItems,
          updatedAt: new Date().toISOString(),
        },
      }
    },
  },
  // 接口名称: /project/processList/GYHJXM013_G29_post
  // 参数值: resultItems=[{ id:"1-1", LH:"26LJ0011", hfNo:"J-001", wpsNo:"WPS-PV-001/Rev.0", computedNum:2.13 }]
  // 参数类型: body array
  // 参数含义: 保存计算结果明细
  {
    url: "/project/processList/GYHJXM013_G29_post",
    method: "post",
    response: ({ body }) => {
      const resultItems = Array.isArray(body) ? body : []

      if (!resultItems.length) {
        return {
          code: 500,
          msg: "resultItems不能为空",
        }
      }

      return {
        code: 200,
        msg: "保存成功",
        data: resultItems,
      }
    },
  },

  // 接口名称: /project/processList/GYHJXM013_G24_get
  // 参数值: qualificationItem="GTAW-6G-Ti-II-1-3"
  // 参数类型: query string
  // 参数含义: 根据资质项获取可选焊工列表
  {
    url: "/project/processList/GYHJXM013_G24_get",
    method: "get",
    response: ({ query }) => {
      const qualificationItem = String(query?.qualificationItem ?? "").trim()

      if (!qualificationItem) {
        return {
          code: 500,
          msg: "qualificationItem不能为空",
        }
      }

      const welderMap = {
        "GTAW-6G-Ti-II-1-3": [
          {
            id: "W001",
            welderNo: "HG001",
            welderName: "张建国",
            teamName: "一班",
            certificateNo: "CERT-GTAW-001",
          },
          {
            id: "W002",
            welderNo: "HG002",
            welderName: "李春雷",
            teamName: "一班",
            certificateNo: "CERT-GTAW-002",
          },
          {
            id: "W003",
            welderNo: "HG003",
            welderName: "王海军",
            teamName: "二班",
            certificateNo: "CERT-GTAW-003",
          },
        ],
        "GTAW-5G-Ti-II-2-6": [
          {
            id: "W004",
            welderNo: "HG004",
            welderName: "周晓峰",
            teamName: "二班",
            certificateNo: "CERT-GTAW-004",
          },
          {
            id: "W005",
            welderNo: "HG005",
            welderName: "陈立",
            teamName: "三班",
            certificateNo: "CERT-GTAW-005",
          },
        ],
        "SMAW-3G-CS-4-10": [
          {
            id: "W006",
            welderNo: "HG006",
            welderName: "刘志强",
            teamName: "三班",
            certificateNo: "CERT-SMAW-006",
          },
          {
            id: "W007",
            welderNo: "HG007",
            welderName: "赵文博",
            teamName: "四班",
            certificateNo: "CERT-SMAW-007",
          },
          {
            id: "W008",
            welderNo: "HG008",
            welderName: "孙俊",
            teamName: "四班",
            certificateNo: "CERT-SMAW-008",
          },
          {
            id: "W009",
            welderNo: "HG009",
            welderName: "钱坤",
            teamName: "五班",
            certificateNo: "CERT-SMAW-009",
          },
        ],
        "GMAW-2G-SS-2-4": [
          {
            id: "W010",
            welderNo: "HG010",
            welderName: "吴海东",
            teamName: "一班",
            certificateNo: "CERT-GMAW-010",
          },
          {
            id: "W011",
            welderNo: "HG011",
            welderName: "郑勇",
            teamName: "二班",
            certificateNo: "CERT-GMAW-011",
          },
        ],
        "GTAW-水平固定-Ti-II-6-12": [
          {
            id: "W012",
            welderNo: "HG012",
            welderName: "冯超",
            teamName: "五班",
            certificateNo: "CERT-GTAW-012",
          },
          {
            id: "W013",
            welderNo: "HG013",
            welderName: "褚峰",
            teamName: "六班",
            certificateNo: "CERT-GTAW-013",
          },
          {
            id: "W014",
            welderNo: "HG014",
            welderName: "卫涛",
            teamName: "六班",
            certificateNo: "CERT-GTAW-014",
          },
        ],
        "SMAW-垂直固定-CS-8-16": [
          {
            id: "W015",
            welderNo: "HG015",
            welderName: "蒋伟",
            teamName: "七班",
            certificateNo: "CERT-SMAW-015",
          },
          {
            id: "W016",
            welderNo: "HG016",
            welderName: "沈亮",
            teamName: "七班",
            certificateNo: "CERT-SMAW-016",
          },
          {
            id: "W017",
            welderNo: "HG017",
            welderName: "韩冬",
            teamName: "八班",
            certificateNo: "CERT-SMAW-017",
          },
          {
            id: "W018",
            welderNo: "HG018",
            welderName: "杨磊",
            teamName: "八班",
            certificateNo: "CERT-SMAW-018",
          },
          {
            id: "W019",
            welderNo: "HG019",
            welderName: "朱波",
            teamName: "九班",
            certificateNo: "CERT-SMAW-019",
          },
        ],
        "GMAW-1G-Al-1-3": [
          {
            id: "W020",
            welderNo: "HG020",
            welderName: "秦川",
            teamName: "十班",
            certificateNo: "CERT-GMAW-020",
          },
          {
            id: "W021",
            welderNo: "HG021",
            welderName: "许森",
            teamName: "十班",
            certificateNo: "CERT-GMAW-021",
          },
        ],
        "GTAW-4G-Ti-II-5-10": [
          {
            id: "W022",
            welderNo: "HG022",
            welderName: "何亮",
            teamName: "十一班",
            certificateNo: "CERT-GTAW-022",
          },
          {
            id: "W023",
            welderNo: "HG023",
            welderName: "吕刚",
            teamName: "十一班",
            certificateNo: "CERT-GTAW-023",
          },
          {
            id: "W024",
            welderNo: "HG024",
            welderName: "施鹏",
            teamName: "十二班",
            certificateNo: "CERT-GTAW-024",
          },
          {
            id: "W025",
            welderNo: "HG025",
            welderName: "孔健",
            teamName: "十二班",
            certificateNo: "CERT-GTAW-025",
          },
        ],
      }

      return {
        code: 200,
        msg: "操作成功",
        data: (welderMap[qualificationItem] || []).map(item => ({
          ...item,
          qualificationItem,
        })),
      }
    },
  },
  // 接口名称: /project/processList/GYHJXM013_G25_get
  // 参数值: computeType="1", methodType="1"
  // 参数类型: query string
  // 参数含义: 根据计算类型获取示意图
  {
    url: "/project/processList/GYHJXM013_G25_get",
    method: "get",
    response: ({ query }) => {
      const computeType = String(query?.computeType ?? "").trim()
      const methodType = String(query?.methodType ?? "").trim()
      const hfNo = String(query?.hfNo ?? "").trim()

      if (!computeType) {
        return {
          code: 500,
          msg: "computeType不能为空",
        }
      }

      const imageMap = {
        1: "/src/assets/node/1.png",
        2: "/src/assets/node/2.png",
        3: "/src/assets/node/3.jpg",
        4: "/src/assets/node/4.png",
        5: "/src/assets/node/5.jpeg",
      }

      const dTypeImageMap = {
        1: "/src/assets/node/11.jpeg",
        2: "/src/assets/node/12.jpeg",
        3: "/src/assets/node/13.jpeg",
        4: "/src/assets/node/14.jpeg",
        5: "/src/assets/node/15.jpeg",
        6: "/src/assets/node/16.jpeg",
        7: "/src/assets/node/17.jpeg",
        8: "/src/assets/node/18.jpeg",
      }
       //----------PY  这个应该后端传值--begin ----------------------------
      // const imageUrl =
      //   computeType === "5"
      //     ? dTypeImageMap[methodType] ||
      //       imageMap[computeType] ||
      //       "/src/assets/node/image.png"
      //     : imageMap[computeType] || "/src/assets/node/image.png"
       //----------PY  这个应该后端传值--end ----------------------------
      return {
        code: 200,
        msg: "操作成功",
        data: {
          computeType,
          methodType,
          imageUrl,
        },
      }
    },
  },
  // 接口名称: /project/processList/GYHJXM013_G26_post
  // 参数值: { LH:"26LJ0011", data:[{ hf_no:"J-011A", wpsNo:"WPS-PV-001/Rev.0", revStatus:"0.1" }, { hf_no:"J-011B", wpsNo:"WPS-PV-001/Rev.0", revStatus:"0.5" }] }
  // 参数类型: body object
  // 参数含义: 根据父行下的子行数据批量删除工艺规程
  {
    url: "/project/processList/GYHJXM013_G26_post",
    method: "post",
    response: ({ body }) => {
      const LH = String(body?.LH ?? "").trim()
      const rows = Array.isArray(body?.data)
        ? body.data.map(item => ({
            hf_no: String(item?.hf_no ?? "").trim(),
            wpsNo: String(item?.wpsNo ?? "").trim(),
            revStatus: String(item?.revStatus ?? "").trim(),
          }))
        : []

      if (!LH) {
        return {
          code: 500,
          msg: "LH不能为空",
        }
      }

      if (!rows.length) {
        return {
          code: 500,
          msg: "data不能为空，且必须为数组",
        }
      }

      if (rows.some(item => !item.hf_no)) {
        return {
          code: 500,
          msg: "hf_no不能为空",
        }
      }

      if (rows.some(item => !item.revStatus)) {
        return {
          code: 500,
          msg: "revStatus不能为空",
        }
      }

      if (rows.some(item => !item.wpsNo)) {
        return {
          code: 500,
          msg: "wpsNo不能为空",
        }
      }

      return {
        code: 200,
        msg: "删除成功",
        data: {
          rows: rows.map(item => ({
            LH,
            hf_no: item.hf_no,
            wpsNo: item.wpsNo,
            revStatus: item.revStatus,
          })),
          count: rows.length,
          updatedAt: new Date().toISOString(),
        },
      }
    },
  },
  // 接口名称: /project/processList/GYHJXM013_G28_get
  // 参数值: userId="1"
  // 参数类型: query string
  // 参数含义: 根据当前用户获取节点清单按钮权限
  {
    url: "/project/processList/GYHJXM013_G28_get",
    method: "get",
    response: ({ query }) => {
      const userId = String(query?.userId ?? "").trim()

      if (!userId) {
        return {
          code: 500,
          msg: "userId不能为空",
        }
      }

      return {
        code: 200,
        msg: "操作成功",
        data: {
          isAdd: true,
          isSave: true,
          isSubmit: true,
          isReview: true,
          isApprove: true,
          isDismiss: true,
          isUpgrade: true,
          isExport: true,
          isPrint: true,
          isDelete: true,
          isEdit: true,
        },
      }
    },
  },
]
