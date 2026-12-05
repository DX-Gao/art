<template>
  <div class="wps-form" ref="wpsFormRef">
    <el-form ref="wpsGbRef" :model="form" :rules="rules" :disabled="disabled">
      <div class="wps-form-header">
        <div>LMT/HJ-02</div>
        <div class="wps-form-header__actions">
          <span>{{ form.wpsRev }}</span>
          <!-- <button
            type="button"
            class="wps-form-fullscreen"
            @click.stop="toggleReportFullscreen"
          >
            {{ isReportFullscreen ? "退出全屏" : "全屏" }}
          </button> -->
        </div>
      </div>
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
          <tr class="no-show-underline">
            <th class="tg-c3ow" colspan="1">
              <span
                style="font-weight: 100; font-style: normal; color: #000; font-size: 23px"
                >LMT</span
              >
            </th>
            <th class="tg-0lax" colspan="4" style="font-size: 18.5px">
              焊接工艺规程编号/版本<br />
              <span style="font-weight: normal; font-style: normal; color: #000">
                WPS No./Rev.No.</span
              >
            </th>
            <th
              class="tg-0lax"
              colspan="3"
              @contextmenu="handleRightClick($event, $el, form.wpsNoRev + '-wpsNoRev')"
            >
              <el-form-item prop="wpsNoRev" class="wpsNoRevClass">
                <el-autocomplete
                  placeholder=""
                  v-model="form.wpsNoRev"
                  clearable
                  :fetch-suggestions="queryWpsNoRevSuggestions"
                  :trigger-on-focus="true"
                  @select="handleWpsNoRevSelect"
                  style="width: 100%; font-size: 18px !important"
                />
              </el-form-item>
            </th>
            <th class="tg-0lax" colspan="5" style="font-size: 18.5px">
              所依据焊接工艺评定报告编号<br />
              <span style="font-weight: normal; font-style: normal; color: #000">
                Supporting PQR(s) No.
              </span>
            </th>
            <th
              class="tg-0lax pqr-no-cell"
              colspan="3"
              @click="handlePqrNoClick"
              @contextmenu="handleRightClick($event, $el, form.wpsNoRev + '-pqrNo')"
            >
              <el-form-item prop="pqrNo">
                <div class="pqr-no-value">
                  <span
                    v-for="(no, index) in pqrNoList"
                    :key="`${index}-${no}`"
                    class="pqr-no-item"
                    >{{ no }}</span
                  >
                </div>
              </el-form-item>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="tg-0lax" colspan="6" rowspan="3">
              <div style="display: flex; align-items: flex-start; margin-bottom: 12px">
                <span style="font-weight: normal">简图</span>
                <span
                  style="
                    font-weight: normal;
                    font-style: normal;
                    color: #000;
                    margin-left: 6px;
                  "
                >
                  DETAILS&nbsp;{{ form.hf }}
                </span>
              </div>

              <div
                class="image-upload-container"
                @click="triggerUpload"
                @paste="handlePaste"
                @contextmenu.prevent="showImageContextMenu($event, 'jd')"
                @mouseenter="e => e.target.focus()"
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

                <div v-if="jdImgPath" class="image-preview-wrapper">
                  <el-image
                    style="width: 100%; height: auto; object-fit: fill"
                    :src="url + jdImgPath"
                    fit="contain"
                  />
                  <!-- <div class="image-delete-btn" @click.stop="deleteJdImage">
                    <svg
                      viewBox="0 0 1024 1024"
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                    >
                      <path
                        d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm240.2 632.2c-15.6 15.6-40.9 15.6-56.6 0L512 512.6 328.4 696.2c-15.6 15.6-40.9 15.6-56.6 0-15.6-15.6-15.6-40.9 0-56.6L455.4 456 271.8 272.4c-15.6-15.6-15.6-40.9 0-56.6 15.6-15.6 40.9-15.6 56.6 0L512 399.4l183.6-183.6c15.6-15.6 40.9-15.6 56.6 0 15.6 15.6 15.6 40.9 0 56.6L568.6 456l183.6 183.6c15.6 15.6 15.6 40.9 0 56.6z"
                        fill="#ff4d4f"
                      />
                    </svg>
                  </div> -->
                </div>

                <div v-else class="upload-placeholder">
                  <span>点击上传图片或按Ctrl+V粘贴</span>
                </div>
              </div>
            </td>
            <td class="tg-0lax1" colspan="4">
              <div>焊接位置POSITION</div>
              <div
                style="display: flex; align-items: center"
                @contextmenu="handleRightClick($event, $el, form.wpsNoRev + '-bw')"
              >
                对接接头位置Position of BW
                <el-form-item
                  prop="bw"
                  style="margin-left: 8px; flex: 1; margin-bottom: 0"
                >
                  <el-input
                    placeholder=""
                    v-model="form.bw"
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
              <div
                style="display: flex; align-items: center"
                @contextmenu="handleRightClick($event, $el, form.wpsNoRev + '-fw')"
              >
                角接头位置Position of FW
                <el-form-item
                  prop="fw"
                  style="margin-left: 8px; flex: 1; margin-bottom: 0"
                >
                  <el-input
                    placeholder=""
                    v-model="form.fw"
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
              <div
                style="
                  display: flex;
                  align-items: center;
                  color: #000;
                  border-bottom: 1px solid #dcdfe6;
                "
                @contextmenu="
                  handleRightClick($event, $el, form.wpsNoRev + '-progression')
                "
              >
                立焊方向progression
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
                      >向上Up
                    </el-checkbox>
                    <el-checkbox
                      :model-value="isMultiCheckboxChecked('progression', '向下Down')"
                      style="margin-left: 8px"
                      @change="
                        checked => toggleMultiCheckbox('progression', '向下Down', checked)
                      "
                      >向下Down
                    </el-checkbox>
                  </div>
                </el-form-item>
              </div>
            </td>
            <td class="tg-0lax1" colspan="7" rowspan="2">
              <div style="width: 100%">
                <table style="width: 100%; border: none; border-collapse: collapse">
                  <colgroup>
                    <col style="width: 30%" />
                    <col style="width: 20%" />
                    <col style="width: 20%" />
                    <col style="width: 30%" />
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
                        <span>气体 GAS</span>
                      </td>
                      <td
                        colspan="3"
                        style="border: none; padding: 0; text-align: center"
                      >
                        <span>百分比组成<br />Percent Composition</span>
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
                        <span style="margin-top: 6px">气体<br />Gas(es)</span>
                      </td>
                      <td
                        style="
                          border: none;
                          padding: 0;
                          text-align: center;
                          margin-top: 6px;
                        "
                      >
                        <span style="margin-top: 6px">混合比<br />Mixture</span>
                      </td>
                      <td
                        style="
                          border: none;
                          padding: 0;
                          text-align: center;
                          margin-top: 6px;
                        "
                      >
                        <span style="margin-top: 6px">流量<br />Flow Rate</span>
                      </td>
                    </tr>
                    <tr>
                      <td
                        style="border: none; padding: 0; text-align: left; height: 19px"
                      ></td>
                    </tr>
                    <tr>
                      <td style="border: none; padding: 0; text-align: left">
                        <span style="margin-top: 4px">保护气Shielding</span>
                      </td>
                      <td
                        style="border: none; padding: 0; text-align: center"
                        @contextmenu="
                          handleRightClick($event, $el, form.wpsNoRev + '-shieldingGas')
                        "
                      >
                        <el-form-item
                          prop="shieldingGas"
                          style="padding: 0 1.5px; flex: 1; margin-bottom: 0"
                        >
                          <GbGasAutocomplete
                            v-model="form.shieldingGas"
                            v-model:linked-value="form.shieldingMixture"
                            storage-key="wpss_gb_shielding_gas_options"
                            field-type="gas"
                            :input-style="wpsGasInputStyle"
                          />
                        </el-form-item>
                      </td>
                      <td
                        style="border: none; padding: 0; text-align: center"
                        @contextmenu="
                          handleRightClick(
                            $event,
                            $el,
                            form.wpsNoRev + '-shieldingMixture',
                          )
                        "
                      >
                        <el-form-item
                          prop="shieldingMixture"
                          style="padding: 0 1.5px; flex: 1; margin-bottom: 0"
                        >
                          <GbGasAutocomplete
                            v-model="form.shieldingMixture"
                            storage-key="wpss_gb_shielding_gas_options"
                            field-type="mixture"
                            :parent-gas="form.shieldingGas"
                            :input-style="wpsGasInputStyle"
                          />
                        </el-form-item>
                      </td>
                      <td
                        style="border: none; padding: 0; text-align: center"
                        @contextmenu="
                          handleRightClick($event, $el, form.wpsNoRev + '-shieldingRate')
                        "
                      >
                        <el-form-item
                          prop="shieldingRate"
                          style="padding: 0 1.5px; flex: 1; margin-bottom: 0"
                        >
                          <el-input
                            placeholder=""
                            v-model="form.shieldingRate"
                            :style="{
                              '--el-input-border-color': 'transparent',
                              border: 'none',
                              borderBottom: '1px solid #333',
                              borderRadius: 0,
                              boxShadow: 'none',
                            }"
                          >
                            <template #append>L/min</template>
                          </el-input>
                        </el-form-item>
                      </td>
                    </tr>
                    <tr>
                      <td style="border: none; padding: 0; text-align: left">
                        <span style="margin-top: 4px">尾保护气Trailing</span>
                      </td>
                      <td
                        style="border: none; padding: 0; text-align: center"
                        @contextmenu="
                          handleRightClick($event, $el, form.wpsNoRev + '-trailingGas')
                        "
                      >
                        <el-form-item
                          prop="trailingGas"
                          style="padding: 0 1.5px; flex: 1; margin-bottom: 0"
                        >
                          <GbGasAutocomplete
                            v-model="form.trailingGas"
                            v-model:linked-value="form.trailingMixture"
                            storage-key="wpss_gb_trailing_gas_options"
                            field-type="gas"
                            :input-style="wpsGasInputStyle"
                          />
                        </el-form-item>
                      </td>
                      <td
                        style="border: none; padding: 0; text-align: center"
                        @contextmenu="
                          handleRightClick(
                            $event,
                            $el,
                            form.wpsNoRev + '-trailingMixture',
                          )
                        "
                      >
                        <el-form-item
                          prop="trailingMixture"
                          style="padding: 0 1.5px; flex: 1; margin-bottom: 0"
                        >
                          <GbGasAutocomplete
                            v-model="form.trailingMixture"
                            storage-key="wpss_gb_trailing_gas_options"
                            field-type="mixture"
                            :parent-gas="form.trailingGas"
                            :input-style="wpsGasInputStyle"
                          />
                        </el-form-item>
                      </td>
                      <td
                        style="border: none; padding: 0; text-align: center"
                        @contextmenu="
                          handleRightClick($event, $el, form.wpsNoRev + '-trailingRate')
                        "
                      >
                        <el-form-item
                          prop="trailingRate"
                          style="padding: 0 1.5px; flex: 1; margin-bottom: 0"
                        >
                          <el-input
                            placeholder=""
                            v-model="form.trailingRate"
                            :style="{
                              '--el-input-border-color': 'transparent',
                              border: 'none',
                              borderBottom: '1px solid #333',
                              borderRadius: 0,
                              boxShadow: 'none',
                            }"
                          >
                            <template #append>L/min</template>
                          </el-input>
                        </el-form-item>
                      </td>
                    </tr>
                    <tr>
                      <td style="border: none; padding: 0; text-align: left">
                        <span style="margin-top: 4px">背保护气Backing</span>
                      </td>
                      <td style="border: none; padding: 0; text-align: center">
                        <el-form-item
                          prop="backingGas"
                          style="padding: 0 1.5px; flex: 1; margin-bottom: 0"
                        >
                          <GbGasAutocomplete
                            v-model="form.backingGas"
                            v-model:linked-value="form.backingMixture"
                            storage-key="wpss_gb_backing_gas_options"
                            field-type="gas"
                            :input-style="wpsGasInputStyle"
                          />
                        </el-form-item>
                      </td>
                      <td style="border: none; padding: 0; text-align: center">
                        <el-form-item
                          prop="backingMixture"
                          style="padding: 0 1.5px; flex: 1; margin-bottom: 0"
                        >
                          <GbGasAutocomplete
                            v-model="form.backingMixture"
                            storage-key="wpss_gb_backing_gas_options"
                            field-type="mixture"
                            :parent-gas="form.backingGas"
                            :input-style="wpsGasInputStyle"
                          />
                        </el-form-item>
                      </td>
                      <td style="border: none; padding: 0; text-align: center">
                        <el-form-item
                          prop="backingRate"
                          style="padding: 0 1.5px; flex: 1; margin-bottom: 0"
                        >
                          <el-input
                            placeholder=""
                            v-model="form.backingRate"
                            :style="{
                              '--el-input-border-color': 'transparent',
                              border: 'none',
                              borderBottom: '1px solid #333',
                              borderRadius: 0,
                              boxShadow: 'none',
                            }"
                          >
                            <template #append>L/min</template>
                          </el-input>
                        </el-form-item>
                      </td>
                    </tr>
                    <tr>
                      <td style="border: none; padding: 0; text-align: left">
                        <span style="margin-top: 4px">等离子气Plasma</span>
                      </td>
                      <td style="border: none; padding: 0; text-align: center">
                        <el-form-item
                          prop="plasmaGas"
                          style="padding: 0 1.5px; flex: 1; margin-bottom: 0"
                        >
                          <GbGasAutocomplete
                            v-model="form.plasmaGas"
                            v-model:linked-value="form.plasmaMixture"
                            storage-key="wpss_gb_plasma_gas_options"
                            field-type="gas"
                            :input-style="wpsGasInputStyle"
                          />
                        </el-form-item>
                      </td>
                      <td style="border: none; padding: 0; text-align: center">
                        <el-form-item
                          prop="plasmaMixture"
                          style="padding: 0 1.5px; flex: 1; margin-bottom: 0"
                        >
                          <GbGasAutocomplete
                            v-model="form.plasmaMixture"
                            storage-key="wpss_gb_plasma_gas_options"
                            field-type="mixture"
                            :parent-gas="form.plasmaGas"
                            :input-style="wpsGasInputStyle"
                          />
                        </el-form-item>
                      </td>
                      <td style="border: none; padding: 0; text-align: center">
                        <el-form-item
                          prop="plasmaRate"
                          style="padding: 0 1.5px; flex: 1; margin-bottom: 0"
                        >
                          <el-input
                            placeholder=""
                            v-model="form.plasmaRate"
                            :style="{
                              '--el-input-border-color': 'transparent',
                              border: 'none',
                              borderBottom: '1px solid #333',
                              borderRadius: 0,
                              boxShadow: 'none',
                            }"
                          >
                            <template #append>L/min</template>
                          </el-input>
                        </el-form-item>
                      </td>
                    </tr>
                    <tr>
                      <td style="border: none; padding: 0; text-align: left">
                        <span style="margin-top: 4px">其他Other</span>
                      </td>
                      <td
                        style="border: none; padding: 0; text-align: center"
                        @contextmenu="
                          handleRightClick($event, $el, form.wpsNoRev + '-otherGas')
                        "
                      >
                        <el-form-item
                          prop="otherGas"
                          style="padding: 0 1.5px; flex: 1; margin-bottom: 0"
                        >
                          <GbGasAutocomplete
                            v-model="form.otherGas"
                            v-model:linked-value="form.otherMixture"
                            storage-key="wpss_gb_other_gas_options"
                            field-type="gas"
                            :input-style="wpsGasInputStyle"
                          />
                        </el-form-item>
                      </td>
                      <td
                        style="border: none; padding: 0; text-align: center"
                        @contextmenu="
                          handleRightClick($event, $el, form.wpsNoRev + '-otherMixture')
                        "
                      >
                        <el-form-item
                          prop="otherMixture"
                          style="padding: 0 1.5px; flex: 1; margin-bottom: 0"
                        >
                          <GbGasAutocomplete
                            v-model="form.otherMixture"
                            storage-key="wpss_gb_other_gas_options"
                            field-type="mixture"
                            :parent-gas="form.otherGas"
                            :input-style="wpsGasInputStyle"
                          />
                        </el-form-item>
                      </td>
                      <td
                        style="border: none; padding: 0; text-align: center"
                        @contextmenu="
                          handleRightClick($event, $el, form.wpsNoRev + '-otherRate')
                        "
                      >
                        <el-form-item
                          prop="otherRate"
                          style="padding: 0 1.5px; flex: 1; margin-bottom: 0"
                        >
                          <el-input
                            placeholder=""
                            v-model="form.otherRate"
                            :style="{
                              '--el-input-border-color': 'transparent',
                              border: 'none',
                              borderBottom: '1px solid #333',
                              borderRadius: 0,
                              boxShadow: 'none',
                            }"
                          >
                            <template #append>L/min</template>
                          </el-input>
                        </el-form-item>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </td>
          </tr>
          <tr>
            <td class="tg-0lax1" colspan="4">
              <div>预热PREHEAT</div>
              <div style="display: flex; align-items: center">
                最小预热温度Preheat Temp., Min.
                <el-form-item
                  prop="minTemp"
                  style="margin-left: 8px; flex: 1; margin-bottom: 0"
                >
                  <GbGasAutocomplete
                    v-model="form.minTemp"
                    storage-key="wpss_gb_min_preheat_temp_options"
                    field-type="gas"
                    :auto-fill-map="{}"
                    :input-style="wpsGasInputStyle"
                  >
                    <template #append>℃</template>
                  </GbGasAutocomplete>
                </el-form-item>
              </div>
              <div style="display: flex; align-items: center">
                最大层间温度Inter-pass Temp., Max.
                <el-form-item
                  prop="maxTemp"
                  style="margin-left: 8px; flex: 1; margin-bottom: 0"
                >
                  <GbGasAutocomplete
                    v-model="form.maxTemp"
                    storage-key="wpss_gb_max_preheat_temp_options"
                    field-type="gas"
                    :auto-fill-map="{}"
                    :input-style="wpsGasInputStyle"
                  >
                    <template #append>℃</template>
                  </GbGasAutocomplete>

                  <!-- <el-autocomplete
                    placeholder=""
                    v-model="form.maxTemp"
                    clearable
                    :fetch-suggestions="queryMaxInterPassTempSuggestions"
                    :trigger-on-focus="true"
                    style="width: 100%"
                    :style="{
                      '--el-input-border-color': 'transparent',
                      border: 'none',
                      borderBottom: '1px solid #333',
                      borderRadius: 0,
                      boxShadow: 'none',
                    }"
                  >
                    <template #append>℃</template>
                  </el-autocomplete> -->
                </el-form-item>
              </div>
              <div style="display: flex; align-items: center">
                保持预热时间Maintenance Time
                <el-form-item
                  prop="maintenanceTime"
                  style="margin-left: 8px; flex: 1; margin-bottom: 0"
                >
                  <el-autocomplete
                    placeholder=""
                    v-model="form.maintenanceTime"
                    clearable
                    :fetch-suggestions="querymaintenanceTimeSuggestions"
                    :trigger-on-focus="true"
                    style="width: 100%"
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
              <div style="display: flex; align-items: center; margin-bottom: 2px">
                加热方式Heating Method
                <el-form-item
                  prop="heatingMethod"
                  style="margin-left: 8px; flex: 1; margin-bottom: 0"
                >
                  <el-autocomplete
                    placeholder=""
                    v-model="form.heatingMethod"
                    clearable
                    :fetch-suggestions="queryHeatingMethodSuggestions"
                    :trigger-on-focus="true"
                    style="width: 100%"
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
            <td class="tg-0lax" colspan="4">
              <div>后热POST HEAT</div>
              <div style="display: flex; align-items: center">
                后热温度Post-heat Temperature
                <el-form-item
                  prop="postHeatTemperature"
                  style="margin-left: 8px; flex: 1; margin-bottom: 0"
                >
                  <el-input
                    placeholder=""
                    v-model="form.postHeatTemperature"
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
              <div style="display: flex; align-items: center; margin-bottom: 2px">
                后热保温时间Maintenance Time
                <el-form-item
                  prop="postMaintenanceTime"
                  style="margin-left: 8px; flex: 1; margin-bottom: 0"
                >
                  <el-input
                    placeholder=""
                    v-model="form.postMaintenanceTime"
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
            <td class="tg-0lax" colspan="6">
              <div>焊后热处理POST WELD HEAT TREATMENT</div>
              <div style="display: flex; align-items: center">
                热处理温度Temperature
                <el-form-item
                  prop="weldTemperature"
                  style="margin-left: 8px; flex: 1; margin-bottom: 0"
                >
                  <el-autocomplete
                    placeholder=""
                    v-model="form.weldTemperature"
                    clearable
                    :fetch-suggestions="queryweldTemperatureSuggestions"
                    :trigger-on-focus="true"
                    style="width: 100%"
                    :style="{
                      '--el-input-border-color': 'transparent',
                      border: 'none',
                      borderBottom: '1px solid #333',
                      borderRadius: 0,
                      boxShadow: 'none',
                    }"
                  />
                  <!--                  <el-input
                                    placeholder=""
                                    v-model="form.weldTemperature"

                                    :style="{
                                      '&#45;&#45;el-input-border-color': 'transparent',
                                      border: 'none',
                                      borderBottom: '1px solid #333',
                                      borderRadius: 0,
                                      boxShadow: 'none',
                                    }"
                                  />-->
                </el-form-item>
              </div>
              <div
                style="display: flex; align-items: center; margin-bottom: 2px"
                @contextmenu="handleRightClick($event, $el, form.wpsNoRev + '-weldTime')"
              >
                保温时间Time
                <el-form-item
                  prop="weldTime"
                  style="margin-left: 8px; flex: 1; margin-bottom: 0"
                >
                  <el-autocomplete
                    placeholder=""
                    v-model="form.weldTime"
                    clearable
                    :fetch-suggestions="queryweldTimeSuggestions"
                    :trigger-on-focus="true"
                    style="width: 100%"
                    :style="{
                      '--el-input-border-color': 'transparent',
                      border: 'none',
                      borderBottom: '1px solid #333',
                      borderRadius: 0,
                      boxShadow: 'none',
                    }"
                  />
                  <!--                  <el-input
                                    placeholder=""
                                    v-model="form.weldTime"

                                    :style="{
                                      '&#45;&#45;el-input-border-color': 'transparent',
                                      border: 'none',
                                      borderBottom: '1px solid #333',
                                      borderRadius: 0,
                                      boxShadow: 'none',
                                    }"
                                  />-->
                </el-form-item>
              </div>
            </td>
          </tr>
          <tr>
            <td class="tg-0lax" colspan="3">
              <div>
                母材类/组别<br />
                <span style="font-size: 11px; font-family: 宋体, sans-serif"
                  >Base Metal Category/Group No.</span
                >
              </div>
            </td>
            <td
              v-no-shadow
              class="tg-0lax no-show-underline comma-wrap-cell flat-input-cell"
              colspan="3"
              @contextmenu="handleRightClick($event, $el, form.wpsNoRev + '-basicMetal')"
            >
              <div class="cell-line base-metal-group-fields">
                <el-form-item prop="basicMetal">
                  <GbGasAutocomplete
                    :model-value="commaLineText(form.basicMetal)"
                    type="textarea"
                    :autosize="{ minRows: 1, maxRows: 8 }"
                    storage-key="wpss_gb_base_metal_options"
                    field-type="gas"
                    :auto-fill-map="{}"
                    :input-style="wpsNoBorderInputStyle"
                    @update:model-value="
                      value => (form.basicMetal = lineTextToComma(value))
                    "
                  />
                </el-form-item>
              </div>
            </td>
            <td class="tg-0lax onprint" colspan="10" rowspan="7">
              <div>技术措施TECHNIQUE</div>
              <table style="width: 100%; border: none; border-collapse: collapse">
                <colgroup>
                  <col style="width: 50%" />
                  <col style="width: 50%" />
                </colgroup>
                <tr
                  @contextmenu="
                    handleRightClick($event, $el, form.wpsNoRev + '-stringOrWeaveBead')
                  "
                >
                  <td style="border: none; padding: 0; text-align: left" colspan="6">
                    <div style="display: flex; align-items: center">
                      摆动焊或不摆动焊
                      <span
                        style="
                          font-size: 11px;
                          font-family: 宋体, sans-serif;
                          margin-left: 3px;
                        "
                      >
                        String or Weave Bead</span
                      >

                      <el-form-item
                        prop="stringOrWeaveBead"
                        style="margin-left: 8px; flex: 1; margin-bottom: 0"
                      >
                        <el-checkbox
                          :model-value="
                            isMultiCheckboxChecked('stringOrWeaveBead', '直进焊')
                          "
                          style="margin: 0px 8px"
                          @change="
                            checked =>
                              toggleMultiCheckbox('stringOrWeaveBead', '直进焊', checked)
                          "
                        >
                          <span style="font-size: 11px; margin-left: 5px">
                            直进焊 String Bead</span
                          >
                        </el-checkbox>
                        <!-- <el-form-item prop="stringBeadBk">
                        <el-input
                          placeholder=""
                          :style="{
                            '--el-input-border-color': 'transparent',
                            border: 'none',
                            borderBottom: '1px solid #333',
                            borderRadius: 0,
                            boxShadow: 'none',
                            width: '60px',
                          }"
                          v-model="form.stringBeadBk"
                        />
                      </el-form-item> -->
                        <el-checkbox
                          :model-value="
                            isMultiCheckboxChecked('stringOrWeaveBead', '摆动焊')
                          "
                          @change="
                            checked =>
                              toggleMultiCheckbox('stringOrWeaveBead', '摆动焊', checked)
                          "
                        >
                          <span style="font-size: 11px; margin-left: 5px">
                            摆动焊 Weave Bead</span
                          >
                        </el-checkbox>
                        <el-form-item prop="weaveBeadBk">
                          <el-input
                            placeholder=""
                            :style="{
                              '--el-input-border-color': 'transparent',
                              border: 'none',
                              borderBottom: '1px solid #333',
                              borderRadius: 0,
                              boxShadow: 'none',
                              width: '255px',
                            }"
                            v-model="form.weaveBeadBk"
                          />
                        </el-form-item>
                      </el-form-item>
                    </div>
                  </td>
                  <!-- <td style="border: none; padding: 0; text-align: left" colspan="5">

                  </td> -->
                </tr>
                <tr
                  @contextmenu="
                    handleRightClick($event, $el, form.wpsNoRev + '-oscillation')
                  "
                >
                  <td style="border: none; padding: 0; text-align: left" colspan="6">
                    <div style="display: flex; align-items: center">
                      摆动参数
                      <span
                        style="
                          font-size: 11px;
                          font-family: 宋体, sans-serif;
                          margin-left: 3px;
                        "
                        >oscillation</span
                      >
                      <el-form-item
                        prop="oscillation"
                        style="
                          margin-left: 8px;
                          flex: 1;
                          margin-bottom: 0;
                          margin-right: 8px;
                        "
                      >
                        <GbGasAutocomplete
                          v-model="form.oscillation"
                          storage-key="wpss_gb_max_oscillation_options"
                          field-type="gas"
                          :auto-fill-map="{}"
                          :input-style="wpsGasInputStyle"
                        >
                        </GbGasAutocomplete>

                        <!-- <el-input
                        placeholder=""
                        v-model="form.oscillation"
                        :style="{
                          width: '100%',
                          '--el-input-border-color': 'transparent',
                          border: 'none',
                          borderBottom: '1px solid #333',
                          borderRadius: 0,
                          boxShadow: 'none',
                        }"
                      /> -->
                      </el-form-item>
                    </div>
                  </td>
                  <!-- <td style="border: none; padding: 0; text-align: left">

                  </td> -->
                </tr>
                <tr
                  @contextmenu="
                    handleRightClick(
                      $event,
                      $el,
                      form.wpsNoRev + '-initialAndInterPassCleanir',
                    )
                  "
                >
                  <td style="border: none; padding: 0; text-align: left" colspan="6">
                    <div style="display: flex; align-items: center">
                      焊前清理和层间清理
                      <span
                        style="
                          font-size: 11px;
                          font-family: 宋体, sans-serif;
                          margin-left: 3px;
                        "
                        >Initial and Inter-pass Cleanir</span
                      >
                      <el-form-item
                        prop="initialAndInterPassCleanir"
                        style="
                          margin-left: 8px;
                          flex: 1;
                          margin-bottom: 0;
                          border-bottom: 1px solid #000;
                          margin-right: 5px;
                        "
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
                        >
                          <span style="font-size: 11px; margin-left: 5px"
                            >打磨 Grinding</span
                          >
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
                        >
                          <span style="font-size: 11px; margin-left: 5px"
                            >刷 Brushing</span
                          >
                        </el-checkbox>
                        <el-checkbox
                          :model-value="
                            isMultiCheckboxChecked(
                              'initialAndInterPassCleanir',
                              '熔剂清洗',
                            )
                          "
                          @change="
                            checked =>
                              toggleMultiCheckbox(
                                'initialAndInterPassCleanir',
                                '熔剂清洗',
                                checked,
                              )
                          "
                        >
                          <span style="font-size: 11px; margin-left: 5px"
                            >熔剂清洗 Solvent Cleaning</span
                          >
                        </el-checkbox>
                      </el-form-item>
                    </div>
                  </td>
                  <!-- <td style="border: none; padding: 0; text-align: left">

                  </td> -->
                </tr>
                <tr
                  @contextmenu="
                    handleRightClick($event, $el, form.wpsNoRev + '-methodOfBackGouging')
                  "
                >
                  <td style="border: none; padding: 0; text-align: left" colspan="6">
                    <div style="display: flex; align-items: center">
                      背面清根方法
                      <span
                        style="
                          font-size: 11px;
                          font-family: 宋体, sans-serif;
                          margin-left: 3px;
                        "
                        >Method of Back Gouging</span
                      >
                      <el-form-item
                        prop="methodOfBackGouging"
                        style="
                          margin-left: 8px;
                          flex: 1;
                          margin-bottom: 0;
                          border-bottom: 1px solid #000;
                          margin-right: 5px;
                        "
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
                        >
                          <span style="font-size: 11px; margin-left: 5px"
                            >碳弧气刨 Carbon Arc Gouging</span
                          >
                        </el-checkbox>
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
                        >
                          <span style="font-size: 11px; margin-left: 5px"
                            >等离子气刨 Plasma Gouging</span
                          >
                        </el-checkbox>
                        <el-checkbox
                          :model-value="
                            isMultiCheckboxChecked('methodOfBackGouging', '打磨')
                          "
                          @change="
                            checked =>
                              toggleMultiCheckbox('methodOfBackGouging', '打磨', checked)
                          "
                        >
                          <span style="font-size: 11px; margin-left: 5px"
                            >打磨 Grinding</span
                          >
                        </el-checkbox>
                      </el-form-item>
                    </div>
                  </td>
                  <!-- <td style="border: none; padding: 0; text-align: left" colspan="5">

                  </td> -->
                </tr>
                <tr
                  @contextmenu="
                    handleRightClick($event, $el, form.wpsNoRev + '-multipleOrSinglePass')
                  "
                >
                  <td style="border: none; padding: 0; text-align: left" colspan="6">
                    <div style="display: flex; align-items: center">
                      单道焊或多道焊（每面）
                      <span
                        style="
                          font-size: 11px;
                          font-family: 宋体, sans-serif;
                          margin-left: 3px;
                        "
                        >Multiple or Single Pass (per side)</span
                      >
                      <el-form-item
                        prop="multipleOrSinglePass"
                        style="
                          margin-left: 8px;
                          flex: 1;
                          margin-bottom: 0;
                          border-bottom: 1px solid #000;
                          margin-right: 5px;
                        "
                      >
                        <el-checkbox
                          :model-value="
                            isMultiCheckboxChecked('multipleOrSinglePass', '单道焊')
                          "
                          @change="
                            checked =>
                              toggleMultiCheckbox(
                                'multipleOrSinglePass',
                                '单道焊',
                                checked,
                              )
                          "
                        >
                          <span style="font-size: 11px; margin-left: 5px"
                            >单道焊 Single Pass</span
                          >
                        </el-checkbox>
                        <el-checkbox
                          :model-value="
                            isMultiCheckboxChecked('multipleOrSinglePass', '多道焊')
                          "
                          style="margin-left: 8px"
                          @change="
                            checked =>
                              toggleMultiCheckbox(
                                'multipleOrSinglePass',
                                '多道焊',
                                checked,
                              )
                          "
                        >
                          <span style="font-size: 11px; margin-left: 5px"
                            >多道焊 Multiple Passes</span
                          >
                        </el-checkbox>
                      </el-form-item>
                    </div>
                  </td>
                  <!-- <td style="border: none; padding: 0; text-align: left">

                  </td> -->
                </tr>
                <tr
                  @contextmenu="
                    handleRightClick(
                      $event,
                      $el,
                      form.wpsNoRev + '-multipleOrSingleElectrode',
                    )
                  "
                >
                  <td style="border: none; padding: 0; text-align: left" colspan="6">
                    <div style="display: flex; align-items: center">
                      单丝焊或多丝焊
                      <span
                        style="
                          font-size: 11px;
                          font-family: 宋体, sans-serif;
                          margin-left: 3px;
                        "
                        >Multiple or Single Electrode</span
                      >
                      <el-form-item
                        prop="multipleOrSingleElectrode"
                        style="
                          margin-left: 8px;
                          flex: 1;
                          margin-bottom: 0;
                          border-bottom: 1px solid #000;
                          margin-right: 5px;
                        "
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
                        >
                          <span style="font-size: 11px; margin-left: 5px"
                            >单丝焊 Single Electrode</span
                          >
                        </el-checkbox>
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
                        >
                          <span style="font-size: 11px; margin-left: 5px"
                            >多丝焊Multiple Electrode</span
                          >
                        </el-checkbox>
                      </el-form-item>
                    </div>
                  </td>
                  <td style="border: none; padding: 0; text-align: left"></td>
                </tr>
                <tr
                  @contextmenu="
                    handleRightClick(
                      $event,
                      $el,
                      form.wpsNoRev + '-contactTubeToWorkDistance',
                    )
                  "
                >
                  <td style="border: none; padding: 0; text-align: left" colspan="6">
                    <div style="display: flex; align-items: center">
                      导电嘴至工件距离(mm)
                      <span
                        style="
                          font-size: 11px;
                          font-family: 宋体, sans-serif;
                          margin-left: 3px;
                        "
                        >Contact Tube to Work Distance</span
                      >
                      <el-form-item
                        prop="contactTubeToWorkDistance"
                        style="
                          margin-left: 8px;
                          flex: 1;
                          margin-bottom: 0;
                          margin-right: 8px;
                        "
                      >
                        <GbGasAutocomplete
                          v-model="form.contactTubeToWorkDistance"
                          storage-key="wpss_gb_contact_tube_distance_options"
                          field-type="gas"
                          :auto-fill-map="{}"
                          :input-style="wpsGasInputStyle"
                        >
                        </GbGasAutocomplete>

                        <!-- <el-input
                        placeholder=""
                        v-model="form.contactTubeToWorkDistance"
                        :style="{
                          '--el-input-border-color': 'transparent',
                          border: 'none',
                          borderBottom: '1px solid #333',
                          borderRadius: 0,
                          boxShadow: 'none',
                        }"
                      /> -->
                      </el-form-item>
                    </div>
                  </td>
                  <!-- <td style="border: none; padding: 0; text-align: left">

                  </td> -->
                </tr>
                <tr
                  @contextmenu="handleRightClick($event, $el, form.wpsNoRev + '-peening')"
                >
                  <td style="border: none; padding: 0; text-align: left" colspan="6">
                    <div style="display: flex; align-items: center">
                      锤击
                      <span
                        style="
                          font-size: 11px;
                          font-family: 宋体, sans-serif;
                          margin-left: 3px;
                        "
                        >Peening</span
                      >
                      <el-form-item
                        prop="peening"
                        style="
                          margin-left: 8px;
                          flex: 1;
                          margin-bottom: 0;
                          margin-right: 8px;
                        "
                      >
                        <GbGasAutocomplete
                          v-model="form.peening"
                          storage-key="wpss_gb_peening_options"
                          field-type="gas"
                          :auto-fill-map="{}"
                          :input-style="wpsGasInputStyle"
                        >
                        </GbGasAutocomplete>
                        <!-- <el-input
                        placeholder=""
                        v-model="form.peening"
                        :style="{
                          '--el-input-border-color': 'transparent',
                          border: 'none',
                          borderBottom: '1px solid #333',
                          borderRadius: 0,
                          boxShadow: 'none',
                        }"
                      /> -->
                      </el-form-item>
                    </div>
                  </td>
                  <!-- <td style="border: none; padding: 0; text-align: left">

                  </td> -->
                </tr>
                <tr
                  @contextmenu="
                    handleRightClick($event, $el, form.wpsNoRev + '-typeOfTTSJoint')
                  "
                >
                  <td style="border: none; padding: 0; text-align: left" colspan="6">
                    <div style="display: flex; align-items: center">
                      换热管与管板的连接方式
                      <span
                        style="
                          font-size: 11px;
                          font-family: 宋体, sans-serif;
                          margin-left: 3px;
                        "
                        >Type of TTS Joint</span
                      >
                      <el-form-item
                        prop="typeOfTTSJoint"
                        style="
                          margin-left: 8px;
                          flex: 1;
                          margin-bottom: 0;
                          margin-right: 8px;
                        "
                      >
                        <GbGasAutocomplete
                          v-model="form.typeOfTTSJoint"
                          storage-key="wpss_gb_type_ttsjoint_options"
                          field-type="gas"
                          :auto-fill-map="{}"
                          :input-style="wpsGasInputStyle"
                        >
                        </GbGasAutocomplete>

                        <!-- <el-input
                        placeholder=""
                        v-model="form.typeOfTTSJoint"
                        :style="{
                          '--el-input-border-color': 'transparent',
                          border: 'none',
                          borderBottom: '1px solid #333',
                          borderRadius: 0,
                          boxShadow: 'none',
                        }"
                      /> -->
                      </el-form-item>
                    </div>
                  </td>
                  <!-- <td style="border: none; padding: 0; text-align: left">

                  </td> -->
                </tr>
                <tr
                  @contextmenu="
                    handleRightClick(
                      $event,
                      $el,
                      form.wpsNoRev + '-methodOfCleanForTTSJoint',
                    )
                  "
                >
                  <td style="border: none; padding: 0; text-align: left" colspan="6">
                    <div style="display: flex; align-items: center">
                      换热管与管板接头的清理方法
                      <span
                        style="
                          font-size: 11px;
                          font-family: 宋体, sans-serif;
                          margin-left: 3px;
                        "
                        >Method of clean for TTS Joint</span
                      >
                      <el-form-item
                        prop="methodOfCleanForTTSJoint"
                        style="
                          margin-left: 8px;
                          flex: 1;
                          margin-bottom: 0;
                          margin-right: 8px;
                        "
                      >
                        <GbGasAutocomplete
                          v-model="form.methodOfCleanForTTSJoint"
                          storage-key="wpss_gb_method_clean_ttsjoint_options"
                          field-type="gas"
                          :auto-fill-map="{}"
                          :input-style="wpsGasInputStyle"
                        >
                        </GbGasAutocomplete>

                        <!-- <el-input
                        placeholder=""
                        v-model="form.methodOfCleanForTTSJoint"
                        :style="{
                          '--el-input-border-color': 'transparent',
                          border: 'none',
                          borderBottom: '1px solid #333',
                          borderRadius: 0,
                          boxShadow: 'none',
                        }"
                      /> -->
                      </el-form-item>
                    </div>
                  </td>
                  <td style="border: none; padding: 0; text-align: left"></td>
                </tr>
                <tr
                  @contextmenu="
                    handleRightClick($event, $el, form.wpsNoRev + '-preplacedMetalLiners')
                  "
                >
                  <td style="border: none; padding: 0; text-align: left" colspan="6">
                    <div style="display: flex; align-items: center">
                      预置金属衬套
                      <span
                        style="
                          font-size: 11px;
                          font-family: 宋体, sans-serif;
                          margin-left: 3px;
                        "
                        >Preplaced Metal Liners</span
                      >
                      <el-form-item
                        prop="preplacedMetalLiners"
                        style="
                          margin-left: 8px;
                          flex: 1;
                          margin-bottom: 0;
                          margin-right: 8px;
                        "
                      >
                        <GbGasAutocomplete
                          v-model="form.preplacedMetalLiners"
                          storage-key="wpss_gb_preplaced_metalLiners_options"
                          field-type="gas"
                          :auto-fill-map="{}"
                          :input-style="wpsGasInputStyle"
                        >
                        </GbGasAutocomplete>

                        <!-- <el-input
                        placeholder=""
                        v-model="form.preplacedMetalLiners"
                        :style="{
                          '--el-input-border-color': 'transparent',
                          border: 'none',
                          borderBottom: '1px solid #333',
                          borderRadius: 0,
                          boxShadow: 'none',
                        }"
                      /> -->
                      </el-form-item>
                    </div>
                  </td>
                  <td style="border: none; padding: 0; text-align: left"></td>
                </tr>
                <tr
                  @contextmenu="
                    handleRightClick(
                      $event,
                      $el,
                      form.wpsNoRev + '-shapePreplacedMetalLiners',
                    )
                  "
                >
                  <td style="border: none; padding: 0; text-align: left">
                    预置金属衬套的形状与尺寸
                    <span style="font-size: 11px; font-family: 宋体, sans-serif"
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
                      <GbGasAutocomplete
                        v-model="form.shapePreplacedMetalLiners"
                        storage-key="wpss_gb_shape_preplaced_metalLiners_options"
                        field-type="gas"
                        :auto-fill-map="{}"
                        :input-style="wpsGasInputStyle"
                      >
                      </GbGasAutocomplete>

                      <!-- <el-input
                        placeholder=""
                        v-model="form.shapePreplacedMetalLiners"
                        :style="{
                          '--el-input-border-color': 'transparent',
                          border: 'none',
                          borderBottom: '1px solid #333',
                          borderRadius: 0,
                          boxShadow: 'none',
                        }"
                      /> -->
                    </el-form-item>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td class="tg-0lax" colspan="3">
              <div>
                对接接头焊件母材厚度范围(mm)<br />
                <span style="font-size: 12px; font-family: 宋体, sans-serif"
                  >Base Metal Thinckness Range of BW</span
                >
              </div>
            </td>
            <td
              class="tg-0lax no-show-underline"
              colspan="3"
              @contextmenu="
                handleRightClick($event, $el, form.wpsNoRev + '-thincknessRange')
              "
            >
              <el-form-item prop="thincknessRange">
                <el-autocomplete
                  placeholder=""
                  v-model="form.thincknessRange"
                  clearable
                  :fetch-suggestions="querythincknessRangeSuggestions"
                  :trigger-on-focus="true"
                  style="width: 100%"
                />
                <!--                <el-input
                                placeholder=""
                                v-model="form.thincknessRange"

                              />-->
              </el-form-item>
            </td>
          </tr>
          <tr>
            <td class="tg-0lax" colspan="3">
              <div>
                角接头焊件母材厚度范围(mm)<br />
                <span style="font-size: 12px; font-family: 宋体, sans-serif"
                  >Base Metal Thinckness Range of FW</span
                >
              </div>
            </td>
            <td
              class="tg-0lax no-show-underline"
              colspan="3"
              @contextmenu="
                handleRightClick($event, $el, form.wpsNoRev + '-thincknessRangeFw')
              "
            >
              <el-form-item prop="thincknessRangeFw">
                <el-autocomplete
                  placeholder=""
                  v-model="form.thincknessRangeFw"
                  clearable
                  :fetch-suggestions="querythincknessRangeFwSuggestions"
                  :trigger-on-focus="true"
                  style="width: 100%"
                />
                <!--                <el-input
                                placeholder=""
                                v-model="form.thincknessRangeFw"

                              />-->
              </el-form-item>
            </td>
          </tr>
          <tr>
            <td class="tg-0lax" colspan="3">
              <div>
                管子直径、壁厚范围(mm)<br />
                <span style="font-size: 11px; font-family: 宋体, sans-serif"
                  >Diameter, Thickness Range of Pipe</span
                >
              </div>
            </td>
            <td
              class="tg-0lax no-show-underline"
              colspan="3"
              @contextmenu="
                handleRightClick($event, $el, form.wpsNoRev + '-diameterThicknessRange')
              "
            >
              <el-form-item prop="diameterThicknessRange">
                <el-autocomplete
                  placeholder=""
                  v-model="form.diameterThicknessRange"
                  clearable
                  :fetch-suggestions="querydiameterThicknessRangeSuggestions"
                  :trigger-on-focus="true"
                  style="width: 100%"
                />
              </el-form-item>
            </td>
          </tr>
          <tr>
            <td class="tg-0lax" colspan="3">
              <div>
                焊材分类代号<br />
                <span style="font-size: 11px; font-family: 宋体, sans-serif" F
                  >Filler Metal Category/Group No.</span
                >
              </div>
            </td>
            <td
              v-no-shadow
              class="tg-0lax no-show-underline comma-wrap-cell flat-input-cell"
              colspan="3"
              @contextmenu="
                handleRightClick($event, $el, form.wpsNoRev + '-fillerMetalGroupNo')
              "
            >
              <el-form-item prop="fillerMetalGroupNo">
                <el-autocomplete
                  class="flat-textarea"
                  placeholder=""
                  type="textarea"
                  :autosize="{ minRows: 1, maxRows: 8 }"
                  :model-value="commaLineText(form.fillerMetalGroupNo)"
                  :input-style="wpsNoBorderInputStyle"
                  clearable
                  :fetch-suggestions="queryfillerMetalGroupNoSuggestions"
                  :trigger-on-focus="true"
                  style="width: 100%"
                  @update:model-value="
                    value => (form.fillerMetalGroupNo = lineTextToComma(value))
                  "
                />
                <!--                <el-input
                                placeholder=""
                                v-model="form.fillerMetalGroupNo"

                              />-->
              </el-form-item>
            </td>
          </tr>
          <tr>
            <td class="tg-0lax" colspan="3">
              <div>
                对接接头焊件接头金属范围(mm)<br />
                <span style="font-size: 12px; font-family: 宋体, sans-serif"
                  >Deposited Thinckness Range of BW</span
                >
              </div>
            </td>
            <td
              class="tg-0lax no-show-underline flat-input-cell"
              colspan="3"
              @contextmenu="
                handleRightClick($event, $el, form.wpsNoRev + '-depositedThincknessRange')
              "
            >
              <el-form-item prop="depositedThincknessRange">
                <el-autocomplete
                  placeholder=""
                  v-model="form.depositedThincknessRange"
                  clearable
                  :fetch-suggestions="querydepositedThincknessRangeSuggestions"
                  :trigger-on-focus="true"
                  style="width: 100%"
                />
                <!--                <el-input
                                placeholder=""
                                v-model="form.depositedThincknessRange"

                              />-->
              </el-form-item>
            </td>
          </tr>
          <tr>
            <td class="tg-0lax" colspan="3">
              <div style="font-size: 10.5px">
                角接头焊件接头金属厚度范围
                <span style="font-size: 11px; font-family: 宋体, sans-serif">(mm)</span
                ><br />
                <span style="font-size: 12px; font-family: 宋体, sans-serif"
                  >Deposited Thinckness Range of FW</span
                >
              </div>
            </td>
            <td
              class="tg-0lax no-show-underline"
              colspan="3"
              @contextmenu="
                handleRightClick(
                  $event,
                  $el,
                  form.wpsNoRev + '-depositedThincknessRangeFw',
                )
              "
            >
              <el-form-item prop="depositedThincknessRangeFw">
                <!--                <el-input
                                placeholder=""
                                v-model="form.depositedThincknessRangeFw"

                              />-->
                <el-autocomplete
                  placeholder=""
                  v-model="form.depositedThincknessRangeFw"
                  clearable
                  :fetch-suggestions="querydepositedThincknessRangeFwSuggestions"
                  :trigger-on-focus="true"
                  style="width: 100%"
                />
              </el-form-item>
            </td>
          </tr>
          <tr>
            <td class="tg-0lax" colspan="15">
              <div style="display: flex; text-align: left">
                <div>电特性 ELECTRICAL CHARACTERISTICS</div>
              </div>
            </td>
          </tr>
          <tr class="no-show-underline">
            <td class="tg-0lax" colspan="3">
              <div>
                钨极类型及直径(mm)<br />
                <span style="font-size: 12px; font-family: 宋体, sans-serif"
                  >Tungsten Electrode Size and type</span
                >
              </div>
            </td>
            <td
              class="tg-0lax"
              colspan="3"
              @contextmenu="
                handleRightClick(
                  $event,
                  $el,
                  form.wpsNoRev + '-tungstenElectrodeSizeAndType',
                )
              "
            >
              <el-form-item prop="tungstenElectrodeSizeAndType">
                <el-autocomplete
                  placeholder=""
                  v-model="form.tungstenElectrodeSizeAndType"
                  clearable
                  :fetch-suggestions="queryWtypeSizeSuggestions"
                  :trigger-on-focus="true"
                  style="width: 100%"
                />
              </el-form-item>
            </td>
            <td class="tg-0lax" colspan="2">
              <div>
                喷嘴直径(mm)<br />
                <span style="font-size: 11px; font-family: 宋体, sans-serif"
                  >Orifice or Gas Cup Size</span
                >
              </div>
            </td>
            <td
              class="tg-0lax"
              colspan="2"
              @contextmenu="
                handleRightClick($event, $el, form.wpsNoRev + '-orificeOrGasCupSize')
              "
            >
              <el-form-item prop="orificeOrGasCupSize">
                <el-autocomplete
                  placeholder=""
                  v-model="form.orificeOrGasCupSize"
                  clearable
                  :fetch-suggestions="queryPzSizeSuggestions"
                  :trigger-on-focus="true"
                  style="width: 100%"
                />
              </el-form-item>
            </td>
            <td class="tg-0lax" colspan="2">
              <div>
                熔滴过渡形式<br />
                <span style="font-size: 11px; font-family: 宋体, sans-serif"
                  >Mode of Metal Transfer</span
                >
              </div>
            </td>
            <td
              class="tg-0lax"
              colspan="3"
              @contextmenu="
                handleRightClick($event, $el, form.wpsNoRev + '-modeofMetalTransfer')
              "
            >
              <el-form-item prop="modeofMetalTransfer">
                <el-autocomplete
                  placeholder=""
                  v-model="form.modeofMetalTransfer"
                  clearable
                  :fetch-suggestions="queryRdgdTypeSuggestions"
                  :trigger-on-focus="true"
                  style="width: 100%"
                />
              </el-form-item>
            </td>
          </tr>
          <tr class="no-show-underline">
            <td colspan="15">
              <table style="width: 100%; table-layout: fixed">
                <colgroup>
                  <col style="width: 7%" />
                  <col style="width: 10%" />
                  <col style="width: 9%" />
                  <col style="width: 6%" />
                  <col style="width: 10%" />
                  <col style="width: 6%" />
                  <col style="width: 6%" />
                  <col style="width: 16%" />
                  <col style="width: 8%" />
                  <col style="width: 9%" />
                  <col style="width: 9%" />
                  <col style="width: 10%" />
                </colgroup>
                <thead>
                  <tr>
                    <td
                      class="tg-baqh btncz"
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
                        <span style="font-size: 12px; font-family: 宋体, sans-serif"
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
                        <span style="font-size: 12px; font-family: 宋体, sans-serif"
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
                        <span style="font-size: 12px; font-family: 宋体, sans-serif"
                          >Types</span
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
                        <span style="font-size: 12px; font-family: 宋体, sans-serif"
                          >Voltage</span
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
                        焊接速度<br />(cm/min)<br />
                        <span style="font-size: 12px; font-family: 宋体, sans-serif"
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
                        <span style="font-size: 12px; font-family: 宋体, sans-serif"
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
                        最大热输入<br />(KJ/cm)<br />
                        <span style="font-size: 12px; font-family: 宋体, sans-serif"
                          >Heat Input , Max.</span
                        >
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td
                      class="tg-baqh wps-col-wide"
                      style="
                        border-top: none;
                        border-left: none;
                        border-right: 1px solid black;
                        border-bottom: 1px solid black;
                      "
                    >
                      <div style="font-size: 11px">
                        牌号<br />
                        <span style="font-size: 12px; font-family: 宋体, sans-serif"
                          >Classification</span
                        >
                      </div>
                    </td>
                    <td
                      class="tg-baqh wps-col-narrow"
                      style="
                        border-top: none;
                        border-left: none;
                        border-right: 1px solid black;
                        border-bottom: 1px solid black;
                      "
                    >
                      <div style="font-size: 11px">
                        直径(mm)<br />
                        <span style="font-size: 12px; font-family: 宋体, sans-serif"
                          >Diameter</span
                        >
                      </div>
                    </td>
                    <td
                      class="tg-baqh wps-col-narrow"
                      style="
                        border-top: none;
                        border-left: none;
                        border-right: 1px solid black;
                        border-bottom: 1px solid black;
                      "
                    >
                      <div style="font-size: 11px">
                        极性<br />
                        <span style="font-size: 12px; font-family: 宋体, sans-serif"
                          >Polarity</span
                        >
                      </div>
                    </td>
                    <td
                      class="tg-baqh wps-col-wide"
                      style="
                        border-top: none;
                        border-left: none;
                        border-right: 1px solid black;
                        border-bottom: 1px solid black;
                      "
                    >
                      <div style="font-size: 11px">
                        电流(A)<br />
                        <span style="font-size: 12px; font-family: 宋体, sans-serif"
                          >Amperage</span
                        >
                      </div>
                    </td>
                  </tr>
                </thead>
                <tbody>
                  <template v-for="(item, index) in form.dataSource" :key="index">
                    <tr>
                      <td
                        class="tg-baqh btncz"
                        style="
                          border-top: 1px solid black;
                          border-left: none;
                          border-right: 1px solid black;
                          text-align: center;
                          border-bottom: none;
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
                            style="font-size: 12px"
                          >
                            +
                          </el-tag>
                          <el-tag
                            type="primary"
                            size="small"
                            @click="deleteRow(index)"
                            :disabled="disabled || form.dataSource.length <= 1"
                            style="font-size: 12px"
                          >
                            -
                          </el-tag>
                        </div>
                      </td>
                      <td
                        class="tg-baqh"
                        style="
                          border-top: 1px solid black;
                          border-left: none;
                          border-right: 1px solid black;
                          border-bottom: none;
                        "
                        @contextmenu="
                          handleRightClick(
                            $event,
                            $el,
                            form.wpsNoRev + '-layerPass-' + index,
                          )
                        "
                      >
                        <el-form-item prop="layerPass">
                          <el-autocomplete
                            placeholder=""
                            type="textarea"
                            v-model="item.layerPass"
                            clearable
                            autosize
                            :fetch-suggestions="queryWeldLayerSuggestions"
                            :trigger-on-focus="true"
                            style="width: 100%"
                          />
                        </el-form-item>
                      </td>
                      <td
                        class="tg-baqh types-wrap-cell"
                        style="
                          border-top: 1px solid black;
                          border-left: none;
                          border-right: 1px solid black;
                          border-bottom: none;
                        "
                        @contextmenu="
                          handleRightClick(
                            $event,
                            $el,
                            form.wpsNoRev + '-weldingProcess-' + index,
                          )
                        "
                      >
                        <el-form-item prop="weldingProcess">
                          <GbGasAutocomplete
                            v-model="item.weldingProcess"
                            storage-key="wpss_gb_welding_process_options"
                            field-type="gas"
                            :auto-fill-map="{}"
                            @change="value => handleweldingProcessChange(item, value)"
                          />
                        </el-form-item>
                      </td>
                      <td
                        class="tg-baqh"
                        style="
                          border-top: 1px solid black;
                          border-left: none;
                          border-right: 1px solid black;
                          border-bottom: none;
                        "
                        @contextmenu="
                          handleRightClick($event, $el, form.wpsNoRev + '-types-' + index)
                        "
                      >
                        <el-form-item prop="types">
                          <GbGasAutocomplete
                            v-model="item.types"
                            storage-key="wpss_gb_mechanization_type_options"
                            field-type="gas"
                            :auto-fill-map="{}"
                            type="textarea"
                            autosize
                          />
                        </el-form-item>
                      </td>
                      <td
                        class="tg-baqh wps-col-wide comma-wrap-cell"
                        style="
                          border-top: 1px solid black;
                          border-left: none;
                          border-right: 1px solid black;
                          border-bottom: none;
                        "
                        @contextmenu="
                          handleRightClick(
                            $event,
                            $el,
                            form.wpsNoRev + '-classification-' + index,
                          )
                        "
                      >
                        <el-form-item prop="classification">
                          <GbGasAutocomplete
                            :model-value="commaLineText(item.classification)"
                            type="textarea"
                            :autosize="{ minRows: 1, maxRows: 6 }"
                            storage-key="wpss_gb_filler_metal_classification_options"
                            field-type="gas"
                            :auto-fill-map="{}"
                            @update:model-value="
                              value => (item.classification = lineTextToComma(value))
                            "
                            @change="
                              value =>
                                handleFillerMetalChange(item, lineTextToComma(value))
                            "
                          />
                        </el-form-item>
                      </td>
                      <td
                        class="tg-baqh wps-col-narrow"
                        style="
                          border-top: 1px solid black;
                          border-left: none;
                          border-right: 1px solid black;
                          border-bottom: none;
                        "
                        @contextmenu="
                          handleRightClick(
                            $event,
                            $el,
                            form.wpsNoRev + '-diameter-' + index,
                          )
                        "
                      >
                        <el-form-item prop="diameter">
                          <GbGasAutocomplete
                            v-model="item.diameter"
                            storage-key="wpss_gb_diameter_options"
                            field-type="gas"
                            :auto-fill-map="{}"
                          />
                          <!-- <el-autocomplete
                            placeholder=""
                            :model-value="item.diameter"
                            :formatter="formatDiameterInput"
                            inputmode="decimal"
                            clearable
                            :fetch-suggestions="
                              (queryString, cb) =>
                                queryFillerMetalSizeSuggestions(
                                  item.classification,
                                  queryString,
                                  cb,
                                )
                            "
                            :trigger-on-focus="true"
                            @update:model-value="
                              value => handleDiameterInput(item, value)
                            "
                            style="width: 100%"
                          /> -->
                        </el-form-item>
                      </td>
                      <td
                        class="tg-baqh wps-col-narrow"
                        style="
                          border-top: 1px solid black;
                          border-left: none;
                          border-right: 1px solid black;
                          border-bottom: none;
                        "
                        @contextmenu="
                          handleRightClick(
                            $event,
                            $el,
                            form.wpsNoRev + '-polarity-' + index,
                          )
                        "
                      >
                        <div class="cell-line base-metal-group-fields">
                          <el-form-item prop="polarity">
                            <GbGasAutocomplete
                              v-model="item.polarity"
                              storage-key="wpss_gb_polarity_options"
                              field-type="gas"
                              :auto-fill-map="{}"
                              type="textarea"
                              autosize
                            />
                          </el-form-item>
                        </div>
                      </td>
                      <td
                        class="tg-baqh wps-col-wide"
                        style="
                          border-top: 1px solid black;
                          border-left: none;
                          border-right: 1px solid black;
                          border-bottom: none;
                        "
                        @contextmenu="
                          handleRightClick(
                            $event,
                            $el,
                            form.wpsNoRev + '-amperage-' + index,
                          )
                        "
                      >
                        <el-form-item prop="amperage">
                          <!--                      <el-input
                        placeholder=""
                        type="textarea"
                        autosize
                        v-model="item.amperage"

                      />-->
                          <el-autocomplete
                            placeholder=""
                            type="textarea"
                            v-model="item.amperage"
                            clearable
                            autosize
                            :fetch-suggestions="querydlSuggestions"
                            :trigger-on-focus="true"
                            style="width: 100%"
                          />
                        </el-form-item>

                        <!--                    <div class="cell-line base-metal-group-fields">
                      <el-form-item prop="amperage">
                        <el-input
                          placeholder=""
                          v-model="item.amperage0"

                        />
                      </el-form-item>
                      <span class="base-metal-group-separator">~</span>
                      <el-form-item prop="amperage">
                        <el-input
                          placeholder=""
                          v-model="item.amperage1"

                        />
                      </el-form-item>
                    </div>-->
                      </td>
                      <td
                        class="tg-baqh"
                        style="
                          border-top: 1px solid black;
                          border-left: none;
                          border-right: 1px solid black;
                          border-bottom: none;
                        "
                        @contextmenu="
                          handleRightClick(
                            $event,
                            $el,
                            form.wpsNoRev + '-voltage-' + index,
                          )
                        "
                      >
                        <div class="cell-line base-metal-group-fields">
                          <el-form-item prop="voltage">
                            <el-input placeholder="" v-model="item.voltage0" />
                          </el-form-item>
                          <span class="base-metal-group-separator">~</span>
                          <el-form-item prop="voltage">
                            <el-input placeholder="" v-model="item.voltage1" />
                          </el-form-item>
                        </div>
                      </td>
                      <td
                        class="tg-baqh"
                        style="
                          border-top: 1px solid black;
                          border-left: none;
                          border-right: 1px solid black;
                          border-bottom: none;
                        "
                        @contextmenu="
                          handleRightClick(
                            $event,
                            $el,
                            form.wpsNoRev + '-travelSpeed-' + index,
                          )
                        "
                      >
                        <div class="cell-line base-metal-group-fields">
                          <el-form-item prop="travelSpeed">
                            <el-input placeholder="" v-model="item.travelSpeed0" />
                          </el-form-item>
                          <span class="base-metal-group-separator">~</span>
                          <el-form-item prop="travelSpeed">
                            <el-input placeholder="" v-model="item.travelSpeed1" />
                          </el-form-item>
                        </div>
                      </td>
                      <td
                        class="tg-baqh"
                        style="
                          border-top: 1px solid black;
                          border-left: none;
                          border-right: 1px solid black;
                          border-bottom: none;
                        "
                        @contextmenu="
                          handleRightClick(
                            $event,
                            $el,
                            form.wpsNoRev + '-wireFeedSpeed-' + index,
                          )
                        "
                      >
                        <el-form-item prop="wireFeedSpeed">
                          <el-autocomplete
                            placeholder=""
                            v-model="item.wireFeedSpeed"
                            clearable
                            :fetch-suggestions="querysssdSuggestions"
                            :trigger-on-focus="true"
                            style="width: 100%"
                          />
                          <!--                      <el-input
                        placeholder=""
                        type="textarea"
                        autosize
                        v-model="item.wireFeedSpeed"
                        style="width: 100%; "
                      />-->
                        </el-form-item>
                      </td>
                      <td
                        class="tg-baqh"
                        style="
                          border-top: 1px solid black;
                          border-left: none;
                          border-right: none;
                          border-bottom: none;
                        "
                        @contextmenu="
                          handleRightClick(
                            $event,
                            $el,
                            form.wpsNoRev + '-heatInputMax-' + index,
                          )
                        "
                      >
                        <el-form-item prop="heatInputMax">
                          <el-autocomplete
                            placeholder=""
                            type="textarea"
                            autosize
                            v-model="item.heatInputMax"
                            clearable
                            :fetch-suggestions="querzdrsrSuggestions"
                            :trigger-on-focus="true"
                            style="width: 100%"
                          />
                          <!--                      <el-input
                        type="textarea"
                        autosize
                        placeholder=""
                        v-model="item.heatInputMax"
                        style="width: 100%; "
                      />-->
                        </el-form-item>
                      </td>
                    </tr>
                  </template>
                </tbody>
              </table>
            </td>
          </tr>
          <tr class="no-show-underline remarks-row">
            <td
              class="tg-0lax"
              colspan="15"
              @contextmenu="handleRightClick($event, $el, form.wpsNoRev + '-remarks')"
            >
              <div class="remarks-line">
                <div>备注 Remarks:</div>
                <el-form-item
                  prop="remarks"
                  style="flex: 1; margin-bottom: 0; margin-left: 8px"
                >
                  <el-input
                    ref="remarksInputRef"
                    placeholder=""
                    type="textarea"
                    v-model="form.remarks"
                    @input="resizeRemarksTextarea"
                    style="width: 100%; box-shadow: none !important"
                  />
                </el-form-item>
              </div>
            </td>
          </tr>
          <tr class="no-show-underline">
            <td
              class="tg-baqh"
              colspan="2"
              @contextmenu="handleRightClick($event, $el, form.wpsNoRev + '-preparedBy')"
            >
              <div>
                <div>编制</div>
                <span class="en-title">Prepared by</span>
              </div>
            </td>
            <td class="tg-baqh" colspan="2">
              <div class="w-100%">
                <el-form-item prop="preparedSignUrl" style="height: 45px">
                  <div
                    class="reviewer-sign"
                    :class="{
                      'is-editable': canEditPreparer,
                      'has-sign': !!form.preparedSignUrl,
                    }"
                  >
                    <img
                      v-if="form.preparedSignUrl"
                      class="reviewer-sign__img"
                      :src="url + form.preparedSignUrl"
                      alt=""
                    />
                    <div
                      v-if="canEditPreparer"
                      class="reviewer-sign__editor"
                      :class="{ bzr: !!form.preparedSignUrl }"
                    >
                      <el-autocomplete
                        ref="preparerInputRef"
                        placeholder=""
                        v-model="form.preparedBy"
                        clearable
                        :fetch-suggestions="queryCreateBySuggestions"
                        value-key="userName"
                        @select="handleSelectuser"
                        @clear="clearPreparer"
                      >
                        <!-- 自定义下拉选项 -->
                        <template #default="{ item }">
                          <div
                            style="
                              display: flex;
                              align-items: center;
                              justify-content: space-between;
                            "
                          >
                            <div>
                              <span style="font-weight: 500">{{ item.userId }}</span>
                              <span style="margin-left: 10px">
                                {{ item.userName }}
                              </span>
                            </div>
                            <el-tag size="small" type="info">{{
                              item.userSignList.length
                            }}</el-tag>
                          </div>
                        </template>
                      </el-autocomplete>
                    </div>
                    <span v-else-if="!form.preparedSignUrl" class="reviewer-sign__name">{{
                      form.preparedBy
                    }}</span>
                    <button
                      v-if="canEditPreparer && (form.preparedBy || form.preparedSignUrl)"
                      type="button"
                      class="reviewer-sign__clear"
                      title="清除编制人"
                      @mousedown.prevent
                      @click.stop="clearPreparer"
                    >
                      ×
                    </button>
                  </div>
                </el-form-item>
              </div>
            </td>
            <td
              class="tg-baqh"
              colspan="2"
              @contextmenu="handleRightClick($event, $el, form.wpsNoRev + '-date')"
            >
              <div>
                <div>日期</div>
                <span class="en-title">Date</span>
              </div>
            </td>
            <td class="tg-baqh" colspan="2">
              <div class="w-100%">
                <el-form-item prop="date">
                  <el-date-picker
                    v-model="form.date"
                    type="date"
                    placeholder=""
                    format="YYYY/MM/DD"
                    value-format="x"
                  >
                  </el-date-picker>
                </el-form-item>
              </div>
            </td>
            <td
              class="tg-baqh"
              colspan="2"
              @contextmenu="handleRightClick($event, $el, form.wpsNoRev + '-reviewBy')"
            >
              <div>
                <div>审核</div>
                <span class="en-title">Reviewed By</span>
              </div>
            </td>
            <td class="tg-baqh" colspan="2">
              <div class="w-100%">
                <el-form-item prop="reviewBy" style="height: 45px">
                  <div
                    class="reviewer-sign"
                    :class="{
                      'is-editable': canEditReviewer,
                      'has-sign': !!form.reviewedSignUrl,
                    }"
                    :title="canEditReviewer ? undefined : '仅审核时可选择审核人'"
                  >
                    <img
                      v-if="form.reviewedSignUrl"
                      class="reviewer-sign__img"
                      :src="url + form.reviewedSignUrl"
                      alt=""
                    />
                    <div
                      v-if="canEditReviewer"
                      class="reviewer-sign__editor"
                      :class="{ bzr: !!form.reviewedSignUrl }"
                    >
                      <el-autocomplete
                        ref="reviewerInputRef"
                        placeholder=""
                        v-model="form.reviewBy"
                        clearable
                        :fetch-suggestions="queryReviewerSuggestions"
                        value-key="userName"
                        @select="handleSelectuser1"
                        @clear="clearReviewer"
                      >
                        <!-- 自定义下拉选项 -->
                        <template #default="{ item }">
                          <div
                            style="
                              display: flex;
                              align-items: center;
                              justify-content: space-between;
                            "
                          >
                            <div>
                              <span style="font-weight: 500">{{ item.userId }}</span>
                              <span style="margin-left: 10px">
                                {{ item.userName }}
                              </span>
                            </div>
                            <el-tag size="small" type="info">{{
                              item.userSignList.length
                            }}</el-tag>
                          </div>
                        </template>
                      </el-autocomplete>
                    </div>
                    <span v-else-if="!form.reviewedSignUrl" class="reviewer-sign__name">{{
                      form.reviewBy
                    }}</span>
                    <button
                      v-if="canEditReviewer && (form.reviewBy || form.reviewedSignUrl)"
                      type="button"
                      class="reviewer-sign__clear"
                      title="清除审核人"
                      @mousedown.prevent
                      @click.stop="clearReviewer"
                    >
                      ×
                    </button>
                  </div>
                </el-form-item>
              </div>
            </td>
            <td
              class="tg-baqh"
              colspan="1"
              @contextmenu="handleRightClick($event, $el, form.wpsNoRev + '-dateTime')"
            >
              <div>
                <div>日期</div>
                <span class="en-title">Date</span>
              </div>
            </td>
            <td class="tg-baqh" colspan="2">
              <div class="w-100%">
                <el-form-item prop="dateTime">
                  <el-date-picker
                    v-model="form.dateTime"
                    type="date"
                    placeholder=""
                    format="YYYY/MM/DD"
                    value-format="x"
                  >
                  </el-date-picker>
                </el-form-item>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </el-form>
  </div>

  <!--  <div class="bottom-area">
    <el-button type="primary" @click="handleGeneratePdf">生成pdf</el-button>
  </div>-->

  <!-- 进度条 -->
  <ProgressBar ref="progressBar" />
  <!--  pqr-->
  <PQR ref="qpr" @selection-prq="selectionprq" />

  <!-- 图片右键菜单 -->
  <div
    v-if="contextMenuVisible"
    class="image-context-menu"
    :style="{ left: contextMenuPosition.x + 'px', top: contextMenuPosition.y + 'px' }"
    @click.stop
  >
    <div class="menu-item" @click="copyImageFromContext">复制图片</div>
    <div class="menu-item delete-item" @click="deleteImageFromContext">删除图片</div>
  </div>
</template>
<script setup name="GBWPS">
import {
  WPS_G02_get,
  WPS_G03_post,
  WPS_G10_get,
  WPS_G11_get,
  WPS_G15_get,
} from "@/api/GYHJZC002/index.js"
import { ElLoading, ElMessage, ElMessageBox } from "element-plus"
import { onMounted, onBeforeUnmount, ref, getCurrentInstance, nextTick, watch, computed } from "vue"
import { useFormFieldNavigation } from "@/composables/useFormFieldNavigation"
import html2pdf from "html2pdf.js"
import ProgressBar from "@/components/ProgressBar/index.vue"
import PQR from "../components/pqr.vue"
import GbGasAutocomplete from "@/components/GbGasAutocomplete/index.vue"
import {
  rememberGbGasFields,
  rememberGbGasPair,
} from "@/components/GbGasAutocomplete/useGasLocalStore.js"
import request from "@/utils/request"
// 获取当前实例以访问 $message 等属性
const { proxy } = getCurrentInstance()
const wpsGbRef = ref(null)
const wpsFormRef = ref(null)
const isReportFullscreen = ref(false)
useFormFieldNavigation(wpsFormRef)

function syncReportFullscreen() {
  isReportFullscreen.value = document.fullscreenElement === wpsFormRef.value
}

async function toggleReportFullscreen() {
  const report = wpsFormRef.value
  if (!report) return
  if (document.fullscreenElement === report) {
    await document.exitFullscreen()
    return
  }
  await report.requestFullscreen()
}
const progressBar = ref(null)
// 防止用户连续点击保存，重复生成和上传 PDF。
const isSaving = ref(false)
const isGeneratingPdf = ref(false)
const url = import.meta.env.VITE_APP_BASE_API
const props = defineProps({
  tableData: {
    type: Array,
    default: () => [],
  },
})
const wpsDropdownOptions = ref({
  pqrNo: [],
  minPreheatTemp: [],
  maxInterPassTemp: [],
  heatingMethod: [],
  wtypeSize: [],
  pzSize: [],
  rdgdType: [],
  weldLayer: [],
  weldProc: [],
  preparedSignUrl: [],
  checker: [],
  fillerMetalName: [],
  fillerMetalSize: [],
  fillerMetalSizeMap: {},
  fillerMetalList: [],
  weldProcName: [],
  weldProcList: [],
  weldProcTypeList: [],
  weldProcMap: {},
})
//管理人员
const userList = ref([])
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
  basicMetal: "", // 母材类 (Base Metal Category/Group No.)
  groupNo: "", // 组别 (Base Metal Category/Group No.)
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
      amperage: "~", // 电流(A) (amperage)
      amperage0: "",
      amperage1: "",
      voltage: "", // 电弧电压(V) (voltage)
      voltage0: "",
      voltage1: "",
      travelSpeed: "", // 焊接速度(mm/min) (Travel Speed)
      travelSpeed0: "",
      travelSpeed1: "",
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
      amperage: "~",
      amperage0: "",
      amperage1: "",
      voltage: "",
      voltage0: "",
      voltage1: "",
      travelSpeed: "",
      travelSpeed0: "",
      travelSpeed1: "",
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
      amperage: "~",
      amperage0: "",
      amperage1: "",
      voltage: "",
      voltage0: "",
      voltage1: "",
      travelSpeed: "",
      travelSpeed0: "",
      travelSpeed1: "",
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
      amperage: "~",
      amperage0: "",
      amperage1: "",
      voltage: "",
      voltage0: "",
      voltage1: "",
      travelSpeed: "",
      travelSpeed0: "",
      travelSpeed1: "",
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
      amperage: "~",
      amperage0: "",
      amperage1: "",
      voltage: "",
      voltage0: "",
      voltage1: "",
      travelSpeed: "",
      travelSpeed0: "",
      travelSpeed1: "",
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
      amperage: "~",
      amperage0: "",
      amperage1: "",
      voltage: "",
      voltage0: "",
      voltage1: "",
      travelSpeed: "",
      travelSpeed0: "",
      travelSpeed1: "",
      wireFeedSpeed: "",
      heatInputMax: "",
    },
  ],

  remarks: "", // 备注 (remarks)
  preparedBy: "", // 编制 (Prepared By)
  date: "", // 编制日期 (date)
  reviewBy: "", // 审核 (Reviewed By)
  dateTime: "", // 审核日期 (Review date)
  pdfPath: "", // 当前 WPS 表单生成并上传后的 PDF 文件路径
  imgPath: "", // 报告单截图上传后的服务器路径
})
const qpr = ref(null)

const setImportantStyle = (node, prop, value) => {
  if (
    node.style.getPropertyValue(prop) === value &&
    node.style.getPropertyPriority(prop) === "important"
  ) {
    return
  }
  node.style.setProperty(prop, value, "important")
}

const clearInputChrome = el => {
  el.querySelectorAll(
    ".el-textarea, .el-textarea__inner, .el-input__wrapper, textarea",
  ).forEach(node => {
    setImportantStyle(node, "box-shadow", "none")
    setImportantStyle(node, "border", "none")
    setImportantStyle(node, "outline", "none")
    setImportantStyle(node, "background-color", "transparent")
  })
}

const vNoShadow = {
  mounted(el) {
    clearInputChrome(el)
    const observer = new MutationObserver(() => clearInputChrome(el))
    observer.observe(el, {
      subtree: true,
      attributes: true,
      attributeFilter: ["style", "class"],
    })
    el._noShadowObserver = observer
  },
  updated(el) {
    clearInputChrome(el)
  },
  unmounted(el) {
    el._noShadowObserver?.disconnect()
  },
}
//打开pqr弹框
const handlePqrNoClick = () => {
  qpr.value.open(form.value.wpsType, form.value.pqrNo)
}
const selectionprq = pqr => {
  form.value.pqrNo = Array.isArray(pqr) ? pqr.filter(Boolean).join(",") : pqr || ""
}
const pqrNoList = computed(() => {
  const raw = form.value.pqrNo
  if (raw == null || raw === "") return []
  return String(raw)
    .split(/[,，;；\n]+/)
    .map(item => item.trim())
    .filter(Boolean)
})

const commaLineText = value => String(value ?? "").replace(/[,，]/g, "\n")

const lineTextToComma = value =>
  String(value ?? "")
    .replace(/[,，]/g, "\n")
    .split("\n")
    .map(item => item.trim())
    .join(",")
const normalizeDropdownList = list => {
  if (!Array.isArray(list)) return []

  return list
    .map(item => (item === null || item === undefined ? "" : String(item).trim()))
    .filter(Boolean)
}

const mergeUniqueList = (source = [], append = []) => {
  return [...new Set([...source, ...append])]
}

/** 国标 WPS 气体字段与本地存储 key 映射 */
const WPSS_GB_GAS_FIELD_CONFIGS = [
  {
    storageKey: "wpss_gb_shielding_gas_options",
    gasField: "shieldingGas",
    mixtureField: "shieldingMixture",
  },
  {
    storageKey: "wpss_gb_trailing_gas_options",
    gasField: "trailingGas",
    mixtureField: "trailingMixture",
  },
  {
    storageKey: "wpss_gb_backing_gas_options",
    gasField: "backingGas",
    mixtureField: "backingMixture",
  },
  {
    storageKey: "wpss_gb_plasma_gas_options",
    gasField: "plasmaGas",
    mixtureField: "plasmaMixture",
  },
  {
    storageKey: "wpss_gb_other_gas_options",
    gasField: "otherGas",
    mixtureField: "otherMixture",
  },
  {
    storageKey: "wpss_gb_base_metal_options",
    gasField: "basicMetal",
    mixtureField: "groupNo",
  },
  {
    storageKey: "wpss_gb_min_preheat_temp_options",
    gasField: "minTemp",
  },
  {
    storageKey: "wpss_gb_max_preheat_temp_options",
    gasField: "maxTemp",
  },
  {
    storageKey: "wpss_gb_max_oscillation_options",
    gasField: "maxTemp",
  },
  {
    storageKey: "wpss_gb_contact_tube_distance_options",
    gasField: "contactTubeToWorkDistance",
  },
  {
    storageKey: "wpss_gb_peening_options",
    gasField: "peening",
  },
  {
    storageKey: "wpss_gb_type_ttsjoint_options",
    gasField: "typeOfTTSJoint",
  },
  {
    storageKey: "wpss_gb_method_clean_ttsjoint_options",
    gasField: "methodOfCleanForTTSJoint",
  },
  {
    storageKey: "wpss_gb_preplaced_metalLiners_options",
    gasField: "preplacedMetalLiners",
  },
  {
    storageKey: "wpss_gb_shape_preplaced_metalLiners_options",
    gasField: "wpsGasInputStyle",
  },
]

const wpsGasInputStyle = {
  "--el-input-border-color": "transparent",
  border: "none",
  borderBottom: "1px solid #333",
  borderRadius: 0,
  boxShadow: "none",
}

const wpsNoBorderInputStyle = {
  "--el-input-border-color": "transparent",
  "--el-input-hover-border-color": "transparent",
  "--el-input-focus-border-color": "transparent",
  "--el-input-bg-color": "transparent",
  "--el-fill-color-blank": "transparent",
  border: "none !important",
  borderRadius: "0",
  boxShadow: "none !important",
  outline: "none",
  backgroundColor: "transparent",
}

const rememberAllGbGasOptionsFromForm = () => {
  rememberGbGasFields(form.value, WPSS_GB_GAS_FIELD_CONFIGS)
  ;(form.value.dataSource || []).forEach(row => {
    rememberGbGasPair("wpss_gb_welding_process_options", row.weldingProcess)
    rememberGbGasPair("wpss_gb_mechanization_type_options", row.types)
    rememberGbGasPair("wpss_gb_filler_metal_classification_options", row.classification)
    rememberGbGasPair("wpss_gb_diameter_options", row.diameter)
    rememberGbGasPair("wpss_gb_polarity_options", row.polarity)
  })
}

const filterSuggestionList = (list = [], queryString = "", cb) => {
  const keyword = String(queryString ?? "")
    .trim()
    .toLowerCase()
  const suggestions = list
    .filter(item => {
      if (!keyword) return true
      return String(item).toLowerCase().includes(keyword)
    })
    .map(item => ({ value: item }))

  cb(suggestions)
}

const queryPqrNoSuggestions = (queryString, cb) => {
  filterSuggestionList(wpsDropdownOptions.value["工艺评定编号"], queryString, cb)
}

const queryWpsNoRevSuggestions = (queryString, cb) => {
  const keyword = String(queryString ?? "")
    .trim()
    .toLowerCase()
  const suggestions = props.tableData
    .map(item => ({
      value: getWpsNoRev(item),
      wpsId: item?.wpsId ?? item?.WPSId ?? item?.id,
    }))
    .filter(
      item =>
        item.value !== "/" && (!keyword || item.value.toLowerCase().includes(keyword)),
    )

  cb(suggestions)
}

const handleWpsNoRevSelect = async selectedItem => {
  if (!selectedItem?.wpsId) {
    ElMessage.error("当前WPS缺少主键，无法获取详情")
    return
  }

  const response = await WPS_G02_get({
    wpsId: selectedItem.wpsId,
    type: selectedItem.wpsType ? selectedItem.wpsTyp : "国标",
  })
  if (response.code !== 200 || !response.data) {
    ElMessage.error(response.msg || "获取WPS详情失败")
    return
  }

  const selectedWpsNoRev = selectedItem.value
  const copiedForm = JSON.parse(JSON.stringify(response.data))
  delete copiedForm.wpsId

  jdImgPath.value = copiedForm.jdImgPath || null
  form.value = {
    ...copiedForm,
    wpsType: "国标",
    wpsNoRev: selectedWpsNoRev,
    dataSource:
      Array.isArray(copiedForm.dataSource) && copiedForm.dataSource.length > 0
        ? copiedForm.dataSource
        : createDefaultDataSource(),
  }
  rememberAllGbGasOptionsFromForm()
}

const createDropdownSuggestions = key => {
  return (queryString, cb) => {
    filterSuggestionList(wpsDropdownOptions.value[key], queryString, cb)
  }
}

const queryMaxInterPassTempSuggestions = createDropdownSuggestions("最大层间温度")
const queryHeatingMethodSuggestions = createDropdownSuggestions("加热方式")
const querymaintenanceTimeSuggestions = createDropdownSuggestions("保持预热时间")
const queryWtypeSizeSuggestions = createDropdownSuggestions("钨极类型及直径")
const queryPzSizeSuggestions = createDropdownSuggestions("喷嘴直径")
const queryRdgdTypeSuggestions = createDropdownSuggestions("熔滴过渡形式")
const queryWeldLayerSuggestions = createDropdownSuggestions("焊层/焊道")
const querydepositedThincknessRangeFwSuggestions =
  createDropdownSuggestions("角接头焊件接头金属范围")
const querydepositedThincknessRangeSuggestions =
  createDropdownSuggestions("对接接头焊件接头金属范围")
const queryfillerMetalGroupNoSuggestions = createDropdownSuggestions("焊材分类代号")
const querydiameterThicknessRangeSuggestions =
  createDropdownSuggestions("管子直径、壁厚范围")
const querythincknessRangeFwSuggestions =
  createDropdownSuggestions("角接头焊件母材厚度范围")
const querythincknessRangeSuggestions =
  createDropdownSuggestions("对接接头焊件母材厚度范围")
const queryweldTemperatureSuggestions = createDropdownSuggestions("热处理温度")
const queryweldTimeSuggestions = createDropdownSuggestions("保温时间")
const querydlSuggestions = createDropdownSuggestions("电流")
const querydySuggestions = createDropdownSuggestions("电压")
const querysssdSuggestions = createDropdownSuggestions("送丝速度")
const querzdrsrSuggestions = createDropdownSuggestions("最大层间温度")
const queryWeldProcSuggestions = createDropdownSuggestions("weldProc")
const queryCreateBySuggestions = (queryString, cb) => {
  // 如果输入为空，返回全部数据
  if (!queryString || queryString.trim() === "") {
    cb(Array.isArray(userList.value) ? userList.value : [])
    return
  }

  // 过滤数据（模糊匹配）
  const results = (Array.isArray(userList.value) ? userList.value : []).filter(
    item => item.userId.includes(queryString) || item.userName.includes(queryString),
  )

  // 通过回调返回结果
  cb(results)
}

const preparerInputRef = ref(null)
let preparerClearing = false

const handleSelectuser = item => {
  if (preparerClearing || !canEditPreparer.value) return
  form.value.preparedBy = item?.userName ?? ""
  const signList = item?.userSignList
  if (signList && typeof signList === "object") {
    const values = Object.values(signList).filter(Boolean)
    form.value.preparedSignUrl = values.length
      ? values[Math.floor(Math.random() * values.length)]
      : ""
    return
  }
  form.value.preparedSignUrl = ""
}

const clearPreparer = () => {
  preparerClearing = true
  form.value.preparedBy = ""
  form.value.preparedSignUrl = ""
  preparerInputRef.value?.blur?.()
  nextTick(() => {
    form.value.preparedBy = ""
    form.value.preparedSignUrl = ""
    window.setTimeout(() => {
      preparerClearing = false
    }, 200)
  })
}

watch(
  () => form.value.preparedBy,
  value => {
    if (!String(value ?? "").trim()) {
      form.value.preparedSignUrl = ""
    }
  },
)
const reviewerInputRef = ref(null)
let reviewerClearing = false

const handleSelectuser1 = item => {
  if (reviewerClearing || !canEditReviewer.value) return
  form.value.reviewBy = item?.userName ?? ""
  const signList = item?.userSignList
  if (signList && typeof signList === "object") {
    const values = Object.values(signList).filter(Boolean)
    form.value.reviewedSignUrl = values.length
      ? values[Math.floor(Math.random() * values.length)]
      : ""
    return
  }
  form.value.reviewedSignUrl = ""
}

const clearReviewer = () => {
  reviewerClearing = true
  form.value.reviewBy = ""
  form.value.reviewedSignUrl = ""
  reviewerInputRef.value?.blur?.()
  nextTick(() => {
    form.value.reviewBy = ""
    form.value.reviewedSignUrl = ""
    window.setTimeout(() => {
      reviewerClearing = false
    }, 200)
  })
}

watch(
  () => form.value.reviewBy,
  value => {
    if (!String(value ?? "").trim()) {
      form.value.reviewedSignUrl = ""
    }
  },
)

const queryCheckerSuggestions = createDropdownSuggestions("checker")
console.log("queryweldTimeSuggestions", queryweldTimeSuggestions)
const syncFillerMetalDropdownData = fillerMetalList => {
  if (!Array.isArray(fillerMetalList)) return

  const fillerMetalNameSet = new Set(wpsDropdownOptions.value.fillerMetalName)
  const fillerMetalSizeSet = new Set(wpsDropdownOptions.value.fillerMetalSize)
  const fillerMetalSizeMap = { ...wpsDropdownOptions.value.fillerMetalSizeMap }

  fillerMetalList.forEach(item => {
    const hcName = String(item?.hcName ?? "").trim()
    const hcSize = String(item?.hcSize ?? "").trim()
    if (!hcName || !hcSize) return

    fillerMetalNameSet.add(hcName)
    fillerMetalSizeSet.add(hcSize)
    fillerMetalSizeMap[hcName] = mergeUniqueList(fillerMetalSizeMap[hcName], [hcSize])
  })

  wpsDropdownOptions.value.fillerMetalName = [...fillerMetalNameSet]
  wpsDropdownOptions.value.fillerMetalSize = [...fillerMetalSizeSet]
  wpsDropdownOptions.value.fillerMetalSizeMap = fillerMetalSizeMap
  wpsDropdownOptions.value.fillerMetalList = fillerMetalList
}
//焊接方法、机械化程度
const syncweldProcDropdownData = weldProcList => {
  if (!Array.isArray(weldProcList)) return

  const fillerMetalNameSet = new Set(wpsDropdownOptions.value.weldProcName)
  const fillerMetalSizeSet = new Set(wpsDropdownOptions.value.weldProcTypeList)
  const weldProcMap = { ...wpsDropdownOptions.value.weldProcMap }

  weldProcList.forEach(item => {
    const weldProc = String(item?.weldProc ?? "").trim()
    const type = String(item?.type ?? "").trim()
    if (!weldProc || !type) return

    fillerMetalNameSet.add(weldProc)
    fillerMetalSizeSet.add(type)
    weldProcMap[weldProc] = mergeUniqueList(weldProcMap[weldProc], [type])
  })

  wpsDropdownOptions.value.weldProcName = [...fillerMetalNameSet]
  wpsDropdownOptions.value.weldProcTypeList = [...fillerMetalSizeSet]
  wpsDropdownOptions.value.weldProcMap = weldProcMap
  wpsDropdownOptions.value.weldProcList = weldProcList
  console.log("wpsDropdownOptions", wpsDropdownOptions.value)
}
const getweldProcTypeOptions = welProcName => {
  const normalizedHcName = String(welProcName ?? "").trim()
  if (!normalizedHcName) return wpsDropdownOptions.value.weldProcTypeList

  return wpsDropdownOptions.value.weldProcMap[normalizedHcName] || []
}
const getFillerMetalSizeOptions = hcName => {
  const normalizedHcName = String(hcName ?? "").trim()
  if (!normalizedHcName) return wpsDropdownOptions.value.fillerMetalSize

  return wpsDropdownOptions.value.fillerMetalSizeMap[normalizedHcName] || []
}

const queryFillerMetalSizeSuggestions = (hcName, queryString, cb) => {
  filterSuggestionList(getFillerMetalSizeOptions(hcName), queryString, cb)
}
// const normalizeDiameterInput = value => {
//   const inputValue = String(value ?? "").replace(/[^\d.]/g, "")
//   const [integerPart, ...decimalParts] = inputValue.split(".")

//   return decimalParts.length > 0 ? `${integerPart}.${decimalParts.join("")}` : integerPart
// }

const formatDiameterInput = value => String(value ?? "")

const handleDiameterInput = (row, value) => {
  // row.diameter = normalizeDiameterInput(value)
  row.diameter = value
}
//焊接方法
const handleweldingProcessChange = (row, weldProc) => {
  const normalized = String(weldProc ?? "").trim()

  const typeOptions = getweldProcTypeOptions(normalized)
  if (typeOptions.length === 1) {
    row.types = typeOptions[0]
    return
  }

  if (!typeOptions.includes(row.types)) {
    row.types = ""
  }
}
const handleFillerMetalChange = (row, hcName) => {
  const normalized = String(hcName ?? "").trim()

  const sizeOptions = getFillerMetalSizeOptions(normalized)
  if (sizeOptions.length === 1) {
    row.diameter = sizeOptions[0]
    return
  }

  if (!sizeOptions.includes(row.diameter)) {
    row.diameter = ""
  }
}

const mergeWpsDropdownData = data => {
  if (!data || typeof data !== "object") return

  syncFillerMetalDropdownData(data.fillerMetalList)
  syncweldProcDropdownData(data.weldingMethodList)
  userList.value = data.userSignList
  if (userList.value) {
    queryCreateBySuggestions.value = userList.value.map(item => item.userName)
  }
  Object.keys(data).forEach(key => {
    if (key === "gasList" || key === "fillerMetalList") return

    const list = data[key]
    const normalizedList = normalizeDropdownList(list)
    if (!normalizedList.length) return

    wpsDropdownOptions.value[key] = [
      ...new Set([...(wpsDropdownOptions.value[key] || []), ...normalizedList]),
    ]
  })
}

const getWpsDropdownData = async () => {
  try {
    const responses = await Promise.all([
      WPS_G10_get({ wpsType: "国标" }),
      WPS_G11_get({ wpsType: "国标" }),
    ])
    responses.forEach(res => {
      if (res?.code === 200) {
        mergeWpsDropdownData(res.data)
      }
    })
  } catch (error) {
    console.error("获取WPS下拉数据失败", error)
  }
}

const remarksInputRef = ref(null)

function getRemarksTextarea() {
  const root = remarksInputRef.value?.$el || remarksInputRef.value
  return root?.querySelector?.("textarea") || null
}

function resizeRemarksTextarea() {
  const el = getRemarksTextarea()
  if (!el) return
  el.style.height = "30px"
  el.style.height = `${Math.max(30, el.scrollHeight)}px`
}

watch(
  () => form.value.remarks,
  () => {
    nextTick(resizeRemarksTextarea)
  },
)

onMounted(() => {
  getWpsDropdownData()
  nextTick(resizeRemarksTextarea)
  document.addEventListener("fullscreenchange", syncReportFullscreen)
})

onBeforeUnmount(() => {
  document.removeEventListener("fullscreenchange", syncReportFullscreen)
})

const getFormData = () => {
  return JSON.parse(JSON.stringify(form))
}

/**-----------------------------------上传简图部分代码------------------------------------------------ */
// 定义响应式数据
const jdImgPath = ref(null)
const fileInput = ref(null)

// 图片右键菜单相关
const contextMenuVisible = ref(false)
const contextMenuPosition = ref({ x: 0, y: 0 })
const currentImageType = ref("") // 'jd'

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

// 删除简图图片
const deleteJdImage = () => {
  ElMessageBox.confirm("确定要删除这张图片吗？", "提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  })
    .then(() => {
      jdImgPath.value = ""
      ElMessage.success("删除成功")
    })
    .catch(() => {
      // 用户取消
    })
}

// 显示图片右键菜单
const showImageContextMenu = (event, imageType) => {
  if (disabled.value) return

  const hasImage = imageType === "jd" ? jdImgPath.value : null
  if (!hasImage) return

  event.preventDefault()
  currentImageType.value = imageType
  contextMenuPosition.value = { x: event.clientX, y: event.clientY }
  contextMenuVisible.value = true

  // 点击其他地方关闭菜单
  setTimeout(() => {
    document.addEventListener("click", hideImageContextMenu, { once: true })
  }, 0)
}

// 隐藏右键菜单
const hideImageContextMenu = () => {
  contextMenuVisible.value = false
}

// 从右键菜单复制图片
const copyImageFromContext = async () => {
  try {
    const imagePath = currentImageType.value === "jd" ? jdImgPath.value : null
    if (!imagePath) {
      ElMessage.warning("没有可复制的图片")
      return
    }

    const fullUrl = url + imagePath
    const response = await fetch(fullUrl)
    const blob = await response.blob()

    // 创建 ClipboardItem
    const item = new ClipboardItem({
      [blob.type]: blob,
    })

    await navigator.clipboard.write([item])
    ElMessage.success("图片已复制到剪贴板")
  } catch (error) {
    console.error("复制失败:", error)
    ElMessage.error("复制失败，请重试")
  } finally {
    hideImageContextMenu()
  }
}

// 从右键菜单删除图片
const deleteImageFromContext = () => {
  if (currentImageType.value === "jd") {
    deleteJdImage()
  }
  hideImageContextMenu()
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
    amperage: "~",
    amperage0: "",
    amperage1: "",
    voltage: "",
    voltage0: "",
    voltage1: "",
    travelSpeed: "",
    travelSpeed0: "",
    travelSpeed1: "",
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

/** 表单可编辑时允许选择或清除编制人 */
const canEditPreparer = computed(() => !disabled.value)

/** 已提交、待审核时才允许选择或清除审核人 */
const canEditReviewer = computed(() => {
  if (disabled.value) return false
  const status = form.value?.wpsStatus ?? form.value?.status
  return String(status ?? "") === "1"
})

const queryReviewerSuggestions = (queryString, cb) => {
  if (!canEditReviewer.value) {
    cb([])
    return
  }
  queryCreateBySuggestions(queryString, cb)
}

function hasText(value) {
  return value !== null && value !== undefined && String(value).trim() !== ""
}

function getWpsNoRev(formValue) {
  const wpsNo = formValue?.wpsNo || "WPS"
  const wpsRev = formValue?.wpsRev || "REV.0"

  return wpsNo + "/" + wpsRev
}

function createDefaultDataSource() {
  return Array.from({ length: 3 }, () => ({
    layerPass: "",
    weldingProcess: "",
    types: "",
    classification: "",
    diameter: "",
    polarity: "",
    amperage: "~",
    amperage0: "",
    amperage1: "",
    voltage: "",
    voltage0: "",
    voltage1: "",
    travelSpeed: "",
    travelSpeed0: "",
    travelSpeed1: "",
    wireFeedSpeed: "",
    heatInputMax: "",
  }))
}

/**
 * 供父组件调用的方法
 * @params formValue 父组件传参
 * @abstract editble 是否可编辑对应本界面disabled
 */
const showFun = (formValue, editble) => {
  getWpsDropdownData()
  if (editble) {
    console.log(formValue, "formValue***************")
    let soutd = []
    if (formValue.dataSource) {
      soutd = formValue.dataSource.map(item => ({
        ...item, // 保留原属性
        /* amperage0: (item.amperage || "").split("-")[0] || "",
        amperage1: (item.amperage || "").split("-")[1] || "",*/
        voltage0: (item.voltage || "").split("~")[0] || "",
        voltage1: (item.voltage || "").split("~")[1] || "",
        travelSpeed0: (item.travelSpeed || "").split("~")[0] || "",
        travelSpeed1: (item.travelSpeed || "").split("~")[1] || "",
      }))
    }

    jdImgPath.value = formValue.jdImgPath || null
    form.value = {
      ...formValue,
      wpsType: "国标",
      wpsNoRev: getWpsNoRev(formValue),
      dataSource:
        Array.isArray(formValue?.dataSource) && formValue.dataSource.length > 0
          ? soutd
          : createDefaultDataSource(),
    }
    rememberAllGbGasOptionsFromForm()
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
      basicMetal: "", // 母材类 (Base Metal Category/Group No.)
      groupNo: "", // 组别 (Base Metal Category/Group No.)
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
          amperage: "~", // 电流(A) (amperage)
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
          amperage: "~",
          voltage: "",
          voltage0: "",
          voltage1: "",
          travelSpeed: "",
          travelSpeed0: "",
          travelSpeed1: "",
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
          amperage: "~",
          voltage: "",
          voltage0: "",
          voltage1: "",
          travelSpeed: "",
          travelSpeed0: "",
          travelSpeed1: "",
          wireFeedSpeed: "",
          heatInputMax: "",
        },
      ],

      remarks: "", // 备注 (remarks)
      preparedBy: "", // 编制 (Prepared By)
      date: "", // 编制日期 (date)
      reviewBy: "", // 审核 (Reviewed By)
      dateTime: "", // 审核日期 (Review date)
      pdfPath: "", // 当前 WPS 表单生成并上传后的 PDF 文件路径
      imgPath: "",
    }
  }
  disabled.value = !editble
}

/**
 * 供父组件调用：校验表单并保存 WPS 数据（PDF 仍单独生成；报告截图上传暂关闭）。
 */
const saveWpsForm = async () => {
  if (isSaving.value) {
    ElMessage.warning("正在保存，请勿重复操作")
    return false
  }

  try {
    await wpsGbRef.value?.validate()
  } catch (error) {
    ElMessage.warning("请先完善表单必填项")
    return false
  }

  isSaving.value = true
  const loadingInstance = ElLoading.service({
    lock: true,
    text: "正在保存，请稍候",
    background: "rgba(0, 0, 0, 0.65)",
  })
  try {
    await sava()
    return true
  } catch (error) {
    console.error("WPS保存失败:", error)
    ElMessage.error(error?.message || "保存失败")
    return false
  } finally {
    loadingInstance.close()
    isSaving.value = false
  }
}

/**
 * 单独生成并上传 PDF，再将上传地址绑定到当前 WPS。
 */
const handleGeneratePdf = async () => {
  if (isGeneratingPdf.value) {
    ElMessage.warning("正在生成PDF，请勿重复操作")
    return false
  }

  try {
    await wpsGbRef.value?.validate()
  } catch (error) {
    ElMessage.warning("请先完善表单必填项")
    return false
  }

  const wpsId = form.value.wpsId
  if (!wpsId) {
    ElMessage.warning("请先保存WPS表单，再生成PDF")
    return false
  }

  const timerLabel = `WPS PDF生成上传耗时(${wpsId})`
  isGeneratingPdf.value = true
  console.time(timerLabel)
  const loadingInstance = ElLoading.service({
    lock: true,
    text: "正在生成PDF并上传，请稍候",
    background: "rgba(0, 0, 0, 0.65)",
  })
  try {
    const pdfFile = await createPdfFile()
    const pdfUrl = await uploadPdfFile(pdfFile)
    const res = await WPS_G15_get({ wpsId, pdfUrl })
    if (res.code !== 200) {
      throw new Error(res.msg || "PDF保存失败")
    }

    form.value.pdfPath = pdfUrl
    ElMessage.success(res.msg || "PDF生成成功")
    emits("savafun", res.data)
    return true
  } catch (error) {
    console.error("WPS生成PDF失败:", error)
    ElMessage.error(error?.message || "PDF生成失败")
    return false
  } finally {
    loadingInstance.close()
    console.timeEnd(timerLabel)
    isGeneratingPdf.value = false
  }
}

/**
 * 克隆并挂载国标 WPS 报告 DOM（与 PDF / 保存截图共用）。
 */
const mountWpssReportExportClone = async () => {
  const origin = document.querySelector(".wps-form")
  if (!origin) {
    throw new Error("未找到WPS表单，保存已中止")
  }

  const clone = origin.cloneNode(true)
  clone.querySelectorAll(".reviewer-sign__clear, .wps-form-fullscreen").forEach(el => el.remove())
  const originElements = [origin, ...origin.querySelectorAll("*")]
  const cloneElements = [clone, ...clone.querySelectorAll("*")]
  const originControls = origin.querySelectorAll("input, textarea, select")
  const cloneControls = clone.querySelectorAll("input, textarea, select")

  originElements.forEach((originElement, index) => {
    const cloneElement = cloneElements[index]
    if (!cloneElement) return
    const hasDirectText = Array.from(originElement.childNodes).some(
      node => node.nodeType === Node.TEXT_NODE && node.textContent.trim(),
    )
    if (index !== 0 && !hasDirectText) return

    const computedStyle = getComputedStyle(originElement)
    cloneElement.style.color = computedStyle.color
    cloneElement.style.fontFamily = computedStyle.fontFamily
    cloneElement.style.fontSize = computedStyle.fontSize
    cloneElement.style.fontWeight = computedStyle.fontWeight
    cloneElement.style.fontStyle = computedStyle.fontStyle
    cloneElement.style.lineHeight = computedStyle.lineHeight
    cloneElement.style.letterSpacing = computedStyle.letterSpacing
    cloneElement.style.webkitTextFillColor = computedStyle.color
  })

  const originCheckboxes = origin.querySelectorAll(".el-checkbox")
  const cloneCheckboxes = clone.querySelectorAll(".el-checkbox")
  originCheckboxes.forEach((checkbox, index) => {
    const cloneCheckbox = cloneCheckboxes[index]
    const cloneInput = cloneCheckbox?.querySelector(".el-checkbox__input")
    if (!cloneInput) return

    const checked = checkbox
      .querySelector(".el-checkbox__input")
      ?.classList.contains("is-checked")
    const checkboxBox = document.createElement("span")
    checkboxBox.className = "pdf-checkbox-box"
    checkboxBox.textContent = checked ? "✓" : ""
    checkboxBox.style.cssText = [
      "display:inline-flex",
      "align-items:center",
      "justify-content:center",
      "flex:none",
      "width:14px",
      "height:14px",
      "box-sizing:border-box",
      "border-radius:2px",
      `border:1px solid ${checked ? "#00558d" : "#909399"}`,
      `background:${checked ? "#00558d" : "#ffffff"}`,
      "color:#ffffff",
      "-webkit-text-fill-color:#ffffff",
      "font-family:宋体,sans-serif",
      "font-size:12px",
      "font-weight:bold",
      "line-height:14px",
    ].join(";")
    cloneInput.replaceWith(checkboxBox)
  })

  originControls.forEach((control, index) => {
    const cloneControl = cloneControls[index]
    if (!cloneControl) return
    if (cloneControl.type === "file") return

    cloneControl.value = control.value
    cloneControl.setAttribute("value", control.value)
    if (cloneControl.tagName === "TEXTAREA") {
      cloneControl.textContent = control.value
    }
  })

  clone.querySelectorAll(".el-input").forEach(input => {
    const inner = input.querySelector(".el-input__inner")
    if (!inner) return

    const field = document.createElement("span")
    const appendText = input.querySelector(".el-input-group__append")?.textContent?.trim()
    field.className = "pdf-static-field"
    field.textContent = inner.value || inner.getAttribute("placeholder") || ""
    const showUnderline = !input.closest(".no-show-underline")
    field.style.cssText = `display:flex;align-items:center;width:100%;min-height:24px;padding:0 4px;border:0;${
      showUnderline ? "border-bottom:1px solid #333;" : ""
    }border-radius:0;box-shadow:none;color:#606266;font-size:inherit;line-height:1.4;box-sizing:border-box;`
    if (input.classList.contains("el-date-editor")) {
      field.style.whiteSpace = "nowrap"
    }

    if (appendText) {
      const append = document.createElement("span")
      append.textContent = appendText
      append.style.cssText = "margin-left:auto;padding-left:4px;color:#909399;"
      field.appendChild(append)
    }

    input.replaceWith(field)
  })

  clone.querySelectorAll(".el-textarea").forEach(textarea => {
    const inner = textarea.querySelector(".el-textarea__inner")
    if (!inner) return

    const field = document.createElement("span")
    field.className = "pdf-static-field"
    field.textContent = inner.value || inner.getAttribute("placeholder") || ""
    const showUnderline = !textarea.closest(".no-show-underline")
    field.style.cssText = `display:block;width:100%;min-height:24px;padding:2px 4px;border:0;${
      showUnderline ? "border-bottom:1px solid #333;" : ""
    }border-radius:0;box-shadow:none;white-space:pre-wrap;color:#606266;font-size:inherit;line-height:1.4;box-sizing:border-box;`
    textarea.replaceWith(field)
  })

  const originImages = origin.querySelectorAll("img")
  const cloneImages = clone.querySelectorAll("img")
  originImages.forEach((image, index) => {
    if (cloneImages[index]) {
      cloneImages[index].src = image.src
    }
  })

  const renderHost = document.createElement("div")
  renderHost.className = "pdf-render-host"
  renderHost.style.cssText =
    "position:fixed;left:-100000px;top:0;width:291mm;background:#fff;z-index:-1;"
  clone.style.width = "291mm"
  clone.style.height = "auto"
  clone.style.display = "block"
  clone.style.boxSizing = "border-box"

  const cloneTable = clone.querySelector(".tg")
  if (cloneTable) {
    cloneTable.style.width = "100%"
    cloneTable.style.tableLayout = "fixed"
  }

  renderHost.appendChild(clone)
  document.body.appendChild(renderHost)
  await document.fonts?.ready

  await Promise.all(
    Array.from(clone.querySelectorAll("img")).map(image => {
      if (image.complete) return Promise.resolve()
      return new Promise(resolve => {
        image.onload = resolve
        image.onerror = resolve
      })
    }),
  )

  const cleanup = () => {
    renderHost.remove()
  }

  return { clone, cleanup }
}

const WPSS_CAPTURE_HTML2CANVAS = {
  scale: 1.5,
  useCORS: true,
  allowTaint: false,
  backgroundColor: "#ffffff",
  logging: false,
}

/**
 * 将国标 WPS 报告截图为 PNG Blob。
 */
const captureReportBlob = async () => {
  let cleanup = null
  try {
    const mounted = await mountWpssReportExportClone()
    cleanup = mounted.cleanup
    const { clone } = mounted

    const worker = html2pdf()
      .set({
        margin: 0,
        image: { type: "jpeg", quality: 0.92 },
        html2canvas: {
          ...WPSS_CAPTURE_HTML2CANVAS,
          windowWidth: clone.scrollWidth,
        },
        jsPDF: { unit: "mm", format: "a4", orientation: "landscape" },
      })
      .from(clone)

    await worker.toCanvas()
    const canvas = await worker.get("canvas")
    if (!canvas) {
      throw new Error("报告图片生成失败，保存已中止")
    }

    return new Promise((resolve, reject) => {
      canvas.toBlob(
        blob => {
          if (blob?.size) resolve(blob)
          else reject(new Error("报告图片生成失败，保存已中止"))
        },
        "image/png",
        0.92,
      )
    })
  } finally {
    cleanup?.()
  }
}

/**
 * 将当前国标 WPS 表单生成 A4 横向 PDF 文件。
 */
const createPdfFile = async () => {
  let cleanup = null
  try {
    const mounted = await mountWpssReportExportClone()
    cleanup = mounted.cleanup
    const { clone } = mounted

    const rawName = form.value.wpsNoRev || form.value.wpsNo || `WPS-${Date.now()}`
    const fileName = `${String(rawName).replace(/[\\/:*?"<>|]/g, "_")}.pdf`
    const pdfBlob = await html2pdf()
      .set({
        margin: [3, 3, 3, 3],
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: {
          ...WPSS_CAPTURE_HTML2CANVAS,
          scale: 2,
          windowWidth: clone.scrollWidth,
        },
        jsPDF: {
          unit: "mm",
          format: "a4",
          orientation: "landscape",
        },
        pagebreak: {
          mode: ["css", "legacy"],
          avoid: ["tr"],
        },
      })
      .from(clone)
      .outputPdf("blob")

    if (!(pdfBlob instanceof Blob) || pdfBlob.size === 0) {
      throw new Error("生成的PDF文件为空")
    }

    return new File([pdfBlob], fileName, {
      type: "application/pdf",
    })
  } catch (error) {
    console.error("PDF生成失败:", error)
    throw new Error(`PDF生成失败，保存已中止：${error?.message || "未知错误"}`)
  } finally {
    cleanup?.()
  }
}

/**
 * 按 FileUpload 组件的上传协议上传 PDF，并返回服务器文件路径。
 * @param {File} pdfFile 当前 WPS 生成的 PDF 文件
 */
const uploadPdfFile = async pdfFile => {
  try {
    const formData = new FormData()
    formData.append("file", pdfFile)
    formData.append("pathName", "wpspdf")

    const result = await request({
      url: "/common/upload",
      method: "post",
      data: formData,
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })

    if (result.code !== 200 || !result.fileName) {
      throw new Error(result.msg || "上传接口未返回文件路径")
    }

    return result.fileName
  } catch (error) {
    console.error("PDF上传失败:", error)
    throw new Error(`PDF上传失败，保存已中止：${error?.message || "未知错误"}`)
  }
}

const emits = defineEmits(["savafun"])

// 上传报告单截图到服务器，返回相对路径（供 imgPath 提交）
const uploadImageBlob = async blob => {
  const rawName = form.value.wpsNoRev || form.value.wpsNo || `WPS-${Date.now()}`
  const safeName = String(rawName).replace(/[\\/:*?"<>|]/g, "_")
  const formData = new FormData()
  formData.append("file", blob, `${safeName}-${Date.now()}.png`)
  formData.append("pathName", "wpsfile")

  const res = await request({
    url: "/common/upload",
    method: "post",
    data: formData,
    headers: {
      repeatSubmit: false,
      "Content-Type": "multipart/form-data",
    },
  })
  if (res.code !== 200 || !res.fileName) {
    throw new Error(res.msg || "图片上传失败")
  }
  return res.fileName
}

/**
 * 生成报告截图并提交国标 WPS 数据；PDF 路径仍由生成 PDF 按钮通过 WPS_G15_get 单独保存。
 */
const sava = async () => {
  rememberAllGbGasOptionsFromForm()

  // const blob = await captureReportBlob()
  //const imgPath = await uploadImageBlob(blob)

  const { pdfPath: _pdfPath, ...formData } = form.value
  const soutd = form.value.dataSource.map(item => ({
    ...item, // 保留原属性
    // amperage: `${item.amperage0}-${item.amperage1}`,  // 合并 amperage0 和 amperage1
    voltage: `${item.voltage0 ?? ""}~${item.voltage1 ?? ""}`, // 合并 voltage0 和 voltage1
    travelSpeed: `${item.travelSpeed0 ?? ""}~${item.travelSpeed1 ?? ""}`, // 两边都没值时只保留 ~
  }))
  const data = {
    ...formData,
    jdImgPath: jdImgPath.value,
    // imgPath,
    dataSource: soutd,
    wpsNo: form.value.wpsNoRev.split("/")[0] || "",
    wpsRev: form.value.wpsNoRev.split("/")[1] || "",
  }
  console.log("转换后的数据", data)
  const res = await WPS_G03_post(data)
  if (res.code !== 200) {
    throw new Error(res.msg || "WPS保存失败")
  }

  ElMessage.success(res.data)
  emits("savafun", res.data)
  const savedWpsId = res.data?.wpsId ?? data.wpsId ?? form.value.wpsId ?? res.msg
  if (savedWpsId) {
    form.value.wpsId = savedWpsId
  }
  // form.value.imgPath = imgPath
  return savedWpsId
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
  cloneContent.querySelectorAll(".wps-form-fullscreen").forEach(el => el.remove())

  // 处理输入框
  cloneContent.querySelectorAll(".el-input__inner, .el-textarea__inner").forEach(el => {
    const value = el.value || el.textContent || ""
    const span = document.createElement("span")
    span.textContent = value || ""
    span.style.display = "inline-block"
    span.style.minWidth = "40px"
    span.style.padding = "0 2px"
    span.style.textAlign = "center"
    el.parentElement?.parentElement?.replaceChild(span, el.parentElement)
  })

  // 处理日期选择器
  cloneContent.querySelectorAll(".el-date-picker").forEach(picker => {
    const input = picker.querySelector(".el-input__inner")
    const value = input?.value || ""
    const span = document.createElement("span")
    span.textContent = value || ""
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
        "width:100%;height:165px;text-align:center;padding:10px;color:#999;border:1px solid #ddd;"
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
.image-delete-btn {
    display: none;
}
        @page {
          size: A4 landscape;
          margin: 4px;
        }

        body {
          margin: 0;
          padding: 0;
          width:100%;
          height:100%;
          background: white;
        }

.print-wrapper {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
}

.wps-form {
    width: 315mm;
    height: 220mm;
    transform: scale(0.9);
}
    .onprint span{
      width:auto;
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
          font-family: 宋体, sans-serif;
          font-size: 12px;
          word-break: break-word;
          white-space: nowrap;
        }

        .tg th {
          border-color: black;
          border-style: solid;
          border-width: 1px;
          font-family: 宋体, sans-serif;
          font-size: 12px;
          font-weight: bold;
          padding: 6px 3px;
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
          padding: 0 5px;
          white-space: nowrap;
        }

        .tg-0lax1 {
          text-align: left;
          vertical-align: top;
          padding: 5px;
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
          font-size: 12px !important;
          font-weight: bold !important;
          color: #fff !important;
          background: transparent !important;
          width: auto !important;
          height: auto !important;
          border: none !important;
          line-height: 1 !important;
        }

        .el-radio__label {
          font-size: 12px;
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
        .wps-form-header{
          width: 100%;
          font-size:12px;
          display: flex;
          padding: 0 10px;
          justify-content: space-between;
        }
.el-input {display: flex;text-align: center;align-items: center;width: 100%;}
.cell-line {
    display: flex;
    justify-content: center;
}

.el-form-item__content {
    display: flex;
    justify-content: space-between;
}

.el-checkbox__label {white-space: nowrap;}
span {
    width: 100%;
}
.el-checkbox__input.is-checked input {
    display: none;
}
.el-checkbox__input.is-checked:after {
    content: "✔";
    background-color: #000000;
    border: 1px solid #000000;
}
textarea{text-align: center}
.bzr{opacity: 0}
.btncz{display: none}
      </style>
    </head>
    <body>
      <div class="print-wrapper">
          ${cloneContent.outerHTML}
      </div>
      <script>
        window.onload = function() {
          setTimeout(function() {
            window.print()
          }, 200)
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
    clone.querySelectorAll(".wps-form-fullscreen").forEach(el => el.remove())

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
          body { font-family: "SimSun", "宋体", "Times New Roman", serif;}

          /* 你的表格样式 1:1 还原 */
          .tg {
            border-collapse: collapse !important;
            border-spacing: 0 !important;
            width: 100% !important;
          }
          .tg td, .tg th {
            border: 1px solid #000 !important;
            font-size: 10.5px !important;
            vertical-align: top !important;
          }
          .en-title { font-size: 12px !important; color: #333 !important; }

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
// 右键事件处理函数
const handleRightClick = (e, dom, fieldName) => {
  const targetDoms = e.currentTarget
  proxy.$showRightBubble(e, targetDoms, value => console.log(value), "", "red", {
    moduleName: "WPS_GB",
    fieldName: fieldName,
    enableAutoLoad: true,
    enableAutoSave: true,
  })
}
defineExpose({
  showFun,
  saveWpsForm,
  printWpsForm,
  exportToPdf,
  handleGeneratePdf,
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
  .tg-baqh {
    :deep(.el-textarea) {
      box-shadow: none !important;
      border: 0;
      textarea {
        text-align: center;
        font-size: 12px;
        font-family: 微软雅黑;
      }
      .el-textarea__inner {
        box-shadow: none;
        border-radius: 0;
        border-bottom: 0;
        resize: none;
      }
    }
  }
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
  font-family: 宋体, sans-serif;
  font-size: 10.5px;
  overflow: hidden;
  height: 20px;
  word-break: normal;
  white-space: nowrap;
}

.tg th {
  border-color: black;
  border-style: solid;
  border-width: 1px;
  font-family: 宋体, sans-serif;
  font-size: 10.5px;
  font-weight: normal;
  overflow: hidden;
  padding: 10px 5px;
  word-break: normal;
}

.tg th.pqr-no-cell {
  height: auto;
  overflow: visible;
  white-space: normal;
  vertical-align: middle;
  text-align: center;
  cursor: pointer;
}

.pqr-no-cell :deep(.el-form-item) {
  margin-bottom: 0;
}

.pqr-no-cell :deep(.el-form-item__content) {
  line-height: normal !important;
}

.pqr-no-value {
  width: 100%;
  min-height: 22px;
  cursor: pointer;
  text-align: center;
}

.pqr-no-item {
  display: block;
  line-height: 18px;
  font-size: 12px;
  white-space: normal;
  word-break: break-all;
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
  padding: 0 5px;
}

.tg td.wps-col-wide {
  width: 16%;
}

.tg td.wps-col-narrow {
  width: 6%;
  white-space: normal;
  word-break: break-word;
}

.cell-line {
  display: flex;
  align-items: center;
}

.tg td.comma-wrap-cell {
  height: auto !important;
  overflow: visible;
  white-space: normal;
  vertical-align: middle;
  padding: 1px 4px;
}

.tg td.comma-wrap-cell :deep(.el-form-item) {
  width: 100%;
  margin-bottom: 0;
}

.tg td.comma-wrap-cell :deep(.el-form-item__content) {
  width: 100%;
  line-height: normal !important;
  justify-content: center;
}

.tg td.comma-wrap-cell :deep(.el-input),
.tg td.comma-wrap-cell :deep(.el-textarea),
.tg td.comma-wrap-cell :deep(.el-autocomplete) {
  width: 100%;
  height: auto !important;
}

.tg td.comma-wrap-cell :deep(.el-textarea__inner) {
  min-height: 20px !important;
  padding: 0 2px;
  border: none;
  border-radius: 0;
  box-shadow: none !important;
  background-color: transparent;
  text-align: center;
  font-family: 宋体, sans-serif;
  font-size: 12px;
  line-height: 18px;
  color: #000;
  resize: none;
  overflow: hidden;
  white-space: pre-line;
}

.tg td.types-wrap-cell {
  height: auto !important;
  overflow: visible;
  white-space: normal;
  vertical-align: middle;
  padding: 1px 2px;
}

.tg td.types-wrap-cell :deep(.el-form-item),
.tg td.types-wrap-cell :deep(.el-form-item__content),
.tg td.types-wrap-cell :deep(.el-autocomplete),
.tg td.types-wrap-cell :deep(.el-textarea) {
  width: 100%;
  height: auto !important;
}

.tg td.types-wrap-cell :deep(.el-form-item) {
  margin-bottom: 0;
}

.tg td.types-wrap-cell :deep(.el-form-item__content) {
  line-height: normal !important;
  justify-content: center;
}

.tg td.types-wrap-cell :deep(.el-textarea__inner) {
  min-height: 20px !important;
  height: auto !important;
  padding: 0 2px;
  border: none;
  border-radius: 0;
  box-shadow: none !important;
  background-color: transparent;
  text-align: center;
  font-family: 宋体, sans-serif;
  font-size: 12px;
  line-height: 18px;
  color: #000;
  resize: none;
  overflow: hidden;
  white-space: pre-wrap;
  word-break: break-word;
  overflow-wrap: anywhere;
}

.tg td.flat-input-cell {
  --el-input-border-color: transparent;
  --el-input-hover-border-color: transparent;
  --el-input-focus-border-color: transparent;
  --el-input-bg-color: transparent;
  --el-fill-color-blank: transparent;
}

.tg td.flat-input-cell :deep(.el-input__wrapper),
.tg td.flat-input-cell :deep(.el-input__wrapper:hover),
.tg td.flat-input-cell :deep(.el-input__wrapper.is-focus),
.tg td.flat-input-cell :deep(.el-textarea__inner),
.tg td.flat-input-cell :deep(.el-textarea__inner:hover),
.tg td.flat-input-cell :deep(.el-textarea__inner:focus) {
  border: none !important;
  outline: none !important;
  box-shadow: none !important;
  background-color: transparent !important;
}

.base-metal-group-fields {
  width: 100%;
  gap: 0px;

  :deep(.el-form-item) {
    flex: 1;
    min-width: 0;
    margin-bottom: 0;
  }

  :deep(.el-input) {
    width: 100%;
    height: 20px;
  }

  :deep(.el-input__wrapper) {
    box-shadow: none !important;
    background-color: transparent !important;
  }

  :deep(.el-input__wrapper.is-focus) {
    box-shadow: none !important;
  }
}

.no-show-underline {
  :deep(.el-input__wrapper) {
    box-shadow: none !important;
    background-color: transparent !important;
  }

  :deep(.el-input__wrapper.is-focus) {
    box-shadow: none !important;
  }
}

.remarks-row {
  td {
    height: auto !important;
    overflow: visible !important;
    white-space: normal !important;
  }

  :deep(.el-form-item),
  :deep(.el-form-item__content) {
    height: auto !important;
    line-height: normal !important;
  }

  :deep(.el-textarea__inner) {
    min-height: 30px !important;
    box-shadow: none !important;
    resize: none;
    overflow: hidden;
    line-height: 18px;
    white-space: pre-wrap;
  }
}

.remarks-line {
  display: flex;
  align-items: flex-start;
  min-height: 30px;
}

.base-metal-group-separator {
  flex: none;
  line-height: 24px;
}

.tg-0lax1 {
  text-align: left;
  vertical-align: top;
  padding: 0 5px;
}

.en-title {
  font-size: 12px;
  font-family: SimSun, "Songti SC", serif;
  font-style: normal;
  color: #333;
}

.wps-form {
  position: relative;
  display: flex;
  justify-content: center;
  width: 297mm;
  // height: 210mm;
  box-sizing: border-box;
  padding: 10px 10px 26px;
}

.wps-form:fullscreen {
  width: 100%;
  height: 100%;
  overflow: auto;
  background: #fff;
  justify-content: flex-start;
}

.wps-form-header__actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.wps-form-fullscreen {
  height: 22px;
  padding: 0 8px;
  border: 1px solid #409eff;
  border-radius: 4px;
  background: #fff;
  color: #409eff;
  font-size: 12px;
  line-height: 20px;
  cursor: pointer;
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
}

.upload-placeholder:before {
  content: "+";
  font-size: 24px;
  margin-bottom: 8px;
}

.square-radio {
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
      line-height: 1;
    }
  }
}

:deep(.el-checkbox) {
  height: 24px;
  margin-right: 0;

  .el-checkbox__input:not(.is-checked) .el-checkbox__inner {
    background: #fff !important;
    border: 1px solid #909399 !important;
    box-shadow: none !important;
  }

  .el-checkbox__input.is-checked .el-checkbox__inner {
    background: #00558d !important;
    border-color: #00558d !important;
    box-shadow: none !important;
  }

  .el-checkbox__input.is-checked .el-checkbox__inner::after {
    border-color: #fff !important;
  }
}

:deep(.el-checkbox__label) {
  padding-left: 0px;
  color: #000 !important;
  font-size: 10px;
}

:deep(.el-checkbox .el-checkbox__input.is-checked + .el-checkbox__label) {
  color: #000 !important;
}

.progression-checks {
  display: inline-flex;
  align-items: center;
}

:deep(.el-input) {
  height: 20px;
  .el-input-group__append {
    padding: 0 10px 0 0;
    box-shadow: none;
    background-color: transparent;
  }

  .el-input__inner {
    text-align: center;
    height: 20px;
    line-height: 20px;
  }

  .el-form-item__content {
    line-height: 20px;
  }

  .el-input__wrapper {
    padding: 0;
  }
  .el-textarea {
    text-align: center;
    box-shadow: none;
  }
}

.wps-form-header {
  width: 100%;
  font-size: 12px;
  display: flex;
  justify-content: space-between;
  padding: 0 10px;
}
.bzr {
  width: 100%;
  opacity: 0;
}
.bzr:hover {
  opacity: 1;
}
.reviewer-sign {
  position: relative;
  width: 100%;
  height: 45px;
}

.reviewer-sign.is-editable {
  cursor: text;
}

.reviewer-sign__img {
  position: absolute;
  left: 50%;
  top: 50%;
  z-index: 0;
  width: 110px;
  height: 40px;
  object-fit: contain;
  transform: translate(-50%, -50%);
  pointer-events: none;
}

.reviewer-sign__editor {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
}

.reviewer-sign__name {
  display: block;
  width: 100%;
  line-height: 45px;
  text-align: center;
}

.reviewer-sign__clear {
  position: absolute;
  top: 2px;
  right: 2px;
  z-index: 3;
  width: 16px;
  height: 16px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: #909399;
  color: #fff;
  font-size: 14px;
  line-height: 14px;
  cursor: pointer;
}

.reviewer-sign__clear:hover {
  background: #f56c6c;
}

.reviewer-sign :deep(.el-autocomplete),
.reviewer-sign :deep(.el-input) {
  width: 100%;
  height: 100%;
}

.reviewer-sign :deep(.el-input__wrapper) {
  width: 100%;
  height: 100%;
  background-color: transparent;
  box-shadow: none !important;
}

.reviewer-sign :deep(.el-input__inner) {
  text-align: center;
}
:deep(.el-form-item--default .el-form-item__content) {
  //height: 22px !important;
  line-height: 17px !important;
}

/* 图片预览容器 */
.image-preview-wrapper {
  position: relative;
  width: 100%;
}

/* 删除按钮 */
.image-delete-btn {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 40px;
  height: 40px;
  background-color: rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.3s ease;
  z-index: 10;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.image-preview-wrapper:hover .image-delete-btn {
  opacity: 1;
}

.image-delete-btn:hover {
  background-color: rgba(255, 255, 255, 1);
  transform: translate(-50%, -50%) scale(1.1);
}

/* 图片右键菜单样式 */
.image-context-menu {
  position: fixed;
  background: white;
  border-radius: 4px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);
  z-index: 9999;
  min-width: 120px;
  padding: 4px 0;
}

.image-context-menu .menu-item {
  padding: 8px 16px;
  cursor: pointer;
  font-size: 14px;
  color: #333;
  transition: background-color 0.2s;
}

.image-context-menu .menu-item:hover {
  background-color: #f5f7fa;
}

.image-context-menu .delete-item {
  color: #ff4d4f;
}

.image-context-menu .delete-item:hover {
  background-color: #fff1f0;
}
.bottom-area {
  position: absolute;
  bottom: 13px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  justify-content: center;
  // width: 100%;
  // background-color: #fff;
}
</style>
<style>
.wpsNoRevClass .el-input__inner {
  font-size: 18px !important;
}

.wps-form td.flat-input-cell .el-input__wrapper,
.wps-form td.flat-input-cell .el-input__wrapper:hover,
.wps-form td.flat-input-cell .el-input__wrapper.is-focus,
.wps-form td.flat-input-cell .el-textarea__inner,
.wps-form td.flat-input-cell .el-textarea__inner:hover,
.wps-form td.flat-input-cell .el-textarea__inner:focus,
.wps-form td.flat-input-cell .el-textarea__inner.is-focus,
.wps-form td.comma-wrap-cell .el-input__wrapper,
.wps-form td.comma-wrap-cell .el-input__wrapper:hover,
.wps-form td.comma-wrap-cell .el-input__wrapper.is-focus,
.wps-form td.comma-wrap-cell .el-textarea__inner,
.wps-form td.comma-wrap-cell .el-textarea__inner:hover,
.wps-form td.comma-wrap-cell .el-textarea__inner:focus,
.wps-form td.comma-wrap-cell textarea {
  --el-input-border-color: transparent !important;
  --el-input-hover-border-color: transparent !important;
  --el-input-focus-border-color: transparent !important;
  --el-input-bg-color: transparent !important;
  --el-fill-color-blank: transparent !important;
  border: none !important;
  outline: none !important;
  box-shadow: none !important;
  background-color: transparent !important;
  border-radius: 0 !important;
}

.el-textarea .el-input--default {
  box-shadow: none !important;
}
</style>
