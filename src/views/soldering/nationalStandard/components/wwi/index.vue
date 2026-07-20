<template>
  <div style="position: relative">
    <el-image
      :src="image"
      style="position: absolute; right: 20px; top: 20px; width: 140px"
    />
    <table class="tg">
      <thead>
        <tr>
          <th class="tg-c9re" colspan="2">
            <br />
            <el-image :src="one" style="width: 80px" />
          </th>
          <th class="tg-9hzb" colspan="5" rowspan="2">
            <span style="font-weight: 700; color: inherit"
              >焊接作业指导书(WWI)</span
            ><br /><span style="font-weight: 500; color: inherit"
              >Welding Work Instruction</span
            >
          </th>
          <th class="tg-f4yw">编号/修订号<br />WWI No./Revision</th>
          <th class="tg-7yig">SPPVWWI0210025 REV.1</th>
        </tr>
        <tr>
          <th class="tg-efo6" colspan="2">
            <span style="font-weight: 700; font-style: italic"
              >Q PRO-0004-JX-R-06-1</span
            >
          </th>
          <th class="tg-f4yw">工艺评定编号<br />PQR No.</th>
          <th class="tg-7yig">ZS021,ZS698</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="tg-2g1l" colspan="2">
            <span style="font-weight: 700">接头简图 Joint Sketch</span>
          </td>
          <td class="tg-2g1l" colspan="3">
            <span style="font-weight: 700"
              >母材及厚度覆盖范围 Base Metal&amp;Range of thickness</span
            >
          </td>
          <td class="tg-2g1l" colspan="4">
            <span style="font-weight: 700">填充金属 Filler Metal</span>
          </td>
        </tr>
        <tr>
          <td class="tg-7yig" colspan="2" rowspan="8">
            <!-- <img :src="two" width="219" /> -->
            <el-image :src="two" style="width: 219px" />
          </td>
          <td class="tg-f4yw">类别号/组别号<br />Cat.No./Gro.No.</td>
          <td class="tg-f4yw">母材厚度(mm)<br />Pange of base metal</td>
          <td class="tg-f4yw">接头金属厚度(mm)<br />Range of weld metal</td>
          <td class="tg-f4yw">名称<br />Designation</td>
          <td class="tg-f4yw">规格(mm)<br />Size</td>
          <td class="tg-f4yw">制品形式<br />Product Form</td>
          <td class="tg-f4yw">烘烤温度(℃)/时间(h)<br />Drying Temp. /Time</td>
        </tr>
        <tr>
          <td class="tg-7yig">Fe-8/Fe-8-1+<br />Fe-8/Fe-8-1</td>
          <td class="tg-7yig">对接Butt:24mm Max.</td>
          <td class="tg-7yig">PAW:12mm Max.<br />GTAW:12mm Max.</td>
          <td class="tg-7yig">H022Cr19Ni12Mo2</td>
          <td class="tg-7yig">Φ1.2/Φ2.0/Φ2.4</td>
          <td class="tg-7yig">实芯 Solid</td>
          <td class="tg-7yig">无 None</td>
        </tr>
        <tr>
          <td class="tg-2g1l" colspan="3">
            <span style="font-weight: 700"
              >预热和层间温度 Preheating and Interpass Temp.</span
            >
          </td>
          <td class="tg-7yig"></td>
          <td class="tg-7yig"></td>
          <td class="tg-7yig"></td>
          <td class="tg-7yig"></td>
        </tr>
        <tr>
          <td class="tg-f4yw">预热温度(℃)<br />Preheating Temp.</td>
          <td class="tg-f4yw">预热方法<br />Preheating Method</td>
          <td class="tg-f4yw">层间温度(℃)<br />Interpass Temp</td>
          <td class="tg-7yig"></td>
          <td class="tg-7yig"></td>
          <td class="tg-7yig"></td>
          <td class="tg-7yig"></td>
        </tr>
        <tr>
          <td class="tg-7yig">≥5℃(环境温度<br />Ambient Temp.)</td>
          <td class="tg-7yig">电加热履带或火焰 Heating band or flame</td>
          <td class="tg-7yig">≤100℃</td>
          <td class="tg-7yig"></td>
          <td class="tg-7yig"></td>
          <td class="tg-7yig"></td>
          <td class="tg-7yig"></td>
        </tr>
        <tr>
          <td class="tg-2g1l" colspan="3">
            <span style="font-weight: 700"
              >焊后热处理 Post Weld Heat Treatment</span
            >
          </td>
          <td class="tg-2g1l" colspan="4">
            <span style="font-weight: 700">保护气体 Shielding Gas</span>
          </td>
        </tr>
        <tr>
          <td class="tg-f4yw">热处理类型<br />PWHT Type</td>
          <td class="tg-f4yw">保温温度(℃)<br />Holding Temp</td>
          <td class="tg-f4yw">保温时间(h)<br />Holding Time</td>
          <td class="tg-f4yw">保护位置<br />Shielding Position</td>
          <td class="tg-f4yw">类型<br />Type</td>
          <td class="tg-f4yw">混合比<br />Mixture(%)</td>
          <td class="tg-f4yw">流量<br />Flow Rate(L/min)</td>
        </tr>
        <tr>
          <td class="tg-7yig">无 None</td>
          <td class="tg-7yig">无 None</td>
          <td class="tg-7yig">无 None</td>
          <td class="tg-f4yw">保护气 Shielding</td>
          <td class="tg-7yig">GTAW:Ar(≥99.99%)； PAW:Ar+H2</td>
          <td class="tg-7yig">GTAW:无None；PAW:95%Ar+5%H2</td>
          <td class="tg-7yig">15~20</td>
        </tr>
        <tr>
          <td class="tg-2g1l" colspan="5">
            <span style="font-weight: 700"
              >电特性 Electrical Characteristics</span
            >
          </td>
          <td class="tg-f4yw">尾部保护气 Trailing</td>
          <td class="tg-7yig">PAW:Ar(≥99.99%)</td>
          <td class="tg-7yig">无 None</td>
          <td class="tg-7yig">20~25</td>
        </tr>
        <tr>
          <td class="tg-f4yw">电流种类/极性<br />Type/Polarity</td>
          <td class="tg-f4yw">瓷嘴/喷嘴直径<br />Nozzle Size</td>
          <td class="tg-f4yw">钨极类型及直径<br />Tungsten Type/Size</td>
          <td class="tg-f4yw">熔滴过渡方式<br />Transfer Mode</td>
          <td class="tg-f4yw">送丝速度(cm/min)<br />Feed Speed</td>
          <td class="tg-f4yw">背部保护气 Backing</td>
          <td class="tg-7yig">Ar(≥99.99%)</td>
          <td class="tg-7yig">无 None</td>
          <td class="tg-7yig">20~25</td>
        </tr>
        <tr>
          <td class="tg-7yig">直流正接 DCEN.</td>
          <td class="tg-7yig">PAW：Φ4.0 GTAW：Φ16/Φ25</td>
          <td class="tg-7yig">WC20 Φ2.4/Φ3.0/Φ4.0</td>
          <td class="tg-7yig">不适用 NA</td>
          <td class="tg-7yig">GTAW:随电流变化Change<br />following current</td>
          <td class="tg-f4yw">其他 Others</td>
          <td class="tg-7yig" colspan="3">
            离子气Plasma gas:≥99.99%Ar，5~6L/min
          </td>
        </tr>
        <tr>
          <td class="tg-2g1l" colspan="9">
            <span style="font-weight: 700">技术措施 Technical</span>
          </td>
        </tr>
        <tr>
          <td class="tg-f4yw" colspan="2">坡口制备 Groove Peparation</td>
          <td class="tg-7yig" colspan="2">
            机械加工或打磨 Machining or grinding
          </td>
          <td class="tg-f4yw" colspan="2">
            焊前清理/层间清理<br />Cleaning prior to welding and insterpass
          </td>
          <td class="tg-7yig" colspan="3">
            打磨或用不锈钢钢丝刷 Grinding or using stainless steel brush
          </td>
        </tr>
        <tr>
          <td class="tg-f4yw" colspan="2">
            摆动焊或不摆动焊 Weave or String Bead
          </td>
          <td class="tg-7yig" colspan="2">
            PAW：不摆动焊 String bead GTAW：摆动焊或不摆动焊 Weave or String
            Bead
          </td>
          <td class="tg-f4yw" colspan="2">
            单丝焊或多丝焊 Single/Multiple Electrode
          </td>
          <td class="tg-7yig" colspan="3">GTAW(机械):单丝焊</td>
        </tr>
        <tr>
          <td class="tg-f4yw" colspan="2">
            单道焊/多道焊 Single/Multiple Pass
          </td>
          <td class="tg-7yig" colspan="2">多道焊 Multiple passes</td>
          <td class="tg-f4yw" colspan="2">背面清根 Backing Gouging</td>
          <td class="tg-7yig" colspan="3">
            打磨(当需要时) Grinding(If required)
          </td>
        </tr>
        <tr>
          <td class="tg-f4yw" colspan="2">
            导电嘴至工件距离 DIstance from<br />contact tube to workpiece
          </td>
          <td class="tg-7yig" colspan="2">PAW:5~8mm</td>
          <td class="tg-f4yw" colspan="2">其他 Others</td>
          <td class="tg-7yig" colspan="3">无 None</td>
        </tr>
        <tr>
          <td class="tg-2g1l" colspan="8">
            <span style="font-weight: 700">焊接参数 Welding Parameters</span>
          </td>
          <td class="tg-2g1l">
            <span style="font-weight: 700">编制/日期</span><br /><span
              style="font-weight: 700"
              >Prepared by/Date</span
            >
          </td>
        </tr>
        <tr>
          <td class="tg-f4yw">焊层/焊道<br />Layeres/Passes</td>
          <td class="tg-f4yw">焊接方法<br />Welding Process</td>
          <td class="tg-f4yw">填充金属<br />Filler Metal</td>
          <td class="tg-f4yw">规格(mm)<br />Size</td>
          <td class="tg-f4yw">电流(A)<br />Current</td>
          <td class="tg-f4yw">电压(V)<br />Voltage</td>
          <td class="tg-f4yw">焊接速度(cm/min)<br />Welding Speed</td>
          <td class="tg-f4yw">线能量(KJ/cm)<br />Heat Input</td>
          <td class="tg-7yig">
            <!-- <img
              src="http://localhost/dev-api//profile/upload/2023/04/04912%20%E9%BB%84%E8%BE%BE_20230412151550A008.jpg"
              height="25"
            /><br /> -->
          </td>
        </tr>
        <tr>
          <td class="tg-7yig">点焊 Tacking</td>
          <td class="tg-7yig">GTAW</td>
          <td class="tg-7yig">H022Cr19Ni12Mo2</td>
          <td class="tg-7yig">Φ2.0/Φ2.4</td>
          <td class="tg-7yig">70~150</td>
          <td class="tg-7yig">10~20</td>
          <td class="tg-7yig">≥9</td>
          <td class="tg-7yig">/</td>
          <td class="tg-7yig">2023-04-30</td>
        </tr>
        <tr>
          <td class="tg-7yig">根部 Root</td>
          <td class="tg-7yig">PAW</td>
          <td class="tg-7yig">自熔<br />No filler metal</td>
          <td class="tg-7yig">/</td>
          <td class="tg-7yig">180~280</td>
          <td class="tg-7yig">25~30</td>
          <td class="tg-7yig">≥18</td>
          <td class="tg-7yig">/</td>
          <td class="tg-2g1l">
            <span style="font-weight: 700">审核/日期</span><br /><span
              style="font-weight: 700"
              >Reviewed by/Date</span
            >
          </td>
        </tr>
        <tr>
          <td class="tg-7yig">其他 Others</td>
          <td class="tg-7yig">GTAW(机械Machine)</td>
          <td class="tg-7yig">H022Cr19Ni12Mo2</td>
          <td class="tg-7yig">Φ1.2</td>
          <td class="tg-7yig">180~280</td>
          <td class="tg-7yig">10~20</td>
          <td class="tg-7yig">≥15</td>
          <td class="tg-7yig">/</td>
          <td class="tg-7yig">
            <!-- <img
              src="http://localhost/dev-api//profile/upload/2022/12/%E5%9B%BE%E7%89%871_20221214154246A001.png"
              height="25"
            /><br /> -->
          </td>
        </tr>
        <tr>
          <td class="tg-7yig"></td>
          <td class="tg-7yig"></td>
          <td class="tg-7yig"></td>
          <td class="tg-7yig"></td>
          <td class="tg-7yig"></td>
          <td class="tg-7yig"></td>
          <td class="tg-7yig"></td>
          <td class="tg-7yig"></td>
          <td class="tg-7yig">2023-04-30</td>
        </tr>
        <tr>
          <td class="tg-2g1l" colspan="9">
            <span style="font-weight: 700"
              >Q PRO-0004-JX-R-06-1
              本文件属江苏中圣压力容器装备制造有限公司所有，未经允许，严禁复印</span
            >
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import one from "@/assets/node/11.jpeg";
import two from "@/assets/node/12.jpeg";
import image from "@/assets/node/image.png";
</script>

<style lang="scss" scoped>
.tg {
  border-collapse: collapse;
  border-spacing: 0;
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
.tg .tg-efo6 {
  background-color: #fff;
  font-style: italic;
  font-weight: bold;
  text-align: center;
  vertical-align: middle;
}
.tg .tg-c9re {
  background-color: #fff;
  border-color: inherit;
  color: #606266;
  font-weight: bold;
  text-align: center;
  vertical-align: top;
}
.tg .tg-9hzb {
  background-color: #fff;
  font-weight: bold;
  text-align: center;
  vertical-align: top;
}
.tg .tg-f4yw {
  background-color: #fff;
  text-align: center;
  vertical-align: middle;
}
.tg .tg-7yig {
  background-color: #fff;
  text-align: center;
  vertical-align: top;
}
.tg .tg-2g1l {
  background-color: #fff;
  font-weight: bold;
  text-align: center;
  vertical-align: middle;
}
</style>
