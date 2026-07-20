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
                        <el-form-item prop="pqrNo" style="margin-bottom: 0; flex: 1;">
                          <el-input
                            placeholder="请输入PQR编号"
                            v-model="form.pqrNo"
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
                        <el-form-item prop="revisionNo" style="margin-bottom: 0; flex: 1;">
                          <el-input
                            placeholder="请输入修改号"
                            v-model="form.revisionNo"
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
                        <el-form-item prop="weldingProcess" style="margin-bottom: 0; flex: 1;">
                          <el-input
                            placeholder="请输入焊接方法"
                            v-model="form.weldingProcess"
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
                        <span class="label">Type(s)自动化程度</span>
                        <el-form-item prop="types" style="margin-bottom: 0; flex: 1;">
                          <el-input
                            placeholder="请输入自动化程度"
                            v-model="form.types"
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
                  </tr>'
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
                <el-form-item prop="rootSpacing" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入根部间隙"
                    v-model="form.rootSpacing"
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
                <el-form-item prop="backing" style="margin-left: 8px; flex: 1; margin-bottom: 0;">
                  <el-radio-group v-model="form.backing" size="small" class="square-radio">
                    <el-radio label="Yes 有">Yes 有</el-radio>
                    <el-radio label="No 无" style="margin-left: 8px;">No 无</el-radio>
                  </el-radio-group>
                </el-form-item>
              </div>
              <div style="font-size: 12px;" class="company-info">
                Retainers 成型块
                <el-form-item propk="retainers" style="margin-left: 8px; flex: 1; margin-bottom: 0;">
                  <el-radio-group v-model="form.retainers" size="small" class="square-radio">
                    <el-radio label="Yes 有">Yes 有</el-radio>
                    <el-radio label="No 无" style="margin-left: 8px;">No 无</el-radio>
                  </el-radio-group>
                </el-form-item>
              </div>
              <div style="font-size: 12px;" class="company-info">
                Backing Material 衬垫材料(Type 形式)
                <el-form-item prop="backingMaterial" style="margin-bottom: 0;">
                  <el-input
                    placeholder="请输入衬垫材料"
                    v-model="form.backingMaterial"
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
                <el-form-item propk="materialType" style="margin-left: 8px; flex: 1; margin-bottom: 0;">
                  <el-radio-group v-model="form.materialType" size="small" class="square-radio">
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
              <div style="font-size: 12px; display: flex;;">
                <div style="width: 50%; display: flex;">
                  The Depth of The Weld Groove 坡口深度
                  <el-form-item prop="depthofGroove" style="margin-bottom: 0; flex: 1;">
										<el-input
											placeholder="请输入坡口深度"
											v-model="form.depthofGroove"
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
                <div style="width: 50%; display: flex;">
                  The Preparation Angle of The Weld Groove 预制坡口角度
                  <el-form-item prop="angleofGroove" style="margin-bottom: 0; flex: 1;">
										<el-input
											placeholder="请输入预制坡口角度"
											v-model="form.angleofGroove"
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
              <div style="font-size: 12px; display: flex;;">
                <div style="width: 50%; display: flex;">
                  The Groove Type 坡口类型
                  <el-form-item prop="grooveType" style="margin-bottom: 0; flex: 1;">
										<el-input
											placeholder="请输入坡口类型"
											v-model="form.grooveType"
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
                <div style="width: 50%; display: flex;">
                  The Width of The Ligament 孔桥尺寸
                  <el-form-item prop="widtgofLigament" style="margin-bottom: 0; flex: 1;">
										<el-input
											placeholder="请输入孔桥尺寸"
											v-model="form.widtgofLigament"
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
            </td>
          </tr>

          <!--*BASE METALS (QW-403) 母材区域-->
          <tr>
            <td colspan="4" class="border-cell">
              <div style="font-size: 12px; font-weight: bold;">*BASE METALS (QW-403) 母材</div>
              <div style="font-size: 12px; display: flex;" class="company-info">
                P No. 材料类号
                <el-form-item prop="pNo" style="margin-bottom: 0;">
                  <el-input
                    placeholder="请输入"
                    v-model="form.pNo"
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
                <el-form-item prop="groupNo" style="margin-bottom: 0;">
                  <el-input
                    placeholder="请输入"
                    v-model="form.groupNo"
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
                <el-form-item prop="pNo2" style="margin-bottom: 0;">
                  <el-input
                    placeholder="请输入"
                    v-model="form.pNo2"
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
                <el-form-item prop="groupNo2" style="margin-bottom: 0;">
                  <el-input
                    placeholder="请输入"
                    v-model="form.groupNo2"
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
                <el-form-item prop="uns1" style="margin-bottom: 0;">
                  <el-input
                    placeholder="请输入"
                    v-model="form.uns1"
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
                <el-form-item prop="uns2" style="margin-bottom: 0;">
                  <el-input
                    placeholder="请输入"
                    v-model="form.uns2"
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
                <el-form-item prop="uns3" style="margin-bottom: 0;">
                  <el-input
                    placeholder="请输入"
                    v-model="form.uns3"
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
                <el-form-item prop="uns4" style="margin-bottom: 0;">
                  <el-input
                    placeholder="请输入"
                    v-model="form.uns4"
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
                <el-form-item prop="tubeThickness" style="margin-bottom: 0;">
                  <el-input
                    placeholder="请输入管子壁厚"
                    v-model="form.tubeThickness"
                    style="font-size: 12px; width: 180px;"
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
                Other 其他
                <el-form-item prop="Other" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入"
                    v-model="form.Other"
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

          <!--填充金属表格区域-->
          <tr>
            <td colspan="4" class="border-cell">
              <div style="font-size: 12px; font-weight: bold;">*FILLER METALS (QW-404) 填充金属</div>
            </td>
          </tr>
          <tr>
            <td class="border-cell">
              <div style="font-family: Arial, sans-serif; font-size: 12px;">
                Spec. No. (SFA)
              </div>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="specNo1">
                <el-input
                  placeholder="请输入"
                  v-model="form.specNo1"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="specNo2">
                <el-input
                  placeholder="请输入"
                  v-model="form.specNo1"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="specNo3">
                <el-input
                  placeholder="请输入"
                  v-model="form.specNo3"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
          </tr>
          <tr>
            <td class="border-cell">
              <div style="font-family: Arial, sans-serif; font-size: 12px;">
                AWS No. (Class)
              </div>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="awsNo1">
                <el-input
                  placeholder="请输入"
                  v-model="form.awsNo1"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="awsNo2">
                <el-input
                  placeholder="请输入"
                  v-model="form.awsNo2"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="awsNo3">
                <el-input
                  placeholder="请输入"
                  v-model="form.awsNo3"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
          </tr>
          <tr>
            <td class="border-cell">
              <div style="font-family: Arial, sans-serif; font-size: 12px;">
                F-No.
              </div>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="fNo1">
                <el-input
                  placeholder="请输入"
                  v-model="form.fNo1"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="fNo2">
                <el-input
                  placeholder="请输入"
                  v-model="form.fNo2"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="fNo3">
                <el-input
                  placeholder="请输入"
                  v-model="form.fNo3"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
          </tr>
          <tr>
            <td class="border-cell">
              <div style="font-family: Arial, sans-serif; font-size: 12px;">
                A-No.
              </div>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="aNo1">
                <el-input
                  placeholder="请输入"
                  v-model="form.aNo1"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="aNo2">
                <el-input
                  placeholder="请输入"
                  v-model="form.aNo2"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="aNo3">
                <el-input
                  placeholder="请输入"
                  v-model="form.aNo3"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
          </tr>
          <tr>
            <td class="border-cell">
              <div style="font-family: Arial, sans-serif; font-size: 12px;">
                Size of Filler Metals 填充金属尺寸
              </div>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="sizeofFiller1">
                <el-input
                  placeholder="请输入"
                  v-model="form.sizeofFiller1"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="sizeofFiller2">
                <el-input
                  placeholder="请输入"
                  v-model="form.sizeofFiller2"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="sizeofFiller3">
                <el-input
                  placeholder="请输入"
                  v-model="form.sizeofFiller3"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
          </tr>
          <tr>
            <td class="border-cell">
              <div style="font-family: Arial, sans-serif; font-size: 12px;">
                Filler Metal Product Form 填充金属产品型式
              </div>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="fillerForm1">
                <el-input
                  placeholder="请输入"
                  v-model="form.fillerForm1"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="fillerForm2">
                <el-input
                  placeholder="请输入"
                  v-model="form.fillerForm2"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="fillerForm3">
                <el-input
                  placeholder="请输入"
                  v-model="form.fillerForm3"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
          </tr>
          <tr>
            <td class="border-cell">
              <div style="font-family: Arial, sans-serif; font-size: 12px;">
                Supplemental Filler Metal 附加填充金属
              </div>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="supMetal1">
                <el-input
                  placeholder="请输入"
                  v-model="form.supMetal1"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="supMetal2">
                <el-input
                  placeholder="请输入"
                  v-model="form.supMetal2"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="supMetal3">
                <el-input
                  placeholder="请输入"
                  v-model="form.supMetal3"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
          </tr>
          <tr>
            <td class="border-cell">
              <div style="font-family: Arial, sans-serif; font-size: 12px;">
                Weld Metal 接头金属
                <br />
                &nbsp;&nbsp; Deposited Thickness: 熔敷厚度
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;Groove 坡口接头
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;Fillet 角接头
              </div>
            </td>
            <td class="border-cell" style="text-align: center;">
              <br /><br />
              <el-form-item prop="grooveThick1">
                <el-input
                  placeholder="请输入"
                  v-model="form.grooveThick1"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
              <el-form-item prop="filletThick1">
                <el-input
                  placeholder="请输入"
                  v-model="form.filletThick1"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
            <td class="border-cell" style="text-align: center;">
              <br /><br />
              <el-form-item prop="grooveThick2">
                <el-input
                  placeholder="请输入"
                  v-model="form.grooveThick2"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
              <el-form-item prop="filletThick2">
                <el-input
                  placeholder="请输入"
                  v-model="form.filletThick2"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
            <td class="border-cell" style="text-align: center;">
              <br /><br />
              <el-form-item prop="grooveThick3">
                <el-input
                  placeholder="请输入"
                  v-model="form.grooveThick3"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
              <el-form-item prop="filletThick3">
                <el-input
                  placeholder="请输入"
                  v-model="form.filletThick3"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
          </tr>
          <tr>
            <td class="border-cell">
              <div style="font-family: Arial, sans-serif; font-size: 12px;">
                Electrode-Flux (Class) 焊丝-焊剂（分类号）
              </div>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="eleFlux1">
                <el-input
                  placeholder="请输入"
                  v-model="form.eleFlux1"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="eleFlux2">
                <el-input
                  placeholder="请输入"
                  v-model="form.eleFlux2"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="eleFlux3">
                <el-input
                  placeholder="请输入"
                  v-model="form.eleFlux3"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
          </tr>
          <tr>
            <td class="border-cell">
              <div style="font-family: Arial, sans-serif; font-size: 12px;">
                Flux type 焊剂类型
              </div>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="fluxType1">
                <el-input
                  placeholder="请输入"
                  v-model="form.fluxType1"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="fluxType2">
                <el-input
                  placeholder="请输入"
                  v-model="form.fluxType2"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="fluxType3">
                <el-input
                  placeholder="请输入"
                  v-model="form.fluxType3"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
          </tr>
          <tr>
            <td class="border-cell">
              <div style="font-family: Arial, sans-serif; font-size: 12px;">
                Flux Trade Name 焊剂商标名称
              </div>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="tradeName1">
                <el-input
                  placeholder="请输入"
                  v-model="form.tradeName1"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="tradeName2">
                <el-input
                  placeholder="请输入"
                  v-model="form.tradeName2"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="tradeName3">
                <el-input
                  placeholder="请输入"
                  v-model="form.tradeName3"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
          </tr>
          <tr>
            <td class="border-cell">
              <div style="font-family: Arial, sans-serif; font-size: 12px;">
                Consumable Insert 可熔化嵌条
              </div>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="consumableInsert1">
                <el-input
                  placeholder="请输入"
                  v-model="form.consumableInsert1"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="consumableInsert2">
                <el-input
                  placeholder="请输入"
                  v-model="form.consumableInsert2"
                  style="font-size: 12px; width: 100%;"
                  :style="{ textAlign: 'center' }"
                />
              </el-form-item>
            </td>
            <td class="border-cell" style="text-align: center;">
              <el-form-item prop="consumableInsert3">
                <el-input
                  placeholder="请输入"
                  v-model="form.consumableInsert3"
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
                <el-form-item prop="ortherRemark" style="flex: 1; margin-left: 6px;">
                  <textarea
                    v-model="form.ortherRemark"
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
        <thead>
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
                <el-form-item prop="revisionNo" style="margin-bottom: 0; width: 80px;">
                  <el-input
                    placeholder="请输入修改号"
                    v-model="form.revisionNo"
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
        </thead>
        <tbody>
          <tr>
            <td class="border-cell" colspan="5">
              <div style="font-family: Arial, sans-serif; font-weight: bold; text-align: left; font-size: 12px;">
                  POSITIONS(QW-405)焊接位置
              </div>
              <div style="display: flex; justify-content: flex-start; font-size: 12px; margin-top: 2px;">
                Positions of Groove 坡口接头位置&nbsp;&nbsp;
                <el-form-item prop="groovePos" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入坡口接头位置"
                    v-model="form.groovePos"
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
                <el-form-item prop="weldProgression" style="margin-bottom: 0; flex: 1;">
                  <el-radio-group v-model="form.weldProgression" size="small" class="square-radio">
                    <el-radio label="Uphill">Uphill 向上</el-radio>
                    <el-radio label="Downhill" style="margin-left: 8px;">Downhill 向下</el-radio>
                  </el-radio-group>
                </el-form-item>
              </div>
              <div style="display: flex; justify-content: flex-start; font-size: 12px; margin-top: 2px;">
                Positions of Fillet 角接头位置&nbsp;&nbsp;
                <el-form-item prop="filletPos" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入坡口接头位置"
                    v-model="form.filletPos"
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
                <el-form-item prop="otherPos" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入"
                    v-model="form.otherPos"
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
                <el-form-item prop="temperatureRange" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入温度范围"
                    v-model="form.temperatureRange"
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
                <el-form-item prop="timeRange" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入保温范围"
                    v-model="form.timeRange"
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
                <el-form-item prop="otherRange" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入"
                    v-model="form.otherRange"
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
                <el-form-item prop="preheatTemp" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入最小预热温度"
                    v-model="form.preheatTemp"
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
                <el-form-item prop="interpassTemp" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入最大层间温度"
                    v-model="form.interpassTemp"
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
                <el-form-item prop="preheatMaintenance" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入预热保持方式"
                    v-model="form.preheatMaintenance"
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
                    v-model="form.otherPreheat"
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
                        <el-form-item prop="sheldingGas" style="padding: 0 1.5px; flex: 1; margin-bottom: 0; margin-top: 4px;">
                          <el-input
                            placeholder="请输入气体"
                            v-model="form.sheldingGas"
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
                        <el-form-item prop="sheldingMixture" style="padding: 0 1.5px; flex: 1; margin-bottom: 0; margin-top: 4px;">
                          <el-input
                            placeholder="请输入混合比"
                            v-model="form.sheldingMixture"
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
                        <el-form-item prop="sheldingFlowRate" style="padding: 0 1.5px; flex: 1; margin-bottom: 0; margin-top: 4px;">
                          <el-input
                            placeholder="请输入流量"
                            v-model="form.sheldingFlowRate"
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
                            v-model="form.backingGas"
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
                            v-model="form.backingMixture"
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
                            v-model="form.backingFlowRate"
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
                            v-model="form.otherGas"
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
                            v-model="form.otherMixture"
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
                            v-model="form.otherFlowRate"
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
              Current Type<br />and Polarity<br />电流类型<br />和极性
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
                <el-form-item prop="process" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入"
                    v-model="item.process"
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
                <el-form-item prop="classification" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入"
                    v-model="item.classification"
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
                <el-form-item prop="diameter" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入"
                    v-model="item.diameter"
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
                <el-form-item prop="currentType" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入"
                    v-model="item.currentType"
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
                <el-form-item prop="ampsRange" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入"
                    v-model="item.ampsRange"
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
                <el-form-item prop="voltsRange" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入"
                    v-model="item.voltsRange"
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
                <el-form-item prop="travelSpeedRange" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入"
                    v-model="item.travelSpeedRange"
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
                <el-form-item prop="otherRemark" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入"
                    v-model="item.otherRemark"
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
                  <el-form-item prop="heatInput" style="margin-bottom: 0; flex: 1;">
                    <el-input
                      placeholder="请输入"
                      v-model="form.heatInput"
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
                <el-form-item prop="tungsten" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入"
                    v-model="form.tungsten"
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
                <el-form-item prop="modeofMetal" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入"
                    v-model="form.modeofMetal"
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
                <el-form-item prop="electrodeWire" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入"
                    v-model="form.electrodeWire"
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
                <el-form-item prop="otherEle" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入"
                    v-model="form.otherEle"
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
                String or Weave Cup Size 有无摆动
                <el-form-item prop="weaveCupSize" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入有无摆动"
                    v-model="form.weaveCupSize"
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
                Orifice or Gas Cup Size 喷嘴尺寸
                <el-form-item prop="orifice" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入喷嘴尺寸"
                    v-model="form.orifice"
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
                焊前和层间清理
                <el-form-item prop="initialCleaning" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入焊前和层间清理"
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
                <el-form-item prop="backGouging" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入背面清理方法"
                    v-model="form.backGouging"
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
                Oscillation 摆动方式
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
                Contact Tube to Work Distance 导电嘴至工件距离
                <el-form-item prop="contactTubetoWorkDistance" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入导电嘴至工件距离"
                    v-model="form.contactTubetoWorkDistance"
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
                <el-form-item prop="pasPerSide" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入多道焊或单道焊(每侧)"
                    v-model="form.pasPerSide"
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
                Single or Multiple Electrodes 多丝焊或单丝焊
                <el-form-item prop="singleorMultipleElectrodes" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入多丝焊或单丝焊"
                    v-model="form.singleorMultipleElectrodes"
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
                Peening 有无锤击
                <el-form-item prop="Peening" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入有无锤击"
                    v-model="form.Peening"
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
                <el-form-item prop="tubeExpansion" style="margin-bottom: 0; flex: 1;">
                  <el-input
                    placeholder="请输入焊前胀管"
                    v-model="form.tubeExpansion"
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
                    v-model="form.otherTechnique"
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

const form = ref({
  // ==================== 第一页 (Page 1) ====================
  // 编制和批准信息
  preparedBy: '',           // 编制者
  preparedDate: '',         // 编制日期
  approvedBy: '',           // 批准者
  approvedDate: '',         // 批准日期
  wpsNo: '',                // WPS编号
  pqrNo: '',                // PQR编号
  revisionNo: '',           // 修改号
  weldingProcess: '',       // 焊接方法
  types: '',                // 自动化程度

  // JOINTS 接头区域 (QW-402)
  jointDesign: 'See Production Drawing or JIC 见施工图或接头识别卡',
  rootSpacing: 'See Production Drawing or JIC 见施工图或接头识别卡',
  backing: '',              // 衬垫 Yes/No
  retainers: '',            // 成型块 Yes/No
  backingMaterial: 'If Yes 如果有',
  materialType: '',         // Metal/Non-fusing/Non-metallic/Other
  depthofGroove: '',        // 坡口深度
  angleofGroove: '',        // 预制坡口角度
  grooveType: '',           // 坡口类型
  widtgofLigament: '',      // 孔桥尺寸

  // BASE METALS 母材区域 (QW-403)
  pNo: '1',                 // P No. 材料类号
  groupNo: '1or2',          // Group No. 组号
  pNo2: '1',                // to P No. 材料类号
  groupNo2: '1or2',         // to Group No. 组号
  uns1: 'N.A不适用',         // UNS Number 1
  uns2: 'N.A不适用',         // UNS Number 2
  uns3: 'N.A不适用',         // UNS Number 3
  uns4: 'N.A不适用',         // UNS Number 4
  tubeThickness: '',        // 管子壁厚
  Other: '',                // Other 其他

  // FILLER METALS 填充金属表格 (QW-404)
  specNo1: '',              // 规格号1
  specNo2: '',              // 规格号2
  specNo3: '',              // 规格号3
  awsNo1: '',               // AWS号1
  awsNo2: '',               // AWS号2
  awsNo3: '',               // AWS号3
  fNo1: '',                 // F号1
  fNo2: '',                 // F号2
  fNo3: '',                 // F号3
  aNo1: '',                 // A号1
  aNo2: '',                 // A号2
  aNo3: '',                 // A号3
  sizeofFiller1: '',        // 填充金属尺寸1
  sizeofFiller2: '',        // 填充金属尺寸2
  sizeofFiller3: '',        // 填充金属尺寸3
  fillerForm1: '',          // 产品型式1
  fillerForm2: '',          // 产品型式2
  fillerForm3: '',          // 产品型式3
  supMetal1: '',            // 附加填充金属1
  supMetal2: '',            // 附加填充金属2
  supMetal3: '',            // 附加填充金属3
  grooveThick1: '',         // 坡口接头厚度1
  grooveThick2: '',         // 坡口接头厚度2
  grooveThick3: '',         // 坡口接头厚度3
  filletThick1: '',         // 角接头厚度1
  filletThick2: '',         // 角接头厚度2
  filletThick3: '',         // 角接头厚度3
  eleFlux1: '',             // 焊丝焊剂分类号1
  eleFlux2: '',             // 焊丝焊剂分类号2
  eleFlux3: '',             // 焊丝焊剂分类号3
  fluxType1: '',            // 焊剂类型1
  fluxType2: '',            // 焊剂类型2
  fluxType3: '',            // 焊剂类型3
  tradeName1: '',           // 商标名称1
  tradeName2: '',           // 商标名称2
  tradeName3: '',           // 商标名称3
  consumableInsert1: '',    // 可熔化嵌条1
  consumableInsert2: '',    // 可熔化嵌条2
  consumableInsert3: '',    // 可熔化嵌条3
  ortherRemark: '',         // 其他说明

  // ==================== 第二页 (Page 2 / Back 背面) ====================
  // POSITIONS 焊接位置 (QW-405)
  groovePos: '',            // 坡口接头位置
  weldProgression: '',      // 焊接方向 Uphill/Downhill
  filletPos: '',            // 角接头位置
  otherPos: '',             // 其他位置

  // POST WELD HEAT TREATMENT 焊后热处理 (QW-407)
  temperatureRange: '',     // 温度范围
  timeRange: '',            // 保温范围
  otherRange: '',           // 其他

  // PREHEAT 预热 (QW-406)
  preheatTemp: '',          // 最小预热温度
  interpassTemp: '',        // 最大层间温度
  preheatMaintenance: '',   // 预热保持方式
  otherPreheat: '',         // 其他预热

  // GAS 气体 (QW-408) - GTAW
  sheldingGas: '',          // 保护气
  sheldingMixture: '',      // 保护气混合比
  sheldingFlowRate: '',     // 保护气流量
  trailingGas: '',          // 尾保护气
  trailingMixture: '',      // 尾保护气混合比
  trailingFlowRate: '',     // 尾保护气流量
  backingGas: '',           // 背保护气
  backingMixture: '',       // 背保护气混合比
  backingFlowRate: '',      // 背保护气流量
  otherGas: '',             // 其他气体
  otherMixture: '',         // 其他气体混合比
  otherFlowRate: '',        // 其他气体流量

  // ELECTRICAL CHARACTERISTICS 电特性 (QW-409)
  pulsingCurrent: '',       // 脉冲电流
  heatInput: '',            // 最大热输入
  tungsten: '',             // 钨极尺寸和类型
  modeofMetal: '',          // 金属过渡方式
  electrodeWire: '',        // 送丝速度范围
  otherEle: '',             // 其他电特性

  // TECHNIQUE 操作技术 (QW-410)
  weaveCupSize: '',         // 有无摆动
  orifice: '',              // 喷嘴尺寸
  initialCleaning: '',      // 焊前和层间清理
  backGouging: '',          // 背面清理方法
  oscillation: '',          // 摆动方式
  contactTubetoWorkDistance: '', // 导电嘴至工件距离
  pasPerSide: '',           // 多道焊或单道焊(每侧)
  singleorMultipleElectrodes: '', // 多丝焊或单丝焊
  electrodeSpacing: '',     // 电极间距
  Peening: '',              // 有无锤击
  tubeExpansion: '',        // 焊前胀管
  otherTechnique: '',       // 其他操作技术

  // ==================== 动态表格数据 ====================
  dataSource: [
    { weldPass: '', process: '', classification: '', diameter: '', currentType: '', ampsRange: '', voltsRange: '', travelSpeedRange: '', otherRemark: '' },
    { weldPass: '', process: '', classification: '', diameter: '', currentType: '', ampsRange: '', voltsRange: '', travelSpeedRange: '', otherRemark: '' },
    { weldPass: '', process: '', classification: '', diameter: '', currentType: '', ampsRange: '', voltsRange: '', travelSpeedRange: '', otherRemark: '' },
  ],
});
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
