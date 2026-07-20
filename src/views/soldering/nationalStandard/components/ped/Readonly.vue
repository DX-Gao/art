<template>
  <div class="wps-area print-modal" id="wpsPrintArea">
    <el-form
      ref="wpsGbRef"
      :model="form"
      :rules="rules"
      :disabled="disabled"
      style="width: 100%; height: 100%"
    >
      <table
        class="wps-table"
        style="width: 100%; height: 100%; border-collapse: collapse"
      >
        <colgroup>
          <col style="width: 15%" />
          <col style="width: 85%" />
        </colgroup>
        <thead>
          <tr>
            <td
              class="border-cell"
              style="font-size: larger; font-weight: bold; text-align: center"
            >
              LMT
            </td>
            <td
              class="border-cell"
              style="font-size: larger; font-weight: bold; text-align: center"
            >
              Welding Procedure Specification (WPS)
              <br />
              焊&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;接&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              工&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;艺&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;规
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;程
            </td>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colspan="2" class="border-cell">
              <div style="font-size: 13px; display: flex">
                <div style="width: 50%; display: flex">
                  WPS No. / Rev. :
                  <el-form-item prop="wpsNoRev" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.wpsNoRev }}</span>
                  </el-form-item>
                </div>
                <div style="width: 50%; display: flex">
                  WPQR NO.:
                  <el-form-item prop="wpqrNo" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.wpqrNo }}</span>
                  </el-form-item>
                </div>
              </div>
              <div style="font-size: 13px; display: flex">
                <div style="width: 50%; display: flex">焊接工艺规程号/版次</div>
                <div style="width: 50%; display: flex">焊接工艺评定号</div>
              </div>
              <div style="font-size: 13px; display: flex">
                <div style="width: 50%; display: flex">
                  Method of preparation and cleaning:
                  <el-form-item prop="prepareAndClean" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.prepareAndClean }}</span>
                  </el-form-item>
                </div>
                <div style="width: 50%; display: flex">
                  Parent material designation(s):
                  <el-form-item
                    prop="materialDesignation"
                    style="margin-bottom: 0; flex: 1"
                  >
                    <span class="readonly-underline">{{ form.materialDesignation }}</span>
                  </el-form-item>
                </div>
              </div>
              <div style="font-size: 13px; display: flex">
                <div style="width: 50%; display: flex">坡口制备和清洁方法</div>
                <div style="width: 50%; display: flex">母材组别</div>
              </div>
              <div style="font-size: 13px; display: flex">
                <div style="width: 50%; display: flex">
                  Joint type and Weld type:
                  <el-form-item prop="jointAndWeldType" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.jointAndWeldType }}</span>
                  </el-form-item>
                </div>
                <div style="width: 50%; display: flex">
                  Material thickness (mm): BW:
                  <el-form-item
                    prop="materialThickness"
                    style="margin-bottom: 0; flex: 1"
                  >
                    <span class="readonly-underline">{{ form.materialThickness }}</span>
                  </el-form-item>
                </div>
              </div>
              <div style="font-size: 13px; display: flex">
                <div style="width: 50%; display: flex">接头和接头形式</div>
                <div style="width: 50%; display: flex">母材厚度</div>
              </div>
              <div style="font-size: 13px; display: flex">
                <div style="width: 50%; display: flex">
                  Deposited weld metal thickness (mm):
                  <el-form-item
                    prop="weldMetalThickness"
                    style="margin-bottom: 0; flex: 1"
                  >
                    <span class="readonly-underline">{{ form.weldMetalThickness }}</span>
                  </el-form-item>
                </div>
                <div style="width: 50%; display: flex">
                  Outside diameter(mm):
                  <el-form-item prop="outsideDiameter" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.outsideDiameter }}</span>
                  </el-form-item>
                </div>
              </div>
              <div style="font-size: 13px; display: flex">
                <div style="width: 50%; display: flex">接头金属厚度</div>
                <div style="width: 50%; display: flex">外径</div>
              </div>
              <div style="font-size: 13px; display: flex">
                <div style="width: 50%; display: flex">
                  Throat thickness (mm):
                  <el-form-item prop="throatThickness" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.throatThickness }}</span>
                  </el-form-item>
                </div>
                <div style="width: 50%; display: flex">
                  Degree of mechanization:
                  <el-form-item
                    prop="degreeOfMechanization"
                    style="margin-bottom: 0; flex: 1"
                  >
                    <span class="readonly-underline">{{
                      form.degreeOfMechanization
                    }}</span>
                  </el-form-item>
                </div>
              </div>
              <div style="font-size: 13px; display: flex">
                <div style="width: 50%; display: flex">角接头喉高</div>
                <div style="width: 50%; display: flex">自动化程度</div>
              </div>
              <div style="font-size: 13px; display: flex">
                <div style="width: 50%; display: flex">
                  Mode(s) of metal transfer:
                  <el-form-item
                    prop="modeOfMetalTransfer"
                    style="margin-bottom: 0; flex: 1"
                  >
                    <span class="readonly-underline">{{ form.modeOfMetalTransfer }}</span>
                  </el-form-item>
                </div>
                <div style="width: 50%; display: flex">
                  Welding Position:
                  <el-form-item prop="weldPosition" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.weldPosition }}</span>
                  </el-form-item>
                </div>
              </div>
              <div style="font-size: 13px; display: flex">
                <div style="width: 50%; display: flex">熔滴过渡形式</div>
                <div style="width: 50%; display: flex">焊接位置</div>
              </div>
              <div style="font-size: 13px">
                Weld preparation details (Sketch) 焊接坡口图（草图）
              </div>
              <div>
                <table
                  style="
                    width: 98%;
                    border-collapse: collapse;
                    justify-content: center;
                    margin: 0 auto;
                  "
                >
                  <colgroup>
                    <col style="width: 50%" />
                    <col style="width: 50%" />
                  </colgroup>
                  <thead>
                    <tr>
                      <td
                        class="border-cell"
                        style="font-size: 13px; font-weight: bold; text-align: center"
                      >
                        Joint design 接头设计
                      </td>
                      <td
                        class="border-cell"
                        style="font-size: 13px; font-weight: bold; text-align: center"
                      >
                        Welding sequences 焊接顺序
                      </td>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="border-cell">
                        <span
                          style="
                            font-size: 13px;
                            height: 100px;
                            display: flex;
                            justify-content: center;
                            align-items: center;
                          "
                        >
                          See Construction Drawing or Welding Joint type Drawing
                        </span>
                      </td>
                      <td class="border-cell">
                        <span
                          style="
                            font-size: 13px;
                            height: 100px;
                            display: flex;
                            justify-content: center;
                            align-items: center;
                          "
                        >
                          See Construction Drawing or Welding Joint type Drawing
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div style="font-size: 13px">Welding details 焊接细节</div>
              <div>
                <table
                  style="
                    width: 98%;
                    border-collapse: collapse;
                    justify-content: center;
                    margin: 0 auto;
                  "
                >
                  <colgroup>
                    <col style="width: 8%" />
                    <col style="width: 11%" />
                    <col style="width: 10%" />
                    <col style="width: 10%" />
                    <col style="width: 10%" />
                    <col style="width: 11%" />
                    <col style="width: 10%" />
                    <col style="width: 10%" />
                    <col style="width: 10%" />
                  </colgroup>
                  <thead>
                    <tr>
                      <td class="border-cell" style="font-size: 13px; text-align: center">
                        run <br />焊道
                      </td>
                      <td class="border-cell" style="font-size: 13px; text-align: center">
                        Welding <br />Process<br />焊接方法
                      </td>
                      <td class="border-cell" style="font-size: 13px; text-align: center">
                        Size of filler material<br />焊材及规格
                      </td>
                      <td class="border-cell" style="font-size: 13px; text-align: center">
                        current <br />电流<br />(A)
                      </td>
                      <td class="border-cell" style="font-size: 13px; text-align: center">
                        voltage <br />电压<br />(V)
                      </td>
                      <td class="border-cell" style="font-size: 13px; text-align: center">
                        type of<br />current/<br />polarity <br />电源种类及极性
                      </td>
                      <td class="border-cell" style="font-size: 13px; text-align: center">
                        Wire feed speed <br />送丝速度<br />(mm/min)
                      </td>
                      <td class="border-cell" style="font-size: 13px; text-align: center">
                        Travel speed <br />焊接速度 <br />(mm/min)
                      </td>
                      <td class="border-cell" style="font-size: 13px; text-align: center">
                        Heat input <br />热输入 <br />(KJ/mm)
                      </td>
                    </tr>
                  </thead>
                  <tbody>
                    <template v-for="(item, index) in form.dataSource" :key="index">
                      <tr>
                        <td
                          class="border-cell"
                          style="font-size: 13px; text-align: center"
                        >
                          <el-form-item prop="run" style="margin-bottom: 0; flex: 1">
                            <span class="readonly-underline">{{ item.run }}</span>
                          </el-form-item>
                        </td>
                        <td
                          class="border-cell"
                          style="font-size: 13px; text-align: center"
                        >
                          <el-form-item
                            prop="weldingProcess"
                            style="margin-bottom: 0; flex: 1"
                          >
                            <span class="readonly-underline">{{
                              item.weldingProcess
                            }}</span>
                          </el-form-item>
                        </td>
                        <td
                          class="border-cell"
                          style="font-size: 13px; text-align: center"
                        >
                          <el-form-item
                            prop="fillerMaterial"
                            style="margin-bottom: 0; flex: 1"
                          >
                            <span class="readonly-underline">{{
                              item.fillerMaterial
                            }}</span>
                          </el-form-item>
                        </td>
                        <td
                          class="border-cell"
                          style="font-size: 13px; text-align: center"
                        >
                          <el-form-item prop="current" style="margin-bottom: 0; flex: 1">
                            <span class="readonly-underline">{{ item.current }}</span>
                          </el-form-item>
                        </td>
                        <td
                          class="border-cell"
                          style="font-size: 13px; text-align: center"
                        >
                          <el-form-item prop="voltage" style="margin-bottom: 0; flex: 1">
                            <span class="readonly-underline">{{ item.voltage }}</span>
                          </el-form-item>
                        </td>
                        <td
                          class="border-cell"
                          style="font-size: 13px; text-align: center"
                        >
                          <el-form-item prop="type" style="margin-bottom: 0; flex: 1">
                            <span class="readonly-underline">{{ item.type }}</span>
                          </el-form-item>
                        </td>
                        <td
                          class="border-cell"
                          style="font-size: 13px; text-align: center"
                        >
                          <el-form-item
                            prop="wireFeedSpeed"
                            style="margin-bottom: 0; flex: 1"
                          >
                            <span class="readonly-underline">{{
                              item.wireFeedSpeed
                            }}</span>
                          </el-form-item>
                        </td>
                        <td
                          class="border-cell"
                          style="font-size: 13px; text-align: center"
                        >
                          <el-form-item
                            prop="travelSpeed"
                            style="margin-bottom: 0; flex: 1"
                          >
                            <span class="readonly-underline">{{ item.travelSpeed }}</span>
                          </el-form-item>
                        </td>
                        <td
                          class="border-cell"
                          style="font-size: 13px; text-align: center"
                        >
                          <el-form-item
                            prop="heatInput"
                            style="margin-bottom: 0; flex: 1"
                          >
                            <span class="readonly-underline">{{ item.heatInput }}</span>
                          </el-form-item>
                        </td>
                      </tr>
                    </template>
                  </tbody>
                </table>
              </div>
              <div style="font-size: 13px; display: flex">
                Filler material designation and make:
                <el-form-item
                  prop="fillerMaterialDesignation"
                  style="margin-bottom: 0; flex: 1"
                >
                  <span class="readonly-underline">{{
                    form.fillerMaterialDesignation
                  }}</span>
                </el-form-item>
              </div>
              <div style="font-size: 13px">填充金属型号和厂家</div>
              <div style="font-size: 13px; display: flex">
                Any special baking or drying:
                <el-form-item prop="bakingOrDrying" style="margin-bottom: 0; flex: 1">
                  <span class="readonly-underline">{{ form.bakingOrDrying }}</span>
                </el-form-item>
              </div>
              <div style="font-size: 13px">焊材烘烤和干燥要求</div>
              <div style="display: flex; font-size: 13px">
                <div style="width: 17%">Designation gas/flux:</div>
                <div style="width: 33%; display: flex">
                  -Shielding 保护气:
                  <el-form-item prop="shieldingGas" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.shieldingGas }}</span>
                  </el-form-item>
                </div>
                <div style="width: 17%">Gas flow rate:</div>
                <div style="width: 33%; display: flex">
                  -Shielding 保护气:
                  <el-form-item
                    prop="shieldingFlowRate"
                    style="margin-bottom: 0; flex: 1"
                  >
                    <span class="readonly-underline">{{ form.shieldingFlowRate }}</span>
                  </el-form-item>
                </div>
              </div>
              <div style="display: flex; font-size: 13px">
                <div style="width: 17%">气体/焊剂</div>
                <div style="width: 33%; display: flex">
                  -Trailing 尾保护气:
                  <el-form-item prop="trailingGas" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.trailingGas }}</span>
                  </el-form-item>
                </div>
                <div style="width: 17%">气体流量</div>
                <div style="width: 33%; display: flex">
                  -Trailing 尾保护气:
                  <el-form-item prop="trailingFlowRate" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.trailingFlowRate }}</span>
                  </el-form-item>
                </div>
              </div>
              <div style="display: flex; font-size: 13px">
                <div style="width: 17%"></div>
                <div style="width: 33%; display: flex">
                  -Backing 背保护气:
                  <el-form-item prop="backingGas" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.backingGas }}</span>
                  </el-form-item>
                </div>
                <div style="width: 17%"></div>
                <div style="width: 33%; display: flex">
                  -Backing 背保护气:
                  <el-form-item prop="backingFlowRate" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.backingFlowRate }}</span>
                  </el-form-item>
                </div>
              </div>
              <div style="display: flex; font-size: 13px">
                <div style="width: 17%"></div>
                <div style="width: 33%; display: flex">
                  -Plasma 等离子气:
                  <el-form-item prop="plasmaGas" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.plasmaGas }}</span>
                  </el-form-item>
                </div>
                <div style="width: 17%"></div>
                <div style="width: 33%; display: flex">
                  -Plasma 等离子气:
                  <el-form-item prop="plasmaFlowRate" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.plasmaFlowRate }}</span>
                  </el-form-item>
                </div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <div style="page-break-before: always"></div>
      <table class="wps-table" style="width: 100%; border-collapse: collapse">
        <colgroup>
          <col style="width: 100%" />
        </colgroup>
        <tbody>
          <tr>
            <td style="font-size: 13px" class="border-cell">
              <div style="display: flex">
                <div style="width: 50%; display: flex">
                  Tungsten electrode type/size:
                  <el-form-item prop="tungstenType" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.tungstenType }}</span>
                  </el-form-item>
                </div>
                <div style="width: 50%; display: flex">
                  Other information, e.g.:
                  <el-form-item prop="otherInformation" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.otherInformation }}</span>
                  </el-form-item>
                </div>
              </div>
              <div style="display: flex">
                <div style="width: 50%">钨极类型及直径</div>
                <div style="width: 50%">其他信息</div>
              </div>
              <div style="display: flex">
                <div style="width: 50%; display: flex">
                  Details of back gouging/backing:
                  <el-form-item
                    prop="backGougingDetails"
                    style="margin-bottom: 0; flex: 1"
                  >
                    <span class="readonly-underline">{{ form.backGougingDetails }}</span>
                  </el-form-item>
                </div>
                <div style="width: 50%; display: flex">
                  Weaving (maximum width of run):
                  <el-form-item prop="weavingMaxWidth" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.weavingMaxWidth }}</span>
                  </el-form-item>
                </div>
              </div>
              <div style="display: flex">
                <div style="width: 50%">背面清根/衬垫细节</div>
                <div style="width: 50%">摆动焊（焊道最大宽度）</div>
              </div>
              <div style="display: flex">
                <div style="width: 50%; display: flex">
                  Preheating temperature:
                  <el-form-item prop="preheatTemp" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.preheatTemp }}</span>
                  </el-form-item>
                </div>
                <div style="width: 50%; display: flex">
                  oscillation: amplitude, frequency, dwell time:
                  <el-form-item prop="oscillation" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.oscillation }}</span>
                  </el-form-item>
                </div>
              </div>
              <div style="display: flex">
                <div style="width: 50%">预热温度</div>
                <div style="width: 50%">摆动参数</div>
              </div>
              <div style="display: flex">
                <div style="width: 50%; display: flex">
                  Inter-pass temperature:
                  <el-form-item prop="interPassTemp" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.interPassTemp }}</span>
                  </el-form-item>
                </div>
                <div style="width: 50%; display: flex">
                  Pulse welding details:
                  <el-form-item prop="pulseWeldDetails" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.pulseWeldDetails }}</span>
                  </el-form-item>
                </div>
              </div>
              <div style="display: flex">
                <div style="width: 50%">层间温度</div>
                <div style="width: 50%">脉冲焊接细节</div>
              </div>
              <div style="display: flex">
                <div style="width: 50%; display: flex">
                  Post-heating:
                  <el-form-item prop="postHeat" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.postHeat }}</span>
                  </el-form-item>
                </div>
                <div style="width: 50%; display: flex">
                  Distance contact tube/work piece:
                  <el-form-item
                    prop="contactTubeToWorkDistance"
                    style="margin-bottom: 0; flex: 1"
                  >
                    <span class="readonly-underline">{{
                      form.contactTubeToWorkDistance
                    }}</span>
                  </el-form-item>
                </div>
              </div>
              <div style="display: flex">
                <div style="width: 50%">后热</div>
                <div style="width: 50%">导电嘴至工件距离</div>
              </div>
              <div style="display: flex">
                <div style="width: 50%; display: flex">
                  Pre-heat maintenance temperature:
                  <el-form-item prop="postHeatTemp" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.postHeatTemp }}</span>
                  </el-form-item>
                </div>
                <div style="width: 50%; display: flex">
                  Plasma welding Details:
                  <el-form-item
                    prop="plasmaWeldDetails"
                    style="margin-bottom: 0; flex: 1"
                  >
                    <span class="readonly-underline">{{ form.plasmaWeldDetails }}</span>
                  </el-form-item>
                </div>
              </div>
              <div style="display: flex">
                <div style="width: 50%">后热温度</div>
                <div style="width: 50%">等离子焊接细节</div>
              </div>
              <div style="display: flex">
                <div style="width: 50%; display: flex">
                  Post-weld heat treatment and/or ageing:
                  <el-form-item
                    prop="postweldHeatTreatment"
                    style="margin-bottom: 0; flex: 1"
                  >
                    <span class="readonly-underline">{{
                      form.postweldHeatTreatment
                    }}</span>
                  </el-form-item>
                </div>
                <div style="width: 50%; display: flex">
                  Torch angle:
                  <el-form-item prop="torchAngle" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.torchAngle }}</span>
                  </el-form-item>
                </div>
              </div>
              <div style="display: flex">
                <div style="width: 50%">焊后热处理/或时效</div>
                <div style="width: 50%">焊炬角度</div>
              </div>
              <div style="display: flex">
                <div style="width: 50%; display: flex">
                  Time, temperature, method:
                  <el-form-item prop="timeTempMethod" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.timeTempMethod }}</span>
                  </el-form-item>
                </div>
              </div>
              <div style="display: flex">
                <div style="width: 50%">时间，温度，方式</div>
              </div>
              <div style="display: flex">
                <div style="width: 50%; display: flex">
                  Heating and cooling rates:
                  <el-form-item
                    prop="heatingAndCoolingRates"
                    style="margin-bottom: 0; flex: 1"
                  >
                    <span class="readonly-underline">{{
                      form.heatingAndCoolingRates
                    }}</span>
                  </el-form-item>
                </div>
              </div>
              <div style="display: flex">
                <div style="width: 50%">加热和冷却速度</div>
              </div>
              <div>………………………………………………………………………………………………………………………………………………………………</div>
              <div style="display: flex">
                Manufacturer制造商:
                <span style="text-decoration: underline; font-size: 13px">
                  Suzhou Lmart Energy Equipment Co., Ltd. 苏州利玛特能源装备有限公司</span
                >
              </div>
              <div style="display: flex; margin-top: 16px">
                <div style="width: 50%; display: flex">
                  Prepared by
                  <el-form-item prop="preparedBy" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.preparedBy }}</span>
                  </el-form-item>
                </div>
                <div style="width: 50%; display: flex">
                  Approved by
                  <el-form-item prop="approvedBy" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.approvedBy }}</span>
                  </el-form-item>
                </div>
              </div>
              <div style="display: flex; margin-top: 16px">
                <div style="width: 50%; display: flex; align-items: center">
                  Date
                  <el-form-item prop="preparedDate" style="margin-bottom: 0; flex: 1">
                    {{ form.preparedDate }}
                  </el-form-item>
                </div>
                <div style="width: 50%; display: flex; align-items: center">
                  Date
                  <el-form-item prop="approvedDate" style="margin-bottom: 0; flex: 1">
                    {{ form.approvedDate }}
                  </el-form-item>
                </div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <div style="margin-top: 10px; margin-bottom: 15px">ISO15609-1</div>
    </el-form>
  </div>
</template>

<script setup>
import { ref, watch } from "vue"
import { WPS_G03_post } from "@/api/GYHJZC002/index.js"
import { ElMessage } from "element-plus"

const form = ref({
  // 基本信息
  wpsId: "", // WPS ID
  wpsNo: "",
  wpsType: "",
  wpsNoRev: "", // WPS编号/版次 (WPS No. / Rev.)
  wpsRev: "", // 版次 (Revision)
  wpqrNo: "", // 焊接工艺评定号 (WPQR NO.)
  manufacturer: "", // 制造商 (manufacturer)

  // 接头与母材
  prepareAndClean: "", // 坡口制备和清洁方法 (Method of preparation and cleaning)
  materialDesignation: "", // 母材组别 (Parent material designation)
  jointAndWeldType: "", // 接头和接头形式 (Joint type and Weld type)
  materialThickness: "", // 母材厚度 (Material thickness)
  weldMetalThickness: "", // 接头金属厚度 (Deposited weld metal thickness)
  outsideDiameter: "", // 外径 (Outside diameter)
  throatThickness: "", // 角接头喉高 (Throat thickness)

  // 焊接参数
  degreeOfMechanization: "", // 自动化程度 (Degree of mechanization)
  modeOfMetalTransfer: "", // 熔滴过渡形式 (Mode(s) of metal transfer)
  weldPosition: "", // 焊接位置 (Welding Position)

  // 焊接细节表格数据
  dataSource: [
    {
      run: "", // 焊道 (run)
      weldingProcess: "", // 焊接方法 (Welding Process)
      fillerMaterial: "", // 焊材及规格 (Size of filler material)
      current: "", // 电流 (current A)
      voltage: "", // 电压 (voltage V)
      type: "", // 电源种类及极性 (type of current/polarity)
      wireFeedSpeed: "", // 送丝速度 (Wire feed speed mm/min)
      travelSpeed: "", // 焊接速度 (Travel speed mm/min)
      heatInput: "", // 热输入 (Heat input KJ/mm)
    },
  ],

  // 填充金属
  fillerMaterialDesignation: "", // 填充金属型号 (Filler material designation)
  fillerManufacturer: "", // 填充金属厂家 (Filler manufacturer)
  bakingOrDrying: "", // 焊材烘烤和干燥要求 (Any special baking or drying)

  // 气体保护
  shieldingGas: "", // 保护气 (Shielding Gas)
  shieldingFlowRate: "", // 保护气流量 (Shielding Flow Rate)
  trailingGas: "", // 尾保护气 (Trailing Gas)
  trailingFlowRate: "", // 尾保护气流量 (Trailing Flow Rate)
  backingGas: "", // 背保护气 (Backing Gas)
  backingFlowRate: "", // 背保护气流量 (Backing Flow Rate)
  plasmaGas: "", // 等离子气 (Plasma Gas)
  plasmaFlowRate: "", // 等离子气流量 (Plasma Flow Rate)

  // 第二页参数
  tungstenType: "", // 钨极类型和尺寸 (Tungsten electrode type/size)
  otherInformation: "", // 其他信息 (Other information)
  backGougingDetails: "", // 背面清根/衬垫细节 (Details of back gouging/backing)
  weavingMaxWidth: "", // 摆动焊（焊道最大宽度）(Weaving maximum width of run)
  oscillation: "", // 摆动参数 (oscillation: amplitude, frequency, dwell time)
  preheatTemp: "", // 预热温度 (Preheating temperature)
  interPassTemp: "", // 层间温度 (Inter-pass temperature)
  pulseWeldDetails: "", // 脉冲焊接细节 (Pulse welding details)
  postHeat: "", // 后热 (Post-heating)
  postHeatTemp: "", // 后热温度 (Pre-heat maintenance temperature)
  contactTubeToWorkDistance: "", // 导电嘴至工件距离 (Distance contact tube/work piece)
  plasmaWeldDetails: "", // 等离子焊接细节 (Plasma welding Details)
  postweldHeatTreatment: "", // 焊后热处理/或时效 (Post-weld heat treatment and/or ageing)
  timeTempMethod: "", // 时间，温度，方式 (Time, temperature, method)
  heatingAndCoolingRates: "", // 加热和冷却速度 (Heating and cooling rates)
  torchAngle: "", // 焊炬角度 (Torch angle)

  // 编制/批准
  preparedBy: "", // 编制人 (Prepared by)
  approvedBy: "", // 批准人 (Approved by)
  preparedDate: "", // 编制日期 (Date)
  approvedDate: "", // 批准日期 (Date)
})
const rules = ref({})

const props = defineProps({
  data: {
    type: Object,
    default: () => ({}),
  },
})

watch(
  () => props.data,
  value => {
    form.value = {
      ...form.value,
      ...(value || {}),
    }
  },
  { immediate: true, deep: true },
)

// 用于判断表单是否可编辑
const disabled = ref(false)
// 用于判断展示哪一个模板
const selectedType = ref("船标")

/**
 * 供父组件调用的方法
 * @params formValue 父组件传参
 * @abstract editble 是否可编辑对应本界面disabled
 */
const showFun = (formValue, editble) => {
  console.log("父组件传参>>>>>>>>>>>", formValue)
  if (formValue.selectedType) {
    selectedType.value = formValue.selectedType
  } else {
    selectedType.value = formValue.wpsType
  }
  console.log("展示模板类型", selectedType.value.value === "3")
  if (editble) {
    form.value = {
      ...formValue,
      wpsType: selectedType.value === "3" ? "船标" : "欧标",
      wpsNoRev: formValue.wpsNo + "/" + formValue.wpsRev,
    }
  } else {
    form.value = {
      // 基本信息
      wpsNoRev: "",
      wpsType: selectedType.value === "3" ? "船标" : "欧标",
      wpsId: "", // WPS ID
      wpsNo: "", // WPS编号/版次 (WPS No. / Rev.)
      wpsRev: "", // 版次 (Revision)
      wpqrNo: "", // 焊接工艺评定号 (WPQR NO.)
      manufacturer: "", // 制造商 (manufacturer)

      // 接头与母材
      prepareAndClean: "", // 坡口制备和清洁方法 (Method of preparation and cleaning)
      materialDesignation: "", // 母材组别 (Parent material designation)
      jointAndWeldType: "", // 接头和接头形式 (Joint type and Weld type)
      materialThickness: "", // 母材厚度 (Material thickness)
      weldMetalThickness: "", // 接头金属厚度 (Deposited weld metal thickness)
      outsideDiameter: "", // 外径 (Outside diameter)
      throatThickness: "", // 角接头喉高 (Throat thickness)

      // 焊接参数
      degreeOfMechanization: "", // 自动化程度 (Degree of mechanization)
      modeOfMetalTransfer: "", // 熔滴过渡形式 (Mode(s) of metal transfer)
      weldPosition: "", // 焊接位置 (Welding Position)

      // 焊接细节表格数据
      dataSource: [
        {
          run: "", // 焊道 (run)
          weldingProcess: "", // 焊接方法 (Welding Process)
          fillerMaterial: "", // 焊材及规格 (Size of filler material)
          current: "", // 电流 (current A)
          voltage: "", // 电压 (voltage V)
          type: "", // 电源种类及极性 (type of current/polarity)
          wireFeedSpeed: "", // 送丝速度 (Wire feed speed mm/min)
          travelSpeed: "", // 焊接速度 (Travel speed mm/min)
          heatInput: "", // 热输入 (Heat input KJ/mm)
        },
        {
          run: "", // 焊道 (run)
          weldingProcess: "", // 焊接方法 (Welding Process)
          fillerMaterial: "", // 焊材及规格 (Size of filler material)
          current: "", // 电流 (current A)
          voltage: "", // 电压 (voltage V)
          type: "", // 电源种类及极性 (type of current/polarity)
          wireFeedSpeed: "", // 送丝速度 (Wire feed speed mm/min)
          travelSpeed: "", // 焊接速度 (Travel speed mm/min)
          heatInput: "", // 热输入 (Heat input KJ/mm)
        },
        {
          run: "", // 焊道 (run)
          weldingProcess: "", // 焊接方法 (Welding Process)
          fillerMaterial: "", // 焊材及规格 (Size of filler material)
          current: "", // 电流 (current A)
          voltage: "", // 电压 (voltage V)
          type: "", // 电源种类及极性 (type of current/polarity)
          wireFeedSpeed: "", // 送丝速度 (Wire feed speed mm/min)
          travelSpeed: "", // 焊接速度 (Travel speed mm/min)
          heatInput: "", // 热输入 (Heat input KJ/mm)
        },
      ],

      // 填充金属
      fillerMaterialDesignation: "", // 填充金属型号 (Filler material designation)
      fillerManufacturer: "", // 填充金属厂家 (Filler manufacturer)
      bakingOrDrying: "", // 焊材烘烤和干燥要求 (Any special baking or drying)

      // 气体保护
      shieldingGas: "", // 保护气 (Shielding Gas)
      shieldingFlowRate: "", // 保护气流量 (Shielding Flow Rate)
      trailingGas: "", // 尾保护气 (Trailing Gas)
      trailingFlowRate: "", // 尾保护气流量 (Trailing Flow Rate)
      backingGas: "", // 背保护气 (Backing Gas)
      backingFlowRate: "", // 背保护气流量 (Backing Flow Rate)
      plasmaGas: "", // 等离子气 (Plasma Gas)
      plasmaFlowRate: "", // 等离子气流量 (Plasma Flow Rate)

      // 第二页参数
      tungstenType: "", // 钨极类型和尺寸 (Tungsten electrode type/size)
      otherInformation: "", // 其他信息 (Other information)
      backGougingDetails: "", // 背面清根/衬垫细节 (Details of back gouging/backing)
      weavingMaxWidth: "", // 摆动焊（焊道最大宽度）(Weaving maximum width of run)
      oscillation: "", // 摆动参数 (oscillation: amplitude, frequency, dwell time)
      preheatTemp: "", // 预热温度 (Preheating temperature)
      interPassTemp: "", // 层间温度 (Inter-pass temperature)
      pulseWeldDetails: "", // 脉冲焊接细节 (Pulse welding details)
      postHeat: "", // 后热 (Post-heating)
      postHeatTemp: "", // 后热温度 (Pre-heat maintenance temperature)
      contactTubeToWorkDistance: "", // 导电嘴至工件距离 (Distance contact tube/work piece)
      plasmaWeldDetails: "", // 等离子焊接细节 (Plasma welding Details)
      postweldHeatTreatment: "", // 焊后热处理/或时效 (Post-weld heat treatment and/or ageing)
      timeTempMethod: "", // 时间，温度，方式 (Time, temperature, method)
      heatingAndCoolingRates: "", // 加热和冷却速度 (Heating and cooling rates)
      torchAngle: "", // 焊炬角度 (Torch angle)

      // 编制/批准
      preparedBy: "", // 编制人 (Prepared by)
      approvedBy: "", // 批准人 (Approved by)
      preparedDate: "", // 编制日期 (Date)
      approvedDate: "", // 批准日期 (Date)
    }
  }

  disabled.value = !editble
  console.log("展示模板类型", selectedType.value)
}

/**
 * 供父组件调用的方法，保存界面数据
 */
const saveWpsForm = () => {
  console.log("来呀，开始保存数据啦", form.value)
  sava()
}
const emits = defineEmits(["savafun"])
/*保存数据*/
const sava = async () => {
  const data = {
    ...form.value,
    wpsNo: form.value.wpsNoRev.split("/")[0] || "",
    wpsRev: form.value.wpsNoRev.split("/")[1] || "",
  }
  console.log("转换后的数据", data)
  const res = await WPS_G03_post(data)
  if (res.code === 200) {
    ElMessage.success(res.data)
    emits("savafun", res.data)
    form.value.wpsId = res.msg
  }
}

const printWpsForm = () => {
  // 获取打印区域
  const printArea = document.getElementById("wpsPrintArea")
  if (!printArea) {
    console.error("未找到打印区域")
    return
  }

  // 克隆打印区域
  const printContent = printArea.cloneNode(true)

  // 处理所有输入框，替换为带下划线的文本
  const inputs = printContent.querySelectorAll("input")
  inputs.forEach(input => {
    const value = input.value
    const parent = input.parentElement

    // 找到包含这个input的el-form-item或直接父容器
    let container = input.closest(".el-form-item")
    if (!container) {
      container = parent
    }

    // 创建显示用的 span - 细细的下划线
    const displaySpan = document.createElement("span")
    displaySpan.style.cssText = `
      display: inline-block;
      min-width: 80px;
      border-bottom: 0.5px solid #000;
      padding: 0 2px;
      font-size: 13px;
      line-height: 1.6;
      color: #000;
    `

    if (value && value.trim() !== "") {
      displaySpan.textContent = value
    } else {
      displaySpan.innerHTML =
        "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"
    }

    // 替换整个容器或者input
    if (container && container.parentNode) {
      container.parentNode.replaceChild(displaySpan, container)
    } else if (parent) {
      parent.replaceChild(displaySpan, input)
    }
  })

  // 处理日期选择器
  const dateEditors = printContent.querySelectorAll(".el-date-editor")
  dateEditors.forEach(dateEditor => {
    const input = dateEditor.querySelector("input")
    if (input) {
      const value = input.value
      const parent = dateEditor.parentElement

      let container = dateEditor.closest(".el-form-item")
      if (!container) {
        container = dateEditor
      }

      // 创建显示用的 span - 细细的下划线
      const displaySpan = document.createElement("span")
      displaySpan.style.cssText = `
        display: inline-block;
        min-width: 100px;
        border-bottom: 0.5px solid #000;
        padding: 0 2px;
        font-size: 13px;
        line-height: 1.6;
        color: #000;
      `

      if (value && value.trim() !== "") {
        let formattedDate = value
        if (value.includes("-")) {
          const parts = value.split("-")
          if (parts.length === 3) {
            formattedDate = `${parts[0]}-${parts[1]}-${parts[2]}`
          }
        }
        displaySpan.textContent = formattedDate
      } else {
        displaySpan.innerHTML =
          "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"
      }

      if (container && container.parentNode) {
        container.parentNode.replaceChild(displaySpan, container)
      } else if (parent) {
        parent.replaceChild(displaySpan, dateEditor)
      }
    }
  })

  // 处理表格内的输入框（焊接细节表格）
  const tableInputs = printContent.querySelectorAll(".wps-table table input")
  tableInputs.forEach(input => {
    const value = input.value
    const td = input.closest("td")
    if (td) {
      const displaySpan = document.createElement("span")
      displaySpan.style.cssText = `
        display: inline-block;
        width: 100%;
        min-width: 50px;
        border-bottom: 0.5px solid #000;
        padding: 0 2px;
        font-size: 12px;
        line-height: 1.6;
        text-align: center;
        color: #000;
      `

      if (value && value.trim() !== "") {
        displaySpan.textContent = value
      } else {
        displaySpan.innerHTML = "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"
      }

      // 找到输入框的容器
      const inputContainer = input.closest(".el-input")
      if (inputContainer && td.contains(inputContainer)) {
        td.replaceChild(displaySpan, inputContainer)
      } else {
        td.replaceChild(displaySpan, input)
      }
    }
  })

  // 增大行间距让第一页充满
  const allDivs = printContent.querySelectorAll(".border-cell > div")
  allDivs.forEach(div => {
    div.style.marginBottom = "10px"
  })

  // 增大表格单元格内边距
  const allCells = printContent.querySelectorAll(".border-cell")
  allCells.forEach(cell => {
    cell.style.padding = "8px 6px"
  })

  // 增大整体行高
  const allText = printContent.querySelectorAll(".border-cell, .border-cell *")
  allText.forEach(el => {
    if (el.tagName !== "TABLE" && el.tagName !== "TD") {
      el.style.lineHeight = "1.7"
    }
  })

  // 修复焊接细节表格
  const detailTables = printContent.querySelectorAll(".wps-table table")
  detailTables.forEach(table => {
    table.style.width = "100%"
    table.style.tableLayout = "fixed"

    const cells = table.querySelectorAll("td")
    cells.forEach(cell => {
      cell.style.padding = "6px 2px"
      cell.style.fontSize = "12px"
      cell.style.lineHeight = "1.6"
    })
  })

  // 创建新窗口并打印
  const printWindow = window.open("", "_blank")
  if (!printWindow) {
    alert("请允许弹出窗口")
    return
  }

  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>焊接工艺规程</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          padding: 8mm 12mm;
          background: white;
          font-family: Arial, 'Microsoft YaHei', sans-serif;
        }

        .print-modal {
          width: 210mm;
          margin: 0 auto;
          background: white;
        }

        .wps-area {
          width: 100%;
          max-width: 210mm;
          margin: 0 auto;
        }

        .wps-table {
          width: 100% !important;
          border-collapse: collapse;
          page-break-inside: avoid;
        }

        .border-cell {
          border: 1px solid #000;
          padding: 8px 6px;
          vertical-align: top;
        }

        td {
          border: 1px solid #000;
          padding: 8px 6px;
          vertical-align: top;
        }

        /* 分页符 */
        [style*="page-break-before: always"] {
          page-break-before: always;
        }

        /* 细细的下划线 */
        span[style*="border-bottom"] {
          border-bottom: 0.5px solid #000 !important;
        }

        /* 表格内字体和行高 */
        .wps-table td, .wps-table .border-cell {
          font-size: 13px;
          line-height: 1.7;
        }

        /* div间距 */
        .border-cell > div {
          margin-bottom: 10px;
        }

        .border-cell > div:last-child {
          margin-bottom: 0;
        }

        /* 焊接细节表格 */
        table table td {
          padding: 6px 2px;
          font-size: 12px;
          line-height: 1.6;
        }

        @media print {
          body {
            margin: 0;
            padding: 6mm 10mm;
          }

          .border-cell {
            border: 1px solid #000;
            padding: 6px 4px;
          }

          td {
            padding: 6px 4px;
          }

          .border-cell > div {
            margin-bottom: 8px;
          }

          span[style*="border-bottom"] {
            border-bottom: 0.5px solid #000 !important;
          }
        }
      </style>
    </head>
    <body>
      <div class="print-modal">
        ${printContent.outerHTML}
      </div>
    </body>
    </html>
  `)

  printWindow.document.close()

  printWindow.onload = () => {
    printWindow.print()
  }
}
defineExpose({
  showFun,
  saveWpsForm,
  printWpsForm,
})
</script>

<style lang="scss" scoped>
.wps-area {
  display: flex;
  width: 210mm;
  min-height: 297mm;
  margin: 5mm auto;
  padding: 5px;
  background: white;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
  border-radius: 2px;
  box-sizing: border-box;
  overflow-y: auto;

  // 隐藏滚动条
  &::-webkit-scrollbar {
    width: 0;
    background: transparent;
  }

  scrollbar-width: none;

  // 输入框样式
  :deep(.el-input__wrapper),
  :deep(.el-date-editor .el-input__wrapper) {
    border: none;
    border-bottom: 1px solid #333;
    border-radius: 0;
    box-shadow: none;
    background-color: transparent;
  }

  // 隐藏日期控件图标
  :deep(.el-date-editor .el-input__suffix) {
    display: none;
  }
}

.wps-table {
  border-collapse: collapse;
  width: 100%;

  .border-cell {
    border: 1px solid black;
    padding: 2px;
  }

  .inner-table {
    width: 100%;
    border: none;
    border-collapse: collapse;
  }

  .inner-cell {
    border: none;
    padding: 0;
  }

  .title-text {
    font-family: Arial, sans-serif;
    font-size: larger;
    font-weight: bold;
    text-align: center;
  }

  .company-info {
    display: flex;
    align-items: center;
    width: 100%;

    .label {
      white-space: nowrap;
      flex-shrink: 0;
      font-size: 13px;
      line-height: 20px;
    }

    .company-name {
      flex: 1;
      text-decoration: underline;
      white-space: nowrap;
      font-size: 13px;
      line-height: 20px;
    }
  }

  td {
    vertical-align: middle;
    color: #000;
  }

  .border-cell > div {
    margin-bottom: 5px;

    &:last-child {
      margin-bottom: 0;
    }
  }

  .border-cell {
    line-height: 1.4;
  }

  .border-cell > div:not(:last-child) {
    margin-bottom: 5px;
  }
}

// 日期选择器样式
:deep(.el-date-editor) {
  --el-input-border-color: transparent;

  .el-input__wrapper {
    border: none;
    border-bottom: 1px solid #333;
    border-radius: 0;
    box-shadow: none;
    padding: 0 0 0 4px;
    background-color: transparent;

    .el-input__inner {
      height: 24px;
      line-height: 24px;
    }
  }
}
:deep(.el-input__inner) {
  color: #1b65f1 !important;
}

:deep(.el-textarea__inner) {
  color: #1b65f1 !important;
}

:deep(.el-input .el-input__inner) {
  color: #1b65f1 !important;
}

:deep(input.el-input__inner) {
  color: #1b65f1 !important;
}

.readonly-underline {
  display: inline-block;
  min-width: 40px;
  min-height: 18px;
  padding: 0 4px 2px;
  color: #000;
  line-height: 18px;
  word-break: break-word;
  border-bottom: 1px solid #333;
}
</style>
