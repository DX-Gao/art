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
                <div style="width: 50%; display: flex">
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
                        border-bottom: 1px solid #000;
                        border-radius: 0px !important;
                      "
                    />
                  </el-form-item>
                </div>
                <div style="width: 50%; display: flex">
                  <strong>WPQR NO.:</strong>
                  <el-form-item
                    prop="wpqrNo"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-wpqrNo')
                    "
                  >
                    <el-input
                      placeholder=""
                      readonly
                      class="no-border-textarea"
                      @click="handlewpsnopqr"
                      v-model="form.wpqrNo"
                      style="
                        font-size: 10px;
                        box-shadow: none !important;
                        outline: none;
                        border-bottom: 1px solid #000;
                        border-radius: 0px !important;
                      "
                    />
                  </el-form-item>
                </div>
              </div>
              <div style="font-size: 10px; display: flex; gap: 20px; margin-left: 10px">
                <div style="width: 50%; display: flex">焊接工艺规程号/版次</div>
                <div style="width: 50%; display: flex">焊接工艺评定号</div>
              </div>
              <div style="font-size: 10px; display: flex; gap: 20px; margin-left: 10px">
                <div style="width: 100%; display: flex">
                  <strong>Method of preparation and cleaning:</strong>
                  <el-form-item
                    prop="prepareAndClean"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-prepareAndClean')
                    "
                  >
                    <el-input
                      type="textarea"
                      autosize
                      placeholder=""
                      class="no-border-textarea"
                      v-model="form.prepareAndClean"
                      style="
                        font-size: 10px;
                        box-shadow: none !important;
                        outline: none;
                        border-bottom: 1px solid #000 !important;
                        border-radius: 0px !important;
                      "
                    />
                    <el-select
                      v-model="form.prepareAndClean"
                      filterable
                      allow-create
                      default-first-option
                      clearable
                      :reserve-keyword="false"
                      :collapse-tags="false"
                      :teleported="true"
                      placement="bottom-start"
                      style="
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 20px !important;
                      "
                      class="defect-select-hidden"
                      popper-class="defect-select-popper"
                      @visible-change="
                        visible => handleVisibleChange(visible, '坡口制备和清洁方法')
                      "
                    >
                      <el-option
                        v-for="opt in otherMaterials"
                        :key="opt"
                        :label="opt"
                        :value="opt"
                      />
                    </el-select>
                  </el-form-item>
                </div>
                <div style="width: 100%; display: flex">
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
                    <el-input
                      type="textarea"
                      autosize
                      placeholder=""
                      class="no-border-textarea"
                      v-model="form.materialDesignation"
                      style="
                        font-size: 10px;
                        box-shadow: none !important;
                        outline: none;
                        border-bottom: 1px solid #000 !important;
                        border-radius: 0px !important;
                      "
                    />
                    <el-select
                      v-model="form.materialDesignation"
                      filterable
                      allow-create
                      default-first-option
                      clearable
                      :reserve-keyword="false"
                      :collapse-tags="false"
                      :teleported="true"
                      placement="bottom-start"
                      style="
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 20px !important;
                      "
                      class="defect-select-hidden"
                      popper-class="defect-select-popper"
                      @visible-change="
                        visible => handleVisibleChange(visible, '母材组别')
                      "
                    >
                      <el-option
                        v-for="opt in otherMaterials"
                        :key="opt"
                        :label="opt"
                        :value="opt"
                      />
                    </el-select>
                  </el-form-item>
                </div>
              </div>
              <div style="font-size: 10px; display: flex; gap: 20px; margin-left: 10px">
                <div style="width: 50%; display: flex">坡口制备和清洁方法</div>
                <div style="width: 50%; display: flex">母材组别</div>
              </div>
              <div style="font-size: 10px; display: flex; gap: 20px; margin-left: 10px">
                <div style="width: 100%; display: flex">
                  <strong>Joint type and weld type:</strong>
                  <el-form-item
                    prop="jointAndWeldType"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-jointAndWeldType')
                    "
                  >
                    <el-input
                      type="textarea"
                      autosize
                      placeholder=""
                      class="no-border-textarea"
                      v-model="form.jointAndWeldType"
                      style="
                        font-size: 10px;
                        box-shadow: none !important;
                        outline: none;
                        border-bottom: 1px solid #000 !important;
                        border-radius: 0px !important;
                      "
                    />
                    <el-select
                      v-model="form.jointAndWeldType"
                      filterable
                      allow-create
                      default-first-option
                      clearable
                      :reserve-keyword="false"
                      :collapse-tags="false"
                      :teleported="true"
                      placement="bottom-start"
                      style="
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 20px !important;
                      "
                      class="defect-select-hidden"
                      popper-class="defect-select-popper"
                      @visible-change="
                        visible => handleVisibleChange(visible, '接头和焊缝形式')
                      "
                    >
                      <el-option
                        v-for="opt in otherMaterials"
                        :key="opt"
                        :label="opt"
                        :value="opt"
                      />
                    </el-select>
                  </el-form-item>
                </div>
                <div style="width: 100%; display: flex">
                  <strong>Material thickness (mm):</strong>
                  <el-form-item
                    prop="materialThickness"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-materialThickness')
                    "
                  >
                    <el-input
                      type="textarea"
                      autosize
                      placeholder=""
                      class="no-border-textarea"
                      v-model="form.materialThickness"
                      style="
                        font-size: 10px;
                        box-shadow: none !important;
                        outline: none;
                        border-bottom: 1px solid #000 !important;
                        border-radius: 0px !important;
                      "
                    />
                    <el-select
                      v-model="form.materialThickness"
                      filterable
                      allow-create
                      default-first-option
                      clearable
                      :reserve-keyword="false"
                      :collapse-tags="false"
                      :teleported="true"
                      placement="bottom-start"
                      style="
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 20px !important;
                      "
                      class="defect-select-hidden"
                      popper-class="defect-select-popper"
                      @visible-change="
                        visible => handleVisibleChange(visible, '母材厚度')
                      "
                    >
                      <el-option
                        v-for="opt in otherMaterials"
                        :key="opt"
                        :label="opt"
                        :value="opt"
                      />
                    </el-select>
                  </el-form-item>
                </div>
              </div>
              <div style="font-size: 10px; display: flex; gap: 20px; margin-left: 10px">
                <div style="width: 50%; display: flex">接头和焊缝形式</div>
                <div style="width: 50%; display: flex">母材厚度</div>
              </div>
              <div style="font-size: 10px; display: flex; gap: 20px; margin-left: 10px">
                <div style="width: 50%; display: flex">
                  <strong>Deposited weld metal thickness (mm):</strong>
                  <el-form-item
                    prop="weldMetalThickness"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-weldMetalThickness')
                    "
                  >
                    <el-input
                      type="textarea"
                      autosize
                      placeholder=""
                      class="no-border-textarea"
                      v-model="form.weldMetalThickness"
                      style="
                        font-size: 10px;
                        box-shadow: none !important;
                        outline: none;
                        border-bottom: 1px solid #000 !important;
                        border-radius: 0px !important;
                      "
                    />
                    <el-select
                      v-model="form.weldMetalThickness"
                      filterable
                      allow-create
                      default-first-option
                      clearable
                      :reserve-keyword="false"
                      :collapse-tags="false"
                      :teleported="true"
                      placement="bottom-start"
                      style="
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 20px !important;
                      "
                      class="defect-select-hidden"
                      popper-class="defect-select-popper"
                      @visible-change="
                        visible => handleVisibleChange(visible, '焊缝金属厚度')
                      "
                    >
                      <el-option
                        v-for="opt in otherMaterials"
                        :key="opt"
                        :label="opt"
                        :value="opt"
                      />
                    </el-select>
                  </el-form-item>
                </div>
                <div style="width: 50%; display: flex">
                  <strong>Outside diameter(mm):</strong>
                  <el-form-item
                    prop="outsideDiameter"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-outsideDiameter')
                    "
                  >
                    <el-input
                      type="textarea"
                      autosize
                      placeholder=""
                      class="no-border-textarea"
                      v-model="form.outsideDiameter"
                      style="
                        font-size: 10px;
                        box-shadow: none !important;
                        outline: none;
                        border-bottom: 1px solid #000 !important;
                        border-radius: 0px !important;
                      "
                    />
                    <el-select
                      v-model="form.outsideDiameter"
                      filterable
                      allow-create
                      default-first-option
                      clearable
                      :reserve-keyword="false"
                      :collapse-tags="false"
                      :teleported="true"
                      placement="bottom-start"
                      style="
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 20px !important;
                      "
                      class="defect-select-hidden"
                      popper-class="defect-select-popper"
                      @visible-change="visible => handleVisibleChange(visible, '外径')"
                    >
                      <el-option
                        v-for="opt in otherMaterials"
                        :key="opt"
                        :label="opt"
                        :value="opt"
                      />
                    </el-select>
                  </el-form-item>
                </div>
              </div>
              <div style="font-size: 10px; display: flex; gap: 20px; margin-left: 10px">
                <div style="width: 50%; display: flex">焊缝金属厚度</div>
                <div style="width: 50%; display: flex">外径</div>
              </div>
              <div style="font-size: 10px; display: flex; gap: 20px; margin-left: 10px">
                <div style="width: 50%; display: flex">
                  <strong>Throat thickness (mm):</strong>
                  <el-form-item
                    prop="throatThickness"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-throatThickness')
                    "
                  >
                    <el-input
                      type="textarea"
                      autosize
                      placeholder=""
                      class="no-border-textarea"
                      v-model="form.throatThickness"
                      style="
                        font-size: 10px;
                        box-shadow: none !important;
                        outline: none;
                        border-bottom: 1px solid #000 !important;
                        border-radius: 0px !important;
                      "
                    />
                    <el-select
                      v-model="form.throatThickness"
                      filterable
                      allow-create
                      default-first-option
                      clearable
                      :reserve-keyword="false"
                      :collapse-tags="false"
                      :teleported="true"
                      placement="bottom-start"
                      style="
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 20px !important;
                      "
                      class="defect-select-hidden"
                      popper-class="defect-select-popper"
                      @visible-change="
                        visible => handleVisibleChange(visible, '角焊缝喉高')
                      "
                    >
                      <el-option
                        v-for="opt in otherMaterials"
                        :key="opt"
                        :label="opt"
                        :value="opt"
                      />
                    </el-select>
                  </el-form-item>
                </div>
                <div style="width: 50%; display: flex">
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
                    <el-input
                      type="textarea"
                      autosize
                      placeholder=""
                      class="no-border-textarea"
                      v-model="form.degreeOfMechanization"
                      style="
                        font-size: 10px;
                        box-shadow: none !important;
                        outline: none;
                        border-bottom: 1px solid #000 !important;
                        border-radius: 0px !important;
                      "
                    />
                    <el-select
                      v-model="form.degreeOfMechanization"
                      filterable
                      allow-create
                      default-first-option
                      clearable
                      :reserve-keyword="false"
                      :collapse-tags="false"
                      :teleported="true"
                      placement="bottom-start"
                      style="
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 20px !important;
                        border: none;
                        background: #ffffff;
                        outline: none;
                      "
                      class="defect-select-hidden"
                      popper-class="defect-select-popper"
                      @visible-change="
                        visible => handleVisibleChange(visible, '自动化程度')
                      "
                    >
                      <el-option
                        v-for="opt in otherMaterials"
                        :key="opt"
                        :label="opt"
                        :value="opt"
                      />
                    </el-select>
                  </el-form-item>
                </div>
              </div>
              <div style="font-size: 10px; display: flex; gap: 20px; margin-left: 10px">
                <div style="width: 50%; display: flex">角焊缝喉高</div>
                <div style="width: 50%; display: flex">自动化程度</div>
              </div>
              <div style="font-size: 10px; display: flex; gap: 20px; margin-left: 10px">
                <div style="width: 100%; display: flex">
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
                    <el-input
                      type="textarea"
                      autosize
                      placeholder=""
                      class="no-border-textarea"
                      v-model="form.modeOfMetalTransfer"
                      style="
                        font-size: 10px;
                        box-shadow: none !important;
                        outline: none;
                        border-bottom: 1px solid #000 !important;
                        border-radius: 0px !important;
                      "
                    />
                    <el-select
                      v-model="form.modeOfMetalTransfer"
                      filterable
                      allow-create
                      default-first-option
                      clearable
                      :reserve-keyword="false"
                      :collapse-tags="false"
                      :teleported="true"
                      placement="bottom-start"
                      style="
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 20px !important;
                      "
                      class="defect-select-hidden"
                      popper-class="defect-select-popper"
                      @visible-change="
                        visible => handleVisibleChange(visible, '熔滴过渡形式')
                      "
                    >
                      <el-option
                        v-for="opt in otherMaterials"
                        :key="opt"
                        :label="opt"
                        :value="opt"
                      />
                    </el-select>
                  </el-form-item>
                </div>
                <div style="width: 100%; display: flex">
                  <strong>Welding position:</strong>
                  <el-form-item
                    prop="weldPosition"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-weldPosition')
                    "
                  >
                    <el-input
                      type="textarea"
                      autosize
                      placeholder=""
                      class="no-border-textarea"
                      v-model="form.weldPosition"
                      style="
                        font-size: 10px;
                        box-shadow: none !important;
                        outline: none;
                        border-bottom: 1px solid #000 !important;
                        border-radius: 0px !important;
                      "
                    />
                    <el-select
                      v-model="form.weldPosition"
                      filterable
                      allow-create
                      default-first-option
                      clearable
                      :reserve-keyword="false"
                      :collapse-tags="false"
                      :teleported="true"
                      placement="bottom-start"
                      style="
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 20px !important;
                      "
                      class="defect-select-hidden"
                      popper-class="defect-select-popper"
                      @visible-change="
                        visible => handleVisibleChange(visible, '焊接位置')
                      "
                    >
                      <el-option
                        v-for="opt in otherMaterials"
                        :key="opt"
                        :label="opt"
                        :value="opt"
                      />
                    </el-select>
                  </el-form-item>
                </div>
              </div>
              <div style="font-size: 10px; display: flex; gap: 20px; margin-left: 10px">
                <div style="width: 50%; display: flex">熔滴过渡形式</div>
                <div style="width: 50%; display: flex">焊接位置</div>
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
                            <el-autocomplete
                              placeholder=""
                              v-model="item.run"
                              clearable
                              :fetch-suggestions="queryWeldLayerSuggestions"
                              :trigger-on-focus="true"
                              style="width: 95%; font-size: 10px"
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
                            <el-autocomplete
                              placeholder=""
                              v-model="item.weldingProcess"
                              clearable
                              :fetch-suggestions="queryweldingProcessSuggestions"
                              :trigger-on-focus="true"
                              style="width: 95%; font-size: 10px; border: none"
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
                            <el-autocomplete
                              placeholder=""
                              v-model="item.fillerMaterial"
                              clearable
                              :fetch-suggestions="queryFillerMetalNameSuggestions"
                              :trigger-on-focus="true"
                              @change="value => handleFillerMetalChange(item, value)"
                              @select="
                                selected => handleFillerMetalChange(item, selected.value)
                              "
                              style="width: 95%; font-size: 10px"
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
                            <el-autocomplete
                              placeholder=""
                              :model-value="item.fillerMaterials"
                              :formatter="formatDiameterInput"
                              inputmode="decimal"
                              clearable
                              :fetch-suggestions="
                                (queryString, cb) =>
                                  queryFillerMetalSizeSuggestions(
                                    item.fillerMaterial,
                                    queryString,
                                    cb,
                                  )
                              "
                              :trigger-on-focus="true"
                              @update:model-value="
                                value => handleDiameterInput(item, value)
                              "
                              style="width: 95%; font-size: 10px"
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
                            <el-autocomplete
                              placeholder=""
                              autosize
                              type="textarea"
                              v-model="item.current"
                              clearable
                              :fetch-suggestions="querdlSuggestions"
                              :trigger-on-focus="true"
                              style="width: 95%; font-size: 10px; border: none"
                            />
                            <!--                          <el-input
                            placeholder=""
                            type="textarea"
                            autosize
                            v-model="item.current"
                            style="font-size: 10px"
                          />-->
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
                                style="font-size: 10px"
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
                                style="font-size: 10px"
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
                              <el-autocomplete
                                placeholder=""
                                v-model="item.type"
                                clearable
                                :fetch-suggestions="querytypeSuggestions"
                                :trigger-on-focus="true"
                                style="width: 95%; font-size: 10px"
                              />
                              <!--                            <el-input
                              placeholder=""
                              v-model="item.type"
                              style="font-size: 10px"
                            />-->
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
                                style="font-size: 10px"
                              />
                            </el-form-item>
                            <span class="base-metal-group-separator">~</span>
                            <el-form-item
                              prop="wireFeedSpeed1"
                              @contextmenu="
                                handleRightClick($event, $el, 'dataSource-wireFeedSpeed1')
                              "
                            >
                              <el-input
                                placeholder=""
                                v-model="item.wireFeedSpeed1"
                                style="font-size: 10px"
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
                              prop="travelSpeed0"
                              @contextmenu="
                                handleRightClick($event, $el, 'dataSource-travelSpeed0')
                              "
                            >
                              <el-input
                                placeholder=""
                                v-model="item.travelSpeed0"
                                style="font-size: 10px"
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
                                style="font-size: 10px; width: 90%"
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
                            <el-autocomplete
                              placeholder=""
                              v-model="item.heatInput"
                              clearable
                              :fetch-suggestions="queryheatInputSuggestions"
                              :trigger-on-focus="true"
                              style="width: 100%; font-size: 10px"
                            />
                            <!--                          <el-input
                            type="textarea"
                            autosize
                            placeholder=""
                            v-model="item.heatInput"
                            style="width: 100%; font-size: 10px"
                          />-->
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
                style="
                  font-size: 10px;
                  display: flex;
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
                  <el-input
                    type="textarea"
                    autosize
                    placeholder=""
                    class="no-border-textarea"
                    v-model="form.fillerMaterialDesignation"
                    style="
                      font-size: 10px;
                      box-shadow: none !important;
                      outline: none;
                      border-bottom: 1px solid #000 !important;
                      border-radius: 0px !important;
                    "
                  />
                  <el-select
                    v-model="form.fillerMaterialDesignation"
                    filterable
                    allow-create
                    default-first-option
                    clearable
                    :reserve-keyword="false"
                    :collapse-tags="false"
                    :teleported="true"
                    placement="bottom-start"
                    style="
                      position: absolute;
                      top: 0;
                      left: 0;
                      width: 100%;
                      height: 20px !important;
                    "
                    class="defect-select-hidden"
                    popper-class="defect-select-popper"
                    @visible-change="
                      visible => handleVisibleChange(visible, '填充金属型号和厂家')
                    "
                  >
                    <el-option
                      v-for="opt in otherMaterials"
                      :key="opt"
                      :label="opt"
                      :value="opt"
                    />
                  </el-select>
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
              <div style="font-size: 10px; display: flex; margin-left: 10px">
                <strong>Any special baking or drying:</strong>
                <el-form-item
                  prop="bakingOrDrying"
                  style="margin-bottom: 0; flex: 1"
                  @contextmenu="
                    handleRightClick($event, $el, form.wpsNoRev + '-bakingOrDrying')
                  "
                >
                  <el-input
                    type="textarea"
                    autosize
                    placeholder=""
                    class="no-border-textarea"
                    v-model="form.bakingOrDrying"
                    style="
                      font-size: 10px;
                      box-shadow: none !important;
                      outline: none;
                      border-bottom: 1px solid #000 !important;
                      border-radius: 0px !important;
                    "
                  />
                  <el-select
                    v-model="form.bakingOrDrying"
                    filterable
                    allow-create
                    default-first-option
                    clearable
                    :reserve-keyword="false"
                    :collapse-tags="false"
                    :teleported="true"
                    placement="bottom-start"
                    style="
                      position: absolute;
                      top: 0;
                      left: 0;
                      width: 100%;
                      height: 20px !important;
                    "
                    class="defect-select-hidden"
                    popper-class="defect-select-popper"
                    @visible-change="
                      visible => handleVisibleChange(visible, '焊材烘烤和干燥要求')
                    "
                  >
                    <el-option
                      v-for="opt in otherMaterials"
                      :key="opt"
                      :label="opt"
                      :value="opt"
                    />
                  </el-select>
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
                <div style="display: flex; min-width: 200px">
                  -<strong>Shielding</strong> 保护气:
                  <el-form-item
                    prop="shieldingGas"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-shieldingGas')
                    "
                  >
                    <el-input
                      type="textarea"
                      autosize
                      placeholder=""
                      class="no-border-textarea"
                      v-model="form.shieldingGas"
                      style="
                        font-size: 10px;
                        box-shadow: none !important;
                        outline: none;
                        border-bottom: 1px solid #000 !important;
                        border-radius: 0px !important;
                      "
                    />
                    <el-select
                      v-model="form.shieldingGas"
                      filterable
                      allow-create
                      default-first-option
                      clearable
                      :reserve-keyword="false"
                      :collapse-tags="false"
                      :teleported="true"
                      placement="bottom-start"
                      style="
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 20px !important;
                      "
                      class="defect-select-hidden"
                      popper-class="defect-select-popper"
                      @visible-change="visible => handleVisibleChange(visible, '气体')"
                    >
                      <el-option
                        v-for="opt in otherMaterials"
                        :key="opt"
                        :label="opt"
                        :value="opt"
                      />
                    </el-select>
                  </el-form-item>
                </div>
                <div style="flex: 1"><strong>Gas flow rate:</strong></div>
                <div style="display: flex; min-width: 200px">
                  -<strong>Shielding</strong> 保护气:
                  <el-form-item
                    prop="shieldingFlowRate"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-shieldingFlowRate')
                    "
                  >
                    <el-input
                      type="textarea"
                      autosize
                      placeholder=""
                      class="no-border-textarea"
                      v-model="form.shieldingFlowRate"
                      style="
                        font-size: 10px;
                        box-shadow: none !important;
                        outline: none;
                        border-bottom: 1px solid #000 !important;
                        border-radius: 0px !important;
                      "
                    />
                    <el-select
                      v-model="form.shieldingFlowRate"
                      filterable
                      allow-create
                      default-first-option
                      clearable
                      :reserve-keyword="false"
                      :collapse-tags="false"
                      :teleported="true"
                      placement="bottom-start"
                      style="
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 20px !important;
                      "
                      class="defect-select-hidden"
                      popper-class="defect-select-popper"
                      @visible-change="
                        visible => handleVisibleChange(visible, '气体流量')
                      "
                    >
                      <el-option
                        v-for="opt in otherMaterials"
                        :key="opt"
                        :label="opt"
                        :value="opt"
                      />
                    </el-select>
                  </el-form-item>
                </div>
              </div>
              <div style="display: flex; font-size: 10px; margin-left: 10px; gap: 10px">
                <div style="flex: 1">气体/焊剂</div>
                <div style="display: flex; min-width: 200px">
                  -<strong>Trailing</strong> 尾保护气:
                  <el-form-item
                    prop="trailingGas"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-trailingGas')
                    "
                  >
                    <el-input
                      type="textarea"
                      autosize
                      placeholder=""
                      class="no-border-textarea"
                      v-model="form.trailingGas"
                      style="
                        font-size: 10px;
                        box-shadow: none !important;
                        outline: none;
                        border-bottom: 1px solid #000 !important;
                        border-radius: 0px !important;
                      "
                    />
                    <el-select
                      v-model="form.trailingGas"
                      filterable
                      allow-create
                      default-first-option
                      clearable
                      :reserve-keyword="false"
                      :collapse-tags="false"
                      :teleported="true"
                      placement="bottom-start"
                      style="
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 20px !important;
                      "
                      class="defect-select-hidden"
                      popper-class="defect-select-popper"
                      @visible-change="visible => handleVisibleChange(visible, '气体')"
                    >
                      <el-option
                        v-for="opt in otherMaterials"
                        :key="opt"
                        :label="opt"
                        :value="opt"
                      />
                    </el-select>
                  </el-form-item>
                </div>
                <div style="flex: 1">气体流量</div>
                <div style="display: flex; min-width: 200px">
                  -<strong>Trailing</strong> 尾保护气:
                  <el-form-item
                    prop="trailingFlowRate"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-trailingFlowRate')
                    "
                  >
                    <el-input
                      type="textarea"
                      autosize
                      placeholder=""
                      class="no-border-textarea"
                      v-model="form.trailingFlowRate"
                      style="
                        font-size: 10px;
                        box-shadow: none !important;
                        outline: none;
                        border-bottom: 1px solid #000 !important;
                        border-radius: 0px !important;
                      "
                    />
                    <el-select
                      v-model="form.trailingFlowRate"
                      filterable
                      allow-create
                      default-first-option
                      clearable
                      :reserve-keyword="false"
                      :collapse-tags="false"
                      :teleported="true"
                      placement="bottom-start"
                      style="
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 20px !important;
                      "
                      class="defect-select-hidden"
                      popper-class="defect-select-popper"
                      @visible-change="
                        visible => handleVisibleChange(visible, '气体流量')
                      "
                    >
                      <el-option
                        v-for="opt in otherMaterials"
                        :key="opt"
                        :label="opt"
                        :value="opt"
                      />
                    </el-select>
                  </el-form-item>
                </div>
              </div>
              <div style="display: flex; font-size: 10px; margin-left: 10px; gap: 10px">
                <div style="flex: 1"></div>
                <div style="display: flex; min-width: 200px">
                  -<strong>Backing</strong> 背保护气:
                  <el-form-item
                    prop="backingGas"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-backingGas')
                    "
                  >
                    <el-input
                      type="textarea"
                      autosize
                      placeholder=""
                      class="no-border-textarea"
                      v-model="form.backingGas"
                      style="
                        font-size: 10px;
                        box-shadow: none !important;
                        outline: none;
                        border-bottom: 1px solid #000 !important;
                        border-radius: 0px !important;
                      "
                    />
                    <el-select
                      v-model="form.backingGas"
                      filterable
                      allow-create
                      default-first-option
                      clearable
                      :reserve-keyword="false"
                      :collapse-tags="false"
                      :teleported="true"
                      placement="bottom-start"
                      style="
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 20px !important;
                      "
                      class="defect-select-hidden"
                      popper-class="defect-select-popper"
                      @visible-change="visible => handleVisibleChange(visible, '气体')"
                    >
                      <el-option
                        v-for="opt in otherMaterials"
                        :key="opt"
                        :label="opt"
                        :value="opt"
                      />
                    </el-select>
                  </el-form-item>
                </div>
                <div style="flex: 1"></div>
                <div style="display: flex; min-width: 200px">
                  -<strong>Backing</strong> 背保护气:
                  <el-form-item
                    prop="backingFlowRate"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-backingFlowRate')
                    "
                  >
                    <el-input
                      type="textarea"
                      autosize
                      placeholder=""
                      class="no-border-textarea"
                      v-model="form.backingFlowRate"
                      style="
                        font-size: 10px;
                        box-shadow: none !important;
                        outline: none;
                        border-bottom: 1px solid #000 !important;
                        border-radius: 0px !important;
                      "
                    />
                    <el-select
                      v-model="form.backingFlowRate"
                      filterable
                      allow-create
                      default-first-option
                      clearable
                      :reserve-keyword="false"
                      :collapse-tags="false"
                      :teleported="true"
                      placement="bottom-start"
                      style="
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 20px !important;
                      "
                      class="defect-select-hidden"
                      popper-class="defect-select-popper"
                      @visible-change="
                        visible => handleVisibleChange(visible, '气体流量')
                      "
                    >
                      <el-option
                        v-for="opt in otherMaterials"
                        :key="opt"
                        :label="opt"
                        :value="opt"
                      />
                    </el-select>
                  </el-form-item>
                </div>
              </div>
              <div style="display: flex; font-size: 10px; margin-left: 10px; gap: 10px">
                <div style="flex: 1"></div>
                <div style="display: flex; min-width: 200px">
                  -<strong>Plasma</strong> 等离子气:
                  <el-form-item
                    prop="plasmaGas"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-plasmaGas')
                    "
                  >
                    <el-input
                      type="textarea"
                      autosize
                      placeholder=""
                      class="no-border-textarea"
                      v-model="form.plasmaGas"
                      style="
                        font-size: 10px;
                        box-shadow: none !important;
                        outline: none;
                        border-bottom: 1px solid #000 !important;
                        border-radius: 0px !important;
                      "
                    />
                    <el-select
                      v-model="form.plasmaGas"
                      filterable
                      allow-create
                      default-first-option
                      clearable
                      :reserve-keyword="false"
                      :collapse-tags="false"
                      :teleported="true"
                      placement="bottom-start"
                      style="
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 20px !important;
                      "
                      class="defect-select-hidden"
                      popper-class="defect-select-popper"
                      @visible-change="visible => handleVisibleChange(visible, '气体')"
                    >
                      <el-option
                        v-for="opt in otherMaterials"
                        :key="opt"
                        :label="opt"
                        :value="opt"
                      />
                    </el-select>
                  </el-form-item>
                </div>
                <div style="flex: 1"></div>
                <div style="display: flex; min-width: 200px">
                  -<strong>Plasma</strong> 等离子气:
                  <el-form-item
                    prop="plasmaFlowRate"
                    style="margin-bottom: 0; flex: 1"
                    @contextmenu="
                      handleRightClick($event, $el, form.wpsNoRev + '-plasmaFlowRate')
                    "
                  >
                    <el-input
                      type="textarea"
                      autosize
                      placeholder=""
                      class="no-border-textarea"
                      v-model="form.plasmaFlowRate"
                      style="
                        font-size: 10px;
                        box-shadow: none !important;
                        outline: none;
                        border-bottom: 1px solid #000 !important;
                        border-radius: 0px !important;
                      "
                    />
                    <el-select
                      v-model="form.plasmaFlowRate"
                      filterable
                      allow-create
                      default-first-option
                      clearable
                      :reserve-keyword="false"
                      :collapse-tags="false"
                      :teleported="true"
                      placement="bottom-start"
                      style="
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 20px !important;
                      "
                      class="defect-select-hidden"
                      popper-class="defect-select-popper"
                      @visible-change="
                        visible => handleVisibleChange(visible, '气体流量')
                      "
                    >
                      <el-option
                        v-for="opt in otherMaterials"
                        :key="opt"
                        :label="opt"
                        :value="opt"
                      />
                    </el-select>
                  </el-form-item>
                </div>
              </div>
              <div style="width: 205mm; font-size: 10px; margin-top: 10px">
                <div style="display: flex; gap: 20px">
                  <div style="width: 50%; display: flex; margin-left: 10px">
                    <strong>Tungsten electrode type/size:</strong>
                    <el-form-item
                      prop="tungstenType"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick($event, $el, form.wpsNoRev + '-tungstenType')
                      "
                    >
                      <el-input
                        type="textarea"
                        autosize
                        placeholder=""
                        class="no-border-textarea"
                        v-model="form.tungstenType"
                        style="
                          font-size: 10px;
                          box-shadow: none !important;
                          outline: none;
                          border-bottom: 1px solid #000 !important;
                          border-radius: 0px !important;
                        "
                      />
                      <el-select
                        v-model="form.tungstenType"
                        filterable
                        allow-create
                        default-first-option
                        clearable
                        :reserve-keyword="false"
                        :collapse-tags="false"
                        :teleported="true"
                        placement="bottom-start"
                        style="
                          position: absolute;
                          top: 0;
                          left: 0;
                          width: 100%;
                          height: 20px !important;
                        "
                        class="defect-select-hidden"
                        popper-class="defect-select-popper"
                        @visible-change="
                          visible => handleVisibleChange(visible, '钨极类型及直径')
                        "
                      >
                        <el-option
                          v-for="opt in otherMaterials"
                          :key="opt"
                          :label="opt"
                          :value="opt"
                        />
                      </el-select>
                    </el-form-item>
                  </div>
                  <div style="width: 50%; display: flex; margin-left: 10px">
                    <strong>Other information, e.g.:</strong>
                    <el-form-item
                      prop="otherInformation"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick($event, $el, form.wpsNoRev + '-otherInformation')
                      "
                    >
                      <el-input
                        type="textarea"
                        autosize
                        placeholder=""
                        class="no-border-textarea"
                        v-model="form.otherInformation"
                        style="
                          font-size: 10px;
                          box-shadow: none !important;
                          outline: none;
                          border-bottom: 1px solid #000 !important;
                          border-radius: 0px !important;
                        "
                      />
                      <el-select
                        v-model="form.otherInformation"
                        filterable
                        allow-create
                        default-first-option
                        clearable
                        :reserve-keyword="false"
                        :collapse-tags="false"
                        :teleported="true"
                        placement="bottom-start"
                        style="
                          position: absolute;
                          top: 0;
                          left: 0;
                          width: 100%;
                          height: 20px !important;
                        "
                        class="defect-select-hidden"
                        popper-class="defect-select-popper"
                        @visible-change="
                          visible => handleVisibleChange(visible, '其他信息')
                        "
                      >
                        <el-option
                          v-for="opt in otherMaterials"
                          :key="opt"
                          :label="opt"
                          :value="opt"
                        />
                      </el-select>
                    </el-form-item>
                  </div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div style="width: 50%">钨极类型及直径</div>
                  <div style="width: 50%">其他信息</div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div style="width: 50%; display: flex">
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
                      <el-input
                        type="textarea"
                        autosize
                        placeholder=""
                        class="no-border-textarea"
                        v-model="form.backGougingDetails"
                        style="
                          font-size: 10px;
                          box-shadow: none !important;
                          outline: none;
                          border-bottom: 1px solid #000 !important;
                          border-radius: 0px !important;
                        "
                      />
                      <el-select
                        v-model="form.backGougingDetails"
                        filterable
                        allow-create
                        default-first-option
                        clearable
                        :reserve-keyword="false"
                        :collapse-tags="false"
                        :teleported="true"
                        placement="bottom-start"
                        style="
                          position: absolute;
                          top: 0;
                          left: 0;
                          width: 100%;
                          height: 20px !important;
                        "
                        class="defect-select-hidden"
                        popper-class="defect-select-popper"
                        @visible-change="
                          visible => handleVisibleChange(visible, '背面清根/衬垫细节')
                        "
                      >
                        <el-option
                          v-for="opt in otherMaterials"
                          :key="opt"
                          :label="opt"
                          :value="opt"
                        />
                      </el-select>
                    </el-form-item>
                  </div>
                  <div style="width: 50%; display: flex">
                    <strong>Weaving (maximum width of run):</strong>
                    <el-form-item
                      prop="weavingMaxWidth"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick($event, $el, form.wpsNoRev + '-weavingMaxWidth')
                      "
                    >
                      <el-input
                        type="textarea"
                        autosize
                        placeholder=""
                        class="no-border-textarea"
                        v-model="form.weavingMaxWidth"
                        style="
                          font-size: 10px;
                          box-shadow: none !important;
                          outline: none;
                          border-bottom: 1px solid #000 !important;
                          border-radius: 0px !important;
                        "
                      />
                      <el-select
                        v-model="form.weavingMaxWidth"
                        filterable
                        allow-create
                        default-first-option
                        clearable
                        :reserve-keyword="false"
                        :collapse-tags="false"
                        :teleported="true"
                        placement="bottom-start"
                        style="
                          position: absolute;
                          top: 0;
                          left: 0;
                          width: 100%;
                          height: 20px !important;
                        "
                        class="defect-select-hidden"
                        popper-class="defect-select-popper"
                        @visible-change="
                          visible =>
                            handleVisibleChange(visible, '摆动焊（焊道最大宽度）')
                        "
                      >
                        <el-option
                          v-for="opt in otherMaterials"
                          :key="opt"
                          :label="opt"
                          :value="opt"
                        />
                      </el-select>
                    </el-form-item>
                  </div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div style="width: 50%">背面清根/衬垫细节</div>
                  <div style="width: 50%">摆动焊（焊道最大宽度）</div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div style="width: 50%; display: flex">
                    <strong>Preheating temperature:</strong>
                    <el-form-item
                      prop="preheatTemp"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick($event, $el, form.wpsNoRev + '-preheatTemp')
                      "
                    >
                      <el-input
                        type="textarea"
                        autosize
                        placeholder=""
                        class="no-border-textarea"
                        v-model="form.preheatTemp"
                        style="
                          font-size: 10px;
                          box-shadow: none !important;
                          outline: none;
                          border-bottom: 1px solid #000 !important;
                          border-radius: 0px !important;
                        "
                      />
                      <el-select
                        v-model="form.preheatTemp"
                        filterable
                        allow-create
                        default-first-option
                        clearable
                        :reserve-keyword="false"
                        :collapse-tags="false"
                        :teleported="true"
                        placement="bottom-start"
                        style="
                          position: absolute;
                          top: 0;
                          left: 0;
                          width: 100%;
                          height: 20px !important;
                        "
                        class="defect-select-hidden"
                        popper-class="defect-select-popper"
                        @visible-change="
                          visible => handleVisibleChange(visible, '预热温度')
                        "
                      >
                        <el-option
                          v-for="opt in otherMaterials"
                          :key="opt"
                          :label="opt"
                          :value="opt"
                        />
                      </el-select>
                    </el-form-item>
                  </div>
                  <div style="width: 50%; display: flex">
                    <strong>Oscillation: amplitude, frequency, dwell time:</strong>
                    <el-form-item
                      prop="oscillation"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick($event, $el, form.wpsNoRev + '-oscillation')
                      "
                    >
                      <el-input
                        type="textarea"
                        autosize
                        placeholder=""
                        class="no-border-textarea"
                        v-model="form.oscillation"
                        style="
                          font-size: 10px;
                          box-shadow: none !important;
                          outline: none;
                          border-bottom: 1px solid #000 !important;
                          border-radius: 0px !important;
                        "
                      />
                      <el-select
                        v-model="form.oscillation"
                        filterable
                        allow-create
                        default-first-option
                        clearable
                        :reserve-keyword="false"
                        :collapse-tags="false"
                        :teleported="true"
                        placement="bottom-start"
                        style="
                          position: absolute;
                          top: 0;
                          left: 0;
                          width: 100%;
                          height: 20px !important;
                        "
                        class="defect-select-hidden"
                        popper-class="defect-select-popper"
                        @visible-change="
                          visible => handleVisibleChange(visible, '摆动参数')
                        "
                      >
                        <el-option
                          v-for="opt in otherMaterials"
                          :key="opt"
                          :label="opt"
                          :value="opt"
                        />
                      </el-select>
                    </el-form-item>
                  </div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div style="width: 50%">预热温度</div>
                  <div style="width: 50%">摆动参数</div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div style="width: 50%; display: flex">
                    <strong>Inter-pass temperature:</strong>
                    <el-form-item
                      prop="interPassTemp"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick($event, $el, form.wpsNoRev + '-interPassTemp')
                      "
                    >
                      <el-input
                        type="textarea"
                        autosize
                        placeholder=""
                        class="no-border-textarea"
                        v-model="form.interPassTemp"
                        style="
                          font-size: 10px;
                          box-shadow: none !important;
                          outline: none;
                          border-bottom: 1px solid #000 !important;
                          border-radius: 0px !important;
                        "
                      />
                      <el-select
                        v-model="form.interPassTemp"
                        filterable
                        allow-create
                        default-first-option
                        clearable
                        :reserve-keyword="false"
                        :collapse-tags="false"
                        :teleported="true"
                        placement="bottom-start"
                        style="
                          position: absolute;
                          top: 0;
                          left: 0;
                          width: 100%;
                          height: 20px !important;
                        "
                        class="defect-select-hidden"
                        popper-class="defect-select-popper"
                        @visible-change="
                          visible => handleVisibleChange(visible, '层间温度')
                        "
                      >
                        <el-option
                          v-for="opt in otherMaterials"
                          :key="opt"
                          :label="opt"
                          :value="opt"
                        />
                      </el-select>
                    </el-form-item>
                  </div>
                  <div style="width: 50%; display: flex">
                    <strong>Pulse welding details:</strong>
                    <el-form-item
                      prop="pulseWeldDetails"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick($event, $el, form.wpsNoRev + '-pulseWeldDetails')
                      "
                    >
                      <el-input
                        type="textarea"
                        autosize
                        placeholder=""
                        class="no-border-textarea"
                        v-model="form.pulseWeldDetails"
                        style="
                          font-size: 10px;
                          box-shadow: none !important;
                          outline: none;
                          border-bottom: 1px solid #000 !important;
                          border-radius: 0px !important;
                        "
                      />
                      <el-select
                        v-model="form.pulseWeldDetails"
                        filterable
                        allow-create
                        default-first-option
                        clearable
                        :reserve-keyword="false"
                        :collapse-tags="false"
                        :teleported="true"
                        placement="bottom-start"
                        style="
                          position: absolute;
                          top: 0;
                          left: 0;
                          width: 100%;
                          height: 20px !important;
                        "
                        class="defect-select-hidden"
                        popper-class="defect-select-popper"
                        @visible-change="
                          visible => handleVisibleChange(visible, '脉冲焊接细节')
                        "
                      >
                        <el-option
                          v-for="opt in otherMaterials"
                          :key="opt"
                          :label="opt"
                          :value="opt"
                        />
                      </el-select>
                    </el-form-item>
                  </div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div style="width: 50%">层间温度</div>
                  <div style="width: 50%">脉冲焊接细节</div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div style="width: 50%; display: flex">
                    <strong>Post-heating:</strong>
                    <el-form-item
                      prop="postHeat"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick($event, $el, form.wpsNoRev + '-postHeat')
                      "
                    >
                      <el-input
                        type="textarea"
                        autosize
                        placeholder=""
                        class="no-border-textarea"
                        v-model="form.postHeat"
                        style="
                          font-size: 10px;
                          box-shadow: none !important;
                          outline: none;
                          border-bottom: 1px solid #000 !important;
                          border-radius: 0px !important;
                        "
                      />
                      <el-select
                        v-model="form.postHeat"
                        filterable
                        allow-create
                        default-first-option
                        clearable
                        :reserve-keyword="false"
                        :collapse-tags="false"
                        :teleported="true"
                        placement="bottom-start"
                        style="
                          position: absolute;
                          top: 0;
                          left: 0;
                          width: 100%;
                          height: 20px !important;
                        "
                        class="defect-select-hidden"
                        popper-class="defect-select-popper"
                        @visible-change="visible => handleVisibleChange(visible, '后热')"
                      >
                        <el-option
                          v-for="opt in otherMaterials"
                          :key="opt"
                          :label="opt"
                          :value="opt"
                        />
                      </el-select>
                    </el-form-item>
                  </div>
                  <div style="width: 50%; display: flex">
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
                      <el-input
                        type="textarea"
                        autosize
                        placeholder=""
                        class="no-border-textarea"
                        v-model="form.contactTubeToWorkDistance"
                        style="
                          font-size: 10px;
                          box-shadow: none !important;
                          outline: none;
                          border-bottom: 1px solid #000 !important;
                          border-radius: 0px !important;
                        "
                      />
                      <el-select
                        v-model="form.contactTubeToWorkDistance"
                        filterable
                        allow-create
                        default-first-option
                        clearable
                        :reserve-keyword="false"
                        :collapse-tags="false"
                        :teleported="true"
                        placement="bottom-start"
                        style="
                          position: absolute;
                          top: 0;
                          left: 0;
                          width: 100%;
                          height: 20px !important;
                        "
                        class="defect-select-hidden"
                        popper-class="defect-select-popper"
                        @visible-change="
                          visible => handleVisibleChange(visible, '导电嘴至工件距离')
                        "
                      >
                        <el-option
                          v-for="opt in otherMaterials"
                          :key="opt"
                          :label="opt"
                          :value="opt"
                        />
                      </el-select>
                    </el-form-item>
                  </div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div style="width: 50%">后热</div>
                  <div style="width: 50%">导电嘴至工件距离</div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div style="width: 50%; display: flex">
                    <strong>Pre-heat maintenance temperature:</strong>
                    <el-form-item
                      prop="postHeatTemp"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick($event, $el, form.wpsNoRev + '-postHeatTemp')
                      "
                    >
                      <el-input
                        type="textarea"
                        autosize
                        placeholder=""
                        class="no-border-textarea"
                        v-model="form.postHeatTemp"
                        style="
                          font-size: 10px;
                          box-shadow: none !important;
                          outline: none;
                          border-bottom: 1px solid #000 !important;
                          border-radius: 0px !important;
                        "
                      />
                      <el-select
                        v-model="form.postHeatTemp"
                        filterable
                        allow-create
                        default-first-option
                        clearable
                        :reserve-keyword="false"
                        :collapse-tags="false"
                        :teleported="true"
                        placement="bottom-start"
                        style="
                          position: absolute;
                          top: 0;
                          left: 0;
                          width: 100%;
                          height: 20px !important;
                        "
                        class="defect-select-hidden"
                        popper-class="defect-select-popper"
                        @visible-change="
                          visible => handleVisibleChange(visible, '后热温度')
                        "
                      >
                        <el-option
                          v-for="opt in otherMaterials"
                          :key="opt"
                          :label="opt"
                          :value="opt"
                        />
                      </el-select>
                    </el-form-item>
                  </div>
                  <div style="width: 50%; display: flex">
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
                      <el-input
                        type="textarea"
                        autosize
                        placeholder=""
                        class="no-border-textarea"
                        v-model="form.plasmaWeldDetails"
                        style="
                          font-size: 10px;
                          box-shadow: none !important;
                          outline: none;
                          border-bottom: 1px solid #000 !important;
                          border-radius: 0px !important;
                        "
                      />
                      <el-select
                        v-model="form.plasmaWeldDetails"
                        filterable
                        allow-create
                        default-first-option
                        clearable
                        :reserve-keyword="false"
                        :collapse-tags="false"
                        :teleported="true"
                        placement="bottom-start"
                        style="
                          position: absolute;
                          top: 0;
                          left: 0;
                          width: 100%;
                          height: 20px !important;
                        "
                        class="defect-select-hidden"
                        popper-class="defect-select-popper"
                        @visible-change="
                          visible => handleVisibleChange(visible, '等离子焊接细节')
                        "
                      >
                        <el-option
                          v-for="opt in otherMaterials"
                          :key="opt"
                          :label="opt"
                          :value="opt"
                        />
                      </el-select>
                    </el-form-item>
                  </div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div style="width: 50%">后热温度</div>
                  <div style="width: 50%">等离子焊接细节</div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div style="width: 50%; display: flex">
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
                      <el-input
                        type="textarea"
                        autosize
                        placeholder=""
                        class="no-border-textarea"
                        v-model="form.postweldHeatTreatment"
                        style="
                          font-size: 10px;
                          box-shadow: none !important;
                          outline: none;
                          border-bottom: 1px solid #000 !important;
                          border-radius: 0px !important;
                        "
                      />
                      <el-select
                        v-model="form.postweldHeatTreatment"
                        filterable
                        allow-create
                        default-first-option
                        clearable
                        :reserve-keyword="false"
                        :collapse-tags="false"
                        :teleported="true"
                        placement="bottom-start"
                        style="
                          position: absolute;
                          top: 0;
                          left: 0;
                          width: 100%;
                          height: 20px !important;
                        "
                        class="defect-select-hidden"
                        popper-class="defect-select-popper"
                        @visible-change="
                          visible => handleVisibleChange(visible, '焊后热处理/或时效')
                        "
                      >
                        <el-option
                          v-for="opt in otherMaterials"
                          :key="opt"
                          :label="opt"
                          :value="opt"
                        />
                      </el-select>
                    </el-form-item>
                  </div>
                  <div style="width: 50%; display: flex">
                    <strong>Torch angle:</strong>
                    <el-form-item
                      prop="torchAngle"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick($event, $el, form.wpsNoRev + '-torchAngle')
                      "
                    >
                      <el-input
                        type="textarea"
                        autosize
                        placeholder=""
                        class="no-border-textarea"
                        v-model="form.torchAngle"
                        style="
                          font-size: 10px;
                          box-shadow: none !important;
                          outline: none;
                          border-bottom: 1px solid #000 !important;
                          border-radius: 0px !important;
                        "
                      />
                      <el-select
                        v-model="form.torchAngle"
                        filterable
                        allow-create
                        default-first-option
                        clearable
                        :reserve-keyword="false"
                        :collapse-tags="false"
                        :teleported="true"
                        placement="bottom-start"
                        style="
                          position: absolute;
                          top: 0;
                          left: 0;
                          width: 100%;
                          height: 20px !important;
                        "
                        class="defect-select-hidden"
                        popper-class="defect-select-popper"
                        @visible-change="
                          visible => handleVisibleChange(visible, '焊炬角度')
                        "
                      >
                        <el-option
                          v-for="opt in otherMaterials"
                          :key="opt"
                          :label="opt"
                          :value="opt"
                        />
                      </el-select>
                    </el-form-item>
                  </div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div style="width: 50%">焊后热处理/或时效</div>
                  <div style="width: 50%">焊炬角度</div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div style="width: 50%; display: flex">
                    <strong>Time, temperature, method:</strong>
                    <el-form-item
                      prop="timeTempMethod"
                      style="margin-bottom: 0; flex: 1"
                      @contextmenu="
                        handleRightClick($event, $el, form.wpsNoRev + '-timeTempMethod')
                      "
                    >
                      <el-input
                        type="textarea"
                        autosize
                        placeholder=""
                        class="no-border-textarea"
                        v-model="form.timeTempMethod"
                        style="
                          font-size: 10px;
                          box-shadow: none !important;
                          outline: none;
                          border-bottom: 1px solid #000 !important;
                          border-radius: 0px !important;
                        "
                      />
                      <el-select
                        v-model="form.timeTempMethod"
                        filterable
                        allow-create
                        default-first-option
                        clearable
                        :reserve-keyword="false"
                        :collapse-tags="false"
                        :teleported="true"
                        placement="bottom-start"
                        style="
                          position: absolute;
                          top: 0;
                          left: 0;
                          width: 100%;
                          height: 20px !important;
                        "
                        class="defect-select-hidden"
                        popper-class="defect-select-popper"
                        @visible-change="
                          visible => handleVisibleChange(visible, '时间、温度、方式')
                        "
                      >
                        <el-option
                          v-for="opt in otherMaterials"
                          :key="opt"
                          :label="opt"
                          :value="opt"
                        />
                      </el-select>
                    </el-form-item>
                  </div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div style="width: 50%">时间，温度，方式</div>
                </div>
                <div style="display: flex; gap: 20px; margin-left: 10px">
                  <div style="width: 50%; display: flex">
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
                      <el-input
                        type="textarea"
                        autosize
                        placeholder=""
                        class="no-border-textarea"
                        v-model="form.heatingAndCoolingRates"
                        style="
                          font-size: 10px;
                          box-shadow: none !important;
                          outline: none;
                          border-bottom: 1px solid #000 !important;
                          border-radius: 0px !important;
                        "
                      />
                      <el-select
                        v-model="form.heatingAndCoolingRates"
                        filterable
                        allow-create
                        default-first-option
                        clearable
                        :reserve-keyword="false"
                        :collapse-tags="false"
                        :teleported="true"
                        placement="bottom-start"
                        style="
                          position: absolute;
                          top: 0;
                          left: 0;
                          width: 100%;
                          height: 20px !important;
                        "
                        class="defect-select-hidden"
                        popper-class="defect-select-popper"
                        @visible-change="
                          visible => handleVisibleChange(visible, '加热和冷却速度')
                        "
                      >
                        <el-option
                          v-for="opt in otherMaterials"
                          :key="opt"
                          :label="opt"
                          :value="opt"
                        />
                      </el-select>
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
                  <div style="width: 50%; display: flex">
                    <strong>Prepared by</strong>
                    <el-form-item
                      prop="preparedSignUrl"
                      @contextmenu="
                        handleRightClick($event, $el, form.wpsNoRev + '-preparedBy')
                      "
                    >
                      <img
                        v-if="form.preparedSignUrl"
                        style="
                          width: 110px;
                          height: 30px;
                          object-fit: contain;
                          position: absolute;
                          margin-top: -10px;
                        "
                        :src="url + form.preparedSignUrl"
                      />
                      <div class="bzr">
                        <el-autocomplete
                          placeholder=""
                          v-model="form.preparedBy"
                          clearable
                          :fetch-suggestions="queryCreateBySuggestions"
                          value-key="userName"
                          @select="handleSelectuser"
                          popper-class=""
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
                    </el-form-item>
                  </div>
                  <div style="width: 50%; display: flex">
                    <strong>Approved by</strong>
                    <el-form-item
                      prop="reviewBy"
                      @contextmenu="
                        handleRightClick($event, $el, form.wpsNoRev + '-reviewBy')
                      "
                    >
                      <img
                        v-if="form.reviewedSignUrl"
                        style="
                          width: 110px;
                          height: 30px;
                          object-fit: contain;
                          position: absolute;
                          margin-top: -10px;
                        "
                        :src="url + form.reviewedSignUrl"
                      />
                      <div class="bzr">
                        <el-autocomplete
                          placeholder=""
                          v-model="form.reviewBy"
                          clearable
                          :fetch-suggestions="queryCreateBySuggestions"
                          value-key="userName"
                          @select="handleSelectuser1"
                          style="width: 100%; opacity: 0.4"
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
import { onMounted, ref, getCurrentInstance } from "vue"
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
const url = import.meta.env.VITE_APP_BASE_API
const otherMaterials = ref([]) //下拉框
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
const weldProcName = ref()
const fillerMetalName = ref()
const fillerMetalSize = ref([])
const fillerMetalSizeMap = ref({})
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
})

const createElectricalRow = () => ({
  run: "", // 焊道 (run)
  weldingProcess: "", // 焊接方法 (Welding Process)
  fillerMaterial: "", // 焊材及规格 (Size of filler material)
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
// 用于判断展示哪一个模板
const selectedType = ref("船标")
const pqr = ref(null)
const handlewpsnopqr = () => {
  pqr.value.open(form.value.wpsType)
}
const selectionprq = pqr => {
  form.value.wpqrNo = pqr
}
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

  const response = await WPS_G02_get({ wpsId: selectedItem.wpsId })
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
// 可选：监听下拉菜单显示/隐藏
const handleVisibleChange = async (visible, key) => {
  const strogelist = JSON.parse(localStorage.getItem("optlist"))
  if (strogelist) {
    otherMaterials.value = strogelist[key]
  } else {
    let params = {
      wpsType: selectedType.value,
    }
    let res = await WPS_G10_get(params)
    if (res.code == 200) {
      localStorage.setItem("optlist", JSON.stringify(res.data))
      otherMaterials.value = res.data[key]
    }
  }
}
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
// 选中时的回调
const handleSelectuser = item => {
  console.log("选中了：", item)
  if (item.userSignList && typeof item.userSignList === "object") {
    const values = Object.values(item.userSignList)
    const randomIndex = Math.floor(Math.random() * values.length)
    form.value.preparedSignUrl = values[randomIndex]
  }
}
const handleSelectuser1 = item => {
  console.log("选中了：", item)
  if (item.userSignList && typeof item.userSignList === "object") {
    const values = Object.values(item.userSignList)
    const randomIndex = Math.floor(Math.random() * values.length)
    form.value.reviewedSignUrl = values[randomIndex]
  }
}
/**
 * 供父组件调用：校验表单并保存船标 WPS 数据，不生成、不上传 PDF。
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
  try {
    await sava()
    return true
  } catch (error) {
    console.error("船标WPS保存失败:", error)
    ElMessage.error(error?.message || "保存失败")
    return false
  } finally {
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
 * 将当前船标 WPS 表单生成 A4 竖向 PDF 文件。
 */
const createPdfFile = async () => {
  const origin = document.getElementById("wpsPrintArea")
  if (!origin) {
    throw new Error("未找到船标WPS表单，保存已中止")
  }

  let renderHost = null
  try {
    const clone = origin.cloneNode(true)
    // 处理输入框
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

    // 克隆节点脱离原父级后会丢失继承样式，复制实际文字样式。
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

    // 将实时控件值同步到克隆节点，避免 PDF 中出现空值。
    originControls.forEach((control, index) => {
      const cloneControl = cloneControls[index]
      if (!cloneControl) return
      // 文件输入框不允许程序化设置 value，跳过
      if (cloneControl.type === "file") return

      cloneControl.value = control.value
      cloneControl.setAttribute("value", control.value)
      if (cloneControl.tagName === "TEXTAREA") {
        cloneControl.textContent = control.value
      }
    })

    // 将输入控件转换为静态文本，保持竖向页面布局稳定。
    clone.querySelectorAll(".el-input").forEach(input => {
      const inner = input.querySelector(".el-input__inner")
      if (!inner) return

      const field = document.createElement("span")
      const appendText = input
        .querySelector(".el-input-group__append")
        ?.textContent?.trim()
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

    // 将多行输入框转换为静态文本，防止表格列宽被撑开。
    clone.querySelectorAll(".el-textarea").forEach(textarea => {
      const inner = textarea.querySelector(".el-textarea__inner")
      if (!inner) return

      const field = document.createElement("span")
      field.textContent = inner.value || inner.getAttribute("placeholder") || ""
      field.style.cssText =
        "display:block;width:100%;min-height:24px;padding:2px 4px;border:0;border-bottom:1px solid #333;border-radius:0;box-shadow:none;white-space:pre-wrap;color:#606266;font-size:inherit;line-height:1.4;box-sizing:border-box;"
      textarea.replaceWith(field)
    })

    // 使用绝对图片地址，确保 html2canvas 能加载接口返回的图片。
    const originImages = origin.querySelectorAll("img")
    const cloneImages = clone.querySelectorAll("img")
    originImages.forEach((image, index) => {
      if (cloneImages[index]) {
        cloneImages[index].src = image.src
      }
    })

    // 按 A4 竖向扣除 3mm 页边距后的宽度进行离屏排版。
    renderHost = document.createElement("div")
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

    // 等待克隆节点中的图片完成加载，避免 PDF 中出现空白。
    await Promise.all(
      Array.from(clone.querySelectorAll("img")).map(image => {
        if (image.complete) return Promise.resolve()
        return new Promise(resolve => {
          image.onload = resolve
          image.onerror = resolve
        })
      }),
    )

    const rawName = form.value.wpsNoRev || form.value.wpsNo || `PED-WPS-${Date.now()}`
    const fileName = `${String(rawName).replace(/[\\/:*?"<>|]/g, "_")}.pdf`
    const pdfBlob = await html2pdf()
      .set({
        margin: [3, 3, 3, 3],
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          allowTaint: false,
          backgroundColor: "#ffffff",
          logging: false,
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
    renderHost?.remove()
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

/**
 * 将船标 WPS 数据提交到保存接口，PDF 路径由生成 PDF 按钮通过 WPS_G15_get 单独保存。
 */
const sava = async () => {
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
const queryweldingProcessSuggestions = (queryString, cb) => {
  filterSuggestionList(weldProcName.value, queryString, cb)
}
const createDropdownSuggestions = key => {
  return (queryString, cb) => {
    const stroglist = JSON.parse(localStorage.getItem("optlist"))
    filterSuggestionList(stroglist[key], queryString, cb)
  }
}
const getFillerMetalSizeOptions = hcName => {
  const normalizedHcName = String(hcName ?? "").trim()
  if (!normalizedHcName) return fillerMetalSize.value

  return fillerMetalSizeMap.value[normalizedHcName] || []
}
const queryWeldLayerSuggestions = createDropdownSuggestions("焊层/焊道")
const queryheatInputSuggestions = createDropdownSuggestions("最小预热温度")
const querytypeSuggestions = createDropdownSuggestions("极性")
const querdlSuggestions = createDropdownSuggestions("电流")
const queryFillerMetalNameSuggestions = (queryString, cb) => {
  filterSuggestionList(fillerMetalName.value, queryString, cb)
}

const queryFillerMetalSizeSuggestions = (hcName, queryString, cb) => {
  filterSuggestionList(getFillerMetalSizeOptions(hcName), queryString, cb)
}
const mergeUniqueList = (source = [], append = []) => {
  return [...new Set([...source, ...append])]
}
const syncFillerMetalDropdownData = fillerMetalList => {
  if (!Array.isArray(fillerMetalList)) return

  const fillerMetalNameSet = new Set(fillerMetalName.value)
  const fillerMetalSizeSet = new Set(fillerMetalSize.value)
  const sizeMap = fillerMetalSizeMap.value

  fillerMetalList.forEach(item => {
    const hcName = String(item?.hcName ?? "").trim()
    const hcSize = String(item?.hcSize ?? "").trim()
    if (!hcName || !hcSize) return

    fillerMetalNameSet.add(hcName)
    fillerMetalSizeSet.add(hcSize)
    sizeMap[hcName] = mergeUniqueList(sizeMap[hcName], [hcSize])
  })

  fillerMetalName.value = [...fillerMetalNameSet]
  fillerMetalSize.value = [...fillerMetalSizeSet]
  fillerMetalSizeMap.value = sizeMap
}
const handleDiameterInput = (row, value) => {
  row.fillerMaterials = value
}
const handleFillerMetalChange = (row, hcName) => {
  row.fillerMaterial = hcName || ""

  const sizeOptions = getFillerMetalSizeOptions(hcName)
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
    let params = {
      wpsType: selectedType.value,
    }
    const responses = await Promise.all([WPS_G11_get(params)])
    responses.forEach(res => {
      if (res?.code === 200) {
        syncFillerMetalDropdownData(res.data.fillerMetalList)
        userList.value = res.data.userSignList
        let fillerMetalNameSet = []
        res.data.weldingMethodList.forEach(item => {
          const weldProc = String(item?.weldProc ?? "").trim()
          if (!weldProc) return
          fillerMetalNameSet.push(weldProc)
        })
        weldProcName.value = fillerMetalNameSet
        console.log(weldProcName, ">>>>>>>>>>>>>>>>>>>>>>>")
      }
    })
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

  // 隐藏日期控件图标
  :deep(.el-date-editor .el-input__suffix) {
    display: none;
  }
}

.wps-table {
  border-collapse: collapse;
  width: 100%;
  border: 1px solid black;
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
