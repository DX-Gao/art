<template>
  <div class="wps-area print-modal" id="wpsPrintArea">
    <el-form ref="wpsGbRef" :model="form" :rules="rules" :disabled="disabled">
      <table class="wps-table">
        <colgroup>
          <col style="width: 15%" />
          <col style="width: 85%" />
        </colgroup>
        <thead>
          <tr>
            <td
              class="border-cell"
              style="
                font-size: 18.67px;
                font-weight: bold;
                text-align: center;
                line-height: 46px;
              "
            >
              <strong>LMT</strong>
            </td>
            <td
              class="border-cell"
              style="font-size: 18.67px; font-weight: bold; text-align: center"
            >
              <strong>Welding Procedure Specification (WPS)</strong>
              <br />
              <span style="letter-spacing: 2rem; width: 100%">焊接工艺规程</span>
            </td>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colspan="2">
              <div style="font-size: 10px; display: flex; gap: 20px; margin-left: 10px">
                <div class="ped-inline-field ped-inline-field--single" style="width: 50%">
                  <strong>WPS No. / Rev. :</strong>
                  <el-form-item
                    prop="wpsNoRev"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-wpsNoRev')
                    "
                  >
                    <el-autocomplete
                      placeholder=""
                      v-model="form.wpsNoRev"
                      clearable
                      :fetch-suggestions="queryWpsNoRevSuggestions"
                      :trigger-on-focus="true"
                      @select="handleWpsNoRevSelect"
                      style="
                        font-size: 10px;
                        box-shadow: none !important;
                        outline: none;
                        border: none;

                        border-radius: 0px !important;
                      "
                    />
                  </el-form-item>
                </div>
                <div class="ped-inline-field" style="width: 50%">
                  <strong>WPQR NO.:</strong>
                  <el-form-item
                    prop="wpqrNo"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-wpqrNo')
                    "
                  >
                  <div
                    class="ped-wpqr-value"
                    @click="handlewpsnopqr"
                  >
                    <template v-if="wpqrNoList.length">
                      <span
                        v-for="(no, index) in wpqrNoList"
                        :key="`${index}-${no}`"
                        class="ped-wpqr-item"
                      >{{ no }}</span>
                    </template>
                    <span v-else>&nbsp;</span>
                  </div>
                    <!-- <el-input
                      class="ped-wpqr-input"
                      placeholder=""
                      readonly
                      @click="handlewpsnopqr"
                      v-model="form.wpqrNo"
                      style="
                        font-size: 10px;
                        box-shadow: none !important;
                        outline: none;
                        border: none;
                        border-radius: 0px !important;
                      "
                    /> -->
                  </el-form-item>
                </div>
              </div>
              <div style="font-size: 10px; display: flex; gap: 20px; margin-left: 10px">
                <div class="ped-inline-field" style="width: 50%">焊接工艺规程号/版次</div>
                <div class="ped-inline-field" style="width: 50%">焊接工艺评定号</div>
              </div>
              <div style="font-size: 10px; display: flex; gap: 20px; margin-left: 10px">
                <div class="ped-inline-field" style="width: 50%">
                  <strong>Method of preparation and cleaning:</strong>
                  <el-form-item
                    prop="prepareAndClean"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-prepareAndClean')
                    "
                  >
                    <GbGasAutocomplete
  v-model="form.prepareAndClean"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_prepare_and_clean_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                  </el-form-item>
                </div>
                <div class="ped-inline-field" style="width: 50%">
                  <strong>Parent material designation(s):</strong>
                  <el-form-item
                    prop="materialDesignation"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick(
                        $event,
                        $el,
                        form.wpsNoRev + '-materialDesignation',
                      )
                    "
                  >
                    <GbGasAutocomplete
  v-model="form.materialDesignation"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_material_designation_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                  </el-form-item>
                </div>
              </div>
              <div style="font-size: 10px; display: flex; gap: 20px; margin-left: 10px">
                <div class="ped-inline-field" style="width: 50%">坡口制备和清洁方法</div>
                <div class="ped-inline-field" style="width: 50%">母材组别</div>
              </div>
              <div style="font-size: 10px; display: flex; gap: 20px; margin-left: 10px">
                <div class="ped-inline-field" style="width: 50%">
                  <strong>Joint type and weld type:</strong>
                  <el-form-item
                    prop="jointAndWeldType"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-jointAndWeldType')
                    "
                  >
                    <GbGasAutocomplete
  v-model="form.jointAndWeldType"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_joint_and_weld_type_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                  </el-form-item>
                </div>
                <div class="ped-inline-field" style="width: 50%">
                  <strong>Material thickness (mm):</strong>
                  <el-form-item
                    prop="materialThickness"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-materialThickness')
                    "
                  >
                    <GbGasAutocomplete
  v-model="form.materialThickness"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_material_thickness_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                  </el-form-item>
                </div>
              </div>
              <div style="font-size: 10px; display: flex; gap: 20px; margin-left: 10px">
                <div class="ped-inline-field" style="width: 50%">接头和焊缝形式</div>
                <div class="ped-inline-field" style="width: 50%">母材厚度</div>
              </div>
              <div style="font-size: 10px; display: flex; gap: 20px; margin-left: 10px">
                <div class="ped-inline-field" style="width: 50%">
                  <strong>Deposited weld metal thickness (mm):</strong>
                  <el-form-item
                    prop="weldMetalThickness"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-weldMetalThickness')
                    "
                  >
                    <GbGasAutocomplete
  v-model="form.weldMetalThickness"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_weld_metal_thickness_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                  </el-form-item>
                </div>
                <div class="ped-inline-field" style="width: 50%">
                  <strong>Outside diameter(mm):</strong>
                  <el-form-item
                    prop="outsideDiameter"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-outsideDiameter')
                    "
                  >
                    <GbGasAutocomplete
  v-model="form.outsideDiameter"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_outside_diameter_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                  </el-form-item>
                </div>
              </div>
              <div style="font-size: 10px; display: flex; gap: 20px; margin-left: 10px">
                <div class="ped-inline-field" style="width: 50%">焊缝金属厚度</div>
                <div class="ped-inline-field" style="width: 50%">外径</div>
              </div>
              <div style="font-size: 10px; display: flex; gap: 20px; margin-left: 10px">
                <div class="ped-inline-field" style="width: 50%">
                  <strong>Throat thickness (mm):</strong>
                  <el-form-item
                    prop="throatThickness"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-throatThickness')
                    "
                  >
                    <GbGasAutocomplete
  v-model="form.throatThickness"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_throat_thickness_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                  </el-form-item>
                </div>
                <div class="ped-inline-field" style="width: 50%">
                  <strong>Degree of mechanization:</strong>
                  <el-form-item
                    prop="degreeOfMechanization"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick(
                        $event,
                        $el,
                        form.wpsNoRev + '-degreeOfMechanization',
                      )
                    "
                  >
                    <GbGasAutocomplete
  v-model="form.degreeOfMechanization"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_degree_of_mechanization_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                  </el-form-item>
                </div>
              </div>
              <div style="font-size: 10px; display: flex; gap: 20px; margin-left: 10px">
                <div class="ped-inline-field" style="width: 50%">角焊缝喉高</div>
                <div class="ped-inline-field" style="width: 50%">自动化程度</div>
              </div>
              <div style="font-size: 10px; display: flex; gap: 20px; margin-left: 10px">
                <div class="ped-inline-field" style="width: 50%">
                  <strong>Mode(s) of metal transfer:</strong>
                  <el-form-item
                    prop="modeOfMetalTransfer"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick(
                        $event,
                        $el,
                        form.wpsNoRev + '-modeOfMetalTransfer',
                      )
                    "
                  >
                    <GbGasAutocomplete
  v-model="form.modeOfMetalTransfer"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_mode_of_metal_transfer_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                  </el-form-item>
                </div>
                <div class="ped-inline-field" style="width: 50%">
                  <strong>Welding position:</strong>
                  <el-form-item
                    prop="weldPosition"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-weldPosition')
                    "
                  >
                    <GbGasAutocomplete
  v-model="form.weldPosition"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_weld_position_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                  </el-form-item>
                </div>
              </div>
              <div style="font-size: 10px; display: flex; gap: 20px; margin-left: 10px">
                <div class="ped-inline-field" style="width: 50%">熔滴过渡形式</div>
                <div class="ped-inline-field" style="width: 50%">焊接位置</div>
              </div>
              <div style="font-size: 10px; margin-left: 10px">
                <strong>Weld Preparation Details (Sketch)</strong> 焊接坡口图（草图）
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
                        style="font-size: 10px; font-weight: bold; text-align: center"
                      >
                        <strong>Joint design</strong> 接头设计
                      </td>
                      <td
                        class="border-cell"
                        style="font-size: 10px; font-weight: bold; text-align: center"
                      >
                        <strong>Welding sequences</strong> 焊接顺序
                      </td>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="border-cell">
                        <div
                          class="image-upload-container"
                          :class="{ 'is-disabled': disabled }"
                          @click="triggerUpload"
                          @paste="handlePaste"
                          @mouseenter="e => e.target.focus()"
                          @keydown="e => handleAutoPaste(0, e)"
                          @contextmenu.prevent="showImageContextMenu($event, 'jd')"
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
                              style="width: 100%; height: 200px; object-fit: fill"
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
                      <td class="border-cell">
                        <div
                          class="image-upload-container"
                          :class="{ 'is-disabled': disabled }"
                          @click="triggerUploadD"
                          @paste="handlePaste"
                          @mouseenter="e => e.target.focus()"
                          @keydown="e => handleAutoPaste(1, e)"
                          @contextmenu.prevent="showImageContextMenu($event, 'weld')"
                          tabindex="0"
                          :style="{
                            backgroundColor: weldImgPath ? '#f5f5f5' : '#e0e0e0',
                          }"
                        >
                          <input
                            type="file"
                            ref="fileInput1"
                            accept="image/*"
                            style="display: none"
                            @change="handleImageUpload"
                          />

                          <div v-if="weldImgPath" class="image-preview-wrapper">
                            <el-image
                              style="width: 100%; height: 200px; object-fit: fill"
                              :src="url + weldImgPath"
                              fit="contain"
                            />
                            <!-- <div class="image-delete-btn" @click.stop="deleteWeldImage">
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
                    </tr>
                  </tbody>
                </table>
              </div>
              <div style="font-size: 10px; margin-left: 10px">
                <strong>Welding details</strong> 焊接细节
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
                    <col style="width: 9%" />
                    <col style="width: 9%" />
                    <col style="width: 10%" />
                    <col style="width: 9%" />
                    <col style="width: 9%" />
                    <col style="width: 9%" />
                    <col style="width: 10%" />
                    <col style="width: 15%" />
                    <col style="width: 10%" />
                    <col style="width: 10%" />
                    <col style="width: 10%" />
                  </colgroup>
                  <thead>
                    <tr>
                      <td
                        class="border-cell btncz"
                        style="font-size: 10px; text-align: center"
                      >
                        操作
                      </td>
                      <td class="border-cell" style="font-size: 10px; text-align: center">
                        <strong>Run</strong> <br />焊道
                      </td>
                      <td class="border-cell" style="font-size: 10px; text-align: center">
                        <strong>Welding</strong> <br /><strong>Process</strong
                        ><br />焊接方法
                      </td>
                      <td
                        class="border-cell"
                        colspan="2"
                        style="font-size: 10px; text-align: center"
                      >
                        <strong>Size of filler material</strong><br />焊材及规格
                      </td>
                      <td class="border-cell" style="font-size: 10px; text-align: center">
                        <strong>Current</strong> <br />电流<br /><strong>(A)</strong>
                      </td>
                      <td class="border-cell" style="font-size: 10px; text-align: center">
                        <strong>Voltage</strong> <br />电压<br /><strong>(V)</strong>
                      </td>
                      <td class="border-cell" style="font-size: 10px; text-align: center">
                        <strong>Type of current/polarity</strong> <br />电源种类及极性
                      </td>
                      <td class="border-cell" style="font-size: 10px; text-align: center">
                        <strong>Wire feed speed</strong> <br />送丝速度<br /><strong
                          >(mm/min)</strong
                        >
                      </td>
                      <td class="border-cell" style="font-size: 10px; text-align: center">
                        <strong>Travel speed</strong> <br />焊接速度 <br /><strong
                          >(mm/min)</strong
                        >
                      </td>
                      <td class="border-cell" style="font-size: 10px; text-align: center">
                        <strong>Heat input</strong> <br />热输入 <br /><strong
                          >(KJ/mm)</strong
                        >
                      </td>
                    </tr>
                  </thead>
                  <tbody style="border: 1px solid black">
                    <template v-for="(item, index) in form.dataSource" :key="index">
                      <tr>
                        <td
                          class="tg-baqh btncz"
                          style="
                            border-top: none;
                            border-left: 1px solid black;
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
                              @click="addElectricalRow(index)"
                              :disabled="disabled"
                              style="font-size: 10px"
                            >
                              +
                            </el-tag>
                            <el-tag
                              type="primary"
                              size="small"
                              @click="deleteElectricalRow(index)"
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
                          <el-form-item
                            prop="run"
                            @contextmenu="handleRightClick($event, $el, 'dataSource-run')"
                          >
                            <GbGasAutocomplete
                              v-model="item.run"
                              class="ped-autocomplete ped-table-autocomplete no-border-textarea"
                              storage-key="ped_table_run_options"
                              field-type="gas"
                              :auto-fill-map="{}"
                              type="textarea"
                              autosize
                              :input-style="pedTableCellInputStyle"
                            />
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
                          <el-form-item
                            prop="weldingProcess"
                            @contextmenu="
                              handleRightClick($event, $el, 'dataSource-weldingProcess')
                            "
                          >
                            <GbGasAutocomplete
                              v-model="item.weldingProcess"
                              class="ped-autocomplete ped-table-autocomplete no-border-textarea"
                              storage-key="ped_table_welding_process_options"
                              field-type="gas"
                              :auto-fill-map="{}"
                              type="textarea"
                              autosize
                              :input-style="pedTableCellInputStyle"
                            />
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
                          <el-form-item
                            prop="fillerMaterial"
                            @contextmenu="
                              handleRightClick($event, $el, 'dataSource-fillerMaterial')
                            "
                          >
                            <GbGasAutocomplete
                              v-model="item.fillerMaterial"
                              class="ped-autocomplete ped-table-autocomplete no-border-textarea"
                              storage-key="ped_table_filler_material_options"
                              field-type="gas"
                              :auto-fill-map="{}"
                              type="textarea"
                              autosize
                              :input-style="pedTableCellInputStyle"
                              @change="value => handleFillerMetalChange(item, value)"
                            />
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
                          <el-form-item
                            prop="fillerMaterials"
                            @contextmenu="
                              handleRightClick($event, $el, 'dataSource-fillerMaterials')
                            "
                          >
                            <GbGasAutocomplete
                              v-model="item.fillerMaterials"
                              class="ped-autocomplete ped-table-autocomplete no-border-textarea"
                              storage-key="ped_table_filler_material_size_options"
                              field-type="mixture"
                              :parent-gas="item.fillerMaterial"
                              :auto-fill-map="{}"
                              type="textarea"
                              autosize
                              :input-style="pedTableCellInputStyle"
                            />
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
                          <el-form-item
                            prop="current"
                            @contextmenu="
                              handleRightClick($event, $el, 'dataSource-current')
                            "
                          >
                            <GbGasAutocomplete
                              v-model="item.current"
                              class="ped-autocomplete ped-table-autocomplete no-border-textarea"
                              storage-key="ped_table_current_options"
                              field-type="gas"
                              :auto-fill-map="{}"
                              type="textarea"
                              autosize
                              :input-style="pedTableCellInputStyle"
                            />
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
                          <div class="cell-line base-metal-group-fields">
                            <el-form-item
                              prop="voltage0"
                              @contextmenu="
                                handleRightClick($event, $el, 'dataSource-voltage0')
                              "
                            >
                              <el-input
                                placeholder=""
                                v-model="item.voltage0"
                                class="ped-table-input"
                                :input-style="pedTableCellInputStyle"
                              />
                            </el-form-item>
                            <span class="base-metal-group-separator">~</span>
                            <el-form-item
                              prop="voltage1"
                              @contextmenu="
                                handleRightClick($event, $el, 'dataSource-voltage1')
                              "
                            >
                              <el-input
                                placeholder=""
                                v-model="item.voltage1"
                                class="ped-table-input"
                                :input-style="pedTableCellInputStyle"
                              />
                            </el-form-item>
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
                          <div class="cell-line base-metal-group-fields">
                            <el-form-item
                              prop="type"
                              @contextmenu="
                                handleRightClick($event, $el, 'dataSource-type')
                              "
                            >
                              <GbGasAutocomplete
                                v-model="item.type"
                                class="ped-autocomplete ped-table-autocomplete no-border-textarea"
                                storage-key="ped_table_type_options"
                                field-type="gas"
                                :auto-fill-map="{}"
                                type="textarea"
                                autosize
                                :input-style="pedTableCellInputStyle"
                              />
                            </el-form-item>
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
                          <div class="cell-line base-metal-group-fields">
                            <el-form-item
                              prop="wireFeedSpeed0"
                              @contextmenu="
                                handleRightClick($event, $el, 'dataSource-wireFeedSpeed0')
                              "
                            >
                              <el-input
                                placeholder=""
                                v-model="item.wireFeedSpeed0"
                                class="ped-table-input"
                                :input-style="pedTableCellInputStyle"
                              />
                            </el-form-item>
                            <!-- <span class="base-metal-group-separator">~</span>
                            <el-form-item
                              prop="wireFeedSpeed1"
                              @contextmenu="
                                handleRightClick($event, $el, 'dataSource-wireFeedSpeed1')
                              "
                            >
                              <el-input
                                placeholder=""
                                v-model="item.wireFeedSpeed1"
                                class="ped-table-input"
                                :input-style="pedTableCellInputStyle"
                              />
                            </el-form-item> -->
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
                          <div class="cell-line base-metal-group-fields">
                            <el-form-item
                              prop="travelSpeed0"
                              @contextmenu="
                                handleRightClick($event, $el, 'dataSource-travelSpeed0')
                              "
                            >
                              <el-input
                                placeholder=""
                                v-model="item.travelSpeed0"
                                class="ped-table-input"
                                :input-style="pedTableCellInputStyle"
                              />
                            </el-form-item>
                            <span class="base-metal-group-separator">~</span>
                            <el-form-item
                              prop="travelSpeed1"
                              @contextmenu="
                                handleRightClick($event, $el, 'dataSource-travelSpeed1')
                              "
                            >
                              <el-input
                                placeholder=""
                                v-model="item.travelSpeed1"
                                class="ped-table-input"
                                style="width: 90%"
                                :input-style="pedTableCellInputStyle"
                              />
                            </el-form-item>
                          </div>
                        </td>
                        <td
                          class="tg-baqh"
                          style="
                            /*border-top: none;*/
                            /*border-left: none;*/
                            border-right: 1px solid black;
                            border-bottom: 1px solid black;
                          "
                        >
                          <el-form-item
                            prop="heatInput"
                            @contextmenu="
                              handleRightClick($event, $el, 'dataSource-heatInput')
                            "
                          >
                            <GbGasAutocomplete
                              v-model="item.heatInput"
                              class="ped-autocomplete ped-table-autocomplete no-border-textarea"
                              storage-key="ped_table_heat_input_options"
                              field-type="gas"
                              :auto-fill-map="{}"
                              type="textarea"
                              autosize
                              :input-style="pedTableCellInputStyle"
                            />
                          </el-form-item>
                        </td>
                      </tr>
                    </template>
                  </tbody>
                  <!--                  <tbody>
                    <template v-for="(item, index) in form.dataSource" :key="index">
                      <tr>
                         <td class="border-cell">
                          <div style="
                              display: flex;
                              gap: 4px;
                              justify-content: center;
                              align-items: center;
                            ">
                            <el-tag type="success" size="small" :disabled="disabled" style="font-size: 10px"
                              @click="addElectricalRow(index)">
                              +
                            </el-tag>
                            <el-tag type="primary" size="small" :disabled="disabled || form.dataSource.length <= 1"
                              style="font-size: 10px" @click="deleteElectricalRow(index)">
                              -
                            </el-tag>
                          </div>
                        </td>
                        <td
                          class="border-cell"
                          style="font-size: 10px; text-align: center"
                        >
                          <el-form-item prop="run" style="margin-bottom: 0; flex: 1" @contextmenu="handleRightClick($event, $el, 'dataSource2-run')">
                            <el-input
                              placeholder=""
                              v-model="item.run"
                              style="font-size: 10px"
                              :style="{
                                '&#45;&#45;el-input-border-color': 'transparent',
                                border: 'none',

                                borderRadius: 0,
                                boxShadow: 'none',
                              }"
                            />
                          </el-form-item>
                        </td>
                        <td
                          class="border-cell"
                          style="font-size: 10px; text-align: center"
                        >
                          <el-form-item
                            prop="weldingProcess"
                            style="margin-bottom: 0; flex: 1"
                            @contextmenu="handleRightClick($event, $el, 'dataSource2-weldingProcess')"
                          >
                            <el-input
                              placeholder=""
                              v-model="item.weldingProcess"
                              style="font-size: 10px"
                              :style="{
                                '&#45;&#45;el-input-border-color': 'transparent',
                                border: 'none',
                                borderBottom: '1px solid #333',
                                borderRadius: 0,
                                boxShadow: 'none',
                              }"
                            />
                          </el-form-item>
                        </td>
                        <td
                          class="border-cell"
                          style="font-size: 10px; text-align: center"
                        >
                          <el-form-item
                            prop="fillerMaterial"
                            style="margin-bottom: 0; flex: 1"
                            @contextmenu="handleRightClick($event, $el, 'dataSource2-fillerMaterial')"
                          >
                            <el-input
                              placeholder=""
                              v-model="item.fillerMaterial"
                              style="font-size: 10px"
                              :style="{
                                '&#45;&#45;el-input-border-color': 'transparent',
                                border: 'none',
                                borderBottom: '1px solid #333',
                                borderRadius: 0,
                                boxShadow: 'none',
                              }"
                            />
                          </el-form-item>
                        </td>
                        <td
                          class="border-cell"
                          style="font-size: 10px; text-align: center"
                        >
                          <el-form-item prop="current" style="margin-bottom: 0; flex: 1" @contextmenu="handleRightClick($event, $el, 'dataSource2-current')">
                            <el-input
                              placeholder=""
                              v-model="item.current"
                              style="font-size: 10px"
                              :style="{
                                '&#45;&#45;el-input-border-color': 'transparent',
                                border: 'none',
                                borderBottom: '1px solid #333',
                                borderRadius: 0,
                                boxShadow: 'none',
                              }"
                            />
                          </el-form-item>
                        </td>
                        <td
                          class="border-cell"
                          style="font-size: 10px; text-align: center"
                        >
                          <el-form-item prop="voltage" style="margin-bottom: 0; flex: 1" @contextmenu="handleRightClick($event, $el, 'dataSource2-voltage')">
                            <el-input
                              placeholder=""
                              v-model="item.voltage"
                              style="font-size: 10px"
                              :style="{
                                '&#45;&#45;el-input-border-color': 'transparent',
                                border: 'none',
                                borderBottom: '1px solid #333',
                                borderRadius: 0,
                                boxShadow: 'none',
                              }"
                            />
                          </el-form-item>
                        </td>
                        <td
                          class="border-cell"
                          style="font-size: 10px; text-align: center"
                        >
                          <el-form-item prop="type" style="margin-bottom: 0; flex: 1" @contextmenu="handleRightClick($event, $el, 'dataSource2-type')">
                            <el-input
                              placeholder=""
                              v-model="item.type"
                              style="font-size: 10px"
                              :style="{
                                '&#45;&#45;el-input-border-color': 'transparent',
                                border: 'none',
                                borderBottom: '1px solid #333',
                                borderRadius: 0,
                                boxShadow: 'none',
                              }"
                            />
                          </el-form-item>
                        </td>
                        <td
                          class="border-cell"
                          style="font-size: 10px; text-align: center"
                        >
                          <el-form-item
                            prop="wireFeedSpeed"
                            style="margin-bottom: 0; flex: 1"
                            @contextmenu="handleRightClick($event, $el, 'dataSource2-wireFeedSpeed')"
                          >
                            <el-input
                              placeholder=""
                              v-model="item.wireFeedSpeed"
                              style="font-size: 10px"
                              :style="{
                                '&#45;&#45;el-input-border-color': 'transparent',
                                border: 'none',
                                borderBottom: '1px solid #333',
                                borderRadius: 0,
                                boxShadow: 'none',
                              }"
                            />
                          </el-form-item>
                        </td>
                        <td
                          class="border-cell"
                          style="font-size: 10px; text-align: center"
                        >
                          <el-form-item
                            prop="travelSpeed"
                            style="margin-bottom: 0; flex: 1"
                            @contextmenu="handleRightClick($event, $el, 'dataSource2-travelSpeed')"
                          >
                            <el-input
                              placeholder=""
                              v-model="item.travelSpeed"
                              style="font-size: 10px"
                              :style="{
                                '&#45;&#45;el-input-border-color': 'transparent',
                                border: 'none',
                                borderBottom: '1px solid #333',
                                borderRadius: 0,
                                boxShadow: 'none',
                              }"
                            />
                          </el-form-item>
                        </td>
                        <td
                          class="border-cell"
                          style="font-size: 10px; text-align: center"
                        >
                          <el-form-item
                            prop="heatInput"
                            style="margin-bottom: 0; flex: 1"
                            @contextmenu="handleRightClick($event, $el, 'dataSource2-heatInput')"
                          >
                            <el-input
                              placeholder=""
                              v-model="item.heatInput"
                              style="font-size: 10px"
                              :style="{
                                '&#45;&#45;el-input-border-color': 'transparent',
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
                  </tbody>-->
                </table>
              </div>
              <div
                class="ped-inline-field"
                style="
                  font-size: 10px;
                  margin-left: 10px;
                  margin-top: 15px;
                "
              >
                <strong>Filler material designation and make:</strong>
                <el-form-item
                  prop="fillerMaterialDesignation"
                  style="margin-bottom: 0; flex: 1"
                  @contextmenu="
                    handleRightClick(
                      $event,
                      $el,
                      form.wpsNoRev + '-fillerMaterialDesignation',
                    )
                  "
                >
                  <GbGasAutocomplete
  v-model="form.fillerMaterialDesignation"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_filler_material_designation_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                  <!--                  <el-input
                    placeholder=""
                    v-model="form.fillerMaterialDesignation"
                    style="font-size: 10px"
                    :style="{
                      '&#45;&#45;el-input-border-color': 'transparent',
                      border: 'none',
                      borderRadius: 0,
                      boxShadow: 'none',
                    }"
                  />-->
                </el-form-item>
              </div>
              <div style="font-size: 10px; margin-left: 10px">填充金属型号和厂家</div>
              <div class="ped-inline-field" style="font-size: 10px; margin-left: 10px">
                <strong>Any special baking or drying:</strong>
                <el-form-item
                  prop="bakingOrDrying"
                  style="margin-bottom: 0; flex: 1"
                  @contextmenu="
                    handleRightClick($event, $el, form.wpsNoRev + '-bakingOrDrying')
                  "
                >
                  <GbGasAutocomplete
  v-model="form.bakingOrDrying"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_baking_or_drying_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                  <!--                  <el-input
                    placeholder=""
                    v-model="form.bakingOrDrying"
                    style="font-size: 10px"
                    :style="{
                      '&#45;&#45;el-input-border-color': 'transparent',
                      border: 'none',
                      borderRadius: 0,
                      boxShadow: 'none',
                    }"
                  />-->
                </el-form-item>
              </div>
              <div style="font-size: 10px; margin-left: 10px">焊材烘烤和干燥要求</div>
              <div style="display: flex; font-size: 10px; margin-left: 10px; gap: 10px">
                <div style="flex: 1"><strong>Designation gas/flux:</strong></div>
                <div class="ped-inline-field" style="min-width: 200px">
                  -<strong>Shielding</strong> 保护气:
                  <el-form-item
                    prop="shieldingGas"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-shieldingGas')
                    "
                  >
                    <GbGasAutocomplete
  v-model="form.shieldingGas"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_shielding_gas_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                  </el-form-item>
                </div>
                <div style="flex: 1"><strong>Gas flow rate:</strong></div>
                <div class="ped-inline-field" style="min-width: 200px">
                  -<strong>Shielding</strong> 保护气:
                  <el-form-item
                    prop="shieldingFlowRate"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-shieldingFlowRate')
                    "
                  >
                    <GbGasAutocomplete
  v-model="form.shieldingFlowRate"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_shielding_flow_rate_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                  </el-form-item>
                </div>
              </div>
              <div style="display: flex; font-size: 10px; margin-left: 10px; gap: 10px">
                <div style="flex: 1">气体/焊剂</div>
                <div class="ped-inline-field" style="min-width: 200px">
                  -<strong>Trailing</strong> 尾保护气:
                  <el-form-item
                    prop="trailingGas"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-trailingGas')
                    "
                  >
                    <GbGasAutocomplete
  v-model="form.trailingGas"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_trailing_gas_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                  </el-form-item>
                </div>
                <div style="flex: 1">气体流量</div>
                <div class="ped-inline-field" style="min-width: 200px">
                  -<strong>Trailing</strong> 尾保护气:
                  <el-form-item
                    prop="trailingFlowRate"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-trailingFlowRate')
                    "
                  >
                    <GbGasAutocomplete
  v-model="form.trailingFlowRate"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_trailing_flow_rate_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                  </el-form-item>
                </div>
              </div>
              <div style="display: flex; font-size: 10px; margin-left: 10px; gap: 10px">
                <div style="flex: 1"></div>
                <div class="ped-inline-field" style="min-width: 200px">
                  -<strong>Backing</strong> 背保护气:
                  <el-form-item
                    prop="backingGas"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-backingGas')
                    "
                  >
                    <GbGasAutocomplete
  v-model="form.backingGas"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_backing_gas_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                  </el-form-item>
                </div>
                <div style="flex: 1"></div>
                <div class="ped-inline-field" style="min-width: 200px">
                  -<strong>Backing</strong> 背保护气:
                  <el-form-item
                    prop="backingFlowRate"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-backingFlowRate')
                    "
                  >
                    <GbGasAutocomplete
  v-model="form.backingFlowRate"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_backing_flow_rate_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                  </el-form-item>
                </div>
              </div>
              <div style="display: flex; font-size: 10px; margin-left: 10px; gap: 10px">
                <div style="flex: 1"></div>
                <div class="ped-inline-field" style="min-width: 200px">
                  -<strong>Plasma</strong> 等离子气:
                  <el-form-item
                    prop="plasmaGas"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-plasmaGas')
                    "
                  >
                    <GbGasAutocomplete
  v-model="form.plasmaGas"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_plasma_gas_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                  </el-form-item>
                </div>
                <div style="flex: 1"></div>
                <div class="ped-inline-field" style="min-width: 200px">
                  -<strong>Plasma</strong> 等离子气:
                  <el-form-item
                    prop="plasmaFlowRate"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-plasmaFlowRate')
                    "
                  >
                    <GbGasAutocomplete
  v-model="form.plasmaFlowRate"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_plasma_flow_rate_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                  </el-form-item>
                </div>
              </div>
              <div style="width: 205mm; font-size: 10px; margin-top: 10px">
                <div style="display: flex; gap: 20px">
                  <div class="ped-inline-field" style="width: 50%; margin-left: 10px">
                    <strong>Tungsten electrode type/size:</strong>
                    <el-form-item
                      prop="tungstenType"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick($event, $el, form.wpsNoRev + '-tungstenType')
                      "
                    >
                      <GbGasAutocomplete
  v-model="form.tungstenType"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_tungsten_type_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                    </el-form-item>
                  </div>
                  <div class="ped-inline-field" style="width: 50%; margin-left: 10px">
                    <strong>Other information, e.g.:</strong>
                    <el-form-item
                      prop="otherInformation"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick($event, $el, form.wpsNoRev + '-otherInformation')
                      "
                    >
                      <GbGasAutocomplete
  v-model="form.otherInformation"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_other_information_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                    </el-form-item>
                  </div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div style="width: 50%">钨极类型及直径</div>
                  <div style="width: 50%">其他信息</div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div class="ped-inline-field" style="width: 50%">
                    <strong>Details of back gouging/backing:</strong>
                    <el-form-item
                      prop="backGougingDetails"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick(
                          $event,
                          $el,
                          form.wpsNoRev + '-backGougingDetails',
                        )
                      "
                    >
                      <GbGasAutocomplete
  v-model="form.backGougingDetails"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_back_gouging_details_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                    </el-form-item>
                  </div>
                  <div class="ped-inline-field" style="width: 50%">
                    <strong>Weaving (maximum width of run):</strong>
                    <el-form-item
                      prop="weavingMaxWidth"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick($event, $el, form.wpsNoRev + '-weavingMaxWidth')
                      "
                    >
                      <GbGasAutocomplete
  v-model="form.weavingMaxWidth"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_weaving_max_width_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                    </el-form-item>
                  </div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div style="width: 50%">背面清根/衬垫细节</div>
                  <div style="width: 50%">摆动焊（焊道最大宽度）</div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div class="ped-inline-field" style="width: 50%">
                    <strong>Preheating temperature:</strong>
                    <el-form-item
                      prop="preheatTemp"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick($event, $el, form.wpsNoRev + '-preheatTemp')
                      "
                    >
                      <GbGasAutocomplete
  v-model="form.preheatTemp"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_preheat_temp_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                    </el-form-item>
                  </div>
                  <div class="ped-inline-field" style="width: 50%">
                    <strong>Oscillation: amplitude, frequency, dwell time:</strong>
                    <el-form-item
                      prop="oscillation"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick($event, $el, form.wpsNoRev + '-oscillation')
                      "
                    >
                      <GbGasAutocomplete
  v-model="form.oscillation"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_oscillation_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                    </el-form-item>
                  </div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div style="width: 50%">预热温度</div>
                  <div style="width: 50%">摆动参数</div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div class="ped-inline-field" style="width: 50%">
                    <strong>Inter-pass temperature:</strong>
                    <el-form-item
                      prop="interPassTemp"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick($event, $el, form.wpsNoRev + '-interPassTemp')
                      "
                    >
                      <GbGasAutocomplete
  v-model="form.interPassTemp"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_inter_pass_temp_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                    </el-form-item>
                  </div>
                  <div class="ped-inline-field" style="width: 50%">
                    <strong>Pulse welding details:</strong>
                    <el-form-item
                      prop="pulseWeldDetails"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick($event, $el, form.wpsNoRev + '-pulseWeldDetails')
                      "
                    >
                      <GbGasAutocomplete
  v-model="form.pulseWeldDetails"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_pulse_weld_details_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                    </el-form-item>
                  </div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div style="width: 50%">层间温度</div>
                  <div style="width: 50%">脉冲焊接细节</div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div class="ped-inline-field" style="width: 50%">
                    <strong>Post-heating:</strong>
                    <el-form-item
                      prop="postHeat"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick($event, $el, form.wpsNoRev + '-postHeat')
                      "
                    >
                      <GbGasAutocomplete
  v-model="form.postHeat"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_post_heat_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                    </el-form-item>
                  </div>
                  <div class="ped-inline-field" style="width: 50%">
                    <strong>Distance contact tube/work piece:</strong>
                    <el-form-item
                      prop="contactTubeToWorkDistance"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick(
                          $event,
                          $el,
                          form.wpsNoRev + '-contactTubeToWorkDistance',
                        )
                      "
                    >
                      <GbGasAutocomplete
  v-model="form.contactTubeToWorkDistance"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_contact_tube_to_work_distance_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                    </el-form-item>
                  </div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div style="width: 50%">后热</div>
                  <div style="width: 50%">导电嘴至工件距离</div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div class="ped-inline-field" style="width: 50%">
                    <strong>Pre-heat maintenance temperature:</strong>
                    <el-form-item
                      prop="postHeatTemp"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick($event, $el, form.wpsNoRev + '-postHeatTemp')
                      "
                    >
                      <GbGasAutocomplete
  v-model="form.postHeatTemp"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_post_heat_temp_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                    </el-form-item>
                  </div>
                  <div class="ped-inline-field" style="width: 50%">
                    <strong>Plasma welding details:</strong>
                    <el-form-item
                      prop="plasmaWeldDetails"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick(
                          $event,
                          $el,
                          form.wpsNoRev + '-plasmaWeldDetails',
                        )
                      "
                    >
                      <GbGasAutocomplete
  v-model="form.plasmaWeldDetails"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_plasma_weld_details_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                    </el-form-item>
                  </div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div style="width: 50%">后热温度</div>
                  <div style="width: 50%">等离子焊接细节</div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div class="ped-inline-field" style="width: 50%">
                    <strong>Post-weld heat treatment and/or ageing:</strong>
                    <el-form-item
                      prop="postweldHeatTreatment"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick(
                          $event,
                          $el,
                          form.wpsNoRev + '-postweldHeatTreatment',
                        )
                      "
                    >
                      <GbGasAutocomplete
  v-model="form.postweldHeatTreatment"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_postweld_heat_treatment_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                    </el-form-item>
                  </div>
                  <div class="ped-inline-field" style="width: 50%">
                    <strong>Torch angle:</strong>
                    <el-form-item
                      prop="torchAngle"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick($event, $el, form.wpsNoRev + '-torchAngle')
                      "
                    >
                      <GbGasAutocomplete
  v-model="form.torchAngle"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_torch_angle_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                    </el-form-item>
                  </div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div style="width: 50%">焊后热处理/或时效</div>
                  <div style="width: 50%">焊炬角度</div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div class="ped-inline-field" style="width: 50%">
                    <strong>Time, temperature, method:</strong>
                    <el-form-item
                      prop="timeTempMethod"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick($event, $el, form.wpsNoRev + '-timeTempMethod')
                      "
                    >
                      <GbGasAutocomplete
  v-model="form.timeTempMethod"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_time_temp_method_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                    </el-form-item>
                  </div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div style="width: 50%">时间，温度，方式</div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div class="ped-inline-field" style="width: 50%">
                    <strong>Heating and cooling rates:</strong>
                    <el-form-item
                      prop="heatingAndCoolingRates"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick(
                          $event,
                          $el,
                          form.wpsNoRev + '-heatingAndCoolingRates',
                        )
                      "
                    >
                      <GbGasAutocomplete
  v-model="form.heatingAndCoolingRates"
  class="ped-autocomplete no-border-textarea"
  storage-key="ped_heating_and_cooling_rates_options"
  field-type="gas"
  :auto-fill-map="{}"
  type="textarea"
  :autosize="pedAutosize"
  :input-style="pedInputStyle"
/>
                    </el-form-item>
                    <!--                  <el-form-item
                                      prop="heatingAndCoolingRates"
                                      style="margin-bottom: 0; flex: 1"
                                    >
                                      <el-input
                                        placeholder=""
                                        v-model="form.heatingAndCoolingRates"
                                        style="font-size: 10px"
                                        :style="{
                                          '&#45;&#45;el-input-border-color': 'transparent',
                                          border: 'none',
                                          borderBottom: '1px solid #333',
                                          borderRadius: 0,
                                          boxShadow: 'none',
                                        }"
                                      />
                                    </el-form-item>-->
                  </div>
                </div>
                <div style="display: flex; margin-left: 10px">
                  <div style="width: 50%">加热和冷却速度</div>
                </div>
                <div>………………………………………………………………………………………………………………………………………………………………</div>
                <div style="display: flex; margin-left: 10px; line-height: 30px">
                  <strong>Manufacturer</strong>制造商:
                  <strong>Suzhou Lmart Energy Equipment Co., Ltd.</strong>
                  苏州利玛特能源装备有限公司
                </div>
                <div
                  style="display: flex; margin-top: 16px; gap: 20px; margin-left: 10px"
                >
                  <div style="width: 50%; display: flex; align-items: center">
                    <strong>Prepared by</strong>
                    <el-form-item
                      prop="preparedSignUrl"
                      style="flex: 1; margin-bottom: 0"
                      @contextmenu="
                        handleRightClick($event, $el, form.wpsNoRev + '-preparedBy')
                      "
                    >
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
                                  <span style="font-size: 10px; margin-left: 10px">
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
                        <span
                          v-else-if="!form.preparedSignUrl"
                          class="reviewer-sign__name"
                        >{{ form.preparedBy }}</span>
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
                  <div style="width: 50%; display: flex; align-items: center">
                    <strong>Approved by</strong>
                    <el-form-item
                      prop="reviewBy"
                      style="flex: 1; margin-bottom: 0"
                      @contextmenu="
                        handleRightClick($event, $el, form.wpsNoRev + '-reviewBy')
                      "
                    >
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
                                  <span style="font-size: 10px; margin-left: 10px">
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
                        <span
                          v-else-if="!form.reviewedSignUrl"
                          class="reviewer-sign__name"
                        >{{ form.reviewBy }}</span>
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
                </div>
                <div
                  style="display: flex; margin-top: 16px; gap: 20px; margin-left: 10px"
                >
                  <div style="width: 50%; display: flex; align-items: center">
                    <strong>Date</strong>
                    <el-form-item
                      prop="preparedDate"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick($event, $el, form.wpsNoRev + '-preparedDate')
                      "
                    >
                      <el-date-picker
                        v-model="form.preparedDate"
                        type="date"
                        placeholder=""
                        format="YYYY-MM-DD"
                        value-format="x"
                        style="width: 100%; margin-left: 6px"
                      />
                    </el-form-item>
                  </div>
                  <div style="width: 50%; display: flex; align-items: center">
                    <strong>Date</strong>
                    <el-form-item
                      prop="approvedDate"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick($event, $el, form.wpsNoRev + '-approvedDate')
                      "
                    >
                      <el-date-picker
                        v-model="form.approvedDate"
                        type="date"
                        placeholder=""
                        format="YYYY-MM-DD"
                        value-format="x"
                        style="width: 100%; margin-left: 6px"
                      />
                    </el-form-item>
                  </div>
                </div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <div style="margin-top: 10px; margin-bottom: 15px; font-size: 10px">
        <strong>ISO15609-1</strong>
      </div>
    </el-form>
  </div>
<!--  <div class="bottom-area">
    <el-button type="primary" @click="handleGeneratePdf">生成pdf</el-button>
  </div>-->

  <!-- 保存时显示 PDF 生成进度 -->
  <ProgressBar ref="progressBar" />
  <!--  pqr-->
  <PQR ref="pqr" @selection-prq="selectionprq" />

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

<script setup name="ped">
import { computed, nextTick, onMounted, ref, watch, getCurrentInstance } from "vue"
const { proxy } = getCurrentInstance()
import {
  WPS_G02_get,
  WPS_G03_post,
  WPS_G10_get,
  WPS_G11_get,
  WPS_G15_get,
} from "@/api/GYHJZC002/index.js"
import { ElLoading, ElMessage, ElMessageBox } from "element-plus"
import html2pdf from "html2pdf.js"
import ProgressBar from "@/components/ProgressBar/index.vue"
import request from "@/utils/request"
import PQR from "@/views/soldering/nationalStandard/components/components/pqr.vue"
import GbGasAutocomplete from "@/components/GbGasAutocomplete/index.vue"
import {
  rememberGbGasFields,
  rememberGbGasPair,
  useGasLocalStore,
} from "@/components/GbGasAutocomplete/useGasLocalStore.js"
const url = import.meta.env.VITE_APP_BASE_API
const props = defineProps({
  tableData: {
    type: Array,
    default: () => [],
  },
})
const wpsGbRef = ref(null)
const progressBar = ref(null)
// 防止用户连续点击保存，重复生成和上传 PDF。
const isSaving = ref(false)
const isGeneratingPdf = ref(false)
// 防止 Ctrl+V 重复触发上传
const isUploading = ref(false)
// 图片右键菜单相关
const contextMenuVisible = ref(false)
const contextMenuPosition = ref({ x: 0, y: 0 })
const currentImageType = ref("") // 'jd' or 'weld'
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
  jointAndWeldType: "", // 接头和焊缝形式 (Joint type and Weld type)
  materialThickness: "", // 母材厚度 (Material thickness)
  weldMetalThickness: "", // 焊缝金属厚度 (Deposited weld metal thickness)
  outsideDiameter: "", // 外径 (Outside diameter)
  throatThickness: "", // 角焊缝喉高 (Throat thickness)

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
      current: "~", // 电流 (current A)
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
  pdfPath: "", // 当前船标 WPS 表单生成并上传后的 PDF 文件路径
  imgPath: "", // 报告单截图上传后的服务器路径
})

const createElectricalRow = () => ({
  run: "", // 焊道 (run)
  weldingProcess: "", // 焊接方法 (Welding Process)
  fillerMaterial: "", // 焊材及规格 (Size of filler material)
  fillerMaterials: "", // 焊材规格
  current: "~", // 电流 (current A)
  voltage: "", // 电压 (voltage V)
  type: "", // 电源种类及极性 (type of current/polarity)
  wireFeedSpeed: "", // 送丝速度 (Wire feed speed mm/min)
  travelSpeed: "", // 焊接速度 (Travel speed mm/min)
  heatInput: "", // 热输入 (Heat input KJ/mm)
})

const rules = ref({})

// 用于判断表单是否可编辑
const disabled = ref(false)

/** 表单可编辑时允许选择或清除编制人 */
const canEditPreparer = computed(() => !disabled.value)

/** 已提交、待审核时才允许选择或清除审核人 */
const canEditReviewer = computed(() => {
  if (disabled.value) return false
  const status = form.value?.wpsStatus ?? form.value?.status
  return String(status ?? "") === "1"
})
// 用于判断展示哪一个模板
const selectedType = ref("船标")

const pedAutosize = { minRows: 1 }

const pedInputStyle = {
  fontSize: "10px",
  boxShadow: "none",
  outline: "none",
  border: "none",
  borderBottom: "none",
  borderRadius: "0",
  background: "transparent",
  padding: "0 4px 2px",
  width: "100%",
  lineHeight: "18px",
  resize: "none",
}

const pedTableCellInputStyle = {
  fontSize: "10px",
  boxShadow: "none",
  outline: "none",
  border: "none",
  borderBottom: "none",
  borderRadius: "0",
  background: "transparent",
  textAlign: "center",
  padding: "0 2px",
  width: "100%",
  lineHeight: "1.35",
  resize: "none",
  "--el-input-border-color": "transparent",
  "--el-input-hover-border-color": "transparent",
  "--el-input-focus-border-color": "transparent",
}

const PED_FIELD_CONFIGS = [
  { storageKey: "ped_prepare_and_clean_options", gasField: "prepareAndClean", apiKey: "坡口制备和清洁方法" },
  { storageKey: "ped_material_designation_options", gasField: "materialDesignation", apiKey: "母材组别" },
  { storageKey: "ped_joint_and_weld_type_options", gasField: "jointAndWeldType", apiKey: "接头和焊缝形式" },
  { storageKey: "ped_material_thickness_options", gasField: "materialThickness", apiKey: "母材厚度" },
  { storageKey: "ped_weld_metal_thickness_options", gasField: "weldMetalThickness", apiKey: "焊缝金属厚度" },
  { storageKey: "ped_outside_diameter_options", gasField: "outsideDiameter", apiKey: "外径" },
  { storageKey: "ped_throat_thickness_options", gasField: "throatThickness", apiKey: "角焊缝喉高" },
  { storageKey: "ped_degree_of_mechanization_options", gasField: "degreeOfMechanization", apiKey: "自动化程度" },
  { storageKey: "ped_mode_of_metal_transfer_options", gasField: "modeOfMetalTransfer", apiKey: "熔滴过渡形式" },
  { storageKey: "ped_weld_position_options", gasField: "weldPosition", apiKey: "焊接位置" },
  { storageKey: "ped_filler_material_designation_options", gasField: "fillerMaterialDesignation", apiKey: "填充金属型号和厂家" },
  { storageKey: "ped_baking_or_drying_options", gasField: "bakingOrDrying", apiKey: "焊材烘烤和干燥要求" },
  { storageKey: "ped_shielding_gas_options", gasField: "shieldingGas", apiKey: "气体" },
  { storageKey: "ped_shielding_flow_rate_options", gasField: "shieldingFlowRate", apiKey: "气体流量" },
  { storageKey: "ped_trailing_gas_options", gasField: "trailingGas", apiKey: "气体" },
  { storageKey: "ped_trailing_flow_rate_options", gasField: "trailingFlowRate", apiKey: "气体流量" },
  { storageKey: "ped_backing_gas_options", gasField: "backingGas", apiKey: "气体" },
  { storageKey: "ped_backing_flow_rate_options", gasField: "backingFlowRate", apiKey: "气体流量" },
  { storageKey: "ped_plasma_gas_options", gasField: "plasmaGas", apiKey: "气体" },
  { storageKey: "ped_plasma_flow_rate_options", gasField: "plasmaFlowRate", apiKey: "气体流量" },
  { storageKey: "ped_tungsten_type_options", gasField: "tungstenType", apiKey: "钨极类型及直径" },
  { storageKey: "ped_other_information_options", gasField: "otherInformation", apiKey: "其他信息" },
  { storageKey: "ped_back_gouging_details_options", gasField: "backGougingDetails", apiKey: "背面清根/衬垫细节" },
  { storageKey: "ped_weaving_max_width_options", gasField: "weavingMaxWidth", apiKey: "摆动焊（焊道最大宽度）" },
  { storageKey: "ped_preheat_temp_options", gasField: "preheatTemp", apiKey: "预热温度" },
  { storageKey: "ped_oscillation_options", gasField: "oscillation", apiKey: "摆动参数" },
  { storageKey: "ped_inter_pass_temp_options", gasField: "interPassTemp", apiKey: "层间温度" },
  { storageKey: "ped_pulse_weld_details_options", gasField: "pulseWeldDetails", apiKey: "脉冲焊接细节" },
  { storageKey: "ped_post_heat_options", gasField: "postHeat", apiKey: "后热" },
  { storageKey: "ped_contact_tube_to_work_distance_options", gasField: "contactTubeToWorkDistance", apiKey: "导电嘴至工件距离" },
  { storageKey: "ped_post_heat_temp_options", gasField: "postHeatTemp", apiKey: "后热温度" },
  { storageKey: "ped_plasma_weld_details_options", gasField: "plasmaWeldDetails", apiKey: "等离子焊接细节" },
  { storageKey: "ped_postweld_heat_treatment_options", gasField: "postweldHeatTreatment", apiKey: "焊后热处理/或时效" },
  { storageKey: "ped_torch_angle_options", gasField: "torchAngle", apiKey: "焊炬角度" },
  { storageKey: "ped_time_temp_method_options", gasField: "timeTempMethod", apiKey: "时间、温度、方式" },
  { storageKey: "ped_heating_and_cooling_rates_options", gasField: "heatingAndCoolingRates", apiKey: "加热和冷却速度" },
]

const PED_TABLE_SEED_CONFIGS = [
  { storageKey: "ped_table_run_options", apiKey: "焊层/焊道" },
  { storageKey: "ped_table_welding_process_options", apiKey: "焊接方法" },
  { storageKey: "ped_table_filler_material_options", apiKey: "焊材牌号" },
  { storageKey: "ped_table_current_options", apiKey: "电流" },
  { storageKey: "ped_table_type_options", apiKey: "极性" },
  { storageKey: "ped_table_heat_input_options", apiKey: "热输入" },
]

const seedPedTableOptions = data => {
  PED_TABLE_SEED_CONFIGS.forEach(({ storageKey, apiKey }) => {
    ;(data?.[apiKey] || []).forEach(opt => rememberGbGasPair(storageKey, opt))
  })
  ;(data?.["最小预热温度"] || []).forEach(opt =>
    rememberGbGasPair("ped_table_heat_input_options", opt),
  )
}

const rememberPedTableOptionsFromForm = () => {
  ;(form.value?.dataSource || []).forEach(row => {
    rememberGbGasPair("ped_table_run_options", row.run)
    rememberGbGasPair("ped_table_welding_process_options", row.weldingProcess)
    rememberGbGasPair("ped_table_filler_material_options", row.fillerMaterial)
    rememberGbGasPair(
      "ped_table_filler_material_size_options",
      row.fillerMaterial,
      row.fillerMaterials,
    )
    rememberGbGasPair("ped_table_current_options", row.current)
    rememberGbGasPair("ped_table_type_options", row.type)
    rememberGbGasPair("ped_table_heat_input_options", row.heatInput)
  })
}

const seedPedAutocompleteOptions = async () => {
  try {
    let data = null
    try {
      data = JSON.parse(localStorage.getItem("optlist"))
    } catch {
      data = null
    }
    if (!data) {
      const res = await WPS_G10_get({ wpsType: selectedType.value })
      if (res?.code !== 200) return
      localStorage.setItem("optlist", JSON.stringify(res.data))
      data = res.data
    }
    PED_FIELD_CONFIGS.forEach(({ storageKey, apiKey }) => {
      ;(data?.[apiKey] || []).forEach(opt => rememberGbGasPair(storageKey, opt))
    })
    seedPedTableOptions(data)
  } catch {
    // ignore seed failures
  }
}

const rememberPedLocalOptionsFromForm = () => {
  rememberGbGasFields(form.value, PED_FIELD_CONFIGS)
  rememberPedTableOptionsFromForm()
}

const pqr = ref(null)
const handlewpsnopqr = () => {
  pqr.value.open(form.value.wpsType, form.value.wpqrNo)
}
const selectionprq = pqr => {
  form.value.wpqrNo = Array.isArray(pqr) ? pqr.filter(Boolean).join(",") : pqr || ""
}
const wpqrNoList = computed(() => {
  const raw = form.value.wpqrNo
  if (raw == null || raw === "") return []
  return String(raw)
    .split(/[,，;；\n]+/)
    .map(item => item.trim())
    .filter(Boolean)
})
function getWpsNoRev(formValue) {
  const wpsNo = formValue?.wpsNo || "WPS"
  const wpsRev =
    formValue?.wpsRev ??
    formValue?.versionNo ??
    formValue?.revisionNo ??
    formValue?.version ??
    "Rev.0"
  if (!wpsNo && !wpsRev) return ""

  return wpsNo + "/" + wpsRev
}

function createDefaultDataSource() {
  return Array.from({ length: 3 }, () => ({
    run: "",
    weldingProcess: "",
    fillerMaterial: "",
    current: "~",
    voltage: "",
    type: "",
    wireFeedSpeed: "",
    travelSpeed: "",
    heatInput: "",
  }))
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

  const response = await WPS_G02_get({ wpsId: selectedItem.wpsId,type: selectedItem.wpsType? selectedItem.wpsType : selectedType.value })
  if (response.code !== 200 || !response.data) {
    ElMessage.error(response.msg || "获取WPS详情失败")
    return
  }

  const copiedForm = JSON.parse(JSON.stringify(response.data))
  delete copiedForm.wpsId

  selectedType.value = copiedForm.wpsType || selectedType.value
  form.value = {
    ...copiedForm,
    wpsType: selectedType.value,
    wpsNoRev: selectedItem.value,
    dataSource:
      Array.isArray(copiedForm.dataSource) && copiedForm.dataSource.length > 0
        ? copiedForm.dataSource
        : createDefaultDataSource(),
  }
}

/**
 * 供父组件调用的方法
 * @params formValue 父组件传参
 * @abstract editble 是否可编辑对应本界面disabled
 */
const showFun = (formValue, editble, isDisabled) => {
  console.log(">>>>>>>>>>>", formValue)

  selectedType.value = formValue.wpsType
  console.log("展示模板类型", selectedType.value)
  getWpsDropdownData()
  if (editble) {
    let soutd = []
    if (formValue.dataSource) {
      soutd = formValue.dataSource.map(item => ({
        ...item, // 保留原属性
        voltage0: (item.voltage || "").split("~")[0] || "",
        voltage1: (item.voltage || "").split("~")[1] || "",
        travelSpeed0: (item.travelSpeed || "").split("~")[0] || "",
        travelSpeed1: (item.travelSpeed || "").split("~")[1] || "",
        wireFeedSpeed0: (item.wireFeedSpeed || "").split("~")[0] || "",
        wireFeedSpeed1: (item.wireFeedSpeed || "").split("~")[1] || "",
      }))
    }
    ;(jdImgPath.value = formValue.jdImgPath || ""),
      (weldImgPath.value = formValue.weldImgPath || ""),
      (form.value = {
        ...formValue,
        jdImgPath: formValue.jdImgPath || "",
        weldImgPath: formValue.weldImgPath || "",
        wpsType: selectedType.value,
        wpsNoRev: getWpsNoRev(formValue),
        // 新增行未携带焊接明细时，初始化默认三行供表格渲染。
        dataSource:
          Array.isArray(formValue.dataSource) && formValue.dataSource.length > 0
            ? soutd
            : createDefaultDataSource(),
      })
    rememberPedLocalOptionsFromForm()
    seedPedAutocompleteOptions()
  } else {
    jdImgPath.value = null
    weldImgPath.value = null
    form.value = {
      // 基本信息
      wpsNoRev: "",
      wpsType: selectedType.value,
      wpsId: "", // WPS ID
      wpsNo: "", // WPS编号/版次 (WPS No. / Rev.)
      wpsRev: "", // 版次 (Revision)
      wpqrNo: "", // 焊接工艺评定号 (WPQR NO.)
      manufacturer: "", // 制造商 (manufacturer)

      // 接头与母材
      prepareAndClean: "", // 坡口制备和清洁方法 (Method of preparation and cleaning)
      materialDesignation: "", // 母材组别 (Parent material designation)
      jointAndWeldType: "", // 接头和焊缝形式 (Joint type and Weld type)
      materialThickness: "", // 母材厚度 (Material thickness)
      weldMetalThickness: "", // 焊缝金属厚度 (Deposited weld metal thickness)
      outsideDiameter: "", // 外径 (Outside diameter)
      throatThickness: "", // 角焊缝喉高 (Throat thickness)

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
          current: "~", // 电流 (current A)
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
          current: "~", // 电流 (current A)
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
          current: "~", // 电流 (current A)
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
      pdfPath: "", // 当前船标 WPS 表单生成并上传后的 PDF 文件路径
      imgPath: "",
    }
  }

  disabled.value = isDisabled
  console.log("展示模板类型", selectedType.value)
}
/**-----------------------------------上传简图部分代码------------------------------------------------ */
const jdImgPath = ref(null)
const weldImgPath = ref(null)
const fileInput = ref(null)
const fileInput1 = ref(null)
const imgtype = ref(0)
const triggerUpload = () => {
  imgtype.value = 0
  if (disabled.value) {
    return
  }
  fileInput.value?.click()
}




const triggerUploadD = () => {
  imgtype.value = 1
  if (disabled.value) {
    return
  }
  fileInput1.value?.click()
}
const handleImageUpload = () => {
  if (disabled.value) {
    return
  }
  const file = event.target.files[0]
  if (!file) {
    return
  }
  if (!file.type.startsWith("image/")) {
    ElMessage.error("请上传图片文件")
    return
  }
  uploadFiles(file)
}

const handleAutoPaste = async (type, event) => {
  if (disabled.value) return

  // 检查是否按下了 Ctrl 键（Windows/Linux）或 Meta 键（Mac）
  const isCtrlPressed =
    event && (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "v"

  if (!isCtrlPressed) {
    return
  }

  // 防止重复触发
  if (isUploading.value) {
    ElMessage.warning("正在上传，请稍候")
    return
  }

  imgtype.value = type

  if (!navigator.clipboard?.read) {
    return
  }

  try {
    const permission = await navigator.permissions.query({ name: "clipboard-read" })
    if (permission.state === "denied") return

    const clipboardItems = await navigator.clipboard.read()
    for (const item of clipboardItems) {
      const imageType = item.types.find(t => t.startsWith("image/"))
      if (imageType) {
        const blob = await item.getType(imageType)
        const file = new File([blob], "clipboard-image.png", { type: imageType })
        isUploading.value = true
        await uploadFiles(file)
        break
      }
    }
  } catch (e) {
    // 剪贴板为空或不支持，静默忽略
  } finally {
    // 延迟释放锁，确保上传完成
    setTimeout(() => {
      isUploading.value = false
    }, 500)
  }
}

const handlePaste = event => {
  if (disabled.value) {
    return
  }
  event.preventDefault()
  const items = event.clipboardData?.items

  if (!items) {
    ElMessage.warning("您的浏览器不支持粘贴图片功能")
    return
  }

  let imageFile = null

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

  if (!imageFile.type.startsWith("image/")) {
    ElMessage.error("请粘贴图片文件")
    return
  }

  uploadFiles(imageFile)
}

const uploadFiles = async file => {
  if (progressBar.value) {
    progressBar.value.start()
  }

  try {
    const formData = new FormData()
    formData.append("file", file)
    formData.append("pathName", "wpsfile")
    const result = await request({
      url: "/common/upload",
      method: "post",
      data: formData,
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })

    if (result.code === 200) {
      if (imgtype.value == 0) {
        jdImgPath.value = result.fileName
      } else {
        weldImgPath.value = result.fileName
      }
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

// 删除焊接图片
const deleteWeldImage = () => {
  ElMessageBox.confirm("确定要删除这张图片吗？", "提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  })
    .then(() => {
      weldImgPath.value = ""
      ElMessage.success("删除成功")
    })
    .catch(() => {
      // 用户取消
    })
}

// 显示图片右键菜单
const showImageContextMenu = (event, imageType) => {
  if (disabled.value) return

  const hasImage = imageType === "jd" ? jdImgPath.value : weldImgPath.value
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
    const imagePath =
      currentImageType.value === "jd" ? jdImgPath.value : weldImgPath.value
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
  } else {
    deleteWeldImage()
  }
  hideImageContextMenu()
}
/**===================================上传简图部分代码结束================================================ */
/*用户图片*/
const userList = ref([])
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
const queryReviewerSuggestions = (queryString, cb) => {
  if (!canEditReviewer.value) {
    cb([])
    return
  }
  queryCreateBySuggestions(queryString, cb)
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
/**
 * 供父组件调用：校验表单，生成报告图片并保存船标 WPS 数据（PDF 仍单独生成）。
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
    text: "正在生成报告图片并保存，请稍候",
    background: "rgba(0, 0, 0, 0.65)",
  })
  try {
    await sava()
    return true
  } catch (error) {
    console.error("船标WPS保存失败:", error)
    ElMessage.error(error?.message || "保存失败")
    return false
  } finally {
    loadingInstance.close()
    isSaving.value = false
  }
}
const emits = defineEmits(["savafun"])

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

  const timerLabel = `PED WPS PDF生成上传耗时(${wpsId})`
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
    console.error("船标WPS生成PDF失败:", error)
    ElMessage.error(error?.message || "PDF生成失败")
    return false
  } finally {
    loadingInstance.close()
    console.timeEnd(timerLabel)
    isGeneratingPdf.value = false
  }
}

/**
 * 克隆并挂载船标 WPS 报告 DOM（与 PDF / 保存截图共用）。
 */
const mountPedReportExportClone = async () => {
  const origin = document.getElementById("wpsPrintArea")
  if (!origin) {
    throw new Error("未找到船标WPS表单，保存已中止")
  }

  const clone = origin.cloneNode(true)
  clone.querySelectorAll(".reviewer-sign__clear").forEach(el => el.remove())
  clone.querySelectorAll(".el-input__inner, .el-textarea__inner").forEach(el => {
    const value = el.value || el.textContent || ""
    const span = document.createElement("span")
    span.textContent = value || ""
    span.style.display = "inline-block"
    span.style.minWidth = "40px"
    span.style.padding = "0 2px"
    span.style.textAlign = "center"
    el.parentElement?.parentElement?.replaceChild(span, el.parentElement)
  })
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
    field.textContent = inner.value || inner.getAttribute("placeholder") || ""
    field.style.cssText =
      "display:flex;align-items:center;width:100%;min-height:24px;padding:0 4px;border:0;border-bottom:1px solid #333;border-radius:0;box-shadow:none;color:#606266;font-size:inherit;line-height:1.4;box-sizing:border-box;"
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
    field.textContent = inner.value || inner.getAttribute("placeholder") || ""
    field.style.cssText =
      "display:block;width:100%;min-height:24px;padding:2px 4px;border:0;border-bottom:1px solid #333;border-radius:0;box-shadow:none;white-space:pre-wrap;color:#606266;font-size:inherit;line-height:1.4;box-sizing:border-box;"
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
  renderHost.style.cssText =
    "position:fixed;left:-100000px;top:0;width:204mm;background:#fff;z-index:-1;"
  clone.style.width = "204mm"
  clone.style.minHeight = "0"
  clone.style.height = "auto"
  clone.style.margin = "0"
  clone.style.display = "block"
  clone.style.boxSizing = "border-box"
  clone.style.overflow = "visible"

  clone.querySelectorAll("table").forEach(table => {
    table.style.width = "100%"
    table.style.tableLayout = "fixed"
  })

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

const PED_CAPTURE_HTML2CANVAS = {
  scale: 1.5,
  useCORS: true,
  allowTaint: false,
  backgroundColor: "#ffffff",
  logging: false,
}

/**
 * 将船标 WPS 报告截图为 PNG Blob。
 */
const captureReportBlob = async () => {
  let cleanup = null
  try {
    const mounted = await mountPedReportExportClone()
    cleanup = mounted.cleanup
    const { clone } = mounted

    const worker = html2pdf()
      .set({
        margin: 0,
        image: { type: "jpeg", quality: 0.92 },
        html2canvas: {
          ...PED_CAPTURE_HTML2CANVAS,
          windowWidth: clone.scrollWidth,
        },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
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
 * 将当前船标 WPS 表单生成 A4 竖向 PDF 文件。
 */
const createPdfFile = async () => {
  let cleanup = null
  try {
    const mounted = await mountPedReportExportClone()
    cleanup = mounted.cleanup
    const { clone } = mounted

    const rawName = form.value.wpsNoRev || form.value.wpsNo || `PED-WPS-${Date.now()}`
    const fileName = `${String(rawName).replace(/[\\/:*?"<>|]/g, "_")}.pdf`
    const pdfBlob = await html2pdf()
      .set({
        margin: [3, 3, 3, 3],
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: {
          ...PED_CAPTURE_HTML2CANVAS,
          scale: 2,
          windowWidth: clone.scrollWidth,
        },
        jsPDF: {
          unit: "mm",
          format: "a4",
          orientation: "portrait",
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
    console.error("船标WPS PDF生成失败:", error)
    throw new Error(`PDF生成失败，保存已中止：${error?.message || "未知错误"}`)
  } finally {
    cleanup?.()
  }
}

/**
 * 按 FileUpload 组件的上传协议上传 PDF，并返回服务器文件路径。
 * @param {File} pdfFile 当前船标 WPS 生成的 PDF 文件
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
    console.error("船标WPS PDF上传失败:", error)
    throw new Error(`PDF上传失败，保存已中止：${error?.message || "未知错误"}`)
  }
}

// 上传报告单截图到服务器，返回相对路径（供 imgPath 提交）
const uploadImageBlob = async blob => {
  const rawName = form.value.wpsNoRev || form.value.wpsNo || `PED-WPS-${Date.now()}`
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
 * 生成报告截图并提交船标 WPS 数据；PDF 路径仍由生成 PDF 按钮通过 WPS_G15_get 单独保存。
 */
const sava = async () => {
  // rememberPedLocalOptionsFromForm()

  // const blob = await captureReportBlob()
  // const imgPath = await uploadImageBlob(blob)

  const { pdfPath: _pdfPath, ...formData } = form.value
  const soutd = form.value.dataSource.map(item => ({
    ...item, // 保留原属性
    voltage: `${item.voltage0 || ""}~${item.voltage1 || ""}`, // 合并 voltage0 和 voltage1
    travelSpeed: `${item.travelSpeed0 || ""}~${item.travelSpeed1 || ""}`, // 合并 travelSpeed0 和 travelSpeed1
    wireFeedSpeed: `${item.wireFeedSpeed0 || ""}~${item.wireFeedSpeed1 || ""}`, // 合并 wireFeedSpeed0 和 wireFeedSpeed1
  }))
  const data = {
    ...formData,
    jdImgPath: jdImgPath.value,
    weldImgPath: weldImgPath.value,
    // imgPath,
    dataSource: soutd,
    wpsNo: form.value.wpsNoRev.split("/")[0] || "",
    wpsRev: form.value.wpsNoRev.split("/")[1] || "",
  }
  console.log("转换后的数据", data)
  const res = await WPS_G03_post(data)
  if (res.code !== 200) {
    throw new Error(res.msg || "船标WPS保存失败")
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

const printWpsForm = () => {
  // 获取打印区域
  const printArea = document.getElementById("wpsPrintArea")
  if (!printArea) {
    console.error("未找到打印区域")
    return
  }

  const cloneContent = printArea.cloneNode(true)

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
        "width:100%;height:50px;text-align:center;padding:10px;color:#999;border:1px solid #ddd;"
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
        img{
        height: 100%;
        }

.el-autocomplete,.el-input {
    border: none !important;
}
.ped-autocomplete .el-textarea,
.ped-autocomplete .el-textarea__inner,
.no-border-textarea .el-textarea__inner {
    border: none !important;
    box-shadow: none !important;
    border-radius: 0 !important;
    background: transparent !important;
}
.ped-autocomplete .el-textarea__inner,
.no-border-textarea .el-textarea__inner {
    border-bottom: 1px solid #000 !important;
    font-size: 10px !important;
    padding: 0 2px !important;
    resize: none !important;
}
span {
    text-align: center;
    width: 100%;
}
        .tg-baqh .el-form-item__content {
    border: none;
}
.el-select.el-select--default.defect-select-hidden {
    display: none;
}
.el-select__suffix {
    display: none;
}
        .btncz{display: none}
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
          margin-left: -5mm;
        }

        .wps-table {
          width: 100% !important;
          border-collapse: collapse;
          page-break-inside: avoid;
        }

        .border-cell {
          border: 1px solid #000;
          padding: 0px 6px;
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
       /* span[style*="border-bottom"] {
          border-bottom: 0.5px solid #000 !important;
        }*/

        /* 表格内字体和行高 */
        .wps-table td, .wps-table .border-cell {
          font-size: 10px;
        }

        /* div间距 */
        .border-cell > div {
          margin-bottom: 0px;
        }

        .border-cell > div:last-child {
          margin-bottom: 0;
        }

        /* 焊接细节表格 */
        table table td {
          padding: 6px 2px;
          font-size: 10px;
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

         /* span[style*="border-bottom"] {
            border-bottom: 0.5px solid #000 !important;
          }*/
        }
.el-form-item__content {
    display: flex;
    justify-content: space-between;
    border-bottom:1px solid black;
    min-height:15px;
}
.el-input {display: flex;text-align: center;align-items: center;width: 100%;}
.cell-line {
    display: flex;
    justify-content: center;
}


textarea{text-align: center}
.bzr{opacity: 0}
.btncz{display: none}
.image-delete-btn {
    display: none;
}
      </style>
    </head>
    <body>
      <div class="print-modal">
        ${cloneContent.outerHTML}
      </div>
    </body>
    </html>
  `)

  printWindow.document.close()

  printWindow.onload = () => {
    printWindow.print()
  }
}

const handleFillerMetalChange = (row, hcName) => {
  row.fillerMaterial = hcName || ""

  const sizeStore = useGasLocalStore("ped_table_filler_material_size_options")
  const sizeOptions = sizeStore.getMixtureOptions(hcName)
  if (sizeOptions.length === 1) {
    row.fillerMaterials = sizeOptions[0]
    return
  }

  if (!sizeOptions.includes(row.fillerMaterials)) {
    row.fillerMaterials = ""
  }
}
const addElectricalRow = index => {
  form.value.dataSource.splice(index + 1, 0, createElectricalRow())
}

const deleteElectricalRow = index => {
  if (form.value.dataSource.length <= 1) {
    ElMessage.warning("至少保留一行")
    return
  }
  form.value.dataSource.splice(index, 1)
}
const getWpsDropdownData = async () => {
  try {
    const res = await WPS_G11_get({ wpsType: selectedType.value })
    if (res?.code === 200) {
      userList.value = res.data.userSignList
    }
  } catch (error) {
    console.error("获取WPS下拉数据失败", error)
  }
}
// 右键事件处理函数
const handleRightClick = (e, dom, fieldName) => {
  const targetDoms = e.currentTarget
  let mname = "WPS_EN"
  if (form.value.wpsType === "船标") {
    mname = "WPS_SHIP"
  }
  proxy.$showRightBubble(e, targetDoms, value => console.log(value), "", "red", {
    moduleName: mname,
    fieldName: fieldName,
    enableAutoLoad: true,
    enableAutoSave: true,
  })
}
defineExpose({
  showFun,
  saveWpsForm,
  printWpsForm,
  handleGeneratePdf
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

  .ped-inline-field :deep(.el-input__wrapper) {
    min-height: 18px !important;
    height: 18px !important;
    border-bottom: none !important;
    padding: 0 !important;
  }

  // 隐藏日期控件图标
  :deep(.el-date-editor .el-input__suffix) {
    display: none;
  }

  :deep(.el-form-item) {
    margin-bottom: 0;
  }

  :deep(.el-form-item__content) {
    line-height: normal;
  }

  :deep(.ped-autocomplete) {
    width: 100%;
    min-width: 0;
  }

  :deep(.ped-autocomplete .el-textarea),
  :deep(.no-border-textarea.el-textarea) {
    width: 100%;
    border: none !important;
    box-shadow: none !important;
    background: transparent !important;
  }

  :deep(.ped-autocomplete .el-textarea__inner),
  :deep(.no-border-textarea .el-textarea__inner) {
    font-size: 10px !important;
    outline: none !important;
    border: none !important;
    border-radius: 0 !important;
    background-color: transparent !important;
    padding: 0 4px !important;
    line-height: 18px !important;
    min-height: 18px !important;
    width: 100% !important;
    resize: none !important;
    white-space: pre-wrap !important;
    overflow-wrap: anywhere !important;
    word-break: break-word !important;
  }

  :deep(.ped-table-autocomplete .el-textarea__inner),
  :deep(.ped-table-autocomplete .el-input__inner) {
    border-bottom: none !important;
    text-align: center !important;
  }

  :deep(.ped-table-input .el-input__inner) {
    font-size: 10px !important;
    text-align: center !important;
  }

  :deep(.ped-autocomplete .el-textarea__inner:focus),
  :deep(.no-border-textarea .el-textarea__inner:focus) {
    box-shadow: none !important;
  }

  :deep(.ped-autocomplete .el-input__wrapper),
  :deep(.no-border-textarea.el-input .el-input__wrapper) {
    width: 100% !important;
    box-shadow: none !important;
    border: none !important;
    border-radius: 0 !important;
    background: transparent !important;
    padding: 0 4px !important;
    min-height: 18px !important;
  }

  :deep(.ped-autocomplete .el-input__inner),
  :deep(.no-border-textarea.el-input .el-input__inner) {
    font-size: 10px !important;
    height: 18px !important;
    line-height: 18px !important;
  }
}

.wps-table {
  border-collapse: collapse;
  width: 100%;
  border: 1px solid black;

  // 英文后面跟横线；多行时每一行文字底下都有线，而不是整块掉到英文下面
  .ped-inline-field {
    display: flex !important;
    flex-wrap: nowrap !important;
    align-items: flex-start;
    column-gap: 4px;
    min-width: 0;
  }

  .ped-inline-field > strong {
    flex: 0 0 auto;
    white-space: nowrap !important;
    word-break: keep-all;
    overflow-wrap: normal;
    font-size: 10px;
    line-height: 18px;
    height: 18px;
  }

  .ped-inline-field > :deep(.el-form-item) {
    flex: 1 1 0;
    width: auto !important;
    min-width: 40px;
    margin: 0 !important;
    min-height: 18px;
    border-bottom: 1px solid #000 !important;
  }

  .ped-inline-field :deep(.el-form-item__content) {
    display: block !important;
    width: 100%;
    min-width: 0;
    line-height: 18px !important;
    min-height: 18px !important;
  }

  .ped-inline-field :deep(.el-autocomplete),
  .ped-inline-field :deep(.el-textarea),
  .ped-inline-field :deep(.el-input) {
    display: block;
    width: 100%;
    min-width: 0;
  }

  .ped-inline-field :deep(.el-textarea__inner) {
    font-size: 10px !important;
    line-height: 18px !important;
    min-height: 18px !important;
    padding: 0 4px !important;
    margin: 0 !important;
    box-sizing: border-box;
    border: none !important;
    field-sizing: content;
    overflow: hidden !important;
    background-color: transparent !important;
    box-shadow: none !important;
  }

  .ped-inline-field :deep(.el-input__inner) {
    font-size: 10px !important;
    line-height: 18px !important;
    height: 18px !important;
    min-height: 18px !important;
    padding: 0 4px !important;
    margin: 0 !important;
    box-sizing: border-box;
    border: none !important;
  }

  .ped-inline-field :deep(.el-input__wrapper) {
    box-shadow: none !important;
    border: none !important;
    border-bottom: none !important;
    min-height: 18px !important;
    height: 18px !important;
    padding: 0 !important;
  }

  .ped-inline-field--single {
    align-items: baseline;
  }

  .ped-inline-field--single > strong {
    height: auto;
    line-height: 16px;
  }

  .ped-inline-field--single > :deep(.el-form-item) {
    height: auto !important;
    max-height: none !important;
    min-height: 0;
    padding-bottom: 2px;
    border-bottom: 1px solid #000 !important;
    --el-input-height: 16px;
    --el-input-inner-height: 16px;
    --el-component-size: 16px;
  }

  .ped-inline-field--single :deep(.el-form-item__content),
  .ped-inline-field--single :deep(.el-autocomplete),
  .ped-inline-field--single :deep(.el-input),
  .ped-inline-field--single :deep(.el-input__wrapper) {
    height: auto !important;
    min-height: 16px !important;
    max-height: none !important;
    line-height: 16px !important;
    overflow: visible !important;
  }

  .ped-inline-field--single :deep(.el-input__wrapper) {
    border-bottom: none !important;
  }

  .ped-inline-field--single :deep(.el-input__inner),
  .ped-inline-field--single :deep(.el-textarea__inner) {
    white-space: nowrap !important;
    overflow-x: hidden !important;
    overflow-y: visible !important;
    field-sizing: fixed;
    height: 16px !important;
    min-height: 16px !important;
    line-height: 16px !important;
    background-image: none;
  }

  .ped-inline-field--single :deep(.el-input__suffix) {
    display: none;
  }

  .ped-wpqr-input :deep(.el-input__inner) {
    text-align: left !important;
    overflow: visible !important;
  }

  .ped-wpqr-value {
    color: #1b65f1 !important;
    font-size: 10px;
    line-height: 16px;
    min-height: 16px;
    width: 100%;
    cursor: pointer;
    word-break: break-all;
    white-space: normal;
  }

  .ped-wpqr-item {
    display: block;
    line-height: 16px;
    word-break: break-all;
  }
  .tg-baqh {
    padding: 2px;
    :deep(.el-textarea) {
      margin-bottom: 3px;
      box-shadow: none !important;
      border: 0;
      textarea {
        text-align: center;
      }
      .el-textarea__inner {
        box-shadow: none;
        border-radius: 0;
        border-bottom: 0;
        resize: none;
      }
    }
  }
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
      font-size: 10px;
    }

    .company-name {
      flex: 1;
      text-decoration: underline;
      white-space: nowrap;
      font-size: 10px;
    }
  }

  td {
    vertical-align: middle;
  }

  .border-cell > div {
    margin-bottom: 0px;

    &:last-child {
      margin-bottom: 0;
    }
  }

  .border-cell > div:not(:last-child) {
    margin-bottom: 0px;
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
      height: 20px;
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
:deep(.el-input) {
  .el-input-group__append {
    padding: 0 10px 0 0;
    background-color: transparent;
  }

  .el-input__inner {
    text-align: center;
    height: 20px;
  }

  .el-input__wrapper {
    padding: 0;
  }
  .el-textarea {
    text-align: center;
  }
}

.wps-form-header {
  width: 100%;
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
  height: 36px;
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
  height: 30px;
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
  line-height: 36px;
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
:deep(.only-clear-select) {
  width: 36px;
  .el-input__wrapper {
    border: none;
    background: transparent;
    box-shadow: none;
    padding: 0;
  }
  .el-input__inner {
    color: transparent;
    caret-color: transparent;
  }
  /* 隐藏下拉箭头 */
  .el-select__caret {
    display: none;
  }
  .el-input__suffix {
    right: 0;
  }
}
strong {
  /* 禁止单词中间拆分 */
  word-break: keep-all;
  /* 超长单词允许换行，避免横向溢出 */
  overflow-wrap: break-word;
  /* 可选：自动换行 */
  white-space: normal;
}
:deep(.el-select__selected-item) {
  span {
    opacity: 0;
  }
}
:deep(.defect-select-hidden .el-select__wrapper),
:deep(.el-select__wrapper) {
  background-color: transparent !important;
  box-shadow: none !important;
  border-radius: 0 !important;
  width: 100% !important;
  min-height: auto !important;
  padding: 0 !important;
}

/* 图片预览容器 */
.image-preview-wrapper {
  position: relative;
  width: 100%;
  height: 200px;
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
}
</style>
