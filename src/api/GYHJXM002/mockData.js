
import userImage from "@/assets/images/user.png";
export const reviewerList  =[
  {
    id:1,
    nickName: "张三",
    signerImageUrl: userImage,
    selectType:false,
  },
  {
    nickName: "李四",
    signerImageUrl: userImage,
    selectType:false,
  },
  {
    nickName: "王五",
    signerImageUrl: userImage,
    selectType:false,
  },
  {
    nickName: "lisi",
    signerImageUrl: userImage,
    selectType:false,
  }, {
    nickName: "lisi",
    signerImageUrl: userImage,
    selectType:false,
  }, {
    nickName: "lisi",
    signerImageUrl: userImage,
    selectType:false,
  },
]

export const coverData ={
        info: {
          COMPANY_NAME: "苏州利玛特能源装备有限公司",//公司名
          COMPANY_EN: "Shuzhou Lmart Energy Equipment Co., Ltd.",//公司英文名
          FCOVER_NAME: "焊接工艺规程",//封面标题名
          FCOVER_E_NAME: "Welding Procedure Specification",//封面标题英文名
          CP_NO: "25LJ075-078",//产品编号
          CP_TU_NO: "V25023A-00",//产品图号
          CP_NAME: "4级入口缓冲罐",//产品名称
          VESSEL_TYPE: "II",//容器类别
          VESSEL_NUMBER: "4",//容器位号
        },
        FCOVER_STATUS: "A", // 状态// 封面状态 A 可编辑态 〉B待审核态 〉C已审核态〉D等批准态〉E已批准态
        WAIT_REVIEWED:'1,2,3',  //待审核人userid 集合
        WAIT_APPROVED:'1,2,3', //待批准人userid 集合

        list: [
          {
            id: "1",
            CVERSION: "v1.0",//版次
            INSTRUCTIONS: "说明",//说明
            PREPARED_TIME: "2023-01-15",//编制时间：
            PREPARED_url: "栗色",//编制人url：
            REVIEWED_TIME: "2023-01-15",//审核
            REVIEWED_url: "王五",//审核人：
            APPROVED_TIME: "2023-01-15",//批准
            APPROVED_url: "往往",//批准

            fieldType:''
          },{
            id: "2",
            CVERSION: "v1.0",
            INSTRUCTIONS: "说明",//说明
            PREPARED_TIME: "2023-01-15",//编制时间：
            PREPARED_NAME: "栗色",//编制人：
            REVIEWED_TIME: "2023-01-15",//审核
            REVIEWED_NAME: "王五",//审核人：
            APPROVED_TIME: "2023-01-15",//批准
            APPROVED_NAME: "往往",//批准
            fieldType:''
          },
        ],
      }

export const addData = {
  id: new Date(),
  INSTRUCTIONS: "说明",//说明
  PREPARED_TIME: "2023-01-15",//编制时间：
  PREPARED_NAME: "栗色",//编制人：
  REVIEWED_TIME: "2023-01-15",//审核
  REVIEWED_NAME: "王五",//审核人：
  APPROVED_TIME: "2023-01-15",//批准
  APPROVED_NAME: "往往",//批准
  fieldType:''
}
