<template>
  <div class="wps-area" id="wps-area">
    <div style="width: 100%; height: 100%; padding: 0" ref="captureArea">
      <el-form ref="wpsGbRef" :model="form" :rules="rules" :disabled="disabled">
        <table
          class="wps-table wps-table-front"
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
                  <strong>WELDING PROCEDURE SPECIFICATION (WPS)</strong><br />
                  <strong
                    >(See QW-200.1, Section IX, ASME Boiler and Pressure Vessel
                    Code)</strong
                  >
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
                    <col style="width: 45%" />
                    <col style="width: 55%" />
                  </colgroup>
                  <tbody>
                    <tr>
                      <td colspan="2" class="inner-cell">
                        <div class="company-info" style="font-size: 12px">
                          <span class="label"
                            ><strong>Company Name</strong> 公司名称&nbsp;&nbsp;</span
                          >
                          <span class="company-name"
                            ><strong>Suzhou Lmart Energy Equipment Co., Ltd.</strong>
                            苏州利玛特能源装备有限公司</span
                          >
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td></td>
                      <td style="display: flex">
                        <div
                          class="header-signature-field"
                          style="
                            display: flex;
                            font-size: 12px;
                            width: 50%;
                            align-items: center;
                          "
                        >
                          <span style="white-space: nowrap"
                            ><strong>Prepare by</strong> 编制</span
                          >
                          <el-form-item
                            prop="preparedBy"
                            style="margin-bottom: 0; flex: 1"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-preparedBy',
                              )
                            "
                          >
                            <el-input
                              placeholder=""
                              v-model="form.preparedBy"
                              style="font-size: 11.5px"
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
                          class="header-date-field"
                          style="
                            display: flex;
                            font-size: 12px;
                            width: 50%;
                            align-items: center;
                          "
                        >
                          <span style="white-space: nowrap"
                            ><strong>Date</strong> 日期</span
                          >
                          <el-date-picker
                            v-model="form.preparedDate"
                            type="date"
                            placeholder=""
                            format="YYYY-MM-DD"
                            value-format="x"
                            style="
                              width: 100%;
                              height: 20px;
                              margin-left: 6px;
                              border-bottom: 1px solid #333;
                            "
                          />
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td></td>
                      <td style="display: flex">
                        <div
                          class="header-signature-field"
                          style="
                            display: flex;
                            font-size: 12px;
                            width: 50%;
                            align-items: center;
                          "
                        >
                          <span style="white-space: nowrap"
                            ><strong>Approved by</strong> 批准</span
                          >
                          <el-form-item
                            prop="approvedBy"
                            style="margin-bottom: 0; flex: 1"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-approvedBy',
                              )
                            "
                          >
                            <el-input
                              placeholder=""
                              v-model="form.approvedBy"
                              style="font-size: 11.5px"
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
                          class="header-date-field"
                          style="
                            display: flex;
                            font-size: 12px;
                            width: 50%;
                            align-items: center;
                          "
                        >
                          <span style="white-space: nowrap"
                            ><strong>Date</strong> 日期</span
                          >
                          <el-date-picker
                            v-model="form.approvedDate"
                            type="date"
                            placeholder=""
                            format="YYYY-MM-DD"
                            value-format="x"
                            style="
                              width: 100%;
                              height: 20px;
                              margin-left: 6px;
                              border-bottom: 1px solid #333;
                            "
                          />
                        </div>
                      </td>
                    </tr>
                    <tr class="wps-header-pqr-row">
                      <td>
                        <div class="company-info wps-no-row" style="font-size: 12px">
                          <span class="label"
                            ><strong>Welding Porcedure Specification No.</strong>
                            WPS编号</span
                          >
                          <el-form-item
                            prop="wpsNo"
                            class="wps-no-field"
                            style="margin-bottom: 0; flex: 1"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-wpsNo',
                              )
                            "
                          >
                            <el-autocomplete
                              placeholder=""
                              v-model="form.wpsNo"

                              :fetch-suggestions="queryWpsNoSuggestions"
                              :trigger-on-focus="true"
                              @select="handleWpsNoSelect"
                              style="font-size: 12px"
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
                      <td class="pqr-no-cell">
                        <div
                          class="company-info pqr-no-row"
                          style="font-size: 12px; margin-left: 10px"
                        >
                          <span class="label"
                            ><strong>Supporting PQR No.(s)</strong>依赖的PQR编号</span
                          >
                          <el-form-item
                            prop="PQR_NO"
                            class="pqr-no-field"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-pqrNumber',
                              )
                            "
                          >
                            <div class="pqr-no-value" @click="handlePqrNoClick">
                              <span
                                v-for="(no, index) in displayPqrNumber"
                                :key="`${index}-${no}`"
                                class="pqr-no-item"
                              >{{ no }}</span>
                            </div>
                          </el-form-item>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td colspan="2">
                        <div class="company-info" style="font-size: 12px">
                          <span class="label"><strong>Revision No.</strong> 修改号</span>
                          <el-form-item
                            prop="REVISION_NO"
                            style="margin-bottom: 0; flex: 1"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-wpsRev',
                              )
                            "
                          >
                            <el-input
                              placeholder=""
                              v-model="form.wpsRev"
                              style="font-size: 12px; width: 140px"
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
                        <div class="company-info" style="font-size: 12px">
                          <span class="label"
                            ><strong>Welding Process(es)</strong> 焊接方法</span
                          >
                          <el-form-item
                            prop="WELDING_PROCESS"
                            style="margin-bottom: 0; flex: 1"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-weldingMethod',
                              )
                            "
                          >
                            <el-input
                              placeholder=""
                              readonly
                              :model-value="setType(form.weldingMethod)"
                              style="font-size: 12px"
                              :style="{
                                '--el-input-border-color': 'transparent',
                                border: 'none',
                                borderBottom: '1px solid #333',
                                borderRadius: 0,
                                boxShadow: 'none',
                              }"
                            />
                            <el-select
                              v-model="form.weldingMethod"
                              clearable
                              filterable
                              allow-create
                              default-first-option
                              :reserve-keyword="false"
                              collapse-tags
                              multiple
                              style="
                                position: absolute;
                                top: 0;
                                left: 0;
                                width: 100%;
                                height: 100% !important;
                              "
                              class="defect-select-hidden"
                              popper-class="defect-select-popper"
                              @visible-change="
                                visible => weldingMethodChange(visible, index)
                              "
                            >
                              <el-option
                                v-for="opt in weldingMethodList"
                                :key="opt"
                                :label="opt"
                                :value="opt"
                              />
                            </el-select>
                          </el-form-item>
                        </div>
                      </td>
                      <td>
                        <div
                          class="company-info type-wrap-row"
                          style="font-size: 12px; margin-left: 10px"
                        >
                          <span class="label"><strong>Type(s)</strong>自动化程度</span>
                          <el-form-item
                            prop="TYPES"
                            style="margin-bottom: 0; flex: 1"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-type',
                              )
                            "
                          >
                            <el-input
                              class="type-wrap-input"
                              type="textarea"
                              placeholder=""
                              :autosize="{ minRows: 1, maxRows: 6 }"
                              :model-value="commaLineText(form.type)"
                              style="font-size: 12px"
                              @update:model-value="value => (form.type = lineTextToComma(value))"
                            />
                          </el-form-item>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td></td>
                      <td>
                        <div style="font-size: 12px; text-align: center">
                          <strong>(Automatic, Manual, Machine or Semi-Automatic)</strong>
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
                <div class="joints-section">
                  <div class="joints-left">
                    <div style="font-weight: bold; font-size: 12px">
                      <strong>JOINTS(QW-402)</strong>接头
                    </div>

                    <div
                      style="font-size: 12px; display: flex"
                      class="company-info joints-field-row"
                      @contextmenu="
                        handleRightClick(
                          $event,
                          $el,
                          form.wpsNo + form.wpsRev + '-jointDesign',
                        )
                      "
                    >
                      <span class="joints-field-label"
                        ><strong>Joint Design</strong> 接头设计</span
                      >
                      <el-form-item
                        prop="jointDesign"
                        style="margin-bottom: 0; flex: 1; min-width: 0"
                      >
                        <GbGasAutocomplete
                          v-model="form.jointDesign"
                          class="aps-joints-autocomplete no-border-textarea"
                          storage-key="aps_joint_design_options"
                          field-type="gas"
                          :auto-fill-map="{}"
                          type="textarea"
                          autosize
                          :input-style="apsTechniqueInputStyle"
                        />
                      </el-form-item>
                    </div>

                    <div
                      style="font-size: 12px"
                      class="company-info joints-field-row"
                      @contextmenu="
                        handleRightClick(
                          $event,
                          $el,
                          form.wpsNo + form.wpsRev + '-rootOpening',
                        )
                      "
                    >
                      <span class="joints-field-label"
                        ><strong>Root Spacing</strong> 根部间隙</span
                      >
                      <el-form-item
                        prop="rootOpening"
                        style="margin-bottom: 0; flex: 1; min-width: 0"
                      >
                        <GbGasAutocomplete
                          v-model="form.rootOpening"
                          class="aps-joints-autocomplete no-border-textarea"
                          storage-key="aps_root_spacing_options"
                          field-type="gas"
                          :auto-fill-map="{}"
                          type="textarea"
                          autosize
                          :input-style="apsTechniqueInputStyle"
                        />
                      </el-form-item>
                    </div>
                    <div style="font-size: 12px" class="company-info">
                      <strong>Backing</strong> 衬垫
                      <el-form-item
                        prop="backing"
                        style="margin-left: 8px; flex: 1; margin-bottom: 0"
                        @contextmenu="
                          handleRightClick(
                            $event,
                            $el,
                            form.wpsNo + form.wpsRev + '-backing',
                          )
                        "
                      >
                        <el-checkbox
                          :model-value="isMultiCheckboxChecked('backing', 'Yes 有')"
                          @change="
                            checked => toggleMultiCheckbox('backing', 'Yes 有', checked)
                          "
                          ><strong>Yes</strong> 有</el-checkbox
                        >
                        <el-checkbox
                          :model-value="isMultiCheckboxChecked('backing', 'No 无')"
                          style="margin-left: 8px"
                          @change="
                            checked => toggleMultiCheckbox('backing', 'No 无', checked)
                          "
                          ><strong>No</strong> 无</el-checkbox
                        >
                      </el-form-item>
                    </div>
                    <div style="font-size: 12px" class="company-info">
                      <strong>Retainers</strong> 成型块
                      <el-form-item
                        prop="RETAINERS"
                        style="margin-left: 8px; flex: 1; margin-bottom: 0"
                        @contextmenu="
                          handleRightClick(
                            $event,
                            $el,
                            form.wpsNo + form.wpsRev + '-retainers',
                          )
                        "
                      >
                        <el-checkbox
                          :model-value="isMultiCheckboxChecked('retainersYn', 'Yes 有')"
                          @change="
                            checked =>
                              toggleMultiCheckbox('retainersYn', 'Yes 有', checked)
                          "
                          ><strong>Yes</strong> 有</el-checkbox
                        >
                        <el-checkbox
                          :model-value="isMultiCheckboxChecked('retainersYn', 'No 无')"
                          style="margin-left: 8px"
                          @change="
                            checked =>
                              toggleMultiCheckbox('retainersYn', 'No 无', checked)
                          "
                          ><strong>No</strong> 无</el-checkbox
                        >
                      </el-form-item>
                    </div>
                    <div class="joints-backing-block">
                      <div
                        style="font-size: 12px"
                        class="company-info joints-backing-head"
                      >
                        <strong>Backing Material</strong> 衬垫材料<strong>(type</strong>
                        形式<strong>)</strong>
                        <el-form-item
                          prop="backingMaterial"
                          style="margin-bottom: 0"
                          @contextmenu="
                            handleRightClick(
                              $event,
                              $el,
                              form.wpsNo + form.wpsRev + '-backingMaterial',
                            )
                          "
                        >
                          <el-input
                            placeholder=""
                            v-model="form.backingMaterial"
                            style="font-size: 12px; width: 160px"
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
                      <div class="joints-backing-note-line">
                        <strong
                          >(refer to both backing and retainers 涉及两面和成型块)</strong
                        >
                      </div>
                    </div>
                    <div class="joints-metal-type">
                      <el-form-item
                        prop="metalType"
                        style="margin-left: 8px; flex: 1; margin-bottom: 0"
                        @contextmenu="
                          handleRightClick(
                            $event,
                            $el,
                            form.wpsNo + form.wpsRev + '-metalType',
                          )
                        "
                      >
                        <div class="joints-metal-type-rows">
                          <div class="joints-metal-type-row">
                            <el-checkbox
                              :model-value="isMultiCheckboxChecked('metalType', 'Metal')"
                              :disabled="
                                form.backing == 'No 无' && form.retainersYn == 'No 无'
                              "
                              @change="
                                checked =>
                                  toggleMultiCheckbox('metalType', 'Metal', checked)
                              "
                              ><strong>Base or Weld Metal</strong> 母材或焊缝金属</el-checkbox
                            >
                            <el-checkbox
                              :model-value="
                                isMultiCheckboxChecked('metalType', 'Non-fusing')
                              "
                              :disabled="
                                form.backing == 'No 无' && form.retainersYn == 'No 无'
                              "
                              style="margin-left: 8px"
                              @change="
                                checked =>
                                  toggleMultiCheckbox('metalType', 'Non-fusing', checked)
                              "
                              ><strong>Non-fusing Metal</strong> 非熔化金属</el-checkbox
                            >
                          </div>
                          <div class="joints-metal-type-row">
                            <el-checkbox
                              :model-value="
                                isMultiCheckboxChecked('metalType', 'Non-metallic')
                              "
                              :disabled="
                                form.backing == 'No 无' && form.retainersYn == 'No 无'
                              "
                              @change="
                                checked =>
                                  toggleMultiCheckbox(
                                    'metalType',
                                    'Non-metallic',
                                    checked,
                                  )
                              "
                              ><strong>Non-metallic</strong> 非金属</el-checkbox
                            >
                            <el-checkbox
                              :model-value="isMultiCheckboxChecked('metalType', 'Other')"
                              :disabled="
                                form.backing == 'No 无' && form.retainersYn == 'No 无'
                              "
                              style="margin-left: 8px"
                              @change="
                                checked =>
                                  toggleMultiCheckbox('metalType', 'Other', checked)
                              "
                              ><strong>Other</strong> 其他</el-checkbox
                            >
                          </div>
                        </div>
                      </el-form-item>
                    </div>
                    <div style="font-family: Arial, sans-serif; font-size: 12px">
                      <strong
                        >Sketches, Production Drawings, Weld Symbols or Written
                        Description should show the general arrangement <br />
                        of the parts to be welded. Where applicable, the root spacing and
                        the details of weld groove may be specified.</strong
                      >
                    </div>
                    <div style="font-size: 12px">
                      焊接应按照简图、施工图、焊接符号或文字说明要求执行。适用时可指定根部间距和焊接坡口的细节图。
                    </div>
                    <div style="font-family: Arial, sans-serif; font-size: 12px">
                      <strong
                        >Sketches may be attached to illustrate joint design, weld layers
                        and bead sequence</strong
                      >
                    </div>
                    <div style="font-family: Arial, sans-serif; font-size: 12px">
                      <strong
                        >(e.g., for notch toughness procedures, for multiple process
                        procedures etc.)</strong
                      >
                    </div>
                    <div style="font-size: 12px">
                      可附简图说明接头设计、焊接层数和焊道顺序（例如对于有缺口韧性要求的焊接工艺等）
                    </div>
                    <div
                      style="font-size: 12px"
                      class="company-info"
                      v-if="selectedType === '美标管板焊'"
                    >
                      <strong>The Depth of The Weld Groove</strong>坡口深度
                      <el-form-item
                        prop="weldGroove"
                        style="margin-bottom: 0"
                        @contextmenu="
                          handleRightClick(
                            $event,
                            $el,
                            form.wpsNo + form.wpsRev + '-weldGroove',
                          )
                        "
                      >
                        <el-input
                          placeholder=""
                          v-model="form.weldGroove"
                          style="font-size: 12px; width: 120px"
                          :style="{
                            '--el-input-border-color': 'transparent',
                            border: 'none',
                            borderBottom: '1px solid #333',
                            borderRadius: 0,
                            boxShadow: 'none',
                          }"
                        />
                      </el-form-item>
                      <strong>The Preparation Angle of The Weld Groove</strong
                      >预制坡口角度
                      <el-form-item
                        prop="preWeldGroove"
                        style="margin-bottom: 0"
                        @contextmenu="
                          handleRightClick(
                            $event,
                            $el,
                            form.wpsNo + form.wpsRev + '-preWeldGroove',
                          )
                        "
                      >
                        <el-input
                          placeholder=""
                          v-model="form.preWeldGroove"
                          style="font-size: 12px; width: 120px"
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
                      style="font-size: 12px"
                      class="company-info"
                      v-if="selectedType === '美标管板焊'"
                    >
                      <strong>The Groove Type</strong> 坡口类型
                      <el-form-item
                        prop="grooveType"
                        style="margin-bottom: 0"
                        @contextmenu="
                          handleRightClick(
                            $event,
                            $el,
                            form.wpsNo + form.wpsRev + '-grooveType',
                          )
                        "
                      >
                        <el-input
                          placeholder=""
                          v-model="form.grooveType"
                          style="font-size: 12px; width: 120px"
                          :style="{
                            '--el-input-border-color': 'transparent',
                            border: 'none',
                            borderBottom: '1px solid #333',
                            borderRadius: 0,
                            boxShadow: 'none',
                          }"
                        />
                      </el-form-item>
                      <strong>The Width of The Ligament</strong> 孔桥尺寸
                      <el-form-item
                        prop="ligamentSize"
                        style="margin-bottom: 0"
                        @contextmenu="
                          handleRightClick(
                            $event,
                            $el,
                            form.wpsNo + form.wpsRev + '-ligamentSize',
                          )
                        "
                      >
                        <el-input
                          placeholder=""
                          v-model="form.ligamentSize"
                          style="font-size: 12px; width: 120px"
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
                  <div class="joints-sketch">
                    <div class="joints-sketch-header">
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
                        <strong>Details</strong> 细节
                      </span>
                    </div>

                    <div
                      class="image-upload-container"
                      :class="{ 'is-disabled': disabled }"
                      @click="triggerUpload"
                      @paste="handlePaste"
                      @mouseenter="e => e.target.focus()"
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
                  </div>
                </div>
              </td>
            </tr>

            <!--BASE METALS (QW-403) 母材区域-->
            <tr>
              <td colspan="4" class="border-cell base-metals-section">
                <div style="font-size: 12px; font-weight: bold">
                  <strong>*BASE METALS (QW-403)</strong> 母材
                  <el-checkbox
                    v-model="form.impact"
                    true-value="冲击"
                    false-value=""
                    style="margin-left: 10px"
                  >
                    是否冲击
                  </el-checkbox>
                </div>
                <div
                  style="font-size: 12px; display: flex; flex-wrap: wrap"
                  class="company-info"
                >
                  <strong>P No.</strong> 材料类号
                  <el-form-item
                    prop="baseMetalPNo1"
                    style="margin-bottom: 0"
                    @contextmenu="
                      handleRightClick(
                        $event,
                        $el,
                        form.wpsNo + form.wpsRev + '-baseMetalPNo1',
                      )
                    "
                  >
                    <el-input
                      placeholder=""
                      v-model="form.baseMetalPNo1"
                      style="font-size: 12px"
                      :style="{
                        '--el-input-border-color': 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        borderRadius: 0,
                        boxShadow: 'none',
                      }"
                      :input-style="{
                        width: `${Math.max(0, (form.baseMetalPNo1?.length ?? 1) * 7)}px`,
                      }"
                    />
                  </el-form-item>
                  &nbsp;&nbsp;<strong>Group No.</strong> 组号
                  <el-form-item
                    prop="baseMetalGroupNo1"
                    style="margin-bottom: 0"
                    @contextmenu="
                      handleRightClick(
                        $event,
                        $el,
                        form.wpsNo + form.wpsRev + '-baseMetalGroupNo1',
                      )
                    "
                  >
                    <el-input
                      placeholder=""
                      v-model="form.baseMetalGroupNo1"
                      style="font-size: 12px"
                      :style="{
                        '--el-input-border-color': 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        borderRadius: 0,
                        boxShadow: 'none',
                      }"
                      :input-style="{
                        width: `${Math.max(
                          0,
                          (form.baseMetalGroupNo1?.length ?? 1) * 7,
                        )}px`,
                      }"
                    />
                  </el-form-item>
                  &nbsp;&nbsp;<strong>to P No.</strong> 材料类号
                  <el-form-item
                    prop="baseMetalPNo2"
                    style="margin-bottom: 0"
                    @contextmenu="
                      handleRightClick(
                        $event,
                        $el,
                        form.wpsNo + form.wpsRev + '-baseMetalPNo2',
                      )
                    "
                  >
                    <el-input
                      placeholder=""
                      v-model="form.baseMetalPNo2"
                      style="font-size: 12px"
                      :style="{
                        '--el-input-border-color': 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        borderRadius: 0,
                        boxShadow: 'none',
                      }"
                      :input-style="{
                        width: `${Math.max(0, (form.baseMetalPNo2?.length ?? 1) * 7)}px`,
                      }"
                    />
                  </el-form-item>
                  &nbsp;&nbsp;<strong>Group No.</strong> 组号
                  <el-form-item
                    prop="baseMetalGroupNo2"
                    style="margin-bottom: 0"
                    @contextmenu="
                      handleRightClick(
                        $event,
                        $el,
                        form.wpsNo + form.wpsRev + '-baseMetalGroupNo2',
                      )
                    "
                  >
                    <el-input
                      placeholder=""
                      v-model="form.baseMetalGroupNo2"
                      style="font-size: 12px"
                      :style="{
                        '--el-input-border-color': 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        borderRadius: 0,
                        boxShadow: 'none',
                      }"
                      :input-style="{
                        width: `${Math.max(
                          0,
                          (form.baseMetalGroupNo2?.length ?? 1) * 7,
                        )}px`,
                      }"
                    />
                  </el-form-item>
                  &nbsp;&nbsp;相焊 <strong>OR</strong> 或
                </div>
                <div style="font-size: 12px" class="company-info base-metal-field-row">
                  <strong>Specification and type, grade, or UNS Number</strong>
                  钢号和等级或<strong>UNS</strong>号为&nbsp;
                  <el-form-item
                    prop="UNS1"
                    style="margin-bottom: 0"
                    @contextmenu="
                      handleRightClick(
                        $event,
                        $el,
                        form.wpsNo + form.wpsRev + '-specificationAndType1',
                      )
                    "
                  >
                    <el-input
                      placeholder=""
                      v-model="form.specificationAndType1"
                      style="font-size: 12px"
                      :style="{
                        '--el-input-border-color': 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        borderRadius: 0,
                        boxShadow: 'none',
                      }"
                      :input-style="{
                        width: `${Math.max(
                          0,
                          (form.specificationAndType1?.length ?? 1) * 8 + 24,
                        )}px`,
                      }"
                    />
                  </el-form-item>
                  &nbsp;与<strong>to</strong>
                </div>
                <div style="font-size: 12px" class="company-info base-metal-field-row">
                  <strong>Specification and type, grade, or UNS Number</strong>
                  钢号和等级或<strong>UNS</strong>号为&nbsp;
                  <el-form-item
                    prop="UNS2"
                    style="margin-bottom: 0"
                    @contextmenu="
                      handleRightClick(
                        $event,
                        $el,
                        form.wpsNo + form.wpsRev + '-specificationAndType2',
                      )
                    "
                  >
                    <el-input
                      placeholder=""
                      v-model="form.specificationAndType2"
                      style="font-size: 12px"
                      :style="{
                        '--el-input-border-color': 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        borderRadius: 0,
                        boxShadow: 'none',
                      }"
                      :input-style="{
                        width: `${Math.max(
                          0,
                          (form.specificationAndType2?.length ?? 1) * 8 + 24,
                        )}px`,
                      }"
                    />
                  </el-form-item>
                  &nbsp;相焊 <strong>OR</strong>或
                </div>
                <div style="font-size: 12px" class="company-info base-metal-field-row">
                  <strong>Chem. Analysis and Mech. Prop.</strong>
                  化学成分和力学性能为&nbsp;
                  <el-form-item
                    prop="UNS3"
                    style="margin-bottom: 0"
                    @contextmenu="
                      handleRightClick(
                        $event,
                        $el,
                        form.wpsNo + form.wpsRev + '-analysisAndMech1',
                      )
                    "
                  >
                    <el-input
                      placeholder=""
                      v-model="form.analysisAndMech1"
                      style="font-size: 12px"
                      :style="{
                        '--el-input-border-color': 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        borderRadius: 0,
                        boxShadow: 'none',
                      }"
                      :input-style="{
                        width: `${Math.max(
                          0,
                          (form.analysisAndMech1?.length ?? 1) * 8 + 24,
                        )}px`,
                      }"
                    />
                  </el-form-item>
                  &nbsp;<strong>to</strong>
                </div>
                <div style="font-size: 12px" class="company-info base-metal-field-row">
                  <strong>Chem. Analysis and Mech. Prop.</strong>
                  化学成分和力学性能为&nbsp;
                  <el-form-item
                    prop="UNS4"
                    style="margin-bottom: 0"
                    @contextmenu="
                      handleRightClick(
                        $event,
                        $el,
                        form.wpsNo + form.wpsRev + '-analysisAndMech2',
                      )
                    "
                  >
                    <el-input
                      placeholder=""
                      v-model="form.analysisAndMech2"
                      style="font-size: 12px"
                      :style="{
                        '--el-input-border-color': 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        borderRadius: 0,
                        boxShadow: 'none',
                      }"
                      :input-style="{
                        width: `${Math.max(
                          0,
                          (form.analysisAndMech2?.length ?? 1) * 8 + 24,
                        )}px`,
                      }"
                    />
                  </el-form-item>
                  &nbsp;相焊
                </div>
                <div style="font-size: 12px" class="company-info">
                  <strong>Thickness Range</strong>厚度范围:
                </div>
                <div
                  style="font-size: 12px"
                  class="company-info"
                  v-if="selectedType === '美标手工焊'"
                >
                  <strong>Base Metal</strong>母材: <strong>Groove</strong>坡口焊缝
                  <el-form-item
                    prop="GROOVE"
                    style="margin-bottom: 0"
                    @contextmenu="
                      handleRightClick(
                        $event,
                        $el,
                        form.wpsNo + form.wpsRev + '-baseMetalGroove',
                      )
                    "
                  >
                    <GbGasAutocomplete
                      v-model="form.baseMetalGroove"
                      class="aps-base-metal-autocomplete no-border-textarea"
                      storage-key="aps_base_metal_groove_options"
                      field-type="gas"
                      :auto-fill-map="{}"
                      type="textarea"
                      autosize
                      :style="{
                        width: `${Math.max(
                          48,
                          (form.baseMetalGroove?.length ?? 1) * 8 + 24,
                        )}px`,
                      }"
                      :input-style="apsTechniqueInputStyle"
                    />
                  </el-form-item>
                  <strong>Fillet</strong>角焊缝
                  <el-form-item
                    prop="fillet"
                    style="margin-bottom: 0"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNo + form.wpsRev + '-fillet')
                    "
                  >
                    <GbGasAutocomplete
                      v-model="form.fillet"
                      class="aps-base-metal-autocomplete no-border-textarea"
                      storage-key="aps_base_metal_fillet_options"
                      field-type="gas"
                      :auto-fill-map="{}"
                      type="textarea"
                      autosize
                      :style="{
                        width: `${Math.max(48, (form.fillet?.length ?? 1) * 8 + 24)}px`,
                      }"
                      :input-style="apsTechniqueInputStyle"
                    />
                  </el-form-item>
                </div>
                <div
                  style="font-size: 12px"
                  class="company-info"
                  v-if="selectedType === '美标堆焊'"
                >
                  <strong>Base Metal</strong>母材
                  <el-form-item
                    prop="basicMetal"
                    style="margin-bottom: 0"
                    @contextmenu="
                      handleRightClick(
                        $event,
                        $el,
                        form.wpsNo + form.wpsRev + '-basicMetal',
                      )
                    "
                  >
                    <el-input
                      placeholder=""
                      v-model="form.basicMetal"
                      style="font-size: 12px; width: 120px"
                      :style="{
                        '--el-input-border-color': 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        borderRadius: 0,
                        boxShadow: 'none',
                      }"
                    />
                  </el-form-item>
                  <strong>Minimum Qualified Overlay Thickness</strong> 最小认可堆焊层厚度
                  <el-form-item
                    prop="minApprovedSurfacingThickness"
                    style="margin-bottom: 0"
                    @contextmenu="
                      handleRightClick(
                        $event,
                        $el,
                        form.wpsNo + form.wpsRev + '-minApprovedSurfacingThickness',
                      )
                    "
                  >
                    <el-input
                      placeholder=""
                      v-model="form.minApprovedSurfacingThickness"
                      style="font-size: 12px; width: 120px"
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
                  style="font-size: 12px"
                  class="company-info"
                  v-if="selectedType != '美标管板焊'"
                >
                  <strong>Maximum Pass Thickness</strong>最大焊道厚度
                  <strong>≤1/2 in. (13mm) SMAW:</strong>
                  <el-form-item
                    prop="SMAW"
                    style="margin-left: 8px; flex: 1; margin-bottom: 0"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNo + form.wpsRev + '-smaW')
                    "
                  >
                    <el-checkbox
                      :model-value="isMultiCheckboxChecked('maxPassThickness', 'Yes')"
                      @change="
                        checked => toggleMultiCheckbox('maxPassThickness', 'Yes', checked)
                      "
                      ><strong>Yes</strong> 是</el-checkbox
                    >
                    <el-checkbox
                      :model-value="isMultiCheckboxChecked('maxPassThickness', 'No')"
                      v-if="form.maxPassThickness != 'No'"
                      style="margin-left: 8px"
                      @change="
                        checked => toggleMultiCheckbox('maxPassThickness', 'No', checked)
                      "
                      ><strong>No</strong> 否</el-checkbox
                    >
                    <el-checkbox
                      :model-value="isMultiCheckboxChecked('maxPassThickness', 'N/A')"
                      style="margin-left: 8px"
                      @change="
                        checked => toggleMultiCheckbox('maxPassThickness', 'N/A', checked)
                      "
                      ><strong>N/A</strong> 不适用</el-checkbox
                    >
                  </el-form-item>
                </div>
                <div
                  style="font-size: 12px"
                  class="company-info"
                  v-if="selectedType === '美标管板焊'"
                >
                  <strong>Base Metal</strong>母材:
                  <strong>Tube thickness</strong> 管子壁厚
                  <el-form-item
                    prop="tubeThickness"
                    style="margin-bottom: 0"
                    @contextmenu="
                      handleRightClick(
                        $event,
                        $el,
                        form.wpsNo + form.wpsRev + '-tubeThickness',
                      )
                    "
                  >
                    <el-input
                      placeholder=""
                      v-model="form.tubeThickness"
                      style="font-size: 12px; width: 120px"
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
                <div style="font-size: 12px" class="company-info base-metal-other-row">
                  <span class="base-metal-other-label"
                    ><strong>Other</strong> 其他</span
                  >
                  <el-form-item
                    prop="otherBaseMetal"
                    class="base-metal-other-input"
                    style="margin-bottom: 0; flex: 1; min-width: 0"
                    @contextmenu="
                      handleRightClick(
                        $event,
                        $el,
                        form.wpsNo + form.wpsRev + '-otherBaseMetal',
                      )
                    "
                  >
                    <GbGasAutocomplete
                      v-model="form.otherBaseMetal"
                      class="aps-other-base-metal-autocomplete no-border-textarea"
                      storage-key="aps_other_base_metal_options"
                      field-type="gas"
                      :auto-fill-map="{}"
                      type="textarea"
                      autosize
                      :input-style="apsFillerFooterInputStyle"
                    />
                  </el-form-item>
                </div>
              </td>
            </tr>

            <!--填充金属表格区域-->
            <!-- <tr>
              <td colspan="4" class="border-cell">
                <div style="font-size: 12px; font-weight: bold">
                  <strong>*FILLER METALS (QW-404)</strong> 填充金属
                  <el-tag type="success" size="small" style="font-size: 10px" @click="addList">
                    +
                  </el-tag>
                </div>
              </td>
            </tr> -->

            <template v-for="(item, index) in form.fillerMetals" :key="`${item.name}-${index}`">
              <tr
                v-if="item.name === FILLER_WELD_METAL_LABEL_NAME"
                class="filler-weld-metal-group-row"
              >
                <td class="border-cell filler-weld-metal-label-cell">
                  <div class="filler-weld-metal-label-stack">
                    <div><strong>Weld Metal</strong> 焊缝金属</div>
                    <div class="filler-weld-metal-label-indent-1">
                      <strong>Deposited Thickness</strong> 熔敷厚度
                    </div>
                    <div class="filler-weld-metal-label-indent-2">
                      <strong>Groove</strong> 坡口焊缝
                    </div>
                    <div class="filler-weld-metal-label-indent-2">
                      <strong>Fillet</strong> 角焊缝
                    </div>
                  </div>
                </td>
                <td class="border-cell" colspan="3" style="padding: 0">
                  <div class="value-row">
                    <div
                      class="value-col"
                      v-for="valueKey in fillerGrooveValueKeys"
                      :key="valueKey"
                    >
                      <div class="filler-weld-metal-value-stack">
                        <div class="filler-weld-metal-value-spacer" aria-hidden="true"></div>
                        <div class="filler-weld-metal-value-spacer" aria-hidden="true"></div>
                        <el-form-item
                          v-if="fillerGrooveRow"
                          :prop="`fillerMetals[${fillerGrooveRowIndex}].${valueKey}`"
                          @contextmenu="
                            handleRightClick(
                              $event,
                              $el,
                              form.wpsNo +
                                form.wpsRev +
                                '-fillerMetals' +
                                fillerGrooveRowIndex +
                                '-' +
                                valueKey,
                            )
                          "
                        >
                          <GbGasAutocomplete
                            v-model="fillerGrooveRow[valueKey]"
                            class="aps-filler-autocomplete no-border-textarea"
                            :storage-key="getApsFillerStorageKey(FILLER_GROOVE_ROW_NAME)"
                            field-type="gas"
                            :auto-fill-map="{}"
                            type="textarea"
                            autosize
                            :input-style="apsFillerCellInputStyle"
                          />
                        </el-form-item>
                        <el-form-item
                          v-if="fillerFilletRow"
                          :prop="`fillerMetals[${fillerFilletRowIndex}].${valueKey}`"
                          @contextmenu="
                            handleRightClick(
                              $event,
                              $el,
                              form.wpsNo +
                                form.wpsRev +
                                '-fillerMetals' +
                                fillerFilletRowIndex +
                                '-' +
                                valueKey,
                            )
                          "
                        >
                          <GbGasAutocomplete
                            v-model="fillerFilletRow[valueKey]"
                            class="aps-filler-autocomplete no-border-textarea"
                            :storage-key="getApsFillerStorageKey(FILLER_FILLET_ROW_NAME)"
                            field-type="gas"
                            :auto-fill-map="{}"
                            type="textarea"
                            autosize
                            :input-style="apsFillerCellInputStyle"
                          />
                        </el-form-item>
                      </div>
                    </div>
                  </div>
                </td>
              </tr>

              <tr v-else-if="!isFillerWeldMetalGroupedRow(item.name)">
              <td class="border-cell">
                <div style="font-family: Arial, sans-serif; font-size: 12px">
                  <strong>{{ item.name }}</strong>
                  <span
                    v-if="item.name === FILLER_METALS_HEADER_NAME"
                    style="
                      display: inline-flex;
                      gap: 4px;
                      align-items: center;
                      margin-left: 10px;
                      vertical-align: middle;
                    "
                  >
                    <el-tag
                      type="success"
                      size="small"
                      :disabled="disabled"
                      style="font-size: 9px; cursor: pointer"
                      title="新增列"
                      @click.stop="addList"
                    >
                      +
                    </el-tag>
                  </span>
                </div>
              </td>

              <!-- 右侧所有 value 放在同一个 td 里，自动均分、带竖线 -->
              <td class="border-cell" colspan="3" style="padding: 0">
                <div class="value-row">
                  <div
                    class="value-col"
                    :class="{
                      'filler-value-col--removable':
                        item.name === FILLER_METALS_HEADER_NAME &&
                        isRemovableFillerColumn(valueKey),
                    }"
                    v-for="valueKey in getFillerRowValueKeys(item)"
                    :key="valueKey"
                  >
                    <div class="filler-value-col-inner">
                      <span
                        v-if="
                          item.name === FILLER_METALS_HEADER_NAME &&
                          isRemovableFillerColumn(valueKey) &&
                          !disabled
                        "
                        class="filler-col-remove-icon"
                        title="删除此列"
                        @click.stop="removeFillerColumn(valueKey)"
                      />
                      <el-form-item
                      :prop="`fillerMetals[${index}].${valueKey}`"
                      @contextmenu="
                        handleRightClick(
                          $event,
                          $el,
                          form.wpsNo + form.wpsRev + '-fillerMetals' + index + '-' + valueKey,
                        )
                      "
                    >
                      <GbGasAutocomplete
                        v-model="item[valueKey]"
                        class="aps-filler-autocomplete no-border-textarea"
                        :storage-key="
                          item.name === FILLER_METALS_HEADER_NAME
                            ? ''
                            : getApsFillerStorageKey(item.name)
                        "
                        :external-options="
                          item.name === FILLER_METALS_HEADER_NAME
                            ? fillerHeaderWeldingOptions
                            : undefined
                        "
                        field-type="gas"
                        :auto-fill-map="{}"
                        type="textarea"
                        autosize
                        :input-style="apsFillerCellInputStyle"
                      />
                    </el-form-item>
                    </div>
                  </div>
                </div>
              </td>
            </tr>
            </template>
            <tr class="filler-metals-footer">
              <td class="border-cell" colspan="4">
                <div class="filler-metals-footer-line">
                  <span class="filler-metals-footer-label"
                    ><strong>Other</strong> 其他</span
                  >
                  <el-form-item
                    prop="otherBaseMetalRemark"
                    class="filler-metals-footer-input"
                    @contextmenu="
                      handleRightClick(
                        $event,
                        $el,
                        form.wpsNo + form.wpsRev + '-otherBaseMetalRemark',
                      )
                    "
                  >
                    <GbGasAutocomplete
                      v-model="form.otherBaseMetalRemark"
                      class="aps-filler-footer-autocomplete no-border-textarea"
                      storage-key="aps_filler_other_options"
                      field-type="gas"
                      :auto-fill-map="{}"
                      type="textarea"
                      autosize
                      :input-style="apsFillerFooterInputStyle"
                    />
                  </el-form-item>
                </div>

                <div class="filler-metals-footer-line">
                  <span class="filler-metals-footer-label"
                    ><strong>Note</strong> 备注</span
                  >
                  <el-form-item
                    prop="remark"
                    class="filler-metals-footer-input"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNo + form.wpsRev + '-remark')
                    "
                  >
                    <GbGasAutocomplete
                      v-model="form.remark"
                      class="aps-filler-footer-autocomplete no-border-textarea"
                      storage-key="aps_filler_note_options"
                      field-type="gas"
                      :auto-fill-map="{}"
                      type="textarea"
                      autosize
                      :input-style="apsFillerFooterInputStyle"
                    />
                  </el-form-item>
                </div>

                <div class="filler-metals-footer-note">
                  <strong
                    >*Each base meta-filler metal combination should be recorded
                    individualized.</strong
                  >每种母材和填充金属的组合应分别记录
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <!-- 分页符（打印时自动分页） -->
        <div class="wps-print-page-break"></div>
        <table
          class="wps-table wps-table-back"
          style="width: 100%; height: 287mm; border-collapse: collapse"
        >
          <colgroup>
            <col style="width: 10%" />
            <col style="width: 10%" />
            <col style="width: 12%" />
            <col style="width: 8%" />
            <col style="width: 10%" />
            <!--此处开始是一半-->
            <col style="width: 8.5%" />
            <col style="width: 8.5%" />
            <col style="width: 10%" />
            <col style="width: 23%" />
          </colgroup>
          <thead>
            <!--标题行-->
            <tr>
              <td colspan="9" class="border-cell">
                <div
                  style="
                    font-family: Arial, sans-serif;
                    font-weight: bold;
                    text-align: center;
                  "
                >
                  <strong>QW-482(Back)</strong> 背面
                </div>
                <div
                  style="
                    display: flex;
                    justify-content: flex-end;
                    font-size: 12px;
                    margin-top: 2px;
                  "
                >
                  <strong>WPS No.</strong>
                  <el-form-item
                    prop="wpsNo"
                    style="margin-bottom: 0; width: 120px"
                    @contextmenu="
                      handleRightClick(
                        $event,
                        $el,
                        form.wpsNo + form.wpsRev + '-wpsNo-back',
                      )
                    "
                  >
                    <el-input
                      placeholder=""
                      v-model="form.wpsNo"
                      style="font-size: 12px"
                      :style="{
                        '--el-input-border-color': 'transparent',
                        border: 'none',
                        borderBottom: '1px solid #333',
                        borderRadius: 0,
                        boxShadow: 'none',
                      }"
                    />
                  </el-form-item>
                  <strong>Revision NO.</strong> 修改号
                  <el-form-item
                    prop="REVISION_NO"
                    style="margin-bottom: 0; width: 80px"
                    @contextmenu="
                      handleRightClick(
                        $event,
                        $el,
                        form.wpsNo + form.wpsRev + '-revision-no-back',
                      )
                    "
                  >
                    <el-input
                      placeholder=""
                      v-model="form.wpsRev"
                      style="font-size: 12px"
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
                <div
                  style="
                    font-family: Arial, sans-serif;
                    font-weight: bold;
                    text-align: left;
                    font-size: 12px;
                  "
                >
                  <strong>POSITIONS(QW-405)</strong>
                  焊接位置
                </div>
                <div
                  class="positions-field-row"
                  style="
                    display: flex;
                    justify-content: flex-start;
                    font-size: 12px;
                    margin-top: 2px;
                  "
                >
                  <strong>Positions of Groove</strong> 坡口焊缝位置&nbsp;&nbsp;
                  <el-form-item
                    prop="weldPositionGroove"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick(
                        $event,
                        $el,
                        form.wpsNo + form.wpsRev + '-weldPositionGroove',
                      )
                    "
                  >
                    <GbGasAutocomplete
                      v-model="form.weldPositionGroove"
                      class="aps-positions-autocomplete no-border-textarea"
                      storage-key="aps_positions_groove_options"
                      field-type="gas"
                      :auto-fill-map="{}"
                      type="textarea"
                      autosize
                      :input-style="apsTechniqueInputStyle"
                    />
                  </el-form-item>
                </div>
                <div
                  class="positions-field-row positions-checkbox-row"
                  style="
                    display: flex;
                    justify-content: flex-start;
                    font-size: 12px;
                    margin-top: 2px;
                  "
                >
                  <strong>Welding Progression</strong> 焊接方向&nbsp;&nbsp;
                  <el-form-item
                    prop="WELD_PROGRESSION"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick(
                        $event,
                        $el,
                        form.wpsNo + form.wpsRev + '-weldProgression',
                      )
                    "
                  >
                    <el-checkbox
                      :model-value="
                        isMultiCheckboxChecked('weldingProgression', 'Uphill')
                      "
                      @change="
                        checked =>
                          toggleMultiCheckbox('weldingProgression', 'Uphill', checked)
                      "
                      ><strong>Uphill</strong> 向上</el-checkbox
                    >
                    <el-checkbox
                      :model-value="
                        isMultiCheckboxChecked('weldingProgression', 'Downhill')
                      "
                      style="margin-left: 8px"
                      @change="
                        checked =>
                          toggleMultiCheckbox('weldingProgression', 'Downhill', checked)
                      "
                      ><strong>Downhill</strong> 向下</el-checkbox
                    >
                  </el-form-item>
                </div>
                <div
                  class="positions-field-row"
                  style="
                    display: flex;
                    justify-content: flex-start;
                    font-size: 12px;
                    margin-top: 2px;
                  "
                >
                  <strong>Positions of fillet</strong> 角焊缝位置&nbsp;&nbsp;
                  <el-form-item
                    prop="FILLET_POS"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick(
                        $event,
                        $el,
                        form.wpsNo + form.wpsRev + '-filletPos',
                      )
                    "
                  >
                  <GbGasAutocomplete
                      v-model="form.weldPositionFillet"
                      class="aps-positions-autocomplete no-border-textarea"
                      storage-key="aps_positions_fillet_options"
                      field-type="gas"
                      :auto-fill-map="{}"
                      type="textarea"
                      autosize
                      :input-style="apsTechniqueInputStyle"
                    />
                  </el-form-item>
                </div>
                <div
                  class="positions-field-row"
                  style="
                    display: flex;
                    justify-content: flex-start;
                    font-size: 12px;
                    margin-top: 2px;
                  "
                >
                  <strong>Other</strong> 其他&nbsp;&nbsp;
                  <el-form-item
                    prop="otherPosition"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick(
                        $event,
                        $el,
                        form.wpsNo + form.wpsRev + '-otherPosition',
                      )
                    "
                  >
                    <GbGasAutocomplete
                      v-model="form.otherPosition"
                      class="aps-positions-autocomplete no-border-textarea"
                      storage-key="aps_positions_other_options"
                      field-type="gas"
                      :auto-fill-map="{}"
                      type="textarea"
                      autosize
                      :input-style="apsTechniqueInputStyle"
                    />
                  </el-form-item>
                </div>
              </td>
              <td class="border-cell" colspan="4" style="vertical-align: top">
                <div
                  style="
                    font-family: Arial, sans-serif;
                    font-weight: bold;
                    text-align: left;
                    font-size: 12px;
                  "
                >
                  <strong>POST WELD HEAT TREATMENT (QW-407)</strong> 焊后热处理
                </div>
                <div
                  class="pwht-field-row"
                  style="
                    display: flex;
                    justify-content: flex-start;
                    font-size: 12px;
                    margin-top: 2px;
                  "
                >
                  <strong>Temperature Range</strong> 温度范围&nbsp;&nbsp;
                  <el-form-item
                    prop="TEMPERATURE_RANGE"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick(
                        $event,
                        $el,
                        form.wpsNo + form.wpsRev + '-temperatureRange',
                      )
                    "
                  >
                    <GbGasAutocomplete
                      v-model="form.pwhtTempRange"
                      class="aps-pwht-autocomplete no-border-textarea"
                      storage-key="aps_pwht_temp_range_options"
                      field-type="gas"
                      :auto-fill-map="{}"
                      type="textarea"
                      autosize
                      :input-style="apsTechniqueInputStyle"
                    />
                  </el-form-item>
                </div>
                <div
                  class="pwht-field-row"
                  style="
                    display: flex;
                    justify-content: flex-start;
                    font-size: 12px;
                    margin-top: 2px;
                  "
                >
                  <strong>Time Range</strong> 保温范围&nbsp;&nbsp;
                  <el-form-item
                    prop="TIME_RANGE"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick(
                        $event,
                        $el,
                        form.wpsNo + form.wpsRev + '-timeRange',
                      )
                    "
                  >
                    <GbGasAutocomplete
                      v-model="form.pwhtTimeRange"
                      class="aps-pwht-autocomplete no-border-textarea"
                      storage-key="aps_pwht_time_range_options"
                      field-type="gas"
                      :auto-fill-map="{}"
                      type="textarea"
                      autosize
                      :input-style="apsTechniqueInputStyle"
                    />
                  </el-form-item>
                </div>
                <div
                  class="pwht-field-row"
                  style="
                    display: flex;
                    justify-content: flex-start;
                    font-size: 12px;
                    margin-top: 2px;
                  "
                >
                  <strong>Other</strong> 其他&nbsp;&nbsp;
                  <el-form-item
                    prop="otherPwht"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick(
                        $event,
                        $el,
                        form.wpsNo + form.wpsRev + '-otherPwht',
                      )
                    "
                  >
                    <GbGasAutocomplete
                      v-model="form.otherPwht"
                      class="aps-pwht-autocomplete no-border-textarea"
                      storage-key="aps_pwht_other_options"
                      field-type="gas"
                      :auto-fill-map="{}"
                      type="textarea"
                      autosize
                      :input-style="apsTechniqueInputStyle"
                    />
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
                  <strong>PREHEAT (QW-406)</strong> 预热
                </div>
                <div class="preheat-section">
                  <div class="preheat-field-row">
                    <span class="preheat-field-label">
                      <strong>Preheat Temperature, Min.</strong> 最小预热温度
                    </span>
                    <el-form-item
                      prop="PREHEAT_TEMP"
                      style="margin-bottom: 0; width: 80%; flex: 1"
                      @contextmenu="
                        handleRightClick(
                          $event,
                          $el,
                          form.wpsNo + form.wpsRev + '-preheatTemp',
                        )
                      "
                    >
                      <GbGasAutocomplete
                        v-model="form.preheatTempMin"
                        class="aps-preheat-autocomplete no-border-textarea preheat-temp-input"
                        storage-key="aps_preheat_temp_min_options"
                        field-type="gas"
                        :auto-fill-map="{}"
                        type="textarea"
                        autosize
                        :input-style="apsTechniqueInputStyle"
                      />
                      <span class="preheat-unit">℃</span>
                    </el-form-item>
                  </div>
                  <div class="preheat-field-row">
                    <span class="preheat-field-label">
                      <strong>Interpass Temperature, Max.</strong> 最大层间温度
                    </span>
                    <el-form-item
                      prop="INTERPASS_TEMP"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick(
                          $event,
                          $el,
                          form.wpsNo + form.wpsRev + '-interpassTemp',
                        )
                      "
                    >
                      <GbGasAutocomplete
                        v-model="form.interpassTempMax"
                        class="aps-preheat-autocomplete no-border-textarea preheat-temp-input"
                        storage-key="aps_preheat_interpass_temp_max_options"
                        field-type="gas"
                        :auto-fill-map="{}"
                        type="textarea"
                        autosize
                        :input-style="apsTechniqueInputStyle"
                      />
                      <span class="preheat-unit">℃</span>
                    </el-form-item>
                  </div>
                  <div class="preheat-field-row">
                    <span class="preheat-field-label">
                      <strong>Preheat Maintenance</strong> 预热保持方式
                    </span>
                    <el-form-item
                      prop="PREHEAT_MAINTENANCE"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick(
                          $event,
                          $el,
                          form.wpsNo + form.wpsRev + '-preheatMaintenance',
                        )
                      "
                    >
                      <GbGasAutocomplete
                        v-model="form.preheatMaintenanceMethod"
                        class="aps-preheat-autocomplete no-border-textarea"
                        storage-key="aps_preheat_maintenance_options"
                        field-type="gas"
                        :auto-fill-map="{}"
                        type="textarea"
                        autosize
                        :input-style="apsTechniqueInputStyle"
                      />
                    </el-form-item>
                  </div>
                  <div class="preheat-field-row">
                    <span class="preheat-field-label"><strong>Other</strong> 其他</span>
                    <el-form-item
                      prop="otherPreheat"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick(
                          $event,
                          $el,
                          form.wpsNo + form.wpsRev + '-otherPreheat',
                        )
                      "
                    >
                      <GbGasAutocomplete
                        v-model="form.otherPreheat"
                        class="aps-preheat-autocomplete no-border-textarea"
                        storage-key="aps_preheat_other_options"
                        field-type="gas"
                        :auto-fill-map="{}"
                        type="textarea"
                        autosize
                        :input-style="apsTechniqueInputStyle"
                      />
                    </el-form-item>
                  </div>
                </div>
                <div style="font-size: 12px">
                  (<strong
                    >Continuous or special heating where applicable, should be
                    specified</strong
                  >如适用，应记录连续加热或特殊加热)
                </div>
              </td>
              <td class="border-cell" colspan="4">
                <!--嵌套表格解决样式问题-->
                <div class="gas-remark-area" style="font-size: 12px; width: 100%">
                  <table class="inner-table gas-inner-table">
                    <colgroup>
                      <col style="width: 28%" />
                      <col style="width: 24%" />
                      <col style="width: 24%" />
                      <col style="width: 24%" />
                    </colgroup>
                    <thead>
                      <tr>
                        <td
                          class="inner-cell"
                          style="
                            padding: 0;
                            text-align: left;
                            vertical-align: top;
                            font-weight: bold;
                          "
                          colspan="4"
                        >
                          <span style="font-size: 12px"
                            ><strong>GAS(QW-408)</strong>气体&nbsp;&nbsp;
                            <strong>GTAW</strong></span
                          >
                        </td>
                      </tr>
                      <tr>
                        <td colspan="1"></td>
                        <td
                          colspan="3"
                          class="inner-cell"
                          style="padding: 0; text-align: center; vertical-align: top"
                        >
                          <span style="font-size: 12px"
                            ><strong>Percent Composition</strong>百分比组成</span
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
                            ><strong>Gas(es)</strong><br />气体</span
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
                            ><strong>Mixture</strong><br />混合比</span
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
                            ><strong>Flow Rate</strong><br />流量</span
                          >
                        </td>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style="border: none; padding: 0; text-align: left">
                          <span style="font-size: 11.5px; margin-top: 4px"
                            ><strong>Shielding</strong>&nbsp;保护气</span
                          >
                        </td>
                        <td style="border: none; padding: 0; text-align: center">
                          <el-form-item
                            prop="shieldingGas"
                            style="padding: 0 1.5px; flex: 1; margin-bottom: 0"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-shieldingGas',
                              )
                            "
                          >
                            <GbGasAutocomplete
                              v-model="form.shieldingGas"
                              v-model:linked-value="form.shieldingMixture"
                              class="aps-gas-autocomplete"
                              storage-key="aps_shielding_gas_options"
                              field-type="gas"

                              :input-style="gasInputStyle"
                            />
                          </el-form-item>
                        </td>
                        <td style="border: none; padding: 0; text-align: center">
                          <el-form-item
                            prop="shieldingMixture"
                            style="padding: 0 1.5px; flex: 1; margin-bottom: 0"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-shieldingMixture',
                              )
                            "
                          >
                            <GbGasAutocomplete
                              v-model="form.shieldingMixture"
                              class="aps-gas-autocomplete"
                              storage-key="aps_shielding_gas_options"
                              field-type="mixture"
                              :parent-gas="form.shieldingGas"

                              :input-style="gasInputStyle"
                            />
                          </el-form-item>
                        </td>
                        <td style="border: none; padding: 0; text-align: center">
                          <el-form-item
                            prop="shieldingFlowRate"
                            style="padding: 0 1.5px; flex: 1; margin-bottom: 0"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-shieldingFlowRate',
                              )
                            "
                          >
                            <el-input
                              placeholder=""
                              v-model="form.shieldingFlowRate"
                              class="flow-rate-input"
                              style="width: 100%; font-size: 11.5px"
                              :style="gasInputStyle"
                            >
                              <template #append>L/min</template>
                            </el-input>
                          </el-form-item>
                        </td>
                      </tr>
                      <tr>
                        <td style="border: none; padding: 0; text-align: left">
                          <span style="font-size: 11.5px; margin-top: 4px"
                            ><strong>Shielding</strong>&nbsp;保护气2</span
                          >
                        </td>
                        <td style="border: none; padding: 0; text-align: center">
                          <el-form-item
                            prop="shieldingGas2"
                            style="padding: 0 1.5px; flex: 1; margin-bottom: 0"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-shieldingGas2',
                              )
                            "
                          >
                            <GbGasAutocomplete
                              v-model="form.shieldingGas2"
                              v-model:linked-value="form.shieldingMixture2"
                              class="aps-gas-autocomplete"
                              storage-key="aps_shielding_gas_options"
                              field-type="gas"
                              :input-style="gasInputStyle"
                            />
                          </el-form-item>
                        </td>
                        <td style="border: none; padding: 0; text-align: center">
                          <el-form-item
                            prop="shieldingMixture2"
                            style="padding: 0 1.5px; flex: 1; margin-bottom: 0"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-shieldingMixture2',
                              )
                            "
                          >
                            <GbGasAutocomplete
                              v-model="form.shieldingMixture2"
                              class="aps-gas-autocomplete"
                              storage-key="aps_shielding_gas_options"
                              field-type="mixture"
                              :parent-gas="form.shieldingGas2"
                              :input-style="gasInputStyle"
                            />
                          </el-form-item>
                        </td>
                        <td style="border: none; padding: 0; text-align: center">
                          <el-form-item
                            prop="shieldingFlowRate2"
                            style="padding: 0 1.5px; flex: 1; margin-bottom: 0"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-shieldingFlowRate2',
                              )
                            "
                          >
                            <el-input
                              placeholder=""
                              v-model="form.shieldingFlowRate2"
                              class="flow-rate-input"
                              style="width: 100%; font-size: 11.5px"
                              :style="gasInputStyle"
                            >
                              <template #append>L/min</template>
                            </el-input>
                          </el-form-item>
                        </td>
                      </tr>
                      <tr>
                        <td style="border: none; padding: 0; text-align: left">
                          <span style="font-size: 11.5px; margin-top: 4px"
                            ><strong>Trailing</strong>&nbsp;尾保护气</span
                          >
                        </td>
                        <td style="border: none; padding: 0; text-align: center">
                          <el-form-item
                            prop="trailingGas"
                            style="padding: 0 1.5px; flex: 1; margin-bottom: 0"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-trailingGas',
                              )
                            "
                          >
                            <GbGasAutocomplete
                              v-model="form.trailingGas"
                              v-model:linked-value="form.trailingMixture"
                              class="aps-gas-autocomplete"
                              storage-key="aps_trailing_gas_options"
                              field-type="gas"

                              :input-style="gasInputStyle"
                            />
                          </el-form-item>
                        </td>
                        <td style="border: none; padding: 0; text-align: center">
                          <el-form-item
                            prop="trailingMixture"
                            style="padding: 0 1.5px; flex: 1; margin-bottom: 0"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-trailingMixture',
                              )
                            "
                          >
                            <GbGasAutocomplete
                              v-model="form.trailingMixture"
                              class="aps-gas-autocomplete"
                              storage-key="aps_trailing_gas_options"
                              field-type="mixture"
                              :parent-gas="form.trailingGas"

                              :input-style="gasInputStyle"
                            />
                          </el-form-item>
                        </td>
                        <td style="border: none; padding: 0; text-align: center">
                          <el-form-item
                            prop="trailingFlowRate"
                            style="padding: 0 1.5px; flex: 1; margin-bottom: 0"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-trailingFlowRate',
                              )
                            "
                          >
                            <el-input
                              placeholder=""
                              v-model="form.trailingFlowRate"
                              class="flow-rate-input"
                              style="width: 100%; font-size: 11.5px"
                              :style="gasInputStyle"
                            >
                              <template #append>L/min</template>
                            </el-input>
                          </el-form-item>
                        </td>
                      </tr>
                      <tr>
                        <td style="border: none; padding: 0; text-align: left">
                          <span style="font-size: 11.5px; margin-top: 4px"
                            ><strong>Backing</strong>&nbsp;背保护气</span
                          >
                        </td>
                        <td style="border: none; padding: 0; text-align: center">
                          <el-form-item
                            prop="backingGas"
                            style="padding: 0 1.5px; flex: 1; margin-bottom: 0"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-backingGas',
                              )
                            "
                          >
                            <GbGasAutocomplete
                              v-model="form.backingGas"
                              v-model:linked-value="form.backingMixture"
                              class="aps-gas-autocomplete"
                              storage-key="aps_backing_gas_options"
                              field-type="gas"

                              :input-style="gasInputStyle"
                            />
                          </el-form-item>
                        </td>
                        <td style="border: none; padding: 0; text-align: center">
                          <el-form-item
                            prop="backingMixture"
                            style="padding: 0 1.5px; flex: 1; margin-bottom: 0"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-backingMixture',
                              )
                            "
                          >
                            <GbGasAutocomplete
                              v-model="form.backingMixture"
                              class="aps-gas-autocomplete"
                              storage-key="aps_backing_gas_options"
                              field-type="mixture"
                              :parent-gas="form.backingGas"

                              :input-style="gasInputStyle"
                            />
                          </el-form-item>
                        </td>
                        <td style="border: none; padding: 0; text-align: center">
                          <el-form-item
                            prop="backingFlowRate"
                            style="padding: 0 1.5px; flex: 1; margin-bottom: 0"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-backingFlowRate',
                              )
                            "
                          >
                            <el-input
                              placeholder=""
                              v-model="form.backingFlowRate"
                              class="flow-rate-input"
                              style="width: 100%; font-size: 11.5px"
                              :style="gasInputStyle"
                            >
                              <template #append>L/min</template>
                            </el-input>
                          </el-form-item>
                        </td>
                      </tr>
                      <tr>
                        <td style="border: none; padding: 0; text-align: left">
                          <span style="font-size: 11.5px; margin-top: 4px"
                            >其他&nbsp;<strong>Other</strong></span
                          >
                        </td>
                        <td style="border: none; padding: 0; text-align: center">
                          <el-form-item
                            prop="otherGas"
                            style="padding: 0 1.5px; flex: 1; margin-bottom: 0"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-otherGas',
                              )
                            "
                          >
                            <GbGasAutocomplete
                              v-model="form.otherGas"
                              v-model:linked-value="form.otherMixture"
                              class="aps-gas-autocomplete"
                              storage-key="aps_other_gas_options"
                              field-type="gas"

                              :input-style="gasInputStyle"
                            />
                          </el-form-item>
                        </td>
                        <td style="border: none; padding: 0; text-align: center">
                          <el-form-item
                            prop="otherMixture"
                            style="padding: 0 1.5px; flex: 1; margin-bottom: 0"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-otherMixture',
                              )
                            "
                          >
                            <GbGasAutocomplete
                              v-model="form.otherMixture"
                              class="aps-gas-autocomplete"
                              storage-key="aps_other_gas_options"
                              field-type="mixture"
                              :parent-gas="form.otherGas"

                              :input-style="gasInputStyle"
                            />
                          </el-form-item>
                        </td>
                        <td style="border: none; padding: 0; text-align: center">
                          <el-form-item
                            prop="otherFlowRate"
                            style="padding: 0 1.5px; flex: 1; margin-bottom: 0"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-otherFlowRate',
                              )
                            "
                          >
                            <el-input
                              placeholder=""
                              v-model="form.otherFlowRate"
                              class="flow-rate-input"
                              style="width: 100%; font-size: 11.5px"
                              :style="gasInputStyle"
                            >
                              <template #append>L/min</template>
                            </el-input>
                          </el-form-item>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <div class="onadd" v-if="showGasRemarkAdd" @click="handleGasRemarkAdd">
                    +
                  </div>

                  <el-input
                    v-show="showGasRemarkInput"
                    ref="gasRemarkInputRef"
                    type="textarea"
                    autosize
                    placeholder=""
                    class="no-border-textarea"
                    v-model="form.GAS_REMARK"
                    style="
                      width: 100%;
                      font-size: 11.5px;
                      color: red !important;
                      box-shadow: none !important;
                      outline: none;
                      color: #1b65f1 !important;
                      border-bottom: 1px solid #333 !important;
                      border-radius: 0 !important;
                    "
                  />
                </div>
              </td>
            </tr>
            <tr>
              <td colspan="9" class="border-cell">
                <div
                  style="
                    font-family: Arial, sans-serif;
                    font-weight: bold;
                    text-align: left;
                    font-size: 12px;
                  "
                >
                  <strong>ELECTRICAL CHARACTERISTICS (QW-409)</strong> 电特性
                </div>
              </td>
            </tr>
            <tr>
              <td colspan="9" class="border-cell" style="padding: 0">
                <table
                  class="electrical-table"
                  style="width: 100%; border-collapse: collapse"
                >
                  <colgroup>
                    <col class="electrical-op-col" style="width: 5%" />
                    <col style="width: 8%" />
                    <col style="width: 8%" />
                    <col style="width: 8%" />
                    <col style="width: 9%" />
                    <col style="width: 7%" />
                    <col style="width: 9%" />
                    <col style="width: 9%" />
                    <col style="width: 9%" />
                    <col style="width: 11%" />
                    <col style="width: 17%" />
                  </colgroup>
                  <tbody>
                    <tr class="electrical-table-header-row">
                      <td
                        class="border-cell electrical-op-col"
                        rowspan="2"
                        style="font-size: 12px; text-align: center"
                      >
                        操作
                      </td>
                      <td
                        class="border-cell"
                        rowspan="2"
                        style="font-size: 12px; text-align: center"
                      >
                        <strong>Weld</strong><br /><strong>Pass(es)</strong><br />焊道
                      </td>
                      <td
                        class="border-cell"
                        rowspan="2"
                        style="font-size: 12px; text-align: center"
                      >
                        <strong>Process</strong><br />焊接方法
                      </td>
                      <td
                        class="border-cell"
                        rowspan="2"
                        style="font-size: 12px; text-align: center"
                      >
                        <strong>Types</strong><br />机动化程度
                      </td>
                      <td
                        class="border-cell"
                        colspan="2"
                        style="font-size: 12px; text-align: center"
                      >
                        <strong>Filler Metal</strong><br />填充金属
                      </td>
                      <td
                        class="border-cell"
                        rowspan="2"
                        style="font-size: 12px; text-align: center"
                      >
                        <strong>Current type</strong><br /><strong>and Polarity</strong
                        ><br />电流类型<br />和极性
                      </td>
                      <td
                        class="border-cell"
                        rowspan="2"
                        style="font-size: 12px; text-align: center"
                      >
                        <strong>Amps</strong><br /><strong>Range</strong><br />电流范围(A)
                      </td>
                      <td
                        class="border-cell"
                        rowspan="2"
                        style="font-size: 12px; text-align: center"
                      >
                        <strong>Volts</strong><br /><strong>Range</strong
                        ><br />电压范围(V)
                      </td>
                      <td
                        class="border-cell"
                        rowspan="2"
                        style="font-size: 12px; text-align: center"
                      >
                        <strong>Travel Speed</strong><br /><strong>Range</strong
                        ><br />焊接速度<br />(mm/min)
                      </td>
                      <td
                        class="border-cell"
                        rowspan="2"
                        style="font-size: 12px; text-align: center"
                      >
                        <strong>Other</strong> 其他<br /><strong
                          >(e.g., Remarks, Comments, Hot Wire Addition, Technique, Process
                          Torch Angle, etc.</strong
                        >
                        如说明、热丝、技巧、焊炬角度等)
                      </td>
                    </tr>
                    <tr class="electrical-table-header-row">
                      <td class="border-cell" style="font-size: 12px; text-align: center">
                        <strong>Classification</strong><br />牌号
                      </td>
                      <td class="border-cell" style="font-size: 12px; text-align: center">
                        <strong>Diameter</strong><br />直径
                      </td>
                    </tr>
                    <template v-for="(item, index) in form.dataSource" :key="index">
                      <tr>
                        <td class="border-cell electrical-op-col">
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
                              :disabled="disabled"
                              style="font-size: 10px"
                              @click="addElectricalRow(index)"
                            >
                              +
                            </el-tag>
                            <el-tag
                              type="primary"
                              size="small"
                              :disabled="disabled || form.dataSource.length <= 1"
                              style="font-size: 10px"
                              @click="deleteElectricalRow(index)"
                            >
                              -
                            </el-tag>
                          </div>
                        </td>
                        <td class="border-cell">
                          <el-form-item
                            prop="weldPass"
                            style="margin-bottom: 0; flex: 1"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-weldPass' + index,
                              )
                            "
                          >
                            <GbGasAutocomplete
                              v-model="item.weldPass"
                              class="aps-electrical-table-autocomplete no-border-textarea"
                              storage-key="aps_electrical_weld_pass_options"
                              field-type="gas"
                              :auto-fill-map="{}"
                              type="textarea"
                              autosize
                              :input-style="apsElectricalCellInputStyle"
                            />
                          </el-form-item>
                        </td>
                        <td class="border-cell">
                          <el-form-item
                            prop="detailProcess"
                            style="margin-bottom: 0; flex: 1"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-detailProcess' + index,
                              )
                            "
                          >
                            <GbGasAutocomplete
                              v-model="item.detailProcess"
                              class="aps-electrical-table-autocomplete no-border-textarea"
                              storage-key=""
                              :external-options="electricalWeldingProcessOptions"
                              field-type="gas"
                              :auto-fill-map="{}"
                              type="textarea"
                              autosize
                              :input-style="apsElectricalCellInputStyle"
                              @change="val => setWeldingMethod(val, item)"
                            />
                          </el-form-item>
                        </td>
                        <td class="border-cell">
                          <el-form-item
                            prop="types"
                            style="margin-bottom: 0; flex: 1"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-types' + index,
                              )
                            "
                          >
                            <GbGasAutocomplete
                              v-model="item.types"
                              class="aps-electrical-table-autocomplete no-border-textarea"
                              storage-key="aps_electrical_mechanization_options"
                              field-type="gas"
                              :auto-fill-map="{}"
                              type="textarea"
                              autosize
                              :input-style="apsElectricalCellInputStyle"
                            />
                          </el-form-item>
                        </td>
                        <td class="border-cell">
                          <el-form-item
                            prop="detailClassification"
                            style="margin-bottom: 0; flex: 1"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo +
                                  form.wpsRev +
                                  '-detailClassification' +
                                  index,
                              )
                            "
                          >
                            <GbGasAutocomplete
                              v-model="item.detailClassification"
                              class="aps-electrical-table-autocomplete no-border-textarea"
                              storage-key="aps_electrical_detail_classification_options"
                              field-type="gas"
                              :auto-fill-map="{}"
                              type="textarea"
                              autosize
                              :input-style="apsElectricalCellInputStyle"
                            />
                          </el-form-item>
                        </td>
                        <td class="border-cell">
                          <el-form-item
                            prop="detailDiameter"
                            style="margin-bottom: 0; flex: 1"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-detailDiameter' + index,
                              )
                            "
                          >
                            <GbGasAutocomplete
                              v-model="item.detailDiameter"
                              class="aps-electrical-table-autocomplete no-border-textarea"
                              storage-key="aps_electrical_detail_diameter_options"
                              field-type="gas"
                              :auto-fill-map="{}"
                              type="textarea"
                              autosize
                              :input-style="apsElectricalCellInputStyle"
                            />
                          </el-form-item>
                        </td>
                        <td class="border-cell">
                          <el-form-item
                            prop="detailCurrentType"
                            style="margin-bottom: 0; flex: 1"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-detailCurrentType' + index,
                              )
                            "
                          >
                            <GbGasAutocomplete
                              v-model="item.detailCurrentType"
                              class="aps-electrical-table-autocomplete no-border-textarea"
                              storage-key="aps_electrical_polarity_options"
                              field-type="gas"
                              :auto-fill-map="{}"
                              type="textarea"
                              autosize
                              :input-style="apsElectricalCellInputStyle"
                            />
                          </el-form-item>
                        </td>
                        <td class="border-cell">
                          <el-form-item
                            prop="detailAmpsRange"
                            style="margin-bottom: 0; flex: 1"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-detailAmpsRange' + index,
                              )
                            "
                          >
                            <GbGasAutocomplete
                              v-model="item.detailAmpsRange"
                              class="aps-electrical-table-autocomplete no-border-textarea"
                              storage-key="aps_electrical_amps_options"
                              field-type="gas"
                              :auto-fill-map="{}"
                              type="textarea"
                              autosize
                              :input-style="apsElectricalCellInputStyle"
                            />
                          </el-form-item>
                        </td>
                        <td class="border-cell">
                          <div class="cell-line base-metal-group-fields">
                            <el-form-item
                              prop="detailVoltsRange"
                              style="margin-bottom: 0"
                              @contextmenu="
                                handleRightClick(
                                  $event,
                                  $el,
                                  form.wpsNo +
                                    form.wpsRev +
                                    '-detailVoltsRange' +
                                    index +
                                    '-voltage0',
                                )
                              "
                            >
                              <GbGasAutocomplete
                                v-model="item.voltage0"
                                class="aps-electrical-table-autocomplete no-border-textarea"
                                storage-key="aps_electrical_voltage_options"
                                field-type="gas"
                                :auto-fill-map="{}"
                                :input-style="apsElectricalCellInputStyle"
                              />
                            </el-form-item>
                            <span class="base-metal-group-separator">~</span>
                            <el-form-item
                              prop="detailVoltsRange"
                              style="margin-bottom: 0"
                              @contextmenu="
                                handleRightClick(
                                  $event,
                                  $el,
                                  form.wpsNo +
                                    form.wpsRev +
                                    '-detailVoltsRange' +
                                    index +
                                    '-voltage1',
                                )
                              "
                            >
                              <GbGasAutocomplete
                                v-model="item.voltage1"
                                class="aps-electrical-table-autocomplete no-border-textarea"
                                storage-key="aps_electrical_voltage_options"
                                field-type="gas"
                                :auto-fill-map="{}"
                                :input-style="apsElectricalCellInputStyle"
                              />
                            </el-form-item>
                          </div>
                        </td>
                        <td class="border-cell">
                          <div class="cell-line base-metal-group-fields">
                            <el-form-item
                              prop="detailTravelSpeedRange"
                              style="margin-bottom: 0"
                              @contextmenu="
                                handleRightClick(
                                  $event,
                                  $el,
                                  form.wpsNo +
                                    form.wpsRev +
                                    '-detailTravelSpeedRange' +
                                    index +
                                    '-speed0',
                                )
                              "
                            >
                              <GbGasAutocomplete
                                v-model="item.travelSpeed0"
                                class="aps-electrical-table-autocomplete no-border-textarea"
                                storage-key="aps_electrical_travel_speed_options"
                                field-type="gas"
                                :auto-fill-map="{}"
                                :input-style="apsElectricalCellInputStyle"
                              />
                            </el-form-item>
                            <span class="base-metal-group-separator">~</span>
                            <el-form-item
                              prop="detailTravelSpeedRange"
                              style="margin-bottom: 0"
                              @contextmenu="
                                handleRightClick(
                                  $event,
                                  $el,
                                  form.wpsNo +
                                    form.wpsRev +
                                    '-detailTravelSpeedRange' +
                                    index +
                                    '-speed1',
                                )
                              "
                            >
                              <GbGasAutocomplete
                                v-model="item.travelSpeed1"
                                class="aps-electrical-table-autocomplete no-border-textarea"
                                storage-key="aps_electrical_travel_speed_options"
                                field-type="gas"
                                :auto-fill-map="{}"
                                :input-style="apsElectricalCellInputStyle"
                              />
                            </el-form-item>
                          </div>
                        </td>
                        <td class="border-cell">
                          <el-form-item
                            prop="detailOtherRemark"
                            style="margin-bottom: 0; flex: 1"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-detailOtherRemark' + index,
                              )
                            "
                          >
                            <GbGasAutocomplete
                              v-model="item.detailOtherRemark"
                              class="aps-electrical-table-autocomplete no-border-textarea"
                              storage-key="aps_electrical_other_remark_options"
                              field-type="gas"
                              :auto-fill-map="{}"
                              type="textarea"
                              autosize
                              :input-style="apsElectricalCellInputStyle"
                            />
                          </el-form-item>
                        </td>
                      </tr>
                    </template>
                    <tr class="electrical-footer">
                      <td class="border-cell" colspan="11" style="font-size: 12px">
                        <strong
                          >(Amps and volts, or power or energy range, should be recorded
                          foreach electrode size, position, and thickness, etc.)</strong
                        ><br />（电流、电压和功率或能量范围宜按每种电极尺寸、位置和厚度等分别记录）
                        <div class="electrical-footer-row electrical-footer-row--split">
                          <div class="electrical-footer-row electrical-footer-half">
                            <span class="electrical-footer-label"
                              ><strong>Pulsing Current</strong> 脉冲电流</span
                            >
                            <el-form-item
                              prop="pulsingCurrent"
                              style="margin-bottom: 0; flex: 1"
                              @contextmenu="
                                handleRightClick(
                                  $event,
                                  $el,
                                  form.wpsNo + form.wpsRev + '-pulsingCurrent',
                                )
                              "
                            >
                              <GbGasAutocomplete
                                v-model="form.pulsingCurrent"
                                class="aps-electrical-autocomplete no-border-textarea"
                                storage-key="aps_pulsing_current_options"
                                field-type="gas"
                                :auto-fill-map="{}"
                                type="textarea"
                                autosize
                                :input-style="apsTechniqueInputStyle"
                              />
                            </el-form-item>
                          </div>
                          <div class="electrical-footer-row electrical-footer-half">
                            <span class="electrical-footer-label"
                              ><strong>Heat Input (max.)</strong> 最大热输入</span
                            >
                            <el-form-item
                              prop="heatInputMax"
                              style="margin-bottom: 0; flex: 1"
                              @contextmenu="
                                handleRightClick(
                                  $event,
                                  $el,
                                  form.wpsNo + form.wpsRev + '-heatInputMax',
                                )
                              "
                            >
                              <GbGasAutocomplete
                                v-model="form.heatInputMax"
                                class="aps-electrical-autocomplete no-border-textarea"
                                storage-key="aps_heat_input_max_options"
                                field-type="gas"
                                :auto-fill-map="{}"
                                type="textarea"
                                autosize
                                :input-style="apsTechniqueInputStyle"
                              />
                            </el-form-item>
                          </div>
                        </div>
                        <div class="electrical-footer-row">
                          <span class="electrical-footer-label"
                            ><strong>Tungsten Electrode Size and Type</strong
                            >钨极尺寸和类型</span
                          >
                          <el-form-item
                            prop="TUNGSTEN"
                            style="margin-bottom: 0; flex: 1"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-tungsten',
                              )
                            "
                          >
                            <GbGasAutocomplete
                              v-model="form.tungstenType"
                              class="aps-electrical-autocomplete no-border-textarea"
                              storage-key="aps_tungsten_electrode_size_type_options"
                              field-type="gas"
                              :auto-fill-map="{}"
                              type="textarea"
                              autosize
                              :input-style="apsTechniqueInputStyle"
                            />
                          </el-form-item>
                        </div>
                        <div style="display: flex">
                          <div style="width: 50%"></div>
                          <div style="width: 50%; text-align: left; font-size: 10px">
                            <strong>(Pure Tungsten, 2% Cerium, etc.</strong
                            >纯钨极，2%铈钨，等)
                          </div>
                        </div>
                        <div class="electrical-footer-row">
                          <span class="electrical-footer-label"
                            ><strong>Mode of Metal Transfer for GMAW（FCAW）</strong
                            >金属过渡方式</span
                          >
                          <el-form-item
                            prop="modeOfMetalTransfer"
                            style="margin-bottom: 0; flex: 1"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-modeOfMetalTransfer',
                              )
                            "
                          >
                            <GbGasAutocomplete
                              v-model="form.modeOfMetalTransfer"
                              class="aps-electrical-autocomplete no-border-textarea"
                              storage-key="aps_mode_of_metal_transfer_options"
                              field-type="gas"
                              :auto-fill-map="{}"
                              type="textarea"
                              autosize
                              :input-style="apsTechniqueInputStyle"
                            />
                          </el-form-item>
                        </div>
                        <div style="display: flex">
                          <div style="width: 50%"></div>
                          <div style="width: 50%; text-align: left; font-size: 10px">
                            <strong>(Spray arc, short circuiting arc, etc.</strong
                            >喷射过渡，短路过渡，等)
                          </div>
                        </div>
                        <div class="electrical-footer-row">
                          <span class="electrical-footer-label"
                            ><strong>Electrode Wire feed speed range</strong
                            >送丝速度范围</span
                          >
                          <el-form-item
                            prop="electrodeWireSpeed"
                            style="margin-bottom: 0; flex: 1"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-electrodeWireSpeed',
                              )
                            "
                          >
                            <GbGasAutocomplete
                              v-model="form.electrodeWireSpeed"
                              class="aps-electrical-autocomplete no-border-textarea"
                              storage-key="aps_electrode_wire_feed_speed_options"
                              field-type="gas"
                              :auto-fill-map="{}"
                              type="textarea"
                              autosize
                              :input-style="apsTechniqueInputStyle"
                            />
                          </el-form-item>
                        </div>
                        <div class="electrical-footer-row">
                          <span class="electrical-footer-label"
                            ><strong>Other</strong> 其他</span
                          >
                          <el-form-item
                            prop="otherElectrical"
                            style="margin-bottom: 0; flex: 1"
                            @contextmenu="
                              handleRightClick(
                                $event,
                                $el,
                                form.wpsNo + form.wpsRev + '-otherElectrical',
                              )
                            "
                          >
                            <GbGasAutocomplete
                              v-model="form.otherElectrical"
                              class="aps-electrical-autocomplete no-border-textarea"
                              storage-key="aps_other_electrical_options"
                              field-type="gas"
                              :auto-fill-map="{}"
                              type="textarea"
                              autosize
                              :input-style="apsTechniqueInputStyle"
                            />
                          </el-form-item>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
            <tr>
              <td class="border-cell" colspan="9" style="font-size: 12px">
                <div style="font-weight: bold; font-size: 12px">
                  <strong>TECHNIQUE (QW-410)</strong> 操作技术
                </div>
                <div class="technique-section">
                  <div class="technique-field-row">
                    <strong>String or Weave Bead</strong> 有无摆动
                    <el-form-item
                      prop="stringOrWeave"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick(
                          $event,
                          $el,
                          form.wpsNo + form.wpsRev + '-stringOrWeave',
                        )
                      "
                    >
                      <GbGasAutocomplete
                        v-model="form.stringOrWeave"
                        class="aps-technique-autocomplete no-border-textarea"
                        storage-key="aps_string_or_weave_bead_options"
                        field-type="gas"
                        :auto-fill-map="{}"
                        type="textarea"
                        autosize
                        :input-style="apsTechniqueInputStyle"
                      />
                    </el-form-item>
                  </div>
                  <div class="technique-field-row">
                    <strong>Orifice or Gas Cup Size</strong>喷嘴尺寸
                    <el-form-item
                      prop="orificeSize"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick(
                          $event,
                          $el,
                          form.wpsNo + form.wpsRev + '-orificeSize',
                        )
                      "
                    >
                      <GbGasAutocomplete
                        v-model="form.orificeSize"
                        class="aps-technique-autocomplete no-border-textarea"
                        storage-key="aps_orifice_or_gas_cup_size_options"
                        field-type="gas"
                        :auto-fill-map="{}"
                        type="textarea"
                        autosize
                        :input-style="apsTechniqueInputStyle"
                      />
                    </el-form-item>
                  </div>
                  <div class="technique-field-row">
                    <strong
                      >Initial and Interpass Cleaning (Brushing, Grinding, etc.)</strong
                    >
                    打底或层间清理
                    <el-form-item
                      prop="initialCleaning"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick(
                          $event,
                          $el,
                          form.wpsNo + form.wpsRev + '-initialCleaning',
                        )
                      "
                    >
                      <GbGasAutocomplete
                        v-model="form.initialCleaning"
                        class="aps-technique-autocomplete no-border-textarea"
                        storage-key="aps_initial_interpass_cleaning_options"
                        field-type="gas"
                        :auto-fill-map="{}"
                        type="textarea"
                        autosize
                        :input-style="apsTechniqueInputStyle"
                      />
                    </el-form-item>
                  </div>
                  <div class="technique-field-row">
                    <strong>Method of Back Gouging</strong>背面清理方法
                    <el-form-item
                      prop="backGougingMethod"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick(
                          $event,
                          $el,
                          form.wpsNo + form.wpsRev + '-backGougingMethod',
                        )
                      "
                    >
                      <GbGasAutocomplete
                        v-model="form.backGougingMethod"
                        class="aps-technique-autocomplete no-border-textarea"
                        storage-key="aps_method_of_back_gouging_options"
                        field-type="gas"
                        :auto-fill-map="{}"
                        type="textarea"
                        autosize
                        :input-style="apsTechniqueInputStyle"
                      />
                    </el-form-item>
                  </div>
                  <div class="technique-field-row">
                    <strong>Oscillation</strong>摆动方式
                    <el-form-item
                      prop="oscillation"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick(
                          $event,
                          $el,
                          form.wpsNo + form.wpsRev + '-oscillation',
                        )
                      "
                    >
                      <GbGasAutocomplete
                        v-model="form.oscillation"
                        class="aps-technique-autocomplete no-border-textarea"
                        storage-key="aps_oscillation_options"
                        field-type="gas"
                        :auto-fill-map="{}"
                        type="textarea"
                        autosize
                        :input-style="apsTechniqueInputStyle"
                      />
                    </el-form-item>
                  </div>
                  <div class="technique-field-row">
                    <strong>Contact Tube to Work Distance</strong>导电嘴至工件距离
                    <el-form-item
                      prop="contactTubeToWorkDistance"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick(
                          $event,
                          $el,
                          form.wpsNo + form.wpsRev + '-contactTubeToWorkDistance',
                        )
                      "
                    >
                      <GbGasAutocomplete
                        v-model="form.contactTubeToWorkDistance"
                        class="aps-technique-autocomplete no-border-textarea"
                        storage-key="aps_contact_tube_to_work_distance_options"
                        field-type="gas"
                        :auto-fill-map="{}"
                        type="textarea"
                        autosize
                        :input-style="apsTechniqueInputStyle"
                      />
                    </el-form-item>
                  </div>
                  <div class="technique-field-row">
                    <strong>Multiple or Single Pass (per side)</strong>
                    多道焊或单道焊(每侧)
                    <el-form-item
                      prop="multipleOrSinglePass"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick(
                          $event,
                          $el,
                          form.wpsNo + form.wpsRev + '-multipleOrSinglePass',
                        )
                      "
                    >
                      <GbGasAutocomplete
                        v-model="form.multipleOrSinglePass"
                        class="aps-technique-autocomplete no-border-textarea"
                        storage-key="aps_multiple_or_single_pass_options"
                        field-type="gas"
                        :auto-fill-map="{}"
                        type="textarea"
                        autosize
                        :input-style="apsTechniqueInputStyle"
                      />
                    </el-form-item>
                  </div>
                  <div class="technique-field-row">
                    <strong>Single or Multiple Electrodes</strong>多丝焊或单丝焊
                    <el-form-item
                      prop="singleOrMultipleElectrodes"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick(
                          $event,
                          $el,
                          form.wpsNo + form.wpsRev + '-singleOrMultipleElectrodes',
                        )
                      "
                    >
                      <GbGasAutocomplete
                        v-model="form.singleOrMultipleElectrodes"
                        class="aps-technique-autocomplete no-border-textarea"
                        storage-key="aps_single_or_multiple_electrodes_options"
                        field-type="gas"
                        :auto-fill-map="{}"
                        type="textarea"
                        autosize
                        :input-style="apsTechniqueInputStyle"
                      />
                    </el-form-item>
                  </div>
                  <div class="technique-field-row">
                    <strong>Electrode Spacing</strong> 电极间距
                    <el-form-item
                      prop="electrodeSpacing"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick(
                          $event,
                          $el,
                          form.wpsNo + form.wpsRev + '-electrodeSpacing',
                        )
                      "
                    >
                      <GbGasAutocomplete
                        v-model="form.electrodeSpacing"
                        class="aps-technique-autocomplete no-border-textarea"
                        storage-key="aps_electrode_spacing_options"
                        field-type="gas"
                        :auto-fill-map="{}"
                        type="textarea"
                        autosize
                        :input-style="apsTechniqueInputStyle"
                      />
                    </el-form-item>
                  </div>
                  <div class="technique-field-row">
                    <strong>peening</strong> 有无锤击
                    <el-form-item
                      prop="peening"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick(
                          $event,
                          $el,
                          form.wpsNo + form.wpsRev + '-peening',
                        )
                      "
                    >
                      <GbGasAutocomplete
                        v-model="form.peening"
                        class="aps-technique-autocomplete no-border-textarea"
                        storage-key="aps_peening_options"
                        field-type="gas"
                        :auto-fill-map="{}"
                        type="textarea"
                        autosize
                        :input-style="apsTechniqueInputStyle"
                      />
                    </el-form-item>
                  </div>
                  <div class="technique-field-row" v-if="selectedType === '美标管板焊'">
                    <strong>Tube expansion prior to welding</strong> 焊前胀管
                    <el-form-item
                      prop="tubeWelding"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick(
                          $event,
                          $el,
                          form.wpsNo + form.wpsRev + '-tubeWelding',
                        )
                      "
                    >
                      <GbGasAutocomplete
                        v-model="form.tubeWelding"
                        class="aps-technique-autocomplete no-border-textarea"
                        storage-key="aps_tube_expansion_prior_to_welding_options"
                        field-type="gas"
                        :auto-fill-map="{}"
                        :input-style="apsTechniqueInputStyle"
                      />
                    </el-form-item>
                  </div>
                  <div class="technique-field-row">
                    <strong>Other</strong> 其它
                    <el-form-item
                      prop="otherTechnique"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick(
                          $event,
                          $el,
                          form.wpsNo + form.wpsRev + '-otherTechnique',
                        )
                      "
                    >
                      <GbGasAutocomplete
                        v-model="form.otherTechnique"
                        class="aps-technique-autocomplete no-border-textarea underline-textarea"
                        storage-key="aps_other_technique_options"
                        field-type="gas"
                        :auto-fill-map="{}"
                        type="textarea"
                        autosize
                        :input-style="apsTechniqueInputStyle"
                      />
                    </el-form-item>
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </el-form>
    </div>
  </div>
  <!-- 保存时显示 PDF 生成进度 -->
<!--  <div class="bottom-area">
    <el-button type="primary" @click="handleGeneratePdf">生成pdf</el-button>
  </div>-->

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

<script setup name="aps">

import { computed, nextTick, ref, watch, getCurrentInstance } from "vue"
// 获取当前实例以访问 $message 等属性
const { proxy } = getCurrentInstance()
import {
  createDefaultDataSource,
  normalizeDataSourceRow,
  serializeDataSourceRow,
  withApsArrayDefaults,
  formatWeldingMethodDisplay,
  FILLER_METALS_HEADER_NAME,
  normalizeWeldingMethod,
} from "./formDefaults.js"
const props = defineProps({
  tableData: {
    type: Array,
    default: () => [],
  },
})
// 用于判断表单是否可params编辑
const disabled = ref(false)
// 用于判断展示哪一个模板
const selectedType = ref("美标手工焊")
import { WPS_G02_get, WPS_G03_post, WPS_G15_get } from "@/api/GYHJZC002/index.js"
import { ElLoading, ElMessage, ElMessageBox } from "element-plus"
import html2pdf from "html2pdf.js"
import ProgressBar from "@/components/ProgressBar/index.vue"
import request from "@/utils/request"
import PQR from "../components/pqr.vue"
import GbGasAutocomplete from "@/components/GbGasAutocomplete/index.vue"
import {
  rememberGbGasFields,
  rememberGbGasPair,
} from "@/components/GbGasAutocomplete/useGasLocalStore.js"
import { WPS_G10_get, WPS_G13_get } from "@/api/GYHJZC002/index.js"
const wpsGbRef = ref(null)
const progressBar = ref(null)
const url = import.meta.env.VITE_APP_BASE_API
// 防止用户连续点击保存，重复生成和上传 PDF。
const isSaving = ref(false)
const isGeneratingPdf = ref(false)
const sfaList = ref([])
const gasInputStyle = {
  "--el-input-border-color": "transparent",
  border: "none",
  borderBottom: "1px solid #333",
  borderRadius: 0,
  boxShadow: "none",
}
const form = ref({
  // ==================== 基本信息 ====================
  wpsId: "", // WPS ID
  wpsNo: "", // WPS编号
  wpsRev: "", // 修改号
  wpsType: "", // WPS类型
  type: "", // 自动化程度
  weldingMethod: [], // 焊接方法（多选）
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
  impact: '', // 冲击
  baseMetalPNo1: "", // P-No. 1
  baseMetalGroupNo1: "", // Group No. 1
  baseMetalPNo2: "", // P-No. 2
  baseMetalGroupNo2: "", // Group No. 2
  specificationAndType1: "", // 规范及型号 1
  specificationAndType2: "", // 规范及型号 2
  analysisAndMech1: "", // 化学分析及机械性能 1
  analysisAndMech2: "", // 化学分析及机械性能 2
  baseMetalGroove: "", // 对接焊缝母材厚度范围
  fillet: "", // 角焊缝厚度范围
  maxPassThickness: "", // 最大焊道厚度
  otherBaseMetal: "", // 其他母材

  // FILLER METALS 填充金属 (QW-404)
  fillerMetals: [
    {
      name: "*FILLER METALS (QW-404) 填充金属",
      value1: "",
      value2: "",
      value3: "",
    },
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
      name: "Weld Metal 焊缝金属",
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
      name: "Groove 坡口焊缝",
      value1: "",
      value2: "",
      value3: "",
    },
    {
      name: "Fillet 角焊缝",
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
  weldPositionGroove: "", // 对接焊缝位置
  weldingProgression: "", // 焊接方向
  weldPositionFillet: "", // 角焊缝位置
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
  GAS_REMARK: "",

  // ELECTRICAL CHARACTERISTICS 电特性 (QW-409)
  dataSource: createDefaultDataSource(),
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
  pdfPath: "", // 当前美标 WPS 表单生成并上传后的 PDF 文件路径
  imgPath: "", // 报告单截图上传后的服务器路径
})
const gasRemarkVisible = ref(false)
const gasRemarkInputRef = ref(null)
const showGasRemarkInput = computed(
  () => gasRemarkVisible.value || !!String(form.value.GAS_REMARK ?? "").trim(),
)
const showGasRemarkAdd = computed(() => !showGasRemarkInput.value)

/** PQR 编号展示：遇到逗号另起一行 */
const displayPqrNumber = computed(() => {
  const raw = form.value.pqrNumber
  if (raw == null || raw === "") return []
  return String(raw)
    .split(/[,，;；\n]+/)
    .map(item => item.trim())
    .filter(Boolean)
})

const syncGasRemarkVisible = () => {
  gasRemarkVisible.value = !!String(form.value.GAS_REMARK ?? "").trim()
}
const handleGasRemarkAdd = () => {
  gasRemarkVisible.value = true
  nextTick(() => {
    gasRemarkInputRef.value?.focus?.()
  })
}
watch(
  () => form.value.GAS_REMARK,
  val => {
    if (!String(val ?? "").trim()) {
      gasRemarkVisible.value = false
    }
  },
)
const fillerMetal = ref({
  sfaList: [],
  awsList: [],
  fnoList: [],
  anoList: [],
  sfmList: [],
  fmpfList: [],
  sfmsList: [],
  wmList: [],
  dtList: [],
  grooveList: [],
  filletList: [],
  efList: [],
})
const otherMaterials = ref([])

const apsTechniqueInputStyle = {
  fontSize: "11.5px",
  boxShadow: "none",
  outline: "none",
  borderBottom: "1px solid #000",
  borderRadius: 0,
  "--el-input-border-color": "transparent",
  border: "none",
}

/** 填充金属表格单元格：无下划线，与原 no-border-textarea 一致 */
const apsFillerCellInputStyle = {
  fontSize: "11.5px",
  boxShadow: "none",
  outline: "none",
  border: "none",
  borderBottom: "none",
  borderRadius: 0,
  background: "transparent",
  textAlign: "center",
  padding: "0 2px",
  "--el-input-border-color": "transparent",
  "--el-input-hover-border-color": "transparent",
  "--el-input-focus-border-color": "transparent",
}

/** 填充金属底部 Other / Note：左对齐 + 下划线 */
const apsFillerFooterInputStyle = {
  fontSize: "11.5px",
  boxShadow: "none",
  outline: "none",
  border: "none",
  borderBottom: "1px solid #333",
  borderRadius: 0,
  background: "transparent",
  textAlign: "left",
  padding: "0 2px",
  width: "100%",
  "--el-input-border-color": "transparent",
  "--el-input-hover-border-color": "transparent",
  "--el-input-focus-border-color": "transparent",
}

/** 电特性表格单元格：无下划线，居中 */
const apsElectricalCellInputStyle = {
  fontSize: "11.5px",
  boxShadow: "none",
  outline: "none",
  border: "none",
  borderBottom: "none",
  borderRadius: 0,
  background: "transparent",
  textAlign: "center",
  padding: "0 2px",
  width: "100%",
  "--el-input-border-color": "transparent",
  "--el-input-hover-border-color": "transparent",
  "--el-input-focus-border-color": "transparent",
}

const APS_ELECTRICAL_ROW_FIELD_CONFIGS = [
  { storageKey: "aps_electrical_weld_pass_options", field: "weldPass" },
  {
    storageKey: "aps_electrical_mechanization_options",
    field: "types",
  },
  {
    storageKey: "aps_electrical_detail_classification_options",
    field: "detailClassification",
  },
  { storageKey: "aps_electrical_detail_diameter_options", field: "detailDiameter" },
  { storageKey: "aps_electrical_polarity_options", field: "detailCurrentType" },
  { storageKey: "aps_electrical_amps_options", field: "detailAmpsRange" },
  {
    storageKey: "aps_electrical_voltage_options",
    fields: ["voltage0", "voltage1"],
  },
  {
    storageKey: "aps_electrical_travel_speed_options",
    fields: ["travelSpeed0", "travelSpeed1"],
  },
  { storageKey: "aps_electrical_other_remark_options", field: "detailOtherRemark" },
]

const APS_TECHNIQUE_FIELD_CONFIGS = [
  { storageKey: "aps_string_or_weave_bead_options", gasField: "stringOrWeave" },
  { storageKey: "aps_orifice_or_gas_cup_size_options", gasField: "orificeSize" },
  {
    storageKey: "aps_initial_interpass_cleaning_options",
    gasField: "initialCleaning",
  },
  {
    storageKey: "aps_method_of_back_gouging_options",
    gasField: "backGougingMethod",
  },
  { storageKey: "aps_oscillation_options", gasField: "oscillation" },
  {
    storageKey: "aps_contact_tube_to_work_distance_options",
    gasField: "contactTubeToWorkDistance",
  },
  {
    storageKey: "aps_multiple_or_single_pass_options",
    gasField: "multipleOrSinglePass",
  },
  {
    storageKey: "aps_single_or_multiple_electrodes_options",
    gasField: "singleOrMultipleElectrodes",
  },
  { storageKey: "aps_electrode_spacing_options", gasField: "electrodeSpacing" },
  { storageKey: "aps_peening_options", gasField: "peening" },
  {
    storageKey: "aps_tube_expansion_prior_to_welding_options",
    gasField: "tubeWelding",
  },
  { storageKey: "aps_other_technique_options", gasField: "otherTechnique" },
  { storageKey: "aps_pulsing_current_options", gasField: "pulsingCurrent" },
  { storageKey: "aps_heat_input_max_options", gasField: "heatInputMax" },
  {
    storageKey: "aps_tungsten_electrode_size_type_options",
    gasField: "tungstenType",
  },
  {
    storageKey: "aps_mode_of_metal_transfer_options",
    gasField: "modeOfMetalTransfer",
  },
  {
    storageKey: "aps_electrode_wire_feed_speed_options",
    gasField: "electrodeWireSpeed",
  },
  { storageKey: "aps_other_electrical_options", gasField: "otherElectrical" },
  { storageKey: "aps_joint_design_options", gasField: "jointDesign" },
  { storageKey: "aps_root_spacing_options", gasField: "rootOpening" },
  { storageKey: "aps_base_metal_groove_options", gasField: "baseMetalGroove" },
  { storageKey: "aps_base_metal_fillet_options", gasField: "fillet" },
  { storageKey: "aps_filler_other_options", gasField: "otherBaseMetalRemark" },
  { storageKey: "aps_filler_note_options", gasField: "remark" },
  { storageKey: "aps_positions_groove_options", gasField: "weldPositionGroove" },
  { storageKey: "aps_positions_fillet_options", gasField: "weldPositionFillet" },
  { storageKey: "aps_positions_other_options", gasField: "otherPosition" },
  { storageKey: "aps_pwht_temp_range_options", gasField: "pwhtTempRange" },
  { storageKey: "aps_pwht_time_range_options", gasField: "pwhtTimeRange" },
  { storageKey: "aps_pwht_other_options", gasField: "otherPwht" },
  { storageKey: "aps_preheat_temp_min_options", gasField: "preheatTempMin" },
  {
    storageKey: "aps_preheat_interpass_temp_max_options",
    gasField: "interpassTempMax",
  },
  {
    storageKey: "aps_preheat_maintenance_options",
    gasField: "preheatMaintenanceMethod",
  },
  { storageKey: "aps_preheat_other_options", gasField: "otherPreheat" },

{ storageKey: "aps_other_base_metal_options", gasField: "otherBaseMetal" },

]

const APS_GAS_FIELD_CONFIGS = [
  {
    storageKey: "aps_shielding_gas_options",
    gasField: "shieldingGas",
    mixtureField: "shieldingMixture",
  },
  {
    storageKey: "aps_shielding_gas_options",
    gasField: "shieldingGas2",
    mixtureField: "shieldingMixture2",
  },
  {
    storageKey: "aps_trailing_gas_options",
    gasField: "trailingGas",
    mixtureField: "trailingMixture",
  },
  {
    storageKey: "aps_backing_gas_options",
    gasField: "backingGas",
    mixtureField: "backingMixture",
  },
  {
    storageKey: "aps_other_gas_options",
    gasField: "otherGas",
    mixtureField: "otherMixture",
  },
]

const APS_FILLER_STORAGE_KEY_MAP = {
  "Spec. No. (SFA)": "aps_filler_sfa_options",
  "AWS No. (Class)": "aps_filler_aws_options",
  "F-No.": "aps_filler_fno_options",
  "A-No.": "aps_filler_ano_options",
  "Size of Filler Metals 填充金属尺寸": "aps_filler_size_options",
  "Filler Metal Product Form 填充金属产品形式": "aps_filler_product_form_options",
  "Supplemental Filler Metal 附加填充金属": "aps_filler_supplemental_options",
  "Weld Metal 焊缝金属": "aps_filler_weld_metal_options",
  "Deposited Thickness 熔敷厚度": "aps_filler_deposited_thickness_options",
  "Groove 坡口焊缝": "aps_filler_groove_options",
  "Fillet 角焊缝": "aps_filler_fillet_options",
  "Electrode-Flux (Class) 焊丝-焊剂（分类号）": "aps_filler_electrode_flux_options",
  "Flux Type 焊剂类型": "aps_filler_flux_type_options",
  "Flux Trade Name 焊剂商标名称": "aps_filler_flux_trade_name_options",
  "Consumable Insert 可熔化嵌条": "aps_filler_consumable_insert_options",
}

const FILLER_WELD_METAL_LABEL_NAME = "Weld Metal 焊缝金属"
const FILLER_DEPOSITED_THICKNESS_LABEL_NAME = "Deposited Thickness 熔敷厚度"
const FILLER_GROOVE_ROW_NAME = "Groove 坡口焊缝"
const FILLER_FILLET_ROW_NAME = "Fillet 角焊缝"

function isFillerWeldMetalGroupedRow(name = "") {
  return [
    FILLER_DEPOSITED_THICKNESS_LABEL_NAME,
    FILLER_GROOVE_ROW_NAME,
    FILLER_FILLET_ROW_NAME,
  ].includes(String(name ?? "").trim())
}

function getFillerMetalRowByName(name = "") {
  return form.value.fillerMetals?.find(item => item?.name === name) || null
}

function getFillerMetalRowIndex(name = "") {
  return form.value.fillerMetals?.findIndex(item => item?.name === name) ?? -1
}

const fillerGrooveRow = computed(() => getFillerMetalRowByName(FILLER_GROOVE_ROW_NAME))
const fillerFilletRow = computed(() => getFillerMetalRowByName(FILLER_FILLET_ROW_NAME))
const fillerGrooveRowIndex = computed(() => getFillerMetalRowIndex(FILLER_GROOVE_ROW_NAME))
const fillerFilletRowIndex = computed(() => getFillerMetalRowIndex(FILLER_FILLET_ROW_NAME))
const fillerGrooveValueKeys = computed(() => getFillerRowValueKeys(fillerGrooveRow.value))

const getApsFillerStorageKey = rowName => {
  const name = String(rowName ?? "").trim()
  if (APS_FILLER_STORAGE_KEY_MAP[name]) return APS_FILLER_STORAGE_KEY_MAP[name]
  return `aps_filler_${name.replace(/[^\w\u4e00-\u9fa5]+/g, "_").toLowerCase()}_options`
}

const getFillerRowValueKeys = item =>
  Object.keys(item || {})
    .filter(key => /^value\d+$/.test(key))
    .sort((a, b) => Number(a.slice(5)) - Number(b.slice(5)))

const fillerHeaderWeldingOptions = computed(() =>
  normalizeWeldingMethod(form.value?.weldingMethod),
)

const buildWeldingMethodListAll = () => {
  const processRow = form.value.fillerMetals?.[0]
  if (!processRow) return []
  const awsRow = form.value.fillerMetals.find(item => item.name === "AWS No. (Class)")
  const sizeRow = form.value.fillerMetals.find(
    item => item.name === "Size of Filler Metals 填充金属尺寸",
  )
  const tempList = []
  for (let i = 1; i <= 10; i++) {
    const key = `value${i}`
    const name = processRow[key]?.trim()
    if (!name || name.startsWith("N/A")) continue

    tempList.push({
      name,
      detailClassification: awsRow?.[key]?.trim() || null,
      detailDiameter: sizeRow?.[key]?.trim() || null,
    })
  }

  const map = {}
  for (const item of tempList) {
    const key = item.name
    if (!map[key]) {
      map[key] = item
    } else {
      const hasData = item.detailClassification || item.detailDiameter
      const oldHasData = map[key].detailClassification || map[key].detailDiameter
      if (hasData && !oldHasData) {
        map[key] = item
      }
    }
  }

  return Object.values(map)
}

const electricalWeldingProcessOptions = computed(() =>
  buildWeldingMethodListAll().map(item => item.name),
)

const seedElectricalAutocompleteOptions = async () => {
  try {
    const res = await WPS_G10_get({ wpsType: "美标" })
    if (res?.code !== 200) return
    ;[
      { apiKey: "焊层/焊道", storageKey: "aps_electrical_weld_pass_options" },
      { apiKey: "机动化程度", storageKey: "aps_electrical_mechanization_options" },
      { apiKey: "极性", storageKey: "aps_electrical_polarity_options" },
      { apiKey: "电流", storageKey: "aps_electrical_amps_options" },
    ].forEach(({ apiKey, storageKey }) => {
      ;(res.data?.[apiKey] || []).forEach(opt => rememberGbGasPair(storageKey, opt))
    })
  } catch {
    // ignore seed failures
  }
}

const rememberApsLocalOptionsFromForm = () => {
  APS_TECHNIQUE_FIELD_CONFIGS.forEach(({ storageKey, gasField }) => {
    rememberGbGasPair(storageKey, form.value?.[gasField])
  })
  rememberGbGasFields(form.value, APS_GAS_FIELD_CONFIGS)
  ;(form.value?.fillerMetals || []).forEach(row => {
    if (row?.name === FILLER_METALS_HEADER_NAME) return
    if (
      row?.name === FILLER_WELD_METAL_LABEL_NAME ||
      row?.name === FILLER_DEPOSITED_THICKNESS_LABEL_NAME
    ) {
      return
    }
    const storageKey = getApsFillerStorageKey(row?.name)
    ;["value1", "value2", "value3", "value4", "value5"].forEach(valueKey => {
      if (valueKey in (row || {})) {
        rememberGbGasPair(storageKey, row[valueKey])
      }
    })
  })
  ;(form.value?.dataSource || []).forEach(row => {
    APS_ELECTRICAL_ROW_FIELD_CONFIGS.forEach(config => {
      if (config.fields) {
        config.fields.forEach(field => rememberGbGasPair(config.storageKey, row[field]))
      } else {
        rememberGbGasPair(config.storageKey, row[config.field])
      }
    })
  })
}
const weldingMethodList = ref([])
const getWpsNoRev = item => {
  const wpsNo = String(item?.wpsNo ?? "").trim()
  const wpsRev = String(
    item?.wpsRev ?? item?.versionNo ?? item?.revisionNo ?? item?.version ?? "",
  ).trim()

  return wpsRev ? `${wpsNo}/${wpsRev}` : wpsNo
}

const queryWpsNoSuggestions = (queryString, cb) => {
  const keyword = String(queryString ?? "")
    .trim()
    .toLowerCase()
  const suggestions = props.tableData
    .map(item => ({
      // value: getWpsNoRev(item),
      value: item.wpsNo,
      wpsId: item?.wpsId ?? item?.WPSId ?? item?.id,
    }))
    .filter(
      item => item.value && (!keyword || item.value.toLowerCase().includes(keyword)),
    )

  cb(suggestions)
}

const handleWpsNoSelect = async selectedItem => {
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
  jdImgPath.value = copiedForm.jdImgPath || null
  form.value = withApsArrayDefaults({
    ...copiedForm,
    wpsType: selectedType.value,
  })
}
const rules = ref({})

/**-----------------------------------上传简图部分代码------------------------------------------------ */
const jdImgPath = ref(null)
const fileInput = ref(null)

// 图片右键菜单相关
const contextMenuVisible = ref(false)
const contextMenuPosition = ref({ x: 0, y: 0 })
const currentImageType = ref("") // 'jd'

const triggerUpload = () => {
  if (disabled.value) {
    return
  }
  fileInput.value?.click()
}

const handleImageUpload = event => {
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

const createElectricalRow = () =>
  normalizeDataSourceRow({
    weldPass: "",
    detailProcess: "",
    types: "",
    detailClassification: "",
    detailDiameter: "Φ",
    detailCurrentType: "",
    detailAmpsRange: "",
    detailVoltsRange: "",
    detailTravelSpeedRange: "",
    detailOtherRemark: "",
  })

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
    jdImgPath.value = formValue.jdImgPath || null
    form.value = withApsArrayDefaults(formValue)
    rememberApsLocalOptionsFromForm()
    seedElectricalAutocompleteOptions()
  } else {
    jdImgPath.value = null
    form.value = {
      // ==================== 基本信息 ====================
      wpsId: "", // WPS ID
      wpsNo: "", // WPS编号
      wpsRev: "", // 修改号
      wpsType: selectedType.value, // WPS类型
      type: "", // 自动化程度
      weldingMethod: [], // 焊接方法（多选）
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
      impact: "", // 冲击
      baseMetalPNo1: "", // P-No. 1
      baseMetalGroupNo1: "", // Group No. 1
      baseMetalPNo2: "", // P-No. 2
      baseMetalGroupNo2: "", // Group No. 2
      specificationAndType1: "", // 规范及型号 1
      specificationAndType2: "", // 规范及型号 2
      analysisAndMech1: "", // 化学分析及机械性能 1
      analysisAndMech2: "", // 化学分析及机械性能 2
      baseMetalGroove: "", // 对接焊缝母材厚度范围
      fillet: "", // 角焊缝厚度范围
      maxPassThickness: "", // 最大焊道厚度
      otherBaseMetal: "", // 其他母材

      // FILLER METALS 填充金属 (QW-404)
      fillerMetals: [
        {
          name: "*FILLER METALS (QW-404) 填充金属",
          value1: "",
          value2: "",
          value3: "",
        },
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
          name: "Weld Metal 焊缝金属",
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
          name: "Groove 坡口焊缝",
          value1: "",
          value2: "",
          value3: "",
        },
        {
          name: "Fillet 角焊缝",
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
      weldPositionGroove: "", // 对接焊缝位置
      weldingProgression: "", // 焊接方向
      weldPositionFillet: "", // 角焊缝位置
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
      GAS_REMARK: "",

      // ELECTRICAL CHARACTERISTICS 电特性 (QW-409)
      dataSource: createDefaultDataSource(),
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
      pdfPath: "", // 当前美标 WPS 表单生成并上传后的 PDF 文件路径
  imgPath: "", // 报告单截图上传后的服务器路径
    }
  }

  syncGasRemarkVisible()
  disabled.value = !editble
}
const emits = defineEmits(["savafun"])
/**
 * 供父组件调用：校验表单，生成报告图片并保存美标 WPS 数据（PDF 仍单独生成）。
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
    console.error("美标WPS保存失败:", error)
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

  const timerLabel = `ASME WPS PDF生成上传耗时(${wpsId})`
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
    console.error("美标WPS生成PDF失败:", error)
    ElMessage.error(error?.message || "PDF生成失败")
    return false
  } finally {
    loadingInstance.close()
    console.timeEnd(timerLabel)
    isGeneratingPdf.value = false
  }
}

const APS_CAPTURE_HTML2CANVAS = {
  scale: 1.5,
  useCORS: true,
  allowTaint: false,
  backgroundColor: "#ffffff",
  logging: false,
}

/**
 * 克隆并挂载美标 WPS 报告 DOM（保存截图 / 生成 PDF 共用）。
 */
const mountApsReportExportClone = async () => {
  const origin = document.getElementById("wps-area")
  if (!origin) {
    throw new Error("未找到美标WPS表单，保存已中止")
  }

  const clone = prepareApsPrintContent(origin)
  const renderHost = document.createElement("div")
  renderHost.style.cssText =
    "position:fixed;left:-100000px;top:0;width:200mm;background:#fff;z-index:-1;"
  const styleEl = document.createElement("style")
  styleEl.textContent = APS_PRINT_STYLES
  renderHost.appendChild(styleEl)
  document.querySelectorAll("style").forEach(style => {
    const text = style.textContent || ""
    if (shouldSkipApsPrintStyleSheet(text)) return
    const cloneStyle = document.createElement("style")
    cloneStyle.textContent = text
    renderHost.appendChild(cloneStyle)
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

  fitPrintPagesToPaper(document)

  clone.querySelectorAll("table").forEach(table => {
    table.style.width = "100%"
    table.style.tableLayout = "fixed"
  })

  return {
    clone,
    cleanup: () => renderHost.remove(),
  }
}

/**
 * 将美标 WPS 报告截图为 PNG Blob。
 */
const captureReportBlob = async () => {
  let cleanup = null
  try {
    const mounted = await mountApsReportExportClone()
    cleanup = mounted.cleanup
    const { clone } = mounted

    const worker = html2pdf()
      .set({
        margin: 0,
        image: { type: "jpeg", quality: 0.92 },
        html2canvas: {
          ...APS_CAPTURE_HTML2CANVAS,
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
 * 将当前美标 WPS 表单生成 A4 竖向 PDF 文件。
 */
const createPdfFile = async () => {
  let cleanup = null
  try {
    const mounted = await mountApsReportExportClone()
    cleanup = mounted.cleanup
    const { clone } = mounted

    const rawName = form.value.wpsNo || `ASME-WPS-${Date.now()}`
    const fileName = `${String(rawName).replace(/[\\/:*?"<>|]/g, "_")}.pdf`
    const pdfBlob = await html2pdf()
      .set({
        margin: [3, 3, 3, 3],
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: {
          ...APS_CAPTURE_HTML2CANVAS,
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
    console.error("美标WPS PDF生成失败:", error)
    throw new Error(`PDF生成失败，保存已中止：${error?.message || "未知错误"}`)
  } finally {
    cleanup?.()
  }
}

/**
 * 按 FileUpload 组件的上传协议上传 PDF，并返回服务器文件路径。
 * @param {File} pdfFile 当前美标 WPS 生成的 PDF 文件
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
    console.error("美标WPS PDF上传失败:", error)
    throw new Error(`PDF上传失败，保存已中止：${error?.message || "未知错误"}`)
  }
}

/**
 * 将美标 WPS 数据提交到保存接口，PDF 路径由生成 PDF 按钮通过 WPS_G15_get 单独保存。
 */
const sava = async () => {
  // rememberApsLocalOptionsFromForm()

  // const blob = await captureReportBlob()
  // const imgPath = await uploadImageBlob(blob)

  const { pdfPath: _pdfPath, ...formData } = form.value
  const data = {
    ...formData,
    jdImgPath: jdImgPath.value,
    dataSource: form.value.dataSource.map(serializeDataSourceRow),
    // imgPath,
  }
  console.log("转换后的数据", data)

  const res = await WPS_G03_post(data)
  if (res.code !== 200) {
    throw new Error(res.msg || "美标WPS保存失败")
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



// 上传报告截图到服务器，返回相对路径（供 imgPath 提交）
const uploadImageBlob = async blob => {
  const rawName =
    form.value.wpsNo || form.value.wpsRev || `ASME-WPS-${Date.now()}`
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


/** A4 可打印区域：297mm - 上下各 3mm */
const APS_PRINT_PAGE_HEIGHT_MM = 291
/** 居中布局下，内容目标占可打印高度的比例（越大上下边距越小） */
const APS_PRINT_PAGE_FILL_RATIO = 0.97
/** 内容偏少时允许放大的上限，避免边距过大 */
const APS_PRINT_MAX_ZOOM = 1.1
/** A4 竖向可打印高度 px，预留少量余量 */
const APS_PRINTABLE_HEIGHT_PX = ((APS_PRINT_PAGE_HEIGHT_MM - 2) * 96) / 25.4
const captureArea = ref(null)
const measurePrintFrameHeight = frame => {
  if (!frame) return 0
  return Math.max(
    frame.getBoundingClientRect().height,
    frame.offsetHeight,
    frame.scrollHeight,
  )
}

const getPrintPageHeightPx = pageEl =>
  pageEl?.getBoundingClientRect?.().height > 0
    ? pageEl.getBoundingClientRect().height
    : APS_PRINTABLE_HEIGHT_PX
/**
 * 美标 WPS 打印样式（A4 竖向）
 */
const APS_PRINT_STYLES = `
*, *::before, *::after { box-sizing: border-box;font-size:10px !important }
@page { size: A4 portrait; margin: 3mm 5mm; }
.image-delete-btn { display: none;}
span{font-size:10px !important}
.el-input.el-input--default span {
    height: 12px;
    line-height: 12px;
    border-bottom:1px solid black;
}
.technique-field-row .el-form-item__content span {
    border-bottom: 1px solid black;
}
body { margin: 0; padding: 0; background: #fff; font-family: Arial, SimSun, "宋体", sans-serif; color: #000; font-size: 10px; }
// .print-wrapper { width: 100%; display: flex; flex-direction: column; align-items: center; justify-content: flex-start; overflow: visible; box-sizing: border-box; }
.print-content { width: 100%; max-width: 200mm; margin: 0 auto; box-sizing: border-box; }
.wps-area { width: 100%; max-width: 200mm; background: #fff; padding: 0; box-shadow: none; overflow: visible; margin: 0 auto; box-sizing: border-box; }
.wps-area > div { width: 100%; max-width: 100%; box-sizing: border-box; }
.wps-table { border-collapse: collapse; width: 100%; max-width: 100%; table-layout: fixed; box-sizing: border-box; }
.wps-table .border-cell { border: none; border-left: 1px solid #000; border-right: 1px solid #000; border-bottom: 1px solid #000; padding: 2px 4px; vertical-align: middle; word-break: break-word; overflow-wrap: anywhere; max-width: 100%; box-sizing: border-box; }
.wps-table tbody > tr:first-child > .border-cell { border-top: 1px solid #000; }
.wps-table .inner-table { width: 100%; border: none; border-collapse: collapse; }
.wps-table .inner-cell { border: none; padding: 0; }
.gas-remark-area .inner-table td { border: none !important; padding: 0; vertical-align: top; }
.gas-remark-area .gas-inner-table tbody tr { height: auto !important; }
.gas-remark-area .gas-inner-table tbody td { vertical-align: top !important; height: auto !important; overflow: visible !important; }
.gas-remark-area .gas-inner-table tbody td .el-form-item__content { display: flex !important; align-items: center !important; justify-content: center !important; width: 100% !important; min-width: 0 !important; }
.gas-remark-area .print-field { display: block !important; width: 100% !important; text-align: center !important; border-bottom: 1px solid #333 !important; min-height: 12px !important; line-height: 12px !important; box-sizing: border-box !important; color: #000 !important; -webkit-text-fill-color: #000 !important; background: transparent !important; visibility: visible !important; opacity: 1 !important; }
.gas-remark-area .print-field.gas-flow-rate-print { display: block !important; width: 100% !important; text-align: center !important; border-bottom: 1px solid #333 !important; min-height: 12px !important; line-height: 12px !important; color: #000 !important; -webkit-text-fill-color: #000 !important; background: transparent !important; visibility: visible !important; opacity: 1 !important; }
.gas-remark-area .print-field.gas-flow-rate-print.empty { min-height: 12px !important; border-bottom: 1px solid #333 !important; }
.gas-remark-area .print-field.gas-flow-rate-print.empty::after { content: none !important; }
.gas-remark-area .print-field.empty::after { content: "\\00a0\\00a0\\00a0\\00a0\\00a0\\00a0\\00a0\\00a0" !important; }
.gas-remark-area .flow-rate-wrap { display: flex !important; align-items: center !important; justify-content: center !important; width: 100% !important; min-width: 0 !important; gap: 4px !important; min-height: 12px !important; border-bottom: 1px solid #333 !important; box-sizing: border-box !important; }
.gas-remark-area .flow-rate-wrap .print-field { flex: 1 1 auto !important; min-width: 0 !important; width: auto !important; display: inline-block !important; text-align: center !important; border-bottom: none !important; line-height: 12px !important; vertical-align: bottom !important; }
.gas-remark-area .flow-rate-wrap .print-field.flex-fill { width: auto !important; display: inline-block !important; flex: 1 1 auto !important; }
.gas-remark-area .flow-rate-wrap .print-field.empty::after { content: none !important; }
.gas-remark-area .flow-rate-append { color: #000 !important; font-size: 10px !important; white-space: nowrap !important; flex: 0 0 auto !important; line-height: 12px !important; }
.gas-remark-area .el-autocomplete { border: none !important; border-bottom: none !important; box-shadow: none !important; }
.gas-remark-area .el-autocomplete .el-input { border: none !important; border-bottom: none !important; }
.gas-remark-area .el-autocomplete .el-input__wrapper { box-shadow: none !important; border: none !important; border-radius: 0 !important; background: transparent !important; }
.gas-remark-area tbody .no-border-textarea.el-textarea { border: none !important; box-shadow: none !important; }
.gas-remark-area tbody .no-border-textarea .el-textarea__inner { border: none !important; box-shadow: none !important; border-radius: 0 !important; background: transparent !important; }
.wps-table .title-text { font-family: Arial, sans-serif; font-size: 14px; font-weight: bold; text-align: center; line-height: 1.4; }
.wps-table .company-info { display: flex !important; align-items: center !important; flex-wrap: wrap !important; width: 100%; font-size: 10px; line-height: 12px; gap: 2px; }
.company-info .el-form-item { width: auto !important; flex: 0 0 auto !important; display: inline-flex !important; margin-bottom: 0 !important; align-items: center !important; }
.company-info .el-form-item__content { width: auto !important; flex: 0 0 auto !important; display: inline-flex !important; align-items: center !important; margin-left: 0 !important; line-height: 12px !important; }
.company-info .el-input { width: auto !important; display: inline-flex !important; vertical-align: bottom !important; }
.company-info .el-input__wrapper { width: auto !important;  box-shadow: none !important; background: transparent !important; padding: 0 2px !important; }
.company-info .el-input__inner { width: auto !important; text-align: center !important; padding: 0 !important; height: 12px !important; line-height: 12px !important; }
.company-info.type-wrap-row { align-items: flex-start !important; flex-wrap: nowrap !important; }
.company-info.type-wrap-row .label { flex: 0 0 auto; white-space: nowrap; line-height: 18px; }
.company-info.type-wrap-row .el-form-item { flex: 1 1 auto !important; min-width: 0 !important; width: auto !important; }
.company-info.type-wrap-row .el-form-item__content { flex: 1 1 auto !important; width: 100% !important; min-width: 0 !important; display: block !important; }
.company-info .type-wrap-input.el-textarea { width: 95% !important; background: transparent !important; border: none !important; border-bottom: 1px solid #333 !important; border-radius: 0 !important; box-shadow: none !important; }
.company-info .type-wrap-input .el-textarea__inner { min-height: 18px !important; padding: 0 2px !important; border: none !important; border-radius: 0 !important; box-shadow: none !important; background: transparent !important; text-align: center !important; font-size: 12px !important; line-height: 18px !important; resize: none !important; overflow: hidden !important; white-space: pre-line !important; color: #000 !important; }
.header-signature-field, .header-date-field { flex: 1 1 0 !important; min-width: 0 !important; }
.header-signature-field .print-field, .header-date-field .print-field { display: block !important; flex: 1 1 auto !important; width: 100% !important; min-width: 0 !important; min-height: 12px !important; line-height: 12px !important; border-bottom: 1px solid #333 !important; box-sizing: border-box !important; }
.wps-no-row { flex-wrap: nowrap !important; align-items: baseline !important; }
.wps-no-row .label { white-space: nowrap !important; flex-shrink: 0 !important; }
.wps-no-row .wps-no-field { flex: 1 1 auto !important; min-width: 0 !important; width: auto !important; }
.wps-no-row .wps-no-field .el-form-item__content { flex: 1 1 auto !important; min-width: 0 !important; width: auto !important; }
.wps-no-row .print-field { display: inline-block !important; flex: 1 1 auto !important; min-width: 60px !important; width: auto !important; border: none !important; border-bottom: 1px solid #333 !important; box-shadow: none !important; outline: none !important; background: transparent !important; vertical-align: bottom !important; text-align: center !important; }
.pqr-no-cell { width: 50% !important; vertical-align: top !important; }
.pqr-no-row { flex-wrap: nowrap !important; align-items: baseline !important; width: 100% !important; }
.pqr-no-row .label { flex: 0 0 auto !important; width: auto !important; white-space: nowrap !important; }
.pqr-no-field { flex: 1 1 auto !important; min-width: 0 !important; width: auto !important; max-width: none !important; margin-bottom: 0 !important; display: flex !important; align-items: stretch !important; }
.pqr-no-field .el-form-item__content { flex: 1 1 auto !important; width: 100% !important; max-width: none !important; min-width: 0 !important; display: block !important; line-height: 1.4 !important; align-items: stretch !important; }
.pqr-no-value { display: block !important; width: 100% !important; max-width: none !important; min-width: 0 !important; box-sizing: border-box !important; text-align: center !important; border-bottom: 1px solid #000 !important; }
.wps-area--print input:not([type='hidden']),
.wps-area--print textarea,
.wps-area--print .print-field,
.wps-area--print .print-table-value,
.wps-area--print .print-filler-value { text-align: center !important; }
.wps-no-row .el-autocomplete,
.wps-no-row .el-input,
.wps-no-row .el-input__wrapper { border: none !important; box-shadow: none !important; border-bottom: none !important; }
.base-metals-section .company-info { align-items: baseline !important; row-gap: 4px; flex-wrap: wrap !important; overflow: visible !important; }
.base-metals-section .company-info.base-metal-field-row { row-gap: 2px !important; align-items: baseline !important; flex-wrap: wrap !important; width: 100% !important; overflow: visible !important; }
.base-metals-section .company-info > strong,
.base-metals-section .company-info > span { flex-shrink: 0; white-space: normal; word-break: break-word; overflow-wrap: anywhere; line-height: 1.35; }
.base-metals-section .base-metal-field-row .el-form-item { flex: 0 0 auto !important; width: auto !important; min-width: 0 !important; max-width: none !important; margin-bottom: 0 !important; overflow: visible !important; display: inline-flex !important; align-items: baseline !important; }
.base-metals-section .base-metal-field-row .el-form-item__content { flex: 0 0 auto !important; width: auto !important; min-width: 0 !important; max-width: none !important; display: inline-flex !important; overflow: visible !important; margin-left: 0 !important; line-height: 1.35 !important; }
.base-metals-section .print-field.base-metal-print-field { display: inline-block !important; flex: 0 0 auto !important; flex-shrink: 0 !important; width: max-content !important; min-width: 48px !important; max-width: none !important; white-space: nowrap !important; word-break: normal !important; overflow-wrap: normal !important; overflow: visible !important; text-align: center !important; line-height: 1.35 !important; box-sizing: border-box !important; border-bottom: 1px solid #333 !important; vertical-align: baseline !important; height: auto !important; padding: 0 6px !important; }
.base-metals-section .company-info:not(.base-metal-field-row) .el-form-item { flex: 0 0 auto !important; flex-shrink: 0 !important; min-width: auto !important; max-width: none !important; overflow: visible !important; }
.base-metals-section .company-info:not(.base-metal-field-row) .el-form-item__content { flex: 0 0 auto !important; flex-shrink: 0 !important; min-width: auto !important; max-width: none !important; overflow: visible !important; display: inline-flex !important; }
.base-metals-section .aps-base-metal-autocomplete {
  display: inline-block !important;
  vertical-align: baseline !important;
  min-width: 48px !important;
}
.base-metals-section .aps-base-metal-autocomplete .el-textarea {
  border: none !important;
  box-shadow: none !important;
}
.base-metals-section .aps-base-metal-autocomplete .el-textarea__inner {
  font-size: 11.5px !important;
  box-shadow: none !important;
  outline: none !important;
  border: none !important;
  border-bottom: 1px solid #333 !important;
  border-radius: 0 !important;
  background: transparent !important;
  padding: 0 2px !important;
  line-height: 1.2 !important;
  text-align: center !important;
  min-height: 16px !important;
}
.base-metals-section .base-metal-other-row { display: flex !important; flex-wrap: nowrap !important; align-items: flex-start !important; width: 100% !important; gap: 6px !important; margin-top: 2px !important; overflow: visible !important; }
.base-metals-section .base-metal-other-label { flex: 0 0 auto !important; white-space: nowrap !important; line-height: 1.35 !important; padding-top: 1px !important; }
.base-metals-section .base-metal-other-input { flex: 1 1 auto !important; min-width: 0 !important; width: auto !important; max-width: none !important; margin-bottom: 0 !important; display: block !important; overflow: visible !important; }
.base-metals-section .base-metal-other-input .el-form-item__content { display: block !important; width: 100% !important; min-width: 0 !important; margin-left: 0 !important; line-height: 1.35 !important; overflow: visible !important; }
.base-metals-section .aps-other-base-metal-autocomplete { width: 100% !important; max-width: 600px !important; display: block !important; flex: 1 1 auto !important; min-width: 0 !important; }
.base-metals-section .aps-other-base-metal-autocomplete .el-textarea { border: none !important; box-shadow: none !important; background: transparent !important; width: 100% !important; }
.base-metals-section .aps-other-base-metal-autocomplete .el-textarea__inner {
  font-size: 11.5px !important;
  box-shadow: none !important;
  outline: none !important;
  border: none !important;
  border-bottom: 1px solid #333 !important;
  border-radius: 0 !important;
  background: transparent !important;
  padding: 0 2px 1px !important;
  line-height: 1.35 !important;
  text-align: left !important;
  min-height: 16px !important;
  width: 100% !important;
  resize: none !important;
}
.base-metals-section .aps-other-base-metal-autocomplete .el-textarea__inner:focus {
  box-shadow: none !important;
  border-bottom: 1px solid #333 !important;
}
.base-metals-section > tr,
.base-metals-section,
.base-metals-section.border-cell { overflow: visible !important; height: auto !important; }
.el-form-item { margin-bottom: 0 !important; display: flex; align-items: center; }
.el-form-item__label { display: none !important; }
.el-form-item__content { font-size:10px !important; margin-left: 0 !important; flex: 1; display: flex; align-items: center; flex-wrap: wrap; line-height: 12px; min-width: 0; }
.wps-table .company-info .label { white-space: nowrap; flex-shrink: 0; line-height: 12px; }
.wps-table .company-info .company-name { flex: 1; border-bottom: 1px solid #000; white-space: nowrap; line-height: 12px; }
.wps-header-pqr-row td { vertical-align: top !important; }
.wps-table .company-info.pqr-no-row { align-items: baseline !important; row-gap: 0 !important; width: 100% !important; flex-wrap: nowrap !important; }
.pqr-no-row .label { flex: 0 0 auto !important; width: auto !important; line-height: 1.4 !important; white-space: nowrap !important; }
.pqr-no-field { flex: 1 1 auto !important; min-width: 0 !important; width: auto !important; max-width: none !important; margin-bottom: 0 !important; display: flex !important; align-items: stretch !important; }
.pqr-no-field .el-form-item__content { flex: 1 1 auto !important; width: 100% !important; max-width: none !important; min-width: 0 !important; display: block !important; line-height: 1.4 !important; align-items: stretch !important; }
.pqr-no-value { display: block !important; width: 100% !important; max-width: none !important; min-width: 0 !important; min-height: 12px !important; border-bottom: 1px solid #000 !important; line-height: 1.4; font-size: 10px; white-space: normal; word-break: normal; overflow-wrap: break-word; padding: 0 2px 2px; box-sizing: border-box !important; }
.pqr-no-item { display: block !important; line-height: 16px !important; text-align: center !important; white-space: normal !important; word-break: break-all !important; }
.wps-table td, .wps-table th { vertical-align: middle; font-size: 10px; }
.joints-section { display: flex !important; align-items: flex-start !important; width: 100% !important; max-width: 100% !important; gap: 8px !important; box-sizing: border-box !important; overflow: hidden !important; }
.joints-left { flex: 0 0 calc(65% - 4px) !important; width: calc(65% - 4px) !important; max-width: calc(65% - 4px) !important; overflow: hidden; min-width: 0; }
.joints-sketch { flex: 0 0 calc(35% - 4px) !important; width: calc(35% - 4px) !important; max-width: calc(35% - 4px) !important; min-width: 0 !important; min-height: auto !important; border: none !important; box-sizing: border-box !important; padding: 0 !important; overflow: hidden !important; }
.joints-sketch-header { display: flex; align-items: flex-start; margin-bottom: 6px; font-size: 10px; line-height: 1.4; }
.joints-section .joints-field-row { display: flex !important; align-items: center !important; flex-wrap: nowrap !important; width: 100% !important; margin-bottom: 2px !important; gap: 4px !important; }
.joints-section .company-info.joints-field-row { flex-wrap: nowrap !important; align-items: center !important; }
.joints-section .joints-field-label { flex: 0 0 auto !important; white-space: nowrap !important; line-height: 20px !important; align-self: center !important; }
.joints-section .joints-field-row .el-form-item { flex: 1 1 auto !important; min-width: 0 !important; width: auto !important; max-width: none !important; margin-bottom: 0 !important; margin-left: 0 !important; display: flex !important; align-items: center !important; }
.joints-section .joints-field-row .el-form-item__content { flex: 1 1 auto !important; width: 100% !important; min-width: 0 !important; display: flex !important; align-items: center !important; margin-left: 0 !important; }
.joints-section .joints-text-input { width: 100% !important; max-width: none !important; display: block !important; }
.joints-section .joints-text-input .el-input__wrapper { width: 100% !important; box-shadow: none !important; background: transparent !important; border: none !important; border-radius: 0 !important; padding: 0 2px !important; }
.joints-section .joints-text-input .el-input__inner { width: 100% !important; border: none !important; box-shadow: none !important; background: transparent !important; padding: 0 !important; height: 12px !important; line-height: 12px !important; color: #000 !important; -webkit-text-fill-color: #000 !important; }
.joints-section .aps-joints-autocomplete { width: 100%; flex: 1 1 auto; min-width: 0; }
.joints-section .aps-joints-autocomplete .el-textarea__inner {
  font-size: 11.5px !important;
  box-shadow: none !important;
  outline: none !important;
  border: none !important;
  border-bottom: 1px solid #333 !important;
  border-radius: 0 !important;
  background: transparent !important;
  padding: 0 2px !important;
  line-height: 1.2 !important;
}
.joints-backing-block { display: block !important; width: 100% !important; margin-bottom: 6px !important; }
.joints-backing-block .joints-backing-head { display: flex !important; flex-wrap: wrap !important; align-items: baseline !important; width: 100% !important; font-size: 10px !important; line-height: 1.4 !important; gap: 2px 4px !important; }
.joints-backing-note-line { display: block !important; width: 100% !important; margin-top: 2px !important; font-size: 10px !important; line-height: 1.5 !important; white-space: normal !important; word-break: break-word !important; }
.joints-backing-note-line strong { display: inline !important; font-weight: bold !important; line-height: 1.5 !important; height: auto !important; }
.joints-metal-type { display: block !important; width: 100% !important; margin-top: 4px !important; clear: both !important; position: static !important; }
.joints-metal-type .el-form-item { display: block !important; width: 100% !important; margin-left: 0 !important; flex: none !important; height: auto !important; align-items: stretch !important; }
.joints-metal-type .el-form-item__content { display: block !important; width: 100% !important; flex: none !important; height: auto !important; min-height: 48px !important; line-height: 1.5 !important; align-items: flex-start !important; flex-wrap: nowrap !important; }
.joints-metal-type-rows { display: block !important; width: 100% !important; }
.joints-metal-type-row { display: block !important; width: 100% !important; line-height: 12px !important; min-height: 12px !important; white-space: normal !important; }
.joints-metal-type .el-checkbox { display: inline-flex !important; align-items: center !important; height: auto !important; min-height: 12px !important; margin-right: 10px !important; vertical-align: top !important; position: static !important; }
.joints-metal-type .el-checkbox__label { line-height: 1.5 !important; height: auto !important; padding-left: 4px !important; position: static !important; }
.joints-metal-type .print-selection { position: static !important; flex-shrink: 0 !important; margin-right: 4px !important; vertical-align: middle !important; }
.joints-sketch .image-upload-container { width: 100% !important; max-width: 100% !important; min-height: 120px !important; border: 1px solid #dcdfe6 !important; border-radius: 0 !important; background: #f5f5f5 !important; display: flex !important; align-items: center !important; justify-content: center !important; overflow: hidden !important; box-sizing: border-box !important; }
.joints-sketch .image-upload-container .el-image { width: 100% !important; max-width: 100% !important; display: block !important; }
.joints-sketch .image-upload-container img, .joints-sketch .el-image img { max-width: 100% !important; max-height: 160px !important; width: auto !important; height: auto !important; object-fit: contain !important; display: block !important; }
.wps-area--print .joints-sketch--no-image .image-upload-container { display: none !important; }
.wps-area--print .joints-sketch--has-image .image-upload-container { min-height: 0 !important; height: auto !important; padding: 2px !important; background: #fff !important; overflow: visible !important; }
.wps-area--print .joints-sketch--has-image .image-upload-container img,
.wps-area--print .joints-sketch--has-image .el-image img,
.wps-table-front .joints-sketch--has-image .image-upload-container img,
.wps-table-front .joints-sketch--has-image .el-image img { max-width: 100% !important; max-height: 260px !important; width: 100% !important; height: auto !important; object-fit: contain !important; display: block !important; }
.wps-area--print .joints-section .joints-left { flex: 0 0 calc(65% - 4px) !important; width: calc(65% - 4px) !important; max-width: calc(65% - 4px) !important; }
.wps-area--print .joints-sketch .upload-placeholder { display: none !important; }
.print-field { display: inline-block; min-width: 36px; padding: 0 2px; border: none; border-bottom: 1px solid #333; box-shadow: none; outline: none; font-size: 10px; line-height: 12px; color: #000 !important; -webkit-text-fill-color: #000 !important; vertical-align: bottom; background: transparent; text-align: center; }
.print-field.flex-fill { flex: 1 1 auto; width: 100%; min-width: 0; display: block; text-align: center; }
.print-field.block { display: block; width: 100%; white-space: pre-wrap; min-height: 12px; border: none; border-bottom: 1px solid #333; box-shadow: none; outline: none; line-height: 1.4; background: transparent; text-align: center; }
.print-field.no-underline, .print-field.no-underline.block { border: none !important; border-bottom: none !important; box-shadow: none !important; }
.print-field.empty::after { content: "\\00a0\\00a0\\00a0\\00a0\\00a0\\00a0\\00a0\\00a0"; }
.print-selection { display: inline-flex; align-items: center; justify-content: center; flex: none; width: 14px; height: 14px; box-sizing: border-box; border-radius: 2px; border: 1px solid #333; background: #fff; color: #fff; font-size: 10px; font-weight: bold; line-height: 14px; margin-right: 3px; vertical-align: middle; }
.print-selection.checked { color: #000000; border-color: #000000; }
.el-checkbox, .el-radio { display: inline-flex !important; align-items: center !important; margin-right: 8px !important; height: auto !important; }
.el-checkbox__label, .el-radio__label { font-size: 10px !important; color: #000 !important; padding-left: 4px !important; white-space: nowrap; line-height: 12px !important; }
.el-checkbox__input, .el-radio__input, .el-checkbox__inner, .el-radio__inner { display: none !important; }
.positions-field-row { display: flex !important; flex-wrap: nowrap !important; align-items: center !important; width: 100% !important; min-width: 0 !important; margin-top: 2px !important; overflow: visible !important; }
.positions-field-row > strong { flex-shrink: 0 !important; white-space: nowrap !important; line-height: 12px !important; }
.positions-field-row .el-form-item { flex: 1 1 auto !important; min-width: 0 !important; margin-bottom: 0 !important; width: auto !important; }
.positions-field-row .el-form-item__content { display: flex !important; flex-wrap: nowrap !important; align-items: center !important; width: 100% !important; min-width: 0 !important; line-height: 12px !important; }
.positions-field-row .print-field.block { width: 100% !important; max-width: 100% !important; box-sizing: border-box !important; margin: 0 !important; padding: 0 2px !important; }
.technique-section .technique-field-row { display: flex !important; flex-wrap: nowrap !important; align-items: center !important; width: 100% !important; min-width: 0 !important; line-height: 12px !important; gap: 4px !important; margin-top: 1px !important; }
.technique-section .technique-field-row > strong { flex-shrink: 0 !important; line-height: 12px !important; align-self: center !important; }
.technique-section .technique-field-row .el-form-item { flex: 1 1 auto !important; min-width: 0 !important; margin-bottom: 0 !important; display: flex !important; align-items: center !important; align-self: center !important; }
.technique-section .technique-field-row .el-form-item__content { display: flex !important; align-items: center !important; width: 100% !important; min-width: 0 !important; line-height: 12px !important; margin-left: 0 !important; }
.technique-section .technique-field-row .print-field,
.technique-section .technique-field-row .print-field.block { display: block !important; width: 100% !important; max-width: 100% !important; line-height: 12px !important; min-height: 12px !important; vertical-align: middle !important; margin: 0 !important; padding: 0 2px !important; box-sizing: border-box !important; align-self: center !important; border-bottom: 1px solid #333 !important; }
.technique-section .aps-technique-autocomplete { width: 100%; }
.technique-section .aps-technique-autocomplete .el-textarea__inner {
  font-size: 11.5px !important;
  box-shadow: none !important;
  outline: none !important;
  border: none !important;
  border-bottom: 1px solid #000 !important;
  border-radius: 0 !important;
  background: transparent !important;
  padding: 0 2px !important;
  line-height: 1.2 !important;
}
.technique-section .aps-technique-autocomplete .el-input__wrapper {
  box-shadow: none !important;
  border: none !important;
  border-radius: 0 !important;
  background: transparent !important;
  border-bottom: 1px solid #000 !important;
  padding: 0 2px !important;
}
.technique-section .aps-technique-autocomplete .el-input__inner {
  font-size: 11.5px !important;
  text-align: center !important;
}
.electrical-footer .aps-electrical-autocomplete { width: 100%; }
.electrical-footer .aps-electrical-autocomplete .el-textarea__inner {
  font-size: 11.5px !important;
  box-shadow: none !important;
  outline: none !important;
  border: none !important;
  border-bottom: 1px solid #333 !important;
  border-radius: 0 !important;
  background: transparent !important;
  padding: 0 2px !important;
  line-height: 1.2 !important;
}
.electrical-footer .aps-electrical-autocomplete .el-input__wrapper {
  box-shadow: none !important;
  border: none !important;
  border-radius: 0 !important;
  background: transparent !important;
  border-bottom: 1px solid #333 !important;
  padding: 0 2px !important;
}
.electrical-footer .aps-electrical-autocomplete .el-input__inner {
  font-size: 11.5px !important;
  text-align: center !important;
}
.electrical-table .aps-electrical-table-autocomplete { width: 100% !important; display: block !important; min-width: 0 !important; }
.electrical-table .aps-electrical-table-autocomplete .el-textarea { border: none !important; box-shadow: none !important; background: transparent !important; }
.electrical-table .aps-electrical-table-autocomplete .el-textarea__inner {
  font-size: 11.5px !important;
  box-shadow: none !important;
  outline: none !important;
  border: none !important;
  border-bottom: none !important;
  border-radius: 0 !important;
  background: transparent !important;
  padding: 0 2px !important;
  line-height: 1.2 !important;
  text-align: center !important;
  resize: none !important;
  min-height: 18px !important;
}
.electrical-table .aps-electrical-table-autocomplete .el-input__wrapper {
  box-shadow: none !important;
  border: none !important;
  border-radius: 0 !important;
  background: transparent !important;
  padding: 0 2px !important;
}
.electrical-table .aps-electrical-table-autocomplete .el-input__inner {
  font-size: 11.5px !important;
  text-align: center !important;
}
.electrical-table .cell-line .aps-electrical-table-autocomplete { flex: 1 1 auto !important; min-width: 0 !important; }
.electrical-table .cell-line .el-form-item { flex: 1 1 auto !important; min-width: 0 !important; }
.preheat-section .preheat-field-row { display: flex !important; flex-wrap: nowrap !important; align-items: center !important; width: 100% !important; min-width: 0 !important; line-height: 12px !important; gap: 4px !important; margin-top: 1px !important; font-size: 10px !important; }
.preheat-section .preheat-field-row > strong { flex-shrink: 0 !important; line-height: 12px !important; align-self: center !important; }
.preheat-section .preheat-field-label { flex: 0 0 auto !important; white-space: nowrap !important; line-height: 12px !important; }
.preheat-section .preheat-field-row .el-form-item { flex: 1 1 auto !important; min-width: 0 !important; margin-bottom: 0 !important; display: flex !important; align-items: center !important; align-self: center !important; }
.preheat-section .preheat-field-row .el-form-item__content { display: flex !important; flex-wrap: nowrap !important; align-items: center !important; width: 100% !important; min-width: 0 !important; line-height: 12px !important; margin-left: 0 !important; }
.preheat-section .preheat-field-row .print-field,
.preheat-section .preheat-field-row .print-field.block { flex: 1 1 auto !important; display: block !important; width: auto !important; max-width: 100% !important; min-width: 0 !important; line-height: 12px !important; min-height: 12px !important; vertical-align: middle !important; margin: 0 !important; padding: 0 2px !important; box-sizing: border-box !important; align-self: center !important; border-bottom: 1px solid #333 !important; }
.preheat-section .preheat-unit { flex: 0 0 auto !important; margin: 0 0 0 2px !important; padding: 0 !important; line-height: 12px !important; font-size: 10px !important; color: #000 !important; align-self: center !important; white-space: nowrap !important; }
.positions-checkbox-row { align-items: center !important; }
.positions-checkbox-row .el-form-item { flex: 0 1 auto !important; width: auto !important; min-width: 0 !important; }
.positions-checkbox-row .el-form-item__content { display: inline-flex !important; flex: 0 0 auto !important; flex-wrap: nowrap !important; align-items: center !important; width: auto !important; white-space: nowrap !important; }
.positions-checkbox-row .el-checkbox { display: inline-flex !important; flex: 0 0 auto !important; flex-shrink: 0 !important; white-space: nowrap !important; margin-right: 8px !important; height: auto !important; border-bottom: none !important; }
.positions-checkbox-row .el-checkbox:last-child { margin-right: 0 !important; }
.positions-checkbox-row .el-checkbox__label { white-space: nowrap !important; border-bottom: none !important; line-height: 12px !important; padding-left: 4px !important; }
.positions-checkbox-row .print-selection { flex-shrink: 0 !important; vertical-align: middle !important; margin-right: 3px !important; }
.cell-line { display: flex; align-items: center; width: 100%; }
.base-metal-group-fields { display: flex; width: 100%; align-items: center; }
.base-metal-group-separator { flex: none; line-height: 1.4; padding: 0 2px; }
.image-upload-container { display: flex; align-items: center; justify-content: center; width: 100%; min-height: 100px; border: none !important; }
.image-upload-container img { max-width: 100% !important; max-height: 180px !important; object-fit: contain !important; display: block; }
.flow-rate-wrap { display: flex !important; align-items: center !important; width: 100% !important; min-width: 0 !important; gap: 4px !important; min-height: 12px !important; border-bottom: 1px solid #333 !important; box-sizing: border-box !important; flex: 1 1 auto !important; }
.flow-rate-wrap .print-field { flex: 1 1 auto !important; min-width: 0 !important; width: auto !important; display: inline-block !important; text-align: center !important; border-bottom: none !important; line-height: 12px !important; vertical-align: bottom !important; }
.flow-rate-wrap .print-field.flex-fill { width: auto !important; display: inline-block !important; flex: 1 1 auto !important; }
.flow-rate-wrap .print-field.empty::after { content: none !important; }
.flow-rate-append { color: #000; font-size: 10px; white-space: nowrap; flex: 0 0 auto; line-height: 12px; }
.value-row { display: flex; width: 100%; max-width: 100%; min-width: 0; min-height: 12px; height: auto; align-items: stretch; box-sizing: border-box; }
.value-row .value-col { flex: 1 1 0; display: flex; align-items: center; justify-content: center; border-right: 1px solid #000 !important; padding: 4px 6px; text-align: center; min-width: 0; max-width: 100%; min-height: auto; height: auto; box-sizing: border-box; overflow: hidden; }
.value-row .value-col:last-child { border-right: none !important; }
.print-filler-value { display: block; width: 100%; max-width: 100%; text-align: center; font-size: 10px; line-height: 1.35; color: #000 !important; white-space: pre-wrap; word-break: break-all; overflow-wrap: anywhere; overflow: hidden; min-height: 12px; padding: 1px 2px; box-sizing: border-box; }
.print-filler-value.empty { min-height: 12px; }
.wps-table td.border-cell[style*="padding:0"] { padding: 0 !important; vertical-align: top; height: auto; }
.electrical-table { width: 100% !important; max-width: 100% !important; border-collapse: collapse; table-layout: fixed; height: auto !important; }
.wps-area--print .electrical-table { width: 100% !important; table-layout: fixed !important; height: auto !important; }
.electrical-table tr { height: auto !important; }
.electrical-table .border-cell { border: none; border-left: 1px solid #000; border-right: 1px solid #000; border-bottom: 1px solid #000; padding: 3px 4px; text-align: center; vertical-align: middle !important; font-size: 10px; overflow: visible !important; height: auto !important; min-height: 0 !important; max-height: none !important; word-break: break-word; overflow-wrap: anywhere; }
.electrical-table .electrical-table-header-row .border-cell { vertical-align: middle !important; }
.electrical-table tr:first-child .border-cell { border-top: 1px solid #000; }
.electrical-table .el-form-item { margin: 0 !important; width: 100%; display: flex !important; align-items: center !important; height: auto !important; overflow: visible !important; }
.electrical-table .el-form-item__content { display: flex !important; align-items: center !important; justify-content: center !important; width: 100%; margin: 0 !important; line-height: 1.35 !important; height: auto !important; overflow: visible !important; }
.print-table-value { display: block; width: 100%; max-width: 100%; text-align: center; font-size: 10px; line-height: 1.35; color: #000 !important; -webkit-text-fill-color: #000 !important; white-space: pre-wrap; word-break: break-all; overflow-wrap: anywhere; border: none !important; border-bottom: none !important; box-shadow: none !important; outline: none !important; box-sizing: border-box; height: auto !important; overflow: visible !important; background: transparent !important; }
.electrical-table .print-table-value { display: block !important; width: 100% !important; max-width: 100% !important; white-space: pre-wrap !important; word-break: break-all !important; overflow-wrap: anywhere !important; overflow: visible !important; height: auto !important; border: none !important; border-bottom: none !important; box-shadow: none !important; line-height: 1.35 !important; text-align: center !important; }
.electrical-table .print-field:not(.electrical-footer-underline), .electrical-table .print-field.block:not(.electrical-footer-underline), .electrical-table .print-field.flex-fill:not(.electrical-footer-underline) { border: none !important; border-bottom: none !important; box-shadow: none !important; outline: none !important; text-align: center; display: block; width: 100%; min-height: auto; height: auto !important; white-space: pre-wrap !important; word-break: break-all !important; overflow-wrap: anywhere !important; overflow: visible !important; line-height: 1.35 !important; background: transparent !important; }
.electrical-table .print-field.electrical-footer-underline, .electrical-table .print-field.electrical-footer-underline.block, .electrical-table .print-field.electrical-footer-underline.flex-fill { border: none !important; border-bottom: 1px solid #333 !important; box-shadow: none !important; outline: none !important; flex: 1 1 auto !important; width: auto !important; max-width: 100% !important; min-width: 0 !important; min-height: 12px !important; text-align: center !important; display: inline-block !important; white-space: pre-wrap !important; word-break: break-word !important; overflow-wrap: anywhere !important; overflow: visible !important; line-height: 1.35 !important; background: transparent !important; vertical-align: baseline !important; }
.electrical-footer .electrical-footer-row { display: flex !important; flex-wrap: nowrap !important; align-items: baseline !important; width: 100% !important; min-width: 0 !important; font-size: 10px !important; }
.electrical-footer .electrical-footer-row--split > .electrical-footer-half { width: 50% !important; min-width: 0 !important; }
.electrical-footer .electrical-footer-label { white-space: nowrap !important; flex-shrink: 0 !important; margin-right: 4px !important; }
.electrical-table .print-field.empty::after { content: none; }
.electrical-footer .print-field.electrical-footer-underline.empty { min-height: 12px; display: block !important; }
.electrical-table .cell-line { display: flex; align-items: center; justify-content: center; width: 100%; max-width: 100%; overflow: visible !important; height: auto !important; flex-wrap: nowrap !important; white-space: nowrap !important; }
.electrical-table .base-metal-group-fields { display: flex; width: 100%; max-width: 100%; align-items: center; justify-content: center; overflow: visible !important; height: auto !important; flex-wrap: nowrap !important; white-space: nowrap !important; gap: 0; }
.electrical-table .base-metal-group-fields .print-table-value { flex: 0 1 auto; min-width: 0; white-space: nowrap !important; word-break: normal !important; overflow-wrap: normal !important; display: inline-block !important; width: auto !important; }
.electrical-table .print-table-range-value { display: block !important; width: 100% !important; text-align: center !important; white-space: nowrap !important; word-break: normal !important; overflow-wrap: normal !important; overflow: visible !important; line-height: 1.35 !important; }
.electrical-table .base-metal-group-separator { flex: none; padding: 0 2px; line-height: 1.35; white-space: nowrap !important; }
strong { font-weight: bold; }
span[style*="white-space: nowrap"] { white-space: nowrap; line-height: 12px; display: inline-block; }
.el-button, .el-tag, button, .filler-col-remove-icon, .defect-select-hidden, .el-select, .onadd, .gas-remark-add, .el-upload { display: none !important; }
.wps-area--print { min-height: 0 !important; height: auto !important; overflow: visible !important; }

.wps-print-frame {
  width: 100% !important;
  max-width: 100% !important;
  box-sizing: border-box !important;
  border: none !important;
  overflow: visible !important;
  margin: 0 auto !important;
  padding: 0 !important;
  flex: 0 0 auto !important;
}
.wps-print-page {
  width: 100% !important;
  max-width: 200mm !important;
  min-height: 291mm !important;
  margin: 0 auto !important;
  padding: 0 !important;
  box-sizing: border-box !important;

}
.wps-print-page--back {
  page-break-before: always !important;
  break-before: page !important;
}
.wps-print-frame > .wps-table {
  width: 100% !important;
  max-width: 100% !important;
  table-layout: fixed !important;
  box-sizing: border-box !important;
  margin: 0 !important;
}
.wps-area--print .wps-table-front,
.wps-area--print .wps-table-back { height: auto !important; min-height: 0 !important; page-break-before: auto !important; page-break-after: auto !important; break-before: auto !important; break-after: auto !important; }
.wps-table-front thead { display: table-row-group !important; }
.wps-table-front .border-cell { padding: 0px 3px !important; vertical-align: middle !important; }
.wps-table-front .title-text { font-size: 12px !important; line-height: 10px !important; }
.wps-table-front .value-row { min-height: 12px !important; }
.wps-table-front .value-col { padding: 2px 4px !important; }
.wps-table-front .joints-section { gap: 4px !important; }
.wps-table-front .joints-sketch--has-image .image-upload-container { min-height: 0 !important; }
.wps-table-front .joints-metal-type .el-form-item__content { min-height: 36px !important; }
.wps-table-front .joints-backing-block { margin-bottom: 4px !important; }
.wps-table-front .joints-backing-note-line { margin-bottom: 2px !important; }
.wps-table-front .joints-metal-type { margin-top: 2px !important; }
.wps-table-front .company-info { line-height: 18px !important; gap: 1px !important; }
.wps-table-front .base-metals-section .company-info { line-height: 10px !important; row-gap: 2px !important; }
.wps-table-front td.border-cell[style*="padding:0"] .value-row { min-height: auto !important; height: auto !important; max-width: 100% !important; align-items: stretch !important; }
.wps-table-front td.border-cell[style*="padding:0"] .value-col { padding: 2px 3px !important; line-height: 1.25 !important; font-size: 10px !important; height: auto !important; min-height: auto !important; min-width: 0 !important; max-width: 100% !important; overflow: hidden !important; align-items: center !important; }
.wps-table-front td.border-cell[style*="padding:0"] .print-filler-value { line-height: 1.25 !important; white-space: pre-wrap !important; word-break: break-all !important; overflow-wrap: anywhere !important; overflow: hidden !important; max-width: 100% !important; padding: 1px 2px !important; }
.wps-table-front td.border-cell[style*="padding:0"] { vertical-align: top !important; height: auto !important; max-width: 100% !important; overflow: hidden !important; }
.wps-table-front tbody > tr:last-child > td { padding: 1px 3px !important; }
.wps-table-front tbody > tr:last-child > td > div { margin-bottom: 0 !important; line-height: 1.2 !important; font-size: 10px !important; }
.wps-table-front tbody > tr:last-child > td > div:last-child { font-size: 10px !important; line-height: 1.15 !important; }
.filler-metals-footer td { padding: 2px 4px 4px !important; vertical-align: top !important; height: auto !important; overflow: visible !important; }
.filler-value-col--removable {
  position: relative !important;
  overflow: visible !important;
  align-items: flex-start !important;
  padding-top: 2px !important;
}
.wps-table-front td.border-cell[style*="padding:0"] .value-col.filler-value-col--removable {
  overflow: visible !important;
  padding-top: 2px !important;
  padding-right: 4px !important;
}
.filler-value-col-inner {
  position: relative;
  width: 100%;
  min-width: 0;
}
.filler-col-remove-icon {
  position: absolute;
  top: 0;
  right: 0;
  z-index: 3;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #fde2e2;
  box-shadow: 0 1px 2px rgba(245, 108, 108, 0.18);
  cursor: pointer;
  transition: background-color 0.15s ease, transform 0.15s ease;
}
.filler-col-remove-icon::before,
.filler-col-remove-icon::after {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  width: 5px;
  height: 1px;
  background: #f56c6c;
  border-radius: 1px;
}
.filler-col-remove-icon::before {
  transform: translate(-50%, -50%) rotate(45deg);
}
.filler-col-remove-icon::after {
  transform: translate(-50%, -50%) rotate(-45deg);
}
.filler-col-remove-icon:hover {
  background: #fab6b6;
  transform: scale(1.05);
}
.filler-col-remove-icon:hover::before,
.filler-col-remove-icon:hover::after {
  background: #c45656;
}
.filler-value-col--removable .el-form-item {
  width: 100% !important;
  padding-top: 3px !important;
  box-sizing: border-box !important;
}
.filler-metals-footer-line { display: flex !important; align-items: flex-start !important; width: 100% !important; font-size: 11px !important; line-height: 1.35 !important; margin-bottom: 4px !important; gap: 4px !important; height: auto !important; min-height: 0 !important; overflow: visible !important; }
.filler-metals-footer-label { flex: 0 0 auto !important; white-space: nowrap !important; line-height: 1.35 !important; padding-top: 1px !important; }
.filler-metals-footer-input { flex: 1 1 auto !important; min-width: 0 !important; margin-bottom: 0 !important; display: block !important; height: auto !important; overflow: visible !important; align-self: stretch !important; }
.filler-metals-footer-input .el-form-item__content { display: block !important; width: 100% !important; line-height: 1.35 !important; height: auto !important; min-height: 0 !important; overflow: visible !important; }
.filler-metals-footer .filler-footer-print-field,
.filler-metals-footer .print-field.block.filler-footer-print-field,
.filler-metals-footer .print-field.block { display: block !important; width: 100% !important; max-width: 100% !important; white-space: pre-wrap !important; word-break: break-word !important; overflow-wrap: anywhere !important; overflow: visible !important; height: auto !important; min-height: 12px !important; line-height: 1.35 !important; text-align: left !important; box-sizing: border-box !important; border-bottom: 1px solid #333 !important; padding: 0 2px 1px !important; margin: 0 !important; }
.filler-metals-footer-note { display: block; font-size: 9.5px !important; line-height: 1.15 !important; word-break: break-word; margin-top: 2px; padding-bottom: 1px; clear: both !important; }
.filler-metals-footer .no-border-textarea.el-textarea { border: none !important; box-shadow: none !important; }
.filler-metals-footer .no-border-textarea .el-textarea__inner { border: none !important; box-shadow: none !important; border-radius: 0 !important; background: transparent !important; min-height: 16px !important; line-height: 1.2 !important; padding: 0 2px !important; }
.filler-metals-footer-line { display: flex !important; flex-wrap: nowrap !important; align-items: flex-start !important; width: 100% !important; gap: 6px !important; }
.filler-metals-footer-label { flex: 0 0 auto !important; white-space: nowrap !important; line-height: 1.35 !important; padding-top: 1px !important; }
.filler-metals-footer-input { flex: 1 1 auto !important; min-width: 0 !important; width: auto !important; margin-bottom: 0 !important; display: block !important; }
.filler-metals-footer-input .el-form-item__content { display: block !important; width: 100% !important; margin-left: 0 !important; }
.filler-metals-footer .aps-filler-footer-autocomplete { width: 100% !important; display: block !important; flex: 1 1 auto !important; min-width: 0 !important; }
.filler-metals-footer .aps-filler-footer-autocomplete .el-textarea { border: none !important; box-shadow: none !important; background: transparent !important; width: 100% !important; }
.filler-metals-footer .aps-filler-footer-autocomplete .el-textarea__inner {
  font-size: 11.5px !important;
  box-shadow: none !important;
  outline: none !important;
  border: none !important;
  border-bottom: 1px solid #333 !important;
  border-radius: 0 !important;
  background: transparent !important;
  padding: 0 2px 1px !important;
  line-height: 1.35 !important;
  text-align: left !important;
  min-height: 16px !important;
  width: 100% !important;
  resize: none !important;
}
.filler-metals-footer .aps-filler-footer-autocomplete .el-textarea__inner:focus {
  box-shadow: none !important;
  border-bottom: 1px solid #333 !important;
}
.value-row .aps-filler-autocomplete { width: 100% !important; display: block !important; }
.value-row .aps-filler-autocomplete .el-textarea { border: none !important; box-shadow: none !important; background: transparent !important; }
.value-row .aps-filler-autocomplete .el-textarea__inner {
  font-size: 11.5px !important;
  box-shadow: none !important;
  outline: none !important;
  border: none !important;
  border-bottom: none !important;
  border-radius: 0 !important;
  background: transparent !important;
  padding: 0 2px !important;
  line-height: 1.2 !important;
  text-align: center !important;
  resize: none !important;
  min-height: 18px !important;
}
.value-row .value-col .el-form-item { width: 100% !important; margin: 0 !important; }
.value-row .value-col .el-form-item__content { width: 100% !important; display: flex !important; justify-content: center !important; align-items: center !important; margin-left: 0 !important; }
.wps-table-front tbody > tr:last-child .no-border-textarea.el-textarea { border: none !important; box-shadow: none !important; }
.wps-table-front tbody > tr:last-child .no-border-textarea .el-textarea__inner { border: none !important; box-shadow: none !important; border-radius: 0 !important; background: transparent !important; min-height: 10px !important; line-height: 1.2 !important; padding: 0 2px !important; }
.wps-print-page-break { display: block !important; height: 0 !important; margin: 0 !important; padding: 0 !important; line-height: 0 !important; font-size: 0 !important; page-break-before: always !important; break-before: page !important; }
.wps-area--print input, .wps-area--print textarea { color: #000 !important; -webkit-text-fill-color: #000 !important; opacity: 1 !important; }
.wps-area--print textarea,
.wps-area--print .el-textarea__inner {
  resize: none !important;
  overflow: hidden !important;
  scrollbar-width: none !important;
  text-align: center !important;
}
.wps-area--print textarea::-webkit-resizer,
.wps-area--print .el-textarea__inner::-webkit-resizer { display: none !important; }
.wps-area--print .el-input__suffix,
.wps-area--print .el-input__prefix,
.wps-area--print .el-select__suffix,
.wps-area--print .el-select__caret,
.wps-area--print .el-select__icon,
.wps-area--print .el-autocomplete__suffix,
.wps-area--print .el-input-number__decrease,
.wps-area--print .el-input-number__increase { display: none !important; visibility: hidden !important; }
.wps-area--print .el-input-group__append { display: none !important; }
.wps-area--print .el-input__wrapper, .wps-area--print .el-textarea__inner { box-shadow: none !important; border: none !important; border-bottom: none !important; outline: none !important; background: transparent !important; color: #000 !important; -webkit-text-fill-color: #000 !important; }
.wps-area--print .el-input, .wps-area--print .el-textarea { border: none !important; border-bottom: none !important; box-shadow: none !important; outline: none !important; background: transparent !important; }
.wps-area--print .print-field:not(.no-underline) { border: none !important; border-bottom: 1px solid #333 !important; box-shadow: none !important; outline: none !important; background: transparent !important; }
.wps-area--print .el-input__wrapper input, .wps-area--print .el-textarea__inner { color: #000 !important; -webkit-text-fill-color: #000 !important; }
.wps-area--print .value-col { border-right: 1px solid #000 !important; box-sizing: border-box !important; }
.wps-area--print .value-row .value-col:last-child { border-right: none !important; }
@media print {
  body { margin: 0; padding: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .print-wrapper { padding: 0; width: 100%; max-width: 100%; overflow: visible; align-items: center; }
  .print-content { width: 100% !important; max-width: 200mm !important; margin: 0 auto !important; }
  .wps-area { width: 100% !important; max-width: 200mm !important; padding: 0; margin: 0 auto !important; min-height: 0 !important; height: auto !important; overflow: visible !important; }
  .wps-print-page--back { page-break-before: always !important; break-before: page !important; }
  .wps-table { width: 100% !important; max-width: 100% !important; table-layout: fixed !important; }
  .wps-table-front,
  .wps-table-back { height: auto !important; min-height: 0 !important; width: 100% !important; max-width: 100% !important; page-break-before: auto !important; page-break-after: auto !important; break-before: auto !important; break-after: auto !important; }
  .wps-table-front thead { display: table-row-group !important; }
  .wps-print-page-break { page-break-before: always !important; break-before: page !important; }
  .wps-table-front tr { page-break-inside: auto !important; break-inside: auto !important; }
  .wps-table-back tr { page-break-inside: avoid; }
  .print-selection.checked { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
}
`

const createPrintField = (
  value,
  { block = false, noBorder = false, flexFill = false } = {},
) => {
  const field = document.createElement("span")
  const text = String(value ?? "").trim()
  field.className = `print-field${block ? " block" : ""}${
    noBorder ? " no-underline" : ""
  }${flexFill ? " flex-fill" : ""}${text ? "" : " empty"}`
  if (text) {
    field.textContent = text
  }
  field.style.border = "none"
  field.style.boxShadow = "none"
  field.style.outline = "none"
  field.style.background = "transparent"
  field.style.textAlign = "center"
  if (!noBorder) {
    field.style.borderBottom = "1px solid #333"
  }
  return field
}

/** 打印时母材字段额外宽度缓冲（px） */
const BASE_METAL_PRINT_WIDTH_BUFFER = 20

const measureBaseMetalPrintTextWidth = (text, doc = document) => {
  const probe = doc.createElement("span")
  probe.className = "print-field base-metal-print-field"
  probe.style.cssText = [
    "position:absolute",
    "left:-9999px",
    "top:0",
    "visibility:hidden",
    "display:inline-block",
    "white-space:nowrap",
    "width:max-content",
    "max-width:none",
    "font-size:11.5px",
    "font-family:Arial,sans-serif",
    "padding:0 6px",
    "box-sizing:border-box",
    "border-bottom:1px solid #333",
  ].join(";")
  probe.textContent = text || "\u00a0"
  doc.body.appendChild(probe)
  const width = Math.ceil(
    probe.getBoundingClientRect().width + BASE_METAL_PRINT_WIDTH_BUFFER,
  )
  probe.remove()
  return Math.max(48, width)
}

const applyBaseMetalPrintFieldStyles = (
  field,
  value,
  { compact = false, doc = document } = {},
) => {
  const text = String(value ?? field.textContent ?? "").trim()
  if (text && field.textContent !== text) {
    field.textContent = text
    field.classList.remove("empty")
  }
  const width = measureBaseMetalPrintTextWidth(text, doc)
  field.classList.add("base-metal-print-field")
  field.style.setProperty("display", "inline-block", "important")
  field.style.setProperty("flex", "0 0 auto", "important")
  field.style.setProperty("flex-shrink", "0", "important")
  field.style.setProperty("width", `${width}px`, "important")
  field.style.setProperty("min-width", `${width}px`, "important")
  field.style.setProperty("max-width", "none", "important")
  field.style.setProperty("white-space", "nowrap", "important")
  field.style.setProperty("word-break", "normal", "important")
  field.style.setProperty("overflow-wrap", "normal", "important")
  field.style.setProperty("overflow", "visible", "important")
  field.style.setProperty("vertical-align", "baseline", "important")
  field.style.setProperty("text-align", "center", "important")
  field.style.setProperty("line-height", "1.35", "important")
  field.style.setProperty("box-sizing", "border-box", "important")
  field.style.setProperty("height", "auto", "important")
  field.style.setProperty("padding", "0 6px", "important")
}

const remeasureBaseMetalPrintFields = doc => {
  doc.querySelectorAll(".base-metals-section .base-metal-print-field").forEach(field => {
    const text = field.textContent?.trim() || ""
    if (!text) return
    field.style.setProperty("width", "auto", "important")
    field.style.setProperty("min-width", "0", "important")
    void field.offsetWidth
    const liveWidth = Math.ceil(field.scrollWidth + BASE_METAL_PRINT_WIDTH_BUFFER)
    const measuredWidth = Math.max(liveWidth, measureBaseMetalPrintTextWidth(text, doc))
    field.style.setProperty("width", `${measuredWidth}px`, "important")
    field.style.setProperty("min-width", `${measuredWidth}px`, "important")
    field.style.setProperty("max-width", "none", "important")
  })

  doc
    .querySelectorAll(
      ".base-metals-section .el-form-item, .base-metals-section .el-form-item__content",
    )
    .forEach(el => {
      el.style.setProperty("overflow", "visible", "important")
      el.style.setProperty("max-width", "none", "important")
      el.style.setProperty("flex-shrink", "0", "important")
    })

  const section = doc.querySelector(".base-metals-section")
  if (section) {
    const hostCell = section.closest("td, th")
    if (hostCell) {
      hostCell.style.setProperty("overflow", "visible", "important")
    }
  }
}

const createBaseMetalPrintField = value => {
  const text = String(value ?? "").trim()
  const field = createPrintField(text, { block: false, noBorder: false, flexFill: false })
  applyBaseMetalPrintFieldStyles(field, text)
  return field
}

const createFlowRatePrintWrap = (value, appendText = "L/min") => {
  const wrapper = document.createElement("span")
  wrapper.className = "flow-rate-wrap"
  const field = createPrintField(value, { noBorder: true, flexFill: false })
  field.style.flex = "1 1 auto"
  field.style.minWidth = "0"
  field.style.textAlign = "center"
  wrapper.appendChild(field)
  const appendSpan = document.createElement("span")
  appendSpan.className = "flow-rate-append"
  appendSpan.textContent = appendText
  wrapper.appendChild(appendSpan)
  return wrapper
}

const createGasFlowRatePrintField = (value, appendText = "L/min") => {
  const text = String(value ?? "").trim()
  const display = text ? `${text}${appendText}` : ""
  const field = createPrintField(display, {
    block: true,
    noBorder: false,
    flexFill: false,
  })
  field.classList.add("gas-flow-rate-print")
  field.style.display = "block"
  field.style.width = "100%"
  field.style.textAlign = "center"
  field.style.lineHeight = "20px"
  field.style.minHeight = "20px"
  return field
}

const getFlowRateInputRoot = el => {
  if (!el) return null
  if (
    el.classList?.contains("flow-rate-input") ||
    (el.classList?.contains("el-input-group") &&
      el.querySelector(".el-input-group__append"))
  ) {
    return el
  }
  const group = el.closest(".el-input-group")
  if (group?.querySelector(".el-input-group__append")) return group
  return null
}

const isInnerFlowRateInputPart = el =>
  !!(
    el?.closest(".el-input-group")?.querySelector(".el-input-group__append") &&
    !el.classList.contains("el-input-group") &&
    !el.classList.contains("flow-rate-input")
  )

const GAS_TABLE_ROW_FIELDS = [
  ["shieldingGas", "shieldingMixture", "shieldingFlowRate"],
  ["shieldingGas2", "shieldingMixture2", "shieldingFlowRate2"],
  ["trailingGas", "trailingMixture", "trailingFlowRate"],
  ["backingGas", "backingMixture", "backingFlowRate"],
  ["otherGas", "otherMixture", "otherFlowRate"],
]

const applyGasPrintFieldStyles = field => {
  field.style.display = "block"
  field.style.width = "100%"
  field.style.textAlign = "center"
  field.style.lineHeight = "20px"
  field.style.minHeight = "20px"
  field.style.borderBottom = "1px solid #333"
  field.style.color = "#000"
  field.style.webkitTextFillColor = "#000"
  field.style.boxSizing = "border-box"
  field.style.background = "transparent"
}

const convertGasRemarkAreaForPrint = clone => {
  const rows = clone.querySelectorAll(".gas-remark-area .gas-inner-table tbody tr")
  rows.forEach((row, rowIndex) => {
    const props = GAS_TABLE_ROW_FIELDS[rowIndex]
    if (!props) return

    const formItems = row.querySelectorAll(".el-form-item")
    formItems.forEach((formItem, colIndex) => {
      const prop = props[colIndex]
      if (!prop) return

      const value = String(form.value[prop] ?? "").trim()
      const isFlowRate = prop.endsWith("FlowRate")
      const printEl = isFlowRate
        ? createGasFlowRatePrintField(value)
        : createPrintField(value, { block: true, noBorder: false, flexFill: false })

      applyGasPrintFieldStyles(printEl)

      const content = formItem.querySelector(".el-form-item__content") || formItem
      content.innerHTML = ""
      content.style.display = "block"
      content.style.width = "100%"
      content.style.marginLeft = "0"
      content.style.lineHeight = "20px"
      content.appendChild(printEl)
    })
  })
}

const createPrintFillerValue = value => {
  const field = document.createElement("span")
  const text = String(value ?? "").trim()
  field.className = `print-filler-value${text ? "" : " empty"}`
  if (text) {
    field.textContent = text
  }
  return field
}

const createFillerFooterPrintField = value => {
  const field = createPrintField(value, { block: true, noBorder: false, flexFill: false })
  field.classList.add("filler-footer-print-field")
  field.style.display = "block"
  field.style.width = "100%"
  field.style.maxWidth = "100%"
  field.style.whiteSpace = "pre-wrap"
  field.style.wordBreak = "break-word"
  field.style.overflowWrap = "anywhere"
  field.style.overflow = "visible"
  field.style.height = "auto"
  field.style.minHeight = "20px"
  field.style.lineHeight = "1.35"
  field.style.textAlign = "left"
  field.style.boxSizing = "border-box"
  return field
}

const createPrintTableValue = value => {
  const field = document.createElement("span")
  const text = String(value ?? "").trim()
  field.className = "print-table-value"
  if (text) {
    field.textContent = text
  }
  field.style.display = "block"
  field.style.width = "100%"
  field.style.maxWidth = "100%"
  field.style.textAlign = "center"
  field.style.whiteSpace = "pre-wrap"
  field.style.wordBreak = "break-all"
  field.style.overflowWrap = "anywhere"
  field.style.overflow = "visible"
  field.style.height = "auto"
  field.style.lineHeight = "1.35"
  field.style.border = "none"
  field.style.borderBottom = "none"
  field.style.boxShadow = "none"
  field.style.outline = "none"
  field.style.background = "transparent"
  return field
}

const getNativeControlValue = control => {
  if (!control) return ""
  if (control.tagName === "INPUT" || control.tagName === "TEXTAREA") {
    return String(control.value ?? control.getAttribute?.("value") ?? "").trim()
  }
  return ""
}

const getTextareaComponentValue = el => {
  if (!el) return ""
  const inner =
    el.querySelector(".el-textarea__inner") ||
    el.querySelector("textarea") ||
    (el.tagName === "TEXTAREA" ? el : null)
  const value = getNativeControlValue(inner)
  if (value) return value
  if (inner?.textContent?.trim()) return inner.textContent.trim()
  return ""
}

const getInputComponentValue = el => {
  if (!el) return ""
  const candidates = [
    el.querySelector(".el-input__inner"),
    el.querySelector(".el-input__wrapper input"),
    el.querySelector("textarea"),
    el.querySelector("input:not([type='hidden'])"),
    el.tagName === "INPUT" ? el : null,
  ].filter(Boolean)
  for (const inner of candidates) {
    const value = getNativeControlValue(inner)
    if (value) return value
  }
  return ""
}

const formatPrintDateValue = value => {
  const raw = String(value ?? "").trim()
  if (!raw) return ""
  if (/^\d+$/.test(raw)) {
    const date = new Date(Number(raw))
    if (!Number.isNaN(date.getTime())) {
      const y = date.getFullYear()
      const m = String(date.getMonth() + 1).padStart(2, "0")
      const d = String(date.getDate()).padStart(2, "0")
      return `${y}-${m}-${d}`
    }
  }
  return raw
}

const DATE_FORM_PROPS = new Set(["preparedDate", "approvedDate", "reviewedDate"])

const FORM_PROP_ALIASES = {
  TUNGSTEN: "tungstenType",
  UNS1: "specificationAndType1",
  UNS2: "specificationAndType2",
  UNS3: "analysisAndMech1",
  UNS4: "analysisAndMech2",
  GROOVE: "baseMetalGroove",
}

const getValueFromFormItem = formItem => {
  if (!formItem) return ""
  const prop = formItem.getAttribute("prop") || ""
  if (!prop) return ""

  const printValue = formItem.querySelector(".print-table-value, .print-field")
  if (printValue?.textContent?.trim()) {
    return printValue.textContent.trim()
  }

  if (prop === "WELDING_PROCESS") {
    return formatWeldingMethodDisplay(form.value.weldingMethod)
  }

  const fillerMatch = prop.match(/^fillerMetals\[(\d+)\]\.(value\d+)$/)
  if (fillerMatch) {
    const row = form.value.fillerMetals?.[Number(fillerMatch[1])]
    return String(row?.[fillerMatch[2]] ?? "").trim()
  }

  const dataSourceProp = formItem.getAttribute("prop")
  if (
    dataSourceProp &&
    formItem.closest(".electrical-table") &&
    !formItem.closest(".electrical-footer")
  ) {
    const table = formItem.closest(".electrical-table")
    const dataRows = [...table.querySelectorAll("tr")].filter(row =>
      row.querySelector(".electrical-op-col"),
    )
    const rowEl = formItem.closest("tr")
    const rowIndex = dataRows.indexOf(rowEl)
    if (rowIndex >= 0) {
      return String(form.value.dataSource?.[rowIndex]?.[dataSourceProp] ?? "").trim()
    }
  }

  if (DATE_FORM_PROPS.has(prop)) {
    return formatPrintDateValue(String(form.value[prop] ?? ""))
  }

  const formKey = FORM_PROP_ALIASES[prop] || prop
  if (Object.prototype.hasOwnProperty.call(form.value, formKey)) {
    const raw = form.value[formKey]
    if (raw == null) return ""
    if (Array.isArray(raw)) return formatWeldingMethodDisplay(raw)
    return String(raw).trim()
  }

  return ""
}

const resolvePrintFieldValue = (el, originEl) => {
  const sources = [originEl, el].filter(Boolean)
  for (const source of sources) {
    if (source.classList?.contains("el-textarea") || source.querySelector?.("textarea")) {
      const value = getTextareaComponentValue(source)
      if (value) return value
    }
    const value = getInputComponentValue(source)
    if (value) return value
  }
  const formItem = (originEl || el)?.closest?.(".el-form-item")
  return getValueFromFormItem(formItem)
}

const getValueColText = col => {
  const control = col.querySelector(".el-textarea, .el-input, textarea, input")
  const value = resolvePrintFieldValue(control || col, control || col)
  if (value) return value
  return getValueFromFormItem(col.querySelector(".el-form-item"))
}

const processFillerMetalsPrintCells = (origin, clone) => {
  const originCols = origin.querySelectorAll(".value-col")
  const cloneCols = clone.querySelectorAll(".value-col")
  originCols.forEach((originCol, index) => {
    const col = cloneCols[index]
    if (!col) return
    const value = getValueColText(originCol)
    const printValue = createPrintFillerValue(value)
    const formItem = col.querySelector(".el-form-item")
    if (formItem) {
      formItem.replaceWith(printValue)
    } else {
      const control = col.querySelector(".el-textarea, textarea, .el-input")
      if (control) control.replaceWith(printValue)
    }
    col.style.display = "flex"
    col.style.alignItems = "center"
    col.style.justifyContent = "center"
    col.style.height = "auto"
    col.style.minHeight = "auto"
    col.style.minWidth = "0"
    col.style.maxWidth = "100%"
    col.style.overflow = "hidden"
    printValue.style.wordBreak = "break-all"
    printValue.style.overflowWrap = "anywhere"
    printValue.style.maxWidth = "100%"
  })
  clone.querySelectorAll(".value-row").forEach(row => {
    row.style.height = "auto"
    row.style.minHeight = "auto"
    row.style.alignItems = "stretch"
    row.style.maxWidth = "100%"
    row.style.minWidth = "0"
  })
  clone.querySelectorAll('td.border-cell[style*="padding:0"]').forEach(td => {
    td.style.verticalAlign = "top"
    td.style.height = "auto"
    td.style.maxWidth = "100%"
    td.style.overflow = "hidden"
  })
}

const processElectricalTableForPrint = clone => {
  const table = clone.querySelector(".electrical-table")
  if (!table) return

  table.querySelectorAll(".electrical-op-col").forEach(td => td.remove())

  const colgroup = table.querySelector("colgroup")
  if (colgroup) {
    colgroup.querySelectorAll("col.electrical-op-col").forEach(col => col.remove())
    const cols = [...colgroup.querySelectorAll("col")]
    const total = cols.reduce((sum, col) => sum + (parseFloat(col.style.width) || 0), 0)
    if (total > 0) {
      cols.forEach(col => {
        const width = parseFloat(col.style.width) || 0
        col.style.width = `${((width / total) * 100).toFixed(2)}%`
      })
    }
  }

  table.style.width = "100%"
  table.style.tableLayout = "fixed"
  table.style.height = "auto"

  const parentCell = table.closest("td.border-cell")
  if (parentCell) {
    parentCell.style.height = "auto"
    parentCell.style.overflow = "visible"
    parentCell.style.verticalAlign = "top"
  }
}

const isElectricalFooterControl = el => !!el?.closest?.(".electrical-footer")

const createElectricalFooterPrintField = value => {
  const field = createPrintField(value, { block: false, flexFill: true })
  field.classList.add("electrical-footer-underline")
  return field
}

const applyElectricalFooterUnderlines = table => {
  const footer = table.querySelector(".electrical-footer")
  if (!footer) return

  footer.querySelectorAll(".el-form-item").forEach(formItem => {
    const value = resolvePrintFieldValue(formItem, formItem)
    formItem.replaceWith(createElectricalFooterPrintField(value))
  })

  footer
    .querySelectorAll(
      ".print-table-value, .print-field:not(.electrical-footer-underline)",
    )
    .forEach(el => {
      const value = el.textContent?.trim() || ""
      el.replaceWith(createElectricalFooterPrintField(value))
    })
}

const collapseElectricalRangeGroups = table => {
  table.querySelectorAll(".base-metal-group-fields").forEach(group => {
    const parts = []
    group.querySelectorAll(".print-table-value").forEach(el => {
      const text = el.textContent?.trim()
      if (text) parts.push(text)
    })
    if (!parts.length) {
      group.querySelectorAll("input, textarea").forEach(input => {
        const text = String(input.value ?? "").trim()
        if (text) parts.push(text)
      })
    }

    let merged = ""
    if (parts.length >= 2) {
      merged = `${parts[0]} - ${parts[1]}`
    } else if (parts.length === 1) {
      merged = parts[0]
    }

    const span = createPrintTableValue(merged)
    span.classList.add("print-table-range-value")
    span.style.whiteSpace = "nowrap"
    span.style.wordBreak = "normal"
    span.style.overflowWrap = "normal"
    span.style.display = "block"
    span.style.textAlign = "center"
    group.replaceWith(span)
  })
}

const finalizeWpsNoForPrint = clone => {
  clone.querySelectorAll(".wps-no-row .wps-no-field").forEach(formItem => {
    const autocomplete = formItem.querySelector(".el-autocomplete")
    const existingField = formItem.querySelector(".print-field")
    let printField = existingField

    if (!printField && autocomplete) {
      const input = autocomplete.querySelector("input")
      const value = String(input?.value ?? "").trim()
      printField = createPrintField(value, { flexFill: false })
      printField.classList.add("wps-no-print-value")
      autocomplete.replaceWith(printField)
    } else if (printField) {
      printField.classList.add("wps-no-print-value")
    }

    if (!printField) return

    formItem
      .querySelectorAll(".el-autocomplete, .el-input, .el-input__wrapper, input")
      .forEach(el => {
        if (el !== printField && !printField.contains(el)) {
          el.remove()
        }
      })

    printField.classList.remove("flex-fill")
    printField.style.display = "inline-block"
    printField.style.width = "auto"
    printField.style.flex = "1 1 auto"
    printField.style.minWidth = "60px"
    printField.style.border = "none"
    printField.style.borderBottom = "1px solid #333"
    printField.style.boxShadow = "none"
    printField.style.outline = "none"
    printField.style.background = "transparent"
    printField.style.verticalAlign = "bottom"

    const content = formItem.querySelector(".el-form-item__content")
    if (content) {
      content.style.border = "none"
      content.style.borderBottom = "none"
      content.style.boxShadow = "none"
      if (printField.parentElement !== content) {
        content.replaceChildren(printField)
      }
    }
  })

  clone.querySelectorAll(".wps-no-row").forEach(row => {
    row.style.flexWrap = "nowrap"
    row.style.alignItems = "baseline"
  })
}

const JOINTS_SKETCH_PRINT_IMAGE_MAX_HEIGHT = "260px"

function hasJointsSketchImage(origin) {
  const path = String(jdImgPath.value ?? "").trim()
  if (path) return true
  const img = origin.querySelector(".joints-sketch .image-upload-container img")
  const src = String(img?.getAttribute("src") ?? img?.src ?? "").trim()
  return Boolean(src)
}

const finalizeJointsSketchForPrint = (origin, clone) => {
  const sketch = clone.querySelector(".joints-sketch")
  if (!sketch) return

  sketch.querySelector('input[type="file"]')?.remove()
  sketch.style.setProperty("border", "none", "important")
  sketch.style.setProperty("padding", "0", "important")
  sketch.style.setProperty("max-width", "100%", "important")
  sketch.style.setProperty("overflow", "visible", "important")

  const container = sketch.querySelector(".image-upload-container")
  if (!hasJointsSketchImage(origin)) {
    sketch.classList.add("joints-sketch--no-image")
    container?.remove()
    return
  }

  sketch.classList.add("joints-sketch--has-image")

  if (container) {
    container.querySelector(".upload-placeholder")?.remove()
    container.style.setProperty("min-height", "0", "important")
    container.style.setProperty("height", "auto", "important")
    container.style.setProperty("border", "1px solid #dcdfe6", "important")
    container.style.setProperty("border-bottom", "none", "important")
    container.style.setProperty("background", "#fff", "important")
    container.style.setProperty("padding", "2px", "important")
    container.style.setProperty("overflow", "visible", "important")
  }

  sketch.querySelectorAll("img").forEach(img => {
    const src = img.getAttribute("src")
    if (src && !src.startsWith("http") && !src.startsWith("data:")) {
      img.setAttribute("src", window.location.origin + src)
    }
    img.style.setProperty("max-width", "100%", "important")
    img.style.setProperty("width", "100%", "important")
    img.style.setProperty("max-height", JOINTS_SKETCH_PRINT_IMAGE_MAX_HEIGHT, "important")
    img.style.setProperty("height", "auto", "important")
    img.style.setProperty("object-fit", "contain", "important")
    img.style.setProperty("display", "block", "important")
  })

  sketch.querySelectorAll(".el-image").forEach(elImage => {
    elImage.style.setProperty("width", "100%", "important")
    elImage.style.setProperty("max-width", "100%", "important")
    elImage.style.setProperty("height", "auto", "important")
    elImage.style.setProperty("overflow", "visible", "important")
  })
}

const finalizePositionsFieldRowsForPrint = clone => {
  clone.querySelectorAll(".positions-field-row").forEach(row => {
    row.style.display = "flex"
    row.style.flexWrap = "nowrap"
    row.style.alignItems = "center"
    row.style.width = "100%"
    row.style.minWidth = "0"
    row.style.overflow = "visible"
  })

  clone.querySelectorAll(".positions-checkbox-row").forEach(row => {
    const formItem = row.querySelector(".el-form-item")
    const content = row.querySelector(".el-form-item__content")
    if (formItem) {
      formItem.style.flex = "0 1 auto"
      formItem.style.width = "auto"
      formItem.style.minWidth = "0"
      formItem.style.marginBottom = "0"
    }
    if (content) {
      content.style.display = "inline-flex"
      content.style.flex = "0 0 auto"
      content.style.flexWrap = "nowrap"
      content.style.alignItems = "center"
      content.style.width = "auto"
      content.style.whiteSpace = "nowrap"
      content.style.lineHeight = "20px"
    }
    row.querySelectorAll(".el-checkbox").forEach(checkbox => {
      checkbox.style.display = "inline-flex"
      checkbox.style.flex = "0 0 auto"
      checkbox.style.flexShrink = "0"
      checkbox.style.whiteSpace = "nowrap"
      checkbox.style.marginRight = "8px"
      checkbox.style.borderBottom = "none"
      checkbox.style.height = "auto"
      checkbox.style.alignItems = "center"
      const label = checkbox.querySelector(".el-checkbox__label")
      if (label) {
        label.style.whiteSpace = "nowrap"
        label.style.borderBottom = "none"
        label.style.lineHeight = "20px"
        label.style.paddingLeft = "4px"
      }
    })
  })

  clone
    .querySelectorAll(
      ".positions-field-row:not(.positions-checkbox-row) .print-field.block",
    )
    .forEach(field => {
      field.style.display = "block"
      field.style.width = "100%"
      field.style.maxWidth = "100%"
      field.style.boxSizing = "border-box"
      field.style.margin = "0"
      field.style.padding = "0 2px"
      field.style.lineHeight = "20px"
      field.style.minHeight = "20px"
      field.style.verticalAlign = "middle"
    })
}

const finalizeTechniqueFieldRowsForPrint = clone => {
  clone.querySelectorAll(".technique-section .technique-field-row").forEach(row => {
    row.style.display = "flex"
    row.style.flexWrap = "nowrap"
    row.style.alignItems = "center"
    row.style.width = "100%"
    row.style.minWidth = "0"
    row.style.lineHeight = "20px"
    row.style.gap = "4px"

    row.querySelectorAll(":scope > strong").forEach(label => {
      label.style.flexShrink = "0"
      label.style.lineHeight = "20px"
      label.style.alignSelf = "center"
    })

    row.querySelectorAll(":scope > .preheat-field-label").forEach(label => {
      label.style.flex = "0 0 auto"
      label.style.whiteSpace = "nowrap"
      label.style.lineHeight = "20px"
      label.style.alignSelf = "center"
    })
  })

  clone
    .querySelectorAll(".technique-section .technique-field-row .el-form-item")
    .forEach(formItem => {
      formItem.style.flex = "1 1 auto"
      formItem.style.minWidth = "0"
      formItem.style.marginBottom = "0"
      formItem.style.display = "flex"
      formItem.style.alignItems = "center"
      formItem.style.alignSelf = "center"
      const content = formItem.querySelector(".el-form-item__content")
      if (content) {
        content.style.display = "flex"
        content.style.alignItems = "center"
        content.style.width = "100%"
        content.style.minWidth = "0"
        content.style.lineHeight = "20px"
        content.style.marginLeft = "0"
      }
    })

  clone
    .querySelectorAll(".technique-section .technique-field-row .print-field")
    .forEach(field => {
      field.style.display = "block"
      field.style.width = "100%"
      field.style.maxWidth = "100%"
      field.style.lineHeight = "20px"
      field.style.minHeight = "20px"
      field.style.verticalAlign = "middle"
      field.style.margin = "0"
      field.style.padding = "0 2px"
      field.style.boxSizing = "border-box"
      field.style.alignSelf = "center"
    })
}

/** 固定预热区域的打印布局，并保证长说明文本能够在字段内换行。 */
const finalizePreheatFieldRowsForPrint = clone => {
  clone.querySelectorAll(".preheat-section .preheat-field-row").forEach(row => {
    row.style.display = "flex"
    row.style.flexWrap = "nowrap"
    row.style.alignItems = "center"
    row.style.width = "100%"
    row.style.minWidth = "0"
    row.style.lineHeight = "20px"
    row.style.gap = "4px"
    row.style.fontSize = "11px"

    row.querySelectorAll(":scope > strong").forEach(label => {
      label.style.flexShrink = "0"
      label.style.lineHeight = "20px"
      label.style.alignSelf = "center"
    })
  })

  clone
    .querySelectorAll(".preheat-section .preheat-field-row .el-form-item")
    .forEach(formItem => {
      formItem.style.flex = "1 1 auto"
      formItem.style.minWidth = "0"
      formItem.style.marginBottom = "0"
      formItem.style.display = "flex"
      formItem.style.alignItems = "center"
      formItem.style.alignSelf = "center"
      const content = formItem.querySelector(".el-form-item__content")
      if (content) {
        content.style.display = "flex"
        content.style.flexWrap = "nowrap"
        content.style.alignItems = "center"
        content.style.width = "100%"
        content.style.minWidth = "0"
        content.style.lineHeight = "20px"
        content.style.marginLeft = "0"
      }
    })

  clone
    .querySelectorAll(".preheat-section .preheat-field-row .print-field")
    .forEach(field => {
      field.style.flex = "1 1 auto"
      field.style.display = "block"
      field.style.width = "auto"
      field.style.maxWidth = "100%"
      field.style.minWidth = "0"
      field.style.lineHeight = "20px"
      field.style.minHeight = "20px"
      field.style.verticalAlign = "middle"
      field.style.margin = "0"
      field.style.padding = "0 2px"
      field.style.boxSizing = "border-box"
      field.style.alignSelf = "center"

      if (field.classList.contains("block")) {
        field.classList.add("preheat-multiline-print")
        field.style.height = "auto"
        field.style.whiteSpace = "pre-wrap"
        field.style.wordBreak = "break-word"
        field.style.overflowWrap = "anywhere"
        field.style.lineHeight = "1.35"
        field.style.padding = "1px 2px"
        field.style.alignSelf = "stretch"
      }
    })

  clone.querySelectorAll(".preheat-section .preheat-unit").forEach(unit => {
    unit.style.flex = "0 0 auto"
    unit.style.margin = "0 0 0 2px"
    unit.style.padding = "0"
    unit.style.lineHeight = "20px"
    unit.style.fontSize = "12px"
    unit.style.color = "#000"
    unit.style.alignSelf = "center"
    unit.style.whiteSpace = "nowrap"
  })
}

const finalizeBaseMetalsSectionForPrint = clone => {
  const section = clone.querySelector(".base-metals-section")
  if (!section) return

  section.style.overflow = "visible"
  section.style.height = "auto"

  const hostCell = section.closest("td, th")
  if (hostCell) {
    hostCell.style.overflow = "visible"
    hostCell.style.height = "auto"
    hostCell.style.maxHeight = "none"
    hostCell.style.whiteSpace = "normal"
    hostCell.style.wordBreak = "break-word"
  }
  const hostRow = section.closest("tr")
  if (hostRow) {
    hostRow.style.height = "auto"
    hostRow.style.overflow = "visible"
  }

  section.querySelectorAll(".company-info").forEach(row => {
    row.style.display = "flex"
    row.style.flexWrap = "wrap"
    row.style.alignItems = "baseline"
    row.style.width = "100%"
    row.style.overflow = "visible"
    row.style.lineHeight = "1.35"
    row.style.rowGap = "2px"
  })

  section.querySelectorAll(".company-info > strong").forEach(label => {
    label.style.whiteSpace = "normal"
    label.style.wordBreak = "break-word"
    label.style.overflowWrap = "anywhere"
    label.style.flexShrink = "0"
    label.style.lineHeight = "1.35"
  })

  section.querySelectorAll(".el-form-item").forEach(formItem => {
    const prop = formItem.getAttribute("prop") || ""
    const formKey = FORM_PROP_ALIASES[prop] || prop
    const formValue = Object.prototype.hasOwnProperty.call(form.value, formKey)
      ? String(form.value[formKey] ?? "").trim()
      : ""
    const compact = [
      "baseMetalPNo1",
      "baseMetalGroupNo1",
      "baseMetalPNo2",
      "baseMetalGroupNo2",
    ].includes(formKey)

    formItem.style.setProperty("flex", "0 0 auto", "important")
    formItem.style.setProperty("flex-shrink", "0", "important")
    formItem.style.setProperty("width", "auto", "important")
    formItem.style.setProperty("min-width", "0", "important")
    formItem.style.setProperty("max-width", "none", "important")
    formItem.style.marginBottom = "0"
    formItem.style.overflow = "visible"
    formItem.style.setProperty("display", "inline-flex", "important")
    formItem.style.alignItems = "baseline"

    const content = formItem.querySelector(".el-form-item__content")
    if (content) {
      content.style.setProperty("flex", "0 0 auto", "important")
      content.style.setProperty("flex-shrink", "0", "important")
      content.style.setProperty("display", "inline-flex", "important")
      content.style.setProperty("width", "auto", "important")
      content.style.setProperty("min-width", "0", "important")
      content.style.setProperty("max-width", "none", "important")
      content.style.overflow = "visible"
      content.style.alignItems = "baseline"
      content.style.marginLeft = "0"
      content.style.lineHeight = "1.35"
    }

    const existingField = formItem.querySelector(".print-field, .base-metal-print-field")
    const displayValue = formValue || existingField?.textContent?.trim() || ""
    if (existingField && displayValue) {
      existingField.textContent = displayValue
      existingField.classList.remove("empty", "flex-fill", "block")
      applyBaseMetalPrintFieldStyles(existingField, displayValue, { compact })
    } else if (!existingField && displayValue) {
      const printEl = createBaseMetalPrintField(displayValue)
      applyBaseMetalPrintFieldStyles(printEl, displayValue, { compact })
      const control = formItem.querySelector(".el-input, .el-textarea, input, textarea")
      if (control) {
        control.replaceWith(printEl)
      } else if (content) {
        content.appendChild(printEl)
      }
    } else if (existingField) {
      applyBaseMetalPrintFieldStyles(existingField, displayValue, { compact })
    }
  })
}

const finalizeFillerMetalsFooterForPrint = clone => {
  clone.querySelectorAll("tr.filler-metals-footer").forEach(row => {
    row.style.height = "auto"
    row.style.pageBreakInside = "auto"
    row.style.breakInside = "auto"
  })

  clone.querySelectorAll(".filler-metals-footer td").forEach(cell => {
    cell.style.height = "auto"
    cell.style.minHeight = "0"
    cell.style.maxHeight = "none"
    cell.style.overflow = "visible"
    cell.style.verticalAlign = "top"
  })

  clone.querySelectorAll(".filler-metals-footer-line").forEach(line => {
    line.style.display = "flex"
    line.style.alignItems = "flex-start"
    line.style.width = "100%"
    line.style.height = "auto"
    line.style.minHeight = "0"
    line.style.overflow = "visible"
    line.style.marginBottom = "4px"
    line.style.gap = "4px"
    line.style.lineHeight = "1.35"
  })

  clone.querySelectorAll(".filler-metals-footer-input").forEach(formItem => {
    formItem.style.display = "block"
    formItem.style.flex = "1 1 auto"
    formItem.style.minWidth = "0"
    formItem.style.width = "auto"
    formItem.style.height = "auto"
    formItem.style.minHeight = "0"
    formItem.style.marginBottom = "0"
    formItem.style.overflow = "visible"
    formItem.style.alignSelf = "stretch"
    const content = formItem.querySelector(".el-form-item__content")
    if (content) {
      content.style.display = "block"
      content.style.width = "100%"
      content.style.height = "auto"
      content.style.minHeight = "0"
      content.style.overflow = "visible"
      content.style.lineHeight = "1.35"
      content.style.marginLeft = "0"
    }
  })

  clone
    .querySelectorAll(
      ".filler-metals-footer .filler-footer-print-field, .filler-metals-footer .print-field.block",
    )
    .forEach(field => {
      field.style.display = "block"
      field.style.width = "100%"
      field.style.maxWidth = "100%"
      field.style.whiteSpace = "pre-wrap"
      field.style.wordBreak = "break-word"
      field.style.overflowWrap = "anywhere"
      field.style.overflow = "visible"
      field.style.height = "auto"
      field.style.minHeight = "20px"
      field.style.lineHeight = "1.35"
      field.style.textAlign = "left"
      field.style.boxSizing = "border-box"
      field.style.borderBottom = "1px solid #333"
      field.style.padding = "0 2px 1px"
      field.style.margin = "0"
    })
}

/** 统一普通打印字段的居中展示，保留预热说明类长文本的左对齐换行。 */
const finalizeAllPrintContentCenterForPrint = clone => {
  clone
    .querySelectorAll(
      ".print-field:not(.filler-footer-print-field):not(.preheat-multiline-print), .print-table-value, .print-filler-value, .pqr-no-value, .flow-rate-wrap .print-field",
    )
    .forEach(el => {
      el.style.textAlign = "center"
    })
}

/** 为页眉签名和日期字段恢复打印时需要的下划线与弹性宽度。 */
const finalizeHeaderSignatureFieldsForPrint = clone => {
  clone
    .querySelectorAll(".header-signature-field, .header-date-field")
    .forEach(wrapper => {
      let field = wrapper.querySelector(".print-field")

      if (!field) {
        const legacyControl = wrapper.querySelector(".el-date-editor, .el-input")
        if (legacyControl) {
          field = createPrintField(legacyControl.textContent?.trim() || "", {
            flexFill: true,
          })
          legacyControl.replaceWith(field)
        }
      }

      if (!field) return

      wrapper.style.flex = "1 1 0"
      wrapper.style.minWidth = "0"
      field.style.display = "block"
      field.style.flex = "1 1 auto"
      field.style.width = "100%"
      field.style.minWidth = "0"
      field.style.minHeight = "20px"
      field.style.lineHeight = "20px"
      field.style.borderBottom = "1px solid #333"
      field.style.boxSizing = "border-box"
    })
}

const finalizeGasAreaForPrint = clone => {
  convertGasRemarkAreaForPrint(clone)

  clone.querySelectorAll(".gas-remark-area .gas-inner-table tbody tr").forEach(row => {
    row.style.height = "auto"
  })

  clone.querySelectorAll(".gas-remark-area .gas-inner-table tbody td").forEach(cell => {
    cell.style.height = "auto"
    cell.style.verticalAlign = "middle"
    cell.style.overflow = "visible"
    cell.style.textAlign = "center"
  })

  clone
    .querySelectorAll(".gas-remark-area .gas-inner-table tbody td:first-child")
    .forEach(cell => {
      cell.style.textAlign = "left"
    })

  clone.querySelectorAll(".gas-remark-area .el-form-item").forEach(formItem => {
    formItem.style.display = "block"
    formItem.style.width = "100%"
    formItem.style.marginBottom = "0"
  })

  clone
    .querySelectorAll(
      ".gas-remark-area .print-field, .gas-remark-area .gas-flow-rate-print",
    )
    .forEach(field => {
      applyGasPrintFieldStyles(field)
    })
}

const finalizeElectricalTableForPrint = clone => {
  const table = clone.querySelector(".electrical-table")
  if (!table) return

  applyElectricalFooterUnderlines(table)

  table
    .querySelectorAll(".print-field:not(.electrical-footer-underline)")
    .forEach(field => {
      const replacement = createPrintTableValue(field.textContent?.trim() || "")
      field.replaceWith(replacement)
    })

  table.querySelectorAll(".el-form-item").forEach(formItem => {
    if (formItem.closest(".base-metal-group-fields")) return
    if (formItem.closest(".electrical-footer")) return
    const printValue = formItem.querySelector(".print-table-value")
    if (printValue) {
      formItem.replaceWith(printValue)
    }
  })

  collapseElectricalRangeGroups(table)

  table
    .querySelectorAll(".print-table-value:not(.print-table-range-value)")
    .forEach(span => {
      if (span.closest(".electrical-footer")) return
      span.style.display = "block"
      span.style.width = "100%"
      span.style.maxWidth = "100%"
      span.style.whiteSpace = "pre-wrap"
      span.style.wordBreak = "break-all"
      span.style.overflowWrap = "anywhere"
      span.style.overflow = "visible"
      span.style.height = "auto"
      span.style.lineHeight = "1.35"
      span.style.textAlign = "center"
      span.style.border = "none"
      span.style.borderBottom = "none"
      span.style.boxShadow = "none"
    })

  table.querySelectorAll(".print-table-range-value").forEach(span => {
    span.style.display = "block"
    span.style.width = "100%"
    span.style.whiteSpace = "nowrap"
    span.style.wordBreak = "normal"
    span.style.overflowWrap = "normal"
    span.style.overflow = "visible"
    span.style.textAlign = "center"
    span.style.lineHeight = "1.35"
    span.style.border = "none"
    span.style.borderBottom = "none"
    span.style.boxShadow = "none"
  })

  table.querySelectorAll(".print-field.electrical-footer-underline").forEach(span => {
    span.style.flex = "1 1 auto"
    span.style.width = "auto"
    span.style.maxWidth = "100%"
    span.style.minWidth = "0"
    span.style.display = "inline-block"
    span.style.verticalAlign = "baseline"
    span.style.textAlign = "center"
    span.style.whiteSpace = "pre-wrap"
    span.style.wordBreak = "break-word"
    span.style.overflowWrap = "anywhere"
    span.style.overflow = "visible"
    span.style.lineHeight = "1.35"
    span.style.border = "none"
    span.style.borderBottom = "1px solid #333"
    span.style.boxShadow = "none"
    span.style.minHeight = "20px"
  })

  const footer = table.querySelector(".electrical-footer")
  if (footer) {
    footer.querySelectorAll(".electrical-footer-row").forEach(row => {
      row.style.display = "flex"
      row.style.flexWrap = "nowrap"
      row.style.alignItems = "baseline"
      row.style.width = "100%"
      row.style.minWidth = "0"
    })
    footer.querySelectorAll(".electrical-footer-label").forEach(label => {
      label.style.whiteSpace = "nowrap"
      label.style.flexShrink = "0"
    })
  }

  table.querySelectorAll(".border-cell").forEach(cell => {
    cell.style.height = "auto"
    cell.style.minHeight = "0"
    cell.style.maxHeight = "none"
    cell.style.overflow = "visible"
    cell.style.verticalAlign = "middle"
    if (cell.closest(".electrical-footer")) {
      cell.style.wordBreak = "normal"
      cell.style.overflowWrap = "normal"
    } else if (!cell.querySelector(".print-table-range-value")) {
      cell.style.wordBreak = "break-word"
      cell.style.overflowWrap = "anywhere"
    } else {
      cell.style.wordBreak = "normal"
      cell.style.overflowWrap = "normal"
      cell.style.whiteSpace = "nowrap"
    }
  })

  table.querySelectorAll("tr").forEach(row => {
    row.style.height = "auto"
    row.style.pageBreakInside = "auto"
    row.style.breakInside = "auto"
  })

  table
    .querySelectorAll(".el-textarea, .el-input, textarea, .el-textarea__inner")
    .forEach(el => {
      el.style.border = "none"
      el.style.borderBottom = "none"
      el.style.boxShadow = "none"
      el.style.overflow = "visible"
      el.style.height = "auto"
    })
}

const buildElementPairs = (origin, clone, selector) => {
  const originEls = [...origin.querySelectorAll(selector)]
  const cloneEls = [...clone.querySelectorAll(selector)]
  return cloneEls.map((cloneEl, index) => ({
    cloneEl,
    originEl: originEls[index],
  }))
}

const syncCloneControlValues = (origin, clone) => {
  const originControls = origin.querySelectorAll(
    "input:not([type='file']), textarea, select",
  )
  const cloneControls = clone.querySelectorAll(
    "input:not([type='file']), textarea, select",
  )
  originControls.forEach((control, index) => {
    const cloneControl = cloneControls[index]
    if (!cloneControl) return
    cloneControl.value = control.value
    cloneControl.setAttribute("value", control.value)
    if (cloneControl.tagName === "TEXTAREA") {
      cloneControl.textContent = control.value
    }
  })
}

const removePrintHiddenElements = clone => {
  clone
    .querySelectorAll(
      "input[type='file'], .defect-select-hidden, .el-select, .el-button, .el-tag, button, .filler-col-remove-icon, .onadd, .gas-remark-add, .el-upload, .el-input__suffix, .el-input__prefix, .el-select__suffix, .el-select__caret, .el-select__icon, .el-autocomplete__suffix, .el-input-number__decrease, .el-input-number__increase",
    )
    .forEach(el => el.remove())
}

const shouldSkipPrintControl = el => !el?.isConnected || !!el.closest(".value-col")

const convertAllControlsToPrintFields = (origin, clone) => {
  const replaceBySelector = (selector, handler) => {
    const originEls = [...origin.querySelectorAll(selector)]
    const cloneEls = [...clone.querySelectorAll(selector)]
    cloneEls.forEach((cloneEl, index) => {
      if (!cloneEl.isConnected || shouldSkipPrintControl(cloneEl)) return
      handler(cloneEl, originEls[index])
    })
  }

  replaceBySelector(".el-autocomplete", (cloneEl, originEl) => {
    if (cloneEl.closest(".wps-no-row")) return
    const input = cloneEl.querySelector("input")
    const value = String(input?.value ?? "").trim()
    const inGasArea = !!cloneEl.closest(".gas-remark-area")
    const noBorder = inGasArea ? false : isNoBorderControl(cloneEl)
    cloneEl.replaceWith(
      createPrintField(value, {
        noBorder,
        block: inGasArea,
        flexFill: false,
      }),
    )
  })

  replaceBySelector(".el-textarea", (cloneEl, originEl) => {
    replaceControlWithPrintField(cloneEl, originEl, {
      block: !cloneEl.closest(".electrical-table"),
      table: !!cloneEl.closest(".electrical-table"),
    })
  })

  replaceBySelector(".el-input", (cloneEl, originEl) => {
    if (cloneEl.closest(".el-autocomplete")) return
    if (cloneEl.classList.contains("el-date-editor")) return
    if (isInnerFlowRateInputPart(cloneEl)) return
    const flowRateRoot = getFlowRateInputRoot(cloneEl)
    const targetEl = flowRateRoot || cloneEl
    const originTarget = getFlowRateInputRoot(originEl) || originEl
    if (cloneEl.querySelector("textarea")) {
      replaceControlWithPrintField(cloneEl, originEl, {
        block: true,
        table: !!cloneEl.closest(".electrical-table"),
      })
      return
    }
    const append = targetEl.querySelector(".el-input-group__append")
    const value = resolvePrintFieldValue(targetEl, originTarget)
    const noBorder = isNoBorderControl(cloneEl)
    const flexFill = shouldFlexFillPrintField(originEl || cloneEl)
    if (targetEl.closest(".electrical-table")) {
      if (isElectricalFooterControl(targetEl)) {
        targetEl.replaceWith(createElectricalFooterPrintField(value))
      } else {
        targetEl.replaceWith(createPrintTableValue(value))
      }
      return
    }
    if (append?.textContent?.trim()) {
      if (targetEl.closest(".gas-remark-area")) {
        targetEl.replaceWith(
          createGasFlowRatePrintField(value, append.textContent.trim()),
        )
      } else {
        targetEl.replaceWith(createFlowRatePrintWrap(value, append.textContent.trim()))
      }
      return
    }
    replaceControlWithPrintField(cloneEl, originEl, {
      table: !!cloneEl.closest(".electrical-table"),
    })
  })
}

const stripOrphanNativeInputs = clone => {
  clone.querySelectorAll("input:not([type='hidden']), textarea").forEach(native => {
    if (!native.isConnected || native.closest(".value-col")) return
    if (native.closest(".wps-no-row")) return

    const formItem = native.closest(".el-form-item")
    if (formItem?.querySelector(".print-field")) {
      native.remove()
      return
    }

    const value = String(native.value ?? "").trim()
    if (native.closest(".electrical-table")) {
      if (isElectricalFooterControl(native)) {
        native.replaceWith(createElectricalFooterPrintField(value))
      } else {
        native.replaceWith(createPrintTableValue(value))
      }
      return
    }
    const block = native.tagName === "TEXTAREA"
    const inFillerFooter = !!native.closest(".filler-metals-footer")
    const inBaseMetals = !!native.closest(".base-metals-section")
    if (inFillerFooter) {
      native.replaceWith(createFillerFooterPrintField(value))
      return
    }
    if (inBaseMetals) {
      native.replaceWith(createBaseMetalPrintField(value))
      return
    }
    native.replaceWith(
      createPrintField(value, {
        block,
        flexFill: shouldFlexFillPrintField(native),
      }),
    )
  })
}

const copyComputedStylesForPrint = (origin, clone) => {
  const originElements = [origin, ...origin.querySelectorAll("*")]
  const cloneElements = [clone, ...clone.querySelectorAll("*")]
  const styleProps = [
    "display",
    "flex",
    "flexDirection",
    "flexWrap",
    "flexGrow",
    "flexShrink",
    "flexBasis",
    "alignItems",
    "alignSelf",
    "justifyContent",
    "gap",
    "width",
    "height",
    "minWidth",
    "minHeight",
    "maxWidth",
    "maxHeight",
    "padding",
    "paddingTop",
    "paddingRight",
    "paddingBottom",
    "paddingLeft",
    "margin",
    "marginTop",
    "marginRight",
    "marginBottom",
    "marginLeft",
    "fontSize",
    "fontFamily",
    "fontWeight",
    "fontStyle",
    "lineHeight",
    "letterSpacing",
    "textAlign",
    "textDecoration",
    "verticalAlign",
    "whiteSpace",
    "tableLayout",
    "boxSizing",
    "gridTemplateColumns",
    "gridColumn",
  ]

  originElements.forEach((originEl, index) => {
    const cloneEl = cloneElements[index]
    if (!cloneEl) return
    const computed = getComputedStyle(originEl)
    styleProps.forEach(prop => {
      const value = computed[prop]
      if (value && value !== "initial" && value !== "auto") {
        cloneEl.style[prop] = value
      }
    })
    if (originEl.hasAttribute("colspan")) {
      cloneEl.setAttribute("colspan", originEl.getAttribute("colspan"))
    }
    if (originEl.hasAttribute("rowspan")) {
      cloneEl.setAttribute("rowspan", originEl.getAttribute("rowspan"))
    }
  })
}

const shouldFlexFillPrintField = el => {
  if (
    el?.closest?.(".base-metals-section") ||
    el?.closest?.(".joints-section") ||
    el?.closest?.(".wps-no-row") ||
    el?.closest?.(".pqr-no-row") ||
    el?.closest?.(".filler-metals-footer") ||
    el?.closest?.(".preheat-section") ||
    el?.closest?.(".technique-section") ||
    el?.closest?.(".positions-field-row") ||
    el?.closest?.(".gas-remark-area")
  ) {
    return false
  }
  return !!(
    el?.closest?.(".company-info") ||
    el?.closest?.('td[style*="display: flex"]') ||
    el?.closest?.('div[style*="display: flex"]')
  )
}

const applyPrintBorderStyles = clone => {
  clone.querySelectorAll(".value-row").forEach(row => {
    row.style.maxWidth = "100%"
    row.style.minWidth = "0"
    row.style.boxSizing = "border-box"
    const cols = row.querySelectorAll(".value-col")
    cols.forEach((col, index) => {
      col.style.borderRight = index < cols.length - 1 ? "1px solid #000" : "none"
      col.style.boxSizing = "border-box"
      col.style.minWidth = "0"
      col.style.maxWidth = "100%"
      col.style.overflow = "hidden"
    })
  })

  const applySingleSidedCellBorder = cell => {
    cell.style.border = "none"
    cell.style.borderLeft = "1px solid #000"
    cell.style.borderRight = "1px solid #000"
    cell.style.borderBottom = "1px solid #000"
    cell.style.borderTop = "none"
    cell.style.boxSizing = "border-box"
    cell.style.maxWidth = "100%"
  }

  clone.querySelectorAll(".wps-table .border-cell").forEach(cell => {
    if (cell.closest(".inner-table")) return
    applySingleSidedCellBorder(cell)
  })
  clone.querySelectorAll(".wps-table tbody").forEach(tbody => {
    tbody
      .querySelectorAll(
        ":scope > tr:first-child > td.border-cell, :scope > tr:first-child > th.border-cell",
      )
      .forEach(cell => {
        if (cell.closest(".inner-table")) return
        cell.style.borderTop = "1px solid #000"
      })
  })

  clone.querySelectorAll(".electrical-table .border-cell").forEach(cell => {
    applySingleSidedCellBorder(cell)
  })
  clone
    .querySelectorAll(".electrical-table tr:first-child .border-cell")
    .forEach(cell => {
      cell.style.borderTop = "1px solid #000"
    })

  clone.querySelectorAll(".wps-table-front tr, .wps-table-back tr").forEach(row => {
    const cells = [...row.children].filter(
      el => el.tagName === "TD" || el.tagName === "TH",
    )
    const lastCell = cells[cells.length - 1]
    if (lastCell?.classList?.contains("border-cell")) {
      lastCell.style.borderRight = "1px solid #000"
    }
  })
  clone.querySelectorAll(".wps-table").forEach(table => {
    table.style.width = "100%"
    table.style.maxWidth = "100%"
    table.style.tableLayout = "fixed"
    table.style.boxSizing = "border-box"
  })
}

const isNoBorderControl = el => {
  if (isElectricalFooterControl(el)) return false
  return !!(el?.closest?.(".electrical-table") || el?.closest?.(".value-col"))
}

const replaceControlWithPrintField = (cloneEl, originEl, options = {}) => {
  if (!cloneEl?.isConnected) return
  const sourceEl = originEl || cloneEl
  const { block = false, table = false, filler = false } = options
  const value = resolvePrintFieldValue(cloneEl, originEl)
  const noBorder = isNoBorderControl(sourceEl)
  const flexFill = !block && !table && !filler && shouldFlexFillPrintField(sourceEl)
  const inFillerFooter = !!sourceEl?.closest?.(".filler-metals-footer")
  const inBaseMetals = !!sourceEl?.closest?.(".base-metals-section")
  if (inFillerFooter) {
    cloneEl.replaceWith(createFillerFooterPrintField(value))
  } else if (inBaseMetals) {
    cloneEl.replaceWith(createBaseMetalPrintField(value))
  } else if (table && isElectricalFooterControl(sourceEl)) {
    cloneEl.replaceWith(createElectricalFooterPrintField(value))
  } else if (table) {
    cloneEl.replaceWith(createPrintTableValue(value))
  } else if (filler) {
    cloneEl.replaceWith(createPrintFillerValue(value))
  } else {
    cloneEl.replaceWith(createPrintField(value, { block, noBorder, flexFill }))
  }
}

const sweepRemainingPrintControls = clone => {
  clone.querySelectorAll(".el-textarea").forEach(textarea => {
    if (!textarea.isConnected) return
    if (textarea.closest(".value-col")) return
    replaceControlWithPrintField(textarea, textarea, {
      block: !textarea.closest(".electrical-table"),
      table: !!textarea.closest(".electrical-table"),
    })
  })

  clone.querySelectorAll(".el-input").forEach(input => {
    if (!input.isConnected) return
    if (input.closest(".value-col")) return
    if (input.closest(".el-autocomplete")) return
    if (input.classList.contains("el-date-editor")) return
    if (isInnerFlowRateInputPart(input)) return
    const flowRateRoot = getFlowRateInputRoot(input)
    const targetEl = flowRateRoot || input
    if (input.querySelector("textarea")) {
      replaceControlWithPrintField(input, input, {
        block: true,
        table: !!input.closest(".electrical-table"),
      })
      return
    }
    const append = targetEl.querySelector(".el-input-group__append")
    const value = resolvePrintFieldValue(targetEl, targetEl)
    const noBorder = isNoBorderControl(input)
    const flexFill = shouldFlexFillPrintField(input)
    if (targetEl.closest(".electrical-table")) {
      targetEl.replaceWith(createPrintTableValue(value))
      return
    }
    if (append?.textContent?.trim()) {
      if (targetEl.closest(".gas-remark-area")) {
        targetEl.replaceWith(
          createGasFlowRatePrintField(value, append.textContent.trim()),
        )
      } else {
        targetEl.replaceWith(createFlowRatePrintWrap(value, append.textContent.trim()))
      }
      return
    }
    replaceControlWithPrintField(input, input, {
      table: !!input.closest(".electrical-table"),
    })
  })
}

const APS_PRINT_STYLE_BLOCKLIST = [
  "wps-area",
  "wps-table",
  "value-col",
  "value-row",
  "joints-section",
  "joints-left",
  "joints-sketch",
  "filler-metals",
  "wps-print-page-break",
  "wps-print-frame",
]

const shouldSkipApsPrintStyleSheet = text =>
  APS_PRINT_STYLE_BLOCKLIST.some(token => text.includes(token))

const stripScopedAttributes = root => {
  const strip = el => {
    ;[...el.attributes].forEach(attr => {
      if (attr.name.startsWith("data-v-")) {
        el.removeAttribute(attr.name)
      }
    })
  }
  strip(root)
  root.querySelectorAll("*").forEach(strip)
}

const finalizePrintRootLayout = clone => {
  clone.removeAttribute("id")
  clone.style.setProperty("width", "100%", "important")
  clone.style.setProperty("max-width", "200mm", "important")
  clone.style.setProperty("min-height", "0", "important")
  clone.style.setProperty("height", "auto", "important")
  clone.style.setProperty("margin", "0 auto", "important")
  clone.style.setProperty("padding", "0", "important")
  clone.style.setProperty("display", "block", "important")
  clone.style.setProperty("overflow", "visible", "important")
  clone.style.setProperty("box-shadow", "none", "important")
  clone.style.setProperty("border-radius", "0", "important")
}

const wrapPrintPageSection = (frame, className) => {
  if (!frame || frame.parentElement?.classList?.contains("wps-print-page")) return null
  const page = document.createElement("div")
  page.className = `wps-print-page ${className}`
  page.style.width = "100%"
  page.style.maxWidth = "200mm"
  page.style.minHeight = `${APS_PRINT_PAGE_HEIGHT_MM}mm`
  //page.style.height = `${APS_PRINT_PAGE_HEIGHT_MM}mm`
  page.style.margin = "0 auto"
  page.style.padding = "0"
  page.style.boxSizing = "border-box"
  page.style.display = "flex"
  page.style.flexDirection = "column"
  page.style.justifyContent = "center"
  page.style.alignItems = "center"
  page.style.overflow = "hidden"
  page.style.boxSizing = "border-box"
  frame.parentNode.insertBefore(page, frame)
  page.appendChild(frame)
  return page
}

const wrapPrintTables = clone => {
  clone.querySelectorAll(".wps-table-front, .wps-table-back").forEach(table => {
    if (table.parentElement?.classList?.contains("wps-print-frame")) return
    const frame = document.createElement("div")
    frame.className = "wps-print-frame"
    frame.style.width = "100%"
    frame.style.maxWidth = "100%"
    frame.style.boxSizing = "border-box"
    frame.style.border = "none"
    frame.style.overflow = "visible"
    frame.style.margin = "0"
    frame.style.padding = "0"
    frame.style.flex = "0 0 auto"
    table.parentNode.insertBefore(frame, table)
    frame.appendChild(table)
  })

  clone.querySelectorAll(".wps-table-back").forEach(table => {
    table.style.height = "auto"
    table.style.minHeight = "0"
  })

  const frontFrame = clone.querySelector(".wps-table-front")?.closest(".wps-print-frame")
  const backFrame = clone.querySelector(".wps-table-back")?.closest(".wps-print-frame")
  wrapPrintPageSection(frontFrame, "wps-print-page--front")
  wrapPrintPageSection(backFrame, "wps-print-page--back")

  clone.querySelectorAll(".wps-print-page-break").forEach(el => el.remove())
}

const getPrintDocumentStyles = () => {
  const parts = []
  document.querySelectorAll("style").forEach(style => {
    parts.push(style.outerHTML)
  })
  document.querySelectorAll('link[rel="stylesheet"]').forEach(link => {
    if (link.href) {
      parts.push(`<link rel="stylesheet" href="${link.href}">`)
    }
  })
  return parts.join("\n")
}

/** 打印窗口专用：排除 APS 组件 scoped 样式，避免 210mm 宽度覆盖打印布局 */
const getApsPrintDocumentStyles = () => {
  const parts = []
  document.querySelectorAll("style").forEach(style => {
    const text = style.textContent || ""
    if (shouldSkipApsPrintStyleSheet(text)) return
    parts.push(style.outerHTML)
  })
  document.querySelectorAll('link[rel="stylesheet"]').forEach(link => {
    if (link.href) {
      parts.push(`<link rel="stylesheet" href="${link.href}">`)
    }
  })
  return parts.join("\n")
}

const fillAllControlsFromOrigin = (origin, clone) => {
  const originControls = origin.querySelectorAll(
    "textarea, input:not([type='file']):not([type='hidden'])",
  )
  const cloneControls = clone.querySelectorAll(
    "textarea, input:not([type='file']):not([type='hidden'])",
  )
  originControls.forEach((originControl, index) => {
    const cloneControl = cloneControls[index]
    if (!cloneControl) return
    const value = originControl.value ?? ""
    cloneControl.value = value
    cloneControl.setAttribute("value", value)
    if (cloneControl.tagName === "TEXTAREA") {
      cloneControl.textContent = value
    }
  })
}

const fillFillerMetalValuesFromForm = (origin, clone) => {
  const originRows = origin.querySelectorAll(".value-row")
  const cloneRows = clone.querySelectorAll(".value-row")
  originRows.forEach((originRow, rowIndex) => {
    const cloneRow = cloneRows[rowIndex]
    const item = form.value.fillerMetals?.[rowIndex]
    if (!cloneRow || !item) return

    const cloneCols = cloneRow.querySelectorAll(".value-col")
    let colIndex = 0
    for (let i = 1; i <= 10; i += 1) {
      const key = `value${i}`
      if (!(key in item)) continue
      const cloneCol = cloneCols[colIndex]
      colIndex += 1
      if (!cloneCol) break

      const formValue = String(item[key] ?? "").trim()
      if (!formValue) continue

      const control = cloneCol.querySelector("textarea, .el-input__wrapper input, input")
      if (!control) continue

      control.value = formValue
      control.setAttribute("value", formValue)
      if (control.tagName === "TEXTAREA") {
        control.textContent = formValue
      }
    }
  })
}

const patchEmptyControlsFromOrigin = (origin, clone) => {
  const originItems = [...origin.querySelectorAll(".el-form-item")]
  const cloneItems = [...clone.querySelectorAll(".el-form-item")]
  originItems.forEach((originItem, index) => {
    const cloneItem = cloneItems[index]
    if (!cloneItem) return

    const cloneControl = cloneItem.querySelector(
      "textarea, .el-input__wrapper input, .el-date-editor input, input:not([type='hidden'])",
    )
    const originControl = originItem.querySelector(
      "textarea, .el-input__wrapper input, .el-date-editor input, input:not([type='hidden'])",
    )
    if (!cloneControl || !originControl) return

    const value = String(originControl.value ?? "").trim()
    if (!value) return

    cloneControl.value = value
    cloneControl.setAttribute("value", value)
    if (cloneControl.tagName === "TEXTAREA") {
      cloneControl.textContent = value
    }
  })
}

/**
 * 克隆并预处理打印 DOM：同步控件值、隐藏交互元素，保留原始布局。
 * 注意：必须使用 appendChild 挂载节点，不能用 outerHTML（会丢失 input 值）。
 */
const prepareApsPrintContent = origin => {
  const clone = origin.cloneNode(true)
  clone.querySelectorAll(".el-input__inner, .el-textarea__inner").forEach(el => {
    const value = el.value || el.textContent || ""
    // 预热说明由下拉框与文本域共用值，打印时使用多行字段避免长文本溢出。
    if (el.tagName === "TEXTAREA" && el.closest(".preheat-section")) {
      const field = createPrintField(value, { block: true })
      el.parentElement?.parentElement?.replaceChild(field, el.parentElement)
      return
    }
    const span = document.createElement("span")
    span.textContent = value || ""
    span.style.display = "inline-block"
    span.style.minWidth = "40px"
    span.style.padding = "0 2px"
    span.style.textAlign = "center"
    el.parentElement?.parentElement?.replaceChild(span, el.parentElement)
  })
  fillAllControlsFromOrigin(origin, clone)
  removePrintHiddenElements(clone)
  patchEmptyControlsFromOrigin(origin, clone)
  fillFillerMetalValuesFromForm(origin, clone)
  processFillerMetalsPrintCells(origin, clone)

  const originSelections = origin.querySelectorAll(".el-checkbox, .el-radio")
  const cloneSelections = clone.querySelectorAll(".el-checkbox, .el-radio")
  originSelections.forEach((selection, index) => {
    const cloneSelection = cloneSelections[index]
    if (!cloneSelection) return
    const checked = selection
      .querySelector(".el-checkbox__input, .el-radio__input")
      ?.classList.contains("is-checked")
    const inputEl = cloneSelection.querySelector(".el-checkbox__input, .el-radio__input")
    if (!inputEl) return
    const box = document.createElement("span")
    box.className = `print-selection${checked ? " checked" : ""}`
    box.textContent = checked ? "✓" : ""
    box.border = "1px solid #000000"
    box.background = "#000000"
    inputEl.replaceWith(box)
  })

  processElectricalTableForPrint(clone)

  clone.querySelectorAll(".joints-metal-type .el-form-item").forEach(item => {
    item.style.display = "block"
    item.style.width = "100%"
    item.style.marginLeft = "0"
    item.style.height = "auto"
    const content = item.querySelector(".el-form-item__content")
    if (content) {
      content.style.display = "block"
      content.style.width = "100%"
      content.style.height = "auto"
      content.style.minHeight = "36px"
      content.style.flexWrap = "nowrap"
    }
  })

  const frontTable = clone.querySelector(".wps-table-front")
  const backTable = clone.querySelector(".wps-table-back")
  if (frontTable) {
    frontTable.style.height = "auto"
    frontTable.style.pageBreakAfter = "auto"
    frontTable.style.breakAfter = "auto"
    const thead = frontTable.querySelector("thead")
    const tbody = frontTable.querySelector("tbody")
    if (thead && tbody) {
      while (thead.firstChild) {
        tbody.insertBefore(thead.firstChild, tbody.firstChild)
      }
      thead.remove()
    }
    frontTable
      .querySelectorAll(".value-row textarea, .value-row .el-textarea__inner")
      .forEach(ta => {
        if (ta.closest(".value-col")) return
        ta.style.minHeight = "16px"
        ta.style.lineHeight = "1.15"
        ta.style.padding = "0 2px"
        ta.style.overflow = "hidden"
      })
  }
  if (backTable) {
    backTable.style.height = "auto"
    backTable.style.minHeight = "0"
    backTable.style.pageBreakBefore = "auto"
    backTable.style.breakBefore = "auto"
    const backThead = backTable.querySelector("thead")
    const backTbody = backTable.querySelector("tbody")
    if (backThead && backTbody) {
      while (backThead.firstChild) {
        backTbody.insertBefore(backThead.firstChild, backTbody.firstChild)
      }
      backThead.remove()
    }
  }
  const pageBreak = clone.querySelector(".wps-print-page-break")
  if (pageBreak) {
    pageBreak.style.pageBreakBefore = "always"
    pageBreak.style.breakBefore = "page"
  }
  clone.style.minHeight = "0"
  clone.style.height = "auto"

  convertAllControlsToPrintFields(origin, clone)
  stripOrphanNativeInputs(clone)
  sweepRemainingPrintControls(clone)
  finalizeWpsNoForPrint(clone)
  finalizeGasAreaForPrint(clone)
  finalizeElectricalTableForPrint(clone)
  finalizeJointsSketchForPrint(origin, clone)
  finalizePositionsFieldRowsForPrint(clone)
  finalizeTechniqueFieldRowsForPrint(clone)
  finalizePreheatFieldRowsForPrint(clone)
  finalizeBaseMetalsSectionForPrint(clone)
  finalizeFillerMetalsFooterForPrint(clone)
  finalizeHeaderSignatureFieldsForPrint(clone)
  finalizeAllPrintContentCenterForPrint(clone)
  applyPrintBorderStyles(clone)
  wrapPrintTables(clone)

  clone.classList.add("wps-area--print")
  stripScopedAttributes(clone)
  finalizePrintRootLayout(clone)
  return clone
}

const fitPrintPageContent = (pageEl, { minZoom = 0.72 } = {}) => {
  const frame = pageEl?.querySelector(".wps-print-frame")
  const table = pageEl?.querySelector(".wps-table")
  if (!frame || !table) return

  pageEl.style.width = "100%"
  pageEl.style.maxWidth = "200mm"
  pageEl.style.minHeight = `${APS_PRINT_PAGE_HEIGHT_MM}mm`
  //pageEl.style.height = `${APS_PRINT_PAGE_HEIGHT_MM}mm`
  pageEl.style.margin = "0 auto"
  pageEl.style.padding = "0"
  pageEl.style.boxSizing = "border-box"
  pageEl.style.display = "flex"
  pageEl.style.flexDirection = "column"
  pageEl.style.justifyContent = "center"
  pageEl.style.alignItems = "center"
  pageEl.style.overflow = "hidden"

  frame.style.width = "100%"
  frame.style.maxWidth = "100%"
  frame.style.flex = "0 0 auto"
  frame.style.margin = "0 auto"
  table.style.width = "100%"
  table.style.maxWidth = "100%"
  table.style.height = "auto"
  table.style.minHeight = "0"
  table.style.tableLayout = "fixed"
  table.style.boxSizing = "border-box"

  void pageEl.offsetHeight
  const pageHeightPx = getPrintPageHeightPx(pageEl)
  const targetHeight = pageHeightPx * APS_PRINT_PAGE_FILL_RATIO

 /* frame.style.zoom = "1"
  void frame.offsetHeight

  let contentHeight = measurePrintFrameHeight(frame)
  if (contentHeight <= 0) return

  let zoom = targetHeight / contentHeight
  zoom = Math.max(minZoom, Math.min(APS_PRINT_MAX_ZOOM, zoom))

  if (Math.abs(zoom - 1) > 0.001) {
    frame.style.zoom = String(Number(zoom.toFixed(4)))
    void frame.offsetHeight
    contentHeight = measurePrintFrameHeight(frame)
    if (contentHeight > pageHeightPx * 0.995 && zoom > minZoom) {
      const adjustZoom = zoom * ((pageHeightPx * 0.995) / contentHeight)
      frame.style.zoom = String(Number(Math.max(minZoom, adjustZoom).toFixed(4)))
    }
  } else {
    frame.style.zoom = "1"
  }*/
}

const fitPrintPagesToPaper = doc => {
  remeasureBaseMetalPrintFields(doc)

  const printRoot = doc.querySelector(".wps-area--print")
  if (printRoot) {
    printRoot.style.setProperty("width", "100%", "important")
    printRoot.style.setProperty("max-width", "200mm", "important")
    printRoot.style.setProperty("margin", "0 auto", "important")
  }

  doc.querySelectorAll(".wps-print-page").forEach(pageEl => {
    fitPrintPageContent(pageEl)
  })

  remeasureBaseMetalPrintFields(doc)
}

/**
 * @deprecated 保留兼容，内部转调 fitPrintPagesToPaper
 */
const fitFrontTableToPrintPage = doc => {
  fitPrintPagesToPaper(doc)
}

const openApsPrintWindow = (
  printContent,
  title = "WPS表单",
  { autoClose = false } = {},
) => {
  const printWindow = window.open("", "_blank")
  if (!printWindow) {
    ElMessage.warning("请允许弹出窗口")
    return null
  }

  printWindow.document.open()
  printWindow.document.write(`<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>${title}</title>
  ${getApsPrintDocumentStyles()}
  <style>${APS_PRINT_STYLES}</style>
</head>
<body>
  <div class="print-wrapper">
    <div class="print-content"></div>
  </div>
</body>
</html>`)
  printWindow.document.close()

  const container = printWindow.document.querySelector(".print-content")
  if (container) {
    container.appendChild(printContent)
  }

  const triggerPrint = () => {
    const applyPrintLayout = () => fitPrintPagesToPaper(printWindow.document)
    applyPrintLayout()
    printWindow.addEventListener("beforeprint", applyPrintLayout)
    requestAnimationFrame(() => {
      applyPrintLayout()
      setTimeout(() => {
        applyPrintLayout()
        printWindow.focus()
        printWindow.print()
        if (autoClose) {
          printWindow.onafterprint = () => printWindow.close()
        }
      }, 300)
    })
  }

  if (printWindow.document.readyState === "complete") {
    triggerPrint()
  } else {
    printWindow.onload = triggerPrint
  }

  return printWindow
}

/**
 * 供父组件调用的方法，调用本地打印机打印
 */
const printWpsForm = () => {
  const origin = document.getElementById("wps-area")
  if (!origin) {
    ElMessage.error("未找到打印区域")
    return
  }
  openApsPrintWindow(prepareApsPrintContent(origin), form.value.wpsNo || "WPS表单")
}

/**
 * 浏览器打印导出 PDF
 */
const exportToPdf = () => {
  try {
    const origin = document.getElementById("wps-area")
    if (!origin) {
      ElMessage.error("未找到表单内容")
      return
    }
    openApsPrintWindow(prepareApsPrintContent(origin), form.value.wpsNo || "WPS表单", {
      autoClose: true,
    })
    ElMessage.success("请在打印窗口选择「另存为PDF」")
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

  //   if (/Yes|有/.test(form.value.backing)) {
  //   console.log('包含 Yes 或 有')
  // }
  const hasYes = /Yes|有/.test(form.value.backing)
  if (hasYes) {
    form.value.backingMaterial = "If  Yes 如果有"
    return false
  } else if (form.value.backing == "No 无" && form.value.retainersYn == "No 无") {
    form.value.backingMaterial = "No 无"
  }
}

// 可选：监听下拉菜单显示/隐藏
const handleVisibleChange = async (visible, key) => {
  let params = {
    wpsType: "美标",
  }
  let res = await WPS_G10_get(params)
  if (res.code == 200) {
    otherMaterials.value = res.data[key]
  }
}

const weldingMethodChange = async (visible, rowIndex) => {
  let params = {
    wpsType: "美标",
  }
  let res = await WPS_G13_get(params)
  if (res.code == 200) {
    weldingMethodList.value = res.data["焊接方法"]
  }
}

const qpr = ref(null)
//打开pqr弹框
const handlePqrNoClick = () => {
  qpr.value.open("美标", form.value.pqrNumber)
}

//获取当前 pqr
const selectionprq = pqr => {
  form.value.pqrNumber = Array.isArray(pqr) ? pqr.filter(Boolean).join(",") : pqr || ""
}

const FILLER_METALS_MIN_COLUMN_COUNT = 3
const FILLER_METALS_MAX_COLUMN_COUNT = 5

const getFillerMetalsMaxColumnNum = () => {
  const metals = form.value.fillerMetals
  if (!metals?.length) return FILLER_METALS_MIN_COLUMN_COUNT

  return metals.reduce((max, item) => {
    const nums = Object.keys(item || {})
      .filter(key => /^value\d+$/.test(key))
      .map(key => Number(key.replace("value", "")))
    return Math.max(max, ...nums, 0)
  }, 0)
}

const isRemovableFillerColumn = valueKey => {
  const colNum = Number(String(valueKey ?? "").replace("value", ""))
  return Number.isFinite(colNum) && colNum > FILLER_METALS_MIN_COLUMN_COUNT
}

const addList = () => {
  const metals = form.value.fillerMetals
  if (!metals || metals.length === 0) return

  const maxNum = getFillerMetalsMaxColumnNum()
  if (maxNum >= FILLER_METALS_MAX_COLUMN_COUNT) {
    ElMessage.warning("已是最后一列！")
    return
  }

  const nextKey = `value${maxNum + 1}`

  form.value.fillerMetals = metals.map(item => Object.assign({}, item, { [nextKey]: "" }))
}

const removeFillerColumn = valueKey => {
  if (!isRemovableFillerColumn(valueKey)) return

  const metals = form.value.fillerMetals
  if (!metals?.length) return

  const colNum = Number(String(valueKey ?? "").replace("value", ""))
  proxy.$modal
    .confirm(`确定要删除第 ${colNum} 列吗？`)
    .then(() => {
      form.value.fillerMetals = metals.map(item => {
        const nextItem = { ...item }
        delete nextItem[valueKey]
        return nextItem
      })
    })
    .catch(() => {})
}

// 配置映射
const fillerConfig = {
  "Spec. No. (SFA)": { list: "sfaList", type: "SFA" },
  "AWS No. (Class)": { list: "awsList", type: "Class" },
  "F-No.": { list: "fnoList", type: "F-No" },
  "A-No.": { list: "anoList", type: "A-No" },
  "Size of Filler Metals 填充金属尺寸": { list: "sfmList", type: "填充金属尺寸" },
  "Filler Metal Product Form 填充金属产品形式": {
    list: "fmpfList",
    type: "填充金属产品形式",
  },
  "Supplemental Filler Metal 附加填充金属": { list: "sfmsList", type: "附加填充金属" },
  "Weld Metal 焊缝金属": { list: "wmList", type: "焊缝金属" },
  "Deposited Thickness 熔敷厚度": { list: "dtList", type: "熔敷厚度" },
  "Groove 坡口焊缝": { list: "grooveList", type: "坡口焊缝" },
  "Fillet 角焊缝": { list: "filletList", type: "角焊缝" },
  "Electrode-Flux (Class) 焊丝-焊剂（分类号）": {
    list: "efList",
    type: "焊丝-焊剂（分类号）",
  },
  "Flux Type 焊剂类型": { list: "ftList", type: "焊剂类型" },
  "Flux Trade Name 焊剂商标名称": { list: "ftnList", type: "焊剂商标名称" },
  "Consumable Insert 可熔化嵌条": { list: "cinList", type: "可熔化嵌条" },
}

// 加载下拉
const setSfaChange = async (listKey, itemType) => {
  let params = {
    wpsType: "美标",
  }
  const res = await WPS_G10_get(params)
  if (res.code === 200) {
    fillerMetal.value[listKey] = res.data[itemType]
  }
}
// 焊接方法拼接展示
const setType = value => formatWeldingMethodDisplay(value)

const commaLineText = value => String(value ?? "").replace(/[,，]/g, "\n")

const lineTextToComma = value =>
  String(value ?? "")
    .replace(/[,，]/g, "\n")
    .split("\n")
    .map(item => item.trim())
    .join(",")

const setWeldingMethod = (value, row) => {
  const listItem = buildWeldingMethodListAll().find(res => res.name == value)
  if (!listItem) return
  row.detailClassification = listItem.detailClassification
  row.detailDiameter = listItem.detailDiameter
}

// 右键事件处理函数
const handleRightClick = (e, dom, fieldName) => {
  const targetDoms = e.currentTarget
  proxy.$showRightBubble(e, targetDoms, value => console.log(value), "", "red", {
    moduleName: selectedType.value, // 动态模块名称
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
    flex-wrap: wrap;

    &.pqr-no-row {
      align-items: baseline;
      flex-wrap: nowrap;
    }

    .label {
      white-space: nowrap;
      flex-shrink: 0;
      font-size: 12px;
      line-height: 20px;
    }

    .company-name {
      flex: 1;
      // text-decoration: underline;
      border-bottom: 1px solid #000;
      white-space: nowrap;
      font-size: 12px;
      line-height: 20px;
    }

    :deep(.el-form-item) {
      width: auto;
      flex: 0 0 auto;
      display: inline-flex;
    }

    :deep(.el-form-item__content) {
      width: auto;
      flex: 0 0 auto;
      display: inline-flex;
    }

    :deep(.el-input) {
      width: auto;

      .el-input__wrapper {
        width: auto;

        .el-input__inner {
          width: auto;
          text-align: center;
        }
      }
    }
  }

  .wps-header-pqr-row td {
    vertical-align: top;
  }

  .pqr-no-cell {
    width: 50%;
    vertical-align: top;
  }

  .pqr-no-row {
    align-items: baseline;
    flex-wrap: nowrap;
    width: 100%;
    row-gap: 0;

    .label {
      flex: 0 0 auto;
      width: auto;
      line-height: 1.4;
      white-space: nowrap;
    }

    .pqr-no-field {
      flex: 1 1 auto !important;
      min-width: 0 !important;
      width: auto !important;
      max-width: none !important;
      display: flex !important;

      :deep(.el-form-item__content) {
        flex: 1 1 auto !important;
        width: 100% !important;
        max-width: none !important;
        min-width: 0 !important;
        display: block !important;
        line-height: 1.4;
      }
    }

    .pqr-no-value {
      display: block;
      width: 90% !important;
      max-width: none;
      min-width: 0;
      min-height: 20px;
      border-bottom: 1px solid #000;
      line-height: 1.4;
      font-size: 12px;
      white-space: normal;
      word-break: normal;
      overflow-wrap: break-word;
      padding: 0 2px 2px;
      box-sizing: border-box;
      cursor: pointer;
    }

    .pqr-no-item {
      display: block;
      line-height: 16px;
      text-align: center;
      white-space: normal;
      word-break: break-all;
    }
  }

  .filler-metals-footer {
    td {
      padding: 2px 4px 4px;
      vertical-align: top;
    }

    .filler-metals-footer-line {
      display: flex;
      align-items: flex-start;
      width: 100%;
      font-size: 12px;
      line-height: 1.25;
      margin-bottom: 2px;
      gap: 6px;
    }

    .filler-metals-footer-label {
      flex: 0 0 auto;
      white-space: nowrap;
      line-height: 1.25;
    }

    .filler-metals-footer-input {
      flex: 1 1 auto;
      min-width: 0;
      margin-bottom: 0;
      display: block !important;
      align-items: stretch !important;
      height: auto;
      overflow: visible;

      :deep(.el-form-item__content) {
        display: block !important;
        width: 100%;
        line-height: 1.35 !important;
        height: auto !important;
        min-height: 0;
        overflow: visible;
        margin-left: 0;
        align-items: stretch !important;
      }

      :deep(.el-form-item__content > *) {
        width: 100% !important;
        display: block !important;
      }

      :deep(.aps-filler-footer-autocomplete),
      :deep(.el-autocomplete) {
        width: 100% !important;
        display: block !important;
      }

      :deep(.aps-filler-footer-autocomplete .el-textarea),
      :deep(.el-autocomplete .el-textarea) {
        border: none !important;
        box-shadow: none !important;
        background: transparent !important;
        width: 100% !important;
      }

      :deep(.aps-filler-footer-autocomplete .el-textarea__inner),
      :deep(.el-autocomplete .el-textarea__inner) {
        font-size: 11.5px !important;
        box-shadow: none !important;
        outline: none !important;
        border: none !important;
        border-bottom: 1px solid #333 !important;
        border-radius: 0 !important;
        background: transparent !important;
        padding: 0 2px 1px !important;
        line-height: 1.35 !important;
        text-align: left !important;
        min-height: 16px !important;
        width: 100% !important;
        resize: none !important;
        overflow: hidden;
      }

      :deep(.aps-filler-footer-autocomplete .el-textarea__inner:focus),
      :deep(.el-autocomplete .el-textarea__inner:focus) {
        box-shadow: none !important;
        border-bottom: 1px solid #333 !important;
      }

      :deep(.aps-filler-footer-autocomplete .el-input__wrapper),
      :deep(.el-autocomplete .el-input__wrapper) {
        box-shadow: none !important;
        border: none !important;
        border-radius: 0 !important;
        background: transparent !important;
        border-bottom: 1px solid #333 !important;
        padding: 0 2px !important;
        min-height: 20px !important;
        height: auto !important;
        width: 100% !important;
      }

      :deep(.aps-filler-footer-autocomplete .el-input__inner),
      :deep(.el-autocomplete .el-input__inner) {
        text-align: left !important;
        height: auto !important;
        line-height: 1.35 !important;
      }
    }

    .filler-metals-footer-note {
      display: block;
      font-size: 11px;
      line-height: 1.25;
      word-break: break-word;
      margin-top: 2px;
      padding-bottom: 2px;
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

  :deep(.el-textarea) {
    .el-textarea__inner {
      text-align: center;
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
        text-align: center;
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

/* 横向均分排列 */
.value-row {
  display: flex;
  width: 100%;
  height: 100%;
}

/* 每一列均分、居中、自带竖线 */
.value-col {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  // padding: 6px 4px;
  border-right: 1px solid #ccc;
}

/* 最后一列去掉竖线 */
.value-col:last-child {
  border-right: none;
}

/* 消除 el-form-item 默认边距 */
.value-col :deep(.el-form-item) {
  margin: 0;
  width: 100%;
}

.value-col :deep(.aps-filler-autocomplete) {
  width: 100%;
  display: block;
}

.value-col :deep(.aps-filler-autocomplete .el-textarea) {
  border: none !important;
  box-shadow: none !important;
  background: transparent !important;
}

.value-col :deep(.aps-filler-autocomplete .el-textarea__inner) {
  font-size: 11.5px !important;
  box-shadow: none !important;
  outline: none !important;
  border: none !important;
  border-bottom: none !important;
  border-radius: 0 !important;
  background: transparent !important;
  padding: 0 2px !important;
  line-height: 1.2 !important;
  text-align: center !important;
  resize: none !important;
  min-height: 18px !important;
}

.value-col :deep(.el-form-item__content) {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-left: 0;
}

.filler-value-col--removable {
  position: relative;
  overflow: visible;
  align-items: flex-start;
}

.filler-value-col-inner {
  position: relative;
  width: 100%;
  min-width: 0;
}

.filler-col-remove-icon {
  position: absolute;
  top: 0;
  right: 0;
  z-index: 3;
  display: block;
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background: #fde2e2;
  box-shadow: 0 1px 2px rgba(245, 108, 108, 0.18);
  cursor: pointer;
  transition: background-color 0.15s ease, transform 0.15s ease;
}

.filler-col-remove-icon::before,
.filler-col-remove-icon::after {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  width: 5px;
  height: 1px;
  background: #f56c6c;
  border-radius: 1px;
}

.filler-col-remove-icon::before {
  transform: translate(-50%, -50%) rotate(45deg);
}

.filler-col-remove-icon::after {
  transform: translate(-50%, -50%) rotate(-45deg);
}

.filler-col-remove-icon:hover {
  background: #fab6b6;
  transform: scale(1.05);
}

.filler-col-remove-icon:hover::before,
.filler-col-remove-icon:hover::after {
  background: #c45656;
}

.filler-value-col--removable :deep(.el-form-item) {
  padding-top: 3px;
  box-sizing: border-box;
}

.filler-weld-metal-group-row .filler-weld-metal-label-cell {
  vertical-align: top;
}

.filler-weld-metal-label-stack {
  font-family: Arial, sans-serif;
  font-size: 12px;
  line-height: 1.35;
}

.filler-weld-metal-label-indent-1 {
  padding-left: 12px;
  padding-top: 8px;
}

.filler-weld-metal-label-indent-2 {
  padding-left: 24px;
  padding-top: 8px;
}

.filler-weld-metal-value-stack {
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  justify-content: flex-end;
}

.filler-weld-metal-value-spacer {
  min-height: 16px;
  line-height: 1.35;
}

.filler-weld-metal-value-stack :deep(.el-form-item) {
  width: 100%;
  margin: 0;
}

.wps-table-front td.border-cell[style*="padding:0"] .value-row {
  overflow: visible;
}

.wps-table-front td.border-cell[style*="padding:0"] .value-col.filler-value-col--removable {
  overflow: visible;
}

.joints-section {
  display: flex;
  align-items: flex-start;
  width: 100%;
  max-width: 100%;
  gap: 8px;
  box-sizing: border-box;
  overflow: hidden;
}

.joints-left {
  flex: 0 0 calc(65% - 4px);
  width: calc(65% - 4px);
  max-width: calc(65% - 4px);
  overflow: hidden;
  min-width: 0;
}

.joints-sketch {
  flex: 0 0 calc(35% - 4px);
  width: calc(35% - 4px);
  max-width: calc(35% - 4px);
  min-width: 0;
  min-height: auto;
  border: none;
  box-sizing: border-box;
  padding: 0;
  overflow: hidden;
}

.joints-sketch-header {
  display: flex;
  align-items: flex-start;
  margin-bottom: 6px;
}

.joints-sketch .image-upload-container {
  min-height: 120px;
  max-width: 100%;
  overflow: hidden;
  box-sizing: border-box;

  :deep(.el-image) {
    width: 100% !important;
    max-width: 100% !important;
    display: block;
  }
}

.joints-section .joints-field-row {
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  width: 100%;
  gap: 4px;
  margin-bottom: 2px;
}

.joints-section .company-info.joints-field-row {
  flex-wrap: nowrap;
  align-items: center;
}

.joints-field-label {
  flex: 0 0 auto;
  white-space: nowrap;
  line-height: 20px;
  align-self: center;
}

.joints-section .joints-field-row :deep(.el-form-item) {
  flex: 1 1 auto;
  min-width: 0;
  width: auto;
  max-width: none;
  margin-bottom: 0;
  margin-left: 0;
  display: flex;
  align-items: center;
}

.joints-section .joints-field-row :deep(.el-form-item__content) {
  flex: 1 1 auto;
  width: 100%;
  min-width: 0;
  display: flex;
  align-items: center;
  margin-left: 0;
}

.joints-section .joints-text-input {
  width: 100%;
  max-width: none;
  display: block;

  :deep(.el-input__wrapper) {
    width: 100%;
    box-shadow: none;
    background: transparent;
    border: none;
    border-bottom: 1px solid #333;
    border-radius: 0;
    padding: 0 2px;
  }

  :deep(.el-input__inner) {
    width: 100%;
    height: 20px;
    line-height: 20px;
    padding: 0;
  }
}

.joints-section .aps-joints-autocomplete {
  width: 100%;
  flex: 1 1 auto;
  min-width: 0;

  :deep(.el-textarea) {
    border: none;
    box-shadow: none;
  }

  :deep(.el-textarea__inner) {
    font-size: 11.5px;
    box-shadow: none;
    outline: none;
    border: none;
    border-bottom: 1px solid #333;
    border-radius: 0;
    background: transparent;
    padding: 0 2px;
    line-height: 1.2;
  }

  :deep(.el-textarea__inner:focus) {
    box-shadow: none;
  }
}

.joints-backing-block {
  display: block;
  width: 100%;
  margin-bottom: 2px;
}

.joints-backing-block .joints-backing-head {
  align-items: baseline;
  flex-wrap: wrap;
  gap: 2px 4px;
  line-height: 1.4;
}

.joints-backing-note-line {
  display: block;
  width: 100%;
  margin-top: 2px;
  font-size: 12px;
  line-height: 1.5;
  white-space: normal;
  word-break: break-word;

  strong {
    display: inline;
    font-weight: bold;
    line-height: 1.5;
  }
}

.joints-metal-type {
  margin-top: 2px;
}

.joints-metal-type :deep(.el-form-item__content) {
  display: block;
}

.joints-metal-type :deep(.el-checkbox) {
  margin-bottom: 4px;
}

:deep(.el-textarea__inner) {
  color: #1b65f1 !important;
}

.el-input__wrapper {
  flex: 1 !important;
}

:deep(.el-input__inner) {
  color: #1b65f1 !important;
}
.el-select__wrapper {
  background-color: transparent !important;
  box-shadow: none !important;
  border-radius: 0 !important;
  width: 100% !important;
  min-height: auto !important;
  padding: 0 !important;
}

.el-select__selection.is-near {
  opacity: 0;
}

.el-select__wrapper.is-filterable.el-tooltip__trigger.el-tooltip__trigger {
  background-color: transparent !important;
  box-shadow: none !important;
  border-radius: 0 !important;
  width: 100% !important;
  min-height: auto !important;
  padding: 0 !important;
}

.el-select__selected-item.el-select__placeholder span {
  opacity: 0;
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
</style>

<!-- 全局样式，不加 scoped，用于强制覆盖内联样式 -->
<style lang="scss">
.wps-area {
  input:not([type="checkbox"]):not([type="radio"]):not([type="file"]):not(
      [type="hidden"]
    ),
  textarea,
  .el-input__inner,
  .el-textarea__inner {
    text-align: center !important;
  }

  /* FILLER METALS 底部 Other / Note：覆盖全局居中，恢复下划线左对齐 */
  .filler-metals-footer textarea,
  .filler-metals-footer .el-textarea__inner,
  .filler-metals-footer .el-input__inner {
    text-align: left !important;
  }

  /* BASE METALS Other 其他：左对齐 + 下划线 */
  .base-metals-section .base-metal-other-row textarea,
  .base-metals-section .base-metal-other-row .el-textarea__inner,
  .base-metals-section .base-metal-other-row .el-input__inner,
  .base-metals-section .aps-other-base-metal-autocomplete .el-textarea__inner {
    text-align: left !important;
  }

  .base-metals-section .base-metal-other-row {
    display: flex !important;
    flex-wrap: nowrap !important;
    align-items: flex-start !important;
    width: 100% !important;
    gap: 6px !important;
    margin-top: 2px !important;
    overflow: visible !important;
  }

  .base-metals-section .base-metal-other-label {
    flex: 0 0 auto !important;
    white-space: nowrap !important;
    line-height: 1.35 !important;
    padding-top: 1px !important;
  }

  .base-metals-section .base-metal-other-input {
    flex: 1 1 auto !important;
    min-width: 0 !important;
    width: auto !important;
    max-width: none !important;
    margin-bottom: 0 !important;
    display: block !important;
    overflow: visible !important;
  }

  .base-metals-section .base-metal-other-input .el-form-item__content {
    display: block !important;
    width: 100% !important;
    min-width: 0 !important;
    margin-left: 0 !important;
    line-height: 1.35 !important;
    overflow: visible !important;
  }

  .base-metals-section .aps-other-base-metal-autocomplete {
    width: 100% !important;
    max-width: 600px !important;
    display: block !important;
  }

  .base-metals-section .aps-other-base-metal-autocomplete .el-textarea {
    border: none !important;
    box-shadow: none !important;
    background: transparent !important;
    width: 100% !important;
  }

  .base-metals-section .aps-other-base-metal-autocomplete .el-textarea__inner {
    font-size: 11.5px !important;
    box-shadow: none !important;
    outline: none !important;
    border: none !important;
    border-bottom: 1px solid #333 !important;
    border-radius: 0 !important;
    background: transparent !important;
    padding: 0 2px 1px !important;
    line-height: 1.35 !important;
    min-height: 16px !important;
    width: 100% !important;
    resize: none !important;
  }

  .base-metals-section .aps-other-base-metal-autocomplete .el-textarea__inner:focus {
    box-shadow: none !important;
    border-bottom: 1px solid #333 !important;
  }

  .filler-metals-footer-line {
    display: flex !important;
    flex-wrap: nowrap !important;
    align-items: flex-start !important;
    width: 100% !important;
    min-width: 0 !important;
    gap: 6px !important;
    margin-bottom: 4px !important;
    font-size: 12px !important;
    line-height: 1.35 !important;
  }

  .filler-metals-footer-label {
    flex: 0 0 auto !important;
    white-space: nowrap !important;
    line-height: 1.35 !important;
    padding-top: 1px !important;
  }

  .filler-metals-footer-input {
    flex: 1 1 auto !important;
    min-width: 0 !important;
    width: auto !important;
    margin-bottom: 0 !important;
    display: block !important;
    align-items: stretch !important;
    align-self: stretch !important;
    height: auto !important;
    overflow: visible !important;
  }

  .filler-metals-footer-input .el-form-item__content {
    display: block !important;
    width: 100% !important;
    min-width: 0 !important;
    margin-left: 0 !important;
    line-height: 1.35 !important;
    height: auto !important;
    align-items: stretch !important;
  }

  .filler-metals-footer-input .el-form-item__content > * {
    width: 100% !important;
    max-width: 100% !important;
    display: block !important;
  }

  .filler-metals-footer .aps-filler-footer-autocomplete,
  .filler-metals-footer .el-autocomplete {
    width: 100% !important;
    display: block !important;
    max-width: 100% !important;
  }

  .filler-metals-footer .aps-filler-footer-autocomplete .el-textarea,
  .filler-metals-footer .el-autocomplete .el-textarea {
    border: none !important;
    box-shadow: none !important;
    background: transparent !important;
    width: 100% !important;
  }

  .filler-metals-footer .aps-filler-footer-autocomplete .el-textarea__inner,
  .filler-metals-footer .el-autocomplete .el-textarea__inner {
    font-size: 11.5px !important;
    box-shadow: none !important;
    outline: none !important;
    border: none !important;
    border-bottom: 1px solid #333 !important;
    border-radius: 0 !important;
    background: transparent !important;
    padding: 0 2px 1px !important;
    line-height: 1.35 !important;
    text-align: left !important;
    min-height: 16px !important;
    width: 100% !important;
    resize: none !important;
  }

  .filler-metals-footer .aps-filler-footer-autocomplete .el-textarea__inner:focus,
  .filler-metals-footer .el-autocomplete .el-textarea__inner:focus {
    box-shadow: none !important;
    border-bottom: 1px solid #333 !important;
  }

  .filler-metals-footer .aps-filler-footer-autocomplete .el-input__wrapper,
  .filler-metals-footer .el-autocomplete .el-input__wrapper {
    box-shadow: none !important;
    border: none !important;
    border-radius: 0 !important;
    background: transparent !important;
    border-bottom: 1px solid #333 !important;
    padding: 0 2px !important;
    min-height: 20px !important;
    height: auto !important;
    width: 100% !important;
  }

  .filler-metals-footer .aps-filler-footer-autocomplete .el-input__inner,
  .filler-metals-footer .el-autocomplete .el-input__inner {
    font-size: 11.5px !important;
    text-align: left !important;
    height: auto !important;
    line-height: 1.35 !important;
  }

  .positions-field-row {
    display: flex !important;
    flex-wrap: nowrap !important;
    align-items: center !important;
    width: 100% !important;
    min-width: 0 !important;
  }

  .positions-field-row > strong {
    flex-shrink: 0 !important;
    white-space: nowrap !important;
  }

  .technique-section .technique-field-row {
    display: flex !important;
    flex-wrap: nowrap !important;
    align-items: center !important;
    width: 100% !important;
    min-width: 0 !important;
    line-height: 20px !important;
    gap: 4px !important;
  }

  .technique-section .technique-field-row > strong {
    flex-shrink: 0 !important;
    line-height: 20px !important;
  }

  .technique-section .technique-field-row .el-form-item {
    flex: 1 1 auto !important;
    min-width: 0 !important;
    margin-bottom: 0 !important;
    display: flex !important;
    align-items: center !important;
  }

  .technique-section .technique-field-row :deep(.el-form-item__content) {
    display: flex !important;
    align-items: center !important;
    width: 100% !important;
    min-width: 0 !important;
    line-height: 20px !important;
  }

  .technique-section .aps-technique-autocomplete {
    width: 100%;
  }

  .technique-section .aps-technique-autocomplete .el-textarea {
    border: none !important;
    box-shadow: none !important;
  }

  .technique-section .aps-technique-autocomplete .el-textarea__inner {
    font-size: 11.5px !important;
    box-shadow: none !important;
    outline: none !important;
    border: none !important;
    border-bottom: 1px solid #000 !important;
    border-radius: 0 !important;
    background: transparent !important;
    padding: 0 2px !important;
    line-height: 1.2 !important;
    text-align: center !important;
  }

  .technique-section .aps-technique-autocomplete .el-textarea__inner:focus {
    box-shadow: none !important;
  }

  .technique-section .aps-technique-autocomplete .el-input__wrapper {
    box-shadow: none !important;
    border: none !important;
    border-radius: 0 !important;
    background: transparent !important;
    border-bottom: 1px solid #000 !important;
    padding: 0 2px !important;
  }

  .technique-section .aps-technique-autocomplete .el-input__inner {
    font-size: 11.5px !important;
    text-align: center !important;
  }

  .positions-field-row .aps-positions-autocomplete {
    width: 100% !important;
    display: block !important;
  }

  .positions-field-row .aps-positions-autocomplete .el-textarea {
    border: none !important;
    box-shadow: none !important;
    background: transparent !important;
    width: 100% !important;
  }

  .positions-field-row .aps-positions-autocomplete .el-textarea__inner {
    font-size: 11.5px !important;
    box-shadow: none !important;
    outline: none !important;
    border: none !important;
    border-bottom: 1px solid #333 !important;
    border-radius: 0 !important;
    background: transparent !important;
    padding: 0 2px !important;
    line-height: 1.2 !important;
    text-align: center !important;
    width: 100% !important;
    resize: none !important;
  }

  .positions-field-row .aps-positions-autocomplete .el-input__wrapper {
    box-shadow: none !important;
    border: none !important;
    border-radius: 0 !important;
    background: transparent !important;
    border-bottom: 1px solid #333 !important;
    padding: 0 2px !important;
    width: 100% !important;
  }

  .positions-field-row .aps-positions-autocomplete .el-input__inner {
    font-size: 11.5px !important;
    text-align: center !important;
  }

  .pwht-field-row {
    display: flex !important;
    flex-wrap: nowrap !important;
    align-items: center !important;
    width: 100% !important;
    min-width: 0 !important;
  }

  .pwht-field-row > strong {
    flex-shrink: 0 !important;
    white-space: nowrap !important;
  }

  .pwht-field-row .el-form-item {
    flex: 1 1 auto !important;
    min-width: 0 !important;
    margin-bottom: 0 !important;
    display: flex !important;
    align-items: center !important;
  }

  .pwht-field-row .el-form-item__content {
    display: flex !important;
    align-items: center !important;
    width: 100% !important;
    min-width: 0 !important;
    margin-left: 0 !important;
  }

  .pwht-field-row .aps-pwht-autocomplete {
    width: 100% !important;
    display: block !important;
  }

  .pwht-field-row .aps-pwht-autocomplete .el-textarea {
    border: none !important;
    box-shadow: none !important;
    background: transparent !important;
    width: 100% !important;
  }

  .pwht-field-row .aps-pwht-autocomplete .el-textarea__inner {
    font-size: 11.5px !important;
    box-shadow: none !important;
    outline: none !important;
    border: none !important;
    border-bottom: 1px solid #000 !important;
    border-radius: 0 !important;
    background: transparent !important;
    padding: 0 2px !important;
    line-height: 1.2 !important;
    text-align: center !important;
    width: 100% !important;
    resize: none !important;
  }

  .pwht-field-row .aps-pwht-autocomplete .el-textarea__inner:focus {
    box-shadow: none !important;
    border-bottom: 1px solid #000 !important;
  }

  .pwht-field-row .aps-pwht-autocomplete .el-input__wrapper {
    box-shadow: none !important;
    border: none !important;
    border-radius: 0 !important;
    background: transparent !important;
    border-bottom: 1px solid #000 !important;
    padding: 0 2px !important;
    width: 100% !important;
  }

  .pwht-field-row .aps-pwht-autocomplete .el-input__inner {
    font-size: 11.5px !important;
    text-align: center !important;
  }

  .gas-remark-area .aps-gas-autocomplete {
    width: 100% !important;
    display: block !important;
  }

  .gas-remark-area .aps-gas-autocomplete .el-autocomplete {
    width: 100% !important;
    display: block !important;
  }

  .gas-remark-area .aps-gas-autocomplete .el-input__wrapper {
    box-shadow: none !important;
    border: none !important;
    border-radius: 0 !important;
    background: transparent !important;
    border-bottom: 1px solid #333 !important;
    padding: 0 2px !important;
    min-height: 20px !important;
    height: 20px !important;
    width: 100% !important;
  }

  .gas-remark-area .aps-gas-autocomplete .el-input__inner {
    font-size: 11.5px !important;
    text-align: center !important;
    height: 20px !important;
    line-height: 20px !important;
    padding: 0 !important;
  }

  .gas-remark-area .flow-rate-input.el-input-group {
    --el-input-height: 20px;
    display: inline-flex !important;
    flex-wrap: nowrap !important;
    align-items: center !important;
    width: 100% !important;
    vertical-align: middle !important;
    border: none !important;
    box-shadow: none !important;
    background: transparent !important;
    border-bottom: 1px solid #333 !important;
  }

  .gas-remark-area .flow-rate-input > .el-input__wrapper {
    flex: 1 1 auto !important;
    min-width: 0 !important;
    box-shadow: none !important;
    background: transparent !important;
    border: none !important;
    border-bottom: none !important;
    border-radius: 0 !important;
    padding: 0 2px !important;
    min-height: 20px !important;
    height: 20px !important;
  }

  .gas-remark-area .flow-rate-input .el-input__inner,
  .gas-remark-area .flow-rate-input input {
    height: 20px !important;
    line-height: 20px !important;
    font-size: 11.5px !important;
    text-align: center !important;
    padding: 0 !important;
    background: transparent !important;
  }

  .gas-remark-area .flow-rate-input > .el-input-group__append {
    flex: 0 0 auto !important;
    min-height: 20px !important;
    height: 20px !important;
    padding: 0 2px !important;
    background-color: transparent !important;
    box-shadow: none !important;
    border: none !important;
    border-bottom: none !important;
    border-radius: 0 !important;
    line-height: 20px !important;
    font-size: 10px !important;
    color: #000 !important;
    white-space: nowrap !important;
  }

  .gas-remark-area .el-form-item__content {
    line-height: 20px !important;
  }

  .electrical-footer .aps-electrical-autocomplete {
    width: 100%;
  }

  .electrical-footer .aps-electrical-autocomplete .el-textarea {
    border: none !important;
    box-shadow: none !important;
  }

  .electrical-footer .aps-electrical-autocomplete .el-textarea__inner {
    font-size: 11.5px !important;
    box-shadow: none !important;
    outline: none !important;
    border: none !important;
    border-bottom: 1px solid #333 !important;
    border-radius: 0 !important;
    background: transparent !important;
    padding: 0 2px !important;
    line-height: 1.2 !important;
    text-align: center !important;
  }

  .electrical-footer .aps-electrical-autocomplete .el-textarea__inner:focus {
    box-shadow: none !important;
  }

  .electrical-footer .aps-electrical-autocomplete .el-input__wrapper {
    box-shadow: none !important;
    border: none !important;
    border-radius: 0 !important;
    background: transparent !important;
    border-bottom: 1px solid #333 !important;
    padding: 0 2px !important;
  }

  .electrical-footer .aps-electrical-autocomplete .el-input__inner {
    font-size: 11.5px !important;
    text-align: center !important;
  }

  .preheat-section .preheat-field-row {
    display: flex !important;
    flex-wrap: nowrap !important;
    align-items: center !important;
    width: 100% !important;
    min-width: 0 !important;
    line-height: 20px !important;
    gap: 4px !important;
    font-size: 11px !important;
  }

  .preheat-section .preheat-field-row > strong {
    flex-shrink: 0 !important;
    line-height: 20px !important;
  }

  .preheat-section .preheat-field-label {
    flex: 0 0 auto !important;
    white-space: nowrap !important;
    line-height: 20px !important;
  }

  .preheat-section .preheat-field-row .el-form-item {
    flex: 1 1 auto !important;
    min-width: 0 !important;
    margin-bottom: 0 !important;
    display: flex !important;
    align-items: center !important;
  }

  .preheat-section .preheat-field-row :deep(.el-form-item__content) {
    display: flex !important;
    flex-wrap: nowrap !important;
    align-items: center !important;
    width: 100% !important;
    min-width: 0 !important;
    line-height: 20px !important;
  }

  .preheat-section .preheat-field-row .aps-preheat-autocomplete {
    flex: 1 1 auto !important;
    min-width: 0 !important;
    width: 100% !important;
    display: block !important;
  }

  .preheat-section .preheat-field-row .aps-preheat-autocomplete.preheat-temp-input {
    flex: 0 1 80% !important;
    width: 80% !important;
    max-width: 80% !important;
  }

  .preheat-section .preheat-field-row .aps-preheat-autocomplete .el-textarea {
    border: none !important;
    box-shadow: none !important;
    background: transparent !important;
    width: 100% !important;
  }

  .preheat-section .preheat-field-row .aps-preheat-autocomplete .el-textarea__inner {
    font-size: 11.5px !important;
    box-shadow: none !important;
    outline: none !important;
    border: none !important;
    border-bottom: 1px solid #333 !important;
    border-radius: 0 !important;
    background: transparent !important;
    padding: 0 2px !important;
    line-height: 1.2 !important;
    text-align: center !important;
    width: 100% !important;
    resize: none !important;
  }

  .preheat-section .preheat-field-row .aps-preheat-autocomplete .el-textarea__inner:focus {
    box-shadow: none !important;
    border-bottom: 1px solid #333 !important;
  }

  .preheat-section .preheat-field-row .aps-preheat-autocomplete .el-input__wrapper {
    box-shadow: none !important;
    border: none !important;
    border-radius: 0 !important;
    background: transparent !important;
    border-bottom: 1px solid #333 !important;
    padding: 0 2px !important;
    width: 100% !important;
  }

  .preheat-section .preheat-field-row .aps-preheat-autocomplete .el-input__inner {
    font-size: 11.5px !important;
    text-align: center !important;
  }

  .preheat-section .preheat-unit {
    flex: 0 0 auto !important;
    margin: 0 0 0 2px !important;
    line-height: 20px !important;
    font-size: 12px !important;
    color: #8d9095 !important;
    align-self: center !important;
    white-space: nowrap !important;
  }

  .positions-checkbox-row .el-form-item {
    flex: 0 1 auto !important;
    width: auto !important;
  }

  .positions-checkbox-row .el-form-item__content {
    display: inline-flex !important;
    flex: 0 0 auto !important;
    flex-wrap: nowrap !important;
    align-items: center !important;
    width: auto !important;
    white-space: nowrap !important;
    justify-content: flex-start !important;
  }

  .positions-checkbox-row .el-checkbox {
    display: inline-flex !important;
    flex-shrink: 0 !important;
    white-space: nowrap !important;
    margin-right: 8px !important;
  }

  .joints-section {
    display: flex !important;
    align-items: flex-start !important;
  }

  .joints-sketch-header {
    align-items: flex-start !important;
  }

  .joints-metal-type .el-form-item__content {
    display: block !important;
  }

  .joints-backing-block {
    display: block !important;
    width: 100% !important;
  }

  .joints-backing-block .joints-backing-head {
    align-items: baseline !important;
    line-height: 1.4 !important;
  }

  .joints-backing-note-line {
    display: block !important;
    width: 100% !important;
    margin-top: 2px !important;
    line-height: 1.5 !important;
    white-space: normal !important;
    word-break: break-word !important;

    strong {
      display: inline !important;
      line-height: 1.5 !important;
      height: auto !important;
    }
  }

  .joints-metal-type {
    margin-top: 2px !important;
  }

  .joints-section .joints-field-row {
    display: flex !important;
    align-items: center !important;
    flex-wrap: nowrap !important;
    width: 100% !important;
    gap: 4px !important;
  }

  .joints-section .company-info.joints-field-row {
    flex-wrap: nowrap !important;
    align-items: center !important;
  }

  .joints-field-label {
    flex: 0 0 auto !important;
    white-space: nowrap !important;
    line-height: 20px !important;
    align-self: center !important;
  }

  .joints-section .joints-field-row .el-form-item {
    flex: 1 1 auto !important;
    min-width: 0 !important;
    width: auto !important;
    max-width: none !important;
    margin-bottom: 0 !important;
    margin-left: 0 !important;
    display: flex !important;
    align-items: center !important;
  }

  .joints-section .joints-field-row .el-form-item__content {
    flex: 1 1 auto !important;
    width: 100% !important;
    min-width: 0 !important;
    display: flex !important;
    align-items: center !important;
    margin-left: 0 !important;
  }

  .joints-section .company-info.joints-field-row .el-form-item {
    flex: 1 1 auto !important;
    width: auto !important;
  }

  .joints-section .company-info.joints-field-row .el-form-item__content {
    flex: 1 1 auto !important;
    width: 100% !important;
    display: flex !important;
  }

  .joints-section .joints-text-input {
    width: 100% !important;
    max-width: none !important;
    display: block !important;

    .el-input__wrapper {
      width: 100% !important;
      border-bottom: 1px solid #333 !important;
    }

    .el-input__inner {
      width: 100% !important;
    }
  }

  .joints-section .aps-joints-autocomplete {
    width: 100%;
  }

  .joints-section .aps-joints-autocomplete .el-textarea {
    border: none !important;
    box-shadow: none !important;
  }

  .joints-section .aps-joints-autocomplete .el-textarea__inner {
    font-size: 11.5px !important;
    box-shadow: none !important;
    outline: none !important;
    border: none !important;
    border-bottom: 1px solid #333 !important;
    border-radius: 0 !important;
    background: transparent !important;
    padding: 0 2px !important;
    line-height: 1.2 !important;
    text-align: center !important;
  }

  .joints-section .aps-joints-autocomplete .el-textarea__inner:focus {
    box-shadow: none !important;
  }

  .company-info .el-form-item {
    width: auto !important;
    flex: 0 0 auto !important;
    display: inline-flex !important;
  }

  .company-info.wps-no-row {
    flex-wrap: nowrap !important;
    align-items: baseline !important;
  }

  .company-info.wps-no-row .label {
    white-space: nowrap !important;
    flex-shrink: 0 !important;
  }

  .company-info.wps-no-row .wps-no-field {
    flex: 1 1 auto !important;
    min-width: 0 !important;
    width: auto !important;
  }

  .company-info.wps-no-row .wps-no-field :deep(.el-form-item__content) {
    flex: 1 1 auto !important;
    min-width: 0 !important;
    width: auto !important;
  }

  /* Supporting PQR No.(s)：同一行，标签 + 下划线填满剩余宽度 */
  .company-info.pqr-no-row {
    flex-wrap: nowrap !important;
    align-items: baseline !important;
    width: 100% !important;
  }

  .company-info.pqr-no-row .label {
    flex: 0 0 auto !important;
    width: auto !important;
    white-space: nowrap !important;
  }

  .company-info.pqr-no-row .pqr-no-field.el-form-item,
  .company-info.pqr-no-row .pqr-no-field {
    flex: 1 1 auto !important;
    width: auto !important;
    max-width: none !important;
    min-width: 0 !important;
    display: flex !important;
    margin-bottom: 0 !important;
  }

  .company-info.pqr-no-row .pqr-no-field .el-form-item__content {
    width: 100% !important;
    max-width: none !important;
    min-width: 0 !important;
    flex: 1 1 auto !important;
    display: block !important;
  }

  .company-info.pqr-no-row .pqr-no-value {
    display: block !important;
    width: 92% !important;
    max-width: none !important;
    min-width: 0 !important;
    box-sizing: border-box !important;
    border-bottom: 1px solid #000 !important;
    min-height: 20px !important;
  }

  .company-info.pqr-no-row .pqr-no-item {
    display: block !important;
    line-height: 16px !important;
    text-align: center !important;
    white-space: normal !important;
    word-break: break-all !important;
  }

  .company-info .el-form-item__content {
    width: auto !important;
    flex: 0 0 auto !important;
    display: inline-flex !important;
  }

  .company-info .el-input,
  .company-info .el-input__wrapper {
    width: auto !important;
    // flex: 0 0 auto !important;
  }

  .base-metals-section .company-info {
    align-items: baseline !important;
    flex-wrap: wrap !important;
    overflow: visible !important;
  }

  .base-metals-section .company-info > strong {
    white-space: normal !important;
    word-break: break-word !important;
    overflow-wrap: anywhere !important;
    line-height: 1.35 !important;
  }

  .base-metals-section .aps-base-metal-autocomplete {
    display: inline-block !important;
    vertical-align: baseline !important;
    min-width: 48px !important;
  }

  .base-metals-section .aps-base-metal-autocomplete .el-textarea {
    border: none !important;
    box-shadow: none !important;
  }

  .base-metals-section .aps-base-metal-autocomplete .el-textarea__inner {
    font-size: 11.5px !important;
    box-shadow: none !important;
    outline: none !important;
    border: none !important;
    border-bottom: 1px solid #333 !important;
    border-radius: 0 !important;
    background: transparent !important;
    padding: 0 2px !important;
    line-height: 1.2 !important;
    text-align: center !important;
    min-height: 16px !important;
  }

  .base-metals-section .aps-base-metal-autocomplete .el-textarea__inner:focus {
    box-shadow: none !important;
  }

  .base-metals-section .base-metal-other-row {
    display: flex !important;
    flex-wrap: nowrap !important;
    align-items: flex-start !important;
    width: 100% !important;
    gap: 6px !important;
    margin-top: 2px !important;
    overflow: visible !important;
  }

  .base-metals-section .base-metal-other-label {
    flex: 0 0 auto !important;
    white-space: nowrap !important;
    line-height: 1.35 !important;
    padding-top: 1px !important;
  }

  .base-metals-section .base-metal-other-input {
    flex: 1 1 auto !important;
    min-width: 0 !important;
    width: auto !important;
    max-width: none !important;
    margin-bottom: 0 !important;
    display: block !important;
    overflow: visible !important;
  }

  .base-metals-section .base-metal-other-input .el-form-item__content {
    display: block !important;
    width: 100% !important;
    min-width: 0 !important;
    margin-left: 0 !important;
    line-height: 1.35 !important;
    overflow: visible !important;
  }

  .base-metals-section .aps-other-base-metal-autocomplete {
    width: 100% !important;
    max-width: 600px !important;
    display: block !important;
  }

  .base-metals-section .aps-other-base-metal-autocomplete .el-textarea {
    border: none !important;
    box-shadow: none !important;
    background: transparent !important;
    width: 100% !important;
  }

  .base-metals-section .aps-other-base-metal-autocomplete .el-textarea__inner {
    font-size: 11.5px !important;
    box-shadow: none !important;
    outline: none !important;
    border: none !important;
    border-bottom: 1px solid #333 !important;
    border-radius: 0 !important;
    background: transparent !important;
    padding: 0 2px 1px !important;
    line-height: 1.35 !important;
    text-align: left !important;
    min-height: 16px !important;
    width: 100% !important;
    resize: none !important;
  }

  .base-metals-section .aps-other-base-metal-autocomplete .el-textarea__inner:focus {
    box-shadow: none !important;
    border-bottom: 1px solid #333 !important;
  }

  // 强制所有 flex 容器内的元素垂直居中（JOINTS 区域除外）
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

.wps-area .flow-rate-input.el-input-group {
  --el-input-height: 20px;
  display: inline-flex;
  flex-wrap: nowrap;
  align-items: center;
  width: 100%;
}

.wps-area .flow-rate-input > .el-input__wrapper {
  flex: 1 1 auto;
  min-width: 0;
}

.wps-area .flow-rate-input .el-input__inner,
.wps-area .flow-rate-input input {
  text-align: center;
}

.wps-area .flow-rate-input > .el-input-group__append {
  flex: 0 0 auto;
  min-height: 20px;
  padding: 0 2px;
  background-color: transparent;
  box-shadow: none;
  line-height: 20px;
  white-space: nowrap;
}

.el-textarea__inner {
  border: none !important;
  /* 去掉边框 */
  outline: none !important;
  /* 去掉聚焦高亮 */
  box-shadow: none !important;
  /* 去掉阴影 */
  background: transparent !important;
  /* 背景透明（可选） */
  resize: none;
  /* 禁止拖拽 */

  overflow: hidden !important;
  /* 核心：隐藏滚动条 */
  resize: none !important;
  /* 禁止手动拖拽放大 */
}

.image-upload-container {
  width: 100%;
  min-height: 165px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  transition: all 0.3s;
  overflow: hidden;
  outline: none;
}

.image-upload-container:hover {
  border-color: #409eff;
  background-color: #f5f7fa !important;
}

.image-upload-container:focus {
  border-color: #409eff;
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
}

.image-upload-container.is-disabled {
  cursor: not-allowed;
  opacity: 0.6;
  pointer-events: none;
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

.el-textarea__inner:focus {
  box-shadow: none !important;
}

.el-form-item--default .el-form-item__content {
  line-height: 32px !important;
}

.onadd {
  font-size: 30px;
  color: red;
  cursor: pointer;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.2s ease;
}

.gas-remark-area:hover .onadd {
  opacity: 1;
  visibility: visible;
}

.gas-remark-area {
  :deep(.gas-inner-table tbody tr) {
    height: auto;
  }

  :deep(.gas-inner-table tbody td) {
    vertical-align: middle !important;
    height: auto !important;
    overflow: visible !important;
    text-align: center;
  }

  :deep(.flow-rate-input.el-input-group) {
    --el-input-height: 20px;
    border-bottom: 1px solid #333;
  }

  :deep(.flow-rate-input > .el-input__wrapper) {
    box-shadow: none !important;
    background: transparent !important;
    border: none !important;
    border-bottom: none !important;
    min-height: 20px !important;
    height: 20px !important;
    padding: 0 2px !important;
  }

  :deep(.flow-rate-input .el-input__inner) {
    height: 20px !important;
    line-height: 20px !important;
    font-size: 11.5px !important;
    text-align: center !important;
    padding: 0 !important;
  }

  :deep(.flow-rate-input > .el-input-group__append) {
    min-height: 20px !important;
    height: 20px !important;
    line-height: 20px !important;
    padding: 0 2px !important;
    background: transparent !important;
    box-shadow: none !important;
    border: none !important;
    font-size: 10px !important;
  }

  :deep(.aps-gas-autocomplete .el-input__wrapper) {
    min-height: 20px !important;
    height: 20px !important;
    box-shadow: none !important;
    background: transparent !important;
    border: none !important;
    border-bottom: 1px solid #333 !important;
    border-radius: 0 !important;
    padding: 0 2px !important;
  }

  :deep(.aps-gas-autocomplete .el-input__inner) {
    height: 20px !important;
    line-height: 20px !important;
    font-size: 11.5px !important;
    text-align: center !important;
    padding: 0 !important;
  }

  :deep(.gas-inner-table tbody td:first-child) {
    text-align: left;
  }

  :deep(.el-form-item__content) {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-width: 0;
    line-height: 20px !important;
  }
}

.cell-line {
  display: flex;
  align-items: center;
}

.base-metal-group-fields {
  width: 100%;
  gap: 0;

  :deep(.el-form-item) {
    flex: 1;
    min-width: 0;
    margin-bottom: 0;
  }

  :deep(.el-input) {
    width: 100%;
  }
}

.base-metal-group-separator {
  flex: none;
  line-height: 24px;
}

.electrical-footer-row {
  display: flex;
  flex-wrap: nowrap;
  align-items: baseline;
  width: 100%;
  min-width: 0;
  font-size: 12px;
}

.electrical-footer-row--split > .electrical-footer-half {
  width: 50%;
  min-width: 0;
}

.electrical-footer-label {
  white-space: nowrap;
  flex-shrink: 0;
  margin-right: 4px;
}

.electrical-footer-row :deep(.el-form-item) {
  flex: 1 1 auto;
  min-width: 0;
  margin-bottom: 0;
}

.wps-area .electrical-table .border-cell {
  vertical-align: middle !important;
}

.wps-area .electrical-table .el-form-item {
  display: flex !important;
  align-items: center !important;
  margin-bottom: 0 !important;
}

.wps-area .electrical-table .el-form-item__content {
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  width: 100% !important;
}

.wps-area .electrical-table .electrical-table-header-row .border-cell {
  vertical-align: middle !important;
}

/* 电特性表格 body：与填充金属单元格一致，无边框无下划线 */
.wps-area .electrical-table .border-cell .el-form-item__content {
  margin-left: 0 !important;
}

.wps-area .electrical-table .aps-electrical-table-autocomplete,
.wps-area .electrical-table .aps-electrical-table-autocomplete.el-autocomplete {
  width: 100% !important;
  display: block !important;
  min-width: 0 !important;
  border: none !important;
  box-shadow: none !important;
}

.wps-area .electrical-table .aps-electrical-table-autocomplete .el-input {
  border: none !important;
  box-shadow: none !important;
  width: 100% !important;
}

.wps-area .electrical-table .aps-electrical-table-autocomplete .el-textarea {
  border: none !important;
  box-shadow: none !important;
  background: transparent !important;
  width: 100% !important;
}

.wps-area .electrical-table .aps-electrical-table-autocomplete .el-textarea__inner {
  font-size: 11.5px !important;
  box-shadow: none !important;
  outline: none !important;
  border: none !important;
  border-bottom: none !important;
  border-radius: 0 !important;
  background: transparent !important;
  padding: 0 2px !important;
  line-height: 1.2 !important;
  text-align: center !important;
  resize: none !important;
  min-height: 18px !important;
  width: 100% !important;
}

.wps-area .electrical-table .aps-electrical-table-autocomplete .el-textarea__inner:focus {
  box-shadow: none !important;
  border: none !important;
  border-bottom: none !important;
}

.wps-area .electrical-table .aps-electrical-table-autocomplete .el-input__wrapper {
  box-shadow: none !important;
  border: none !important;
  border-bottom: none !important;
  border-radius: 0 !important;
  background: transparent !important;
  padding: 0 2px !important;
  min-height: 18px !important;
  height: auto !important;
  width: 100% !important;
}

.wps-area .electrical-table .aps-electrical-table-autocomplete .el-input__wrapper.is-focus {
  box-shadow: none !important;
}

.wps-area .electrical-table .aps-electrical-table-autocomplete .el-input__inner {
  font-size: 11.5px !important;
  text-align: center !important;
  height: auto !important;
  line-height: 1.2 !important;
  padding: 0 !important;
}

.wps-area .electrical-table .cell-line .aps-electrical-table-autocomplete {
  flex: 1 1 auto !important;
  min-width: 0 !important;
  width: auto !important;
}

.wps-area .electrical-table .cell-line .el-form-item {
  flex: 1 1 auto !important;
  min-width: 0 !important;
  width: auto !important;
}

.wps-area .electrical-table .cell-line .el-form-item__content {
  width: 100% !important;
  min-width: 0 !important;
}

.underline-textarea {
  border: none !important;
  background-image: linear-gradient(transparent, transparent 99%, #000 99%, #000);
  background-size: 100% 20px;
  line-height: 20px;
  padding: 0;
  background-position: 0 0;
  /* 可选：去掉滚动条样式干扰 */
  overflow-y: auto;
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
}
</style>
