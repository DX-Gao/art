<template>
  <div>
    <div
      style="
        text-align: center;
        width: 100%;
        font-size: 18px;
        font-weight: 600;
        line-height: 26px;
      "
    >
      内 部 联 络 单
    </div>
    <div class="quality-report">
      <table class="tg">
        <thead>
          <tr>
            <th class="tg-c9re" colspan="2">发文单位</th>
            <th class="tg-baqh" colspan="2">
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            </th>
            <th class="tg-baqh" colspan="2">收文单位</th>
            <th class="tg-0lax" colspan="3">
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="tg-baqh" colspan="2">发文人/日期</td>
            <td class="tg-baqh" colspan="2">&nbsp;&nbsp;&nbsp;</td>
            <td class="tg-baqh" colspan="2">接收人/日期</td>
            <td class="tg-0lax" colspan="3">&nbsp;&nbsp;</td>
          </tr>
          <tr>
            <td class="tg-baqh" colspan="2">主 题</td>
            <td class="tg-0lax" colspan="7">&nbsp;&nbsp;&nbsp;&nbsp;</td>
          </tr>
          <tr>
            <td class="tg-0lax" colspan="9">
              内容概述:<br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
            </td>
          </tr>
          <tr>
            <td class="tg-0lax" colspan="9">
              返修工艺：<br />
              <br />
              <br />
              <br />
            </td>
          </tr>
          <tr>
            <td class="tg-baqh" colspan="1">完成时限</td>
            <td class="tg-0lax" colspan="8">
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            </td>
          </tr>
          <tr>
            <td class="tg-0lax" colspan="9">
              检查确认:<br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <div style="text-align: right; margin-right: 100px">
                检查人/日期:
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script></script>

<style lang="scss" scoped>
.quality-report {
  //   size: A4; /* 直接声明纸张大小 */
  //   margin: 0; /* 如果需要无边框的满幅设计，可以设为0 */
  //   width: 800px;
  display: flex;
  justify-content: center;
}
.tg {
  border-collapse: collapse;
  border-spacing: 0;
  width: 700px;
}
.tg td {
  border-color: black;
  border-style: solid;
  border-width: 1px;
  font-family: Arial, sans-serif;
  font-size: 14px;
  overflow: hidden;
  padding: 10px 5px;
  word-break: normal;
}
.tg th {
  border-color: black;
  border-style: solid;
  border-width: 1px;
  font-family: Arial, sans-serif;
  font-size: 14px;
  font-weight: normal;
  overflow: hidden;
  padding: 10px 5px;
  word-break: normal;
}
.tg .tg-baqh {
  text-align: center;
  vertical-align: top;
}
.tg .tg-c9re {
  background-color: #fff;
  border-color: inherit;
  color: #606266;
  font-weight: bold;
  text-align: center;
  vertical-align: top;
}
.tg .tg-0lax {
  text-align: left;
  vertical-align: top;
}
</style>
