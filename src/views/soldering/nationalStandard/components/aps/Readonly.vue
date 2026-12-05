<template>
  <div class="wps-area" id="wps-area">
    <div style="width: 100%; height: 100%; padding: 0">
      <el-form ref="wpsGbRef" :model="form" :rules="rules" :disabled="disabled">
        <table
          class="wps-table"
          style="width: 100%; height: 100%; border-collapse: collapse"
        >
          <colgroup>
            <col style="width: 32%" />
            <col style="width: 23%" />
            <col style="width: 22%" />
            <col style="width: 23%" />
          </colgroup>
          <thead>
            <!--总标题行-->
            <tr>
              <td colspan="4" class="border-cell">
                <div class="title-text">
                  WELDING PROCEDURE SPECIFICATION (WPS)<br />
                  (See QW-201.1, Section IX, ASME Boiler and Pressure Vessel Code)
                </div>
              </td>
            </tr>
          </thead>
          <tbody>
            <!--第一块大区域-->
            <tr>
              <td colspan="4" class="border-cell">
                <table class="inner-table">
                  <colgroup>
                    <col style="width: 50%" />
                    <col style="width: 50%" />
                  </colgroup>
                  <tbody>
                    <tr>
                      <td colspan="2" class="inner-cell">
                        <div class="company-info" style="font-size: 12px">
                          <span class="label">Company Name 公司名称&nbsp;&nbsp;</span>
                          <span class="company-name"
                            >Suzhou Lmart Energy Equipment Co., Ltd.
                            苏州利玛特能源装备有限公司</span
                          >
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td></td>
                      <td style="display: flex">
                        <div
                          style="
                            display: flex;
                            font-size: 12px;
                            width: 50%;
                            align-items: center;
                          "
                        >
                          <span style="white-space: nowrap">Prepare by 编制</span>
                          <el-form-item
                            prop="preparedBy"
                            style="margin-bottom: 0; flex: 1"
                          >
                            <span class="readonly-underline">{{ form.preparedBy }}</span>
                            {{ form.preparedBy }}
                          </el-form-item>
                        </div>
                        <div
                          style="
                            display: flex;
                            font-size: 12px;
                            width: 50%;
                            align-items: center;
                          "
                        >
                          <span style="white-space: nowrap">Date 日期</span>
                          {{ form.preparedDate }}
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td></td>
                      <td style="display: flex">
                        <div
                          style="
                            display: flex;
                            font-size: 12px;
                            width: 50%;
                            align-items: center;
                          "
                        >
                          <span style="white-space: nowrap">Approved by 批准</span>
                          <el-form-item
                            prop="approvedBy"
                            style="margin-bottom: 0; flex: 1"
                          >
                            <span class="readonly-underline">{{ form.approvedBy }}</span>
                          </el-form-item>
                        </div>
                        <div
                          style="
                            display: flex;
                            font-size: 12px;
                            width: 50%;
                            align-items: center;
                          "
                        >
                          <span style="white-space: nowrap">Date 日期</span>
                          {{ form.approvedDate }}
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <div class="company-info" style="font-size: 12px">
                          <span class="label"
                            >Welding Porcedure Specification No. WPS编号</span
                          >
                          <el-form-item prop="wpsNo" style="margin-bottom: 0; flex: 1">
                            <span class="readonly-underline">{{ form.wpsNo }}</span>
                          </el-form-item>
                        </div>
                      </td>
                      <td>
                        <div class="company-info" style="font-size: 12px">
                          <span class="label">Supporting PQR No.(s)依赖的PQR编号</span>
                          <el-form-item prop="PQR_NO" style="margin-bottom: 0; flex: 1">
                            <span class="readonly-underline">{{ form.pqrNumber }}</span>
                          </el-form-item>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td colspan="2">
                        <div class="company-info" style="font-size: 12px">
                          <span class="label">Revision No. 修改号</span>
                          <el-form-item
                            prop="REVISION_NO"
                            style="margin-bottom: 0; flex: 1"
                          >
                            <span class="readonly-underline">{{ form.wpsRev }}</span>
                          </el-form-item>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <div class="company-info" style="font-size: 12px">
                          <span class="label">Welding Process(es) 焊接方法</span>
                          <el-form-item
                            prop="WELDING_PROCESS"
                            style="margin-bottom: 0; flex: 1"
                          >
                            <span class="readonly-underline">{{
                              form.weldingMethod
                            }}</span>
                          </el-form-item>
                        </div>
                      </td>
                      <td>
                        <div class="company-info" style="font-size: 12px">
                          <span class="label">type(s)自动化程度</span>
                          <el-form-item prop="TYPES" style="margin-bottom: 0; flex: 1">
                            <span class="readonly-underline">{{ form.type }}</span>
                          </el-form-item>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td></td>
                      <td>
                        <div style="font-size: 12px; text-align: center">
                          (Automatic, Manual, Machine or Semi-Automatic)
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>

            <!--JOINTS接头区域-->
            <tr>
              <td colspan="4" class="border-cell">
                <div style="display: flex">
                  <div style="font-weight: bold; width: 50%; font-size: 12px">
                    JOINTS(QW-402)接头
                  </div>
                  <div style="width: 50%; font-size: 11.5px; text-align: center">
                    Details 细节
                  </div>
                </div>
                <div style="font-size: 12px" class="company-info">
                  Joint Design 接头设计
                  <el-form-item prop="jointDesign" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.jointDesign }}</span>
                  </el-form-item>
                </div>
                <div style="font-size: 12px" class="company-info">
                  Root Spacing 根部间隙
                  <el-form-item prop="ROOT_SPACING" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.rootOpening }}</span>
                  </el-form-item>
                </div>
                <div style="font-size: 12px" class="company-info">
                  Backing 衬垫
                  <el-form-item
                    prop="backing"
                    style="margin-left: 8px; flex: 1; margin-bottom: 0"
                  >
                    <el-checkbox
                      :model-value="isMultiCheckboxChecked('backing', 'Yes 有')"
                      @change="checked => toggleMultiCheckbox('backing', 'Yes 有', checked)"
                      >Yes 有</el-checkbox
                    >
                    <el-checkbox
                      :model-value="isMultiCheckboxChecked('backing', 'No 无')"
                      style="margin-left: 8px"
                      @change="checked => toggleMultiCheckbox('backing', 'No 无', checked)"
                      >No 无</el-checkbox
                    >
                  </el-form-item>
                </div>
                <div style="font-size: 12px" class="company-info">
                  Retainers 成型块
                  <el-form-item
                    prop="RETAINERS"
                    style="margin-left: 8px; flex: 1; margin-bottom: 0"
                  >
                    <!-- <el-radio-group
                      v-model="form.retainersYn"
                      size="small"
                      class="square-radio"
                    >
                      <el-radio label="Yes 有">Yes 有</el-radio>
                      <el-radio label="No 无" style="margin-left: 8px">No 无</el-radio>
                    </el-radio-group> -->
                    <el-checkbox
                      :model-value="isMultiCheckboxChecked('retainersYn', 'Yes 有')"
                      @change="
                        checked => toggleMultiCheckbox('retainersYn', 'Yes 有', checked)
                      "
                      >Yes 有</el-checkbox
                    >
                    <el-checkbox
                      :model-value="isMultiCheckboxChecked('retainersYn', 'No 无')"
                      style="margin-left: 8px"
                      @change="checked => toggleMultiCheckbox('retainersYn', 'No 无', checked)"
                      >No 无</el-checkbox
                    >
                  </el-form-item>
                </div>
                <div style="font-size: 12px" class="company-info">
                  Backing Material 衬垫材料(type 形式)
                  <el-form-item prop="backingMaterial" style="margin-bottom: 0">
                    <span class="readonly-underline">{{ form.backingMaterial }}</span>
                  </el-form-item>
                  (refer to both backing and retainers 涉及两面和成型块)
                </div>
                <div>
                  <el-form-item
                    prop="metalType"
                    style="margin-left: 8px; flex: 1; margin-bottom: 0"
                  >
                    <el-checkbox
                      :model-value="isMultiCheckboxChecked('metalType', 'Metal')"
                      @change="checked => toggleMultiCheckbox('metalType', 'Metal', checked)"
                      >Metal 金属</el-checkbox
                    >
                    <el-checkbox
                      :model-value="isMultiCheckboxChecked('metalType', 'Non-fusing')"
                      style="margin-left: 8px"
                      @change="
                        checked => toggleMultiCheckbox('metalType', 'Non-fusing', checked)
                      "
                      >Non-fusing Metal 非熔化金属</el-checkbox
                    >
                    <el-checkbox
                      :model-value="isMultiCheckboxChecked('metalType', 'Non-metallic')"
                      style="margin-left: 8px"
                      @change="
                        checked => toggleMultiCheckbox('metalType', 'Non-metallic', checked)
                      "
                      >Non-metallic 非金属</el-checkbox
                    >
                    <el-checkbox
                      :model-value="isMultiCheckboxChecked('metalType', 'Other')"
                      style="margin-left: 8px"
                      @change="checked => toggleMultiCheckbox('metalType', 'Other', checked)"
                      >Other 其他</el-checkbox
                    >
                  </el-form-item>
                </div>
                <div style="font-family: Arial, sans-serif; font-size: 12px">
                  Sketches, Production Drawings, Weld Symbols or Written Description
                  should show the kegeneral arrangement <br />
                  of the parts to be welded. Where applicable, the root spacing and the
                  details of weld groove may be specified.
                </div>
                <div style="font-size: 12px">
                  焊接应按照简图、施工图、焊接符号或文字说明要求执行。适用时可指定根部间距和焊接坡口的细节图。
                </div>
                <div style="font-family: Arial, sans-serif; font-size: 12px">
                  Sketches may be attached to illustrate joint design, weld layers and
                  bead sequence
                </div>
                <div style="font-family: Arial, sans-serif; font-size: 12px">
                  (e.g., for notch toughness procedures, for multiple process procedures
                  etc.)
                </div>
                <div style="font-size: 12px">
                  可附简图说明接头设计、焊接层数和焊道顺序（例如对于有缺口韧性要求的焊接工艺等）
                </div>
                <div
                  style="font-size: 12px"
                  class="company-info"
                  v-if="selectedType === '美标管板焊'"
                >
                  The Depth of The Weld Groove坡口深度
                  <el-form-item prop="weldGroove" style="margin-bottom: 0">
                    <span class="readonly-underline">{{ form.weldGroove }}</span>
                  </el-form-item>
                  The Preparation Angle of The Weld Groove预制坡口角度
                  <el-form-item prop="preWeldGroove" style="margin-bottom: 0">
                    <span class="readonly-underline">{{ form.preWeldGroove }}</span>
                  </el-form-item>
                </div>

                <div
                  style="font-size: 12px"
                  class="company-info"
                  v-if="selectedType === '美标管板焊'"
                >
                  The Groove Type 坡口类型
                  <el-form-item prop="grooveType" style="margin-bottom: 0">
                    <span class="readonly-underline">{{ form.grooveType }}</span>
                  </el-form-item>
                  The Width of The Ligament 孔桥尺寸
                  <el-form-item prop="ligamentSize" style="margin-bottom: 0">
                    <span class="readonly-underline">{{ form.ligamentSize }}</span>
                  </el-form-item>
                </div>
              </td>
            </tr>

            <!--BASE METALS (QW-403) 母材区域-->
            <tr>
              <td colspan="4" class="border-cell">
                <div style="font-size: 12px; font-weight: bold">
                  *BASE METALS (QW-403) 母材
                </div>
                <div style="font-size: 12px; display: flex" class="company-info">
                  P No. 材料类号
                  <el-form-item prop="baseMetalPNo1" style="margin-bottom: 0">
                    <span class="readonly-underline">{{ form.baseMetalPNo1 }}</span>
                  </el-form-item>
                  &nbsp;&nbsp;Group No. 组号
                  <el-form-item prop="baseMetalGroupNo1" style="margin-bottom: 0">
                    <span class="readonly-underline">{{ form.baseMetalGroupNo1 }}</span>
                  </el-form-item>
                  &nbsp;&nbsp;to 与 P No. 材料类号
                  <el-form-item prop="baseMetalPNo2" style="margin-bottom: 0">
                    <span class="readonly-underline">{{ form.baseMetalPNo2 }}</span>
                  </el-form-item>
                  &nbsp;&nbsp;Group No. 组号
                  <el-form-item prop="baseMetalGroupNo2" style="margin-bottom: 0">
                    <span class="readonly-underline">{{ form.baseMetalGroupNo2 }}</span>
                  </el-form-item>
                  &nbsp;&nbsp;相焊 OR 或
                </div>
                <div style="font-size: 12px" class="company-info">
                  Specification and type, grade, or UNS Number 钢号和等级或UNS号为&nbsp;
                  <el-form-item prop="UNS1" style="margin-bottom: 0">
                    <span class="readonly-underline">{{
                      form.specificationAndType1
                    }}</span>
                  </el-form-item>
                  &nbsp;to 与
                </div>
                <div style="font-size: 12px" class="company-info">
                  Specification and type, grade, or UNS Number 钢号和等级或UNS号为&nbsp;
                  <el-form-item prop="UNS2" style="margin-bottom: 0">
                    <span class="readonly-underline">{{
                      form.specificationAndType2
                    }}</span>
                  </el-form-item>
                  &nbsp;相焊 OR或
                </div>
                <div style="font-size: 12px" class="company-info">
                  Chem. Analysis and Mech. Prop. 化学成分和力学性能为&nbsp;
                  <el-form-item prop="UNS3" style="margin-bottom: 0">
                    <span class="readonly-underline">{{ form.analysisAndMech1 }}</span>
                  </el-form-item>
                  &nbsp;to 与
                </div>
                <div style="font-size: 12px" class="company-info">
                  Chem. Analysis and Mech. Prop. 化学成分和力学性能为&nbsp;
                  <el-form-item prop="UNS4" style="margin-bottom: 0">
                    <span class="readonly-underline">{{ form.analysisAndMech2 }}</span>
                  </el-form-item>
                  &nbsp;相焊
                </div>
                <div style="font-size: 12px" class="company-info">
                  Thickness Range厚度范围:
                </div>
                <div
                  style="font-size: 12px"
                  class="company-info"
                  v-if="selectedType === '美标手工焊'"
                >
                  Base Metal母材: Groove坡口接头
                  <el-form-item prop="GROOVE" style="margin-bottom: 0">
                    <span class="readonly-underline">{{ form.baseMetalGroove }}</span>
                  </el-form-item>
                  Fillet角接头
                  <el-form-item prop="fillet" style="margin-bottom: 0">
                    <span class="readonly-underline">{{ form.fillet }}</span>
                  </el-form-item>
                </div>
                <div
                  style="font-size: 12px"
                  class="company-info"
                  v-if="selectedType === '美标堆焊'"
                >
                  Base Metal母材
                  <el-form-item prop="basicMetal" style="margin-bottom: 0">
                    <span class="readonly-underline">{{ form.basicMetal }}</span>
                  </el-form-item>
                  Minimum Qualified Overlay Thickness 最小认可堆焊层厚度
                  <el-form-item
                    prop="minApprovedSurfacingThickness"
                    style="margin-bottom: 0"
                  >
                    <span class="readonly-underline">{{
                      form.minApprovedSurfacingThickness
                    }}</span>
                  </el-form-item>
                </div>
                <div
                  style="font-size: 12px"
                  class="company-info"
                  v-if="selectedType != '美标管板焊'"
                >
                  Maximum Pass Thickness最大焊道厚度 ≤1/2 in. (13mm) SMAW:
                  <el-form-item
                    prop="SMAW"
                    style="margin-left: 8px; flex: 1; margin-bottom: 0"
                  >
                    <el-radio-group
                      v-model="form.maxPassThickness"
                      size="small"
                      class="square-radio"
                    >
                      <el-radio label="Yes">Yes 是</el-radio>
                      <el-radio label="No" style="margin-left: 8px">No 否</el-radio>
                      <el-radio label="N/A" style="margin-left: 8px">N/A 不适用</el-radio>
                    </el-radio-group>
                  </el-form-item>
                </div>
                <div
                  style="font-size: 12px"
                  class="company-info"
                  v-if="selectedType === '美标管板焊'"
                >
                  Base Metal母材: Tube thickness 管子壁厚
                  <el-form-item prop="tubeThickness" style="margin-bottom: 0">
                    <span class="readonly-underline">{{ form.tubeThickness }}</span>
                  </el-form-item>
                </div>
                <div style="font-size: 12px" class="company-info">
                  Other 其他
                  <el-form-item prop="otherBaseMetal" style="margin-bottom: 0">
                    <span class="readonly-underline">{{ form.otherBaseMetal }}</span>
                  </el-form-item>
                </div>
              </td>
            </tr>

            <!--填充金属表格区域-->
            <tr>
              <td colspan="4" class="border-cell">
                <div style="font-size: 12px; font-weight: bold">
                  *FILLER METALS (QW-404) 填充金属
                </div>
              </td>
            </tr>
            <tr v-for="(item, index) in form.fillerMetals" :key="index">
              <td class="border-cell">
                <div style="font-family: Arial, sans-serif; font-size: 12px">
                  {{ item.name }}
                </div>
              </td>
              <td class="border-cell" style="text-align: center">
                <el-form-item prop="item.value1">
                  <span class="readonly-underline">{{ item.value1 }}</span>
                </el-form-item>
              </td>
              <td class="border-cell" style="text-align: center">
                <el-form-item prop="item.value2">
                  <span class="readonly-underline">{{ item.value2 }}</span>
                </el-form-item>
              </td>
              <td class="border-cell" style="text-align: center">
                <el-form-item prop="item.value3">
                  <span class="readonly-underline">{{ item.value3 }}</span>
                </el-form-item>
              </td>
            </tr>
            <tr>
              <td class="border-cell" colspan="4">
                <div style="font-size: 12px; display: flex">
                  <span>Other 其他</span>
                  <el-form-item prop="ORTHER_REMARK" style="flex: 1; margin-left: 6px">
                    <textarea
                      v-model="form.otherBaseMetalRemark"
                      rows="3"
                      placeholder="请输入"
                      style="
                        width: 100%;
                        border: none;
                        border-bottom: 1px solid #333;
                        background: transparent;
                        outline: none;
                        font-size: 11.5px;
                        resize: vertical;
                        padding: 4px;
                        font-family: inherit;
                        color: black;
                      "
                    ></textarea>
                  </el-form-item>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <!-- 分页符（打印时自动分页） -->
        <div style="page-break-before: always"></div>
        <table
          class="wps-table"
          style="width: 100%; height: 287mm; border-collapse: collapse"
        >
          <colgroup>
            <col style="width: 9%" />
            <col style="width: 9%" />
            <col style="width: 11%" />
            <col style="width: 7%" />
            <col style="width: 9%" />
            <!--此处开始是一半-->
            <col style="width: 8%" />
            <col style="width: 8%" />
            <col style="width: 9%" />
            <col style="width: 21%" />
          </colgroup>
          <thead>
            <!--标题行-->
            <tr>
              <td colspan="10" class="border-cell">
                <div
                  style="
                    font-family: Arial, sans-serif;
                    font-weight: bold;
                    text-align: center;
                  "
                >
                  QW-482(Back 背面)
                </div>
                <div
                  style="
                    display: flex;
                    justify-content: flex-end;
                    font-size: 12px;
                    margin-top: 2px;
                  "
                >
                  WPS No.
                  <el-form-item prop="wpsNo" style="margin-bottom: 0; width: 120px">
                    <span class="readonly-underline">{{ form.wpsNo }}</span>
                  </el-form-item>
                  Revision NO. 修改号
                  <el-form-item prop="REVISION_NO" style="margin-bottom: 0; width: 80px">
                    <span class="readonly-underline">{{ form.wpsRev }}</span>
                  </el-form-item>
                </div>
              </td>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="border-cell" colspan="5">
                <div
                  style="
                    font-family: Arial, sans-serif;
                    font-weight: bold;
                    text-align: left;
                    font-size: 12px;
                  "
                >
                  POSITIONS(QW-405)焊接位置
                </div>
                <div
                  style="
                    display: flex;
                    justify-content: flex-start;
                    font-size: 12px;
                    margin-top: 2px;
                  "
                >
                  Positions of Groove 坡口接头位置&nbsp;&nbsp;
                  <el-form-item
                    prop="weldPositionGroove"
                    style="margin-bottom: 0; flex: 1"
                  >
                    <span class="readonly-underline">{{ form.weldPositionGroove }}</span>
                  </el-form-item>
                </div>
                <div
                  style="
                    display: flex;
                    justify-content: flex-start;
                    font-size: 12px;
                    margin-top: 2px;
                  "
                >
                  Welding Progression 焊接方向&nbsp;&nbsp;
                  <el-form-item prop="WELD_PROGRESSION" style="margin-bottom: 0; flex: 1">
                    <!-- <el-radio-group
                      v-model="form.weldingProgression"
                      size="small"
                      class="square-radio"
                    >
                      <el-radio label="Uphill">Uphill 向上</el-radio>
                      <el-radio label="Downhill" style="margin-left: 8px"
                        >Downhill 向下</el-radio
                      >
                    </el-radio-group> -->

                    <el-checkbox
                      :model-value="form.weldingProgression === 'Uphill'"
                      @change="
                        checked => toggleCheckbox('weldingProgression', 'Uphill', checked)
                      "
                      >Uphill 向上</el-checkbox
                    >
                    <el-checkbox
                      :model-value="form.weldingProgression === 'Downhill'"
                      style="margin-left: 8px"
                      @change="
                        checked =>
                          toggleCheckbox('weldingProgression', 'Downhill', checked)
                      "
                      >Downhill 向下</el-checkbox
                    >
                  </el-form-item>
                </div>
                <div
                  style="
                    display: flex;
                    justify-content: flex-start;
                    font-size: 12px;
                    margin-top: 2px;
                  "
                >
                  Positions of fillet 角接头位置&nbsp;&nbsp;
                  <el-form-item prop="FILLET_POS" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.weldPositionFillet }}</span>
                  </el-form-item>
                </div>
                <div
                  style="
                    display: flex;
                    justify-content: flex-start;
                    font-size: 12px;
                    margin-top: 2px;
                  "
                >
                  Other 其他&nbsp;&nbsp;
                  <el-form-item prop="otherPosition" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.otherPosition }}</span>
                  </el-form-item>
                </div>
              </td>
              <td class="border-cell" colspan="5" style="vertical-align: top">
                <div
                  style="
                    font-family: Arial, sans-serif;
                    font-weight: bold;
                    text-align: left;
                    font-size: 12px;
                  "
                >
                  POST WELD HEAT TREATMENT (QW-407) 焊后热处理
                </div>
                <div
                  style="
                    display: flex;
                    justify-content: flex-start;
                    font-size: 12px;
                    margin-top: 2px;
                  "
                >
                  Temperature Range 温度范围&nbsp;&nbsp;
                  <el-form-item
                    prop="TEMPERATURE_RANGE"
                    style="margin-bottom: 0; flex: 1"
                  >
                    <span class="readonly-underline">{{ form.pwhtTempRange }}</span>
                  </el-form-item>
                </div>
                <div
                  style="
                    display: flex;
                    justify-content: flex-start;
                    font-size: 12px;
                    margin-top: 2px;
                  "
                >
                  Time Range 保温范围&nbsp;&nbsp;
                  <el-form-item prop="TIME_RANGE" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.pwhtTimeRange }}</span>
                  </el-form-item>
                </div>
                <div
                  style="
                    display: flex;
                    justify-content: flex-start;
                    font-size: 12px;
                    margin-top: 2px;
                  "
                >
                  Other 其他&nbsp;&nbsp;
                  <el-form-item prop="otherPwht" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.otherPwht }}</span>
                  </el-form-item>
                </div>
              </td>
            </tr>
            <tr>
              <td class="border-cell" colspan="5">
                <div
                  style="
                    font-family: Arial, sans-serif;
                    font-weight: bold;
                    text-align: left;
                    font-size: 12px;
                  "
                >
                  PREHEAT (QW-406) 预热
                </div>
                <div style="display: flex; justify-content: flex-start; font-size: 12px">
                  Preheat Temperature, Min. 最小预热温度&nbsp;&nbsp;
                  <el-form-item prop="PREHEAT_TEMP" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.preheatTempMin }}</span>
                  </el-form-item>
                </div>
                <div style="display: flex; justify-content: flex-start; font-size: 12px">
                  Interpass Temperature, Max. 最大层间温度&nbsp;&nbsp;
                  <el-form-item prop="INTERPASS_TEMP" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.interpassTempMax }}</span>
                  </el-form-item>
                </div>
                <div style="display: flex; justify-content: flex-start; font-size: 12px">
                  Preheat Maintenance 预热保持方式&nbsp;&nbsp;
                  <el-form-item
                    prop="PREHEAT_MAINTENANCE"
                    style="margin-bottom: 0; flex: 1"
                  >
                    <span class="readonly-underline">{{
                      form.preheatMaintenanceMethod
                    }}</span>
                  </el-form-item>
                </div>
                <div style="display: flex; justify-content: flex-start; font-size: 12px">
                  Other 其他&nbsp;&nbsp;
                  <el-form-item prop="otherPreheat" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.otherPreheat }}</span>
                  </el-form-item>
                </div>
                <div style="display: flex; justify-content: flex-start; font-size: 12px">
                  (Continuous orspecial heating where applicable should be
                  recorded如适用，应记录连续加热或特殊加热)
                </div>
              </td>
              <td class="border-cell" colspan="5">
                <!--嵌套表格解决样式问题-->
                <div style="font-size: 12px; width: 100%">
                  <table style="width: 100%; border: none; border-collapse: collapse">
                    <colgroup>
                      <col style="width: 28%" />
                      <col style="width: 24%" />
                      <col style="width: 24%" />
                      <col style="width: 24%" />
                    </colgroup>
                    <thead>
                      <tr>
                        <td
                          class="border-cell"
                          style="
                            border: none;
                            padding: 0;
                            text-align: left;
                            vertical-align: top;
                            font-weight: bold;
                          "
                          colspan="4"
                        >
                          <span style="font-size: 12px"
                            >GAS(QW-408)气体&nbsp;&nbsp; GTAW</span
                          >
                        </td>
                      </tr>
                      <tr>
                        <td colspan="1"></td>
                        <td
                          colspan="3"
                          class="border-cell"
                          style="
                            border: none;
                            padding: 0;
                            text-align: center;
                            vertical-align: top;
                          "
                        >
                          <span style="font-size: 12px"
                            >Percent Composition百分比组成</span
                          >
                        </td>
                      </tr>
                      <tr>
                        <td></td>
                        <td
                          style="
                            border: none;
                            padding: 0;
                            text-align: center;
                            margin-top: 6px;
                          "
                        >
                          <span style="font-size: 11.5px; margin-top: 6px"
                            >Gas(es)<br />气体</span
                          >
                        </td>
                        <td
                          style="
                            border: none;
                            padding: 0;
                            text-align: center;
                            margin-top: 6px;
                          "
                        >
                          <span style="font-size: 11.5px; margin-top: 6px"
                            >Mixture<br />混合比</span
                          >
                        </td>
                        <td
                          style="
                            border: none;
                            padding: 0;
                            text-align: center;
                            margin-top: 6px;
                          "
                        >
                          <span style="font-size: 11.5px; margin-top: 6px"
                            >Flow Rate<br />流量</span
                          >
                        </td>
                      </tr>
                    </thead>
                    <tbody>
                      <!--保护气行-->
                      <tr>
                        <td style="border: none; padding: 0; text-align: left">
                          <span style="font-size: 11.5px; margin-top: 4px"
                            >Shielding&nbsp;保护气</span
                          >
                        </td>
                        <td style="border: none; padding: 0; text-align: center">
                          <el-form-item
                            prop="SHELDING_GAS"
                            style="
                              padding: 0 1.5px;
                              flex: 1;
                              margin-bottom: 0;
                              margin-top: 4px;
                            "
                          >
                            <span class="readonly-underline">{{
                              form.shieldingGas
                            }}</span>
                          </el-form-item>
                        </td>
                        <td style="border: none; padding: 0; text-align: center">
                          <el-form-item
                            prop="SHELDING_MIXTURE"
                            style="
                              padding: 0 1.5px;
                              flex: 1;
                              margin-bottom: 0;
                              margin-top: 4px;
                            "
                          >
                            <span class="readonly-underline">{{
                              form.shieldingMixture
                            }}</span>
                          </el-form-item>
                        </td>
                        <td style="border: none; padding: 0; text-align: center">
                          <el-form-item
                            prop="SHELDING_FLOW_RATE"
                            style="
                              padding: 0 1.5px;
                              flex: 1;
                              margin-bottom: 0;
                              margin-top: 4px;
                            "
                          >
                            <span class="readonly-underline">{{
                              form.shieldingFlowRate
                            }}</span>
                          </el-form-item>
                        </td>
                      </tr>
                      <!--保护气2行-->
                      <tr>
                        <td style="border: none; padding: 0; text-align: left">
                          <span style="font-size: 11.5px; margin-top: 4px"
                            >Shielding&nbsp;保护气2</span
                          >
                        </td>
                        <td style="border: none; padding: 0; text-align: center">
                          <el-form-item
                            prop="SHELDING_GAS2"
                            style="
                              padding: 0 1.5px;
                              flex: 1;
                              margin-bottom: 0;
                              margin-top: 4px;
                            "
                          >
                            <span class="readonly-underline">{{
                              form.shieldingGas2
                            }}</span>
                          </el-form-item>
                        </td>
                        <td style="border: none; padding: 0; text-align: center">
                          <el-form-item
                            prop="SHELDING_MIXTURE2"
                            style="
                              padding: 0 1.5px;
                              flex: 1;
                              margin-bottom: 0;
                              margin-top: 4px;
                            "
                          >
                            <span class="readonly-underline">{{
                              form.shieldingMixture2
                            }}</span>
                          </el-form-item>
                        </td>
                        <td style="border: none; padding: 0; text-align: center">
                          <el-form-item
                            prop="SHELDING_FLOW_RATE2"
                            style="
                              padding: 0 1.5px;
                              flex: 1;
                              margin-bottom: 0;
                              margin-top: 4px;
                            "
                          >
                            <span class="readonly-underline">{{
                              form.shieldingFlowRate2
                            }}</span>
                          </el-form-item>
                        </td>
                      </tr>
                      <!--尾保护气行-->
                      <tr>
                        <td style="border: none; padding: 0; text-align: left">
                          <span style="font-size: 11.5px; margin-top: 4px"
                            >Trailing&nbsp;尾保护气</span
                          >
                        </td>
                        <td style="border: none; padding: 0; text-align: center">
                          <el-form-item
                            prop="trailingGas"
                            style="
                              padding: 0 1.5px;
                              flex: 1;
                              margin-bottom: 0;
                              margin-top: 4px;
                            "
                          >
                            <span class="readonly-underline">{{ form.trailingGas }}</span>
                          </el-form-item>
                        </td>
                        <td style="border: none; padding: 0; text-align: center">
                          <el-form-item
                            prop="trailingMixture"
                            style="
                              padding: 0 1.5px;
                              flex: 1;
                              margin-bottom: 0;
                              margin-top: 4px;
                            "
                          >
                            <span class="readonly-underline">{{
                              form.trailingMixture
                            }}</span>
                          </el-form-item>
                        </td>
                        <td style="border: none; padding: 0; text-align: center">
                          <el-form-item
                            prop="trailingFlowRate"
                            style="
                              padding: 0 1.5px;
                              flex: 1;
                              margin-bottom: 0;
                              margin-top: 4px;
                            "
                          >
                            <span class="readonly-underline">{{
                              form.trailingFlowRate
                            }}</span>
                          </el-form-item>
                        </td>
                      </tr>
                      <!--背保护气行-->
                      <tr>
                        <td style="border: none; padding: 0; text-align: left">
                          <span style="font-size: 11.5px; margin-top: 4px"
                            >Backing&nbsp;背保护气</span
                          >
                        </td>
                        <td style="border: none; padding: 0; text-align: center">
                          <el-form-item
                            prop="backingGas"
                            style="
                              padding: 0 1.5px;
                              flex: 1;
                              margin-bottom: 0;
                              margin-top: 4px;
                            "
                          >
                            <span class="readonly-underline">{{ form.backingGas }}</span>
                          </el-form-item>
                        </td>
                        <td style="border: none; padding: 0; text-align: center">
                          <el-form-item
                            prop="backingMixture"
                            style="
                              padding: 0 1.5px;
                              flex: 1;
                              margin-bottom: 0;
                              margin-top: 4px;
                            "
                          >
                            <span class="readonly-underline">{{
                              form.backingMixture
                            }}</span>
                          </el-form-item>
                        </td>
                        <td style="border: none; padding: 0; text-align: center">
                          <el-form-item
                            prop="backingFlowRate"
                            style="
                              padding: 0 1.5px;
                              flex: 1;
                              margin-bottom: 0;
                              margin-top: 4px;
                            "
                          >
                            <span class="readonly-underline">{{
                              form.backingFlowRate
                            }}</span>
                          </el-form-item>
                        </td>
                      </tr>
                      <!--其他气行-->
                      <tr>
                        <td style="border: none; padding: 0; text-align: left">
                          <span style="font-size: 11.5px; margin-top: 4px"
                            >其他&nbsp;Other</span
                          >
                        </td>
                        <td style="border: none; padding: 0; text-align: center">
                          <el-form-item
                            prop="otherGas"
                            style="
                              padding: 0 1.5px;
                              flex: 1;
                              margin-bottom: 0;
                              margin-top: 4px;
                            "
                          >
                            <span class="readonly-underline">{{ form.otherGas }}</span>
                          </el-form-item>
                        </td>
                        <td style="border: none; padding: 0; text-align: center">
                          <el-form-item
                            prop="otherMixture"
                            style="
                              padding: 0 1.5px;
                              flex: 1;
                              margin-bottom: 0;
                              margin-top: 4px;
                            "
                          >
                            <span class="readonly-underline">{{
                              form.otherMixture
                            }}</span>
                          </el-form-item>
                        </td>
                        <td style="border: none; padding: 0; text-align: center">
                          <el-form-item
                            prop="otherFlowRate"
                            style="
                              padding: 0 1.5px;
                              flex: 1;
                              margin-bottom: 0;
                              margin-top: 4px;
                            "
                          >
                            <span class="readonly-underline">{{
                              form.otherFlowRate
                            }}</span>
                          </el-form-item>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </td>
            </tr>
            <tr>
              <td colspan="10" class="border-cell">
                <div
                  style="
                    font-family: Arial, sans-serif;
                    font-weight: bold;
                    text-align: center;
                    font-size: 12px;
                  "
                >
                  ELECTRICAL CHARACTERISTICS (QW-409) 电特性
                </div>
              </td>
            </tr>
            <tr>
              <td
                class="border-cell"
                rowspan="2"
                style="font-size: 12px; text-align: center"
              >
                Weld<br />Pass(es)<br />焊道
              </td>
              <td
                class="border-cell"
                rowspan="2"
                style="font-size: 12px; text-align: center"
              >
                Process<br />焊接方法
              </td>
              <td
                class="border-cell"
                rowspan="2"
                style="font-size: 12px; text-align: center"
              >
                Types<br />机动化程度
              </td>
              <td
                class="border-cell"
                colspan="2"
                style="font-size: 12px; text-align: center"
              >
                Filler Metal<br />填充金属
              </td>
              <td
                class="border-cell"
                rowspan="2"
                style="font-size: 12px; text-align: center"
              >
                Current type<br />and Polarity<br />电流类型<br />和极性
              </td>
              <td
                class="border-cell"
                rowspan="2"
                style="font-size: 12px; text-align: center"
              >
                Amps<br />Range<br />电流范围(A)
              </td>
              <td
                class="border-cell"
                rowspan="2"
                style="font-size: 12px; text-align: center"
              >
                Volts<br />Range<br />电压范围(V)
              </td>
              <td
                class="border-cell"
                rowspan="2"
                style="font-size: 12px; text-align: center"
              >
                Travel Speed<br />Range<br />焊接速度<br />(mm/min)
              </td>
              <td
                class="border-cell"
                rowspan="2"
                style="font-size: 12px; text-align: center"
              >
                Other 其他<br />(e.g., Remarks, Comments, Hot Wire Addition, Technique,
                Process Torch Angle, etc. 如说明、热丝、技巧、焊炬角度等)
              </td>
            </tr>
            <tr>
              <td class="border-cell" style="font-size: 12px; text-align: center">
                Classification<br />牌号
              </td>
              <td class="border-cell" style="font-size: 12px; text-align: center">
                Diameter<br />直径
              </td>
            </tr>
            <template v-for="(item, index) in form.dataSource" :key="index">
              <tr>
                <td class="border-cell">
                  <el-form-item prop="weldPass" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ item.weldPass }}</span>
                  </el-form-item>
                </td>
                <td class="border-cell">
                  <el-form-item prop="detailProcess" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ item.detailProcess }}</span>
                  </el-form-item>
                </td>
                <td class="border-cell">
                  <el-form-item
                    prop="types"
                    style="margin-bottom: 0; flex: 1"
                  >
                    <span class="readonly-underline">{{ item.types }}</span>
                  </el-form-item>
                </td>
                <td class="border-cell">
                  <el-form-item
                    prop="detailClassification"
                    style="margin-bottom: 0; flex: 1"
                  >
                    <span class="readonly-underline">{{
                      item.detailClassification
                    }}</span>
                  </el-form-item>
                </td>
                <td class="border-cell">
                  <el-form-item prop="detailDiameter" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ item.detailDiameter }}</span>
                  </el-form-item>
                </td>
                <td class="border-cell">
                  <el-form-item
                    prop="detailCurrentType"
                    style="margin-bottom: 0; flex: 1"
                  >
                    <span class="readonly-underline">{{ item.detailCurrentType }}</span>
                  </el-form-item>
                </td>
                <td class="border-cell">
                  <el-form-item prop="detailAmpsRange" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ item.detailAmpsRange }}</span>
                  </el-form-item>
                </td>
                <td class="border-cell">
                  <el-form-item prop="detailVoltsRange" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ item.detailVoltsRange }}</span>
                  </el-form-item>
                </td>
                <td class="border-cell">
                  <el-form-item
                    prop="detailTravelSpeedRange"
                    style="margin-bottom: 0; flex: 1"
                  >
                    <span class="readonly-underline">{{
                      item.detailTravelSpeedRange
                    }}</span>
                  </el-form-item>
                </td>
                <td class="border-cell">
                  <el-form-item
                    prop="detailOtherRemark"
                    style="margin-bottom: 0; flex: 1"
                  >
                    <span class="readonly-underline">{{ item.detailOtherRemark }}</span>
                  </el-form-item>
                </td>
              </tr>
            </template>
            <tr>
              <td class="border-cell" colspan="10" style="font-size: 12px">
                (Amps and volts, or power or energy range, should be recorded foreach
                electrode size, position, and thickness, etc.)<br />（电流、电压和功率或能量范围宜按每种电极尺寸、位置和厚度等分别记录）
                <div style="display: flex">
                  <div style="width: 50%; display: flex; font-size: 12px">
                    Pulsing Current 脉冲电流
                    <el-form-item prop="pulsingCurrent" style="margin-bottom: 0; flex: 1">
                      <span class="readonly-underline">{{ form.pulsingCurrent }}</span>
                    </el-form-item>
                  </div>
                  <div style="width: 50%; display: flex; font-size: 12px">
                    Heat Input (max.) 最大热输入
                    <el-form-item prop="heatInputMax" style="margin-bottom: 0; flex: 1">
                      <span class="readonly-underline">{{ form.heatInputMax }}</span>
                    </el-form-item>
                  </div>
                </div>
                <div style="display: flex">
                  Tungsten Electrode Size and Type钨极尺寸和类型
                  <el-form-item prop="TUNGSTEN" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.tungstenType }}</span>
                  </el-form-item>
                </div>
                <div style="display: flex">
                  <div style="width: 50%"></div>
                  <div style="width: 50%; text-align: left; font-size: 10px">
                    (Pure Tungsten, 2% Cerium, etc.纯钨极，2%铈钨，等)
                  </div>
                </div>
                <div style="display: flex">
                  Mode of Metal Transfer for GMAW（FCAW）金属过渡方式
                  <el-form-item
                    prop="modeOfMetalTransfer"
                    style="margin-bottom: 0; flex: 1"
                  >
                    <span class="readonly-underline">{{ form.modeOfMetalTransfer }}</span>
                  </el-form-item>
                </div>
                <div style="display: flex">
                  <div style="width: 50%"></div>
                  <div style="width: 50%; text-align: left; font-size: 10px">
                    (Spray arc, short circuiting arc, etc.喷射过渡，短路过渡，等)
                  </div>
                </div>
                <div style="display: flex">
                  Electrode Wire feed speed range送丝速度范围
                  <el-form-item
                    prop="electrodeWireSpeed"
                    style="margin-bottom: 0; flex: 1"
                  >
                    <span class="readonly-underline">{{ form.electrodeWireSpeed }}</span>
                  </el-form-item>
                </div>
                <div style="display: flex">
                  Other 其他
                  <el-form-item prop="otherElectrical" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.otherElectrical }}</span>
                  </el-form-item>
                </div>
              </td>
            </tr>
            <tr>
              <td class="border-cell" colspan="10" style="font-size: 12px">
                <div style="font-weight: bold; font-size: 12px">
                  TECHNIQUE (QW-410) 操作技术
                </div>
                <div style="display: flex">
                  Orifice or Gas Cup Size喷嘴尺寸
                  <el-form-item prop="orificeSize" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.orificeSize }}</span>
                  </el-form-item>
                </div>
                <div style="display: flex">
                  Initial and Interpass Cleaning (Brushing, Grinding, etc.) 打底或层间清理
                  <el-form-item prop="initialCleaning" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.initialCleaning }}</span>
                  </el-form-item>
                </div>
                <div style="display: flex">
                  Method of Back Gouging背面清理方法
                  <el-form-item
                    prop="backGougingMethod"
                    style="margin-bottom: 0; flex: 1"
                  >
                    <span class="readonly-underline">{{ form.backGougingMethod }}</span>
                  </el-form-item>
                </div>
                <div style="display: flex">
                  Oscillation摆动方式
                  <el-form-item prop="oscillation" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.oscillation }}</span>
                  </el-form-item>
                </div>
                <div style="display: flex">
                  Contact Tube to Work Distance导电嘴至工件距离
                  <el-form-item
                    prop="contactTubeToWorkDistance"
                    style="margin-bottom: 0; flex: 1"
                  >
                    <span class="readonly-underline">{{
                      form.contactTubeToWorkDistance
                    }}</span>
                  </el-form-item>
                </div>
                <div style="display: flex">
                  Multiple or Single Pass (per side) 多道焊或单道焊(每侧)
                  <el-form-item
                    prop="multipleOrSinglePass"
                    style="margin-bottom: 0; flex: 1"
                  >
                    <span class="readonly-underline">{{
                      form.multipleOrSinglePass
                    }}</span>
                  </el-form-item>
                </div>
                <div style="display: flex">
                  Single or Multiple Electrodes多丝焊或单丝焊
                  <el-form-item
                    prop="singleOrMultipleElectrodes"
                    style="margin-bottom: 0; flex: 1"
                  >
                    <span class="readonly-underline">{{
                      form.singleOrMultipleElectrodes
                    }}</span>
                  </el-form-item>
                </div>
                <div style="display: flex">
                  Electrode Spacing 电极间距
                  <el-form-item prop="electrodeSpacing" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.electrodeSpacing }}</span>
                  </el-form-item>
                </div>
                <div style="display: flex">
                  peening 有无锤击
                  <el-form-item prop="peening" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.peening }}</span>
                  </el-form-item>
                </div>
                <div style="display: flex" v-if="selectedType === '美标管板焊'">
                  Tube expansion prior to welding 焊前胀管
                  <el-form-item prop="tubeWelding" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.tubeWelding }}</span>
                  </el-form-item>
                </div>
                <div style="display: flex">
                  Other 其它
                  <el-form-item prop="otherTechnique" style="margin-bottom: 0; flex: 1">
                    <span class="readonly-underline">{{ form.otherTechnique }}</span>
                  </el-form-item>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </el-form>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from "vue"
import { withApsArrayDefaults } from "./formDefaults.js"
// 用于判断表单是否可params编辑
const disabled = ref(false)
// 用于判断展示哪一个模板
const selectedType = ref("美标手工焊")
import { WPS_G03_post } from "@/api/GYHJZC002/index.js"
import { ElMessage } from "element-plus"
const form = ref({
  // ==================== 基本信息 ====================
  wpsId: "", // WPS ID
  wpsNo: "", // WPS编号
  wpsRev: "", // 修改号
  wpsType: "", // WPS类型
  type: "", // 自动化程度
  weldingMethod: "", // 焊接方法
  pqrNumber: "", // PQR编号

  // 编制和批准信息
  preparedBy: "", // 编制者
  preparedDate: null, // 编制日期
  reviewedBy: "", // 审核者
  reviewedDate: null, // 审核日期
  approvedBy: "", // 批准者
  approvedDate: null, // 批准日期

  // JOINTS 接头设计 (QW-402)
  jointDesign: "", // 接头设计
  rootOpening: "", // 根部间隙
  retainersYn: "", // 成型块 Yes/No
  backingMaterial: "", // 衬垫材料

  // BASE METALS 母材 (QW-403)
  baseMetalPNo1: "", // P-No. 1
  baseMetalGroupNo1: "", // Group No. 1
  baseMetalPNo2: "", // P-No. 2
  baseMetalGroupNo2: "", // Group No. 2
  specificationAndType1: "", // 规范及型号 1
  specificationAndType2: "", // 规范及型号 2
  analysisAndMech1: "", // 化学分析及机械性能 1
  analysisAndMech2: "", // 化学分析及机械性能 2
  baseMetalGroove: "", // 对接接头母材厚度范围
  fillet: "", // 角接头厚度范围
  maxPassThickness: "", // 最大焊道厚度
  otherBaseMetal: "", // 其他母材

  // FILLER METALS 填充金属 (QW-404)
  fillerMetals: [
    {
      name: "Spec. No. (SFA)",
      value1: "",
      value2: "",
      value3: "",
    },
    {
      name: "AWS No. (Class)",
      value1: "",
      value2: "",
      value3: "",
    },
    {
      name: "F-No.",
      value1: "",
      value2: "",
      value3: "",
    },
    {
      name: "A-No.",
      value1: "",
      value2: "",
      value3: "",
    },
    {
      name: "Size of Filler Metals 填充金属尺寸",
      value1: "",
      value2: "",
      value3: "",
    },
    {
      name: "Filler Metal Product Form 填充金属产品形式",
      value1: "",
      value2: "",
      value3: "",
    },
    {
      name: "Supplemental Filler Metal 附加填充金属",
      value1: "",
      value2: "",
      value3: "",
    },
    {
      name: "Weld Metal 接头金属",
      value1: "",
      value2: "",
      value3: "",
    },
    {
      name: "Deposited Thickness 熔敷厚度",
      value1: "",
      value2: "",
      value3: "",
    },
    {
      name: "Groove 坡口接头",
      value1: "",
      value2: "",
      value3: "",
    },
    {
      name: "Fillet 角接头",
      value1: "",
      value2: "",
      value3: "",
    },
    {
      name: "Electrode-Flux (Class) 焊丝-焊剂（分类号）",
      value1: "",
      value2: "",
      value3: "",
    },
    {
      name: "Flux Type 焊剂类型",
      value1: "",
      value2: "",
      value3: "",
    },
    {
      name: "Flux Trade Name 焊剂商标名称",
      value1: "",
      value2: "",
      value3: "",
    },
    {
      name: "Consumable Insert 可熔化嵌条",
      value1: "",
      value2: "",
      value3: "",
    },
  ],

  // POSITIONS 焊接位置 (QW-405)
  weldPositionGroove: "", // 对接接头位置
  weldingProgression: "", // 焊接方向
  weldPositionFillet: "", // 角接头位置
  otherPosition: "", // 其他位置

  // POST WELD HEAT TREATMENT 焊后热处理 (QW-407)
  pwhtTempRange: "", // 温度范围
  pwhtTimeRange: "", // 保温时间范围
  otherPwht: "", // 其他PWHT

  // PREHEAT 预热 (QW-406)
  preheatTempMin: "", // 最小预热温度
  interpassTempMax: "", // 最大层间温度
  preheatMaintenanceMethod: "", // 预热保持方式
  otherPreheat: "", // 其他预热

  // GAS 气体保护 (QW-408)
  shieldingGas: "", // 保护气
  shieldingMixture: "", // 保护气混合比
  shieldingFlowRate: "", // 保护气流量
  shieldingGas2: "", // 保护气2
  shieldingMixture2: "", // 保护气2混合比
  shieldingFlowRate2: "", // 保护气2流量
  trailingGas: "", // 尾保护气
  trailingMixture: "", // 尾保护气混合比
  trailingFlowRate: "", // 尾保护气流量
  backingGas: "", // 背保护气
  backingMixture: "", // 背保护气混合比
  backingFlowRate: "", // 背保护气流量
  otherGas: "", // 其他气体
  otherMixture: "", // 其他气体混合比
  otherFlowRate: "", // 其他气体流量

  // ELECTRICAL CHARACTERISTICS 电特性 (QW-409)
  dataSource: [
    {
      weldPass: "", // 焊道/焊层
      detailProcess: "", // 焊接方法
      types: "", // 机动化程度
      detailClassification: "", // 焊材分类
      detailDiameter: "", // 直径
      detailCurrentType: "", // 电流类型
      detailAmpsRange: "", // 电流范围
      detailVoltsRange: "", // 电压范围
      detailTravelSpeedRange: "", // 焊接速度范围
      detailOtherRemark: "", // 其他备注
    },
    {
      weldPass: "", // 焊道/焊层
      detailProcess: "", // 焊接方法
      types: "", // 机动化程度
      detailClassification: "", // 焊材分类
      detailDiameter: "", // 直径
      detailCurrentType: "", // 电流类型
      detailAmpsRange: "", // 电流范围
      detailVoltsRange: "", // 电压范围
      detailTravelSpeedRange: "", // 焊接速度范围
      detailOtherRemark: "", // 其他备注
    },
    {
      weldPass: "", // 焊道/焊层
      detailProcess: "", // 焊接方法
      types: "", // 机动化程度
      detailClassification: "", // 焊材分类
      detailDiameter: "", // 直径
      detailCurrentType: "", // 电流类型
      detailAmpsRange: "", // 电流范围
      detailVoltsRange: "", // 电压范围
      detailTravelSpeedRange: "", // 焊接速度范围
      detailOtherRemark: "", // 其他备注
    },
  ],
  heatInputMax: "", // 最大热输入
  tungstenType: "", // 钨极类型和尺寸
  pulsingCurrent: "", // 脉冲电流
  modeOfMetalTransfer: "", // 熔滴过渡形式
  electrodeWireSpeed: "", // 送丝速度
  otherElectrical: "", // 其他电特性

  // TECHNIQUE 操作技术 (QW-410)
  stringOrWeave: "", // 摆动焊或不摆动焊
  orificeSize: "", // 喷嘴尺寸
  initialCleaning: "", // 初始清理
  backGougingMethod: "", // 背面清根方法
  oscillation: "", // 摆动参数
  contactTubeToWorkDistance: "", // 导电嘴至工件距离
  multipleOrSinglePass: "", // 单道或多道焊
  singleOrMultipleElectrodes: "", // 单丝或多丝焊
  electrodeSpacing: "", // 电极间距
  peening: "", // 锤击
  otherTechnique: "", // 其他技术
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
    form.value = withApsArrayDefaults({
      ...form.value,
      ...(value || {}),
    })
  },
  { immediate: true, deep: true },
)
/**
 * 供父组件调用的方法
 * @params formValue 父组件传参
 * @abstract editble 是否可编辑对应本界面disabled
 */
const showFun = (formValue, editble) => {
  console.log("父组件传参", formValue)
  if (formValue.selectedType) {
    selectedType.value = formValue.selectedType
  } else {
    selectedType.value = formValue.wpsType
  }
  console.log("展示模板类型", selectedType.value, editble)
  if (editble) {
    form.value = withApsArrayDefaults(formValue)
  } else {
    form.value = {
      // ==================== 基本信息 ====================
      wpsId: "", // WPS ID
      wpsNo: "", // WPS编号
      wpsRev: "", // 修改号
      wpsType: selectedType.value, // WPS类型
      type: "", // 自动化程度
      weldingMethod: "", // 焊接方法
      pqrNumber: "", // PQR编号

      // 编制和批准信息
      preparedBy: "", // 编制者
      preparedDate: null, // 编制日期
      reviewedBy: "", // 审核者
      reviewedDate: null, // 审核日期
      approvedBy: "", // 批准者
      approvedDate: null, // 批准日期

      // JOINTS 接头设计 (QW-402)
      jointDesign: "", // 接头设计
      rootOpening: "", // 根部间隙
      retainersYn: "", // 成型块 Yes/No
      backingMaterial: "", // 衬垫材料

      // BASE METALS 母材 (QW-403)
      baseMetalPNo1: "", // P-No. 1
      baseMetalGroupNo1: "", // Group No. 1
      baseMetalPNo2: "", // P-No. 2
      baseMetalGroupNo2: "", // Group No. 2
      specificationAndType1: "", // 规范及型号 1
      specificationAndType2: "", // 规范及型号 2
      analysisAndMech1: "", // 化学分析及机械性能 1
      analysisAndMech2: "", // 化学分析及机械性能 2
      baseMetalGroove: "", // 对接接头母材厚度范围
      fillet: "", // 角接头厚度范围
      maxPassThickness: "", // 最大焊道厚度
      otherBaseMetal: "", // 其他母材

      // FILLER METALS 填充金属 (QW-404)
      fillerMetals: [
        {
          name: "Spec. No. (SFA)",
          value1: "",
          value2: "",
          value3: "",
        },
        {
          name: "AWS No. (Class)",
          value1: "",
          value2: "",
          value3: "",
        },
        {
          name: "F-No.",
          value1: "",
          value2: "",
          value3: "",
        },
        {
          name: "A-No.",
          value1: "",
          value2: "",
          value3: "",
        },
        {
          name: "Size of Filler Metals 填充金属尺寸",
          value1: "",
          value2: "",
          value3: "",
        },
        {
          name: "Filler Metal Product Form 填充金属产品形式",
          value1: "",
          value2: "",
          value3: "",
        },
        {
          name: "Supplemental Filler Metal 附加填充金属",
          value1: "",
          value2: "",
          value3: "",
        },
        {
          name: "Weld Metal 接头金属",
          value1: "",
          value2: "",
          value3: "",
        },
        {
          name: "Deposited Thickness 熔敷厚度",
          value1: "",
          value2: "",
          value3: "",
        },
        {
          name: "Groove 坡口接头",
          value1: "",
          value2: "",
          value3: "",
        },
        {
          name: "Fillet 角接头",
          value1: "",
          value2: "",
          value3: "",
        },
        {
          name: "Electrode-Flux (Class) 焊丝-焊剂（分类号）",
          value1: "",
          value2: "",
          value3: "",
        },
        {
          name: "Flux Type 焊剂类型",
          value1: "",
          value2: "",
          value3: "",
        },
        {
          name: "Flux Trade Name 焊剂商标名称",
          value1: "",
          value2: "",
          value3: "",
        },
        {
          name: "Consumable Insert 可熔化嵌条",
          value1: "",
          value2: "",
          value3: "",
        },
      ],

      // POSITIONS 焊接位置 (QW-405)
      weldPositionGroove: "", // 对接接头位置
      weldingProgression: "", // 焊接方向
      weldPositionFillet: "", // 角接头位置
      otherPosition: "", // 其他位置

      // POST WELD HEAT TREATMENT 焊后热处理 (QW-407)
      pwhtTempRange: "", // 温度范围
      pwhtTimeRange: "", // 保温时间范围
      otherPwht: "", // 其他PWHT

      // PREHEAT 预热 (QW-406)
      preheatTempMin: "", // 最小预热温度
      interpassTempMax: "", // 最大层间温度
      preheatMaintenanceMethod: "", // 预热保持方式
      otherPreheat: "", // 其他预热

      // GAS 气体保护 (QW-408)
      shieldingGas: "", // 保护气
      shieldingMixture: "", // 保护气混合比
      shieldingFlowRate: "", // 保护气流量
      shieldingGas2: "", // 保护气2
      shieldingMixture2: "", // 保护气2混合比
      shieldingFlowRate2: "", // 保护气2流量
      trailingGas: "", // 尾保护气
      trailingMixture: "", // 尾保护气混合比
      trailingFlowRate: "", // 尾保护气流量
      backingGas: "", // 背保护气
      backingMixture: "", // 背保护气混合比
      backingFlowRate: "", // 背保护气流量
      otherGas: "", // 其他气体
      otherMixture: "", // 其他气体混合比
      otherFlowRate: "", // 其他气体流量

      // ELECTRICAL CHARACTERISTICS 电特性 (QW-409)
      dataSource: [
        {
          weldPass: "", // 焊道/焊层
          detailProcess: "", // 焊接方法
          types: "", // 机动化程度
          detailClassification: "", // 焊材分类
          detailDiameter: "", // 直径
          detailCurrentType: "", // 电流类型
          detailAmpsRange: "", // 电流范围
          detailVoltsRange: "", // 电压范围
          detailTravelSpeedRange: "", // 焊接速度范围
          detailOtherRemark: "", // 其他备注
        },
        {
          weldPass: "", // 焊道/焊层
          detailProcess: "", // 焊接方法
          types: "", // 机动化程度
          detailClassification: "", // 焊材分类
          detailDiameter: "", // 直径
          detailCurrentType: "", // 电流类型
          detailAmpsRange: "", // 电流范围
          detailVoltsRange: "", // 电压范围
          detailTravelSpeedRange: "", // 焊接速度范围
          detailOtherRemark: "", // 其他备注
        },
        {
          weldPass: "", // 焊道/焊层
          detailProcess: "", // 焊接方法
          types: "", // 机动化程度
          detailClassification: "", // 焊材分类
          detailDiameter: "", // 直径
          detailCurrentType: "", // 电流类型
          detailAmpsRange: "", // 电流范围
          detailVoltsRange: "", // 电压范围
          detailTravelSpeedRange: "", // 焊接速度范围
          detailOtherRemark: "", // 其他备注
        },
      ],
      heatInputMax: "", // 最大热输入
      tungstenType: "", // 钨极类型和尺寸
      pulsingCurrent: "", // 脉冲电流
      modeOfMetalTransfer: "", // 熔滴过渡形式
      electrodeWireSpeed: "", // 送丝速度
      otherElectrical: "", // 其他电特性

      // TECHNIQUE 操作技术 (QW-410)
      stringOrWeave: "", // 摆动焊或不摆动焊
      orificeSize: "", // 喷嘴尺寸
      initialCleaning: "", // 初始清理
      backGougingMethod: "", // 背面清根方法
      oscillation: "", // 摆动参数
      contactTubeToWorkDistance: "", // 导电嘴至工件距离
      multipleOrSinglePass: "", // 单道或多道焊
      singleOrMultipleElectrodes: "", // 单丝或多丝焊
      electrodeSpacing: "", // 电极间距
      peening: "", // 锤击
      otherTechnique: "", // 其他技术
    }
  }

  disabled.value = !editble
}
const emits = defineEmits(["savafun"])
/**
 * 供父组件调用的方法，保存界面数据
 */
const saveWpsForm = () => {
  console.log("来呀，开始保存数据啦", form.value)
  sava()
}
/*保存数据*/
const sava = async () => {
  const data = {
    ...form.value,
  }
  console.log("转换后的数据", data)
  const res = await WPS_G03_post(data)
  if (res.code === 200) {
    ElMessage.success(res.data)
    emits("savafun", res.data)
    form.value.wpsId = res.msg
  }
}
/**
 * 供父组件调用的方法，调用本地打印机打印
 */
const printWpsForm = () => {
  // 获取打印区域
  const printArea = document.getElementById("wps-area")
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

  // 处理图片 - 确保图片使用完整URL并能在打印时显示
  const images = printContent.querySelectorAll("img")
  images.forEach(img => {
    const src = img.getAttribute("src")
    if (src && !src.startsWith("http") && !src.startsWith("data:")) {
      // 如果是相对路径，转换为完整URL
      const baseUrl = window.location.origin
      img.setAttribute("src", baseUrl + src)
    }
    // 确保图片在打印时显示
    img.style.maxWidth = "100%"
    img.style.height = "auto"
    img.style.pageBreakInside = "avoid"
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
      <title>${form.value.wpsNo || "WPS表单"}</title>
      <style>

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
}

/* 隐藏滚动条（Webkit浏览器：Chrome, Safari, Edge） */
.wps-area::-webkit-scrollbar {
  width: 0;
  background: transparent;
}

/* 隐藏滚动条（Firefox） */
.wps-area {
  scrollbar-width: none;
}

/* 关键：强制子元素继承宽度 */
.wps-area > div {
  width: 100%;
  flex: 1;
}

@media print {
  .wps-area {
    margin: 0;
    box-shadow: none;
    padding: 0;
    overflow-y: visible;
  }

  .wps-area > div {
    width: 100%;
  }
}

.wps-table {
  border-collapse: collapse;
  width: 100%;
}

.wps-table .border-cell {
  border: 1px solid black;
  padding: 2px;
}

.wps-table .inner-table {
  width: 100%;
  border: none;
  border-collapse: collapse;
}

.wps-table .inner-cell {
  border: none;
  padding: 0;
}

.wps-table .title-text {
  font-family: Arial, sans-serif;
  font-size: larger;
  font-weight: bold;
  text-align: center;
}

.wps-table .company-info {
  display: flex;
  align-items: center;
  width: 100%;
}

.wps-table .company-info .label {
  white-space: nowrap;
  flex-shrink: 0;
  font-size: 12px;
  line-height: 20px;
}

.wps-table .company-info .company-name {
  flex: 1;
  text-decoration: underline;
  white-space: nowrap;
  font-size: 12px;
  line-height: 20px;
}

/* 统一所有输入控件样式 - 20px */
.wps-table .el-input .el-input__wrapper {
  padding: 0 4px;
  height: 20px;
  min-height: 20px;
  background-color: transparent;
  box-shadow: none;
  border-radius: 0;
}

.wps-table .el-input .el-input__wrapper .el-input__inner {
  height: 20px;
  line-height: 20px;
  padding: 0;
  font-size: 11.5px !important;
  color: #333;
  text-align: center;
}

/* 日期选择器样式 - 20px */
.wps-table .el-date-editor {
  width: 100%;
}

.wps-table .el-date-editor .el-input__wrapper {
  padding: 0 4px;
  height: 20px;
  min-height: 20px;
  background-color: transparent;
  box-shadow: none;
  border-radius: 0;
}

.wps-table .el-date-editor .el-input__wrapper .el-input__inner {
  height: 20px;
  line-height: 20px;
  font-size: 11.5px !important;
  padding: 0;
}

/* 隐藏日期图标避免对齐问题 */
.wps-table .el-date-editor .el-input__prefix {
  display: none;
}

.wps-table .el-date-editor .el-input__suffix {
  display: none;
}

/* 关键修复：强制 el-form-item 不产生额外空间 */
.wps-table .el-form-item {
  margin-bottom: 0;
  display: flex;
  align-items: center;
}

/* 隐藏 label 区域 */
.wps-table .el-form-item .el-form-item__label {
  display: none !important;
}

.wps-table .el-form-item .el-form-item__content {
  display: flex;
  align-items: center;
  flex: 1;
  margin-left: 0 !important;
  line-height: 20px;
}

/* 确保表格单元格垂直居中 */
.wps-table td {
  vertical-align: middle;
}

/* 修复日期选择器父容器 */
.wps-table .el-form-item .el-date-editor {
  width: 100%;
}

/* 处理所有内联 span 标签 */
.wps-table span[style*="white-space: nowrap"] {
  line-height: 20px !important;
  height: 20px !important;
  display: inline-block !important;
}

/* Radio 组样式调整 - 20px 版本 */
.square-radio {
  display: flex;
  align-items: center;
}

.square-radio .el-radio {
  margin-right: 12px;
  display: inline-flex;
  align-items: center;
}

.square-radio .el-radio .el-radio__label {
  font-size: 11.5px;
  line-height: 20px;
  padding-left: 4px;
}

.square-radio .el-radio .el-radio__inner {
  width: 14px;
  height: 14px;
  border-radius: 2px;
  position: relative;
}

.square-radio .el-radio .el-radio__inner::after {
  content: "✔";
  width: 10px;
  height: 10px;
  background-color: transparent;
  transform: none;
  left: 2px;
  top: 1px;
  font-size: 11px;
  line-height: 1;
  position: absolute;
  opacity: 0;
}

/* 只有选中时才显示对号 */
.square-radio .el-radio.is-checked .el-radio__inner {
  background-color: #409eff;
  border-color: #409eff;
}

.square-radio .el-radio.is-checked .el-radio__inner::after {
  opacity: 1;
  color: white;
}

/* 强制隐藏 label 的类 */
.no-label-form-item .el-form-item__label {
  display: none !important;
}

.no-label-form-item .el-form-item__content {
  margin-left: 0 !important;
}

/* Radio 组样式 - 确保打印时显示 */
 /* ========== 单选框样式 - 只显示方块加对勾，隐藏圆圈 ========== */
        .el-radio-group {
          display: inline-flex;
          gap: 12px;
          flex-wrap: wrap;
          align-items: center;
        }

        .el-radio {
          display: inline-flex !important;
          align-items: center !important;
          margin-right: 8px !important;
        }

        /* 隐藏原始的圆形 input */
        .el-radio__original {
          display: none !important;
          opacity: 0 !important;
          width: 0 !important;
          height: 0 !important;
          position: absolute !important;
          left: -9999px !important;
        }

        .el-radio__input {
          display: inline-flex !important;
          margin-right: 4px !important;
        }

        /* 方块样式 - 覆盖圆形 */
        .el-radio__inner {
          border: 1px solid #333 !important;
          border-radius: 2px !important;
          width: 14px !important;
          height: 14px !important;
          background-color: #fff !important;
          position: relative !important;
          box-shadow: none !important;
        }

        /* 移除所有圆形相关的伪元素 */
        .el-radio__inner::before,
        .el-radio__inner::after {
          display: none !important;
          content: none !important;
        }

        /* 选中状态 - 背景色变化 */
        .el-radio.is-checked .el-radio__inner {
          background-color: #409eff !important;
          border-color: #409eff !important;
        }

        /* 对勾样式 */
        .el-radio.is-checked .el-radio__inner::after {
          display: block !important;
          content: "✓" !important;
          position: absolute !important;
          top: 50% !important;
          left: 50% !important;
          transform: translate(-50%, -50%) !important;
          font-size: 10px !important;
          font-weight: bold !important;
          color: #fff !important;
          background: transparent !important;
          width: auto !important;
          height: auto !important;
          border: none !important;
          line-height: 1 !important;
        }

        .el-radio__label {
          font-size: 10px;
          color: #000;
        }

.square-radio {
  display: flex;
  align-items: center;
}
.wps-area {
  // 强制所有 flex 容器内的元素垂直居中
  [style*="display: flex"] {
    align-items: center !important;
  }

  // 确保所有 span 标签对齐
  span[style*="white-space: nowrap"] {
    line-height: 20px !important;
    height: 20px !important;
    display: inline-block !important;
  }

  // 强制隐藏 el-form-item 的 label
  .el-form-item {
    margin-bottom: 0 !important;

    .el-form-item__label {
      display: none !important;
    }

    .el-form-item__content {
      margin-left: 0 !important;
    }
  }

  // 修复日期选择器对齐
  .el-date-editor.el-input {
    .el-input__wrapper {
      height: 20px !important;
      min-height: 20px !important;
    }
  }

  // 强制输入框文字大小
  .el-input__inner {
    font-size: 11.5px !important;
  }

  // 强制日期选择器文字大小
  .el-date-editor .el-input__inner {
    font-size: 11.5px !important;
  }

  // 确保包含日期选择器的 div 正确对齐
  div[style*="display: flex"] .el-form-item {
    margin-bottom: 0;
  }
}
      </style>
    </head>
    <body>
      <div class="print-wrapper">
        <div class="print-content">
          ${printContent.outerHTML}
        </div>
      </div>
      <script>
        window.onload = function() {

          setTimeout(function() {
            window.print();
          }, 200);
        }
      <\/script>
    </body>
    </html>
  `)
  printWindow.document.close()

  printWindow.onload = () => {
    printWindow.print()
  }
}

/**
 * 最终导出PDF —— 抛弃 html2pdf
 * 用浏览器打印功能导出，100%还原界面，永不丢文字、永不乱版
 */
const exportToPdf = () => {
  try {
    const origin = document.querySelector(".wps-form")
    if (!origin) {
      ElMessage.error("未找到表单内容")
      return
    }

    // 克隆页面（完全原样）
    const clone = origin.cloneNode(true)

    // 创建一个干净的打印窗口
    const printWindow = window.open("", "_blank", "width=1200,height=800")
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>导出WPS表单</title>
        <style>
          * { margin:0; padding:0; box-sizing:border-box; }
          body { font-family: Arial, SimSun, sans-serif; }
          .wps-form { width: 297mm !important; }

          /* 你的表格样式 1:1 还原 */
          .tg {
            border-collapse: collapse !important;
            border-spacing: 0 !important;
            width: 100% !important;
          }
          .tg td, .tg th {
            border: 1px solid #000 !important;
            font-size: 10.5px !important;
            padding: 4px 3px !important;
            vertical-align: top !important;
          }
          .en-title { font-size: 10px !important; color: #333 !important; }

          /* 打印样式：A4横向 */
          @media print {
            @page { size: A4 landscape; margin: 5mm; }
            body { margin: 0; padding: 0; }
            .tg tr { page-break-inside: avoid; }
          }
        </style>
      </head>
      <body>
        ${clone.outerHTML}
      </body>
      </html>
    `)
    printWindow.document.close()

    // 加载完成后自动打印（导出PDF）
    printWindow.onload = () => {
      printWindow.focus()
      setTimeout(() => {
        printWindow.print()
        printWindow.close()
        ElMessage.success("导出成功！请在打印窗口选择「另存为PDF」")
      }, 300)
    }
  } catch (err) {
    console.error("导出失败", err)
    ElMessage.error("导出失败")
  }
}

function toggleCheckbox(field, value, checked) {
  form.value[field] = checked ? value : ""
}

function getMultiCheckboxValues(field) {
  return String(form.value[field] || "")
    .split(",")
    .map(item => item.trim())
    .filter(Boolean)
}

function isMultiCheckboxChecked(field, value) {
  return getMultiCheckboxValues(field).includes(value)
}

function toggleMultiCheckbox(field, value, checked) {
  const values = getMultiCheckboxValues(field)
  const nextValues = checked
    ? [...new Set([...values, value])]
    : values.filter(item => item !== value)

  form.value[field] = nextValues.join(",")
}

defineExpose({
  showFun,
  saveWpsForm,
  printWpsForm,
  exportToPdf,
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

  // 隐藏滚动条（Webkit浏览器：Chrome, Safari, Edge）
  &::-webkit-scrollbar {
    width: 0;
    background: transparent;
  }

  // 隐藏滚动条（Firefox）
  scrollbar-width: none;

  // 关键：强制子元素继承宽度
  > div {
    width: 100%;
    flex: 1;
  }

  @media print {
    margin: 0;
    box-shadow: none;
    padding: 0;
    overflow-y: visible;

    > div {
      width: 100%;
    }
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
      font-size: 12px;
      line-height: 20px;
    }

    .company-name {
      flex: 1;
      text-decoration: underline;
      white-space: nowrap;
      font-size: 12px;
      line-height: 20px;
    }
  }

  // 统一所有输入控件样式 - 20px
  :deep(.el-input) {
    .el-input__wrapper {
      padding: 0 4px;
      height: 20px;
      min-height: 20px;
      background-color: transparent;
      box-shadow: none;
      border-radius: 0;

      .el-input__inner {
        height: 20px;
        line-height: 20px;
        padding: 0;
        font-size: 11.5px !important;
        color: #333;
        text-align: center;
      }
    }
  }

  // 日期选择器样式 - 20px
  :deep(.el-date-editor) {
    width: 100%;

    .el-input__wrapper {
      padding: 0 4px;
      height: 20px;
      min-height: 20px;
      background-color: transparent;
      box-shadow: none;
      border-radius: 0;

      .el-input__inner {
        height: 20px;
        line-height: 20px;
        font-size: 11.5px !important;
        padding: 0;
      }
    }

    // 隐藏日期图标避免对齐问题
    .el-input__prefix {
      display: none;
    }

    .el-input__suffix {
      display: none;
    }
  }

  // 关键修复：强制 el-form-item 不产生额外空间
  :deep(.el-form-item) {
    margin-bottom: 0;
    display: flex;
    align-items: center;

    // 隐藏 label 区域
    .el-form-item__label {
      display: none !important;
    }

    .el-form-item__content {
      display: flex;
      align-items: center;
      flex: 1;
      margin-left: 0 !important;
      line-height: 20px;
    }
  }

  // 确保表格单元格垂直居中
  td {
    vertical-align: middle;
    color: #000;
  }

  // 修复日期选择器父容器
  .el-form-item .el-date-editor {
    width: 100%;
  }

  // 处理所有内联 span 标签
  span[style*="white-space: nowrap"] {
    line-height: 20px !important;
    height: 20px !important;
    display: inline-block !important;
  }
}

// Radio 组样式调整 - 20px 版本
.square-radio {
  display: flex;
  align-items: center;

  :deep(.el-radio) {
    margin-right: 12px;
    display: inline-flex;
    align-items: center;

    .el-radio__label {
      font-size: 11.5px;
      line-height: 20px;
      padding-left: 4px;
    }

    .el-radio__inner {
      width: 14px;
      height: 14px;
      border-radius: 2px;
      position: relative;

      &::after {
        content: "✔";
        width: 10px;
        height: 10px;
        background-color: transparent;
        transform: none;
        left: 2px;
        top: 1px;
        font-size: 11px;
        line-height: 1;
        position: absolute;
        opacity: 0;
      }
    }

    // 只有选中时才显示对号
    &.is-checked {
      .el-radio__inner {
        background-color: #409eff;
        border-color: #409eff;

        &::after {
          opacity: 1;
          color: white;
        }
      }
    }
  }
}

// 强制隐藏 label 的类
.no-label-form-item {
  .el-form-item__label {
    display: none !important;
  }

  .el-form-item__content {
    margin-left: 0 !important;
  }
}

:deep(.el-checkbox) {
  height: 24px;
  margin-right: 0;
}

:deep(.el-checkbox__label) {
  padding-left: 4px;
  color: #000 !important;
  font-size: 12px;
}

:deep(.el-checkbox .el-checkbox__input.is-checked + .el-checkbox__label) {
  color: #000 !important;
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

<!-- 全局样式，不加 scoped，用于强制覆盖内联样式 -->
<style lang="scss">
.wps-area {
  // 强制所有 flex 容器内的元素垂直居中
  [style*="display: flex"] {
    align-items: center !important;
  }

  // 确保所有 span 标签对齐
  span[style*="white-space: nowrap"] {
    line-height: 20px !important;
    height: 20px !important;
    display: inline-block !important;
  }

  // 强制隐藏 el-form-item 的 label
  .el-form-item {
    margin-bottom: 0 !important;

    .el-form-item__label {
      display: none !important;
    }

    .el-form-item__content {
      margin-left: 0 !important;
    }
  }

  // 修复日期选择器对齐
  .el-date-editor.el-input {
    .el-input__wrapper {
      height: 20px !important;
      min-height: 20px !important;
    }
  }

  // 强制输入框文字大小
  .el-input__inner {
    font-size: 11.5px !important;
  }

  // 强制日期选择器文字大小
  .el-date-editor .el-input__inner {
    font-size: 11.5px !important;
  }

  // 确保包含日期选择器的 div 正确对齐
  div[style*="display: flex"] .el-form-item {
    margin-bottom: 0;
  }
}
</style>
