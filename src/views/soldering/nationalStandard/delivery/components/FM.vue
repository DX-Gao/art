<!-- 封面 -->
<template>
  <div id="part1">
    <div class="body">
      <div
        v-if="hasData(pageData.frontCover) || hasData(pageData.frontCoverList)"
        class="resource-container"
      >
        <div class="cover_cont" id="hcInfoCard">
          <div class="cover">
            <div style="margin-top: 80px" class="cover-title">
              苏州利玛特能源装备有限公司
              <!-- {{ pageData.frontCover.COMPANY_NAME }} -->
            </div>
            <div class="cover-title0">
              Shuzhou Lmart Energy Equipment Co., Ltd.
              <!-- {{ pageData.frontCover.COMPANY_EN }} -->
            </div>
            <div class="cover-title1" style="margin-top: 40px">
              {{ pageData.frontCover.FCOVER_NAME }}
            </div>
            <div class="cover-title0">
              {{ pageData.frontCover.FCOVER_E_NAME }}
            </div>
            <div class="formData">
              <div class="formList">
                <div class="formList_name">产品编号　Product No.</div>
                <div class="form_list">
                  {{ pageData.frontCover.CP_NO }}
                </div>
              </div>
              <div class="formList">
                <div class="formList_name">产品图号　Drawing No</div>
                <div class="form_list">
                  {{ pageData.frontCover.CP_TU_NO }}
                </div>
              </div>
              <div class="formList">
                <div class="formList_name">产品名称　Product Name</div>
                <div class="form_list">
                  {{ pageData.frontCover.CP_NAME }}
                </div>
              </div>

              <div class="formList">
                <div class="formList_name">容器类别　Vessel Class</div>
                <div class="form_list">
                  {{ pageData.frontCover.VESSEL_TYPE }}
                </div>
              </div>
              <div class="formList">
                <div class="formList_name">容器位号　Tag No.</div>
                <div class="form_list">
                  {{ pageData.frontCover.VESSEL_NUMBER }}
                </div>
              </div>
            </div>

            <div class="cover-table">
              <table rules="all" align="center">
                <tr>
                  <td><span>版次 Rev.</span></td>
                  <td><span>说明 Instructions</span></td>
                  <td><span>编制 Prepared</span></td>
                  <td><span>审核 Reviewd</span></td>
                  <td><span>批准 Approved</span></td>
                </tr>
                <tr v-for="(item, index) in pageData.frontCoverList" :key="index">
                  <td>
                    <span style="width: 100%; min-height: 48px; line-height: 48px"
                      >Rev {{ item.CVERSION }}</span
                    >
                  </td>
                  <td>
                    <span style="width: 100%; min-height: 48px; line-height: 48px">
                      {{ item.INSTRUCTIONS }}
                    </span>
                  </td>
                  <td>
                    <span>{{ item.PREPARED_NAME }} </span>
                    <span> {{ item.PREPARED_TIME }}</span>
                  </td>
                  <td>
                    <span>{{ item.REVIEWED_NAME }} </span>
                    <span> {{ item.REVIEWED_TIME }}</span>
                  </td>
                  <td>
                    <span>{{ item.APPROVED_NAME }}</span>
                    <span> {{ item.APPROVED_TIME }}</span>
                  </td>
                </tr>
              </table>
            </div>
          </div>
        </div>
      </div>
      <el-empty v-else class="section-empty" description="暂无数据" />
    </div>
  </div>
</template>

<script setup>
// 父页面传入的封面及版本记录数据。
defineProps({
  pageData: {
    type: Object,
    required: true,
  },
})

function hasData(value) {
  if (Array.isArray(value)) {
    return value.length > 0
  }

  if (value && typeof value === "object") {
    return Object.keys(value).length > 0
  }

  return value !== null && value !== undefined && value !== ""
}
</script>

<style lang="scss" scoped>
#part1 {
  width: 100%;
  height: 100%;
  .resource-container {
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 0 auto;
    overflow: auto;
    width: 210mm;
    border: 1px solid #000;
    .form {
      margin-top: 26px !important;
      margin-bottom: 50px !important;
    }
    ::v-deep .el-input__inner {
      color: #333 !important;
    }
    ::v-deep .cover {
      font-family: "宋体", SimSun, sans-serif !important;
      // position: relative;
      margin: 0 auto;

      // height: 100%;
      background-color: #fff;
      border-radius: 4px;
      // color: #333;
      color: #272f38;
      display: flex;
      justify-content: center;
      flex-direction: column;
      .cover-title {
        color: #272f38;

        letter-spacing: 20px;
        text-align: center;

        font-size: 30px;
        font-style: normal;
        font-weight: 900;
        line-height: normal;
      }
      .cover-title0 {
        color: #272f38;
        letter-spacing: 1px;

        text-align: center;

        font-size: 25px;
        font-style: normal;
        font-weight: 900;
        line-height: normal;
      }
      .cover-title1 {
        color: #272f38;
        text-align: center;

        font-size: 26px;
        letter-spacing: 20px;
        font-style: normal;
        font-weight: 900;
        line-height: normal;
      }
      .cover-title1 {
        color: #272f38;
        text-align: center;

        font-size: 26px;
        letter-spacing: 20px;
        font-style: normal;
        font-weight: 900;
        line-height: normal;
      }
      h2,
      h3 {
        text-align: center;
        margin: 10px;
      }
      p {
        margin: 10px 0px;
        text-align: center;
      }
      .el-form {
        // width: 80%;
        min-width: 500px;
        margin: 10px auto 30px auto;
        margin-top: 60px;
        .el-form-item {
          margin-bottom: 6px;
          // height: 56px;
        }
      }
      .cover-buttom {
        position: absolute;
        left: 0px;
        bottom: 5px;
        width: 100%;
        margin-bottom: 5px;
        text-align: center;
      }
      .cover-table {
        margin: 20px 30px 10px 30px;
        // border-radius: 8px;
        // border: 1px solid rgba(255, 255, 255, 0.4);
        border: 1px solid #000;
        // background:
        //   linear-gradient(
        //     135deg,
        //     rgba(0, 0, 0, 0.4) 4.29%,
        //     rgba(255, 255, 255, 0.4) 95.6%
        //   ),
        //   #ebecf0;
        background-blend-mode: soft-light, normal;
        // box-shadow:
        //   -5px -5px 10px 0 #fafbff,
        //   5px 5px 10px 0 #a6abbd;
        table {
          // width: calc(100% - 80px);
          // margin: 0px 40px;
          // padding: 0 10px;
          width: 100%;
          // border: 1px solid #000000;
          background: #fcfefd;

          tr {
            height: 48px;
            padding: 0 10px;
            border-color: #000;
          }
          // tr:hover {
          //   background-color: #efefef;
          // }
          td {
            width: 5vw;
            text-align: center;
            border-color: #000;
          }
        }
        .table-btn {
          width: 35%;
          height: 34px;
          margin-right: 5px;
          padding: 5px 10px;
          border: none;
          vertical-align: middle;
        }
      }
    }
    ::v-deep .el-input--medium .el-input__inner {
      border: none;
      text-align: center;
    }

    .formData {
      margin: 0 auto;
      margin-top: 50px;
      margin-bottom: 10px;
    }
    .formList {
      font-family: "宋体", SimSun, sans-serif !important;
      margin-top: 10px;
      display: flex;
    }
    .formList_name {
      width: 200px;
    }

    .form_list {
      width: 240px;
      padding: 0px 0px 3px 0px;
      border-bottom: 1px solid #000;
      text-align: center;
    }

    .cover_cont {
      width: 100%;
    }
  }
}
</style>
