<template>
  <div style="width: 100%; height: 100%; padding: 0;">
    <el-form ref="wpsGbRef" :model="form" :rules="rules" :disabled="disabled">
      <table class="wps-table" style="width: 100%; height: 100%; border-collapse: collapse;">
        <colgroup>
          <col style="width: 32%;">
          <col style="width: 23%;">
          <col style="width: 22%;">
          <col style="width: 23%;">
        </colgroup>
        <tbody>
        <!--总标题行-->
        <tr>
          <td colspan="4" class="border-cell">
            <div class="title-text">
              WELDING PROCEDURE SPECIFICATION (WPS)<br />
              (See QW-201.1, Section IX, ASME Boiler and Pressure Vessel Code)
            </div>
          </td>
        </tr>
        <!--第一块大区域-->
        <tr>
          <td colspan="4" class="border-cell">
            <table class="inner-table">
              <colgroup>
                <col style="width: 50%;" />
                <col style="width: 50%;" />
              </colgroup>
              <tbody>
              <tr>
                <td colspan="2" class="inner-cell">
                  <div class="company-info" style="font-size: 12px;">
                    <span class="label">Company Name 公司名称&nbsp;&nbsp;</span>
                    <span class="company-name">Suzhou Lmart Energy Equipment Co., Ltd. 苏州利玛特能源装备有限公司</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td></td>
                <td style="display: flex;">
                  <div style="display: flex; font-size: 12px; width: 50%; align-items: center;">
                    <span style="white-space: nowrap;">Prepare by 编制</span>
                    <el-form-item prop="preparedBy" style="margin-bottom: 0; flex: 1;">
                      <el-input
                        placeholder="请输入编制者"
                        v-model="form.preparedBy"
                        style="font-size: 11.5px;"
                        :style="{
                                '--el-input-border-color': 'transparent',
                                border: 'none',
                                borderBottom: '1px solid #333',
                                borderRadius: 0,
                                boxShadow: 'none',
                              }"
                      />
                    </el-form-item>
                  </div>
                  <div style="display: flex; font-size: 12px; width: 50%; align-items: center;">
                    <span style="white-space: nowrap;">Date 日期</span>
                    <el-date-picker
                      v-model="form.preparedDate"
                      type="date"
                      placeholder="选择日期"
                      format="YYYY-MM-DD"
                      value-format="YYYY-MM-DD"
                      style="width: 100%; height: 20px; margin-left: 6px;"
                    />
                  </div>
                </td>
              </tr>
              <tr>
                <td></td>
                <td style="display: flex;">
                  <div style="display: flex; font-size: 12px; width: 50%; align-items: center;">
                    <span style="white-space: nowrap;">Approved by 批准</span>
                    <el-form-item prop="approvedBy" style="margin-bottom: 0; flex: 1;">
                      <el-input
                        placeholder="请输入批准者"
                        v-model="form.approvedBy"
                        style="font-size: 11.5px;"
                        :style="{
                                '--el-input-border-color': 'transparent',
                                border: 'none',
                                borderBottom: '1px solid #333',
                                borderRadius: 0,
                                boxShadow: 'none',
                              }"
                      />
                    </el-form-item>
                  </div>
                  <div style="display: flex; font-size: 12px; width: 50%; align-items: center;">
                    <span style="white-space: nowrap;">Date 日期</span>
                    <el-date-picker
                      v-model="form.approvedDate"
                      type="date"
                      placeholder="选择日期"
                      format="YYYY-MM-DD"
                      value-format="YYYY-MM-DD"
                      style="width: 100%; height: 20px; margin-left: 6px;"
                    />
                  </div>
                </td>
              </tr>
              <tr>
                <td>
                  <div class="company-info" style="font-size: 12px;">
                    <span class="label">Welding Porcedure Specification No. WPS编号</span>
                    <el-form-item prop="wpsNo" style="margin-bottom: 0; flex: 1;">
                      <el-input
                        placeholder="请输入WPS编号"
                        v-model="form.wpsNo"
                        style="font-size: 12px;"
                        :style="{
                                '--el-input-border-color': 'transparent',
                                border: 'none',
                                borderBottom: '1px solid #333',
                                borderRadius: 0,
                                boxShadow: 'none',
                              }"
                      />
                    </el-form-item>
                  </div>
                </td>
                <td>
                  <div class="company-info" style="font-size: 12px;">
                    <span class="label">Supporting PQR No.(s)依赖的PQR编号</span>
                    <el-form-item prop="PQR_NO" style="margin-bottom: 0; flex: 1;">
                      <el-input
                        placeholder="请输入PQR编号"
                        v-model="form.pqrNumber"
                        style="font-size: 12px;"
                        :style="{
                                '--el-input-border-color': 'transparent',
                                border: 'none',
                                borderBottom: '1px solid #333',
                                borderRadius: 0,
                                boxShadow: 'none',
                              }"
                      />
                    </el-form-item>
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="2">
                  <div class="company-info" style="font-size: 12px;">
                    <span class="label">Revision No. 修改号</span>
                    <el-form-item prop="REVISION_NO" style="margin-bottom: 0; flex: 1;">
                      <el-input
                        placeholder="请输入修改号"
                        v-model="form.wpsRev"
                        style="font-size: 12px; width: 150px;"
                        :style="{
                                '--el-input-border-color': 'transparent',
                                border: 'none',
                                borderBottom: '1px solid #333',
                                borderRadius: 0,
                                boxShadow: 'none',
                              }"
                      />
                    </el-form-item>
                  </div>
                </td>
              </tr>
              <tr>
                <td>
                  <div class="company-info" style="font-size: 12px;">
                    <span class="label">Welding Process(es) 焊接方法</span>
                    <el-form-item prop="WELDING_PROCESS" style="margin-bottom: 0; flex: 1;">
                      <el-input
                        placeholder="请输入焊接方法"
                        v-model="form.weldingMethod"
                        style="font-size: 12px;"
                        :style="{
                                '--el-input-border-color': 'transparent',
                                border: 'none',
                                borderBottom: '1px solid #333',
                                borderRadius: 0,
                                boxShadow: 'none',
                              }"
                      />
                    </el-form-item>
                  </div>
                </td>
                <td>
                  <div class="company-info" style="font-size: 12px;">
                    <span class="label">type(s)自动化程度</span>
                    <el-form-item prop="TYPES" style="margin-bottom: 0; flex: 1;">
                      <el-input
                        placeholder="请输入自动化程度"
                        v-model="form.type"
                        style="font-size: 12px;"
                        :style="{
                                '--el-input-border-color': 'transparent',
                                border: 'none',
                                borderBottom: '1px solid #333',
                                borderRadius: 0,
                                boxShadow: 'none',
                              }"
                      />
                    </el-form-item>
                  </div>
                </td>
              </tr>
              <tr>
                <td></td>
                <td>
                  <div style="font-size: 12px; text-align: center;">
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
            <div style="display: flex;">
              <div style="font-weight: bold; width: 50%; font-size: 12px;">JOINTS(QW-402)接头</div>
              <div style="width: 50%; font-size: 11.5px; text-align: center;">Details 细节</div>
            </div>
            <div style="font-size: 12px;" class="company-info">
              Joint Design 接头设计
              <el-form-item prop="jointDesign" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入接头设计"
                  v-model="form.jointDesign"
                  style="font-size: 12px;"
                  :style="{
                        '--el-input-border-color': 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        borderRadius: 0,
                        boxShadow: 'none',
                      }"
                />
              </el-form-item>
            </div>
            <div style="font-size: 12px;" class="company-info">
              Root Spacing 根部间隙
              <el-form-item prop="ROOT_SPACING" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入根部间隙"
                  v-model="form.rootOpening"
                  style="font-size: 12px;"
                  :style="{
                        '--el-input-border-color': 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        borderRadius: 0,
                        boxShadow: 'none',
                      }"
                />
              </el-form-item>
            </div>
            <div style="font-size: 12px;" class="company-info">
              Backing 衬垫
              <el-form-item prop="BACKING" style="margin-left: 8px; flex: 1; margin-bottom: 0;">
                <el-radio-group v-model="form.retainersYnYn" size="small" class="square-radio">
                  <el-radio label="Yes 有">Yes 有</el-radio>
                  <el-radio label="No 无" style="margin-left: 8px;">No 无</el-radio>
                </el-radio-group>
              </el-form-item>
            </div>
            <div style="font-size: 12px;" class="company-info">
              Retainers 成型块
              <el-form-item prop="RETAINERS" style="margin-left: 8px; flex: 1; margin-bottom: 0;">
                <el-radio-group v-model="form.retainersYn" size="small" class="square-radio">
                  <el-radio label="Yes 有">Yes 有</el-radio>
                  <el-radio label="No 无" style="margin-left: 8px;">No 无</el-radio>
                </el-radio-group>
              </el-form-item>
            </div>
            <div style="font-size: 12px;" class="company-info">
              Backing Material 衬垫材料(type 形式)
              <el-form-item prop="backingMaterial" style="margin-bottom: 0;">
                <el-input
                  placeholder="请输入衬垫材料"
                  v-model="form.retainersYnYnMaterial"
                  style="font-size: 12px; width: 160px;"
                  :style="{
                        '--el-input-border-color': 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        borderRadius: 0,
                        boxShadow: 'none',
                      }"
                />
              </el-form-item>
              (refer to both backing and retainers 涉及两面和成型块)
            </div>
            <div>
              <el-form-item prop="MATERIAL_TYPE" style="margin-left: 8px; flex: 1; margin-bottom: 0;">
                <el-radio-group v-model="form.baseMetalPNo1" size="small" class="square-radio">
                  <el-radio label="Metal">Metal 金属</el-radio>
                  <el-radio label="Non-fusing" style="margin-left: 8px;">Non-fusing Metal 非熔化金属</el-radio>
                  <el-radio label="Non-metallic" style="margin-left: 8px;">Non-metallic 非金属</el-radio>
                  <el-radio label="Other" style="margin-left: 8px;">Other 其他</el-radio>
                </el-radio-group>
              </el-form-item>
            </div>
            <div style="font-family: Arial, sans-serif; font-size: 12px;">
              Sketches, Production Drawings, Weld Symbols or Written Description
              should show the kegeneral arrangement <br /> of the parts to be welded.
              Where applicable, the root spacing and the details of weld groove
              may be specified.
            </div>
            <div style="font-size: 12px;">
              焊接应按照简图、施工图、焊接符号或文字说明要求执行。适用时可指定根部间距和焊接坡口的细节图。
            </div>
            <div style="font-family: Arial, sans-serif; font-size: 12px;">
              Sketches may be attached to illustrate joint design, weld layers and bead sequence
            </div>
            <div style="font-family: Arial, sans-serif; font-size: 12px;">
              (e.g., for notch toughness procedures, for multiple process
              procedures etc.)
            </div>
            <div style="font-size: 12px;">
              可附简图说明接头设计、焊接层数和焊道顺序（例如对于有缺口韧性要求的焊接工艺等）
            </div>
            <div style="font-size: 12px;" class="company-info">
              The Depth of The Weld Groove坡口深度
              <el-form-item prop="GROOVE" style="margin-bottom: 0;">
                <el-input
                  placeholder="请输入"
                  v-model="form.baseMetalGroove"
                  style="font-size: 12px; width: 120px;"
                  :style="{
                        '--el-input-border-color': 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        borderRadius: 0,
                        boxShadow: 'none',
                      }"
                />
              </el-form-item>
              The Preparation Angle of The Weld Groove预制坡口角度
              <el-form-item prop="fillet" style="margin-bottom: 0;">
                <el-input
                  placeholder="请输入"
                  v-model="form.fillet"
                  style="font-size: 12px; width: 120px;"
                  :style="{
                        '--el-input-border-color': 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        borderRadius: 0,
                        boxShadow: 'none',
                      }"
                />
              </el-form-item>
            </div>

            <div  style="font-size: 12px;" class="company-info">
              The Groove Type 坡口类型
              <el-form-item prop="GROOVE" style="margin-bottom: 0;">
                <el-input
                  placeholder="请输入"
                  v-model="form.baseMetalGroove"
                  style="font-size: 12px; width: 120px;"
                  :style="{
                        '--el-input-border-color': 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        borderRadius: 0,
                        boxShadow: 'none',
                      }"
                />
              </el-form-item>
              The Width of The Ligament 孔桥尺寸
              <el-form-item prop="fillet" style="margin-bottom: 0;">
                <el-input
                  placeholder="请输入"
                  v-model="form.fillet"
                  style="font-size: 12px; width: 120px;"
                  :style="{
                        '--el-input-border-color': 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        borderRadius: 0,
                        boxShadow: 'none',
                      }"
                />
              </el-form-item>
            </div>
          </td>
        </tr>

        <!--BASE METALS (QW-403) 母材区域-->
        <tr>
          <td colspan="4" class="border-cell">
            <div style="font-size: 12px; font-weight: bold;">*BASE METALS (QW-403) 母材</div>
            <div style="font-size: 12px; display: flex;" class="company-info">
              P No. 材料类号
              <el-form-item prop="P_NO" style="margin-bottom: 0;">
                <el-input
                  placeholder="请输入"
                  v-model="form.baseMetalPNo1"
                  style="font-size: 12px; width: 70px;"
                  :style="{
                        '--el-input-border-color': 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        borderRadius: 0,
                        boxShadow: 'none',
                      }"
                />
              </el-form-item>
              &nbsp;&nbsp;Group No. 组号
              <el-form-item prop="GROUP_NO" style="margin-bottom: 0;">
                <el-input
                  placeholder="请输入"
                  v-model="form.baseMetalGroupNo1"
                  style="font-size: 12px; width: 70px;"
                  :style="{
                        '--el-input-border-color': 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        borderRadius: 0,
                        boxShadow: 'none',
                      }"
                />
              </el-form-item>
              &nbsp;&nbsp;to 与 P No. 材料类号
              <el-form-item prop="P_NO2" style="margin-bottom: 0;">
                <el-input
                  placeholder="请输入"
                  v-model="form.baseMetalPNo12"
                  style="font-size: 12px; width: 70px;"
                  :style="{
                        '--el-input-border-color': 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        borderRadius: 0,
                        boxShadow: 'none',
                      }"
                />
              </el-form-item>
              &nbsp;&nbsp;Group No. 组号
              <el-form-item prop="GROUP_NO2" style="margin-bottom: 0;">
                <el-input
                  placeholder="请输入"
                  v-model="form.baseMetalGroupNo2"
                  style="font-size: 12px; width: 70px;"
                  :style="{
                        '--el-input-border-color': 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        borderRadius: 0,
                        boxShadow: 'none',
                      }"
                />
              </el-form-item>
              &nbsp;&nbsp;相焊 OR 或
            </div>
            <div style="font-size: 12px;" class="company-info">
              Specification and type, grade, or UNS Number 钢号和等级或UNS号为&nbsp;
              <el-form-item prop="UNS1" style="margin-bottom: 0;">
                <el-input
                  placeholder="请输入"
                  v-model="form.specificationAndType1"
                  style="font-size: 12px; width: 120px;"
                  :style="{
                        '--el-input-border-color': 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        borderRadius: 0,
                        boxShadow: 'none',
                      }"
                />
              </el-form-item>
              &nbsp;to 与
            </div>
            <div style="font-size: 12px;" class="company-info">
              Specification and type, grade, or UNS Number 钢号和等级或UNS号为&nbsp;
              <el-form-item prop="UNS2" style="margin-bottom: 0;">
                <el-input
                  placeholder="请输入"
                  v-model="form.specificationAndType2"
                  style="font-size: 12px; width: 120px;"
                  :style="{
                        '--el-input-border-color': 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        borderRadius: 0,
                        boxShadow: 'none',
                      }"
                />
              </el-form-item>
              &nbsp;相焊 OR或
            </div>
            <div style="font-size: 12px;" class="company-info">
              Chem. Analysis and Mech. Prop. 化学成分和力学性能为&nbsp;
              <el-form-item prop="UNS3" style="margin-bottom: 0;">
                <el-input
                  placeholder="请输入"
                  v-model="form.analysisAndMech1"
                  style="font-size: 12px; width: 120px;"
                  :style="{
                        '--el-input-border-color': 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        borderRadius: 0,
                        boxShadow: 'none',
                      }"
                />
              </el-form-item>
              &nbsp;to 与
            </div>
            <div style="font-size: 12px;" class="company-info">
              Chem. Analysis and Mech. Prop. 化学成分和力学性能为&nbsp;
              <el-form-item prop="UNS4" style="margin-bottom: 0;">
                <el-input
                  placeholder="请输入"
                  v-model="form.analysisAndMech2"
                  style="font-size: 12px; width: 120px;"
                  :style="{
                        '--el-input-border-color': 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        borderRadius: 0,
                        boxShadow: 'none',
                      }"
                />
              </el-form-item>
              &nbsp;相焊
            </div>
            <div style="font-size: 12px;" class="company-info">
              Thickness Range厚度范围:
            </div>
            <div style="font-size: 12px;" class="company-info">
              Base Metal母材: Tube thickness 管子壁厚
              <el-form-item prop="GROOVE" style="margin-bottom: 0;">
                <el-input
                  placeholder="请输入"
                  v-model="form.baseMetalGroove"
                  style="font-size: 12px; width: 120px;"
                  :style="{
                        '--el-input-border-color': 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        borderRadius: 0,
                        boxShadow: 'none',
                      }"
                />
              </el-form-item>

            </div>
            <div style="font-size: 12px;" class="company-info">
              Maximum Pass Thickness最大焊道厚度 ≤1/2 in. (13mm) SMAW:
              <el-form-item prop="SMAW" style="margin-left: 8px; flex: 1; margin-bottom: 0;">
                <el-radio-group v-model="form.maxPassThickness" size="small" class="square-radio">
                  <el-radio label="Yes">Yes 是</el-radio>
                  <el-radio label="No" style="margin-left: 8px;">No 否</el-radio>
                  <el-radio label="N/A" style="margin-left: 8px;">N/A 不适用</el-radio>
                </el-radio-group>
              </el-form-item>
            </div>
            <div style="font-size: 12px;" class="company-info">
              Other 其他
              <el-form-item prop="OTHER" style="margin-bottom: 0;">
                <el-input
                  placeholder="请输入"
                  v-model="form.otherBaseMetal"
                  style="font-size: 12px; width: 120px;"
                  :style="{
                        '--el-input-border-color': 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        borderRadius: 0,
                        boxShadow: 'none',
                      }"
                />
              </el-form-item>
            </div>
          </td>
        </tr>

        <!--填充金属表格区域-->
        <tr>
          <td colspan="4" class="border-cell">
            <div style="font-size: 12px; font-weight: bold;">*FILLER METALS (QW-404) 填充金属</div>
          </td>
        </tr>
        <tr v-for="(item,index) in form.fillerMetals" :key="index">
          <td class="border-cell">
            <div style="font-family: Arial, sans-serif; font-size: 12px;">
              {{item.name }}
            </div>
          </td>
          <td class="border-cell" style="text-align: center;">
            <el-form-item prop="item.value1">
              <el-input
                placeholder="请输入"
                v-model="item.value1"
                style="font-size: 12px; width: 100%;"
                :style="{ textAlign: 'center' }"
              />
            </el-form-item>
          </td>
          <td class="border-cell" style="text-align: center;">
            <el-form-item prop="item.value2">
              <el-input
                placeholder="请输入"
                v-model="item.value2"
                style="font-size: 12px; width: 100%;"
                :style="{ textAlign: 'center' }"
              />
            </el-form-item>
          </td>
          <td class="border-cell" style="text-align: center;">
            <el-form-item prop="item.value3">
              <el-input
                placeholder="请输入"
                v-model="item.value3"
                style="font-size: 12px; width: 100%;"
                :style="{ textAlign: 'center' }"
              />
            </el-form-item>
          </td>
        </tr>
        <tr>
          <td class="border-cell" colspan="4">
            <div style="font-size: 12px; display: flex;">
              <span>Other 其他</span>
              <el-form-item prop="ORTHER_REMARK" style="flex: 1; margin-left: 6px;">
                    <textarea
                      v-model="form.otherBaseMetalRemark"
                      rows="3"
                      placeholder="请输入"
                      style="width: 100%; border: none; border-bottom: 1px solid #333; background: transparent; outline: none; font-size: 11.5px; resize: vertical; padding: 4px; font-family: inherit; color: black;"
                    ></textarea>
              </el-form-item>
            </div>
          </td>
        </tr>
        </tbody>
      </table>

      <!-- 分页符（打印时自动分页） -->
      <div style="page-break-before: always;"></div>
      <table class="wps-table" style="width: 100%; height: 287mm; border-collapse: collapse;">
        <colgroup>
          <col style="width: 10%;" />
          <col style="width: 10%;" />
          <col style="width: 12%;" />
          <col style="width: 8%;" />
          <col style="width: 10%;" />   <!--此处开始是一半-->
          <col style="width: 8.5%;" />
          <col style="width: 8.5%;" />
          <col style="width: 10%;" />
          <col style="width: 23%;" />
        </colgroup>
        <tbody>
        <!--标题行-->
        <tr>
          <td colspan="9" class="border-cell">
            <div style="font-family: Arial, sans-serif; font-weight: bold; text-align: center;">
              QW-482(Back 背面)
            </div>
            <div style="display: flex; justify-content: flex-end; font-size: 12px; margin-top: 2px;">
              WPS No.
              <el-form-item prop="wpsNo" style="margin-bottom: 0; width: 120px;">
                <el-input
                  placeholder="请输入WPS编号"
                  v-model="form.wpsNo"
                  style="font-size: 12px;"
                  :style="{
                        '--el-input-border-color': 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        borderRadius: 0,
                        boxShadow: 'none',
                      }"
                />
              </el-form-item>
              Revision NO. 修改号
              <el-form-item prop="REVISION_NO" style="margin-bottom: 0; width: 80px;">
                <el-input
                  placeholder="请输入修改号"
                  v-model="form.wpsRev"
                  style="font-size: 12px;"
                  :style="{
                        '--el-input-border-color': 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        borderRadius: 0,
                        boxShadow: 'none',
                      }"
                />
              </el-form-item>
            </div>
          </td>
        </tr>
        <tr>
          <td class="border-cell" colspan="5">
            <div style="font-family: Arial, sans-serif; font-weight: bold; text-align: left; font-size: 12px;">
              POSITIONS(QW-405)焊接位置
            </div>
            <div style="display: flex; justify-content: flex-start; font-size: 12px; margin-top: 2px;">
              Positions of Groove 坡口接头位置&nbsp;&nbsp;
              <el-form-item prop="GROOVE_POS" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入坡口接头位置"
                  v-model="form.baseMetalGroove_POS"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </div>
            <div style="display: flex; justify-content: flex-start; font-size: 12px; margin-top: 2px;">
              Welding Progression 焊接方向&nbsp;&nbsp;
              <el-form-item prop="WELD_PROGRESSION" style="margin-bottom: 0; flex: 1;">
                <el-radio-group v-model="form.weldingProgression" size="small" class="square-radio">
                  <el-radio label="Uphill">Uphill 向上</el-radio>
                  <el-radio label="Downhill" style="margin-left: 8px;">Downhill 向下</el-radio>
                </el-radio-group>
              </el-form-item>
            </div>
            <div style="display: flex; justify-content: flex-start; font-size: 12px; margin-top: 2px;">
              Positions of fillet 角接头位置&nbsp;&nbsp;
              <el-form-item prop="FILLET_POS" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入坡口接头位置"
                  v-model="form.weldPositionFillet"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </div>
            <div style="display: flex; justify-content: flex-start; font-size: 12px; margin-top: 2px;">
              Other 其他&nbsp;&nbsp;
              <el-form-item prop="OTHER_POS" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入"
                  v-model="form.otherBaseMetal_POS"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </div>
          </td>
          <td class="border-cell" colspan="4" style="vertical-align: top;">
            <div style="font-family: Arial, sans-serif; font-weight: bold; text-align: left; font-size: 12px;">
              POST WELD HEAT TREATMENT (QW-407) 焊后热处理
            </div>
            <div style="display: flex; justify-content: flex-start; font-size: 12px; margin-top: 2px;">
              Temperature Range 温度范围&nbsp;&nbsp;
              <el-form-item prop="TEMPERATURE_RANGE" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入温度范围"
                  v-model="form.pwhtTempRange"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </div>
            <div style="display: flex; justify-content: flex-start; font-size: 12px; margin-top: 2px;">
              Time Range 保温范围&nbsp;&nbsp;
              <el-form-item prop="TIME_RANGE" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入保温范围"
                  v-model="form.pwhtTimeRange"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </div>
            <div style="display: flex; justify-content: flex-start; font-size: 12px; margin-top: 2px;">
              Other 其他&nbsp;&nbsp;
              <el-form-item prop="OTHER_RANGE" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入"
                  v-model="form.otherBaseMetal_RANGE"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </div>
          </td>
        </tr>
        <tr>
          <td class="border-cell" colspan="5">
            <div style="font-family: Arial, sans-serif; font-weight: bold; text-align: left; font-size: 12px;">
              PREHEAT (QW-406) 预热
            </div>
            <div style="display: flex; justify-content: flex-start; font-size: 12px;">
              Preheat Temperature, Min. 最小预热温度&nbsp;&nbsp;
              <el-form-item prop="PREHEAT_TEMP" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入最小预热温度"
                  v-model="form.preheatTempMin"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </div>
            <div style="display: flex; justify-content: flex-start; font-size: 12px;">
              Interpass Temperature, Max. 最大层间温度&nbsp;&nbsp;
              <el-form-item prop="INTERPASS_TEMP" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入最大层间温度"
                  v-model="form.interpassTempMax"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </div>
            <div style="display: flex; justify-content: flex-start; font-size: 12px;">
              Preheat Maintenance 预热保持方式&nbsp;&nbsp;
              <el-form-item prop="PREHEAT_MAINTENANCE" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入预热保持方式"
                  v-model="form.preheatMaintenanceMethod"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </div>
            <div style="display: flex; justify-content: flex-start; font-size: 12px;">
              Other 其他&nbsp;&nbsp;
              <el-form-item prop="otherPreheat" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入"
                  v-model="form.otherBaseMetalPreheat"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </div>
            <div style="display: flex; justify-content: flex-start; font-size: 12px;">
              (Continuous orspecial heating where applicable should be recorded如适用，应记录连续加热或特殊加热)
            </div>
          </td>
          <td class="border-cell" colspan="4">
            <!--嵌套表格解决样式问题-->
            <div style="font-size: 12px; width: 100%;">
              <table style="width: 100%;  border: none; border-collapse: collapse;">
                <colgroup>
                  <col style="width: 28%;" />
                  <col style="width: 24%;" />
                  <col style="width: 24%;" />
                  <col style="width: 24%;" />
                </colgroup>
                <thead>
                <tr>
                  <td class="border-cell" style="border: none; padding: 0; text-align: left; vertical-align: top; font-weight: bold;" colspan="4">
                    <span style="font-size: 12px;">GAS(QW-408)气体&nbsp;&nbsp; GTAW</span>
                  </td>
                </tr>
                <tr>
                  <td colspan="1"></td>
                  <td colspan="3" class="border-cell" style="border: none; padding: 0; text-align: center; vertical-align: top;">
                    <span style="font-size: 12px;">Percent Composition百分比组成</span>
                  </td>
                </tr>
                <tr>
                  <td></td>
                  <td style="border: none; padding: 0; text-align: center; margin-top: 6px;">
                    <span style="font-size: 11.5px; margin-top: 6px;">Gas(es)<br />气体</span>
                  </td>
                  <td style="border: none; padding: 0; text-align: center; margin-top: 6px;">
                    <span style="font-size: 11.5px; margin-top: 6px;">Mixture<br />混合比</span>
                  </td>
                  <td style="border: none; padding: 0; text-align: center; margin-top: 6px;">
                    <span style="font-size: 11.5px; margin-top: 6px;">Flow Rate<br />流量</span>
                  </td>
                </tr>
                </thead>
                <tbody>
                <!--保护气行-->
                <tr>
                  <td style="border: none; padding: 0; text-align: left;">
                    <span style="font-size: 11.5px; margin-top: 4px;">Shielding&nbsp;保护气</span>
                  </td>
                  <td style="border: none; padding: 0; text-align: center;">
                    <el-form-item prop="SHELDING_GAS" style="padding: 0 1.5px; flex: 1; margin-bottom: 0; margin-top: 4px;">
                      <el-input
                        placeholder="请输入气体"
                        v-model="form.shieldingGas"
                        style="font-size: 11.5px;"
                        :style="{
																'--el-input-border-color': 'transparent',
																border: 'none',
																borderBottom: '1px solid #333',
																borderRadius: 0,
																boxShadow: 'none',
															}"
                      />
                    </el-form-item>
                  </td>
                  <td style="border: none; padding: 0; text-align: center;">
                    <el-form-item prop="SHELDING_MIXTURE" style="padding: 0 1.5px; flex: 1; margin-bottom: 0; margin-top: 4px;">
                      <el-input
                        placeholder="请输入混合比"
                        v-model="form.shieldingMixture"
                        style="font-size: 11.5px;"
                        :style="{
																'--el-input-border-color': 'transparent',
																border: 'none',
																borderBottom: '1px solid #333',
																borderRadius: 0,
																boxShadow: 'none',
															}"
                      />
                    </el-form-item>
                  </td>
                  <td style="border: none; padding: 0; text-align: center;">
                    <el-form-item prop="SHELDING_FLOW_RATE" style="padding: 0 1.5px; flex: 1; margin-bottom: 0; margin-top: 4px;">
                      <el-input
                        placeholder="请输入流量"
                        v-model="form.shieldingFlowRate"
                        style="font-size: 11.5px;"
                        :style="{
																'--el-input-border-color': 'transparent',
																border: 'none',
																borderBottom: '1px solid #333',
																borderRadius: 0,
																boxShadow: 'none',
															}"
                      />
                    </el-form-item>
                  </td>
                </tr>
                <!--尾保护气行-->
                <tr>
                  <td style="border: none; padding: 0; text-align: left;">
                    <span style="font-size: 11.5px; margin-top: 4px;">Trailing&nbsp;尾保护气</span>
                  </td>
                  <td style="border: none; padding: 0; text-align: center;">
                    <el-form-item prop="trailingGas" style="padding: 0 1.5px; flex: 1; margin-bottom: 0; margin-top: 4px;">
                      <el-input
                        placeholder="请输入气体"
                        v-model="form.trailingGas"
                        style="font-size: 11.5px;"
                        :style="{
																'--el-input-border-color': 'transparent',
																border: 'none',
																borderBottom: '1px solid #333',
																borderRadius: 0,
																boxShadow: 'none',
															}"
                      />
                    </el-form-item>
                  </td>
                  <td style="border: none; padding: 0; text-align: center;">
                    <el-form-item prop="trailingMixture" style="padding: 0 1.5px; flex: 1; margin-bottom: 0; margin-top: 4px;">
                      <el-input
                        placeholder="请输入混合比"
                        v-model="form.trailingMixture"
                        style="font-size: 11.5px;"
                        :style="{
																'--el-input-border-color': 'transparent',
																border: 'none',
																borderBottom: '1px solid #333',
																borderRadius: 0,
																boxShadow: 'none',
															}"
                      />
                    </el-form-item>
                  </td>
                  <td style="border: none; padding: 0; text-align: center;">
                    <el-form-item prop="trailingFlowRate" style="padding: 0 1.5px; flex: 1; margin-bottom: 0; margin-top: 4px;">
                      <el-input
                        placeholder="请输入流量"
                        v-model="form.trailingFlowRate"
                        style="font-size: 11.5px;"
                        :style="{
																'--el-input-border-color': 'transparent',
																border: 'none',
																borderBottom: '1px solid #333',
																borderRadius: 0,
																boxShadow: 'none',
															}"
                      />
                    </el-form-item>
                  </td>
                </tr>
                <!--背保护气行-->
                <tr>
                  <td style="border: none; padding: 0; text-align: left;">
                    <span style="font-size: 11.5px; margin-top: 4px;">Backing&nbsp;背保护气</span>
                  </td>
                  <td style="border: none; padding: 0; text-align: center;">
                    <el-form-item prop="backingGas" style="padding: 0 1.5px; flex: 1; margin-bottom: 0; margin-top: 4px;">
                      <el-input
                        placeholder="请输入气体"
                        v-model="form.retainersYnYnGas"
                        style="font-size: 11.5px;"
                        :style="{
																'--el-input-border-color': 'transparent',
																border: 'none',
																borderBottom: '1px solid #333',
																borderRadius: 0,
																boxShadow: 'none',
															}"
                      />
                    </el-form-item>
                  </td>
                  <td style="border: none; padding: 0; text-align: center;">
                    <el-form-item prop="backingMixture" style="padding: 0 1.5px; flex: 1; margin-bottom: 0; margin-top: 4px;">
                      <el-input
                        placeholder="请输入混合比"
                        v-model="form.retainersYnYnMixture"
                        style="font-size: 11.5px;"
                        :style="{
																'--el-input-border-color': 'transparent',
																border: 'none',
																borderBottom: '1px solid #333',
																borderRadius: 0,
																boxShadow: 'none',
															}"
                      />
                    </el-form-item>
                  </td>
                  <td style="border: none; padding: 0; text-align: center;">
                    <el-form-item prop="backingFlowRate" style="padding: 0 1.5px; flex: 1; margin-bottom: 0; margin-top: 4px;">
                      <el-input
                        placeholder="请输入流量"
                        v-model="form.retainersYnYnFlowRate"
                        style="font-size: 11.5px;"
                        :style="{
																'--el-input-border-color': 'transparent',
																border: 'none',
																borderBottom: '1px solid #333',
																borderRadius: 0,
																boxShadow: 'none',
															}"
                      />
                    </el-form-item>
                  </td>
                </tr>
                <!--其他气行-->
                <tr>
                  <td style="border: none; padding: 0; text-align: left;">
                    <span style="font-size: 11.5px; margin-top: 4px;">其他&nbsp;Other</span>
                  </td>
                  <td style="border: none; padding: 0; text-align: center;">
                    <el-form-item prop="otherGas" style="padding: 0 1.5px; flex: 1; margin-bottom: 0; margin-top: 4px;">
                      <el-input
                        placeholder="请输入气体"
                        v-model="form.otherBaseMetalGas"
                        style="font-size: 11.5px;"
                        :style="{
																'--el-input-border-color': 'transparent',
																border: 'none',
																borderBottom: '1px solid #333',
																borderRadius: 0,
																boxShadow: 'none',
															}"
                      />
                    </el-form-item>
                  </td>
                  <td style="border: none; padding: 0; text-align: center;">
                    <el-form-item prop="otherMixture" style="padding: 0 1.5px; flex: 1; margin-bottom: 0; margin-top: 4px;">
                      <el-input
                        placeholder="请输入混合比"
                        v-model="form.otherBaseMetalMixture"
                        style="font-size: 11.5px;"
                        :style="{
																'--el-input-border-color': 'transparent',
																border: 'none',
																borderBottom: '1px solid #333',
																borderRadius: 0,
																boxShadow: 'none',
															}"
                      />
                    </el-form-item>
                  </td>
                  <td style="border: none; padding: 0; text-align: center;">
                    <el-form-item prop="otherFlowRate" style="padding: 0 1.5px; flex: 1; margin-bottom: 0; margin-top: 4px;">
                      <el-input
                        placeholder="请输入流量"
                        v-model="form.otherBaseMetalFlowRate"
                        style="font-size: 11.5px;"
                        :style="{
																'--el-input-border-color': 'transparent',
																border: 'none',
																borderBottom: '1px solid #333',
																borderRadius: 0,
																boxShadow: 'none',
															}"
                      />
                    </el-form-item>
                  </td>
                </tr>
                </tbody>
              </table>
            </div>
          </td>
        </tr>
        <tr>
          <td colspan="9" class="border-cell">
            <div style="font-family: Arial, sans-serif; font-weight: bold; text-align: center; font-size: 12px;">
              ELECTRICAL CHARACTERISTICS (QW-409) 电特性
            </div>
          </td>
        </tr>
        <tr>
          <td class="border-cell" rowspan="2" style="font-size: 12px; text-align: center;">
            Weld<br />Pass(es)<br />焊道
          </td>
          <td class="border-cell" rowspan="2" style="font-size: 12px; text-align: center;">
            Process<br />焊接方法
          </td>
          <td class="border-cell" colspan="2" style="font-size: 12px; text-align: center;">
            Filler Metal<br />填充金属
          </td>
          <td class="border-cell" rowspan="2" style="font-size: 12px; text-align: center;">
            Current type<br />and Polarity<br />电流类型<br />和极性
          </td>
          <td class="border-cell" rowspan="2" style="font-size: 12px; text-align: center;">
            Amps<br />Range<br />电流范围(A)
          </td>
          <td class="border-cell" rowspan="2" style="font-size: 12px; text-align: center;">
            Volts<br />Range<br />电压范围(V)
          </td>
          <td class="border-cell" rowspan="2" style="font-size: 12px; text-align: center;">
            Travel Speed<br />Range<br />焊接速度<br />(mm/min)
          </td>
          <td class="border-cell" rowspan="2" style="font-size: 12px; text-align: center;">
            Other 其他<br />(e.g., Remarks, Comments, Hot Wire Addition,
            Technique, Process Torch Angle, etc. 如说明、热丝、技巧、焊炬角度等)
          </td>
        </tr>
        <tr>
          <td class="border-cell" style="font-size: 12px; text-align: center;">
            Classification<br />牌号
          </td>
          <td class="border-cell" style="font-size: 12px; text-align: center;">
            Diameter<br />直径
          </td>
        </tr>
        <template v-for="(item, index) in form.dataSource" :key="index">
          <tr>
            <td class="border-cell">
              <el-form-item prop="weldPass" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入"
                  v-model="item.weldPass"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </td>
            <td class="border-cell">
              <el-form-item prop="detailProcess" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入"
                  v-model="item.detailProcess"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </td>
            <td class="border-cell">
              <el-form-item prop="detailClassification" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入"
                  v-model="item.detailClassification"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </td>
            <td class="border-cell">
              <el-form-item prop="detailDiameter" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入"
                  v-model="item.detailDiameter"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </td>
            <td class="border-cell">
              <el-form-item prop="detailCurrentType" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入"
                  v-model="item.detailCurrentType"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </td>
            <td class="border-cell">
              <el-form-item prop="detailAmpsRange" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入"
                  v-model="item.detailAmpsRange"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </td>
            <td class="border-cell">
              <el-form-item prop="detailVoltsRange" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入"
                  v-model="item.detailVoltsRange"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </td>
            <td class="border-cell">
              <el-form-item prop="detailTravelSpeedRange" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入"
                  v-model="item.detailTravelSpeedRange"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </td>
            <td class="border-cell">
              <el-form-item prop="detailOtherRemark" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入"
                  v-model="item.detailOtherRemark"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </td>
          </tr>
        </template>
        <tr>
          <td class="border-cell" colspan="9" style="font-size: 12px;">
            (Amps and volts, or power or energy range, should be recorded foreach electrode size, position, and thickness, etc.)<br />（电流、电压和功率或能量范围宜按每种电极尺寸、位置和厚度等分别记录）
            <div style="display: flex;">
              <div style="width: 50%; display: flex; font-size: 12px;">
                Pulsing Current 脉冲电流
                <el-form-item prop="pulsingCurrent" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入"
                    v-model="form.pulsingCurrent"
                    style="font-size: 12px;"
                    :style="{
													'--el-input-border-color': 'transparent',
													border: 'none',
													borderBottom: '1px solid #333',
													borderRadius: 0,
													boxShadow: 'none',
												}"
                  />
                </el-form-item>
              </div>
              <div style="width: 50%; display: flex; font-size: 12px;">
                Heat Input (max.) 最大热输入
                <el-form-item prop="HEAT_INPUT" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入"
                    v-model="form.heatInputMax"
                    style="font-size: 12px;"
                    :style="{
													'--el-input-border-color': 'transparent',
													border: 'none',
													borderBottom: '1px solid #333',
													borderRadius: 0,
													boxShadow: 'none',
												}"
                  />
                </el-form-item>
              </div>
            </div>
            <div style="display: flex;">
              Tungsten Electrode Size and Type钨极尺寸和类型
              <el-form-item prop="TUNGSTEN" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入"
                  v-model="form.tungstenType"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </div>
            <div style="display: flex;">
              <div style="width: 50%;"></div>
              <div style="width: 50%; text-align: left; font-size: 10px;">
                (Pure Tungsten, 2% Cerium, etc.纯钨极，2%铈钨，等)
              </div>
            </div>
            <div style="display: flex;">
              Mode of Metal Transfer for GMAW（FCAW）金属过渡方式
              <el-form-item prop="MODE_OF_METAL" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入"
                  v-model="form.MODE_OF_METAL"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </div>
            <div style="display: flex;">
              <div style="width: 50%;"></div>
              <div style="width: 50%; text-align: left; font-size: 10px;">
                (Spray arc, short circuiting arc, etc.喷射过渡，短路过渡，等)
              </div>
            </div>
            <div style="display: flex;">
              Electrode Wire feed speed range送丝速度范围
              <el-form-item prop="ELECTRODE_WIRE" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入"
                  v-model="form.electrodeWireSpeed"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </div>
            <div style="display: flex;">
              Other 其他
              <el-form-item prop="OTHER_ELE" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入"
                  v-model="form.otherBaseMetal_ELE"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </div>
          </td>
        </tr>
        <tr>
          <td class="border-cell" colspan="9" style="font-size: 12px;">
            <div style="font-weight: bold; font-size: 12px;">TECHNIQUE (QW-410) 操作技术</div>
            <div style="display: flex;">
              Orifice or Gas Cup Size喷嘴尺寸
              <el-form-item prop="ORIFICE" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入喷嘴尺寸"
                  v-model="form.orificeSize"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </div>
            <div style="display: flex;">
              Initial and Interpass Cleaning (Brushing, Grinding, etc.)
              打底或层间清理
              <el-form-item prop="initialCleaning" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入打底或层间清理"
                  v-model="form.initialCleaning"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </div>
            <div style="display: flex;">
              Method of Back Gouging背面清理方法
              <el-form-item prop="BACK_GOUGING" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入背面清理方法"
                  v-model="form.backGougingMethod"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </div>
            <div style="display: flex;">
              Oscillation摆动方式
              <el-form-item prop="oscillation" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入摆动方式"
                  v-model="form.oscillation"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </div>
            <div style="display: flex;">
              Contact Tube to Work Distance导电嘴至工件距离
              <el-form-item prop="contactTubeToWorkDistance" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入导电嘴至工件距离"
                  v-model="form.contactTubeToWorkDistance"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </div>
            <div style="display: flex;">
              Multiple or Single Pass (per side) 多道焊或单道焊(每侧)
              <el-form-item prop="PAS_PER_SIDE" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入多道焊或单道焊(每侧)"
                  v-model="form.PAS_PER_SIDE"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </div>
            <div style="display: flex;">
              Single or Multiple Electrodes多丝焊或单丝焊
              <el-form-item prop="singleOrMultipleElectrodes" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入多丝焊或单丝焊"
                  v-model="form.singleOrMultipleElectrodes"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </div>
            <div style="display: flex;">
              Electrode Spacing 电极间距
              <el-form-item prop="electrodeSpacing" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入电极间距"
                  v-model="form.electrodeSpacing"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </div>
            <div style="display: flex;">
              peening 有无锤击
              <el-form-item prop="peening" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入有无锤击"
                  v-model="form.peening"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </div>
            <div style="display: flex;">
              Tube expansion prior to welding 焊前胀管
              <el-form-item prop="peening" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入有无锤击"
                  v-model="form.peening"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </div>

            <div style="display: flex;">
              Other 其它
              <el-form-item prop="otherTechnique" style="margin-bottom: 0; flex: 1;">
                <el-input
                  placeholder="请输入其它"
                  v-model="form.otherBaseMetalTechnique"
                  style="font-size: 12px;"
                  :style="{
												'--el-input-border-color': 'transparent',
												border: 'none',
												borderBottom: '1px solid #333',
												borderRadius: 0,
												boxShadow: 'none',
											}"
                />
              </el-form-item>
            </div>
          </td>
        </tr>
        </tbody>
      </table>
    </el-form>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import {WPS_G03_post} from "@/api/GYHJZC002/index.js"
const form = ref({
    // ==================== 基本信息 ====================
    wpsId: '',                    // WPS ID
    wpsNo: '',                    // WPS编号
    wpsRev: '',                   // 修改号
    wpsType: '',                  // WPS类型
    type: '',                      // 自动化程度
    weldingMethod: '',            // 焊接方法
    pqrNumber: '',                // PQR编号

    // 编制和批准信息
    preparedBy: '',               // 编制者
    preparedDate: null,           // 编制日期
    reviewedBy: '',               // 审核者
    reviewedDate: null,           // 审核日期
    approvedBy: '',               // 批准者
    approvedDate: null,           // 批准日期

    // JOINTS 接头设计 (QW-402)
    jointDesign: '',              // 接头设计
    rootOpening: '',              // 根部间隙
    retainersYn: '',              // 成型块 Yes/No
    backingMaterial: '',          // 衬垫材料

    // BASE METALS 母材 (QW-403)
    baseMetalPNo1: '',         // P-No. 1
    baseMetalGroupNo1: '',     // Group No. 1
    baseMetalPNo2: '',         // P-No. 2
    baseMetalGroupNo2: '',     // Group No. 2
    specificationAndType1: '',  // 规范及型号 1
    specificationAndType2: '',  // 规范及型号 2
    analysisAndMech1: '',       // 化学分析及机械性能 1
    analysisAndMech2: '',       // 化学分析及机械性能 2
    baseMetalGroove: '',         // 对接接头母材厚度范围
    fillet: '',                    // 角接头厚度范围
    maxPassThickness: '',        // 最大焊道厚度
    otherBaseMetal: '',          // 其他母材

    // FILLER METALS 填充金属 (QW-404)
    fillerMetals: [{
      "name": "Spec. No. (SFA)",
      "value1": "",
      "value2": "",
      "value3": ""
    }, {
      "name": "AWS No. (Class)",
      "value1": "",
      "value2": "",
      "value3": ""
    }, {
      "name": "F-No.",
      "value1": "",
      "value2": "",
      "value3": ""
    }, {
      "name": "A-No.",
      "value1": "",
      "value2": "",
      "value3": ""
    }, {
      "name": "Size of Filler Metals 填充金属尺寸",
      "value1": "",
      "value2": "",
      "value3": ""
    }, {
      "name": "Filler Metal Product Form 填充金属产品形式",
      "value1": "",
      "value2": "",
      "value3": ""
    }, {
      "name": "Supplemental Filler Metal 附加填充金属",
      "value1": "",
      "value2": "",
      "value3": ""
    }, {
      "name": "Weld Metal 接头金属",
      "value1": "",
      "value2": "",
      "value3": ""
    }, {
      "name": "Deposited Thickness 熔敷厚度",
      "value1": "",
      "value2": "",
      "value3": ""
    }, {
      "name": "Groove 坡口接头",
      "value1": "",
      "value2": "",
      "value3": ""
    }, {
      "name": "Fillet 角接头",
      "value1":"",
      "value2": "",
      "value3": ""
    }, {
      "name": "Electrode-Flux (Class) 焊丝-焊剂（分类号）",
      "value1": "",
      "value2": "",
      "value3": ""
    }, {
      "name": "Flux Type 焊剂类型",
      "value1": "",
      "value2": "",
      "value3": ""
    }, {
      "name": "Flux Trade Name 焊剂商标名称",
      "value1": "",
      "value2": "",
      "value3": ""
    }, {
      "name": "Consumable Insert 可熔化嵌条",
      "value1": "",
      "value2": "",
      "value3": ""
    }],


    // POSITIONS 焊接位置 (QW-405)
    weldPositionGroove: '',      // 对接接头位置
    weldingProgression: '',       // 焊接方向
    weldPositionFillet: '',      // 角接头位置
    otherPosition: '',            // 其他位置

    // POST WELD HEAT TREATMENT 焊后热处理 (QW-407)
    pwhtTempRange: '',           // 温度范围
    pwhtTimeRange: '',           // 保温时间范围
    otherPwht: '',                // 其他PWHT

    // PREHEAT 预热 (QW-406)
    preheatTempMin: '',          // 最小预热温度
    interpassTempMax: '',        // 最大层间温度
    preheatMaintenanceMethod: '',// 预热保持方式
    otherPreheat: '',             // 其他预热

    // GAS 气体保护 (QW-408)
    shieldingGas: '',             // 保护气
    shieldingMixture: '',         // 保护气混合比
    shieldingFlowRate: '',       // 保护气流量
    trailingGas: '',              // 尾保护气
    trailingMixture: '',          // 尾保护气混合比
    trailingFlowRate: '',        // 尾保护气流量
    backingGas: '',               // 背保护气
    backingMixture: '',           // 背保护气混合比
    backingFlowRate: '',         // 背保护气流量
    otherGas: '',                 // 其他气体
    otherMixture: '',             // 其他气体混合比
    otherFlowRate: '',           // 其他气体流量

    // ELECTRICAL CHARACTERISTICS 电特性 (QW-409)
    dataSource: [
      {
        weldPass: '',             // 焊道/焊层
        detailProcess: '',        // 焊接方法
        detailClassification: '', // 焊材分类
        detailDiameter: '',       // 直径
        detailCurrentType: '',   // 电流类型
        detailAmpsRange: '',     // 电流范围
        detailVoltsRange: '',    // 电压范围
        detailTravelSpeedRange: '',// 焊接速度范围
        detailOtherRemark: ''    // 其他备注
      },
      {
        weldPass: '',             // 焊道/焊层
        detailProcess: '',        // 焊接方法
        detailClassification: '', // 焊材分类
        detailDiameter: '',       // 直径
        detailCurrentType: '',   // 电流类型
        detailAmpsRange: '',     // 电流范围
        detailVoltsRange: '',    // 电压范围
        detailTravelSpeedRange: '',// 焊接速度范围
        detailOtherRemark: ''    // 其他备注
      },{
        weldPass: '',             // 焊道/焊层
        detailProcess: '',        // 焊接方法
        detailClassification: '', // 焊材分类
        detailDiameter: '',       // 直径
        detailCurrentType: '',   // 电流类型
        detailAmpsRange: '',     // 电流范围
        detailVoltsRange: '',    // 电压范围
        detailTravelSpeedRange: '',// 焊接速度范围
        detailOtherRemark: ''    // 其他备注
      }
    ],
    heatInputMax: '',            // 最大热输入
    tungstenType: '',             // 钨极类型和尺寸
    pulsingCurrent: '',           // 脉冲电流
    modeOfMetalTransfer: '',    // 熔滴过渡形式
    electrodeWireSpeed: '',      // 送丝速度
    otherElectrical: '',          // 其他电特性

    // TECHNIQUE 操作技术 (QW-410)
    stringOrWeave: '',           // 摆动焊或不摆动焊
    orificeSize: '',              // 喷嘴尺寸
    initialCleaning: '',          // 初始清理
    backGougingMethod: '',       // 背面清根方法
    oscillation: '',               // 摆动参数
    contactTubeToWorkDistance: '',// 导电嘴至工件距离
    multipleOrSinglePass: '',   // 单道或多道焊
    singleOrMultipleElectrodes: '',// 单丝或多丝焊
    electrodeSpacing: '',         // 电极间距
    peening: '',                   // 锤击
    otherTechnique: ''            // 其他技术
  }
);
/**
 * 供父组件调用的方法
 * @params formValue 父组件传参
 * @abstract editble 是否可编辑对应本界面disabled
 */
const showFun = (formValue, editble) => {
  if(editble){
    form.value = formValue;
  }else{
    form.value={ // ==================== 基本信息 ====================
      wpsId: '',                    // WPS ID
      wpsNo: '',                    // WPS编号
      wpsRev: '',                   // 修改号
      wpsType: formValue.selectedType,                  // WPS类型
      type: '',                      // 自动化程度
      weldingMethod: '',            // 焊接方法
      pqrNumber: '',                // PQR编号

      // 编制和批准信息
      preparedBy: '',               // 编制者
      preparedDate: null,           // 编制日期
      reviewedBy: '',               // 审核者
      reviewedDate: null,           // 审核日期
      approvedBy: '',               // 批准者
      approvedDate: null,           // 批准日期

      // JOINTS 接头设计 (QW-402)
      jointDesign: '',              // 接头设计
      rootOpening: '',              // 根部间隙
      retainersYn: '',              // 成型块 Yes/No
      backingMaterial: '',          // 衬垫材料

      // BASE METALS 母材 (QW-403)
      baseMetalPNo1: '',         // P-No. 1
      baseMetalGroupNo1: '',     // Group No. 1
      baseMetalPNo2: '',         // P-No. 2
      baseMetalGroupNo2: '',     // Group No. 2
      specificationAndType1: '',  // 规范及型号 1
      specificationAndType2: '',  // 规范及型号 2
      analysisAndMech1: '',       // 化学分析及机械性能 1
      analysisAndMech2: '',       // 化学分析及机械性能 2
      baseMetalGroove: '',         // 对接接头母材厚度范围
      fillet: '',                    // 角接头厚度范围
      maxPassThickness: '',        // 最大焊道厚度
      otherBaseMetal: '',          // 其他母材

      // FILLER METALS 填充金属 (QW-404)
      fillerMetals: [{
        "name": "Spec. No. (SFA)",
        "value1": "",
        "value2": "",
        "value3": ""
      }, {
        "name": "AWS No. (Class)",
        "value1": "",
        "value2": "",
        "value3": ""
      }, {
        "name": "F-No.",
        "value1": "",
        "value2": "",
        "value3": ""
      }, {
        "name": "A-No.",
        "value1": "",
        "value2": "",
        "value3": ""
      }, {
        "name": "Size of Filler Metals 填充金属尺寸",
        "value1": "",
        "value2": "",
        "value3": ""
      }, {
        "name": "Filler Metal Product Form 填充金属产品形式",
        "value1": "",
        "value2": "",
        "value3": ""
      }, {
        "name": "Supplemental Filler Metal 附加填充金属",
        "value1": "",
        "value2": "",
        "value3": ""
      }, {
        "name": "Weld Metal 接头金属",
        "value1": "",
        "value2": "",
        "value3": ""
      }, {
        "name": "Deposited Thickness 熔敷厚度",
        "value1": "",
        "value2": "",
        "value3": ""
      }, {
        "name": "Groove 坡口接头",
        "value1": "",
        "value2": "",
        "value3": ""
      }, {
        "name": "Fillet 角接头",
        "value1":"",
        "value2": "",
        "value3": ""
      }, {
        "name": "Electrode-Flux (Class) 焊丝-焊剂（分类号）",
        "value1": "",
        "value2": "",
        "value3": ""
      }, {
        "name": "Flux Type 焊剂类型",
        "value1": "",
        "value2": "",
        "value3": ""
      }, {
        "name": "Flux Trade Name 焊剂商标名称",
        "value1": "",
        "value2": "",
        "value3": ""
      }, {
        "name": "Consumable Insert 可熔化嵌条",
        "value1": "",
        "value2": "",
        "value3": ""
      }],

      // POSITIONS 焊接位置 (QW-405)
      weldPositionGroove: '',      // 对接接头位置
      weldingProgression: '',       // 焊接方向
      weldPositionFillet: '',      // 角接头位置
      otherPosition: '',            // 其他位置

      // POST WELD HEAT TREATMENT 焊后热处理 (QW-407)
      pwhtTempRange: '',           // 温度范围
      pwhtTimeRange: '',           // 保温时间范围
      otherPwht: '',                // 其他PWHT

      // PREHEAT 预热 (QW-406)
      preheatTempMin: '',          // 最小预热温度
      interpassTempMax: '',        // 最大层间温度
      preheatMaintenanceMethod: '',// 预热保持方式
      otherPreheat: '',             // 其他预热

      // GAS 气体保护 (QW-408)
      shieldingGas: '',             // 保护气
      shieldingMixture: '',         // 保护气混合比
      shieldingFlowRate: '',       // 保护气流量
      trailingGas: '',              // 尾保护气
      trailingMixture: '',          // 尾保护气混合比
      trailingFlowRate: '',        // 尾保护气流量
      backingGas: '',               // 背保护气
      backingMixture: '',           // 背保护气混合比
      backingFlowRate: '',         // 背保护气流量
      otherGas: '',                 // 其他气体
      otherMixture: '',             // 其他气体混合比
      otherFlowRate: '',           // 其他气体流量

      // ELECTRICAL CHARACTERISTICS 电特性 (QW-409)
      dataSource: [
        {
          weldPass: '',             // 焊道/焊层
          detailProcess: '',        // 焊接方法
          detailClassification: '', // 焊材分类
          detailDiameter: '',       // 直径
          detailCurrentType: '',   // 电流类型
          detailAmpsRange: '',     // 电流范围
          detailVoltsRange: '',    // 电压范围
          detailTravelSpeedRange: '',// 焊接速度范围
          detailOtherRemark: ''    // 其他备注
        },
        {
          weldPass: '',             // 焊道/焊层
          detailProcess: '',        // 焊接方法
          detailClassification: '', // 焊材分类
          detailDiameter: '',       // 直径
          detailCurrentType: '',   // 电流类型
          detailAmpsRange: '',     // 电流范围
          detailVoltsRange: '',    // 电压范围
          detailTravelSpeedRange: '',// 焊接速度范围
          detailOtherRemark: ''    // 其他备注
        },{
          weldPass: '',             // 焊道/焊层
          detailProcess: '',        // 焊接方法
          detailClassification: '', // 焊材分类
          detailDiameter: '',       // 直径
          detailCurrentType: '',   // 电流类型
          detailAmpsRange: '',     // 电流范围
          detailVoltsRange: '',    // 电压范围
          detailTravelSpeedRange: '',// 焊接速度范围
          detailOtherRemark: ''    // 其他备注
        }
      ],
      heatInputMax: '',            // 最大热输入
      tungstenType: '',             // 钨极类型和尺寸
      pulsingCurrent: '',           // 脉冲电流
      modeOfMetalTransfer: '',    // 熔滴过渡形式
      electrodeWireSpeed: '',      // 送丝速度
      otherElectrical: '',          // 其他电特性

      // TECHNIQUE 操作技术 (QW-410)
      stringOrWeave: '',           // 摆动焊或不摆动焊
      orificeSize: '',              // 喷嘴尺寸
      initialCleaning: '',          // 初始清理
      backGougingMethod: '',       // 背面清根方法
      oscillation: '',               // 摆动参数
      contactTubeToWorkDistance: '',// 导电嘴至工件距离
      multipleOrSinglePass: '',   // 单道或多道焊
      singleOrMultipleElectrodes: '',// 单丝或多丝焊
      electrodeSpacing: '',         // 电极间距
      peening: '',                   // 锤击
      otherTechnique: ''            // 其他技术
    }
  }

};
/**
 * 供父组件调用的方法，保存界面数据
 */
const saveWpsForm = () => {
  console.log("来呀，开始保存数据啦", form.value);
  sava()
};
/*保存数据*/
const sava = async () => {
  const data = {
    ...form.value,
  }
  console.log("转换后的数据", data);
  const res = await WPS_G03_post(data)
  if (res.code === 200) {
    ElMessage.success(res.data);
    form.value.wpsId = res.msg;
  }
};
/**
 * 将对象的大写键名转换为驼峰格式
 */
const convertToCamelCase = (obj) => {
  if (!obj || typeof obj !== 'object') return obj;

  const result = {};

  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      // 将大写加下划线转换为驼峰：wpsNo -> wpsNo
      // 先将整个key转小写，然后处理下划线后的字母
      const camelKey = key.toLowerCase().replace(/_([a-z])/g, (match, letter) => letter.toUpperCase());

      // 处理数组
      if (Array.isArray(obj[key])) {
        result[camelKey] = obj[key].map(item => {
          if (typeof item === 'object' && item !== null) {
            return convertToCamelCase(item);
          }
          return item;
        });
      } else if (typeof obj[key] === 'object' && obj[key] !== null) {
        result[camelKey] = convertToCamelCase(obj[key]);
      } else {
        result[camelKey] = obj[key];
      }
    }
  }

  return result;
};
defineExpose({
  showFun,
  saveWpsForm
})
</script>

<style lang="scss" scoped>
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






