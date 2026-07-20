<template>
  <div class="wps-form">
    <el-form ref="wpsGbRef" :model="form" :rules="rules" :disabled="disabled">
      <table class="tg">
        <colgroup>
          <col style="width: 7%" />
          <!-- 第1列 -->
          <col style="width: 7%" />
          <!-- 第2列 -->
          <col style="width: 7%" />
          <!-- 第3列 -->
          <col style="width: 9%" />
          <!-- 第4列 -->
          <col style="width: 9%" />
          <!-- 第5列 -->
          <col style="width: 5%" />
          <!-- 第6列 -->
          <col style="width: 8%" />
          <!-- 第7列 -->
          <col style="width: 8%" />
          <!-- 第8列 -->
          <col style="width: 6%" />
          <!-- 第9列 -->
          <col style="width: 6%" />
          <!-- 第10列 -->
          <col style="width: 6%" />
          <!-- 第11列 -->
          <col style="width: 6%" />
          <!-- 第12列 -->
          <col style="width: 6%" />
          <!-- 第13列 -->
          <col style="width: 6%" />
          <!-- 第14列 -->
          <col style="width: 6%" />
          <!-- 第15列 -->
        </colgroup>
        <thead>
          <tr>
            <th class="tg-c3ow" colspan="2">
              <span
                style="
                  font-weight: bold;
                  font-style: normal;
                  color: #000;
                  font-size: large;
                "
                >LMT</span
              >
            </th>
            <th class="tg-0lax" colspan="3" style="font-size: 12px">
              焊接工艺规程编号/版本<br />
              <span style="font-weight: normal; font-style: normal; color: #000">
                WPS No. /Rev.</span
              >
            </th>
            <th class="tg-0lax" colspan="3">
              <el-form-item prop="wpsNoRev">
                {{ form.wpsNoRev }}
              </el-form-item>
            </th>
            <th class="tg-0lax" colspan="5" style="font-size: 12px">
              所依据焊接工艺评定报告编号
              <span style="font-weight: normal; font-style: normal; color: #000">
                Supporting PQR No.(s)
              </span>
            </th>
            <th class="tg-0lax" colspan="2">
              <el-form-item prop="pqrNo">
                {{ form.pqrNo }}
              </el-form-item>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="tg-0lax" colspan="6" rowspan="3">
              <div style="display: flex; align-items: flex-start; margin-bottom: 12px">
                <span style="font-weight: normal; font-size: 12px">简图</span>
                <span
                  style="
                    font-weight: normal;
                    font-style: normal;
                    color: #000;
                    font-size: 12px;
                    margin-left: 6px;
                  "
                >
                  DETAILS
                </span>
              </div>

              <div
                class="image-upload-container"
                @click="triggerUpload"
                @paste="handlePaste"
                tabindex="0"
                :style="{ backgroundColor: jdImgPath ? '#f5f5f5' : '#e0e0e0' }"
              >
                <input
                  type="file"
                  ref="fileInput"
                  accept="image/*"
                  style="display: none"
                  @change="handleImageUpload"
                />

                <el-image
                  v-if="jdImgPath"
                  style="width: 100%; height: auto; object-fit: fill"
                  :src="url + jdImgPath"
                  fit="contain"
                />

                <div v-else class="upload-placeholder">
                  <span>点击上传图片或按Ctrl+V粘贴</span>
                </div>
              </div>
            </td>
            <td class="tg-0lax1" colspan="5">
              <div style="font-size: 12px">焊接位置&nbsp;&nbsp;POSITION</div>
              <div style="font-size: 11.5px; display: flex; align-items: center">
                对接接头位置&nbsp;Position of bw
                <el-form-item
                  prop="bw"
                  style="margin-left: 8px; flex: 1; margin-bottom: 0"
                >
                  {{ form.bw }}
                </el-form-item>
              </div>
              <div style="font-size: 11.5px; display: flex; align-items: center">
                角接头位置&nbsp;Position of fw
                <el-form-item
                  prop="fw"
                  style="margin-left: 8px; flex: 1; margin-bottom: 0"
                >
                  {{ form.fw }}
                </el-form-item>
              </div>
              <div
                style="
                  font-size: 11.5px;
                  display: flex;
                  align-items: center;
                  color: #000;
                  border-bottom: 1px solid #dcdfe6;
                  padding-bottom: 4px;
                "
              >
                立焊方向&nbsp;progression
                <el-form-item
                  prop="progression"
                  style="margin-left: 8px; flex: 1; margin-bottom: 0"
                >
                  <div class="square-radio progression-checks">
                    <el-checkbox
                      :model-value="isMultiCheckboxChecked('progression', '向上Up')"
                      @change="
                        checked => toggleMultiCheckbox('progression', '向上Up', checked)
                      "
                      >向上Up</el-checkbox
                    >
                    <el-checkbox
                      :model-value="isMultiCheckboxChecked('progression', '向下Down')"
                      style="margin-left: 8px"
                      @change="
                        checked => toggleMultiCheckbox('progression', '向下Down', checked)
                      "
                      >向下Down</el-checkbox
                    >
                  </div>
                </el-form-item>
              </div>
            </td>
            <td class="tg-0lax1" colspan="6" rowspan="2">
              <div style="font-size: 12px; width: 100%">
                <table style="width: 100%; border: none; border-collapse: collapse">
                  <colgroup>
                    <col style="width: 28%" />
                    <col style="width: 24%" />
                    <col style="width: 24%" />
                    <col style="width: 24%" />
                  </colgroup>
                  <tbody>
                    <tr>
                      <td
                        style="
                          border: none;
                          padding: 0;
                          text-align: left;
                          vertical-align: top;
                        "
                        rowspan="2"
                      >
                        <span style="font-size: 12px">气体 &nbsp;&nbsp; GAS</span>
                      </td>
                      <td
                        colspan="3"
                        style="border: none; padding: 0; text-align: center"
                      >
                        <span style="font-size: 12px"
                          >百分比组成<br />Percent Composition</span
                        >
                      </td>
                    </tr>
                    <tr>
                      <td
                        style="
                          border: none;
                          padding: 0;
                          text-align: center;
                          margin-top: 6px;
                        "
                      >
                        <span style="font-size: 11.5px; margin-top: 6px"
                          >气体<br />Gas(es)</span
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
                          >混合比<br />Mixture</span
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
                          >流量<br />Flow Rate</span
                        >
                      </td>
                    </tr>
                    <tr>
                      <td style="border: none; padding: 0; text-align: left">
                        <span style="font-size: 11.5px; margin-top: 4px"
                          >保护气&nbsp;Shielding</span
                        >
                      </td>
                      <td style="border: none; padding: 0; text-align: center">
                        <el-form-item
                          prop="shieldingGas"
                          style="
                            padding: 0 1.5px;
                            flex: 1;
                            margin-bottom: 0;
                            margin-top: 4px;
                          "
                        >
                          {{ form.shieldingGas }}
                        </el-form-item>
                      </td>
                      <td style="border: none; padding: 0; text-align: center">
                        <el-form-item
                          prop="shieldingMixture"
                          style="
                            padding: 0 1.5px;
                            flex: 1;
                            margin-bottom: 0;
                            margin-top: 4px;
                          "
                        >
                          {{ form.shieldingMixture }}
                        </el-form-item>
                      </td>
                      <td style="border: none; padding: 0; text-align: center">
                        <el-form-item
                          prop="shieldingRate"
                          style="
                            padding: 0 1.5px;
                            flex: 1;
                            margin-bottom: 0;
                            margin-top: 4px;
                          "
                        >
                          {{ form.shieldingRate }}
                        </el-form-item>
                      </td>
                    </tr>
                    <tr>
                      <td style="border: none; padding: 0; text-align: left">
                        <span style="font-size: 11.5px; margin-top: 4px"
                          >尾保护气&nbsp;Trailing</span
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
                          {{ form.trailingGas }}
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
                          {{ form.trailingMixture }}
                        </el-form-item>
                      </td>
                      <td style="border: none; padding: 0; text-align: center">
                        <el-form-item
                          prop="trailingRate"
                          style="
                            padding: 0 1.5px;
                            flex: 1;
                            margin-bottom: 0;
                            margin-top: 4px;
                          "
                        >
                          {{ form.trailingRate }}
                        </el-form-item>
                      </td>
                    </tr>
                    <tr>
                      <td style="border: none; padding: 0; text-align: left">
                        <span style="font-size: 11.5px; margin-top: 4px"
                          >背保护气&nbsp;Backing</span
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
                          {{ form.backingGas }}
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
                          {{ form.backingMixture }}
                        </el-form-item>
                      </td>
                      <td style="border: none; padding: 0; text-align: center">
                        <el-form-item
                          prop="backingRate"
                          style="
                            padding: 0 1.5px;
                            flex: 1;
                            margin-bottom: 0;
                            margin-top: 4px;
                          "
                        >
                          {{ form.backingRate }}
                        </el-form-item>
                      </td>
                    </tr>
                    <tr>
                      <td style="border: none; padding: 0; text-align: left">
                        <span style="font-size: 11.5px; margin-top: 4px"
                          >等离子气&nbsp;Plasma</span
                        >
                      </td>
                      <td style="border: none; padding: 0; text-align: center">
                        <el-form-item
                          prop="plasmaGas"
                          style="
                            padding: 0 1.5px;
                            flex: 1;
                            margin-bottom: 0;
                            margin-top: 4px;
                          "
                        >
                          {{ form.plasmaGas }}
                        </el-form-item>
                      </td>
                      <td style="border: none; padding: 0; text-align: center">
                        <el-form-item
                          prop="plasmaMixture"
                          style="
                            padding: 0 1.5px;
                            flex: 1;
                            margin-bottom: 0;
                            margin-top: 4px;
                          "
                        >
                          {{ form.plasmaMixture }}
                        </el-form-item>
                      </td>
                      <td style="border: none; padding: 0; text-align: center">
                        <el-form-item
                          prop="plasmaRate"
                          style="
                            padding: 0 1.5px;
                            flex: 1;
                            margin-bottom: 0;
                            margin-top: 4px;
                          "
                        >
                          {{ form.plasmaRate }}
                        </el-form-item>
                      </td>
                    </tr>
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
                          {{ form.otherGas }}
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
                          {{ form.otherMixture }}
                        </el-form-item>
                      </td>
                      <td style="border: none; padding: 0; text-align: center">
                        <el-form-item
                          prop="otherRate"
                          style="
                            padding: 0 1.5px;
                            flex: 1;
                            margin-bottom: 0;
                            margin-top: 4px;
                          "
                        >
                          {{ form.otherRate }}
                        </el-form-item>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </td>
          </tr>
          <tr>
            <td class="tg-0lax1" colspan="5">
              <div style="font-size: 12px">预热&nbsp;&nbsp;PREHEAT</div>
              <div style="font-size: 11.5px; display: flex; align-items: center">
                最小预热温度&nbsp;Preheat Temp., Min.
                <el-form-item
                  prop="minTemp"
                  style="margin-left: 8px; flex: 1; margin-bottom: 0"
                >
                  {{ form.minTemp }}
                </el-form-item>
              </div>
              <div style="font-size: 11.5px; display: flex; align-items: center">
                最大层间温度&nbsp;Inter-pass Temp., Max.
                <el-form-item
                  prop="maxTemp"
                  style="margin-left: 8px; flex: 1; margin-bottom: 0"
                >
                  {{ form.maxTemp }}
                </el-form-item>
              </div>
              <div style="font-size: 11.5px; display: flex; align-items: center">
                保持预热时间&nbsp;Maintenance Time
                <el-form-item
                  prop="maintenanceTime"
                  style="margin-left: 8px; flex: 1; margin-bottom: 0"
                >
                  {{ form.maintenanceTime }}
                </el-form-item>
              </div>
              <div
                style="
                  font-size: 11.5px;
                  display: flex;
                  align-items: center;
                  margin-bottom: 2px;
                "
              >
                加热方式&nbsp;Heating Method
                <el-form-item
                  prop="heatingMethod"
                  style="margin-left: 8px; flex: 1; margin-bottom: 0"
                >
                  {{ form.heatingMethod }}
                </el-form-item>
              </div>
            </td>
          </tr>
          <tr>
            <td class="tg-0lax" colspan="5">
              <div style="font-size: 12px">后热&nbsp;&nbsp;POST HEAT</div>
              <div style="font-size: 11.5px; display: flex; align-items: center">
                后热温度&nbsp;Post-heat Temperature
                <el-form-item
                  prop="postHeatTemperature"
                  style="margin-left: 8px; flex: 1; margin-bottom: 0"
                >
                  {{ form.postHeatTemperature }}
                </el-form-item>
              </div>
              <div
                style="
                  font-size: 11.5px;
                  display: flex;
                  align-items: center;
                  margin-bottom: 2px;
                "
              >
                后热保温时间&nbsp;Maintenance Time
                <el-form-item
                  prop="postMaintenanceTime"
                  style="margin-left: 8px; flex: 1; margin-bottom: 0"
                >
                  {{ form.postMaintenanceTime }}
                </el-form-item>
              </div>
            </td>
            <td class="tg-0lax" colspan="6">
              <div style="font-size: 12px">
                焊后热处理&nbsp;&nbsp;POST WELD HEAT TREATMENT
              </div>
              <div style="font-size: 11.5px; display: flex; align-items: center">
                热处理温度&nbsp;Temperature
                <el-form-item
                  prop="weldTemperature"
                  style="margin-left: 8px; flex: 1; margin-bottom: 0"
                >
                  {{ form.weldTemperature }}
                </el-form-item>
              </div>
              <div
                style="
                  font-size: 11.5px;
                  display: flex;
                  align-items: center;
                  margin-bottom: 2px;
                "
              >
                保温时间&nbsp;Time
                <el-form-item
                  prop="weldTime"
                  style="margin-left: 8px; flex: 1; margin-bottom: 0"
                >
                  {{ form.weldTime }}
                </el-form-item>
              </div>
            </td>
          </tr>
          <tr>
            <td class="tg-0lax" colspan="3">
              <div style="font-size: 11.5px">
                母材类/组别<br />
                <span style="font-size: 11px; font-family: Arial, sans-serif"
                  >Base Metal Category/Group No.</span
                >
              </div>
            </td>
            <td class="tg-0lax" colspan="3">
              <el-form-item prop="groupNo">
                {{ form.groupNo }}
              </el-form-item>
            </td>
            <td class="tg-0lax" colspan="10" rowspan="6">
              <div style="font-size: 11.5px">技术措施&nbsp;&nbsp;TECHNIQUE</div>
              <table style="width: 100%; border: none; border-collapse: collapse">
                <colgroup>
                  <col style="width: 37%" />
                  <col style="width: 63%" />
                </colgroup>
                <tr>
                  <td
                    style="border: none; padding: 0; text-align: left; font-size: 11.5px"
                  >
                    摆动焊或不摆动焊&nbsp;
                    <span style="font-size: 11px; font-family: Arial, sans-serif"
                      >String or Weave Bead</span
                    >
                  </td>
                  <td style="border: none; padding: 0; text-align: left">
                    <el-form-item
                      prop="stringOrWeaveBead"
                      style="margin-left: 8px; flex: 1; margin-bottom: 0"
                    >
                      <el-checkbox
                        :model-value="
                          isMultiCheckboxChecked('stringOrWeaveBead', '摆动焊')
                        "
                        @change="
                          checked =>
                            toggleMultiCheckbox(
                              'stringOrWeaveBead',
                              '摆动焊',
                              checked,
                            )
                        "
                        >摆动焊 Weave Bead</el-checkbox
                      >
                      <el-checkbox
                        :model-value="
                          isMultiCheckboxChecked('stringOrWeaveBead', '直进焊')
                        "
                        style="margin-left: 8px"
                        @change="
                          checked =>
                            toggleMultiCheckbox(
                              'stringOrWeaveBead',
                              '直进焊',
                              checked,
                            )
                        "
                        >直进焊 String Bead</el-checkbox
                      >
                    </el-form-item>
                  </td>
                </tr>
                <tr>
                  <td
                    style="border: none; padding: 0; text-align: left; font-size: 11.5px"
                  >
                    摆动参数&nbsp;oscillation
                    <span style="font-size: 11px; font-family: Arial, sans-serif"
                      >oscillation</span
                    >
                  </td>
                  <td style="border: none; padding: 0; text-align: left">
                    <el-form-item
                      prop="oscillation"
                      style="
                        margin-left: 8px;
                        flex: 1;
                        margin-bottom: 0;
                        margin-right: 8px;
                      "
                    >
                      {{ form.oscillation }}
                    </el-form-item>
                  </td>
                </tr>
                <tr>
                  <td
                    style="border: none; padding: 0; text-align: left; font-size: 11.5px"
                  >
                    焊前清理和层间清理&nbsp;
                    <span style="font-size: 11px; font-family: Arial, sans-serif"
                      >Initial and Inter-pass Cleanir</span
                    >
                  </td>
                  <td style="border: none; padding: 0; text-align: left">
                    <el-form-item
                      prop="initialAndInterPassCleanir"
                      style="margin-left: 8px; flex: 1; margin-bottom: 0"
                    >
                      <el-checkbox
                        :model-value="
                          isMultiCheckboxChecked('initialAndInterPassCleanir', '打磨')
                        "
                        @change="
                          checked =>
                            toggleMultiCheckbox(
                              'initialAndInterPassCleanir',
                              '打磨',
                              checked,
                            )
                        "
                        >打磨 Grinding
                      </el-checkbox>
                      <el-checkbox
                        :model-value="
                          isMultiCheckboxChecked('initialAndInterPassCleanir', '刷')
                        "
                        style="margin: 0 8px"
                        @change="
                          checked =>
                            toggleMultiCheckbox(
                              'initialAndInterPassCleanir',
                              '刷',
                              checked,
                            )
                        "
                        >刷 Brushing
                      </el-checkbox>
                      <el-checkbox
                        :model-value="
                          isMultiCheckboxChecked('initialAndInterPassCleanir', '熔剂清洗')
                        "
                        @change="
                          checked =>
                            toggleMultiCheckbox(
                              'initialAndInterPassCleanir',
                              '熔剂清洗',
                              checked,
                            )
                        "
                        >熔剂清洗 Solvent Cleaning
                      </el-checkbox>
                    </el-form-item>
                  </td>
                </tr>
                <tr>
                  <td
                    style="border: none; padding: 0; text-align: left; font-size: 11.5px"
                  >
                    背面清根方法&nbsp;
                    <span style="font-size: 11px; font-family: Arial, sans-serif"
                      >Method of Back Gouging</span
                    >
                  </td>
                  <td style="border: none; padding: 0; text-align: left">
                    <el-form-item
                      prop="methodOfBackGouging"
                      style="margin-left: 8px; flex: 1; margin-bottom: 0"
                    >
                      <el-checkbox
                        :model-value="
                          isMultiCheckboxChecked('methodOfBackGouging', '碳弧气刨')
                        "
                        @change="
                          checked =>
                            toggleMultiCheckbox(
                              'methodOfBackGouging',
                              '碳弧气刨',
                              checked,
                            )
                        "
                        >碳弧气刨 Carbon Arc Gouging</el-checkbox
                      >
                      <el-checkbox
                        :model-value="
                          isMultiCheckboxChecked('methodOfBackGouging', '等离子气刨')
                        "
                        style="margin: 0 8px"
                        @change="
                          checked =>
                            toggleMultiCheckbox(
                              'methodOfBackGouging',
                              '等离子气刨',
                              checked,
                            )
                        "
                        >等离子气刨 Plasma Gouging</el-checkbox
                      >
                      <el-checkbox
                        :model-value="
                          isMultiCheckboxChecked('methodOfBackGouging', '打磨')
                        "
                        @change="
                          checked =>
                            toggleMultiCheckbox('methodOfBackGouging', '打磨', checked)
                        "
                        >打磨 Grinding</el-checkbox
                      >
                    </el-form-item>
                  </td>
                </tr>
                <tr>
                  <td
                    style="border: none; padding: 0; text-align: left; font-size: 11.5px"
                  >
                    单道焊或多道焊（每面）&nbsp;
                    <span style="font-size: 11px; font-family: Arial, sans-serif"
                      >Multiple or Single Pass (per side)</span
                    >
                  </td>
                  <td style="border: none; padding: 0; text-align: left">
                    <el-form-item
                      prop="multipleOrSinglePass"
                      style="margin-left: 8px; flex: 1; margin-bottom: 0"
                    >
                      <el-checkbox
                        :model-value="
                          isMultiCheckboxChecked('multipleOrSinglePass', '单道焊')
                        "
                        @change="
                          checked =>
                            toggleMultiCheckbox('multipleOrSinglePass', '单道焊', checked)
                        "
                        >单道焊 Single Pass</el-checkbox
                      >
                      <el-checkbox
                        :model-value="
                          isMultiCheckboxChecked('multipleOrSinglePass', '多道焊')
                        "
                        style="margin-left: 8px"
                        @change="
                          checked =>
                            toggleMultiCheckbox('multipleOrSinglePass', '多道焊', checked)
                        "
                        >多道焊 Multiple Passes</el-checkbox
                      >
                    </el-form-item>
                  </td>
                </tr>
                <tr>
                  <td
                    style="border: none; padding: 0; text-align: left; font-size: 11.5px"
                  >
                    单丝焊或多丝焊&nbsp;
                    <span style="font-size: 11px; font-family: Arial, sans-serif"
                      >Multiple or Single Electrode</span
                    >
                  </td>
                  <td style="border: none; padding: 0; text-align: left">
                    <el-form-item
                      prop="multipleOrSingleElectrode"
                      style="margin-left: 8px; flex: 1; margin-bottom: 0"
                    >
                      <el-checkbox
                        :model-value="
                          isMultiCheckboxChecked('multipleOrSingleElectrode', '单丝焊')
                        "
                        @change="
                          checked =>
                            toggleMultiCheckbox(
                              'multipleOrSingleElectrode',
                              '单丝焊',
                              checked,
                            )
                        "
                        >单丝焊 Single Electrode</el-checkbox
                      >
                      <el-checkbox
                        :model-value="
                          isMultiCheckboxChecked('multipleOrSingleElectrode', '多丝焊')
                        "
                        style="margin-left: 8px"
                        @change="
                          checked =>
                            toggleMultiCheckbox(
                              'multipleOrSingleElectrode',
                              '多丝焊',
                              checked,
                            )
                        "
                        >多丝焊 Multiple Electrode</el-checkbox
                      >
                    </el-form-item>
                  </td>
                </tr>
                <tr>
                  <td
                    style="border: none; padding: 0; text-align: left; font-size: 11.5px"
                  >
                    导电嘴至工件距离(mm)&nbsp;
                    <span style="font-size: 11px; font-family: Arial, sans-serif"
                      >Contact Tube to Work Distance</span
                    >
                  </td>
                  <td style="border: none; padding: 0; text-align: left">
                    <el-form-item
                      prop="contactTubeToWorkDistance"
                      style="
                        margin-left: 8px;
                        flex: 1;
                        margin-bottom: 0;
                        margin-right: 8px;
                      "
                    >
                      {{ form.contactTubeToWorkDistance }}
                    </el-form-item>
                  </td>
                </tr>
                <tr>
                  <td
                    style="border: none; padding: 0; text-align: left; font-size: 11.5px"
                  >
                    锤击&nbsp;
                    <span style="font-size: 11px; font-family: Arial, sans-serif"
                      >peening</span
                    >
                  </td>
                  <td style="border: none; padding: 0; text-align: left">
                    <el-form-item
                      prop="peening"
                      style="
                        margin-left: 8px;
                        flex: 1;
                        margin-bottom: 0;
                        margin-right: 8px;
                      "
                    >
                      {{ form.peening }}
                    </el-form-item>
                  </td>
                </tr>
                <tr>
                  <td
                    style="border: none; padding: 0; text-align: left; font-size: 11.5px"
                  >
                    换热管与管板的连接方式&nbsp;
                    <span style="font-size: 11px; font-family: Arial, sans-serif"
                      >type of TTS Joint</span
                    >
                  </td>
                  <td style="border: none; padding: 0; text-align: left">
                    <el-form-item
                      prop="typeOfTTSJoint"
                      style="
                        margin-left: 8px;
                        flex: 1;
                        margin-bottom: 0;
                        margin-right: 8px;
                      "
                    >
                      {{ form.typeOfTTSJoint }}
                    </el-form-item>
                  </td>
                </tr>
                <tr>
                  <td
                    style="border: none; padding: 0; text-align: left; font-size: 11.5px"
                  >
                    换热管与管板接头的清理方法&nbsp;
                    <span style="font-size: 11px; font-family: Arial, sans-serif"
                      >Method of clean for TTS Joint</span
                    >
                  </td>
                  <td style="border: none; padding: 0; text-align: left">
                    <el-form-item
                      prop="methodOfCleanForTTSJoint"
                      style="
                        margin-left: 8px;
                        flex: 1;
                        margin-bottom: 0;
                        margin-right: 8px;
                      "
                    >
                      {{ form.methodOfCleanForTTSJoint }}
                    </el-form-item>
                  </td>
                </tr>
                <tr>
                  <td
                    style="border: none; padding: 0; text-align: left; font-size: 11.5px"
                  >
                    预置金属衬套&nbsp;
                    <span style="font-size: 11px; font-family: Arial, sans-serif"
                      >Preplaced Metal Liners</span
                    >
                  </td>
                  <td style="border: none; padding: 0; text-align: left">
                    <el-form-item
                      prop="preplacedMetalLiners"
                      style="
                        margin-left: 8px;
                        flex: 1;
                        margin-bottom: 0;
                        margin-right: 8px;
                      "
                    >
                      {{ form.preplacedMetalLiners }}
                    </el-form-item>
                  </td>
                </tr>
                <tr>
                  <td
                    style="border: none; padding: 0; text-align: left; font-size: 11.5px"
                  >
                    预置金属衬套的形状与尺寸&nbsp;
                    <span style="font-size: 11px; font-family: Arial, sans-serif"
                      >The Shape and Size of Preplaced Metal Liners</span
                    >
                  </td>
                  <td style="border: none; padding: 0; text-align: left">
                    <el-form-item
                      prop="shapePreplacedMetalLiners"
                      style="
                        margin-left: 8px;
                        flex: 1;
                        margin-bottom: 0;
                        margin-right: 8px;
                      "
                    >
                      {{ form.shapePreplacedMetalLiners }}
                    </el-form-item>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td class="tg-0lax" colspan="3">
              <div style="font-size: 11.5px">
                对接接头焊件母材厚度范围(mm)<br />
                <span style="font-size: 11px; font-family: Arial, sans-serif"
                  >Base Metal Thinckness Range of bw</span
                >
              </div>
            </td>
            <td class="tg-0lax" colspan="3">
              <el-form-item prop="thincknessRange">
                {{ form.thincknessRange }}
              </el-form-item>
            </td>
          </tr>
          <tr>
            <td class="tg-0lax" colspan="3">
              <div style="font-size: 11.5px">
                角接头焊件母材厚度范围(mm)<br />
                <span style="font-size: 11px; font-family: Arial, sans-serif"
                  >Base Metal Thinckness Range of fw</span
                >
              </div>
            </td>
            <td class="tg-0lax" colspan="3">
              <el-form-item prop="thincknessRangeFw">
                {{ form.thincknessRangeFw }}
              </el-form-item>
            </td>
          </tr>
          <tr>
            <td class="tg-0lax" colspan="3">
              <div style="font-size: 11.5px">
                焊材分类代号<br />
                <span style="font-size: 11px; font-family: Arial, sans-serif"
                  >Filler Metal Category/Group No.</span
                >
              </div>
            </td>
            <td class="tg-0lax" colspan="3">
              <el-form-item prop="fillerMetalGroupNo">
                {{ form.fillerMetalGroupNo }}
              </el-form-item>
            </td>
          </tr>
          <tr>
            <td class="tg-0lax" colspan="3">
              <div style="font-size: 11.5px">
                对接接头焊件接头金属范围(mm)<br />
                <span style="font-size: 11px; font-family: Arial, sans-serif"
                  >Deposited Thinckness Range of bw</span
                >
              </div>
            </td>
            <td class="tg-0lax" colspan="3">
              <el-form-item prop="depositedThincknessRange">
                {{ form.depositedThincknessRange }}
              </el-form-item>
            </td>
          </tr>
          <tr>
            <td class="tg-0lax" colspan="3">
              <div style="font-size: 10.5px">
                角接头焊件接头金属厚度范围
                <span style="font-size: 11px; font-family: Arial, sans-serif">(mm)</span
                ><br />
                <span style="font-size: 11px; font-family: Arial, sans-serif"
                  >Deposited Thinckness Range of fw</span
                >
              </div>
            </td>
            <td class="tg-0lax" colspan="3">
              <el-form-item prop="depositedThincknessRangeFw">
                {{ form.depositedThincknessRangeFw }}
              </el-form-item>
            </td>
          </tr>
          <tr>
            <td class="tg-0lax" colspan="15">
              <div style="display: flex; text-align: left">
                <div style="font-size: 12px">电特性 ELECTRICAL CHARACTERISTICS</div>
              </div>
            </td>
          </tr>
          <tr>
            <td class="tg-0lax" colspan="3">
              <div style="font-size: 11.5px">
                钨极类型及直径(mm)<br />
                <span style="font-size: 11px; font-family: Arial, sans-serif"
                  >Tungsten Electrode Size and type</span
                >
              </div>
            </td>
            <td class="tg-0lax" colspan="2">
              <el-form-item prop="tungstenElectrodeSizeAndType">
                {{ form.tungstenElectrodeSizeAndType }}
              </el-form-item>
            </td>
            <td class="tg-0lax" colspan="2">
              <div style="font-size: 11.5px">
                喷嘴直径(mm)<br />
                <span style="font-size: 11px; font-family: Arial, sans-serif"
                  >Orifice or Gas Cup Size</span
                >
              </div>
            </td>
            <td class="tg-0lax" colspan="3">
              <el-form-item prop="orificeOrGasCupSize">
                {{ form.orificeOrGasCupSize }}
              </el-form-item>
            </td>
            <td class="tg-0lax" colspan="3">
              <div style="font-size: 11.5px">
                熔滴过渡形式<br />
                <span style="font-size: 11px; font-family: Arial, sans-serif"
                  >Mode of Metal Transfer</span
                >
              </div>
            </td>
            <td class="tg-0lax" colspan="2">
              <el-form-item prop="modeofMetalTransfer">
                {{ form.modeofMetalTransfer }}
              </el-form-item>
            </td>
          </tr>
          <tr>
            <td colspan="15">
              <table style="width: 100%">
                <colgroup>
                  <col style="width: 5%" />
                  <col style="width: 8%" />
                  <col style="width: 8%" />
                  <col style="width: 7%" />
                  <col style="width: 8%" />
                  <col style="width: 10%" />
                  <col style="width: 7%" />
                  <col style="width: 9%" />
                  <col style="width: 9%" />
                  <col style="width: 9%" />
                  <col style="width: 10%" />
                  <col style="width: 10%" />
                </colgroup>
                <thead>
                  <tr>
                    <td
                      class="tg-baqh"
                      rowspan="2"
                      style="
                        border-top: none;
                        border-left: none;
                        border-right: 1px solid black;
                        border-bottom: 1px solid black;
                      "
                    >
                      <div style="font-size: 11px">操作</div>
                    </td>
                    <td
                      class="tg-baqh"
                      rowspan="2"
                      style="
                        border-top: none;
                        border-left: none;
                        border-right: 1px solid black;
                        border-bottom: 1px solid black;
                      "
                    >
                      <div style="font-size: 11px">
                        焊层/焊道<br />
                        <span style="font-size: 10px; font-family: Arial, sans-serif"
                          >Layer(s)/Pass(es)</span
                        >
                      </div>
                    </td>
                    <td
                      class="tg-baqh"
                      rowspan="2"
                      style="
                        border-top: none;
                        border-left: none;
                        border-right: 1px solid black;
                        border-bottom: 1px solid black;
                      "
                    >
                      <div style="font-size: 11px">
                        焊接方法<br />
                        <span style="font-size: 10px; font-family: Arial, sans-serif"
                          >Welding Process</span
                        >
                      </div>
                    </td>
                    <td
                      class="tg-baqh"
                      rowspan="2"
                      style="
                        border-top: none;
                        border-left: none;
                        border-right: 1px solid black;
                        border-bottom: 1px solid black;
                      "
                    >
                      <div style="font-size: 11px">
                        机动化程度<br />
                        <span style="font-size: 10px; font-family: Arial, sans-serif"
                          >types</span
                        >
                      </div>
                    </td>
                    <td
                      class="tg-baqh"
                      colspan="2"
                      style="
                        border-top: none;
                        border-left: none;
                        border-right: 1px solid black;
                        border-bottom: 1px solid black;
                      "
                    >
                      <div style="font-size: 11px">填充金属 Filler Metal</div>
                    </td>
                    <td
                      class="tg-baqh"
                      colspan="2"
                      style="
                        border-top: none;
                        border-left: none;
                        border-right: 1px solid black;
                        border-bottom: 1px solid black;
                      "
                    >
                      <div style="font-size: 11px">焊接电流 Welding Current</div>
                    </td>
                    <td
                      class="tg-baqh"
                      rowspan="2"
                      style="
                        border-top: none;
                        border-left: none;
                        border-right: 1px solid black;
                        border-bottom: 1px solid black;
                      "
                    >
                      <div style="font-size: 11px">
                        电弧电压(V)<br />
                        <span style="font-size: 10px; font-family: Arial, sans-serif"
                          >voltage</span
                        >
                      </div>
                    </td>
                    <td
                      class="tg-baqh"
                      rowspan="2"
                      style="
                        border-top: none;
                        border-left: none;
                        border-right: 1px solid black;
                        border-bottom: 1px solid black;
                      "
                    >
                      <div style="font-size: 11px">
                        焊接速度(cm/min)<br />
                        <span style="font-size: 10px; font-family: Arial, sans-serif"
                          >Travel Speed</span
                        >
                      </div>
                    </td>
                    <td
                      class="tg-baqh"
                      rowspan="2"
                      style="
                        border-top: none;
                        border-left: none;
                        border-right: 1px solid black;
                        border-bottom: 1px solid black;
                      "
                    >
                      <div style="font-size: 11px">
                        送丝速度<br />(cm/min)<br />
                        <span style="font-size: 10px; font-family: Arial, sans-serif"
                          >Wire Feed Speed</span
                        >
                      </div>
                    </td>
                    <td
                      class="tg-baqh"
                      rowspan="2"
                      style="
                        border-top: none;
                        border-left: none;
                        border-right: none;
                        border-bottom: 1px solid black;
                      "
                    >
                      <div style="font-size: 11px">
                        最大热输入<br />(KJ/mm)<br />
                        <span style="font-size: 10px; font-family: Arial, sans-serif"
                          >Heat Input , Max.</span
                        >
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td
                      class="tg-baqh"
                      style="
                        border-top: none;
                        border-left: none;
                        border-right: 1px solid black;
                        border-bottom: 1px solid black;
                      "
                    >
                      <div style="font-size: 11px">
                        牌号<br />
                        <span style="font-size: 10px; font-family: Arial, sans-serif"
                          >classification</span
                        >
                      </div>
                    </td>
                    <td
                      class="tg-baqh"
                      style="
                        border-top: none;
                        border-left: none;
                        border-right: 1px solid black;
                        border-bottom: 1px solid black;
                      "
                    >
                      <div style="font-size: 11px">
                        直径(mm)<br />
                        <span style="font-size: 10px; font-family: Arial, sans-serif"
                          >diameter</span
                        >
                      </div>
                    </td>
                    <td
                      class="tg-baqh"
                      style="
                        border-top: none;
                        border-left: none;
                        border-right: 1px solid black;
                        border-bottom: 1px solid black;
                      "
                    >
                      <div style="font-size: 11px">
                        极性<br />
                        <span style="font-size: 10px; font-family: Arial, sans-serif"
                          >polarity</span
                        >
                      </div>
                    </td>
                    <td
                      class="tg-baqh"
                      style="
                        border-top: none;
                        border-left: none;
                        border-right: 1px solid black;
                        border-bottom: 1px solid black;
                      "
                    >
                      <div style="font-size: 11px">
                        电流(A)<br />
                        <span style="font-size: 10px; font-family: Arial, sans-serif"
                          >amperage</span
                        >
                      </div>
                    </td>
                  </tr>
                </thead>
                <tbody>
                  <template v-for="(item, index) in form.dataSource" :key="index">
                    <tr>
                      <td
                        class="tg-baqh"
                        style="
                          border-top: none;
                          border-left: none;
                          border-right: 1px solid black;
                          border-bottom: 1px solid black;
                          text-align: center;
                        "
                      >
                        <div
                          style="
                            display: flex;
                            gap: 4px;
                            justify-content: center;
                            align-items: center;
                          "
                        >
                          <el-tag
                            type="success"
                            size="small"
                            @click="addRow(index)"
                            :disabled="disabled"
                            style="font-size: 10px"
                          >
                            +
                          </el-tag>
                          <el-tag
                            type="primary"
                            size="small"
                            @click="deleteRow(index)"
                            :disabled="disabled || form.dataSource.length <= 1"
                            style="font-size: 10px"
                          >
                            -
                          </el-tag>
                        </div>
                      </td>
                      <td
                        class="tg-baqh"
                        style="
                          border-top: none;
                          border-left: none;
                          border-right: 1px solid black;
                          border-bottom: 1px solid black;
                        "
                      >
                        <el-form-item prop="layerPass">
                          {{ item.layerPass }}
                        </el-form-item>
                      </td>
                      <td
                        class="tg-baqh"
                        style="
                          border-top: none;
                          border-left: none;
                          border-right: 1px solid black;
                          border-bottom: 1px solid black;
                        "
                      >
                        <el-form-item prop="weldingProcess">
                          {{ item.weldingProcess }}
                        </el-form-item>
                      </td>
                      <td
                        class="tg-baqh"
                        style="
                          border-top: none;
                          border-left: none;
                          border-right: 1px solid black;
                          border-bottom: 1px solid black;
                        "
                      >
                        <el-form-item prop="types">
                          {{ item.types }}
                        </el-form-item>
                      </td>
                      <td
                        class="tg-baqh"
                        style="
                          border-top: none;
                          border-left: none;
                          border-right: 1px solid black;
                          border-bottom: 1px solid black;
                        "
                      >
                        <el-form-item prop="classification">
                          {{ item.classification }}
                        </el-form-item>
                      </td>
                      <td
                        class="tg-baqh"
                        style="
                          border-top: none;
                          border-left: none;
                          border-right: 1px solid black;
                          border-bottom: 1px solid black;
                        "
                      >
                        <el-form-item prop="diameter">
                          {{ item.diameter }}
                        </el-form-item>
                      </td>
                      <td
                        class="tg-baqh"
                        style="
                          border-top: none;
                          border-left: none;
                          border-right: 1px solid black;
                          border-bottom: 1px solid black;
                        "
                      >
                        <el-form-item prop="polarity">
                          {{ item.polarity }}
                        </el-form-item>
                      </td>
                      <td
                        class="tg-baqh"
                        style="
                          border-top: none;
                          border-left: none;
                          border-right: 1px solid black;
                          border-bottom: 1px solid black;
                        "
                      >
                        <el-form-item prop="amperage">
                          {{ item.amperage }}
                        </el-form-item>
                      </td>
                      <td
                        class="tg-baqh"
                        style="
                          border-top: none;
                          border-left: none;
                          border-right: 1px solid black;
                          border-bottom: 1px solid black;
                        "
                      >
                        <el-form-item prop="voltage">
                          {{ item.voltage }}
                        </el-form-item>
                      </td>
                      <td
                        class="tg-baqh"
                        style="
                          border-top: none;
                          border-left: none;
                          border-right: 1px solid black;
                          border-bottom: 1px solid black;
                        "
                      >
                        <el-form-item prop="travelSpeed">
                          {{ item.travelSpeed }}
                        </el-form-item>
                      </td>
                      <td
                        class="tg-baqh"
                        style="
                          border-top: none;
                          border-left: none;
                          border-right: 1px solid black;
                          border-bottom: 1px solid black;
                        "
                      >
                        <el-form-item prop="wireFeedSpeed">
                          {{ item.wireFeedSpeed }}
                        </el-form-item>
                      </td>
                      <td
                        class="tg-baqh"
                        style="
                          border-top: none;
                          border-left: none;
                          border-right: none;
                          border-bottom: 1px solid black;
                        "
                      >
                        <el-form-item prop="heatInputMax">
                          {{ item.heatInputMax }}
                        </el-form-item>
                      </td>
                    </tr>
                  </template>
                </tbody>
              </table>
            </td>
          </tr>
          <tr>
            <td class="tg-0lax" colspan="15">
              <div style="display: flex">
                <div style="font-size: 11.5px">备注 remarks:</div>
                <el-form-item
                  prop="remarks"
                  style="flex: 1; margin-bottom: 0; margin-left: 8px"
                >
                  {{ form.remarks }}
                </el-form-item>
              </div>
            </td>
          </tr>
          <tr>
            <td class="tg-baqh" colspan="2">
              <div>
                <div>编制</div>
                <span class="en-title">Prepared by</span>
              </div>
            </td>
            <td class="tg-baqh" colspan="2">
              <div class="w-100%">
                <el-form-item prop="preparedBy">
                  {{ form.preparedBy }}
                </el-form-item>
              </div>
            </td>
            <td class="tg-baqh" colspan="2">
              <div>
                <div>日期</div>
                <span class="en-title">date</span>
              </div>
            </td>
            <td class="tg-baqh" colspan="2">
              <div class="w-100%">
                <el-form-item prop="date">
                  {{ form.date }}
                </el-form-item>
              </div>
            </td>
            <td class="tg-baqh" colspan="2">
              <div>
                <div>审核</div>
                <span class="en-title">Reviewed By</span>
              </div>
            </td>
            <td class="tg-baqh" colspan="2">
              <div class="w-100%">
                <el-form-item prop="reviewBy">
                  {{ form.reviewBy }}
                </el-form-item>
              </div>
            </td>
            <td class="tg-baqh" colspan="2">
              <div>
                <div>日期</div>
                <span class="en-title">date</span>
              </div>
            </td>
            <td class="tg-baqh" colspan="2">
              <div class="w-100%">
                <el-form-item prop="dateTime">
                  {{ form.dateTime }}
                </el-form-item>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </el-form>
  </div>
  <!-- 进度条 -->
  <ProgressBar ref="progressBar" />
</template>
<script setup name="GBWPS">
import { WPS_G03_post } from "@/api/GYHJZC002/index.js"
import { ElMessage } from "element-plus"
import { ref, watch } from "vue"
// import html2pdf from 'html2pdf.js'
import ProgressBar from "@/components/ProgressBar/index.vue"
import request from "@/utils/request"
const wpsGbRef = ref(null)
const progressBar = ref(null)
const url = import.meta.env.VITE_APP_BASE_API
const form = ref({
  wpsNo: "", // WPS编号 (Welding Procedure Specification No.)
  wpsType: "国标",
  pqrNo: "", // 所依据焊接工艺评定报告编号 (Supporting PQR No.)
  bw: "", // 对接接头位置 (Position of bw - Butt Weld)
  fw: "", // 角接头位置 (Position of fw - fillet Weld)
  progression: "", // 立焊方向 (progression: Up/Down)
  minTemp: "", // 最小预热温度 (Preheat Temperature Min.)
  maxTemp: "", // 最大层间温度 (Interpass Temperature Max.)
  maintenanceTime: "", // 保持预热时间 (Maintenance Time)
  heatingMethod: "", // 加热方式 (Heating Method)
  postHeatTemperature: "", // 后热温度 (Post-heat Temperature)
  postMaintenanceTime: "", // 后热保温时间 (Post-heat Maintenance Time)
  weldTemperature: "", // 焊后热处理温度 (PWHT Temperature)
  weldTime: "", // 焊后热处理保温时间 (PWHT Time)

  // 气体保护参数
  shieldingGas: "", // 保护气类型 (Shielding Gas)
  shieldingMixture: "", // 保护气混合比 (Shielding Mixture)
  shieldingRate: "", // 保护气流量 (Shielding Flow Rate)
  trailingGas: "", // 尾保护气类型 (Trailing Gas)
  trailingMixture: "", // 尾保护气混合比 (Trailing Mixture)
  trailingRate: "", // 尾保护气流量 (Trailing Flow Rate)
  backingGas: "", // 背保护气类型 (Backing Gas)
  backingMixture: "", // 背保护气混合比 (Backing Mixture)
  backingRate: "", // 背保护气流量 (Backing Flow Rate)
  plasmaGas: "", // 等离子气类型 (Plasma Gas)
  plasmaMixture: "", // 等离子气混合比 (Plasma Mixture)
  plasmaRate: "", // 等离子气流量 (Plasma Flow Rate)
  otherGas: "", // 其他气体类型 (Other Gas)
  otherMixture: "", // 其他气体混合比 (Other Mixture)
  otherRate: "", // 其他气体流量 (Other Flow Rate)

  // 母材参数
  groupNo: "", // 母材类/组别 (Base Metal Category/Group No.)
  thincknessRange: "", // 对接接头焊件母材厚度范围 (Base Metal Thickness Range of bw)
  thincknessRangeFw: "", // 角接头焊件母材厚度范围 (Base Metal Thickness Range of fw)

  // 焊材参数
  fillerMetalGroupNo: "", // 焊材分类代号 (Filler Metal Category/Group No.)
  depositedThincknessRange: "", // 对接接头焊件接头金属范围 (Deposited Thickness Range of bw)
  depositedThincknessRangeFw: "", // 角接头焊件接头金属厚度范围 (Deposited Thickness Range of fw)

  // 操作技术参数
  stringOrWeaveBead: "", // 摆动焊或不摆动焊 (String or Weave Bead)
  oscillation: "", // 摆动参数 (oscillation Parameters)
  initialAndInterPassCleanir: "", // 焊前清理和层间清理 (Initial and Inter-pass Cleaning)
  methodOfBackGouging: "", // 背面清根方法 (Method of Back Gouging)
  multipleOrSinglePass: "", // 单道焊或多道焊(每面) (Multiple or Single Pass per side)
  multipleOrSingleElectrode: "", // 单丝焊或多丝焊 (Multiple or Single Electrode)
  contactTubeToWorkDistance: "", // 导电嘴至工件距离(mm) (Contact Tube to Work Distance)
  peening: "", // 锤击 (peening)
  typeOfTTSJoint: "", // 换热管与管板的连接方式 (type of TTS Joint)
  methodOfCleanForTTSJoint: "", // 换热管与管板接头的清理方法 (Method of Clean for TTS Joint)
  preplacedMetalLiners: "", // 预置金属衬套 (Preplaced Metal Liners)
  shapePreplacedMetalLiners: "", // 预置金属衬套的形状与尺寸 (Shape and Size of Preplaced Metal Liners)

  // 电特性参数
  tungstenElectrodeSizeAndType: "", // 钨极类型及直径(mm) (Tungsten Electrode Size and type)
  orificeOrGasCupSize: "", // 喷嘴直径(mm) (Orifice or Gas Cup Size)
  modeofMetalTransfer: "", // 熔滴过渡形式 (Mode of Metal Transfer)

  // 焊道详细数据
  dataSource: [
    {
      layerPass: "", // 焊层/焊道 (Layer/Pass)
      weldingProcess: "", // 焊接方法 (Welding Process)
      types: "", // 机动化程度 (Mechanization type)
      classification: "", // 牌号 (classification)
      diameter: "", // 直径(mm) (diameter)
      polarity: "", // 极性 (polarity)
      amperage: "", // 电流(A) (amperage)
      voltage: "", // 电弧电压(V) (voltage)
      travelSpeed: "", // 焊接速度(mm/min) (Travel Speed)
      wireFeedSpeed: "", // 送丝速度(m/min) (Wire Feed Speed)
      heatInputMax: "", // 最大热输入(kJ/mm) (Max Heat Input)
    },
    {
      layerPass: "",
      weldingProcess: "",
      types: "",
      classification: "",
      diameter: "",
      polarity: "",
      amperage: "",
      voltage: "",
      travelSpeed: "",
      wireFeedSpeed: "",
      heatInputMax: "",
    },
    {
      layerPass: "",
      weldingProcess: "",
      types: "",
      classification: "",
      diameter: "",
      polarity: "",
      amperage: "",
      voltage: "",
      travelSpeed: "",
      wireFeedSpeed: "",
      heatInputMax: "",
    },
    {
      layerPass: "",
      weldingProcess: "",
      types: "",
      classification: "",
      diameter: "",
      polarity: "",
      amperage: "",
      voltage: "",
      travelSpeed: "",
      wireFeedSpeed: "",
      heatInputMax: "",
    },
    {
      layerPass: "",
      weldingProcess: "",
      types: "",
      classification: "",
      diameter: "",
      polarity: "",
      amperage: "",
      voltage: "",
      travelSpeed: "",
      wireFeedSpeed: "",
      heatInputMax: "",
    },
    {
      layerPass: "",
      weldingProcess: "",
      types: "",
      classification: "",
      diameter: "",
      polarity: "",
      amperage: "",
      voltage: "",
      travelSpeed: "",
      wireFeedSpeed: "",
      heatInputMax: "",
    },
  ],

  remarks: "", // 备注 (remarks)
  preparedBy: "", // 编制 (Prepared By)
  date: "", // 编制日期 (date)
  reviewBy: "", // 审核 (Reviewed By)
  dateTime: "", // 审核日期 (Review date)
})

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

const getFormData = () => {
  return JSON.parse(JSON.stringify(form))
}

/**-----------------------------------上传简图部分代码------------------------------------------------ */
// 定义响应式数据
const jdImgPath = ref(null)
const fileInput = ref(null)

// 触发文件选择
const triggerUpload = () => {
  fileInput.value.click()
}

// 处理图片上传
const handleImageUpload = event => {
  const file = event.target.files[0]
  if (!file) {
    return
  }
  // 检查文件类型
  if (!file.type.startsWith("image/")) {
    ElMessage.error("请上传图片文件")
    return
  }
  uploadFiles(file)
  // 转换为base64预览
  /*const reader = new FileReader()
  reader.onload = (e) => {
    jdImgPath.value = e.target.result
    // 如果需要上传到服务器，在这里调用上传接口
    // uploadToServer(file)
  }
  reader.readAsDataURL(file)
  // 清空input，允许重复上传同一文件
  event.target.value = ''*/
}

// 处理粘贴图片
const handlePaste = event => {
  event.preventDefault()
  const items = event.clipboardData?.items

  if (!items) {
    ElMessage.warning("您的浏览器不支持粘贴图片功能")
    return
  }

  let imageFile = null

  // 遍历剪贴板项目，查找图片
  for (let i = 0; i < items.length; i++) {
    if (items[i].type.indexOf("image") !== -1) {
      imageFile = items[i].getAsFile()
      break
    }
  }

  if (!imageFile) {
    ElMessage.warning("剪贴板中没有图片")
    return
  }

  // 检查文件类型
  if (!imageFile.type.startsWith("image/")) {
    ElMessage.error("请粘贴图片文件")
    return
  }

  uploadFiles(imageFile)
}

/**
 * 上传文件
 * @param {Array} files - 文件数组
 */
const uploadFiles = async file => {
  // 显示进度条
  if (progressBar.value) {
    progressBar.value.start()
  }
  console.log("上传文件:", file)
  try {
    // 创建FormData对象
    const formData = new FormData()
    formData.append("file", file)
    formData.append("pathName", "wpsfile")
    // 调用上传接口
    const result = await request({
      url: "/common/upload",
      method: "post",
      data: formData,
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })

    if (result.code === 200) {
      // 上传成功，保存URL
      jdImgPath.value = result.fileName
    } else {
      ElMessage.error(`${file.name} 上传失败：${result.msg}`)
    }
  } catch (error) {
    console.error("上传过程出错:", error)
    ElMessage.error("上传失败，请稍后重试")
  } finally {
    if (progressBar.value) {
      progressBar.value.complete()
    }
  }
}
/**===================================上传简图部分代码结束================================================ */
/**
 * 在指定位置后增加一行
 */
const addRow = index => {
  const newRow = {
    layerPass: "",
    weldingProcess: "",
    types: "",
    classification: "",
    diameter: "",
    polarity: "",
    amperage: "",
    voltage: "",
    travelSpeed: "",
    wireFeedSpeed: "",
    heatInputMax: "",
  }
  form.value.dataSource.splice(index + 1, 0, newRow)
}

/**
 * 删除指定行
 */
const deleteRow = index => {
  if (form.value.dataSource.length <= 1) {
    ElMessage.warning("至少保留一行")
    return
  }
  form.value.dataSource.splice(index, 1)
}

/**===================================下面为供父组件调用的方法============================================ */
// 用于判断表单是否可params编辑
const disabled = ref(false)

function hasText(value) {
  return value !== null && value !== undefined && String(value).trim() !== ""
}

function getWpsNoRev(formValue) {
  const wpsNo = formValue?.wpsNo
  const wpsRev = formValue?.wpsRev

  return hasText(wpsNo) && hasText(wpsRev) ? `${wpsNo}/${wpsRev}` : ""
}

/**
 * 供父组件调用的方法
 * @params formValue 父组件传参
 * @abstract editble 是否可编辑对应本界面disabled
 */
const showFun = (formValue, editble) => {
  if (editble) {
    console.log(formValue, "父组件传参formValue***************")

    jdImgPath.value = formValue.jdImgPath || null
    form.value = {
      ...formValue,
      wpsType: "国标",
      wpsNoRev: getWpsNoRev(formValue),
    }
  } else {
    jdImgPath.value = null
    form.value = {
      wpsNo: "", // WPS编号 (Welding Procedure Specification No.)
      wpsType: "国标",
      wpsNoRev: "",
      pqrNo: "", // 所依据焊接工艺评定报告编号 (Supporting PQR No.)
      bw: "", // 对接接头位置 (Position of bw - Butt Weld)
      fw: "", // 角接头位置 (Position of fw - fillet Weld)
      progression: "", // 立焊方向 (progression: Up/Down)
      minTemp: "", // 最小预热温度 (Preheat Temperature Min.)
      maxTemp: "", // 最大层间温度 (Interpass Temperature Max.)
      maintenanceTime: "", // 保持预热时间 (Maintenance Time)
      heatingMethod: "", // 加热方式 (Heating Method)
      postHeatTemperature: "", // 后热温度 (Post-heat Temperature)
      postMaintenanceTime: "", // 后热保温时间 (Post-heat Maintenance Time)
      weldTemperature: "", // 焊后热处理温度 (PWHT Temperature)
      weldTime: "", // 焊后热处理保温时间 (PWHT Time)

      // 气体保护参数
      shieldingGas: "", // 保护气类型 (Shielding Gas)
      shieldingMixture: "", // 保护气混合比 (Shielding Mixture)
      shieldingRate: "", // 保护气流量 (Shielding Flow Rate)
      trailingGas: "", // 尾保护气类型 (Trailing Gas)
      trailingMixture: "", // 尾保护气混合比 (Trailing Mixture)
      trailingRate: "", // 尾保护气流量 (Trailing Flow Rate)
      backingGas: "", // 背保护气类型 (Backing Gas)
      backingMixture: "", // 背保护气混合比 (Backing Mixture)
      backingRate: "", // 背保护气流量 (Backing Flow Rate)
      plasmaGas: "", // 等离子气类型 (Plasma Gas)
      plasmaMixture: "", // 等离子气混合比 (Plasma Mixture)
      plasmaRate: "", // 等离子气流量 (Plasma Flow Rate)
      otherGas: "", // 其他气体类型 (Other Gas)
      otherMixture: "", // 其他气体混合比 (Other Mixture)
      otherRate: "", // 其他气体流量 (Other Flow Rate)

      // 母材参数
      groupNo: "", // 母材类/组别 (Base Metal Category/Group No.)
      thincknessRange: "", // 对接接头焊件母材厚度范围 (Base Metal Thickness Range of bw)
      thincknessRangeFw: "", // 角接头焊件母材厚度范围 (Base Metal Thickness Range of fw)

      // 焊材参数
      fillerMetalGroupNo: "", // 焊材分类代号 (Filler Metal Category/Group No.)
      depositedThincknessRange: "", // 对接接头焊件接头金属范围 (Deposited Thickness Range of bw)
      depositedThincknessRangeFw: "", // 角接头焊件接头金属厚度范围 (Deposited Thickness Range of fw)

      // 操作技术参数
      stringOrWeaveBead: "", // 摆动焊或不摆动焊 (String or Weave Bead)
      oscillation: "", // 摆动参数 (oscillation Parameters)
      initialAndInterPassCleanir: "", // 焊前清理和层间清理 (Initial and Inter-pass Cleaning)
      methodOfBackGouging: "", // 背面清根方法 (Method of Back Gouging)
      multipleOrSinglePass: "", // 单道焊或多道焊(每面) (Multiple or Single Pass per side)
      multipleOrSingleElectrode: "", // 单丝焊或多丝焊 (Multiple or Single Electrode)
      contactTubeToWorkDistance: "", // 导电嘴至工件距离(mm) (Contact Tube to Work Distance)
      peening: "", // 锤击 (peening)
      typeOfTTSJoint: "", // 换热管与管板的连接方式 (type of TTS Joint)
      methodOfCleanForTTSJoint: "", // 换热管与管板接头的清理方法 (Method of Clean for TTS Joint)
      preplacedMetalLiners: "", // 预置金属衬套 (Preplaced Metal Liners)
      shapePreplacedMetalLiners: "", // 预置金属衬套的形状与尺寸 (Shape and Size of Preplaced Metal Liners)

      // 电特性参数
      tungstenElectrodeSizeAndType: "", // 钨极类型及直径(mm) (Tungsten Electrode Size and type)
      orificeOrGasCupSize: "", // 喷嘴直径(mm) (Orifice or Gas Cup Size)
      modeofMetalTransfer: "", // 熔滴过渡形式 (Mode of Metal Transfer)

      // 焊道详细数据
      dataSource: [
        {
          layerPass: "", // 焊层/焊道 (Layer/Pass)
          weldingProcess: "", // 焊接方法 (Welding Process)
          types: "", // 机动化程度 (Mechanization type)
          classification: "", // 牌号 (classification)
          diameter: "", // 直径(mm) (diameter)
          polarity: "", // 极性 (polarity)
          amperage: "", // 电流(A) (amperage)
          voltage: "", // 电弧电压(V) (voltage)
          travelSpeed: "", // 焊接速度(mm/min) (Travel Speed)
          wireFeedSpeed: "", // 送丝速度(m/min) (Wire Feed Speed)
          heatInputMax: "", // 最大热输入(kJ/mm) (Max Heat Input)
        },
        {
          layerPass: "",
          weldingProcess: "",
          types: "",
          classification: "",
          diameter: "",
          polarity: "",
          amperage: "",
          voltage: "",
          travelSpeed: "",
          wireFeedSpeed: "",
          heatInputMax: "",
        },
        {
          layerPass: "",
          weldingProcess: "",
          types: "",
          classification: "",
          diameter: "",
          polarity: "",
          amperage: "",
          voltage: "",
          travelSpeed: "",
          wireFeedSpeed: "",
          heatInputMax: "",
        },
      ],

      remarks: "", // 备注 (remarks)
      preparedBy: "", // 编制 (Prepared By)
      date: "", // 编制日期 (date)
      reviewBy: "", // 审核 (Reviewed By)
      dateTime: "", // 审核日期 (Review date)
    }
  }
  disabled.value = !editble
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
    jdImgPath: jdImgPath.value,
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
/**
 * 将对象的大写键名转换为驼峰格式
 */
const convertToCamelCase = obj => {
  if (!obj || typeof obj !== "object") return obj

  const result = {}

  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      // 将大写加下划线转换为驼峰：wpsNo -> wpsNo
      // 先将整个key转小写，然后处理下划线后的字母
      const camelKey = key
        .toLowerCase()
        .replace(/_([a-z])/g, (match, letter) => letter.toUpperCase())

      // 处理数组
      if (Array.isArray(obj[key])) {
        result[camelKey] = obj[key].map(item => {
          if (typeof item === "object" && item !== null) {
            return convertToCamelCase(item)
          }
          return item
        })
      } else if (typeof obj[key] === "object" && obj[key] !== null) {
        result[camelKey] = convertToCamelCase(obj[key])
      } else {
        result[camelKey] = obj[key]
      }
    }
  }

  return result
}
/**
 * 供父组件调用的方法，调用本地打印机打印
 */
const printWpsForm = () => {
  const printContent = document.querySelector(".wps-form")

  if (!printContent) {
    ElMessage.error("未找到要打印的内容")
    return
  }

  const cloneContent = printContent.cloneNode(true)

  // 处理输入框
  cloneContent.querySelectorAll(".el-input__inner, .el-textarea__inner").forEach(el => {
    const value = el.value || el.textContent || ""
    const span = document.createElement("span")
    span.textContent = value || "—"
    span.style.display = "inline-block"
    span.style.minWidth = "40px"
    span.style.padding = "0 2px"
    el.parentElement?.parentElement?.replaceChild(span, el.parentElement)
  })

  // 处理日期选择器
  cloneContent.querySelectorAll(".el-date-picker").forEach(picker => {
    const input = picker.querySelector(".el-input__inner")
    const value = input?.value || ""
    const span = document.createElement("span")
    span.textContent = value || "—"
    span.style.padding = "0 2px"
    picker.parentElement?.replaceChild(span, picker)
  })

  // 移除按钮
  cloneContent
    .querySelectorAll(
      ".el-button, .btn-style, .image-upload-container input, .el-upload, button",
    )
    .forEach(el => {
      el.remove()
    })

  // 处理图片
  cloneContent.querySelectorAll(".image-upload-container").forEach(container => {
    const img = container.querySelector("img")
    if (!img) {
      const placeholder = document.createElement("div")
      placeholder.textContent = "无图片"
      placeholder.style.cssText =
        "width:200px;height:200px;text-align:center;padding:10px;color:#999;border:1px solid #ddd;"
      container.parentElement?.replaceChild(placeholder, container)
    } else {
      container.removeAttribute("style")
      container.querySelectorAll("input").forEach(el => el.remove())
    }
  })

  const iframe = document.createElement("iframe")
  iframe.style.position = "absolute"
  iframe.style.width = "0"
  iframe.style.height = "0"
  iframe.style.border = "none"
  document.body.appendChild(iframe)

  /*const iframeDoc = iframe.contentWindow.document

  iframeDoc.open()*/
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
      <title>${form.value.wpsNoRev}</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        @page {
          size: A4 landscape;
          margin: 4px;
        }

        body {
          margin: 0;
          padding: 0;
          background: white;
        }

        .print-wrapper {
          width: 100%;
          display: flex;
          justify-content: center;
        }

        .print-content {
          width: 100%;
          max-width: 297mm;
        }

        .tg {
          border-collapse: collapse;
          border-spacing: 0;
          width: 100%;
        }

        .tg td {
          border-color: black;
          border-style: solid;
          border-width: 1px;
          font-family: Arial, sans-serif;
          font-size: 10px;
          padding: 4px 3px;
          word-break: break-word;
        }

        .tg th {
          border-color: black;
          border-style: solid;
          border-width: 1px;
          font-family: Arial, sans-serif;
          font-size: 10px;
          font-weight: bold;
          padding: 6px 3px;
          background-color: #f5f5f5;
        }

        .tg .tg-baqh {
          text-align: center;
        }

        .tg .tg-c3ow {
          text-align: center;
          vertical-align: middle;
        }

        .tg .tg-0lax {
          text-align: left;
        }

        .tg-0lax1 {
          text-align: left;
          vertical-align: top;
        }

        .en-title {
          font-size: 9px;
          font-family: SimSun, "Songti SC", serif;
          color: #555;
        }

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

        /* 输入框样式 */
        span[style*="border-bottom"] {
          display: inline-block;
          min-width: 40px;
          padding: 0 2px;
        }

        /* 图片样式 */
        .image-upload-container {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 200px;
          height: 200px;
        }

        .image-upload-container img,
        .el-image {
          width: 100% !important;
          height: 100% !important;
          object-fit: contain !important;
          display: block;
        }

        .el-image__inner {
          max-width: 360px !important;
          max-height: 360px !important;
          object-fit: contain !important;
        }

        .tg table {
          width: 100%;
          border-collapse: collapse;
        }

        .tg table td {
          border: none;
          padding: 2px;
        }

        /* 隐藏按钮 */
        .el-button, .btn-style, button {
          display: none !important;
        }

        @media print {
          body {
            margin: 0;
            padding: 0;
          }

          .print-wrapper {
            padding: 0;
          }

          .tg tr {
            page-break-inside: avoid;
          }

          .tg th {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }

          .el-radio__inner,
          .el-radio.is-checked .el-radio__inner {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
        }
      </style>
    </head>
    <body>
      <div class="print-wrapper">
        <div class="print-content">
          ${cloneContent.outerHTML}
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

    // 获取WPS编号作为文件名
    const wpsNo = form.value.wpsNo || form.value.wpsNoRev?.split("/")[0] || "WPS表单"

    // 创建一个干净的打印窗口
    const printWindow = window.open("", "_blank", "width=1200,height=800")
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>${wpsNo}</title>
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
            @page {
              size: A4 landscape;
              margin: 5mm;
            }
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
      printWindow.document.title = wpsNo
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
/**===================================供父组件调用的方法结束============================================ */
</script>

<style scoped lang="scss">
:deep(.el-image) {
  .el-image__inner {
    max-width: 360px !important;
    max-height: 360px !important;
    object-fit: contain !important;
  }
}
.wps-form {
  :deep(.el-textarea) {
    box-shadow: none !important;
    border: none;
    .el-textarea__inner {
      box-shadow: none;
      border: none;
    }
  }
}

.tg {
  border-collapse: collapse;
  border-spacing: 0;
  width: 100%;
}

.tg td {
  color: #000;
  border-color: black;
  border-style: solid;
  border-width: 1px;
  font-family: Arial, sans-serif;
  font-size: 10.5px;
  overflow: hidden;
  height: 30px;
  word-break: normal;
}

.tg th {
  border-color: black;
  border-style: solid;
  border-width: 1px;
  font-family: Arial, sans-serif;
  font-size: 10.5px;
  font-weight: normal;
  overflow: hidden;
  padding: 10px 5px;
  word-break: normal;
}

.tg .tg-baqh {
  text-align: center;
}

.tg .tg-c3ow {
  border-color: inherit;
  text-align: center;
  vertical-align: middle;
}

.tg .tg-0lax {
  text-align: left;
  color: #000;
}
.tg-0lax1 {
  text-align: left;
  vertical-align: top;
}
.en-title {
  font-size: 10px;
  font-family: SimSun, "Songti SC", serif;
  font-style: normal;
  color: #333;
}

.wps-form {
  display: flex;
  justify-content: center;
  width: 297mm;
  min-height: 210mm;
}

.image-upload-container {
  width: 100%;
  height: calc(100% - 36px); /* 减去标题行高度（包含margin-bottom） */
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  transition: all 0.3s;
  overflow: hidden;
  outline: none; /* 移除tabindex的默认焦点边框 */
}

.image-upload-container:hover {
  border-color: #409eff;
  background-color: #f5f7fa !important;
}

.image-upload-container:focus {
  border-color: #409eff;
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
}

.upload-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #909399;
  font-size: 12px;
}

.upload-placeholder:before {
  content: "+";
  font-size: 24px;
  margin-bottom: 8px;
}

.square-radio {
  padding: 4px 0;
  :deep(.el-radio__input) {
    .el-radio__inner {
      border-radius: 2px; // 改成方角
    }

    &.is-checked .el-radio__inner::after {
      content: "✔";
      width: 10px;
      height: 10px;
      background-color: transparent;
      transform: none;
      left: 2px;
      top: -1px;
      font-size: 11.5px;
      line-height: 1;
    }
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

.progression-checks {
  display: inline-flex;
  align-items: center;
}
</style>
