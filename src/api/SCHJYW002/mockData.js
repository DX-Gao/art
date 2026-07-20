import f11 from "@/assets/node/11.jpeg";
// 令号池 总数居
export let orderPoolList = [
  { name: "AMT-251215", value: 1, id: 1 },
  { name: "AMT-251216", value: 2, id: 2 },
  { name: "AMT-251217", value: 3, id: 3 },
  { name: "AMT-251218", value: 4, id: 4 },
  { name: "AMT-251219", value: 5, id: 5 },
  { name: "AMT-251220", value: 6, id: 6 },
  { name: "AMT-251221", value: 7, id: 7 },
  {  }, // 保留空对象
  { name: "BMT-251222", value: 8, id: 8 },
  { name: "BMT-251223", value: 9, id: 9 },
  { name: "BMT-251224", value: 10, id: 10 },
  { name: "BMT-251225", value: 11, id: 11 },
  { name: "BMT-251226", value: 12, id: 12 },
  { name: "BMT-251227", value: 13, id: 13 },
  { name: "BMT-251228", value: 14, id: 14 },
  { name: "BMT-251229", value: 15, id: 15 },
  {  }, // 保留空对象
  { name: "CMT-251230", value: 16, id: 16 },
  { name: "CMT-251231", value: 17, id: 17 },
  { name: "CMT-260101", value: 18, id: 18 },
  { name: "CMT-260102", value: 19, id: 19 },
  { name: "CMT-260103", value: 20, id: 20 },
  { name: "CMT-260104", value: 21, id: 21 },
  { name: "CMT-260105", value: 22, id: 22 },
  { name: "CMT-260106", value: 23, id: 23 },
  { name: "CMT-260107", value: 24, id: 24 },
  { name: "CMT-260108", value: 25, id: 25 },
  { name: "CMT-260109", value: 26, id: 26 },
  { name: "CMT-260110", value: 27, id: 27 },
  { name: "CMT-260111", value: 28, id: 28 },
  { name: "CMT-260112", value: 29, id: 29 },
  { name: "CMT-260113", value: 30, id: 30 },
  { name: "CMT-260114", value: 31, id: 31 },
  { name: "CMT-260115", value: 32, id: 32 }

]
// 任务明细 table列数据(header)
export let columns =[
    {
        columnCode: "linghao",
        columnId: 10,
        columnIsOrdery: 0,
        columnIsQuery: 0,
        columnName: "令号",
        columnOrderBy: 3,
        columnWidth: 120,
        companyId: "000000004",

        fieldCode: "linghao",
        slot: "linghao",
    },
    {
        columnCode: "hanfeng",
        columnId: 10,
        columnIsOrdery: 0,
        columnIsQuery: 0,
        columnName: "接头号",
        columnOrderBy: 3,
        columnWidth: 150,
        companyId: "000000004",
        fieldCode: "hanfeng",
        slot: "hanfeng",
    },
    // {
    //     columnCode: "status",
    //     columnId: 10,
    //     columnIsOrdery: 0,
    //     columnIsQuery: 0,
    //     columnName: "状态",
    //     columnOrderBy: 3,
    //     columnWidth: 120,
    //     companyId: "000000004",
    //     fieldCode: "status",
    //     slot: "status",
    // },
    {
        columnCode: "wps",
        columnId: 10,
        columnIsOrdery: 0,
        columnIsQuery: 0,
        columnName: "WPS",
        columnOrderBy: 3,
        columnWidth: 180,
        companyId: "000000004",
        fieldCode: "wps",
        slot: "wps",
    },
    {
        columnCode: "dianhan",
        columnId: 10,
        columnIsOrdery: 0,
        columnIsQuery: 0,
        columnName: "点焊",
        columnOrderBy: 3,
        columnWidth: 100,
        companyId: "000000004",
        fieldCode: "dianhan",
        slot: "dianhan",
    },
    {
        columnCode: "hanjie",
        columnId: 10,
        columnIsOrdery: 0,
        columnIsQuery: 0,
        columnName: "焊接方法及任务",
        columnOrderBy: 3,
        columnWidth: 260,
        companyId: "000000004",
        fieldCode: "hanjie",
        slot: "hanjie",
    },
    {
        columnCode: "wusun",
        columnId: 10,
        columnIsOrdery: 0,
        columnIsQuery: 0,
        columnName: "无损检测任务",
        columnOrderBy: 3,
        columnWidth: 320,
        companyId: "000000004",
        fieldCode: "wusun",
        slot: "wusun",
    },
    {
        columnCode: "linggong",
        columnId: 10,
        columnIsOrdery: 0,
        columnIsQuery: 0,
        columnName: "当班领工人",
        columnOrderBy: 3,
        columnWidth: 180,
        companyId: "000000004",
        fieldCode: "linggong",
        slot: "linggong",
    },
    {
        columnCode: "mucai",
        columnId: 10,
        columnIsOrdery: 0,
        columnIsQuery: 0,
        columnName: "母材规格",
        columnOrderBy: 3,
        columnWidth: 180,
        companyId: "000000004",
        showOverflowTooltip:true,
        fieldCode: "mucai",
    },
    {
        columnCode: "hancai",
        columnId: 10,
        columnIsOrdery: 0,
        columnIsQuery: 0,
        columnName: "焊材规格",
        columnOrderBy: 3,
        columnWidth: 180,
        companyId: "000000004",
        showOverflowTooltip:true,
        fieldCode: "hancai",
    },
    {
        columnCode: "beizhu",
        columnId: 10,
        columnIsOrdery: 0,
        columnIsQuery: 0,
        columnName: "备注",
        columnOrderBy: 3,
        columnWidth: 180,
        companyId: "000000004",
        fieldCode: "beizhu",

        slot: "beizhu",
    },
];
// 任务明细 table数据(表格数据)
export let tableData = [

    {
        id: 1,
        numberId:1,//令号id
        linghao: "25LJ001",
        hanfeng: "A1+S1",
        status: "1",
        wps: "WPS-V25023A-02",
        dianhan: "1",
        hanjie: [
            {
                taskId: 1,//任务id
                fatherId: 1,//父id
                numberId: 1,//令号id

                hjGdH: 'z1001',//焊接工单号
                hfBh: 'hf001',//接头编号
                hjRwBh: 'hj10001',//焊接任务编号
                name: 'GTAW',//焊接任务名
                hjFf: '方法1',//焊接方法
                status: 1,
                isGth: false,//是否感叹号
                gthType: 0,//叹号类型
                thRemark: '111',//叹号备注
                isIssueItem: 1,//是否有问题项
                issueItem: '质检不合格',//问题内容
                feedBack: "张三",//反馈人
                time: "2026.1.1",//时间
                isDrrw: false,//是否我的当日任务项
                isNCR: false,//是否NCR
                ncrRemark: '备注0001',
                clickSelect: false,//单击选中
                dblclick: false,

                isReceived: true,//是否已领工
                isCanceled: false,//是否已取消领工
                isPause: true,//暂停
                isRestart: true,//重新开始
                isClose: false,//关闭
                isCancelClose: false,//取消关闭
                isReset: false,//重置
            },{
                taskId: 1,//任务id
                fatherId: 1,//父id
                numberId: 1,//令号id

                hjGdH: 'z1001',//焊接工单号
                hfBh: 'hf001',//接头编号
                hjRwBh: 'hj10001',//焊接任务编号
                name: 'SMAW',//焊接任务名
                hjFf: '方法2',//焊接方法
                status: 2,
                isGth: false,//是否感叹号
                gthType: 1,//叹号类型
                thRemark: '111',//叹号备注
                isIssueItem: 1,//是否有问题项
                issueItem: '质检不合格',//问题内容
                feedBack: "张三",//反馈人
                time: "2026.1.1",//时间
                isDrrw: true,//是否我的当日任务项
                isNCR: false,//是否NCR
                ncrRemark: '备注0001',
                clickSelect: false,//单击选中
                dblclick: false,

                isReceived: true,//是否已领工
                isCanceled: false,//是否已取消领工
                isPause: true,//暂停
                isRestart: true,//重新开始
                isClose: false,//关闭
                isCancelClose: false,//取消关闭
                isReset: false,//重置
            },{
                taskId: 1,//任务id
                fatherId: 1,//父id
                numberId: 1,//令号id

                hjGdH: 'z1001',//焊接工单号
                hfBh: 'hf001',//接头编号
                hjRwBh: 'hj10001',//焊接任务编号
                name: 'SAW',//焊接任务名
                hjFf: '方法3',//焊接方法
                status: 6,
                isGth: true,//是否感叹号
                gthType: 1,//叹号类型
                thRemark: '111',//叹号备注
                isIssueItem: 1,//是否有问题项
                issueItem: '质检不合格',//问题内容
                feedBack: "张三",//反馈人
                time: "2026.1.1",//时间
                isDrrw: false,//是否我的当日任务项
                isNCR: false,//是否NCR
                ncrRemark: '备注0001',
                clickSelect: false,//单击选中
                dblclick: false,

                isReceived: true,//是否已领工
                isCanceled: false,//是否已取消领工
                isPause: true,//暂停
                isRestart: true,//重新开始
                isClose: false,//关闭
                isCancelClose: false,//取消关闭
                isReset: false,//重置
            }
        ],
        wusun: [
            {
                workOrder: 'AS110',//焊接工单号
                weldNumber: 'HF100',//接头编号
                noTaskNumber: 'Ts100',//无损任务编号
                timingMethod: '焊前',//检测时机方法
                detectionRatio: '10%',//检测比例
                detectionMethod: 'UT',//检测方法
                taskStatus: '1',//任务状态
                isExclamation: true,//是否感叹号
                exclamationType: 0,//叹号类型
                exclamationRemark: '111',//叹号备注
                isIssueItem: 1,//是否有问题项
                issueItem: '质检不合格',//问题内容
                isNCR: false,
                ncrRemark: '备注0001',
                isReceived: false,//是否已领工
                isCanceled: false,//是否已取消领工
                feedBack: "张三",//反馈人
                time: "2026.1.1",//时间

                name: "焊前100%PT/I",//无损任务名
                status: "1",//任务状态
            },
            {
                workOrder: 'AS110',//焊接工单号
                weldNumber: 'HF100',//接头编号
                noTaskNumber: 'Ts100',//无损任务编号
                timingMethod: '焊后',//检测时机方法
                detectionRatio: '100%',//检测比例
                detectionMethod: 'PT',//检测方法
                taskStatus: '1',//任务状态
                isExclamation: true,//是否感叹号
                exclamationType: 1,//叹号类型
                exclamationRemark: '111',//叹号备注
                isIssueItem: 1,//是否有问题项
                issueItem: '质检不合格',//问题内容
                isNCR: false,
                ncrRemark: '备注0001',
                isReceived: false,//是否已领工
                isCanceled: false,//是否已取消领工
                feedBack: "张三",//反馈人
                time: "2026.1.1",//时间

                name: "焊后100%PT/I",
                status: "2",
            }
        ],
        linggong: "郑永聪,周志伟",
        mucai: "16MnIII+Q345E1111111111111111111111111",
        hancai: "ER50-6 Φ2.011111111111111111111111111111111111",
        beizhu:'1111',
        linghaoNo:'111111111',
        hanfengWorkOrder:'1111',
        gybanben:1,
    },
    {
        id: 1,
        numberId:1,
        linghao: "25LJ001",
        hanfeng: "A1+S1",
        status: "0",
        wps: "WPS-V25023A-02",
        dianhan: "1",

        hanjie: [
        {
            hjgdh:'z1001',//焊接工单号
            hfbh:'hf001',//接头编号
            hjrwbh:'hj10001',//焊接任务编号
            name:'GTAW',//"GTAW", "SMAW"焊接任务名
            hjff:'方法1',//焊接方法
            status:0,
            isgth:false,//是否感叹号
            gthType:0,//叹号类型
            thRemark:'111',//叹号备注
            isissueItem:1,//是否有问题项
            issueItem:'质检不合格',//问题内容
            feedback:"张三",//反馈人
            time:"2026.1.1",//时间
            isdrrw:false,//是否我的当日任务项
            isNCR:false,//是否NCR
            ncrRemark:'备注0001',
            isReceived:false,//是否已领工
            isCanceled:false,//是否已取消领工
        },{
            hjgdh:'z1001',//焊接工单号
            hfbh:'hf001',//接头编号
            hjrwbh:'hj10001',//焊接任务编号
            name:'SAW',//"GTAW", "SMAW"焊接任务名
            hjff:'方法2',//焊接方法
            status:2,
            isgth:false,//是否感叹号
            gthType:1,//叹号类型
            thRemark:'111',//叹号备注
            isissueItem:1,//是否有问题项
            issueItem:'质检不合格',//问题内容
            feedback:"张三",//反馈人
            time:"2026.1.1",//时间
            isdrrw:true,//是否我的当日任务项
            isNCR:false,//是否NCR
            ncrRemark:'备注0001'

        },{
            hjgdh:'z1001',//焊接工单号
            hfbh:'hf001',//接头编号
            hjrwbh:'hj10001',//焊接任务编号
            name:'SAW',//"GTAW", "SMAW"焊接任务名
            hjff:'方法3',//焊接方法
            status:4,
            isgth:true,//是否感叹号
            gthType:1,//叹号类型
            thRemark:'111',//叹号备注
            isissueItem:1,//是否有问题项
            issueItem:'质检不合格',//问题内容
            feedback:"张三",//反馈人
            time:"2026.1.1",//时间
            isdrrw:false,//是否我的当日任务项
            isNCR:false,//是否NCR
            ncrRemark:'备注0001'

        }
        ],
        wusun: [
        {
            name: "焊前100%PT/I",
            status: "3",
        },
        {
            name: "焊后100%PT/I",
            status: "4",
        },
        ],
        linggong: "郑永聪,周志伟",
        mucai: "16MnIII+Q345E",
        hancai: "ER50-6 Φ2.0",
    },
    {
        id: 1,
        numberId:1,
        linghao: "25LJ001",
        hanfeng: "A1+S1",

        wps: "WPS-V25023A-02",
        dianhan: "2",
        hanjie: [{
        hjgdh:'z1001',//焊接工单号
        hfbh:'hf001',//接头编号
        hjrwbh:'hj10001',//焊接任务编号
        name:'GTAW',//"GTAW", "SMAW"焊接任务名
        hjff:'方法1',//焊接方法
        status:-1,
        isgth:false,//是否感叹号
        gthType:0,//叹号类型
        thRemark:'111',//叹号备注
        isissueItem:1,//是否有问题项
        issueItem:'质检不合格',//问题内容
        feedback:"张三",//反馈人
        time:"2026.1.1",//时间
        isdrrw:false,//是否我的当日任务项
        isNCR:false,//是否NCR
        ncrRemark:'备注0001',
        isReceived:true,//是否已领工
        isCanceled:false,//是否已取消领工
    }],
        wusun: [
        {
            name: "焊前100%PT/I",
            status: "5",
        },
        {
            name: "焊后100%PT/I",
            status: "1",
        },
        ],
        linggong: "郑永聪",
        mucai: "16MnIII+Q345E",
        hancai: "ER50-6 Φ2.0",
    },
    {
        id: 1,
        numberId:1,
        linghao: "25LJ001",
        hanfeng: "A1+S1",
        status: "2",
        wps: "WPS-V25023A-02",
        dianhan: "1",
        hanjie: ["GTAW", "SMAW", "SAW"],
        wusun: [
        {
            name: "焊前100%PT/I",
            status: "1",
        },
        {
            name: "焊后100%PT/I",
            status: "1",
        },
        ],
        linggong: "周志伟",
        mucai: "16MnIII+Q345E",
        hancai: "ER50-6 Φ2.0",
    },
    {
        id: 1,
        numberId:1,
        linghao: "25LJ001",
        hanfeng: "A1+S1",
        status: "5",
        wps: "WPS-V25023A-02",
        dianhan: "1",
        hanjie: ["GTAW", "SMAW"],
        wusun: [
        {
            name: "焊前100%PT/I",
            status: "1",
        },
        {
            name: "焊后100%PT/I",
            status: "2",
        },
        ],
        linggong: "郑永聪,周志伟",
        mucai: "16MnIII+Q345E",
        hancai: "ER50-6 Φ2.0",
    },
    {
        id: 1,
        numberId:2,
        linghao: "25LJ001",
        hanfeng: "A1+S1",
        status: "1",
        wps: "WPS-V25023A-02",
        dianhan: "1",
        hanjie: ["GTAW", "SAW"],
        wusun: [
        {
            name: "焊前100%PT/I",
            status: "3",
        },
        {
            name: "焊后100%PT/I",
            status: "4",
        },
        ],
        linggong: "郑永聪,周志伟",
        mucai: "16MnIII+Q345E",
        hancai: "ER50-6 Φ2.0",
    },
    {
        id: 1,
        numberId:2,
        linghao: "25LJ001",
        hanfeng: "A1+S1",
        status: "3",
        wps: "WPS-V25023A-02",
        dianhan: "2",
        hanjie: ["GTAW"],
        wusun: [
        {
            name: "焊前100%PT/I",
            status: "5",
        },
        {
            name: "焊后100%PT/I",
            status: "1",
        },
        ],
        linggong: "郑永聪",
        mucai: "16MnIII+Q345E",
        hancai: "ER50-6 Φ2.0",
    },
    {
        id: 1,
        numberId:2,
        linghao: "25LJ001",
        hanfeng: "A1+S1",
        status: "2",
        wps: "WPS-V25023A-02",
        dianhan: "1",
        hanjie: ["GTAW", "SMAW", "SAW"],
        wusun: [
        {
            name: "焊前100%PT/I",
            status: "1",
        },
        {
            name: "焊后100%PT/I",
            status: "1",
        },
        ],
        linggong: "周志伟",
        mucai: "16MnIII+Q345E",
        hancai: "ER50-6 Φ2.0",
    },
    {
        id: 1,
        numberId:2,
        linghao: "25LJ001",
        hanfeng: "A1+S1",
        status: "4",
        wps: "WPS-V25023A-02",
        dianhan: "1",
        hanjie: ["GTAW", "SMAW"],
        wusun: [
        {
            name: "焊前100%PT/I",
            status: "1",
        },
        {
            name: "焊后100%PT/I",
            status: "2",
        },
        ],
        linggong: "郑永聪,周志伟",
        mucai: "16MnIII+Q345E",
        hancai: "ER50-6 Φ2.0",
    },
    {
        id: 1,
        numberId:3,
        linghao: "25LJ001",
        hanfeng: "A1+S1",
        status: "6",
        wps: "WPS-V25023A-02",
        dianhan: "1",
        hanjie: ["GTAW", "SAW"],
        wusun: [
        {
            name: "焊前100%PT/I",
            status: "3",
        },
        {
            name: "焊后100%PT/I",
            status: "4",
        },
        ],
        linggong: "郑永聪,周志伟",
        mucai: "16MnIII+Q345E",
        hancai: "ER50-6 Φ2.0",
    },
    {
        id: 1,
        numberId:4,
        linghao: "25LJ001",
        hanfeng: "A1+S1",
        status: "3",
        wps: "WPS-V25023A-02",
        dianhan: "2",
        hanjie: ["GTAW"],
        wusun: [
        {
            name: "焊前100%PT/I",
            status: "5",
        },
        {
            name: "焊后100%PT/I",
            status: "1",
        },
        ],
        linggong: "郑永聪",
        mucai: "16MnIII+Q345E",
        hancai: "ER50-6 Φ2.0",
    },
    {
        id: 1,
        numberId:5,
        linghao: "25LJ001",
        hanfeng: "A1+S1",
        status: "2",
        wps: "WPS-V25023A-02",
        dianhan: "1",
        hanjie: ["GTAW", "SMAW", "SAW"],
        wusun: [
        {
            name: "焊前100%PT/I",
            status: "1",
        },
        {
            name: "焊后100%PT/I",
            status: "1",
        },
        ],
        linggong: "周志伟",
        mucai: "16MnIII+Q345E",
        hancai: "ER50-6 Φ2.0",
    },
    {
        id: 1,
        numberId:3,
        linghao: "25LJ001",
        hanfeng: "A1+S1",
        status: "4",
        wps: "WPS-V25023A-02",
        dianhan: "1",
        hanjie: ["GTAW", "SMAW"],
        wusun: [
        {
            name: "焊前100%PT/I",
            status: "1",
        },
        {
            name: "焊后100%PT/I",
            status: "2",
        },
        ],
        linggong: "郑永聪,周志伟",
        mucai: "16MnIII+Q345E",
        hancai: "ER50-6 Φ2.0",
    },
    {
        id: 1,
        numberId:3,
        linghao: "25LJ001",
        hanfeng: "A1+S1",
        status: "1",
        wps: "WPS-V25023A-02",
        dianhan: "1",
        hanjie: ["GTAW", "SAW"],
        wusun: [
        {
            name: "焊前100%PT/I",
            status: "3",
        },
        {
            name: "焊后100%PT/I",
            status: "4",
        },
        ],
        linggong: "郑永聪,周志伟",
        mucai: "16MnIII+Q345E",
        hancai: "ER50-6 Φ2.0",
    },
    {
        id: 1,
        numberId:5,
        linghao: "25LJ001",
        hanfeng: "A1+S1",
        status: "3",
        wps: "WPS-V25023A-02",
        dianhan: "2",
        hanjie: ["GTAW"],
        wusun: [
        {
            name: "焊前100%PT/I",
            status: "5",
        },
        {
            name: "焊后100%PT/I",
            status: "1",
        },
        ],
        linggong: "郑永聪",
        mucai: "16MnIII+Q345E",
        hancai: "ER50-6 Φ2.0",
    },
    {
        id: 1,
        numberId:6,
        linghao: "25LJ001",
        hanfeng: "A1+S1",
        status: "2",
        wps: "WPS-V25023A-02",
        dianhan: "1",
        hanjie: ["GTAW", "SMAW", "SAW"],
        wusun: [
        {
            name: "焊前100%PT/I",
            status: "1",
        },
        {
            name: "焊后100%PT/I",
            status: "1",
        },
        ],
        linggong: "周志伟",
        mucai: "16MnIII+Q345E",
        hancai: "ER50-6 Φ2.0",
    },
];

// 任务详情
export let taskDetails =[{
  taskId:1,
  taskTypeStr: 'GTAW',// 任务类型

  hjTaskNo: 'hj10001',// 焊接任务编号
  gdNo: 'z1001',// 工单号
  lh: "25LJ001",// 令号
  taskType: 0,// 任务类型

  hfNo: 'hf001',// 接头编号
  hfProcRev: 'V3.1',// 接头工艺版本
  wpsNo: 'WPS-25-001',// WPS
  wpsRev: 'V2.0',// WPS版本
  pqrNo: 'PQR-25-001',// PQR
  weldProcess: 'GTAW',// 焊接方法
  taskName: '压力容器环缝焊接',// 任务名称
  taskDis: '25LJ001令号下压力容器筒体环缝氩弧焊作业',// 任务描述
  planerRmk: '作业前需确认母材材质为304不锈钢，严格按WPS-25-001 V2.0执行',// 计划员说明
  taskStatus: 1,// 状态（1-执行中）
  taskStatusStr: '执行中',// 状态（1-执行中）
  taskBk: '无特殊工艺要求，作业完成后需做渗透检测',// 备注
  sgcjFlag: 0,// 手工任务标识（0-否，1-是）
  taskTime: '2026-03-17 08:30:00',// 任务生成时间
  taskYcFlag: 0,// 任务异常标识（0-正常，1-异常）
  cpyDomain: 'CN001',//公司域
  dptDomain: 'WELD002',//部门域
  gxStepNo: 'STEP-25-007',// 关联工步码
  gxStepSeq: 7,// 关联工步顺序号
  taskNum: 8.00,// 数量
  fatherId: 'hj10000',// 父任务编号
  hfTaskNo: 'hft-25-001',// 接头任务编号
  hcName: 'ER308L',// 焊材牌号
  hcSize: 'φ2.5mm',// 焊材型号规格
  hcDis: '奥氏体不锈钢实芯焊丝，适配304母材氩弧焊',// 焊材要素描述
  hcNum: 6.20,// 焊材定额
  hcType: '实芯焊丝',// 焊材类别
  hcBz: 'GB/T 14957-2017',// 标准
  hcTssx: '不锈钢焊丝'// 材料标准
}]

// 执行记录
export let  executionRecord = [
  {
    taskId:1,
    id: 1,
    hfTaskNo: "任务1", // 焊接任务编号
    gdNo: 'G001', // 工单号
    lh: 'L1001', // 令号
    hfNo: 'HF1001', // 接头编号
    hfProcRev: '1.0', // 接头工艺版本
    jlType: '图片', // 记录类型
    doAction: '动作001', // 执行动作
    doDis: '执行说明1', // 执行说明
    doPerson: '张三', // 执行人
    doTime: '2026-12-1 12:00:00', // 执行时间
    teamName: "班组1", // 班组
    teamBz: "倒班", // 班制
    taskNum: 11, // 数量
    taskPrt: "11%", // 百分比
    weldDeph: '11cm', // 接头深度
    rdBk: '1112', // 备注
    checkNo: '100001', // 关联检验任务号
  },
  {
    id: 2,
    hfTaskNo: "任务2", // 焊接任务编号
    gdNo: 'G002', // 工单号
    lh: 'L1002', // 令号
    hfNo: 'HF1002', // 接头编号
    hfProcRev: '2.0', // 接头工艺版本
    jlType: '文档', // 记录类型
    doAction: '动作002', // 执行动作
    doDis: '执行说明2', // 执行说明
    doPerson: '李四', // 执行人
    doTime: '12：12：00', // 执行时间
    teamName: "班组2", // 班组
    teamBz: "长白班", // 班制
    taskNum: 12, // 数量
    taskPrt: "12%", // 百分比
    weldDeph: '12cm', // 接头深度
    rdBk: '1113', // 备注
    checkNo: '100002', // 关联检验任务号
  },
  {
    id: 3,
    hfTaskNo: "任务3", // 焊接任务编号
    gdNo: 'G003', // 工单号
    lh: 'L1003', // 令号
    hfNo: 'HF1003', // 接头编号
    hfProcRev: '3.0', // 接头工艺版本
    jlType: '图片', // 记录类型
    doAction: '动作003', // 执行动作
    doDis: '执行说明3', // 执行说明
    doPerson: '王五', // 执行人
    doTime: '12：13：00', // 执行时间
    teamName: "班组3", // 班组
    teamBz: "倒班", // 班制
    taskNum: 13, // 数量
    taskPrt: "13%", // 百分比
    weldDeph: '13cm', // 接头深度
    rdBk: '1114', // 备注
    checkNo: '100003', // 关联检验任务号
  },
  {
    id: 4,
    hfTaskNo: "任务4", // 焊接任务编号
    gdNo: 'G004', // 工单号
    lh: 'L1004', // 令号
    hfNo: 'HF1004', // 接头编号
    hfProcRev: '1.0', // 接头工艺版本
    jlType: '文档', // 记录类型
    doAction: '动作004', // 执行动作
    doDis: '执行说明4', // 执行说明
    doPerson: '赵六', // 执行人
    doTime: '12：14：00', // 执行时间
    teamName: "班组4", // 班组
    teamBz: "长白班", // 班制
    taskNum: 14, // 数量
    taskPrt: "14%", // 百分比
    weldDeph: '14cm', // 接头深度
    rdBk: '1115', // 备注
    checkNo: '100004', // 关联检验任务号
  },
  {
    id: 5,
    hfTaskNo: "任务5", // 焊接任务编号
    gdNo: 'G005', // 工单号
    lh: 'L1005', // 令号
    hfNo: 'HF1005', // 接头编号
    hfProcRev: '2.0', // 接头工艺版本
    jlType: '图片', // 记录类型
    doAction: '动作005', // 执行动作
    doDis: '执行说明5', // 执行说明
    doPerson: '钱七', // 执行人
    doTime: '12：15：00', // 执行时间
    teamName: "班组1", // 班组
    teamBz: "倒班", // 班制
    taskNum: 15, // 数量
    taskPrt: "15%", // 百分比
    weldDeph: '15cm', // 接头深度
    rdBk: '1116', // 备注
    checkNo: '100005', // 关联检验任务号
  },
  {
    id: 6,
    hfTaskNo: "任务6", // 焊接任务编号
    gdNo: 'G006', // 工单号
    lh: 'L1006', // 令号
    hfNo: 'HF1006', // 接头编号
    hfProcRev: '3.0', // 接头工艺版本
    jlType: '文档', // 记录类型
    doAction: '动作006', // 执行动作
    doDis: '执行说明6', // 执行说明
    doPerson: '张三', // 执行人
    doTime: '12：16：00', // 执行时间
    teamName: "班组2", // 班组
    teamBz: "长白班", // 班制
    taskNum: 16, // 数量
    taskPrt: "16%", // 百分比
    weldDeph: '16cm', // 接头深度
    rdBk: '1117', // 备注
    checkNo: '100006', // 关联检验任务号
  },
  {
    id: 7,
    hfTaskNo: "任务7", // 焊接任务编号
    gdNo: 'G007', // 工单号
    lh: 'L1007', // 令号
    hfNo: 'HF1007', // 接头编号
    hfProcRev: '1.0', // 接头工艺版本
    jlType: '图片', // 记录类型
    doAction: '动作007', // 执行动作
    doDis: '执行说明7', // 执行说明
    doPerson: '李四', // 执行人
    doTime: '12：17：00', // 执行时间
    teamName: "班组3", // 班组
    teamBz: "倒班", // 班制
    taskNum: 17, // 数量
    taskPrt: "17%", // 百分比
    weldDeph: '17cm', // 接头深度
    rdBk: '1118', // 备注
    checkNo: '100007', // 关联检验任务号
  },
  {
    id: 8,
    hfTaskNo: "任务8", // 焊接任务编号
    gdNo: 'G008', // 工单号
    lh: 'L1008', // 令号
    hfNo: 'HF1008', // 接头编号
    hfProcRev: '2.0', // 接头工艺版本
    jlType: '文档', // 记录类型
    doAction: '动作008', // 执行动作
    doDis: '执行说明8', // 执行说明
    doPerson: '王五', // 执行人
    doTime: '12：18：00', // 执行时间
    teamName: "班组4", // 班组
    teamBz: "长白班", // 班制
    taskNum: 18, // 数量
    taskPrt: "18%", // 百分比
    weldDeph: '18cm', // 接头深度
    rdBk: '1119', // 备注
    checkNo: '100008', // 关联检验任务号
  },
  {
    id: 9,
    hfTaskNo: "任务9", // 焊接任务编号
    gdNo: 'G009', // 工单号
    lh: 'L1009', // 令号
    hfNo: 'HF1009', // 接头编号
    hfProcRev: '3.0', // 接头工艺版本
    jlType: '图片', // 记录类型
    doAction: '动作009', // 执行动作
    doDis: '执行说明9', // 执行说明
    doPerson: '赵六', // 执行人
    doTime: '12：19：00', // 执行时间
    teamName: "班组1", // 班组
    teamBz: "倒班", // 班制
    taskNum: 19, // 数量
    taskPrt: "19%", // 百分比
    weldDeph: '19cm', // 接头深度
    rdBk: '1120', // 备注
    checkNo: '100009', // 关联检验任务号
  },
  {
    id: 10,
    hfTaskNo: "任务10", // 焊接任务编号
    gdNo: 'G010', // 工单号
    lh: 'L1010', // 令号
    hfNo: 'HF1010', // 接头编号
    hfProcRev: '1.0', // 接头工艺版本
    jlType: '文档', // 记录类型
    doAction: '动作010', // 执行动作
    doDis: '执行说明10', // 执行说明
    doPerson: '钱七', // 执行人
    doTime: '12：20：00', // 执行时间
    teamName: "班组2", // 班组
    teamBz: "长白班", // 班制
    taskNum: 20, // 数量
    taskPrt: "20%", // 百分比
    weldDeph: '20cm', // 接头深度
    rdBk: '1121', // 备注
    checkNo: '100010', // 关联检验任务号
  },
  {
    id: 11,
    hfTaskNo: "任务11", // 焊接任务编号
    gdNo: 'G011', // 工单号
    lh: 'L1011', // 令号
    hfNo: 'HF1011', // 接头编号
    hfProcRev: '2.0', // 接头工艺版本
    jlType: '图片', // 记录类型
    doAction: '动作011', // 执行动作
    doDis: '执行说明11', // 执行说明
    doPerson: '张三', // 执行人
    doTime: '12：21：00', // 执行时间
    teamName: "班组3", // 班组
    teamBz: "倒班", // 班制
    taskNum: 21, // 数量
    taskPrt: "21%", // 百分比
    weldDeph: '21cm', // 接头深度
    rdBk: '1122', // 备注
    checkNo: '100011', // 关联检验任务号
  },
  {
    id: 12,
    hfTaskNo: "任务12", // 焊接任务编号
    gdNo: 'G012', // 工单号
    lh: 'L1012', // 令号
    hfNo: 'HF1012', // 接头编号
    hfProcRev: '3.0', // 接头工艺版本
    jlType: '文档', // 记录类型
    doAction: '动作012', // 执行动作
    doDis: '执行说明12', // 执行说明
    doPerson: '李四', // 执行人
    doTime: '12：22：00', // 执行时间
    teamName: "班组4", // 班组
    teamBz: "长白班", // 班制
    taskNum: 22, // 数量
    taskPrt: "22%", // 百分比
    weldDeph: '22cm', // 接头深度
    rdBk: '1123', // 备注
    checkNo: '100012', // 关联检验任务号
  },
  {
    id: 13,
    hfTaskNo: "任务13", // 焊接任务编号
    gdNo: 'G013', // 工单号
    lh: 'L1013', // 令号
    hfNo: 'HF1013', // 接头编号
    hfProcRev: '1.0', // 接头工艺版本
    jlType: '图片', // 记录类型
    doAction: '动作013', // 执行动作
    doDis: '执行说明13', // 执行说明
    doPerson: '王五', // 执行人
    doTime: '12：23：00', // 执行时间
    teamName: "班组1", // 班组
    teamBz: "倒班", // 班制
    taskNum: 23, // 数量
    taskPrt: "23%", // 百分比
    weldDeph: '23cm', // 接头深度
    rdBk: '1124', // 备注
    checkNo: '100013', // 关联检验任务号
  },
  {
    id: 14,
    hfTaskNo: "任务14", // 焊接任务编号
    gdNo: 'G014', // 工单号
    lh: 'L1014', // 令号
    hfNo: 'HF1014', // 接头编号
    hfProcRev: '2.0', // 接头工艺版本
    jlType: '文档', // 记录类型
    doAction: '动作014', // 执行动作
    doDis: '执行说明14', // 执行说明
    doPerson: '赵六', // 执行人
    doTime: '12：24：00', // 执行时间
    teamName: "班组2", // 班组
    teamBz: "长白班", // 班制
    taskNum: 24, // 数量
    taskPrt: "24%", // 百分比
    weldDeph: '24cm', // 接头深度
    rdBk: '1125', // 备注
    checkNo: '100014', // 关联检验任务号
  },
  {
    id: 15,
    hfTaskNo: "任务15", // 焊接任务编号
    gdNo: 'G015', // 工单号
    lh: 'L1015', // 令号
    hfNo: 'HF1015', // 接头编号
    hfProcRev: '3.0', // 接头工艺版本
    jlType: '图片', // 记录类型
    doAction: '动作015', // 执行动作
    doDis: '执行说明15', // 执行说明
    doPerson: '钱七', // 执行人
    doTime: '12：25：00', // 执行时间
    teamName: "班组3", // 班组
    teamBz: "倒班", // 班制
    taskNum: 25, // 数量
    taskPrt: "25%", // 百分比
    weldDeph: '25cm', // 接头深度
    rdBk: '1126', // 备注
    checkNo: '100015', // 关联检验任务号
  }
]

// 焊材记录表

export let weldingMaterialRecord = [
  {
    taskId:1,
    id: 1,
    hcLtNo: "HC1001", // 焊材领退记录号
    hcName: 'PH1001', // 焊材牌号
    hcSize: 'H1001', // 焊材型号规格
    hcDis: '111111', // 焊材要素描述
    hcNum: 10, // 数量
    ltType: 1, // 记录类型   1领 2退
    seqFlag: 'BJ1001', // 流水标记号
    ltPerson: '张三', // 预领退人
    ltTime: "12:00", // 预领退时间
    useFlag: '1', // 未使用标记
  },
  {
    id: 2,
    hcLtNo: "HC1002", // 焊材领退记录号
    hcName: 'PH1002', // 焊材牌号
    hcSize: 'H1002', // 焊材型号规格
    hcDis: '222222', // 焊材要素描述
    hcNum: 12, // 数量
    ltType: 2, // 记录类型   1领 2退
    seqFlag: 'BJ1002', // 流水标记号
    ltPerson: '李四', // 预领退人
    ltTime: "12:05", // 预领退时间
    useFlag: '1', // 未使用标记
  },
  {
    id: 3,
    hcLtNo: "HC1003", // 焊材领退记录号
    hcName: 'PH1003', // 焊材牌号
    hcSize: 'H1003', // 焊材型号规格
    hcDis: '333333', // 焊材要素描述
    hcNum: 14, // 数量
    ltType: 1, // 记录类型   1领 2退
    seqFlag: 'BJ1003', // 流水标记号
    ltPerson: '王五', // 预领退人
    ltTime: "12:10", // 预领退时间
    useFlag: '0', // 未使用标记
  },
  {
    id: 4,
    hcLtNo: "HC1004", // 焊材领退记录号
    hcName: 'PH1004', // 焊材牌号
    hcSize: 'H1004', // 焊材型号规格
    hcDis: '444444', // 焊材要素描述
    hcNum: 16, // 数量
    ltType: 2, // 记录类型   1领 2退
    seqFlag: 'BJ1004', // 流水标记号
    ltPerson: '赵六', // 预领退人
    ltTime: "12:15", // 预领退时间
    useFlag: '1', // 未使用标记
  },
  {
    id: 5,
    hcLtNo: "HC1005", // 焊材领退记录号
    hcName: 'PH1005', // 焊材牌号
    hcSize: 'H1005', // 焊材型号规格
    hcDis: '555555', // 焊材要素描述
    hcNum: 18, // 数量
    ltType: 1, // 记录类型   1领 2退
    seqFlag: 'BJ1005', // 流水标记号
    ltPerson: '钱七', // 预领退人
    ltTime: "12:20", // 预领退时间
    useFlag: '0', // 未使用标记
  },
  {
    id: 6,
    hcLtNo: "HC1006", // 焊材领退记录号
    hcName: 'PH1006', // 焊材牌号
    hcSize: 'H1006', // 焊材型号规格
    hcDis: '666666', // 焊材要素描述
    hcNum: 20, // 数量
    ltType: 2, // 记录类型   1领 2退
    seqFlag: 'BJ1006', // 流水标记号
    ltPerson: '张三', // 预领退人
    ltTime: "12:25", // 预领退时间
    useFlag: '1', // 未使用标记
  },
  {
    id: 7,
    hcLtNo: "HC1007", // 焊材领退记录号
    hcName: 'PH1007', // 焊材牌号
    hcSize: 'H1007', // 焊材型号规格
    hcDis: '777777', // 焊材要素描述
    hcNum: 22, // 数量
    ltType: 1, // 记录类型   1领 2退
    seqFlag: 'BJ1007', // 流水标记号
    ltPerson: '李四', // 预领退人
    ltTime: "12:30", // 预领退时间
    useFlag: '0', // 未使用标记
  },
  {
    id: 8,
    hcLtNo: "HC1008", // 焊材领退记录号
    hcName: 'PH1008', // 焊材牌号
    hcSize: 'H1008', // 焊材型号规格
    hcDis: '888888', // 焊材要素描述
    hcNum: 24, // 数量
    ltType: 2, // 记录类型   1领 2退
    seqFlag: 'BJ1008', // 流水标记号
    ltPerson: '王五', // 预领退人
    ltTime: "12:35", // 预领退时间
    useFlag: '1', // 未使用标记
  },
  {
    id: 9,
    hcLtNo: "HC1009", // 焊材领退记录号
    hcName: 'PH1009', // 焊材牌号
    hcSize: 'H1009', // 焊材型号规格
    hcDis: '999999', // 焊材要素描述
    hcNum: 26, // 数量
    ltType: 1, // 记录类型   1领 2退
    seqFlag: 'BJ1009', // 流水标记号
    ltPerson: '赵六', // 预领退人
    ltTime: "12:40", // 预领退时间
    useFlag: '0', // 未使用标记
  },
  {
    id: 10,
    hcLtNo: "HC1010", // 焊材领退记录号
    hcName: 'PH1010', // 焊材牌号
    hcSize: 'H1010', // 焊材型号规格
    hcDis: '101010', // 焊材要素描述
    hcNum: 28, // 数量
    ltType: 2, // 记录类型   1领 2退
    seqFlag: 'BJ1010', // 流水标记号
    ltPerson: '钱七', // 预领退人
    ltTime: "12:45", // 预领退时间
    useFlag: '1', // 未使用标记
  },
  {
    id: 11,
    hcLtNo: "HC1011", // 焊材领退记录号
    hcName: 'PH1011', // 焊材牌号
    hcSize: 'H1011', // 焊材型号规格
    hcDis: '111111', // 焊材要素描述
    hcNum: 30, // 数量
    ltType: 1, // 记录类型   1领 2退
    seqFlag: 'BJ1011', // 流水标记号
    ltPerson: '张三', // 预领退人
    ltTime: "12:50", // 预领退时间
    useFlag: '0', // 未使用标记
  },
  {
    id: 12,
    hcLtNo: "HC1012", // 焊材领退记录号
    hcName: 'PH1012', // 焊材牌号
    hcSize: 'H1012', // 焊材型号规格
    hcDis: '121212', // 焊材要素描述
    hcNum: 32, // 数量
    ltType: 2, // 记录类型   1领 2退
    seqFlag: 'BJ1012', // 流水标记号
    ltPerson: '李四', // 预领退人
    ltTime: "12:55", // 预领退时间
    useFlag: '1', // 未使用标记
  },
  {
    id: 13,
    hcLtNo: "HC1013", // 焊材领退记录号
    hcName: 'PH1013', // 焊材牌号
    hcSize: 'H1013', // 焊材型号规格
    hcDis: '131313', // 焊材要素描述
    hcNum: 34, // 数量
    ltType: 1, // 记录类型   1领 2退
    seqFlag: 'BJ1013', // 流水标记号
    ltPerson: '王五', // 预领退人
    ltTime: "13:00", // 预领退时间
    useFlag: '0', // 未使用标记
  },
  {
    id: 14,
    hcLtNo: "HC1014", // 焊材领退记录号
    hcName: 'PH1014', // 焊材牌号
    hcSize: 'H1014', // 焊材型号规格
    hcDis: '141414', // 焊材要素描述
    hcNum: 36, // 数量
    ltType: 2, // 记录类型   1领 2退
    seqFlag: 'BJ1014', // 流水标记号
    ltPerson: '赵六', // 预领退人
    ltTime: "13:05", // 预领退时间
    useFlag: '1', // 未使用标记
  },
  {
    id: 15,
    hcLtNo: "HC1015", // 焊材领退记录号
    hcName: 'PH1015', // 焊材牌号
    hcSize: 'H1015', // 焊材型号规格
    hcDis: '151515', // 焊材要素描述
    hcNum: 38, // 数量
    ltType: 1, // 记录类型   1领 2退
    seqFlag: 'BJ1015', // 流水标记号
    ltPerson: '钱七', // 预领退人
    ltTime: "13:10", // 预领退时间
    useFlag: '0', // 未使用标记
  }
]

// 施焊记录表
export let weldingRecord = [
    {
      id:1,
      taskId:1,
      weldJlNo: '1001', // 记录号
      hfTaskNo: 'RW10001', // 焊接任务编号
      gdNo: 'GD10001', // H单号
      lh: 'LH1001', // 令号
      hfNo: 'HF1001', // 接头编号
      hfProcRev: '1.0', // 接头工艺版本
      layer: '一层', // 层道
      weldCurt: '220V', // 电流
      weldVolt: '220', // 电压
      weldGas: '气体', // 气体
      gasFlow: '气体流量', // 气体流量
      barcode: '10001', // 关联设备绑定绑定标记勾对码
      eqpNo: "SH10001", // 设备号
      eqpName: "设备一号", // 设备名
      weldSped: '10', // 焊接速度
      prhtTemp: '10oc', // 预热温度
      intTemp: '20oc', // 层间温度
      hcLtNo1: 'LT10001', // 关联焊材领退记录号
      hcName1: "ph1001", // 焊材牌号
      hcSize1: 'TEST', // 焊材规格
      hcDis1: '焊材要素描述', // 焊材要素描述
      hcLtNo2: '2', // 关联焊材领退记录号2
      hcName2: 'HC2', // 焊材牌号2
      hcSize2: 'size2', // 焊材规格2
      hcDis2: 'DIS2', // 焊材要素描述2
      welder: '张三', // 施焊人
      supptor: "李四", // 辅助人
      weldDis: "说明111111", // 施焊说明
      recordTime: '12:00', // 填写时间
      modifyTime: '12:00', // 填写时间
      modifyer: '修改人', // 修改人
      embossedNumber:'1001',//钢印号
      url:[f11],//图片
    },
    {
      weldJlNo: '1002', // 记录号
      hfTaskNo: 'RW10002', // 焊接任务编号
      gdNo: 'GD10002', // H单号
      lh: 'LH1002', // 令号
      hfNo: 'HF1002', // 接头编号
      hfProcRev: '2.0', // 接头工艺版本
      layer: '二层', // 层道
      weldCurt: '230V', // 电流
      weldVolt: '230', // 电压
      weldGas: '保护气体', // 气体
      gasFlow: '15L/min', // 气体流量
      barcode: '10002', // 关联设备绑定绑定标记勾对码
      eqpNo: "SH10002", // 设备号
      eqpName: "设备二号", // 设备名
      weldSped: '12', // 焊接速度
      prhtTemp: '15oc', // 预热温度
      intTemp: '25oc', // 层间温度
      hcLtNo1: 'LT10002', // 关联焊材领退记录号
      hcName1: "ph1002", // 焊材牌号
      hcSize1: 'TEST2', // 焊材规格
      hcDis1: '焊材要素描述2', // 焊材要素描述
      hcLtNo2: '3', // 关联焊材领退记录号2
      hcName2: 'HC3', // 焊材牌号2
      hcSize2: 'size3', // 焊材规格2
      hcDis2: 'DIS3', // 焊材要素描述2
      welder: '王五', // 施焊人
      supptor: "赵六", // 辅助人
      weldDis: "说明222222", // 施焊说明
      recordTime: '13:00', // 填写时间
      modifyTime: '13:00', // 填写时间
      modifyer: '修改人2', // 修改人
      embossedNumber:'1001',//钢印号
      url:f11,//图片
    },
    {
      weldJlNo: '1003', // 记录号
      hfTaskNo: 'RW10003', // 焊接任务编号
      gdNo: 'GD10003', // H单号
      lh: 'LH1003', // 令号
      hfNo: 'HF1003', // 接头编号
      hfProcRev: '3.0', // 接头工艺版本
      layer: '三层', // 层道
      weldCurt: '240V', // 电流
      weldVolt: '240', // 电压
      weldGas: '混合气体', // 气体
      gasFlow: '20L/min', // 气体流量
      barcode: '10003', // 关联设备绑定绑定标记勾对码
      eqpNo: "SH10003", // 设备号
      eqpName: "设备三号", // 设备名
      weldSped: '15', // 焊接速度
      prhtTemp: '20oc', // 预热温度
      intTemp: '30oc', // 层间温度
      hcLtNo1: 'LT10003', // 关联焊材领退记录号
      hcName1: "ph1003", // 焊材牌号
      hcSize1: 'TEST3', // 焊材规格
      hcDis1: '焊材要素描述3', // 焊材要素描述
      hcLtNo2: '4', // 关联焊材领退记录号2
      hcName2: 'HC4', // 焊材牌号2
      hcSize2: 'size4', // 焊材规格2
      hcDis2: 'DIS4', // 焊材要素描述2
      welder: '钱七', // 施焊人
      supptor: "孙八", // 辅助人
      weldDis: "说明333333", // 施焊说明
      recordTime: '14:00', // 填写时间
      modifyTime: '14:00', // 填写时间
      modifyer: '修改人3', // 修改人
      embossedNumber:'1001',//钢印号
      url:f11,//图片
    }
  ]

  // 领工日志
  export let LeaderLog = [

      {
          id: 1,
          fatherId:1,//父id
          gongHao: "25LJ001",
          name: "张三",
          leadDate: "22：00",
      },{
          id: 2,
          gongHao: "25LJ001",
          name: "张三",
          leadDate: "22：00",
      },{
          id: 3,
          gongHao: "25LJ001",
          name: "张三",
          leadDate: "22：00",
      },{
          id: 4,
          gongHao: "25LJ001",
          name: "张三",
          leadDate: "22：00",
      },{
          id: 5,
          gongHao: "25LJ001",
          name: "张三",
          leadDate: "22：00",
      },{
          id: 1,
          gongHao: "25LJ001",
          name: "张三",
          leadDate: "22：00",
      },{
          id: 2,
          gongHao: "25LJ001",
          name: "张三",
          leadDate: "22：00",
      },{
          id: 3,
          gongHao: "25LJ001",
          name: "张三",
          leadDate: "22：00",
      },{
          id: 4,
          gongHao: "25LJ001",
          name: "张三",
          leadDate: "22：00",
      },{
          id: 5,
          gongHao: "25LJ001",
          name: "张三",
          leadDate: "22：00",
      },{
          id: 1,
          gongHao: "25LJ001",
          name: "张三",
          leadDate: "22：00",
      },{
          id: 2,
          gongHao: "25LJ001",
          name: "张三",
          leadDate: "22：00",
      },{
          id: 3,
          gongHao: "25LJ001",
          name: "张三",
          leadDate: "22：00",
      },{
          id: 4,
          gongHao: "25LJ001",
          name: "张三",
          leadDate: "22：00",
      },{
          id: 5,
          gongHao: "25LJ001",
          name: "张三",
          leadDate: "22：00",
      },{
          id: 1,
          gongHao: "25LJ001",
          name: "张三",
          leadDate: "22：00",
      },{
          id: 2,
          gongHao: "25LJ001",
          name: "张三",
          leadDate: "22：00",
      },{
          id: 3,
          gongHao: "25LJ001",
          name: "张三",
          leadDate: "22：00",
      },{
          id: 4,
          gongHao: "25LJ001",
          name: "张三",
          leadDate: "22：00",
      },{
          id: 5,
          gongHao: "25LJ001",
          name: "张三",
          leadDate: "22：00",
      }

  ]










