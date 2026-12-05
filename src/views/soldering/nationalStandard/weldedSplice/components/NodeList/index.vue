<template>
  <div class="node-list-page" style="display: flex; height: 100%">
    <NodeListSidebar v-if="userPer.isEdit && showLeftSidebar" :collapsed="collapsed" :edit-active="EditActive" v-model:textarea="textarea"
      :select-tags="selectTags" :un-tags="unTags" :is-edit-hc-material="isEditHcMaterial"
      :is-edit-ndt-req="isEditNdtReq" :is-edit-weld-process="isEditWeldProcess" :base-model="BaseModel" :selectbase-type="selectbaseType"
      :current-selected-option-list="currentSelectedOptionList" :select-base-material="selectBaseMaterial"
      :current-option-list="currentOptionList" :select-base-model="selectBaseModel" :hj-list="hjList"
      :hjactive="hjactive" :editing-base-material-key="editingBaseMaterialKey" @enter="handleEnter"
      @tag-dblclick="handleTagDbClick" @undetermined-dblclick="handleDoubleClick"
      @delete-undetermined="handleDeleteUndetermined" @change-jt-model="changeJtModel"
      @remove-current-option="handleRemoveCurrentOption" @delete-base-material="handleDeleteBaseMaterial"
      @edit-base-material="handleEditBaseMaterialItem" @select-base="selectbase" @select-hj="selectHj"
      @edit-hc-material="handleEditHcMaterialItem" @edit-weld-process="handleEditWeldProcessItem"
      v-model:base-material-input="baseMaterialInput" :hc-material-input="hcMaterialInput"
      :weld-process-input="weldProcessInput"
      :editing-hc-material-key="editingHcMaterialKey" :editing-weld-process-key="editingWeldProcessKey"
      @base-material-enter="handleBaseMaterialEnter" />
    <div class="conent-box" :class="{ collapsed }">
      <div class="table-container" ref="tableContainerRef" @click="handleTableContainerClick"
        @keydown.tab.capture="handleTableTabCapture">
        <!--国标-->
        <CustomTableE ref="customTableRef" :key="tableDataRevision" :data="tableData" :columns="columns" :loading="loading" height="100%"
          table-key="welded_node_list" :showSelection="false" :showSearchIcons="false" :showTotalCount="true"
          :showSelectionColumn="true" :showIndex="true" :indxType="'gNo'" :selectable="isRowSelectable"
          :row-class-name="tableRowClassName" :tree-props="{ children: 'children' }"
          @selection-change="handleSelectionChange" @column-change="handleColumnChange" @row-click="handleRowClick"
          @cell-update="handleCellUpdate" :showExpandColumn="false" @sort-change="handleSortChange"
          @cell-contextmenu="handleCellContextMenu" class="node-table">
          <template #gNo_HEADER>
            <div class="outline-header" title="单击：全部展开/全部收起" @click.stop="toggleAllOutline" @mousedown.prevent>
              序
            </div>
          </template>
          <template #gNo="{ row }">
            <div class="outline-cell" @mousedown.prevent>
              <template v-if="isParentRow(row)">
                <span class="outline-toggle" @click.stop="toggleOutlineRow(row)">
                  <span class="outline-no">{{ row.__outlineNo ?? row.gNo ?? "" }}</span>
                  <span class="outline-pm">{{
                    hasOutlineChildren(row) ? (isOutlineExpanded(row) ? "−" : "+") : ""
                  }}</span>
                </span>
              </template>
              <template v-else>
                <span class="outline-child">{{ row.gNo ?? "" }}</span>
              </template>
            </div>
          </template>
          <!-- 接头编号 -->
          <template #hfNo="{ row, $index }">
            <div v-if="canEditParentTableRow(row) && isParentRow(row) && isEditingHfNoRow(row)"
              class="cell-content empty hf-no-edit-cell base-material-edit-cell" @click.stop @mousedown.stop>
              <el-input v-model="hfNoCellInput"
                style="background-color: rgba(255, 255, 255, 0) !important;box-shadow: none !important;" type="textarea"
                :autosize="{ minRows: 2, maxRows: 6 }"                 class="no-border-input hf-no-cell-input" placeholder="请输入接头编号"
                @keydown.space.stop
                @compositionstart="hfNoComposing = true"
                @compositionend="hfNoComposing = false"
                @keydown.enter.exact.prevent="handleEnterFromCell($event, row, $index)"
                @blur="applyTrailingHfCommaTrim" />
            </div>
            <div class="cell-content hf-no-display-cell option-cell-entry" v-else-if="canEditParentTableRow(row) && isParentRow(row)"
              data-edit-cell="hfNo"
              @click.stop="tableEdit('hfNo', row, $index)">
              <div class="hf-no-preview-text hf-no-flow">
                <template v-if="getHfNoSoftWrapPieces(row.hfNo).length">
                  <span
                    v-for="(piece, index) in getHfNoSoftWrapPieces(row.hfNo)"
                    :key="`hf-${index}`"
                    class="hf-no-piece"
                  >{{ piece }}</span>
                </template>
                <span v-else class="option-cell-empty-placeholder"></span>
              </div>
            </div>
            <div v-else class="cell-content hf-no-display-cell">
              <div class="hf-no-preview-text hf-no-flow">
                <span
                  v-for="(piece, index) in getHfNoSoftWrapPieces(row.hfNo)"
                  :key="`hf-plain-${index}`"
                  class="hf-no-piece"
                >{{ piece }}</span>
              </div>
            </div>
          </template>
          <!-- 母材 -->
          <template #baseMaterial="{ row, $index }">
            <div v-if="isParentRow(row)" class="cell-content base-material-cell parent-base-material-cell"
              data-edit-cell="baseMaterial"
              @click.stop
              @mousedown.stop.prevent="handleParentBaseMaterialClick(row, $index)">
              <div class="base-material-preview">
                <div
                  v-for="(line, index) in splitBaseMaterialHardLines(getParentBaseMaterialSummaryText(row))"
                  :key="`parent-bm-${index}`"
                  class="base-material-preview-item parent-base-material-summary soft-comma-wrap"
                >
                  {{ line }}
                </div>
              </div>
            </div>
            <div v-else-if="canEditChildTableRow(row) && isEditingBaseMaterialRow(row)"
              class="cell-content empty base-material-cell base-material-edit-cell" @click.stop @mousedown.stop>
              <el-input v-model="baseMaterialInput" type="textarea" :autosize="{ minRows: 2, maxRows: 6 }"
                style="background-color: rgba(255, 255, 255, 0) !important;box-shadow: none !important;"
                class="no-border-input base-material-cell-input" placeholder="如 Q315/12d1,12OD2 或 Q315,Q316/3.5d4"
                @keydown.space.stop
                @keydown.enter.exact.prevent="handleBaseMaterialEnter(row, $index)" />
              <div v-for="(material, key) in selectBaseMaterial" :key="`bm-selected-${key}`"
                class="base-material-line base-material-table-item" :class="{
                  'base-material-table-item--editing':
                    isEditingBaseMaterialKey(material),
                }" @click.stop="handleEditBaseMaterialItem(material)">
                {{ formatBaseMaterialText(material) }}
              </div>
              <template v-if="!editingBaseMaterialKey">
                <div v-for="(value, key) in getBaseMaterialLineList(
                  baseMaterialInputPreviewList,
                  row,
                )" :key="`bm-table-preview-${key}`" class="base-material-line base-material-input-preview-line">
                  {{ value.text }}
                </div>
              </template>
            </div>
            <div class="cell-content base-material-cell child-base-material-cell" v-else data-edit-cell="baseMaterial"
              @click.stop="handleChildBaseMaterialClick(row)" @mousedown.stop>
              <div class="base-material-preview">
                <div
                  v-for="(value, key) in getBaseMaterialDisplayLines(row.baseMaterial, row)"
                  :key="`plain-${key}`"
                  class="base-material-preview-item soft-comma-wrap"
                  :class="{ 'field-changed-text': value.changed && isParentRow(row) }"
                >
                  {{ value.text }}
                </div>
              </div>
            </div>
          </template>
          <!-- 焊接方法 -->
          <template #weldProcess="{ row, $index }">
            <div v-if="canEditParentTableRow(row) && isParentRow(row) && isEditingWeldProcessRow(row)"
              class="cell-content empty base-material-cell base-material-edit-cell" @click.stop @mousedown.stop>

              <el-input v-model="weldProcessInput" type="textarea" :autosize="{ minRows: 2, maxRows: 6 }"
                style="background-color: rgba(255, 255, 255, 0) !important;box-shadow: none !important;"
                class="no-border-input hc-material-cell-input" placeholder="多个焊接方法以,分隔，如 GTAW(氩弧焊),SMAW(手工电弧焊)"
                @input="handleWeldProcessInput"
                @keydown.space.stop
                @keydown.enter.exact.prevent="handleWeldProcessEnter(row, $index)" />
              <div v-for="(value, key) in getWeldProcessLineList(hjactive, row)" :key="`weld-selected-${key}`"
                class="base-material-line base-material-table-item" :class="{
                  'field-changed-text': value.changed && isParentRow(row),
                  'base-material-table-item--editing': isEditingWeldProcessKey(hjactive[key]),
                }" @click.stop="handleEditWeldProcessItem(hjactive[key])">
                {{ value.text }}
              </div>
            </div>
            <div class="cell-content base-material-cell option-cell-entry" v-else data-edit-cell="weldProcess"
              @click.stop="tableEdit('weldProcess', row, $index)">
              <el-tooltip v-if="shouldShowWeldProcessTooltip(row.weldProcess)" class="box-item" effect="dark"
                placement="bottom-start">
                <div class="base-material-preview">
                  <div v-for="(value, key) in getPreviewWeldProcessLineList(
                    row.weldProcess,
                    row,
                  )" :key="`weld-preview-${key}`" class="base-material-preview-item" :class="{
                    'field-changed-text': value.changed && isParentRow(row),
                  }">
                    {{ value.text }}
                  </div>
                  <div class="base-material-preview-item">...</div>
                </div>
                <template #content>
                  <div v-for="(value, key) in getWeldProcessLineList(row.weldProcess, row)" :key="`weld-tooltip-${key}`"
                    :class="{
                      'field-changed-text': value.changed && isParentRow(row),
                    }">
                    {{ value.text }}
                  </div>
                </template>
              </el-tooltip>
              <div v-else class="base-material-preview">
                <div v-for="(value, key) in getPreviewWeldProcessLineList(
                  row.weldProcess,
                  row,
                )" :key="`weld-plain-${key}`" class="base-material-preview-item" :class="{
                  'field-changed-text': value.changed && isParentRow(row),
                }">
                  {{ value.text }}
                </div>
                <span v-if="!getPreviewWeldProcessLineList(row.weldProcess, row).length"
                  class="option-cell-empty-placeholder"></span>
              </div>
            </div>
          </template>
          <!-- 焊接材料 -->
          <template #hcMaterial="{ row, $index }">
            <div v-if="canEditParentTableRow(row) && isParentRow(row) && isEditingHcMaterialRow(row)"
              class="cell-content empty base-material-cell base-material-edit-cell" @click.stop @mousedown.stop>

              <el-input v-model="hcMaterialInput" type="textarea" :autosize="{ minRows: 2, maxRows: 6 }"
                style="background-color: rgba(255, 255, 255, 0) !important;box-shadow: none !important;"
                class="no-border-input hc-material-cell-input" placeholder="多个焊材以;分隔，如 ER308L Φ2.4;E308-16 Φ3.2"
                @input="handlehcMaterialInput($event,$index,row)"
                @keydown.space.stop
                @keydown.enter.exact.prevent="handleHcMaterialEnter(row, $index)" />
              <div v-for="(value, key) in getHcMaterialLineList(selectHcMaterial, row)" :key="`hc-selected-${key}`"
                class="base-material-line base-material-table-item" :class="{
                  'field-changed-text': value.changed && isParentRow(row),
                  'base-material-table-item--editing': isEditingHcMaterialKey(selectHcMaterial[key]),
                }" @click.stop="handleEditHcMaterialItem(selectHcMaterial[key])">
                {{ value.text }}
              </div>
            </div>
            <div v-else class="cell-content base-material-cell option-cell-entry" data-edit-cell="hcMaterial"
              @click.stop="tableEdit('hcMaterial', row, $index)">
              <el-tooltip v-if="shouldShowHcMaterialTooltip(row.hcMaterial)" class="box-item" effect="dark"
                placement="bottom-start">
                <div class="base-material-preview">
                  <div v-for="(value, key) in getPreviewHcMaterialLineList(
                    row.hcMaterial,
                    row,
                  )" :key="`hc-preview-${key}`" class="base-material-preview-item" :class="{
                    'field-changed-text': value.changed && isParentRow(row),
                  }">
                    {{ value.text }}
                  </div>
                  <div class="base-material-preview-item">...</div>
                </div>
                <template #content>
                  <div v-for="(value, key) in getHcMaterialLineList(row.hcMaterial, row)" :key="`hc-tooltip-${key}`"
                    :class="{
                      'field-changed-text': value.changed && isParentRow(row),
                    }">
                    {{ value.text }}
                  </div>
                </template>
              </el-tooltip>
              <div v-else class="base-material-preview">
                <div v-for="(value, key) in getPreviewHcMaterialLineList(
                  row.hcMaterial,
                  row,
                )" :key="`hc-plain-${key}`" class="base-material-preview-item" :class="{
                  'field-changed-text': value.changed && isParentRow(row),
                }">
                  {{ value.text }}
                </div>
                <span v-if="!getPreviewHcMaterialLineList(row.hcMaterial, row).length"
                  class="option-cell-empty-placeholder"></span>
              </div>
            </div>
          </template>
          <!-- 工艺规程 -->
          <template #wpsNo="{ row, column, $index }">
            <div v-if="isRightPanelCellEditActive('wpsNo', row)" style="width: 100%;" data-tab-edit-cell="wpsNo"
              :data-tab-edit-anchor="isParentRow(row) ? undefined : getActiveRowKey(row)" tabindex="-1">
              <ImagePreview v-if="getRightPanelFieldRow(row).imageUrl" :src="getRightPanelFieldRow(row).imageUrl"
                width="18px" height="18px" class="wps-preview-trigger" />
              <div class="cell-content empty">
                <el-tag v-if="getRightPanelFieldRow(row).wpsNo" :closable="canEditParentTableRow(getRightPanelFieldRow(row))"
                  @close="handleCloseWpsNo(getRightPanelFieldRow(row))">
                  {{ getRightPanelFieldRow(row).wpsNo }}
                </el-tag>
                <span v-if="!getRightPanelFieldRow(row).wpsNo" class="option-cell-empty-placeholder"></span>
              </div>
            </div>
            <div class="cell-content option-cell-entry" v-else data-edit-cell="wpsNo"
              @mousedown.stop @click.stop="tableEdit('wpsNo', row, $index, column)">
              <div style="display: flex; align-items: center; min-height: 36px; width: 100%">
                <ImagePreview v-if="getRightPanelFieldRow(row).imageUrl" :src="getRightPanelFieldRow(row).imageUrl"
                  width="18px" height="18px" class="wps-preview-trigger" @click.stop />
                <el-tag v-if="getRightPanelFieldRow(row).wpsNo"
                  :closable="canEditParentTableRow(getRightPanelFieldRow(row)) && isParentRow(row)"
                  @close="handleCloseWpsNo(getRightPanelFieldRow(row))">
                  {{ getRightPanelFieldRow(row).wpsNo }}
                </el-tag>
                <span v-else style="display: inline-block; width: 100%; min-height: 24px"></span>
              </div>
            </div>
          </template>


          <template #pqrNo="{ row, column, $index }">
            <div class="cell-content hf-no-display-cell pqr-no-display-cell" @click.stop="lookPQR(row)">
              <span
                v-for="(no, index) in splitCommaDisplayLines(row.pqrNo)"
                :key="`pqr-${index}-${no}`"
                class="comma-break-line"
              >{{ no }}</span>
            </div>
          </template>

          <template #isNcrNew="{ row }">
            <span v-if="row.isNcrNew==1" class="exception"
              style="border: 1px solid #b7eb8f; background: #fff7e6; color: #52c41a">是
            </span>
            <span v-else class="exception"
              style="border: 1px solid #ffd591; background: #f6ffed; color: #fa8c16">否</span>

            <!-- <div v-if="row.isNcrNew ">{{ row.isNcrNew }}111111111111111</div> -->
          </template>




          <!-- pqrNo -->
          <!-- 推荐焊工资格 -->
          <template #recWpq="{ row, column, $index }">
            <div v-if="isRightPanelCellEditActive('recWpq', row)" style="width:100%;" data-tab-edit-cell="recWpq"
              :data-tab-edit-anchor="isParentRow(row) ? undefined : getActiveRowKey(row)" tabindex="-1">
              <div class="cell-content empty">
                <div v-for="(value, key) in getRecWpqLineList(getRightPanelFieldRow(row).recWpq, getRightPanelFieldRow(row))"
                  :key="`recwpq-edit-${key}`" class="base-material-line">
                  {{ value.text }}
                </div>
                <span v-if="!getRecWpqLineList(getRightPanelFieldRow(row).recWpq, getRightPanelFieldRow(row)).length"
                  class="option-cell-empty-placeholder"></span>
              </div>
            </div>
            <div class="cell-content base-material-cell option-cell-entry" v-else data-edit-cell="recWpq"
              @mousedown.stop @click.stop="tableEdit('recWpq', row, $index, column)">
              <el-tooltip v-if="shouldShowRecWpqTooltip(getRightPanelFieldRow(row).recWpq)" class="box-item"
                effect="dark" placement="bottom-start">
                <div class="base-material-preview">
                  <div v-for="(value, key) in getPreviewRecWpqLineList(getRightPanelFieldRow(row).recWpq, getRightPanelFieldRow(row))"
                    :key="`recwpq-preview-${key}`" class="base-material-preview-item">
                    {{ value.text }}
                  </div>
                  <div class="base-material-preview-item">...</div>
                </div>
                <template #content>
                  <div v-for="(value, key) in getRecWpqLineList(getRightPanelFieldRow(row).recWpq, getRightPanelFieldRow(row))"
                    :key="`recwpq-tooltip-${key}`">
                    {{ value.text }}
                  </div>
                </template>
              </el-tooltip>
              <div v-else class="base-material-preview">
                <div v-for="(value, key) in getPreviewRecWpqLineList(getRightPanelFieldRow(row).recWpq, getRightPanelFieldRow(row))"
                  :key="`recwpq-plain-${key}`" class="base-material-preview-item">
                  {{ value.text }}
                </div>
                <span
                  v-if="!getPreviewRecWpqLineList(getRightPanelFieldRow(row).recWpq, getRightPanelFieldRow(row)).length"
                  class="option-cell-empty-placeholder"></span>
              </div>
            </div>
          </template>
          <!-- 无损检测要求 -->
          <template #ndtReq="{ row, $index }">
            <div v-if="row.editField == 'ndtReq'" style="width:100%;" data-tab-edit-cell="ndtReq" tabindex="-1">
              <div class="cell-content empty ndt-req-lines">
                <div v-for="(value, key) in getNdtReqLineList(row.ndtReq, row)" :key="`ndt-edit-${key}`"
                  class="base-material-line" :class="{
                    'field-changed-text': value.changed && isParentRow(row),
                  }">
                  {{ value.text }}
                </div>
              </div>
            </div>
            <div class="cell-content base-material-cell" v-else-if="(isParentRow(row) ? canEditParentTableRow(row) : canEditChildTableRow(row))"
              @click.stop="tableEdit('ndtReq', row, $index)">
              <el-tooltip v-if="shouldShowNdtReqTooltip(row.ndtReq)" class="box-item" effect="dark"
                placement="bottom-start">
                <div class="base-material-preview ndt-req-lines">
                  <div v-for="(value, key) in getPreviewNdtReqLineList(row.ndtReq, row)" :key="`ndt-preview-${key}`"
                    class="base-material-preview-item" :class="{
                      'field-changed-text': value.changed && isParentRow(row),
                    }">
                    {{ value.text }}
                  </div>
                  <div class="base-material-preview-item">...</div>
                </div>
                <template #content>
                  <div v-for="(value, key) in getNdtReqLineList(row.ndtReq, row)" :key="`ndt-tooltip-${key}`" :class="{
                    'field-changed-text': value.changed && isParentRow(row),
                  }">
                    {{ value.text }}
                  </div>
                </template>
              </el-tooltip>
              <div v-else class="base-material-preview ndt-req-lines">
                <div v-for="(value, key) in getPreviewNdtReqLineList(row.ndtReq, row)" :key="`ndt-plain-${key}`"
                  class="base-material-preview-item" :class="{
                    'field-changed-text': value.changed && isParentRow(row),
                  }">
                  {{ value.text }}
                </div>
              </div>
            </div>
            <div v-else class="cell-content base-material-cell">
              <div class="base-material-preview ndt-req-lines">
                <div v-for="(value, key) in getPreviewNdtReqLineList(row.ndtReq, row)" :key="`ndt-readonly-${key}`"
                  class="base-material-preview-item" :class="{
                    'field-changed-text': value.changed && isParentRow(row),
                  }">
                  {{ value.text }}
                </div>
              </div>
            </div>
          </template>
          <!-- 版本状态 -->
          <template #revStatus="{ row }">
            <div v-if="isParentRow(row) && hasParentRevTags(row)" class="rev—status-type">
              <span class="exception" :style="getParentRevTagStyle(row, '1')">编 </span>
              <span class="exception" :style="getParentRevTagStyle(row, '2')">审</span>
              <span class="exception" :style="getParentRevTagStyle(row, '3')">批</span>
              <span class="exception" :style="getParentRevTagStyle(row, '4')">下发</span>
            </div>
            <div v-else class="cell-content">
              {{ formatRevStatusDisplay(row.revStatus) }}
            </div>
          </template>
          <!-- 定额状态 -->
          <template #deStatus="{ row }">
            <span v-if="getDeStatusValue(row) == '0'" class="exception"
              style="border: 1px solid #b7eb8f; background: #fff7e6; color: #52c41a">未定额
            </span>
            <span v-if="getDeStatusValue(row) == '1'" class="exception"
              style="border: 1px solid #ffd591; background: #f6ffed; color: #fa8c16">已定额</span>
          </template>
        </CustomTableE>
      </div>
      <!-- 自定义右键菜单 -->
      <div v-if="contextMenuVisible" class="custom-context-menu"
        :style="{ top: menuTop + 'px', left: menuLeft + 'px' }">
        <ul>
          <li v-if="canContextCopy" @mousedown.prevent.stop @click="handleAction('copy')">
            <el-text class="mx-1" type="primary">复制</el-text>
          </li>
          <li v-if="canContextPaste" @mousedown.prevent.stop @click="handleAction('paste')">
            <el-text class="mx-1" type="success">粘贴</el-text>
          </li>
          <li v-if="canUpgradeContextChild" @mousedown.prevent.stop @click="handleAction('upgrade')">
            <el-text class="mx-1" type="warning">升级</el-text>
          </li>
        </ul>
      </div>
      <NodeListBottomStats v-if="userPer.isEdit" :show="showBottom" :bottom-left-stats="bottomLeftStats"
        :bottom-right-stats="bottomRightStats" :is-bottom-left-card-disabled="isBottomLeftCardDisabled"
        :is-bottom-right-card-disabled="isBottomRightCardDisabled" @left-card-dblclick="handleBottomLeftCardDblClick"
        @right-card-dblclick="handleBottomRightCardClick" @dismiss-left-card="dismissBottomLeftCard"
        @dismiss-right-card="dismissBottomRightCard" />
      <!-- 栅栏控制图标 - 绝对定位 -->
      <div v-if="canEditNodeList && showGridIcon" class="grid-control-icon" ref="gridControlRef">
        <img :src="resizeIcon" alt="栅栏布局" @click="handleControlClick" />
      </div>

      <OQRView ref="pqrRef"></OQRView>
      <div v-if="showRemarkPanel" class="remark-panel">
        <img
          class="remark-panel__icon imgList"
          :src="resizeIcon"
          :style="{ transform: `rotate(${remarkRotateDeg}deg)` }"
          alt="备注信息"
          @click="toggleRemarkPanel"
        />
        <Transition name="remark-panel">
          <div v-show="remarkExpanded" class="remark-panel__body remark_text">
            <div>工艺备注：{{ displayRemarkText }}</div>
          </div>
        </Transition>
      </div>
    </div>

    <weldUpgrade ref="weldUpgradeRef"></weldUpgrade>
  </div>
</template>
<script setup name="NodeList">
// 引入图片资源

import {
  ref,
  watch,
  nextTick,
  computed,
  onMounted,
  reactive,
  toRefs,
  defineExpose,
  toRaw,
} from "vue"
import { useRoute } from "vue-router"
import { getProjectLH } from "@/layout/components/Sidebar/projectRouteSync.js"
import useUserStore from "@/store/modules/user"
import { columns as columnsData } from "./colums"
import { ElMessage, ElMessageBox } from "element-plus"
import CustomTableE from "@/components/CustomTableE/index_g.vue"
import NodeListSidebar from "./components/NodeListSidebar.vue"

import OQRView from "./components/OQRView.vue"

import weldUpgrade from "./components/weldUpgrade.vue"


import NodeListBottomStats from "./components/NodeListBottomStats.vue"
import {
  HF_NO_ERROR_TIP,
  getInvalidHfItem,
  normalizeHfSymbols,
} from "./utils/validateHfNo.js"
import { expandHfItem, expandHfNoItems } from "./utils/expandHfNo.js"
import {
  normalizeBaseMaterialInput,
  parseBaseMaterialInput,
  mergeBaseMaterialSelections,
  getBaseMaterialInputValidationError,
  formatBaseMaterialForInput,
  aggregateParentBaseMaterialFromChildren,
} from "./utils/parseBaseMaterialInput"
import {
  normalizeHcMaterialInput,
  splitHcMaterialInputSegments,
} from "./utils/parseHcMaterialInput"
import {
  normalizeWeldProcessInput,
  splitWeldProcessInputSegments,
} from "./utils/parseWeldProcessInput"
import { sortNdtReqItems } from "./utils/sortNdtReq.js"
import { useNodeListOptions } from "./composables/useNodeListOptions"
import { useNodeListBottomStats } from "./composables/useNodeListBottomStats"
import rightPanelIcon from "@/assets/images/rightpanel.png"
import {
  getNodeList,
  deleteNodeRows,
  saveNodeList,
  submitNodeVersionStatus,
  reviewNodeVersionStatus,
  approveNodeVersionStatus,
  rejectNodeVersionStatus,
  upgradeNodeVersionStatus,
  GYHJXM013_G36_post,
  getHfNoUnTags,
  GYHJXM013_G37_post,
  getBaseMaterialOptions,
  getWeldMethodOptions,
  getWeldMaterialOptions,
  getNdtReqOptions,
  columnsList,
  getHfAllTags,
  GYHJXM013_G19_get
} from "@/api/GYHJXM013"
import { mergeColumns } from '@/utils/columnUtil'
import { Row } from "element-plus/es/components/table-v2/src/components/index.mjs"
const props = defineProps({
  collapsed: {
    type: Boolean,
    default: false,
  },
  currentSearchText: {
    type: String,
    default: "",
  },
  userPer: {
    // 用户权限
    type: Object,
    default: () => ({}),
  },
  // 栅栏图标路径
  resizeIcon: {
    type: String,
    default: rightPanelIcon,
  },
  // 节点备注信息
  remarkText: {
    type: String,
    default: "",
  },
})
const pqrRef = ref()
const collapsed = computed(() => props.collapsed)
const canEditNodeList = computed(() => props.userPer?.isEdit === true)
// 统一判断节点清单编辑权限，所有会修改表格/打开编辑面板的入口都先经过这里。
const ensureNodeListEditable = (showMessage = true) => {
  if (canEditNodeList.value) return true
  if (showMessage) {
    ElMessage.warning("当前用户无编辑权限")
  }
  return false
}
const columns = ref([])
const loading = ref(false)
const tableDataRevision = ref(0)
const unALLTags = ref([])
const route = useRoute()
const userStore = useUserStore()
const EditActive = ref(0) // 编辑状态 0=无 1=接头编号 2=母材/焊材/无损/焊接方法
const showLeftSidebar = ref(false) // 编辑母材/焊材/焊接方法/接头编号时展示左侧面板
let resetDismissedBottomCards = () => {}
const weldUpgradeRef = ref(null)

function showLeftPanel(mode = 1) {
  EditActive.value = mode
  showLeftSidebar.value = mode >= 1 && mode <= 3
  if (mode === 2) {
    resetDismissedBottomCards()
  }
}

function hideLeftPanel() {
  showLeftSidebar.value = false
  EditActive.value = 0
}

function clearHfNoEditStateOnly() {
  if (editRowType.value.name !== "hfNo") return

  editRowType.value = {
    name: "",
    index: -1,
    childId: "",
  }
  tableData.value.forEach(item => {
    if (item.editField === "hfNo") {
      item.editField = ""
    }
    if (Array.isArray(item?.children)) {
      item.children.forEach(child => {
        if (child.editField === "hfNo") {
          child.editField = ""
        }
      })
    }
  })
}

function dismissLeftHfNoPanel() {
  clearTableEditState()
}

function getEditingHfNoRow() {
  if (editRowType.value.name !== "hfNo" || editRowType.value.index < 0) {
    return null
  }
  const row = tableData.value[editRowType.value.index]
  return row && isParentRow(row) ? row : null
}

function shouldKeepHfNoPanelForSelection(selection = []) {
  const editingRow = getEditingHfNoRow()
  if (!editingRow) return false

  const nextSelection = Array.isArray(selection) ? selection : []
  if (!nextSelection.length) return true

  return nextSelection.some(item => isSameParentRow(item, editingRow))
}

function shouldKeepBaseMaterialEditForSelection() {
  const { name, index, childId } = editRowType.value
  return name === "baseMaterial" && index >= 0 && Boolean(childId)
}

function shouldKeepLeftPanelEditForSelection(selection = []) {
  if (shouldKeepHfNoPanelForSelection(selection)) return true
  if (shouldKeepBaseMaterialEditForSelection()) return true
  return false
}

function handleTableContainerClick(event) {
  if (!canEditNodeList.value) return
  const target = event?.target
  if (!target) return
  if (target.closest("[data-edit-cell]")) return
  if (
    target.closest(
      ".parent-base-material-cell, .base-material-cell, .option-cell-entry",
    )
  ) {
    return
  }
  if (target.closest(".hf-no-edit-cell, .base-material-edit-cell")) return
  const clickedCell = target.closest("td.el-table__cell")
  if (
    clickedCell?.querySelector?.(
      ".parent-base-material-cell, .base-material-cell, .option-cell-entry, [data-tab-edit-cell]",
    )
  ) {
    return
  }
  dismissLeftHfNoPanel()
}
const hfNoCellInput = ref("") // 表格单元格内接头编号草稿，与侧边栏 textarea 独立，回车后才同步
const hfNoComposing = ref(false) // 中文输入法组字中，回车用于选词而非提交
const isSubmittingHfNo = ref(false) // 防止回车重复触发导致误报「本行编号已存在」
const cellNavigationLock = ref(false) // 防止 Tab/Enter 切换单元格时重复提交接口
const baseMaterialInput = ref("") // 母材快捷输入，实时解析并同步右侧已选区
const hcMaterialInput = ref("") // 焊接材料快捷输入，回车后同步到左侧已选区
const weldProcessInput = ref("") // 焊接方法快捷输入，回车后同步到左侧已选区
const editingHcMaterialKey = ref("") // 表格内点击修改的已选焊材
const editingWeldProcessKey = ref("") // 表格内点击修改的已选焊接方法
const editingBaseMaterialKey = ref("") // 当前点击修改的已选母材
const customTableRef = ref(null)
const tableContainerRef = ref(null)
const isActivatingInsertedRow = ref(false)
const isOpeningChildBaseMaterialFromParent = ref(false)
let pendingPointerReleasePromise = null
let suppressParentHfNoPointerUntil = 0

function beginPointerReleaseGate() {
  pendingPointerReleasePromise = waitForPointerRelease()
}

async function awaitPointerReleaseGate() {
  if (!pendingPointerReleasePromise) return
  const releasePromise = pendingPointerReleasePromise
  pendingPointerReleasePromise = null
  await releasePromise
  await nextTick()
}

function waitForPointerRelease() {
  return new Promise(resolve => {
    if (typeof window === "undefined") {
      resolve()
      return
    }
    const finish = () => {
      window.removeEventListener("mouseup", finish, true)
      window.removeEventListener("pointerup", finish, true)
      window.removeEventListener("pointercancel", finish, true)
      resolve()
    }
    window.addEventListener("mouseup", finish, true)
    window.addEventListener("pointerup", finish, true)
    window.addEventListener("pointercancel", finish, true)
  })
}

function markSuppressParentHfNoPointer(durationMs = 450) {
  suppressParentHfNoPointerUntil = Date.now() + durationMs
}

function shouldSuppressParentHfNoPointer() {
  return Date.now() < suppressParentHfNoPointerUntil
}

function toggleTableRowExpansion(row, expanded = true) {
  customTableRef.value?.getTableRef?.()?.toggleRowExpansion?.(row, expanded)
}
const remarkExpanded = ref(false)
// const remarkRotateDeg = computed(() => (remarkExpanded.value ? 270 : 90))
const remarkRotateDeg = ref(90)
const showRemarkPanel = computed(() => {
  const text = String(props.remarkText ?? "").trim()
  return Boolean(text) || canEditNodeList.value
})

let displayRemarkText = ref('暂无备注信息')

async function toggleRemarkPanel() {
  remarkExpanded.value = !remarkExpanded.value

    let res = await GYHJXM013_G19_get({
      LH: LH.value,
    })
    if(res.code==200){
      displayRemarkText.value = res.data

    }
}

// 底部只跟母材、焊材、无损检测。焊接方法编辑时不展示底部母材统计。
const BOTTOM_STATS_EDIT_TYPES = ["baseMaterial", "hcMaterial", "ndtReq"]
const showBottom = computed(
  () =>
    !collapsed.value &&
    EditActive.value === 2 &&
    BOTTOM_STATS_EDIT_TYPES.includes(editRowType.value.name),
)
// 当前编辑行数据
const editRow = ref({})
// 判断当前表格行是不是父行。
const isParentRow = row => {
  if (row?.__isParentRow) return true
  const rawGNo = String(row?.gNo ?? "").trim()
  if (!rawGNo) return false
  const n = Number(rawGNo)
  return Number.isFinite(n) && Math.floor(n) === n
}

// 获取定额状态值：父级取子级中的最小值
const getDeStatusValue = row => {
  if (!row) return row?.deStatus ?? ""

  // 如果是父级且有子级，取子级中 deStatus 的最小值
  if (isParentRow(row) && row?.children?.length) {
    const childStatuses = row.children.map(child => Number(child.deStatus) || 0)
    const minStatus = Math.min(...childStatuses)
    return String(minStatus)
  }

  // 否则返回自身的 deStatus
  return row.deStatus ?? ""
}

// 将子行 revStatus 映射成父行展示用的1编/2校/3审/4批状态。
// 规则：末位 5和0 视为 1，其余只保留 1/2/3/4。
const getRevTagStatus = revStatus => {
  const statusText = String(revStatus ?? "").trim()
  if (!statusText) return ""

  const lastChar = statusText.slice(-1)
  if (lastChar === "5" || lastChar === "0") return "1"
  if (["1", "2", "3", "4"].includes(lastChar)) return lastChar
  return ""
}

// 遍历父行所有子行的版本标签，并去重后返回数组。
const getParentRevTagList = row => {
  const statusList = []
  if (!isParentRow(row) || !Array.isArray(row?.children)) {
    return statusList
  }

  row.children.forEach(child => {
    const status = getRevTagStatus(child?.revStatus)
    if (!status) return
    if (statusList.includes(status)) return

    statusList.push(status)
  })

  return statusList
}

// 父行要不要显示版本状态四个标签
const hasParentRevTags = row => getParentRevTagList(row).length > 0

// 计算父行版本标签的激活样式。
const getParentRevTagStyle = (row, status) => {
  const active = getParentRevTagList(row).includes(status)
  return active
    ? {
  border: "1px solid #00994d",
  background: "#317854",
  color: "#ffffff",
}
    : {
      border: "1px solid #d9d9d9",
      background: "#f5f5f5",
      color: "#8c8c8c",
    }
}

// 将子行版本状态转换成未确定项使用的版本号。
const getUnTagVersion = (revStatus = "") => {
  const match = String(revStatus ?? "")
    .trim()
    .match(/(?:Rev\.?)?(\d+)\.(\d+)$/i)

  if (!match) return "0.8"

  const [, major, minor] = match
  return `${major}.${minor === "1" ? "8" : "9"}`
}

// 统一推荐焊工资格字段为数组，兼容字符串与数组两种返回。
const normalizeRecWpqValue = value => {
  if (Array.isArray(value)) {
    return value.map(item => String(item ?? "").trim()).filter(Boolean)
  }

  return String(value ?? "")
    .split(",")
    .map(item => item.trim())
    .filter(Boolean)
}

// 将推荐焊工资格数组格式化为逗号分隔文本。
const formatRecWpqText = value => normalizeRecWpqValue(value).join(",")

// 统一子行版本状态展示，模板中固定使用 Rev 作为前缀。
const formatRevStatusDisplay = (revStatus = "") => {
  const normalized = normalizeRevStatusForRequest(revStatus)
  if (!normalized) return ""
  return `Rev.${normalized}`
}

// 接口只接收版本号数字，页面展示时再补 Rev 前缀。
const normalizeRevStatusForRequest = (revStatus = "") =>
  String(revStatus ?? "")
    .trim()
    .replace(/^Rev\.?/i, "")

const isRowIssued = row => {
  const suffix = String(normalizeRevStatusForRequest(row?.revStatus)).trim().slice(-1)
  return suffix === "4"
}

const hasIssuedChildRow = parentRow => {
  const children = Array.isArray(parentRow?.children) ? parentRow.children : []
  return children.some(isRowIssued)
}

const canEditChildTableRow = row => canEditNodeList.value && !isRowIssued(row)

const canEditParentTableRow = row => {
  if (!canEditNodeList.value || !row) return false
  if (!isParentRow(row)) return canEditChildTableRow(row)
  const children = Array.isArray(row.children) ? row.children : []
  if (children.length) return !hasIssuedChildRow(row)
  return !isRowIssued(row)
}

const isRowOperationLocked = row => {
  if (!row) return false
  if (isParentRow(row)) {
    const children = Array.isArray(row.children) ? row.children : []
    if (children.length) return hasIssuedChildRow(row)
  }
  return isRowIssued(row)
}

function validateRowOperable(row, { forParentField = false } = {}) {
  if (!ensureNodeListEditable(false)) return false
  if (!row) return false

  if (isParentRow(row)) {
    if (forParentField || !Array.isArray(row.children) || !row.children.length) {
      if (hasIssuedChildRow(row)) {
        ElMessage.warning("当前行存在已下发数据，不能操作")
        return false
      }
    }
    return true
  }

  if (isRowIssued(row)) {
    ElMessage.warning("当前行已下发，不能操作")
    return false
  }
  return true
}

const getUnTagCodeName = item => String(item?.hfNo ?? item?.name ?? item ?? "").trim()

const cloneUnTagValue = value => JSON.parse(JSON.stringify(value))

// 记录从“未确定项”取走的编号。只有这里登记过的编号，后续删除时才允许回填。
const consumedUnTagMap = new Map()

const rememberConsumedUnTag = (group, item, groupIndex) => {
  const tagName = getUnTagCodeName(item)
  if (!tagName || consumedUnTagMap.has(tagName)) return

  const groupSnapshot = cloneUnTagValue({
    ...group,
    codeArr: [],
  })
  consumedUnTagMap.set(tagName, {
    group: groupSnapshot,
    item: cloneUnTagValue(item),
    groupIndex,
    firstLetter: tagName.charAt(0).toLowerCase(),
  })
}

const hasCodeInUnTags = tagName =>
  unTags.value.some(group =>
    (group.codeArr || []).some(item => getUnTagCodeName(item) === tagName),
  )

const findRestorableUnTagGroupIndex = record => {
  const groupId = String(record?.group?.id ?? "").trim()
  if (groupId) {
    const idIndex = unTags.value.findIndex(
      group => String(group?.id ?? "").trim() === groupId,
    )
    if (idIndex > -1) return idIndex
  }

  return unTags.value.findIndex(group =>
    (group.codeArr || []).some(
      item => getUnTagCodeName(item).charAt(0).toLowerCase() === record.firstLetter,
    ),
  )
}

// 删除编号时，只回填曾经来自“未确定项”的编号；用户手动输入的新编号没有记录，不会误回填。
const restoreCodesToUnTags = (tagNames = []) => {
  tagNames.forEach(tag => {
    const tagName = String(tag ?? "").trim()
    if (!tagName) return

    const record = consumedUnTagMap.get(tagName)
    if (!record) return

    if (hasCodeInUnTags(tagName)) {
      consumedUnTagMap.delete(tagName)
      return
    }

    const item = cloneUnTagValue(record.item)
    if (!getUnTagCodeName(item)) {
      item.hfNo = tagName
    }

    const targetIndex = findRestorableUnTagGroupIndex(record)
    if (targetIndex > -1) {
      unTags.value[targetIndex].codeArr = [
        ...(unTags.value[targetIndex].codeArr || []),
        item,
      ]
    } else {
      const insertIndex = Math.min(
        record.groupIndex ?? unTags.value.length,
        unTags.value.length,
      )
      unTags.value.splice(insertIndex, 0, {
        ...cloneUnTagValue(record.group),
        codeArr: [item],
      })
    }

    consumedUnTagMap.delete(tagName)
  })
}

// 从未确定项中移除指定编号，并记录来源，供后续删除时判断是否需要回填。
const removeCodesFromUnTags = (tagNames = []) => {
  if (!tagNames.length) return
  const removeSet = new Set(tagNames.map(tag => String(tag ?? "").trim()).filter(Boolean))
  if (!removeSet.size) return

  unTags.value = unTags.value
    .map((group, groupIndex) => {
      const codeArr = (group.codeArr || []).filter(item => {
        const tagName = getUnTagCodeName(item)
        const shouldRemove = removeSet.has(tagName)
        if (shouldRemove) {
          rememberConsumedUnTag(group, item, groupIndex)
        }
        return !shouldRemove
      })

      return {
        ...group,
        codeArr,
      }
    })
    .filter(group => group.codeArr.length > 0)
}

// 序列：展开状态（仅父行）、序号重算、表头/行内展开收起
const outlineExpanded = ref(new Set())
// 生成父行展开状态使用的唯一键。
const getOutlineRowKey = row => row?.id ?? row?.gNo ?? row
// 判断父行是否有可展开的子行。
const hasOutlineChildren = row => Array.isArray(row?.children) && row.children.length > 0
// 判断当前父行是否处于展开状态。
const isOutlineExpanded = row => outlineExpanded.value.has(getOutlineRowKey(row))
const activeRowKey = ref("")
// 生成当前高亮行使用的唯一键。
const getActiveRowKey = row => String(row?.id ?? `${row?.gNo ?? ""}_${row?.hfNo ?? ""}`)
const childSelectionRevStatusKey = ref("")
const isApplyingSelectionGuard = ref(false)
const lastSelectionKeys = ref(new Set())
const EMPTY_REV_STATUS_KEY = "__EMPTY_REV_STATUS__"
const getSelectionRowKey = row => getActiveRowKey(row)
const getRevStatusLastKey = row => {
  const suffix = String(normalizeRevStatusForRequest(row?.revStatus)).trim().slice(-1)
  return suffix || EMPTY_REV_STATUS_KEY
}
// 将版本状态末位归并为勾选分组；1/5/8/9属于同一类，可一起勾选。
const getRevStatusSelectionGroupKey = row => {
  const statusKey = getRevStatusLastKey(row)
  return ["1", "5", "8", "9"].includes(statusKey) ? "1_5_8_9" : statusKey
}
// 子行手动多选时，隐藏与当前版本状态分组不一致的子行复选框。
const shouldHideChildSelectionCheckbox = row =>
  !isParentRow(row) &&
  Boolean(childSelectionRevStatusKey.value) &&
  getRevStatusSelectionGroupKey(row) !== childSelectionRevStatusKey.value
// 仅子行被勾选时隐藏所有父行复选框，避免父行呈现半选/可选的误导状态。
const shouldHideParentSelectionCheckbox = row => {
  if (!isParentRow(row)) {
    return false
  }

  const selectedRows = Array.isArray(selectRow.value) ? selectRow.value : []
  const hasSelectedChildRows = selectedRows.some(item => item && !isParentRow(item))
  const hasSelectedParentRows = selectedRows.some(item => item && isParentRow(item))

  return hasSelectedChildRows && !hasSelectedParentRows
}
// 已下发子行不可勾选；父行存在已下发子行时父行字段也不可编辑。
const isRowSelectable = row => {
  if (!row) return false
  if (isParentRow(row)) return true
  return !isRowIssued(row)
}
// 清空子行多选的版本状态基准和上一次选择快照。
const resetChildSelectionGuard = () => {
  childSelectionRevStatusKey.value = ""
  lastSelectionKeys.value = new Set()
}
// 记录当前复选框选中行的稳定 key，用于保存/状态流转后恢复勾选。
const getCurrentSelectionKeys = () =>
  Array.isArray(selectRow.value)
    ? selectRow.value.map(item => getSelectionRowKey(item)).filter(Boolean)
    : []
// 按稳定 key 从最新 tableData 中重新找到父行和子行对象。
const getNodeRowsBySelectionKeys = keys => {
  const keySet = new Set(keys)
  const rows = []

  tableData.value.forEach(parentRow => {
    if (keySet.has(getSelectionRowKey(parentRow))) {
      rows.push(parentRow)
    }
    if (Array.isArray(parentRow?.children)) {
      parentRow.children.forEach(childRow => {
        if (keySet.has(getSelectionRowKey(childRow))) {
          rows.push(childRow)
        }
      })
    }
  })

  return rows
}
// 父行只有在其全部子行都选中时才保持选中；任一子行取消，父行也取消全选态。
const syncParentSelectionWithChildren = selection => {
  const selectedRows = Array.isArray(selection) ? selection : []
  const selectedKeySet = new Set(selectedRows.map(row => getSelectionRowKey(row)))

  return selectedRows.filter(row => {
    if (!isParentRow(row) || !Array.isArray(row?.children) || !row.children.length) {
      return true
    }

    return row.children.every(child => selectedKeySet.has(getSelectionRowKey(child)))
  })
}
// 父行勾选时补齐全部子行，避免 el-table 只回传父行导致 sync 后又立刻取消勾选。
const ensureParentSelectionIncludesChildren = selection => {
  const selectedRows = Array.isArray(selection) ? [...selection] : []
  const selectedKeySet = new Set(selectedRows.map(row => getSelectionRowKey(row)))

  selectedRows.forEach(row => {
    if (!isParentRow(row) || !Array.isArray(row?.children) || !row.children.length) {
      return
    }

    row.children.forEach(child => {
      const childKey = getSelectionRowKey(child)
      if (!selectedKeySet.has(childKey)) {
        selectedKeySet.add(childKey)
        selectedRows.push(child)
      }
    })
  })

  return selectedRows
}
const getSelectionKeySet = rows =>
  new Set((Array.isArray(rows) ? rows : []).map(row => getSelectionRowKey(row)))
const isSameSelectionKeySet = (leftKeys, rightKeys) => {
  if (leftKeys.size !== rightKeys.size) return false
  for (const key of leftKeys) {
    if (!rightKeys.has(key)) return false
  }
  return true
}
const isSameSelectionKeys = (left, right) =>
  isSameSelectionKeySet(getSelectionKeySet(left), getSelectionKeySet(right))
// el-table 树形勾选父行时 selection-change 可能只回传父行，需补齐子行后再与 next 比较。
const isExpansionSelection = (targetKeys, sourceKeys) =>
  targetKeys.size > sourceKeys.size &&
  [...sourceKeys].every(key => targetKeys.has(key))
// 判断本次新增的子行是否由父行勾选联动带入；父行全选子行不受“同版本状态”限制。
const isChildAddedByParentSelection = (childRow, addedParentRows = []) =>
  addedParentRows.some(parentRow =>
    (parentRow?.children || []).some(
      child => getSelectionRowKey(child) === getSelectionRowKey(childRow),
    ),
  )
// 当前已选子行状态一致时保留该状态；状态混杂通常来自父行全选，此时清空手动子行选择基准。
const getUniformChildSelectionRevStatusKey = childRows => {
  if (!Array.isArray(childRows) || !childRows.length) return ""
  const statusKeys = [
    ...new Set(childRows.map(row => getRevStatusSelectionGroupKey(row))),
  ]
  return statusKeys.length === 1 ? statusKeys[0] : ""
}
// 根据当前选中行重建子行版本状态基准，常用于接口更新版本状态后同步限制条件。
const syncChildSelectionGuardFromSelection = () => {
  const selection = Array.isArray(selectRow.value) ? selectRow.value : []
  const selectedChildRows = selection.filter(item => item && !isParentRow(item))
  childSelectionRevStatusKey.value =
    getUniformChildSelectionRevStatusKey(selectedChildRows)
  lastSelectionKeys.value = new Set(selection.map(item => getSelectionRowKey(item)))
}
// 保存或状态接口会更新行对象/版本状态，恢复复选框状态以保持父子勾选一致。
const restoreSelectionFromSnapshot = async (snapshot = {}) => {
  const keys = Array.isArray(snapshot?.keys) ? snapshot.keys : []
  const hfNos = Array.isArray(snapshot?.hfNos) ? snapshot.hfNos : []

  let rows = getNodeRowsBySelectionKeys(keys)
  if (!rows.length && hfNos.length) {
    rows = getNodeRowsByHfNos(hfNos)
  }

  selectRow.value = rows
  selectChildRow.value = []
  syncChildSelectionGuardFromSelection()

  isApplyingSelectionGuard.value = true
  try {
    await nextTick()
    customTableRef.value?.clearSelection?.()
    rows.forEach(row => {
      customTableRef.value?.toggleRowSelection?.(row, true)
    })
    await nextTick()
  } finally {
    isApplyingSelectionGuard.value = false
  }
}

const restoreSelectionByKeys = async keys => {
  await restoreSelectionFromSnapshot({ keys, hfNos: [] })
}
// 设置当前高亮行并同步表格当前行。null清掉当前高亮行
const setActiveRow = row => {
  activeRowKey.value = row ? getActiveRowKey(row) : ""
  customTableRef.value?.setCurrentRow?.(row || null)
}

/** 行点击选中子行：高亮子行，复选框只勾子行，不把母行当作当前选中 */
async function syncChildRowSelection(childRow) {
  if (!childRow || isParentRow(childRow)) return

  const childKey = getSelectionRowKey(childRow)
  selectRow.value = [childRow]
  selectChildRow.value = [childRow]
  childSelectionRevStatusKey.value = getRevStatusSelectionGroupKey(childRow)
  lastSelectionKeys.value = new Set([childKey])

  setActiveRow(childRow)

  isApplyingSelectionGuard.value = true
  try {
    await nextTick()
    customTableRef.value?.clearSelection?.()
    customTableRef.value?.toggleRowSelection?.(childRow, true)
    await nextTick()
  } finally {
    isApplyingSelectionGuard.value = false
  }
}

/** 子行点工艺规程/推荐焊工资质：选中与高亮母行，传参与点母行一致 */
async function syncParentRowSelection(parentRow) {
  if (!parentRow || !isParentRow(parentRow)) return

  selectRow.value = [parentRow]
  selectChildRow.value = []
  syncChildSelectionGuardFromSelection()

  setActiveRow(parentRow)

  isApplyingSelectionGuard.value = true
  try {
    await nextTick()
    customTableRef.value?.clearSelection?.()
    customTableRef.value?.toggleRowSelection?.(parentRow, true)
    await nextTick()
  } finally {
    isApplyingSelectionGuard.value = false
  }
}

// 判断本次行点击是否来自选择列/复选框；这种点击只处理勾选，不激活当前行。
const isSelectionClick = (column, event) =>
  column?.type === "selection" ||
  event?.target?.closest?.(".el-checkbox") ||
  event?.target?.closest?.("td.el-table-column--selection")
// 根据高亮键查找父行或子行。
const findRowByActiveKey = (targetKey = activeRowKey.value) => {
  if (!targetKey) return null

  for (const row of tableData.value || []) {
    if (getActiveRowKey(row) === targetKey) return row
    if (Array.isArray(row?.children)) {
      const childRow = row.children.find(child => getActiveRowKey(child) === targetKey)
      if (childRow) return childRow
    }
  }

  return null
}
// 在表格刷新后恢复之前选中的高亮行。
const restoreActiveRow = async (targetKey = activeRowKey.value) => {
  await nextTick()
  const row = findRowByActiveKey(targetKey)
  if (row) {
    setActiveRow(row)
  }
}
// 按行 id 在当前表格数据中查找父行或子行。
const findNodeRowById = targetId => {
  for (const row of tableData.value || []) {
    if (String(row?.id) === String(targetId)) return row
    if (Array.isArray(row?.children)) {
      const childRow = row.children.find(child => String(child?.id) === String(targetId))
      if (childRow) return childRow
    }
  }

  return null
}

const dataState = reactive({
  tableData: [], // 表格数据
  textarea: "",
  allTags: [], // 所有标签
  selectTags: [], //选中的标签
  unTags: [], //未选中的标签
  selectBaseModel: "", //选中的母材【牌号】
  selectbaseType: "", //选中的母材【规格】
  BaseModel: {
    data: [],
    grade: [],
    specsTop: [],
    specsRest: [],
  }, //母材待选列表
  selectBaseMaterial: [], //已选母材
  selectHcMaterial: [], //已选焊材
  selectNdtReq: [], //已选无损检测要求
  hjList: [], //全部焊接方法
  hjactive: [],
  editRowType: {
    name: "",
    index: 0,
    childId: "",
  }, //当前选中表格的节点
  selectRow: [], //复选框选中的行
  selectChildRow: [], // 子级选中的行
})

const {
  tableData,
  textarea,
  selectTags,
  unTags,
  selectBaseModel,
  BaseModel,
  selectBaseMaterial,
  selectHcMaterial,
  selectNdtReq,
  hjList,
  hjactive,
  editRowType,
  selectbaseType,
  selectRow,
  selectChildRow,
} = toRefs(dataState)

const LH = ref("")

// 标记新建父行，供选项同步和保存前清洗复用。
const isNewParentRowId = id => String(id ?? "").startsWith("new_")

// 标记新建子行，供保存前清洗复用。
const isNewChildRowId = id => String(id ?? "").includes("_child_")

// 格式化单条母材信息，供表格展示和底部统计复用。
// 格式化母材显示内容，统一移除多余空格。
const formatBaseMaterialText = (material = "") => {
  return String(material ?? "").trim()
}

// 左侧选择区的状态与交互逻辑统一收口到 composable 中。
const {
  isEditHcMaterial,
  isEditNdtReq,
  isEditWeldProcess,
  currentSelectedOptionList,
  currentOptionList,
  getOptionCellConfig,
  clearOptionSelections,
  openOptionCellEditor,
  getBaseMaterial,
  syncBaseSpecsByGrade,
  getWeldMethodList,
  loadWeldProcessOptionsForRow,
  getHcMaterialOptions,
  getNdtList,
  resetOptionsFetchCache,
  syncCurrentOptionToRow,
  addCurrentOptionItem,
  removeCurrentOptionItem,
  selectbase,
  changeJtModel,
  delhanderbase,
  selectHj,
} = useNodeListOptions({
  LH,
  EditActive,
  editRowType,
  tableData,
  BaseModel,
  selectBaseModel,
  selectbaseType,
  selectBaseMaterial,
  selectHcMaterial,
  selectNdtReq,
  hjList,
  hjactive,
  getBaseMaterialOptions,
  getWeldMethodOptions,
  getWeldMaterialOptions,
  getNdtReqOptions,
  ElMessage,
  syncNodeFamilyFields,
  clearBaseMaterialInput: () => {
    baseMaterialInput.value = ""
  },
  getBaseMaterialInput: () => baseMaterialInput.value,
  setBaseMaterialInput: value => {
    baseMaterialInput.value = String(value ?? "")
    editingBaseMaterialKey.value = ""
  },
  commitBaseMaterialFromSidebar: () => commitBaseMaterialInput(),
})

// 底部统计区的汇总与快捷填充逻辑统一收口到 composable 中。
const {
  bottomLeftStats,
  bottomRightStats,
  isBottomLeftCardDisabled,
  isBottomRightCardDisabled,
  handleBottomLeftCardDblClick,
  handleBottomRightCardClick,
  dismissBottomLeftCard,
  dismissBottomRightCard,
  resetDismissedBottomCards: resetDismissedBottomCardsFromComposable,
} = useNodeListBottomStats({
  tableData,
  selectRow,
  editRowType,
  selectBaseMaterial,
  isEditHcMaterial,
  isEditNdtReq,
  isParentRow,
  formatBaseMaterialText,
  getOptionCellConfig,
  syncCurrentOptionToRow,
  ElMessage,
  clearBaseMaterialInput: () => {
    baseMaterialInput.value = ""
  },
  refreshParentBaseMaterialAggregate,
})

resetDismissedBottomCards = resetDismissedBottomCardsFromComposable

const outlineAllExpanded = computed(() => {
  const parents = (tableData.value || []).filter(
    r => isParentRow(r) && hasOutlineChildren(r),
  )
  if (parents.length === 0) return false
  return parents.every(r => outlineExpanded.value.has(getOutlineRowKey(r)))
})

const emits = defineEmits(["handleClickWps", "nodeListSaved"])

// 右侧抽屉
const showGridIcon = ref(true)
const resizeIcon = rightPanelIcon
function handleControlClick() {
  if (!ensureNodeListEditable()) return

  const selectedParent = getSelectedParentRowForSidebarAction()
  if (!selectedParent) {
    ElMessage.warning("请先选择数据")
    return
  }
  showGridIcon.value = false
  emits("handleClickWps", {
    open: true,
    activeVal: "1",
    rowData: selectedParent,
  })
}

// 保存原始值，后面对比变色
const cloneSnapshotValue = value => JSON.parse(JSON.stringify(toRaw(value)))

function normalizeArrayFieldValue(value) {
  if (Array.isArray(value)) {
    return value.map(item => String(item ?? "").trim()).filter(Boolean)
  }

  if (typeof value === "string") {
    return value
      .split(",")
      .map(item => item.trim())
      .filter(Boolean)
  }

  if (value === null || value === undefined || value === "") {
    return []
  }

  return [String(value).trim()].filter(Boolean)
}

// 无损检测要求按 VT、RT、UT、MT、PT、其他的固定业务顺序排列。
function normalizeNdtReqValue(value) {
  return sortNdtReqItems(normalizeArrayFieldValue(value))
}

// 记录字段原值，检测要求统一排序后再比较，避免顺序差异误报变更。
function buildRowFieldSnapshot(row = {}) {
  return {
    baseMaterial: cloneSnapshotValue(normalizeBaseMaterialFieldValue(row?.baseMaterial)),
    weldProcess: cloneSnapshotValue(normalizeArrayFieldValue(row?.weldProcess)),
    hcMaterial: cloneSnapshotValue(normalizeArrayFieldValue(row?.hcMaterial)),
    recWpq: cloneSnapshotValue(normalizeRecWpqValue(row?.recWpq)),
    ndtReq: cloneSnapshotValue(normalizeNdtReqValue(row?.ndtReq)),
  }
}

function normalizeBaseMaterialFieldValue(value) {
  return cloneSnapshotValue(normalizeArrayFieldValue(value))
}

const FAMILY_SYNC_FIELDS = [
  "baseMaterial",
  "weldProcess",
  "hcMaterial",
  "wpsNo",
  "pqrNo",
  "recWpq",
  "ndtReq",
]

// 统一父子行同步字段的格式，并固定无损检测要求的排列顺序。
function normalizeFamilyFieldValue(field, value) {
  if (field === "recWpq") {
    return cloneSnapshotValue(normalizeRecWpqValue(value))
  }
  if (["baseMaterial", "weldProcess", "hcMaterial", "ndtReq"].includes(field)) {
    return cloneSnapshotValue(
      field === "baseMaterial"
        ? normalizeBaseMaterialFieldValue(value)
        : field === "ndtReq"
          ? normalizeNdtReqValue(value)
          : normalizeArrayFieldValue(value),
    )
  }
  return cloneSnapshotValue(value ?? "")
}

function applyFamilyFieldValues(targetRow, sourceRow, fields = FAMILY_SYNC_FIELDS) {
  if (!targetRow || !sourceRow) return
  fields.forEach(field => {
    targetRow[field] = normalizeFamilyFieldValue(field, sourceRow[field])
  })
}

function refreshParentBaseMaterialAggregate(parentRow) {
  if (!parentRow || !isParentRow(parentRow)) return
  const aggregated = aggregateParentBaseMaterialFromChildren(parentRow.children)
  parentRow.baseMaterial = aggregated ? [aggregated] : []
}

function getParentBaseMaterialSummaryText(parentRow) {
  if (!parentRow || !isParentRow(parentRow)) return ""
  return aggregateParentBaseMaterialFromChildren(parentRow.children)
}

function expandParentOutlineRow(parentRow) {
  if (!isParentRow(parentRow) || !hasOutlineChildren(parentRow)) return
  const key = getOutlineRowKey(parentRow)
  if (!outlineExpanded.value.has(key)) {
    outlineExpanded.value.add(key)
    toggleTableRowExpansion(parentRow, true)
  }
}

function hasParentHfNoValue(parentRow) {
  if (!parentRow || !isParentRow(parentRow)) return false
  return uniqTags(parseHfTags(parentRow.hfNo)).length > 0
}

function getParentHfNoDraftForRow(parentIndex, parentRow) {
  if (
    editRowType.value.name === "hfNo" &&
    editRowType.value.index === parentIndex
  ) {
    return hfNoCellInput.value || textarea.value
  }

  const activeRow = findRowByActiveKey()
  if (
    parentRow &&
    activeRow &&
    isSameParentRow(activeRow, parentRow) &&
    (hfNoCellInput.value || textarea.value)
  ) {
    return hfNoCellInput.value || textarea.value
  }

  return ""
}

function resolveParentRowFromClick(parentRow, fallbackIndex = -1) {
  if (!parentRow) return null

  const resolveFromTableData = () => {
    let parentIndex = findParentRowIndex(parentRow)

    if (parentIndex < 0 && parentRow?.id != null) {
      parentIndex = tableData.value.findIndex(
        item => isParentRow(item) && String(item?.id) === String(parentRow.id),
      )
    }
    if (parentIndex < 0 && parentRow?.__rowUid != null) {
      parentIndex = tableData.value.findIndex(
        item => isParentRow(item) && item?.__rowUid === parentRow.__rowUid,
      )
    }
    if (parentIndex < 0 && fallbackIndex >= 0 && fallbackIndex < tableData.value.length) {
      const fallbackRow = tableData.value[fallbackIndex]
      if (fallbackRow && isSameParentRow(fallbackRow, parentRow)) {
        parentIndex = fallbackIndex
      }
    }
    if (parentIndex < 0) return null

    const row = tableData.value[parentIndex]
    return row && isParentRow(row) && isSameParentRow(row, parentRow)
      ? { row, parentIndex }
      : null
  }

  if (isParentRow(parentRow)) {
    return resolveFromTableData()
  }

  if (parentRow?.id != null || parentRow?.__rowUid != null) {
    return resolveFromTableData()
  }

  return null
}

async function commitParentHfNoDraftForBaseMaterial(parentRow, fallbackIndex = -1) {
  const resolved = resolveParentRowFromClick(parentRow, fallbackIndex)
  if (!resolved) return false

  const { row, parentIndex } = resolved

  if (hasParentHfNoValue(row)) {
    if (!Array.isArray(row.children) || !row.children.length) {
      const tags = uniqTags(parseHfTags(row.hfNo))
      if (tags.length) {
        splitParentToChildren(parentIndex, "hfNo", tags)
        recalcOutlineNos()
      }
    }
    return true
  }

  const draftSource = getParentHfNoDraftForRow(parentIndex, row)
  const sanitizedDraft = trimTrailingHfCommas(draftSource)
  const draftTags = uniqTags(parseHfTags(sanitizedDraft))
  if (!draftTags.length) {
    ElMessage.warning("请先填写接头编号")
    return false
  }

  const invalidItem = getInvalidHfItem(sanitizedDraft)
  if (invalidItem) {
    showHfInputError(invalidItem)
    return false
  }

  selectRow.value = [row]
  setActiveRow(row)

  tableData.value.forEach(item => {
    item.editField = ""
    if (Array.isArray(item?.children)) {
      item.children.forEach(child => {
        child.editField = ""
      })
    }
  })
  row.editField = "hfNo"
  editRowType.value = {
    name: "hfNo",
    index: parentIndex,
    childId: "",
  }
  setHfNoDrafts(sanitizedDraft, { updateTags: true })

  const committed = await handleEnter(hfNoCellInput.value)
  if (!committed) return false

  const afterResolved = resolveParentRowFromClick(parentRow, fallbackIndex)
  if (!afterResolved) return false

  const { row: savedRow, parentIndex: savedIndex } = afterResolved
  if (!hasParentHfNoValue(savedRow)) return false

  if (!Array.isArray(savedRow.children) || !savedRow.children.length) {
    const tags = uniqTags(parseHfTags(savedRow.hfNo))
    if (tags.length) {
      splitParentToChildren(savedIndex, "hfNo", tags)
      recalcOutlineNos()
    }
  }

  return true
}

async function ensureParentHfNoReadyForBaseMaterialEdit(parentRow, fallbackIndex = -1) {
  if (!parentRow || !isParentRow(parentRow)) return null

  const committed = await commitParentHfNoDraftForBaseMaterial(parentRow, fallbackIndex)
  if (!committed) return null

  const resolved = resolveParentRowFromClick(parentRow, fallbackIndex)
  if (!resolved) return null

  const { row, parentIndex } = resolved
  if (!hasParentHfNoValue(row)) return null

  return { row, parentIndex }
}

async function navigateFromParentHfNoToFirstChildBaseMaterial(parentRow, parentIndex) {
  const resolvedIndex = resolveParentRowIndex(parentRow, parentIndex)
  let row = getTableParentRow(parentRow, resolvedIndex) ?? tableData.value[resolvedIndex]
  if (!row || !isParentRow(row) || !hasParentHfNoValue(row)) return false

  if (!Array.isArray(row.children) || !row.children.length) {
    const tags = uniqTags(parseHfTags(row.hfNo))
    if (!tags.length) return false
    splitParentToChildren(resolvedIndex, "hfNo", tags)
    recalcOutlineNos()
    row = tableData.value[resolvedIndex] ?? row
  }

  expandParentOutlineRow(row)
  await nextTick()
  toggleTableRowExpansion(row, true)
  await nextTick()
  await nextTick()

  row = tableData.value[resolvedIndex] ?? row
  const firstChild = Array.isArray(row.children)
    ? row.children.find(child => !isRowIssued(child))
    : null
  if (!firstChild) {
    if (Array.isArray(row.children) && row.children.some(isRowIssued)) {
      ElMessage.warning("当前行存在已下发数据，不能操作")
    }
    return false
  }

  await tableEdit("baseMaterial", firstChild, resolvedIndex)
  return editRowType.value.name === "baseMaterial"
}

let handlingParentBaseMaterialClick = false

async function handleParentBaseMaterialClick(parentRow, fallbackIndex = -1) {
  if (!isParentRow(parentRow) || handlingParentBaseMaterialClick) return
  handlingParentBaseMaterialClick = true
  isOpeningChildBaseMaterialFromParent.value = true
  beginPointerReleaseGate()
  try {
    if (!ensureNodeListEditable(false)) {
      setActiveRow(parentRow)
      expandParentOutlineRow(parentRow)
      return
    }

    if (!validateRowOperable(parentRow, { forParentField: true })) {
      setActiveRow(parentRow)
      expandParentOutlineRow(parentRow)
      return
    }

    const resolved = resolveParentRowFromClick(parentRow, fallbackIndex)
    if (!resolved) {
      ElMessage.warning("未找到当前母行，请重新点击")
      return
    }

    const context = await ensureParentHfNoReadyForBaseMaterialEdit(
      resolved.row,
      resolved.parentIndex,
    )
    if (!context) {
      const { row, parentIndex } = resolved
      if (!hasParentHfNoValue(row)) {
        const draft = trimTrailingHfCommas(getParentHfNoDraftForRow(parentIndex, row))
        const draftTags = uniqTags(parseHfTags(draft))
        if (!draftTags.length) {
          await tableEdit("hfNo", row, parentIndex)
          return
        }
        ElMessage.warning("接头编号提交失败，请按 Enter 确认后再编辑母材")
      }
      return
    }

    setActiveRow(context.row)
    selectChildRow.value = []

    const opened = await navigateFromParentHfNoToFirstChildBaseMaterial(
      context.row,
      context.parentIndex,
    )
    if (!opened) {
      ElMessage.warning("未找到可编辑的子行，请确认接头编号已正确提交")
    }
  } finally {
    handlingParentBaseMaterialClick = false
    isOpeningChildBaseMaterialFromParent.value = false
    pendingPointerReleasePromise = null
  }
}

function findParentRowByChild(childRow) {
  if (!childRow) return null
  return (
    tableData.value.find(
      row =>
        Array.isArray(row?.children) &&
        row.children.some(child => isSameChildRow(child, childRow)),
    ) || null
  )
}

async function switchChildBaseMaterialEdit(childRow, parentRow, parentIndex) {
  if (!childRow || !parentRow || parentIndex < 0) return

  if (!commitBaseMaterialInput()) {
    clearBaseMaterialDrafts()
  }

  if (Array.isArray(parentRow.children)) {
    parentRow.children.forEach(child => {
      if (child && !isSameChildRow(child, childRow)) {
        child.editField = ""
      }
    })
  }

  selectBaseModel.value = ""
  selectbaseType.value = ""
  const materials = normalizeBaseMaterialFieldValue(childRow.baseMaterial)
  selectBaseMaterial.value = [...materials]
  clearBaseMaterialDrafts()

  editRowType.value = {
    name: "baseMaterial",
    index: parentIndex,
    childId: String(childRow.id ?? ""),
  }
  childRow.editField = "baseMaterial"

  setActiveRow(childRow)
  selectChildRow.value = [childRow]
  selectRow.value = []

  expandParentOutlineRow(parentRow)
  if (EditActive.value !== 2) {
    showLeftPanel(2)
  }
  await nextTick()
  await focusCellInputForField("baseMaterial")
  markSuppressParentHfNoPointer()
}

async function handleChildBaseMaterialClick(childRow) {
  if (!childRow || isParentRow(childRow)) return

  if (!ensureNodeListEditable(false)) {
    setActiveRow(childRow)
    return
  }

  if (!validateRowOperable(childRow)) {
    setActiveRow(childRow)
    return
  }

  const parentRow = findParentRowByChild(childRow)
  const parentIndex = parentRow ? findParentRowIndex(parentRow) : -1
  if (!parentRow || parentIndex < 0) {
    ElMessage.warning("未找到当前编辑行")
    return
  }

  if (isActiveTableEdit("baseMaterial", parentIndex, childRow)) {
    setActiveRow(childRow)
    selectChildRow.value = [childRow]
    selectRow.value = []
    await focusCellInputForField("baseMaterial")
    return
  }

  const { name, index, childId } = editRowType.value
  const targetChildId = String(childRow.id ?? "")
  const isSwitchingSibling =
    name === "baseMaterial" &&
    index === parentIndex &&
    childId &&
    String(childId) !== targetChildId

  beginPointerReleaseGate()
  try {
    if (isSwitchingSibling) {
      await switchChildBaseMaterialEdit(childRow, parentRow, parentIndex)
      return
    }
    await tableEdit("baseMaterial", childRow, parentIndex)
  } finally {
    pendingPointerReleasePromise = null
  }
}

function hasWpsNoValue(row) {
  return Boolean(String(row?.wpsNo ?? "").trim())
}

// 同步G行显示数据（母材不在父子行间互相同步，母行展示由子行汇总）
function syncNodeFamilyFields(targetRow) {
  if (!targetRow) return

  const syncFields = FAMILY_SYNC_FIELDS.filter(field => field !== "baseMaterial")

  if (isParentRow(targetRow)) {
    if (!Array.isArray(targetRow.children) || !targetRow.children.length) {
      refreshParentBaseMaterialAggregate(targetRow)
      return
    }

    targetRow.children.forEach(child => {
      applyFamilyFieldValues(child, targetRow, syncFields)
    })
    refreshParentBaseMaterialAggregate(targetRow)
    return
  }

  const parentRow = findParentRowByChild(targetRow)
  if (!parentRow) return

  applyFamilyFieldValues(parentRow, targetRow, syncFields)
  if (Array.isArray(parentRow.children) && parentRow.children.length) {
    parentRow.children.forEach(child => {
      if (child === targetRow) return
      applyFamilyFieldValues(child, targetRow, syncFields)
    })
  }
  refreshParentBaseMaterialAggregate(parentRow)
}

const isParentFieldChanged = (row, field) => {
  if (!isParentRow(row)) return false
  const originalValue = row?.__originFields?.[field]
  const currentValue = row?.[field]
  return JSON.stringify(currentValue ?? "") !== JSON.stringify(originalValue ?? "")
}

const isParentBaseMaterialItemChanged = (row, material) => {
  if (!isParentRow(row)) return false
  const originalList = Array.isArray(row?.__originFields?.baseMaterial)
    ? row.__originFields.baseMaterial
    : []
  const materialKey = String(material ?? "").trim()
  return !originalList.some(item => String(item ?? "").trim() === materialKey)
}

const isParentListItemChanged = (row, field, value) => {
  if (!isParentRow(row)) return false
  const originalList = Array.isArray(row?.__originFields?.[field])
    ? row.__originFields[field]
    : []
  const valueKey = String(value ?? "").trim()

  return !originalList.some(item => String(item ?? "").trim() === valueKey)
}

// 将母材组合转换为按分号分隔的多行数据，便于列表和 tooltip 统一渲染。
const getBaseMaterialLineList = (materials = [], row = null) => {
  const materialList = Array.isArray(materials) ? materials : []
  const lines = []

  materialList.forEach((material, materialIndex) => {
    const text = formatBaseMaterialText(material)
    if (!text) return

    const subLines = text
      .split("\n")
      .map(line => line.trim())
      .filter(Boolean)

    subLines.forEach((line, lineIndex) => {
      const isLastMaterial = materialIndex === materialList.length - 1
      const isLastSubLine = lineIndex === subLines.length - 1
      const isLastOverall = isLastMaterial && isLastSubLine
      const suffix =
        !isLastOverall && isLastSubLine && materialList.length > 1 ? ";" : ""

      lines.push({
        text: `${line}${suffix}`,
        changed: row ? isParentBaseMaterialItemChanged(row, material) : false,
      })
    })
  })

  return lines
}

// 数组型单元格统一转换为逐条展示的数据，供焊接方法、焊材、无损检测要求复用。
function getArrayFieldLineList(list = [], row = null, field = "") {
  const fieldList = field === "ndtReq"
    ? normalizeNdtReqValue(list)
    : normalizeArrayFieldValue(list)

  return fieldList.map((item, index) => ({
    text: `${item}${index === fieldList.length - 1 ? "" : ";"}`,
    changed: row ? isParentListItemChanged(row, field, item) : false,
  }))
}

// 数组型单元格预览区统一截取前若干项，超出部分交给 tooltip 展示。
function getPreviewArrayFieldLineList(list = [], row = null, field = "", limit = 4) {
  return getArrayFieldLineList(list, row, field).slice(0, limit)
}

// 数组型单元格超过指定数量后显示 tooltip，避免短内容出现多余浮层。
function shouldShowArrayFieldTooltip(list = [], field = "", limit = 4) {
  return getArrayFieldLineList(list, null, field).length > limit
}

/** 工艺评定展示：逗号、分号都只作分隔，每行放两个编号 */
function splitCommaDisplayLines(value) {
  const items = String(value ?? "")
    .split(/[，,;；]+/)
    .map(item => item.trim())
    .filter(Boolean)
  const lines = []
  for (let i = 0; i < items.length; i += 2) {
    lines.push(items.slice(i, i + 2).join(", "))
  }
  return lines
}

/** 接头编号：逗号贴在前一个编号后面，一行排满后才从逗号处折到下一行 */
function getHfNoSoftWrapPieces(value) {
  const text = String(value ?? "")
  if (!text.trim()) return []

  const pieces = []
  text.split(/([，,])/).forEach(part => {
    if (!part) return
    if (part === "，" || part === ",") {
      if (pieces.length) pieces[pieces.length - 1] += part
      else pieces.push(part)
      return
    }
    pieces.push(part)
  })
  return pieces
}

/** 母材：中文逗号只在排满时折行；分号必须另起一行 */
function allowWrapAfterChineseComma(value) {
  return String(value ?? "").replace(/，/g, "，\u200b")
}

function splitBaseMaterialHardLines(value) {
  return String(value ?? "")
    .split(/[;；\n]+/)
    .map(item => item.trim())
    .filter(Boolean)
    .map(allowWrapAfterChineseComma)
}

function getBaseMaterialDisplayLines(materials = [], row = null) {
  return getBaseMaterialLineList(materials, row).flatMap(line =>
    splitBaseMaterialHardLines(line.text).map(text => ({
      text,
      changed: line.changed,
    })),
  )
}

// 将焊接方法列表转换为逐条展示的数据，便于与母材保持一致的显示规则。
const getWeldProcessLineList = (list = [], row = null) => {
  return getArrayFieldLineList(list, row, "weldProcess")
}

// 焊接方法预览区只展示前三个组合。
const getPreviewWeldProcessLineList = (list = [], row = null) => {
  return getPreviewArrayFieldLineList(list, row, "weldProcess", 3)
}

// 仅在焊接方法组合数量超过三个时显示 tooltip。
const shouldShowWeldProcessTooltip = (list = []) => {
  return shouldShowArrayFieldTooltip(list, "weldProcess", 3)
}

const getRecWpqLineList = (list = [], row = null) => {
  return getArrayFieldLineList(normalizeRecWpqValue(list), row, "recWpq")
}

const getPreviewRecWpqLineList = (list = [], row = null) => {
  return getPreviewArrayFieldLineList(normalizeRecWpqValue(list), row, "recWpq", 3)
}

const shouldShowRecWpqTooltip = (list = []) => {
  return shouldShowArrayFieldTooltip(normalizeRecWpqValue(list), "recWpq", 3)
}

const getHcMaterialLineList = (list = [], row = null) => {
  return getArrayFieldLineList(list, row, "hcMaterial")
}

const getPreviewHcMaterialLineList = (list = [], row = null) => {
  return getPreviewArrayFieldLineList(list, row, "hcMaterial", 4)
}

const shouldShowHcMaterialTooltip = (list = []) => {
  return shouldShowArrayFieldTooltip(list, "hcMaterial", 4)
}

// 无损检测要求按项拆成多行数据，展示逻辑与焊接材料保持一致。
function getNdtReqLineList(value = [], row = null) {
  return getArrayFieldLineList(value, row, "ndtReq")
}

// 无损检测要求预览区仅展示前四项，超出部分交给 tooltip。
function getPreviewNdtReqLineList(value = [], row = null) {
  return getPreviewArrayFieldLineList(value, row, "ndtReq", 4)
}

// 仅在无损检测要求超过四项时显示 tooltip，避免短内容出现多余浮层。
function shouldShowNdtReqTooltip(value = []) {
  return shouldShowArrayFieldTooltip(value, "ndtReq", 4)
}

const toggleOutlineRow = row => {
  if (!isParentRow(row) || !hasOutlineChildren(row)) return
  const key = getOutlineRowKey(row)
  const next = !outlineExpanded.value.has(key)
  if (next) outlineExpanded.value.add(key)
  else outlineExpanded.value.delete(key)
  toggleTableRowExpansion(row, next)
}

const setAllOutline = expand => {
  const parents = (tableData.value || []).filter(
    r => isParentRow(r) && hasOutlineChildren(r),
  )
  parents.forEach(r => {
    const key = getOutlineRowKey(r)
    if (expand) outlineExpanded.value.add(key)
    else outlineExpanded.value.delete(key)
    toggleTableRowExpansion(r, expand)
  })
}

const toggleAllOutline = () => {
  setAllOutline(!outlineAllExpanded.value)
}

// 重新计算父子行序号
const recalcOutlineNos = () => {
  let parentNo = 1
  let childNo = 1
    ; (tableData.value || []).forEach(row => {
      if (isParentRow(row)) {
        if (row.__isTempRow) {
          row.gNo = "*"
          row.__outlineNo = "*"
          if (Array.isArray(row.children) && row.children.length > 0) {
            row.children.forEach((child, childIndex) => {
              child.gNo = `*.${childIndex + 1}`
            })
          }
          return
        }

        row.gNo = parentNo
        row.__outlineNo = parentNo

        if (Array.isArray(row.children) && row.children.length > 0) {
          row.children.forEach(child => {
            child.gNo = `${parentNo}.${childNo}`
            childNo += 1
          })
        }

        parentNo += 1
      }
    })
}

watch(
  tableData,
  () => {
    recalcOutlineNos()
    const next = new Set()
      ; (tableData.value || []).forEach(r => {
        if (
          isParentRow(r) &&
          hasOutlineChildren(r) &&
          outlineExpanded.value.has(getOutlineRowKey(r))
        ) {
          next.add(getOutlineRowKey(r))
        }
      })
    outlineExpanded.value = next
  },
  { deep: true, immediate: true },
)

function showHfInputError(item) {
  const errorItem = String(item ?? "").trim()
  if (!errorItem) return

  ElMessage.info(`接头编号格式错误：${errorItem}（${HF_NO_ERROR_TIP}）`)
}

// 对接头号输入框的内容进行处理：默认只统一中英文符号，不剔除非法字符、不弹校验提示。
const sanitizeHfInput = (raw = "", shouldValidate = false) => {
  const normalized = normalizeHfSymbols(raw)
  const invalidItem = getInvalidHfItem(normalized)

  if (shouldValidate && invalidItem) {
    showHfInputError(invalidItem)
  }

  return normalized
}

/** 失焦时去掉末尾多余逗号/空白，如 A1,S1, → A1,S1 */
const trimTrailingHfCommas = (raw = "") =>
  sanitizeHfInput(raw).replace(/[,，\s]+$/u, "")

function applyTrailingHfCommaTrim() {
  if (editRowType.value.name !== "hfNo") return

  const trimmed = trimTrailingHfCommas(hfNoCellInput.value)
  if (trimmed === hfNoCellInput.value) return

  setHfNoDrafts(trimmed, { updateTags: true })
}

watch(
  textarea,
  newVal => {
    const sanitized = sanitizeHfInput(newVal)
    if (sanitized !== newVal) {
      textarea.value = sanitized
      return
    }
    if (editRowType.value.name !== "hfNo") return
    hfNoCellInput.value = sanitized
    selectTags.value = sanitized && !getInvalidHfItem(sanitized)
      ? uniqTags(parseHfTags(sanitized))
      : []
  },
  { flush: "sync" },
)

watch(
  hfNoCellInput,
  newVal => {
    const sanitized = sanitizeHfInput(newVal)
    if (sanitized !== newVal) {
      hfNoCellInput.value = sanitized
      return
    }
    if (editRowType.value.name !== "hfNo") return
    textarea.value = sanitized
    selectTags.value = sanitized && !getInvalidHfItem(sanitized)
      ? uniqTags(parseHfTags(sanitized))
      : []
  },
  { flush: "sync" },
)

const baseMaterialInputPreviewList = computed(() => {
  if (editRowType.value.name !== "baseMaterial") return []

  const normalized = normalizeBaseMaterialInput(baseMaterialInput.value)
  if (!normalized) return []
  if (getBaseMaterialInputValidationError(baseMaterialInput.value)) return []

  return parseBaseMaterialInput(normalized)
})

const parseHfTags = (raw = "") => {
  const sanitized = sanitizeHfInput(raw)
  if (getInvalidHfItem(sanitized)) return []

  // 编号分解/子行拆分：范围写法如 A1~A4 会展开；表格 hfNo 字段本身存原始输入。
  return sanitized
    .split(/[，,]/)
    .map(item => item.trim())
    .filter(id => Boolean(id) && !isNewParentRowId(id) && !isNewChildRowId(id))
    .flatMap(part => expandHfItem(part))
    .map(item => String(item).trim())
}

const uniqTags = (tags = []) => {
  const seen = new Set()
  return tags.filter(tag => {
    const key = String(tag).trim()
    if (!key || seen.has(key)) return false
    seen.add(key)
    return true
  })
}

function isPlaceholderOutlineNo(value = "") {
  const text = String(value ?? "").trim()
  return !text || text === "*"
}

function isSameParentRow(a, b) {
  if (!a || !b) return false
  if (a === b) return true
  if (a.__rowUid != null && b.__rowUid != null && a.__rowUid === b.__rowUid) {
    return true
  }
  const idA = String(a?.id ?? "").trim()
  const idB = String(b?.id ?? "").trim()
  if (idA && idB && idA === idB) return true
  const gNoA = String(a?.gNo ?? "").trim()
  const gNoB = String(b?.gNo ?? "").trim()
  if (
    !isPlaceholderOutlineNo(gNoA) &&
    !isPlaceholderOutlineNo(gNoB) &&
    gNoA === gNoB &&
    isParentRow(a) &&
    isParentRow(b)
  ) {
    return true
  }
  return false
}

function isEditingHfNoRow(row) {
  const editingRow = getEditingHfNoRow()
  return Boolean(editingRow && isSameParentRow(editingRow, row))
}

function getBaseMaterialEditTarget() {
  const { index, name, childId } = editRowType.value
  if (name !== "baseMaterial" || index === undefined || index < 0 || !childId) {
    return null
  }
  const parentRow = tableData.value[index]
  if (!parentRow) return null
  return (
    parentRow.children?.find(child => String(child?.id ?? "") === String(childId)) ?? null
  )
}

function getEditingBaseMaterialRow() {
  if (editRowType.value.name !== "baseMaterial" || editRowType.value.index < 0) {
    return null
  }
  return getBaseMaterialEditTarget()
}

function isEditingBaseMaterialRow(row) {
  const editingRow = getEditingBaseMaterialRow()
  return Boolean(editingRow && isSameChildRow(editingRow, row))
}

function getEditingHcMaterialRow() {
  if (editRowType.value.name !== "hcMaterial" || editRowType.value.index < 0) {
    return null
  }
  const row = tableData.value[editRowType.value.index]
  return row && isParentRow(row) ? row : null
}

function isEditingHcMaterialRow(row) {
  const editingRow = getEditingHcMaterialRow()
  return Boolean(editingRow && isSameParentRow(editingRow, row))
}

function getEditingWeldProcessRow() {
  if (editRowType.value.name !== "weldProcess" || editRowType.value.index < 0) {
    return null
  }
  const row = tableData.value[editRowType.value.index]
  return row && isParentRow(row) ? row : null
}

function isEditingWeldProcessRow(row) {
  const editingRow = getEditingWeldProcessRow()
  return Boolean(editingRow && isSameParentRow(editingRow, row))
}

function isEditingBaseMaterialKey(material) {
  const key = String(material ?? "").trim()
  return Boolean(key && editingBaseMaterialKey.value === key)
}

function isEditingHcMaterialKey(material) {
  const key = String(material ?? "").trim()
  return Boolean(key && editingHcMaterialKey.value === key)
}

function isEditingWeldProcessKey(value) {
  const key = String(value ?? "").trim()
  return Boolean(key && editingWeldProcessKey.value === key)
}

function handleEditHcMaterialItem(material) {
  if (!ensureNodeListEditable(false)) return
  if (editRowType.value.name !== "hcMaterial") return

  const key = String(material ?? "").trim()
  if (!key) return

  const exists = selectHcMaterial.value.some(
    item => String(item ?? "").trim() === key,
  )
  if (!exists) return

  editingHcMaterialKey.value = key
  hcMaterialInput.value = normalizeHcMaterialInput(key)
}

function handleEditWeldProcessItem(value) {
  if (!ensureNodeListEditable(false)) return
  if (editRowType.value.name !== "weldProcess") return

  const key = String(value ?? "").trim()
  if (!key) return

  const exists = hjactive.value.some(item => String(item ?? "").trim() === key)
  if (!exists) return

  editingWeldProcessKey.value = key
  weldProcessInput.value = normalizeWeldProcessInput(key)
}

function stripOptionFromWeldProcessInput(optionText) {
  const key = String(optionText ?? "").trim()
  if (!key) return

  if (String(editingWeldProcessKey.value ?? "").trim() === key) {
    clearWeldProcessDrafts()
    return
  }

  const remaining = splitWeldProcessInputSegments(weldProcessInput.value).filter(
    segment => String(segment ?? "").trim() !== key,
  )
  weldProcessInput.value = remaining.join(",")
}

function stripOptionFromHcMaterialInput(optionText) {
  const key = String(optionText ?? "").trim()
  if (!key) return

  if (String(editingHcMaterialKey.value ?? "").trim() === key) {
    clearHcMaterialDrafts()
    return
  }

  const remaining = splitHcMaterialInputSegments(hcMaterialInput.value).filter(
    segment => String(segment ?? "").trim() !== key,
  )
  hcMaterialInput.value = remaining.join(";")
}

function handleRemoveCurrentOption(value) {
  const optionText = String(value ?? "").trim()
  const field = editRowType.value.name
  removeCurrentOptionItem(value)

  if (field === "weldProcess") {
    stripOptionFromWeldProcessInput(optionText)
    return
  }
  if (field === "hcMaterial") {
    stripOptionFromHcMaterialInput(optionText)
  }
}

function handleDeleteBaseMaterial(material) {
  const key = String(material ?? "").trim()
  if (key && editingBaseMaterialKey.value === key) {
    editingBaseMaterialKey.value = ""
    baseMaterialInput.value = ""
  }
  delhanderbase(material)
}

function handleEditBaseMaterialItem(material) {
  if (!ensureNodeListEditable(false)) return
  if (editRowType.value.name !== "baseMaterial") return

  const key = String(material ?? "").trim()
  if (!key) return

  const exists = selectBaseMaterial.value.some(
    item => String(item ?? "").trim() === key,
  )
  if (!exists) return

  editingBaseMaterialKey.value = key
  baseMaterialInput.value = formatBaseMaterialForInput(material)
}

function commitBaseMaterialInput() {
  const targetRow = getBaseMaterialEditTarget()
  if (!targetRow) return false

  const normalized = normalizeBaseMaterialInput(baseMaterialInput.value)
  if (!normalized) {
    baseMaterialInput.value = ""
    editingBaseMaterialKey.value = ""
    refreshParentBaseMaterialAggregate(findParentRowByChild(targetRow))
    return true
  }

  const validationError = getBaseMaterialInputValidationError(baseMaterialInput.value)
  if (validationError) {
    ElMessage.warning(validationError)
    return false
  }

  let existing = normalizeBaseMaterialFieldValue(selectBaseMaterial.value)
  if (editingBaseMaterialKey.value) {
    existing = existing.filter(
      item => String(item ?? "").trim() !== editingBaseMaterialKey.value,
    )
  }

  const parsed = parseBaseMaterialInput(baseMaterialInput.value)
  if (!parsed.length) {
    ElMessage.warning("母材格式不正确，请检查输入内容")
    return false
  }

  const merged = mergeBaseMaterialSelections(existing, parsed)
  if (merged.length > 3) {
    ElMessage.warning("母材最多选择3个")
    return false
  }

  targetRow.baseMaterial = merged
  selectBaseMaterial.value = [...merged]
  refreshParentBaseMaterialAggregate(findParentRowByChild(targetRow))
  baseMaterialInput.value = ""
  editingBaseMaterialKey.value = ""
  return true
}

async function handleBaseMaterialEnter(row, idx) {
  if (!ensureNodeListEditable()) return
  if (!commitBaseMaterialInput()) return

  const editingRow = row || getEditingBaseMaterialRow()
  if (!editingRow) return

  const parentRow = findParentRowByChild(editingRow)
  const rowIndex = parentRow ? findParentRowIndex(parentRow) : resolveParentRowIndex(row, idx)
  if (!parentRow || rowIndex < 0) return

  if (cellNavigationLock.value) return
  cellNavigationLock.value = true
  try {
    await handleTabToNextCell(editingRow, rowIndex, "baseMaterial")
  } finally {
    cellNavigationLock.value = false
  }
}

function resolveParentRowIndex(row, fallbackIndex = -1) {
  const rowIndex = findParentRowIndex(row)
  if (rowIndex >= 0) return rowIndex
  if (
    fallbackIndex >= 0 &&
    fallbackIndex < tableData.value.length &&
    isSameParentRow(tableData.value[fallbackIndex], row)
  ) {
    return fallbackIndex
  }
  return -1
}

function getTableParentRow(row, fallbackIndex = -1) {
  const rowIndex = resolveParentRowIndex(row, fallbackIndex)
  if (rowIndex < 0) return null
  const parentRow = tableData.value[rowIndex]
  return parentRow && isParentRow(parentRow) ? parentRow : null
}

function findParentRowIndex(row) {
  if (!row) return -1
  return tableData.value.findIndex(item => isSameParentRow(item, row))
}

function getParentRowFromTable(row) {
  const rowIndex = findParentRowIndex(row)
  return rowIndex >= 0 ? tableData.value[rowIndex] : null
}

function setHfNoDrafts(raw = "", { updateTags = false } = {}) {
  const sanitized = sanitizeHfInput(String(raw ?? ""))
  textarea.value = sanitized
  hfNoCellInput.value = sanitized
  if (updateTags) {
    selectTags.value = sanitized ? uniqTags(parseHfTags(sanitized)) : []
  }
}

function clearHfNoDrafts() {
  textarea.value = ""
  hfNoCellInput.value = ""
  selectTags.value = []
}

function clearBaseMaterialDrafts() {
  baseMaterialInput.value = ""
  editingBaseMaterialKey.value = ""
}

function clearHcMaterialDrafts() {
  hcMaterialInput.value = ""
  editingHcMaterialKey.value = ""
}

function clearWeldProcessDrafts() {
  weldProcessInput.value = ""
  editingWeldProcessKey.value = ""
}

function isHcMaterialInSelected(value) {
  const text = String(value ?? "").trim()
  if (!text) return false
  return selectHcMaterial.value.some(item => String(item ?? "").trim() === text)
}

function isHcMaterialInPending(value) {
  const text = String(value ?? "").trim()
  if (!text) return false
  const config = getOptionCellConfig("hcMaterial")
  if (!config) return false
  return config.optionsRef.value.some(item => String(item ?? "").trim() === text)
}

async function confirmUnknownHcMaterial() {
  try {
    await ElMessageBox.confirm("没有该焊材信息", "提示", {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning",
    })
    return true
  } catch {
    return false
  }
}

function isWeldProcessInSelected(value) {
  const text = String(value ?? "").trim()
  if (!text) return false
  return hjactive.value.some(item => String(item ?? "").trim() === text)
}

function isWeldProcessInPending(value) {
  const text = String(value ?? "").trim()
  if (!text) return false
  const config = getOptionCellConfig("weldProcess")
  if (!config) return false
  return config.optionsRef.value.some(item => String(item ?? "").trim() === text)
}

function resolveWeldProcessSegmentValue(segment) {
  const text = String(segment ?? "").trim()
  if (!text) return null
  if (isWeldProcessInSelected(text) || isWeldProcessInPending(text)) {
    return text
  }
  const matched = (Array.isArray(hjList.value) ? hjList.value : []).find(item => {
    const valueText = String(item?.value ?? "").trim()
    const labelText = String(item?.label ?? "").trim()
    return valueText === text || labelText === text
  })
  return matched ? String(matched.value ?? "").trim() : null
}

function isUnknownWeldProcessSegment(segment) {
  const text = String(segment ?? "").trim()
  if (!text) return false
  return !resolveWeldProcessSegmentValue(text)
}

async function confirmUnknownWeldProcess() {
  try {
    await ElMessageBox.confirm("没有该焊接方法信息", "提示", {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning",
    })
    return true
  } catch {
    return false
  }
}
//焊接材料输入
function handlehcMaterialInput(value) {
  hcMaterialInput.value = normalizeHcMaterialInput(value)
}

//焊接材料回车
async function handleHcMaterialEnter(row, idx) {
  if (!ensureNodeListEditable()) return
  const saved = await commitHcMaterialInput()
  if (!saved) return

  const rowIndex = resolveParentRowIndex(row, idx)
  const parentRow = getTableParentRow(row, rowIndex)
  if (!parentRow) return

  await handleTabToNextCell(parentRow, rowIndex, "hcMaterial")
}

async function commitHcMaterialInput() {
  const { index, name } = editRowType.value
  if (index === undefined || index < 0 || name !== "hcMaterial") return false
  if (!tableData.value[index]) return false

  const config = getOptionCellConfig("hcMaterial")
  const segments = splitHcMaterialInputSegments(hcMaterialInput.value)
  const editingKey = String(editingHcMaterialKey.value ?? "").trim()

  if (!segments.length) {
    if (editingKey) {
      removeCurrentOptionItem(editingKey)
      editingHcMaterialKey.value = ""
      hcMaterialInput.value = ""
    }
    syncCurrentOptionToRow(config)
    return true
  }

  if (editingKey) {
    removeCurrentOptionItem(editingKey)
    editingHcMaterialKey.value = ""
  }

  const hasUnknownSegment = segments.some(
    segment =>
      !isHcMaterialInSelected(segment) && !isHcMaterialInPending(segment),
  )
  if (hasUnknownSegment) {
    const confirmed = await confirmUnknownHcMaterial()
    if (!confirmed) return false
  }

  for (const segment of segments) {
    addCurrentOptionItem(segment, config)
  }

  hcMaterialInput.value = ""
  syncCurrentOptionToRow(config)
  return true
}

function handleWeldProcessInput(value) {
  weldProcessInput.value = normalizeWeldProcessInput(value)
}

async function handleWeldProcessEnter(row, idx) {
  if (!ensureNodeListEditable()) return
  const saved = await commitWeldProcessInput()
  if (!saved) return

  const rowIndex = resolveParentRowIndex(row, idx)
  const parentRow = getTableParentRow(row, rowIndex)
  if (!parentRow) return

  await handleTabToNextCell(parentRow, rowIndex, "weldProcess")
}

async function commitWeldProcessInput() {
  const { index, name } = editRowType.value
  if (index === undefined || index < 0 || name !== "weldProcess") return false
  if (!tableData.value[index]) return false

  const config = getOptionCellConfig("weldProcess")
  const segments = splitWeldProcessInputSegments(weldProcessInput.value)
  const editingKey = String(editingWeldProcessKey.value ?? "").trim()

  if (!segments.length) {
    if (editingKey) {
      removeCurrentOptionItem(editingKey)
      editingWeldProcessKey.value = ""
      weldProcessInput.value = ""
    }
    syncCurrentOptionToRow(config)
    return true
  }

  if (editingKey) {
    removeCurrentOptionItem(editingKey)
    editingWeldProcessKey.value = ""
  }

  const hasUnknownSegment = segments.some(segment => isUnknownWeldProcessSegment(segment))
  if (hasUnknownSegment) {
    const confirmed = await confirmUnknownWeldProcess()
    if (!confirmed) return false
  }

  for (const segment of segments) {
    const resolved = resolveWeldProcessSegmentValue(segment) ?? segment
    addCurrentOptionItem(resolved, config)
  }

  weldProcessInput.value = ""
  syncCurrentOptionToRow(config)
  return true
}

/** 保存/提交前将当前编辑中的单元格数据写回 tableData */
async function flushActiveEditorToTableData() {
  const { index, name } = editRowType.value
  if (index === undefined || index < 0 || !tableData.value[index]) return true

  if (name === "hcMaterial") {
    return commitHcMaterialInput()
  }

  if (name === "weldProcess") {
    return commitWeldProcessInput()
  }

  if (name === "ndtReq") {
    syncCurrentOptionToRow(getOptionCellConfig("ndtReq"))
    return true
  }

  if (name === "baseMaterial") {
    // 保存前须先提交输入框草稿（仅牌号如 Q345 也须落库），与焊材/焊接方法一致。
    if (!commitBaseMaterialInput()) return false
    const targetRow = getBaseMaterialEditTarget()
    if (targetRow) {
      targetRow.baseMaterial = normalizeBaseMaterialFieldValue(selectBaseMaterial.value)
      refreshParentBaseMaterialAggregate(findParentRowByChild(targetRow))
    }
    return true
  }

  if (name === "hfNo") {
    if (isSubmittingHfNo.value) return true
    return handleEnter(hfNoCellInput.value, { persist: false })
  }

  return true
}

// 行数据 hfNo 提交后同步两侧草稿（非输入过程中实时同步）
watch(
  () => {
    const { index, name } = editRowType.value
    if (index !== undefined && name === "hfNo" && tableData.value[index]) {
      return tableData.value[index].hfNo
    }
    return null
  },
  newVal => {
    if (newVal !== null) {
      setHfNoDrafts(newVal, { updateTags: true })
    }
  },
)

function applyHfNoSidebarState(hfNoRaw = "") {
  setHfNoDrafts(hfNoRaw)
}

// 冲突提醒时从两侧输入草稿中移除冲突编号，并同步编号分解
function stripConflictTagsFromHfNoInput(conflictTags = [], inputTags = []) {
  const conflictSet = new Set(
    (conflictTags || []).map(tag => String(tag ?? "").trim()).filter(Boolean),
  )
  const cleanedTags = uniqTags(
    (inputTags || []).filter(tag => !conflictSet.has(String(tag ?? "").trim())),
  )
  setHfNoDrafts(formatHfNoFromExpandedTags(cleanedTags), { updateTags: true })
  return cleanedTags
}

function getUnALLTagsSet() {
  return new Set(
    (unALLTags.value || [])
      .flatMap(tag => expandHfNoItems(getUnTagCodeName(tag)))
      .map(tag => String(tag ?? "").trim())
      .filter(Boolean),
  )
}

/** 需要校验是否在接头编号列表中的标签：新增项；整行替换时校验全部输入 */
function getTagsForListValidation(inputTags, currentTags, toAddTags, removedTags) {
  if (removedTags.length > 0 && toAddTags.length > 0) {
    return uniqTags(inputTags)
  }
  if (toAddTags.length > 0) {
    return uniqTags(toAddTags)
  }
  if (!currentTags.length && inputTags.length > 0) {
    return uniqTags(inputTags)
  }
  return []
}

async function confirmUnknownHfTags(missingTags = []) {
  if (!missingTags.length) return true

  try {
    await ElMessageBox.confirm(
      `编号 ${missingTags.join("、")} 不在接头编号列表中，是否继续？`,
      "编号校验提醒",
      {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      },
    )
    return true
  } catch {
    return false
  }
}

function syncHfNoEditContext(parentRow, { preserveInput = false } = {}) {
  if (!parentRow || !isParentRow(parentRow)) return -1
  if (!showLeftSidebar.value) return findParentRowIndex(parentRow)

  const rowIndex = findParentRowIndex(parentRow)
  if (rowIndex === -1) return -1

  const alreadyEditingSameRow =
    editRowType.value.name === "hfNo" && rowIndex === editRowType.value.index

  EditActive.value = 1
  tableData.value.forEach(item => {
    item.editField = ""
  })
  tableData.value[rowIndex].editField = "hfNo"
  editRowType.value = {
    name: "hfNo",
    index: rowIndex,
    childId: "",
  }

  if (!preserveInput || !alreadyEditingSameRow) {
    setHfNoDrafts(parentRow.hfNo, { updateTags: true })
  }

  return rowIndex
}

function resolveHfNoEditContext(selectedParent) {
  const editingRow = getEditingHfNoRow()
  if (editingRow) {
    return {
      index: editRowType.value.index,
      name: "hfNo",
      row: editingRow,
    }
  }

  if (!selectedParent) return null

  const rowIndex = syncHfNoEditContext(selectedParent)
  const row = rowIndex >= 0 ? tableData.value[rowIndex] : null
  if (rowIndex < 0 || !row) return null

  return { index: rowIndex, name: "hfNo", row }
}

function syncSidebarFromSingleSelectedParent() {
  if (!canEditNodeList.value || !showLeftSidebar.value) return

  const parents = (Array.isArray(selectRow.value) ? selectRow.value : []).filter(
    item => item && isParentRow(item),
  )
  if (parents.length !== 1) return

  if (
    EditActive.value !== 1 &&
    editRowType.value.name &&
    editRowType.value.name !== "hfNo"
  ) {
    return
  }

  const parent = getParentRowFromTable(parents[0]) || parents[0]
  const editingRow = getEditingHfNoRow()
  if (editingRow && !isSameParentRow(editingRow, parent)) {
    return
  }

  syncHfNoEditContext(parent)
}

const hasParentHfChanged = row => Boolean(row?.hfChanged ?? row?.__hfChanged)
// 标记受影响父行，让界面知道这行的接头号发生过变化
const markParentHfChanged = (row, changed = true) => {
  if (isParentRow(row)) {
    row.__hfChanged = changed
  }
}
const isPersistedParentId = id => Boolean(id) && !isNewParentRowId(id)
const isPersistedChildId = id => Boolean(id) && !isNewChildRowId(id)
const isLocalOnlyParentRow = row => Boolean(row?.__isTempRow) || isNewParentRowId(row?.id)
const isLocalOnlyChildRow = row =>
  isNewChildRowId(row?.id) || isLocalOnlyParentRow(findParentRowByChild(row))
const isLocalCreatedHfRow = row =>
  Boolean(row?.__isLocalHfCreated) ||
  isLocalOnlyParentRow(row) ||
  isLocalOnlyChildRow(row)

function buildUnTagPayloadFromRows(rows = [], fallbackRow = null) {
  return rows
    .map(row => {
      if (!row || isLocalCreatedHfRow(row)) return null
      return {
        hfNo: String(row?.hfNo ?? "").trim(),
        revStatus: getUnTagVersion(row?.revStatus ?? fallbackRow?.revStatus),
      }
    })
    .filter(item => item?.hfNo)
}

function clearLocalCreatedFlags(rows = []) {
  ; (rows || []).forEach(row => {
    if (!row) return
    delete row.__isLocalHfCreated
    // if (true) {
    //   row.gNo = row.__isTempRow ? "*" : row.gNo
    //   row.__outlineNo = row.__isTempRow ? "*" : row.__outlineNo
    // } else {
    delete row.__isTempRow
    // }
    if (Array.isArray(row.children) && row.children.length) {
      clearLocalCreatedFlags(row.children)
    }
  })
}

function buildDeleteRequestItem(row) {
  return {
    hfNo: String(row?.hfNo ?? "").trim(),
    revStatus: normalizeRevStatusForRequest(row?.revStatus),
  }
}

/** 保存成功后标记已落库行，删除时可调 G02（getList 刷新前兜底） */
function markSavedRowsFromOkData(okData = []) {
  const savedHfNos = new Set(
    (Array.isArray(okData) ? okData : [])
      .map(item => String(item?.hfNo ?? "").trim())
      .filter(Boolean),
  )
  if (!savedHfNos.size) return

  ;(tableData.value || []).forEach(parentRow => {
    const markRow = row => {
      const hfNo = String(row?.hfNo ?? "").trim()
      if (hfNo && savedHfNos.has(hfNo)) {
        row.__serverSynced = true
      }
    }
    markRow(parentRow)
    ;(Array.isArray(parentRow?.children) ? parentRow.children : []).forEach(markRow)
  })
}

/** 是否需同步调用 G02 删除接口 */
function shouldSyncDeleteToServer(row) {
  if (!row || row.__isTempRow) return false

  const hfNo = String(row?.hfNo ?? "").trim()
  if (!hfNo) return false

  if (row.__serverSynced) return true
  if (isPersistedParentId(row?.id)) return true
  if (!isParentRow(row) && isPersistedChildId(row?.id)) return true

  return false
}

/** 按选中父/子行收集需调用 G02 的删除数据 */
function collectDeleteApiRowsFromSelection(parentRows = [], childRows = []) {
  const rows = []
  const seen = new Set()

  const appendRow = row => {
    if (!shouldSyncDeleteToServer(row)) return

    const payload = buildDeleteRequestItem(row)
    if (!payload.hfNo) return

    const key = `${payload.hfNo}__${payload.revStatus}`
    if (seen.has(key)) return

    seen.add(key)
    rows.push(row)
  }

  parentRows.forEach(parentRow => {
    getNodeRowOperationRows(parentRow).forEach(appendRow)
  })
  childRows.forEach(appendRow)

  return rows
}

function getNodeRowsByHfNos(hfNos = []) {
  const hfNoSet = new Set(hfNos.map(item => String(item ?? "").trim()).filter(Boolean))
  if (!hfNoSet.size) return []

  const rows = []
  ;(tableData.value || []).forEach(parentRow => {
    const parentHfNo = String(parentRow?.hfNo ?? "").trim()
    if (hfNoSet.has(parentHfNo)) {
      rows.push(parentRow)
    }

    ;(Array.isArray(parentRow?.children) ? parentRow.children : []).forEach(childRow => {
      const childHfNo = String(childRow?.hfNo ?? "").trim()
      if (hfNoSet.has(childHfNo)) {
        rows.push(childRow)
      }
    })
  })

  return rows
}

function getSelectionRestoreSnapshot() {
  const selectedRows = Array.isArray(selectRow.value) ? selectRow.value : []
  const activeRow = findRowByActiveKey(activeRowKey.value)

  return {
    keys: selectedRows.map(row => getSelectionRowKey(row)).filter(Boolean),
    hfNos: selectedRows.map(row => String(row?.hfNo ?? "").trim()).filter(Boolean),
    activeHfNo: String(activeRow?.hfNo ?? "").trim(),
  }
}

function getRowRequestRevStatus(row) {
  const currentRevStatus = normalizeRevStatusForRequest(row?.revStatus)
  if (currentRevStatus) {
    return currentRevStatus
  }

  if (Array.isArray(row?.children)) {
    const childRevStatus = row.children.find(child =>
      String(child?.revStatus ?? "").trim(),
    )?.revStatus
    return normalizeRevStatusForRequest(childRevStatus)
  }

  return ""
}

function getNodeRowOperationRows(targetRow) {
  return Array.isArray(targetRow?.children) && targetRow.children.length
    ? targetRow.children
    : [targetRow]
}

// 只有版本状态最后一位是 1、2、5、8、9 时，才允许操作wps
const WPS_OPERABLE_REV_STATUS_SUFFIXES = ["1", "2", "5", "8", "9"]

function canOperateWpsByRevStatus(targetRow) {
  const targetRows = getNodeRowOperationRows(targetRow).filter(Boolean)
  if (!targetRows.length) return false

  const rowsToValidate = targetRows.filter(row => {
    if (isLocalOnlyChildRow(row) || (isParentRow(row) && isLocalOnlyParentRow(row))) {
      return false
    }
    return Boolean(String(row?.hfNo ?? "").trim())
  })

  if (!rowsToValidate.length) return true

  return rowsToValidate.every(row => {
    const revStatus = getRowRequestRevStatus(row)
    const lastDigit = String(revStatus ?? "")
      .trim()
      .slice(-1)
    return WPS_OPERABLE_REV_STATUS_SUFFIXES.includes(lastDigit)
  })
}

function validateWpsOperationRevStatus(targetRow, actionText = "操作") {
  if (canOperateWpsByRevStatus(targetRow)) return true

  ElMessage.warning(`当前版本状态不允许操作工艺规程`)
  return false
}

function validateRecWpqOperationRevStatus(targetRow) {
  if (canOperateWpsByRevStatus(targetRow)) return true

  ElMessage.warning("当前版本状态不允许操作")
  return false
}

const RIGHT_PANEL_REV_STATUS_FIELDS = new Set(["wpsNo", "recWpq", "deStatus"])

function appendDeleteRequestItems(targetList = [], rows = []) {
  const exists = new Set(
    targetList.map(
      item =>
        `${String(item?.hfNo ?? "").trim()}__${String(item?.revStatus ?? "").trim()}`,
    ),
  )

  rows.forEach(row => {
    const payload = buildDeleteRequestItem(row)
    if (!payload.hfNo) return
    const key = `${payload.hfNo}__${payload.revStatus}`
    if (exists.has(key)) return
    exists.add(key)
    targetList.push(payload)
  })

  return targetList
}

const collectRemovedChildDeleteData = (children = [], removedTags = []) => {
  const removedSet = new Set((removedTags || []).map(tag => String(tag).trim()))
  return (children || []).filter(
    child =>
      removedSet.has(String(child?.hfNo ?? "").trim()) &&
      isPersistedChildId(child?.id) &&
      !isLocalOnlyChildRow(child),
  )
}

let pendingDeleteRequestKey = ""
let pendingDeleteRequestPromise = null

const syncDeleteNodeRows = async (rows = []) => {
  const deleteData = appendDeleteRequestItems([], rows)
  if (!deleteData.length) return true

  const payload = {
    userId: String(userStore.id ?? "").trim(),
    LH: LH.value,
    data: deleteData,
  }
  const payloadKey = JSON.stringify(payload)

  if (pendingDeleteRequestKey === payloadKey && pendingDeleteRequestPromise) {
    return pendingDeleteRequestPromise
  }

  pendingDeleteRequestKey = payloadKey
  pendingDeleteRequestPromise = (async () => {
    try {
      const res = await deleteNodeRows(payload)
      if (res?.code !== 200) {
        return false
      }

      await getUnTags()
      return true
    } catch (error) {
      return false
    } finally {
      if (pendingDeleteRequestKey === payloadKey) {
        pendingDeleteRequestKey = ""
        pendingDeleteRequestPromise = null
      }
    }
  })()

  return pendingDeleteRequestPromise
}

function collectRowHfTags(row) {
  const tags = []
  const parentHfNo = String(row?.hfNo ?? "").trim()
  if (parentHfNo) {
    tags.push(...parseHfTags(parentHfNo))
  }
  if (Array.isArray(row?.children)) {
    row.children.forEach(child => {
      const childHfNo = String(child?.hfNo ?? "").trim()
      if (childHfNo) tags.push(...parseHfTags(childHfNo))
    })
  }
  return uniqTags(tags)
}

function findChildRowByHfNo(parentRow, hfNo) {
  const targetHfNo = String(hfNo ?? "").trim()
  if (!targetHfNo || !Array.isArray(parentRow?.children)) return null
  return (
    parentRow.children.find(child => String(child?.hfNo ?? "").trim() === targetHfNo) ||
    parentRow.children.find(child => parseHfTags(child?.hfNo).includes(targetHfNo)) ||
    null
  )
}

function buildConflictMoveSourceMap(currentParentRow, conflictSet) {
  const sourceMap = new Map()

  tableData.value.forEach(row => {
    if (!isParentRow(row) || isSameParentRow(row, currentParentRow)) return
    const rowTags = collectRowHfTags(row)

    rowTags.forEach(tag => {
      if (!conflictSet.has(tag) || sourceMap.has(tag)) return
      const sourceChild = findChildRowByHfNo(row, tag)
      const sourceRow = sourceChild || row
      sourceMap.set(tag, {
        sourceRow: cloneSnapshotValue(sourceRow),
        sourceRevStatus: getRowRequestRevStatus(sourceRow),
      })
    })
  })

  return sourceMap
}

// 获取冲突编号源行版本状态末位，用于判断是否允许移动接头号。
function getConflictSourceRevStatusSuffix(source) {
  const suffix = String(normalizeRevStatusForRequest(source?.sourceRevStatus))
    .trim()
    .slice(-1)
  return Number(suffix)
}

// 只有版本状态末位为1的冲突编号才允许继续确认移动，其余状态需要先在原父行升级。
function canMoveConflictSource(source) {
  const suffix = getConflictSourceRevStatusSuffix(source)
  return Number.isFinite(suffix) && suffix === 1
}

// 冲突编号不可移动时提示需先升级，仍保留确定/取消供用户关闭弹窗。
async function showConflictUpgradeNotice(conflictTags = []) {
  const tagText = [...conflictTags].join("、")
  try {
    await ElMessageBox.confirm(
      `编号${tagText}在其他行已存在，请先升级该接头编号`,
      "编号冲突提醒",
      {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
        showConfirmButton: true,
        showCancelButton: true,
      },
    )
  } catch {
    // 取消或关闭弹窗
  }
}

function applyMovedConflictRowsToCurrentParent(parentRow, conflictSourceMap) {
  if (!parentRow || !Array.isArray(parentRow.children) || !conflictSourceMap.size) {
    return
  }

  parentRow.children.forEach(child => {
    const hfNo = String(child?.hfNo ?? "").trim()
    const source = conflictSourceMap.get(hfNo)
    if (!source?.sourceRow) return

    const nextChild = {
      ...source.sourceRow,
      id: child.id,
      hfNo,
      revStatus: normalizeRevStatusForRequest(source.sourceRevStatus),
      deStatus: child.deStatus || source.sourceRow.deStatus || "0",
      editField: "",
      gNo: child.gNo,
      __isLocalHfCreated: true,
    }
    delete nextChild.children
    delete nextChild.__isParentRow
    delete nextChild.__isTempRow
    delete nextChild.__outlineNo

    Object.assign(child, nextChild)
  })
}

function getSelectedParentRowForSidebarAction() {
  const editingRow = getEditingHfNoRow()
  if (editingRow) return editingRow

  const activeRow = findRowByActiveKey()
  if (activeRow && isParentRow(activeRow)) {
    return getParentRowFromTable(activeRow) || activeRow
  }
  if (activeRow && !isParentRow(activeRow)) {
    return null
  }

  const selectedParent = Array.isArray(selectRow.value)
    ? selectRow.value.find(item => item && isParentRow(item))
    : null
  if (selectedParent) {
    return getParentRowFromTable(selectedParent) || selectedParent
  }

  return null
}

// 确保执行侧边栏操作前已选中父行数据，未选择时返回 null 并触发拦截逻辑
function ensureSelectedParentRowForSidebarAction() {
  const selectedParent = getSelectedParentRowForSidebarAction()
  if (!selectedParent) {
    clearHfNoDrafts()
    ElMessage.warning("请先选择数据")
    return null
  }
  return selectedParent
}

// 接头编号回车添加（侧边栏回车）；返回 true 表示可跳转到下一单元格
const handleEnter = async (sourceInput = undefined, { persist = true } = {}) => {
  if (isSubmittingHfNo.value) return false
  if (!ensureNodeListEditable()) return false

  const selectedParent = ensureSelectedParentRowForSidebarAction()
  if (!selectedParent) return false

  const draftValue = sourceInput !== undefined ? sourceInput : textarea.value
  const sanitizedTextarea = trimTrailingHfCommas(draftValue)
  const invalidItem = getInvalidHfItem(sanitizedTextarea)
  if (invalidItem) {
    showHfInputError(invalidItem)
    return false
  }
  if (sourceInput !== undefined) {
    hfNoCellInput.value = sanitizedTextarea
  } else {
    textarea.value = sanitizedTextarea
  }

  const inputTags = uniqTags(parseHfTags(sanitizedTextarea))

  const context = resolveHfNoEditContext(selectedParent)
  if (!context) {
    ElMessage.warning("请先选择数据")
    return false
  }

  const { index, name, row: contextRow } = context
  const currentIndex = resolveParentRowIndex(contextRow, index)
  const currentRow = getTableParentRow(contextRow, currentIndex)
  if (!currentRow || currentIndex < 0) {
    ElMessage.warning("未找到当前编辑行")
    return false
  }

  const currentTags = uniqTags(parseHfTags(currentRow.hfNo))
  const currentChildrenBefore = Array.isArray(currentRow.children)
    ? [...currentRow.children]
    : []
  const toAddTags = inputTags.filter(tag => !currentTags.includes(tag))
  const removedTags = currentTags.filter(tag => !inputTags.includes(tag))
  if (!inputTags.length && !currentTags.length) return false

  const rawHfNoValue = sanitizedTextarea.trim()
  const formattedHfNoValue = formatHfNoFromExpandedTags(inputTags)
  // 编号未变化时静默返回（如双击未确定项已写入、或连续回车确认）
  if (!toAddTags.length && !removedTags.length) {
    const storedHfNo = String(currentRow.hfNo ?? "").trim()
    if (
      rawHfNoValue === storedHfNo ||
      formattedHfNoValue === storedHfNo
    ) {
      if (
        inputTags.length &&
        (!Array.isArray(currentRow.children) || !currentRow.children.length)
      ) {
        splitParentToChildren(currentIndex, name, inputTags)
        recalcOutlineNos()
      }
      return true
    }
  }

  if (isSubmittingHfNo.value) return false
  isSubmittingHfNo.value = true

  try {
  const conflictTags = new Set()
  tableData.value.forEach(row => {
    if (!isParentRow(row) || isSameParentRow(row, currentRow)) return
    const rowTags = new Set(collectRowHfTags(row))
    toAddTags.forEach(tag => {
      if (rowTags.has(tag)) conflictTags.add(tag)
    })
  })

  // 已在其他行存在的编号走冲突提醒；新增/整行替换的编号均需校验是否在接头编号列表中
  const tagsForListValidation = getTagsForListValidation(
    inputTags,
    currentTags,
    toAddTags,
    removedTags,
  )
  if (unALLTags.value.length > 0 && tagsForListValidation.length) {
    const allowedSet = getUnALLTagsSet()
    const missingTags = tagsForListValidation.filter(tag => !allowedSet.has(tag))
    if (missingTags.length) {
      const confirmed = await confirmUnknownHfTags(missingTags)
      if (!confirmed) {
        setHfNoDrafts(currentRow.hfNo ?? "", { updateTags: true })
        return false
      }
    }
  }

  const deleteRequestRows = collectRemovedChildDeleteData(
    currentChildrenBefore,
    removedTags,
  )

  const conflictSet = new Set(conflictTags)
  let conflictSourceMap = new Map()

  if (conflictTags.size) {
    conflictSourceMap = buildConflictMoveSourceMap(currentRow, conflictSet)
    const conflictTagList = [...conflictTags]
    const needUpgradeTags = conflictTagList.filter(
      tag => !canMoveConflictSource(conflictSourceMap.get(tag)),
    )

    if (needUpgradeTags.length) {
      await showConflictUpgradeNotice(needUpgradeTags)
      setHfNoDrafts(currentRow.hfNo ?? "", { updateTags: true })
      return false
    }

    try {
      await ElMessageBox.confirm(
        `编号 ${conflictTagList.join(
          "、",
        )} 在其他行已存在。确认后将从其他行移除并添加到当前行，是否继续？`,
        "编号冲突提醒",
        {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning",
          showConfirmButton: true,
          showCancelButton: true,
        },
      )
    } catch (error) {
      setHfNoDrafts(currentRow.hfNo ?? "", { updateTags: true })
      return false
    }
  }

  const applyIndex = resolveParentRowIndex(currentRow, currentIndex)
  const targetRow = getTableParentRow(currentRow, applyIndex)
  if (!targetRow || applyIndex < 0) {
    ElMessage.warning("未找到当前编辑行")
    return false
  }

  const nextCurrentTags = inputTags
  targetRow.hfNo = formattedHfNoValue
  if (nextCurrentTags.length) {
    splitParentToChildren(applyIndex, name, nextCurrentTags)
    applyMovedConflictRowsToCurrentParent(targetRow, conflictSourceMap)
    recalcOutlineNos()
  } else {
    targetRow.children = null
  }
  if (toAddTags.length || removedTags.length) {
    markParentHfChanged(targetRow, true)
  }

  if (conflictTags.size) {
    tableData.value.forEach((row, rowIndex) => {
      if (!isParentRow(row) || isSameParentRow(row, targetRow)) return
      const rowChildrenBefore = Array.isArray(row.children) ? [...row.children] : []
      const rowTags = collectRowHfTags(row)
      const filteredTags = rowTags.filter(tag => !conflictSet.has(tag))
      if (filteredTags.length === rowTags.length) return
      const removedFromRow = rowTags.filter(tag => conflictSet.has(tag))
      appendDeleteRequestItems(
        deleteRequestRows,
        collectRemovedChildDeleteData(rowChildrenBefore, removedFromRow),
      )

      row.hfNo = formatHfNoFromExpandedTags(filteredTags)
      if (filteredTags.length) {
        splitParentToChildren(rowIndex, "hfNo", filteredTags)
      } else {
        row.children = null
      }
      markParentHfChanged(row, true)
    })
  }

  let rowStillExists = true
  if (!nextCurrentTags.length) {
    if (isPersistedParentId(targetRow.id)) {
      appendDeleteRequestItems(deleteRequestRows, [targetRow])
    }
    tableData.value.splice(applyIndex, 1)
    recalcOutlineNos()
    editRowType.value = {
      ...editRowType.value,
      index: -1,
      childId: "",
    }
    clearHfNoDrafts()
    rowStillExists = false
  }

  if (nextCurrentTags.length) {
    removeCodesFromUnTags(nextCurrentTags)
  }

  const deleteSuccess = await syncDeleteNodeRows(deleteRequestRows)
  if (!deleteSuccess) {
    ElMessage.error("删除接口同步失败")
    return false
  }

  if (nextCurrentTags.length) {
    removeCodesFromUnTags(nextCurrentTags)
  }
  restoreCodesToUnTags(removedTags)

  if (nextCurrentTags.length) {
    setHfNoDrafts(formattedHfNoValue, { updateTags: true })
  }
  if (persist) {
    await saveData()
  }
  return rowStillExists
  } finally {
    isSubmittingHfNo.value = false
  }
}

async function handleEnterFromCell(event, row, idx) {
  if (event?.isComposing || hfNoComposing.value || event?.keyCode === 229) return
  event?.preventDefault?.()
  event?.stopPropagation?.()
  applyTrailingHfCommaTrim()
  const shouldTab = await commitHfNoBeforeCellNavigation()
  if (!shouldTab) return

  const rowIndex = editRowType.value.index
  if (rowIndex === undefined || rowIndex < 0) return

  const currentRow = getTableParentRow(row, rowIndex) || tableData.value[rowIndex]
  if (!currentRow || !isParentRow(currentRow)) return

  if (cellNavigationLock.value) return
  cellNavigationLock.value = true
  try {
    await handleTabToNextCell(currentRow, rowIndex, "hfNo")
  } finally {
    cellNavigationLock.value = false
  }
}

const TAB_EDIT_FIELD_ORDER = [
  "hfNo",
  "baseMaterial",
  "weldProcess",
  "hcMaterial",
  "wpsNo",
  "recWpq",
  "ndtReq",
]

const RIGHT_PANEL_FIELD_MAP = {
  wpsNo: "1",
  recWpq: "2",
  deStatus: "3",
}

function isRightPanelField(field = "") {
  return Object.prototype.hasOwnProperty.call(RIGHT_PANEL_FIELD_MAP, field)
}

function syncRightPanelForParentRow(row, field = editRowType.value.name, columnData) {
  if (!row || !isParentRow(row) || !isRightPanelField(field)) return
  if (showGridIcon.value) return

  const rowIndex = findParentRowIndex(row)
  tableData.value.forEach(item => {
    item.editField = ""
  })
  if (rowIndex >= 0) {
    tableData.value[rowIndex].editField = field
    editRowType.value = {
      name: field,
      index: rowIndex,
      childId: "",
    }
  }

  emits("handleClickWps", {
    open: true,
    activeVal: RIGHT_PANEL_FIELD_MAP[field],
    rowData: row,
    columnData,
  })
}

function canTabToField(field, row) {
  if (!field || !row) return false
  if (field === "baseMaterial" && isParentRow(row)) return false
  if (field === "hfNo" && !isParentRow(row)) return false
  if (["weldProcess", "hcMaterial"].includes(field) && hasWpsNoValue(row)) {
    return false
  }
  if (field === "wpsNo" && !canOperateWpsByRevStatus(row)) {
    return false
  }
  if (field === "recWpq" && !canOperateWpsByRevStatus(row)) {
    return false
  }
  return TAB_EDIT_FIELD_ORDER.includes(field)
}

function getTabNavigationRow() {
  const { index, childId } = editRowType.value
  if (index === undefined || index < 0) return null
  const parentRow = tableData.value[index]
  if (!parentRow) return null
  if (childId) {
    return (
      parentRow.children?.find(child => String(child?.id ?? "") === String(childId)) ??
      null
    )
  }
  return isParentRow(parentRow) ? parentRow : null
}

function getNextTabField(currentField, row) {
  const currentIndex = TAB_EDIT_FIELD_ORDER.indexOf(currentField)
  if (currentIndex === -1) return null

  for (let i = currentIndex + 1; i < TAB_EDIT_FIELD_ORDER.length; i += 1) {
    const field = TAB_EDIT_FIELD_ORDER[i]
    if (canTabToField(field, row)) return field
  }
  return null
}

async function focusCellInputForField(field, options = {}) {
  await nextTick()
  await nextTick()
  const tableEl = customTableRef.value?.getTableRef?.()?.$el
  if (!tableEl) return

  const inputSelectorMap = {
    hfNo: ".hf-no-cell-input textarea",
    baseMaterial: ".base-material-cell-input textarea",
    hcMaterial: ".hc-material-cell-input textarea",
    weldProcess: ".hc-material-cell-input textarea",
  }
  const inputSelector = inputSelectorMap[field]
  if (inputSelector) {
    tableEl.querySelector(inputSelector)?.focus?.({ preventScroll: true })
    return
  }

  const panelCell = tableEl.querySelector(`[data-tab-edit-cell="${field}"]`)
  if (options.anchorRowKey) {
    const anchorCell = tableEl.querySelector(
      `[data-tab-edit-anchor="${options.anchorRowKey}"]`,
    )
    if (anchorCell) {
      anchorCell.scrollIntoView({ block: "nearest", inline: "nearest" })
      anchorCell.focus?.({ preventScroll: true })
      return
    }
  }
  if (options.scrollIntoView && panelCell) {
    panelCell.scrollIntoView({ block: "nearest", inline: "nearest" })
  }
  panelCell?.focus?.({ preventScroll: !options.scrollIntoView })
}

async function commitHfNoBeforeCellNavigation() {
  if (editRowType.value.name !== "hfNo") return true

  applyTrailingHfCommaTrim()

  const parentRow = getEditingHfNoRow()
  if (!parentRow) return true

  const sanitized = trimTrailingHfCommas(hfNoCellInput.value)
  const invalidItem = getInvalidHfItem(sanitized)
  if (invalidItem) {
    showHfInputError(invalidItem)
    return false
  }

  const inputTags = uniqTags(parseHfTags(sanitized))
  const currentTags = uniqTags(parseHfTags(parentRow.hfNo))
  const toAddTags = inputTags.filter(tag => !currentTags.includes(tag))
  const removedTags = currentTags.filter(tag => !inputTags.includes(tag))
  const rawHfNoValue = sanitized.trim()
  const formattedHfNoValue = formatHfNoFromExpandedTags(inputTags)
  const storedHfNo = String(parentRow.hfNo ?? "").trim()

  if (!inputTags.length && !currentTags.length) return false

  if (
    !toAddTags.length &&
    !removedTags.length &&
    (rawHfNoValue === storedHfNo || formattedHfNoValue === storedHfNo)
  ) {
    if (
      inputTags.length &&
      (!Array.isArray(parentRow.children) || !parentRow.children.length)
    ) {
      const parentIndex = editRowType.value.index
      if (parentIndex >= 0) {
        splitParentToChildren(parentIndex, "hfNo", inputTags)
        recalcOutlineNos()
      }
    }
    return true
  }

  return handleEnter(hfNoCellInput.value)
}

function handleTableTabCapture(event) {
  if (event.key !== "Tab" || event.shiftKey) return
  if (!canEditNodeList.value) return
  if (cellNavigationLock.value) {
    event.preventDefault()
    event.stopPropagation()
    return
  }

  const currentField = editRowType.value.name
  if (!TAB_EDIT_FIELD_ORDER.includes(currentField)) return

  let rowIndex = editRowType.value.index
  if (rowIndex === undefined || rowIndex < 0) return

  let row = getTabNavigationRow()
  if (!row) return

  event.preventDefault()
  event.stopPropagation()
  void handleTableTabNavigation(row, rowIndex, currentField)
}

async function handleTableTabNavigation(row, rowIndex, currentField) {
  if (cellNavigationLock.value) return
  cellNavigationLock.value = true
  try {
    if (currentField === "hfNo" && isParentRow(row)) {
      const shouldTab = await commitHfNoBeforeCellNavigation()
      if (!shouldTab) return
      rowIndex = editRowType.value.index
      if (rowIndex === undefined || rowIndex < 0) return
      row = tableData.value[rowIndex]
      if (!row || !isParentRow(row)) return
    }

    await handleTabToNextCell(row, rowIndex, currentField)
  } finally {
    cellNavigationLock.value = false
  }
}

async function handleTabToNextCell(row, idx, currentField) {
  if (!ensureNodeListEditable(false)) return

  const rowIndex = resolveParentRowIndex(row, idx)
  const parentRow = isParentRow(row)
    ? getTableParentRow(row, rowIndex)
    : findParentRowByChild(row)
  if (!parentRow || !isParentRow(parentRow)) return

  const parentIndex = resolveParentRowIndex(parentRow, rowIndex)
  const contextRow = isParentRow(row) ? parentRow : row

  if (currentField === "hfNo" && isParentRow(contextRow)) {
    const navigated = await navigateFromParentHfNoToFirstChildBaseMaterial(
      parentRow,
      parentIndex,
    )
    if (navigated) return
  }

  if (currentField === "baseMaterial" && !isParentRow(contextRow)) {
    const children = Array.isArray(parentRow.children) ? parentRow.children : []
    const childIndex = children.findIndex(child => isSameChildRow(child, contextRow))
    if (childIndex >= 0 && childIndex < children.length - 1) {
      const nextChild = children[childIndex + 1]
      await tableEdit("baseMaterial", nextChild, parentIndex)
      return
    }
  }

  const nextField = getNextTabField(currentField, contextRow)
  if (!nextField) return

  const editTargetRow =
    nextField === "baseMaterial" && !isParentRow(contextRow)
      ? contextRow
      : parentRow

  await tableEdit(nextField, editTargetRow, parentIndex)
}

function normalizeChildRowAfterSplit(row, parentRow, fieldName, fieldValue, { isNewChild = false } = {}) {
  const val = JSON.parse(JSON.stringify(row ?? {}))
  val[fieldName] = String(fieldValue ?? "").trim()
  val.__isLocalHfCreated = isNewChild ? true : Boolean(val.__isLocalHfCreated)
  delete val.children
  delete val.__isParentRow
  delete val.__isTempRow
  delete val.__outlineNo
  val.editField = ""
  val.gNo = val.gNo || ""

  if (isNewChild) {
    val.id = `${parentRow.id}_child_${Date.now()}_${Math.random().toString(16).slice(2, 6)}`
    val.hfNo = fieldName === "hfNo" ? val[fieldName] : String(val.hfNo ?? "")
  }

  const assignedHfNo = String(val.hfNo ?? "").trim()
  if (assignedHfNo) {
    val.revStatus = String(val.revStatus ?? "").trim() || "0.1"
    val.deStatus = String(val.deStatus ?? "").trim() || "0"
  }

  return val
}

function createChildTemplateFromParent(parentRow, prevChildren = []) {
  const template = prevChildren[0] || parentRow
  return JSON.parse(JSON.stringify(template))
}

// 父行按接头编号拆分子行：优先复用已有子行（含粘贴后 hfNo 为空的子行）
const splitParentToChildren = (parentIndex, fieldName, tags = selectTags.value) => {
  const parentRow = tableData.value[parentIndex]
  if (!parentRow) return

  const sourceTags = uniqTags(tags).map(tag => String(tag ?? "").trim()).filter(Boolean)
  const prevChildren = Array.isArray(parentRow.children) ? [...parentRow.children] : []
  const pool = [...prevChildren]
  const assignedByTag = new Map()
  const newlyCreatedChildren = new WeakSet()

  const takeFromPool = matcher => {
    const childIndex = pool.findIndex(matcher)
    if (childIndex < 0) return null
    return pool.splice(childIndex, 1)[0]
  }

  sourceTags.forEach(tag => {
    const matched = takeFromPool(child => String(child?.[fieldName] ?? "").trim() === tag)
    if (matched) {
      assignedByTag.set(tag, matched)
    }
  })

  sourceTags.forEach(tag => {
    if (assignedByTag.has(tag)) return
    const matched = takeFromPool(child => !String(child?.[fieldName] ?? "").trim())
    if (matched) {
      assignedByTag.set(tag, matched)
    }
  })

  sourceTags.forEach(tag => {
    if (assignedByTag.has(tag)) return
    const matched = takeFromPool(() => true)
    if (matched) {
      assignedByTag.set(tag, matched)
    }
  })

  sourceTags.forEach(tag => {
    if (assignedByTag.has(tag)) return
    const created = createChildTemplateFromParent(parentRow, prevChildren)
    assignedByTag.set(tag, created)
    newlyCreatedChildren.add(created)
  })

  const newArr = sourceTags.map(tag =>
    normalizeChildRowAfterSplit(assignedByTag.get(tag), parentRow, fieldName, tag, {
      isNewChild: newlyCreatedChildren.has(assignedByTag.get(tag)),
    }),
  )

  pool.forEach(child => {
    if (!String(child?.[fieldName] ?? "").trim()) {
      newArr.push(
        normalizeChildRowAfterSplit(child, parentRow, fieldName, "", {
          isNewChild: false,
        }),
      )
    }
  })

  Object.assign(tableData.value[parentIndex], {
    children: newArr.length ? newArr : null,
  })

  const syncFields = FAMILY_SYNC_FIELDS.filter(field => field !== "baseMaterial")
  newArr.forEach(child => {
    if (child.__isLocalHfCreated) {
      applyFamilyFieldValues(child, parentRow, syncFields)
    }
  })
  refreshParentBaseMaterialAggregate(tableData.value[parentIndex])
  recalcOutlineNos()
  expandParentOutlineRow(tableData.value[parentIndex])
}

// 行样式：父行固定淡蓝，子行固定淡黄
const tableRowClassName = ({ row }) => {
  const isParent = isParentRow(row)
  const activeClass = getActiveRowKey(row) === activeRowKey.value ? " row-active" : ""
  const hiddenSelectionClass = [
    shouldHideChildSelectionCheckbox(row) ? "child-selection-hidden" : "",
    shouldHideParentSelectionCheckbox(row) ? "parent-selection-hidden" : "",
    isRowOperationLocked(row) ? "row-issued-locked" : "",
  ]
    .filter(Boolean)
    .map(item => ` ${item}`)
    .join("")
  if (isParent && hasParentHfChanged(row)) {
    return `parent-row completed-row hf-changed${activeClass}${hiddenSelectionClass}`
  }

  return `${isParent ? "parent-row completed-row" : "child-row complated-s"
    }${activeClass}${hiddenSelectionClass}`
}

// 展开范围数据（支持中文和字母前缀）已抽到 utils/expandHfNo.js

function parseHfCodeTag(tag = "") {
  const text = String(tag ?? "").trim()
  const match = text.match(/^([\u4e00-\u9fa5A-Z]+)(\d+)$/)
  if (!match) return null
  const digits = match[2]
  return {
    prefix: match[1],
    num: parseInt(digits, 10),
    width: digits.length,
    padded: digits.length > 1 && digits.startsWith("0"),
  }
}

function formatHfCodeFromParsed(item) {
  if (!item) return ""
  const numText = item.padded
    ? String(item.num).padStart(item.width, "0")
    : String(item.num)
  return `${item.prefix}${numText}`
}

function formatConsecutiveCodeRun(run = []) {
  if (!run.length) return ""

  if (run.length < 3) {
    return run.map(formatHfCodeFromParsed).join(",")
  }

  for (let i = 1; i < run.length; i += 1) {
    if (run[i].num !== run[i - 1].num + 1) {
      return run.map(formatHfCodeFromParsed).join(",")
    }
  }

  return `${formatHfCodeFromParsed(run[0])}~${formatHfCodeFromParsed(run[run.length - 1])}`
}

/** 写回表格：同前缀连续编号 >=3 合并为 O1~O3；多段连续分组分别合并 */
function formatHfNoFromExpandedTags(tags = []) {
  const normalizedTags = uniqTags(tags)
  if (!normalizedTags.length) return ""

  const prefixFirstIndex = new Map()
  const prefixGroups = new Map()
  const otherTags = []

  normalizedTags.forEach((tag, index) => {
    const parsed = parseHfCodeTag(tag)
    if (!parsed) {
      otherTags.push(tag)
      return
    }

    if (!prefixGroups.has(parsed.prefix)) {
      prefixGroups.set(parsed.prefix, [])
      prefixFirstIndex.set(parsed.prefix, index)
    }
    prefixGroups.get(parsed.prefix).push(parsed)
  })

  const sortedPrefixes = [...prefixGroups.keys()].sort(
    (a, b) => prefixFirstIndex.get(a) - prefixFirstIndex.get(b),
  )

  const formattedParts = []
  for (const prefix of sortedPrefixes) {
    const group = prefixGroups.get(prefix).sort((a, b) => a.num - b.num)
    let run = [group[0]]
    for (let i = 1; i < group.length; i += 1) {
      if (group[i].num === run[run.length - 1].num + 1) {
        run.push(group[i])
      } else {
        formattedParts.push(formatConsecutiveCodeRun(run))
        run = [group[i]]
      }
    }
    formattedParts.push(formatConsecutiveCodeRun(run))
  }

  return [...formattedParts, ...otherTags].filter(Boolean).join(",")
}

//表格选中
const handleSelectionChange = selection => {
  if (isApplyingSelectionGuard.value) {
    return
  }

  const nextSelection = Array.isArray(selection) ? selection : []
  if (
    !isActivatingInsertedRow.value &&
    !isOpeningChildBaseMaterialFromParent.value &&
    !shouldKeepLeftPanelEditForSelection(nextSelection)
  ) {
    dismissLeftHfNoPanel()
  }

  const selectedChildRows = nextSelection.filter(item => item && !isParentRow(item))
  const addedRows = nextSelection.filter(
    item => !lastSelectionKeys.value.has(getSelectionRowKey(item)),
  )
  const addedParentRows = addedRows.filter(item => item && isParentRow(item))
  const addedChildRows = addedRows.filter(item => item && !isParentRow(item))
  const manualAddedChildRows = addedChildRows.filter(
    item => !isChildAddedByParentSelection(item, addedParentRows),
  )
  let nextRevStatusKey = childSelectionRevStatusKey.value
  const invalidManualChildRows = []

  // 只限制用户手动新增勾选的子行；父行勾选联动进来的子行允许全部选中。
  if (!selectedChildRows.length) {
    nextRevStatusKey = ""
  } else if (manualAddedChildRows.length) {
    if (!nextRevStatusKey) {
      nextRevStatusKey = getRevStatusSelectionGroupKey(manualAddedChildRows[0])
    }
    manualAddedChildRows.forEach(childRow => {
      if (getRevStatusSelectionGroupKey(childRow) !== nextRevStatusKey) {
        invalidManualChildRows.push(childRow)
      }
    })
  } else if (addedParentRows.length) {
    nextRevStatusKey = getUniformChildSelectionRevStatusKey(selectedChildRows)
  } else {
    nextRevStatusKey =
      childSelectionRevStatusKey.value ||
      getUniformChildSelectionRevStatusKey(selectedChildRows)
  }

  const invalidManualChildKeySet = new Set(
    invalidManualChildRows.map(item => getSelectionRowKey(item)),
  )
  const statusValidSelection = invalidManualChildRows.length
    ? nextSelection.filter(
      item => !invalidManualChildKeySet.has(getSelectionRowKey(item)),
    )
    : nextSelection
  const selectionWithChildren = ensureParentSelectionIncludesChildren(statusValidSelection)
  const validSelection = syncParentSelectionWithChildren(selectionWithChildren)
  const validSelectionKeys = getSelectionKeySet(validSelection)
  const nextSelectionKeys = getSelectionKeySet(nextSelection)
  const previousSelectionKeys = lastSelectionKeys.value

  if (!isSameSelectionKeySet(validSelectionKeys, nextSelectionKeys)) {
    childSelectionRevStatusKey.value = nextRevStatusKey
    selectRow.value = validSelection
    lastSelectionKeys.value = validSelectionKeys
    const childOnlySelection = validSelection.filter(item => item && !isParentRow(item))
    const parentInSelection = validSelection.some(item => item && isParentRow(item))
    if (childOnlySelection.length && !parentInSelection) {
      selectChildRow.value = childOnlySelection
    } else {
      selectChildRow.value = []
    }

    const isExpansionOnly = isExpansionSelection(validSelectionKeys, nextSelectionKeys)
    const alreadySynced = isSameSelectionKeySet(validSelectionKeys, previousSelectionKeys)

    // 仅补齐子行或重复触发时只更新状态，避免 clear/toggle 死循环卡死页面。
    if (isExpansionOnly || alreadySynced) {
      syncSidebarFromSingleSelectedParent()
      return
    }

    isApplyingSelectionGuard.value = true
    nextTick(async () => {
      try {
        customTableRef.value?.clearSelection?.()
        validSelection.forEach(row => {
          customTableRef.value?.toggleRowSelection?.(row, true)
        })
        await nextTick()
      } finally {
        isApplyingSelectionGuard.value = false
        syncSidebarFromSingleSelectedParent()
      }
    })
    return
  }

  childSelectionRevStatusKey.value = nextRevStatusKey
  lastSelectionKeys.value = new Set(validSelection.map(item => getSelectionRowKey(item)))
  selectRow.value = validSelection
  const childOnlySelection = validSelection.filter(item => item && !isParentRow(item))
  const parentInSelection = validSelection.some(item => item && isParentRow(item))
  if (childOnlySelection.length && !parentInSelection) {
    selectChildRow.value = childOnlySelection
  } else if (!validSelection.length) {
    selectChildRow.value = []
  } else {
    selectChildRow.value = []
  }

  syncSidebarFromSingleSelectedParent()
}
//表格列改变
const handleColumnChange = columns => { }

const clearTableEditState = () => {
  editRowType.value = {
    name: "",
    index: -1,
    childId: "",
  }
  clearHfNoDrafts()
  clearBaseMaterialDrafts()
  clearHcMaterialDrafts()
  clearWeldProcessDrafts()
  selectBaseModel.value = ""
  selectbaseType.value = ""
  selectBaseMaterial.value = []
  clearOptionSelections()
  hjactive.value = []
  hideLeftPanel()

  tableData.value.forEach(item => {
    item.editField = ""
    if (Array.isArray(item?.children)) {
      item.children.forEach(child => {
        child.editField = ""
      })
    }
  })
}

const selectChildTableRow = async row => {
  clearTableEditState()
  await syncChildRowSelection(row)
}

/** 子行任意非母材单元格 / 行点击：仅选中子行，不打开工艺规程等右侧面板 */
async function handleChildRowClick(childRow) {
  if (!childRow || isParentRow(childRow)) return

  if (!ensureNodeListEditable(false)) {
    setActiveRow(childRow)
    return
  }

  emits("handleClickWps", { open: false, rowData: childRow })
  await selectChildTableRow(childRow)
}

// 根据父行工艺规程加载焊接方法待选项。
async function syncWeldMethodOptionsByParentRow(row) {
  await loadWeldProcessOptionsForRow(row)
}

// 表格行点击：选择列点击不激活行，普通单元格点击才同步当前行和编辑上下文。
const handleRowClick = async (row, column, event) => {
  if (isSelectionClick(column, event)) {
    return
  }

  let columnKey = column?.property ?? column?.columnCode ?? ""
  if (!columnKey && event?.target) {
    const clickedCell = event.target.closest("td.el-table__cell")
    if (
      clickedCell?.querySelector?.(
        ".option-cell-entry, .hf-no-edit-cell, [data-edit-cell='hfNo']",
      )
    ) {
      columnKey = "hfNo"
    } else if (
      clickedCell?.querySelector?.(
        ".parent-base-material-cell, .child-base-material-cell, [data-edit-cell='baseMaterial']",
      )
    ) {
      columnKey = "baseMaterial"
    }
  }

  if (!isParentRow(row)) {
    if (columnKey === "baseMaterial") {
      await handleChildBaseMaterialClick(row)
      return
    }
    if (["wpsNo", "recWpq", "deStatus"].includes(columnKey)) {
      const parentRow = findParentRowByChild(row)
      const parentIndex = parentRow ? findParentRowIndex(parentRow) : -1
      if (!parentRow || parentIndex < 0) {
        ElMessage.warning("未找到当前编辑行")
        return
      }
      await tableEdit(columnKey, parentRow, parentIndex, column)
      return
    }
    await handleChildRowClick(row)
    return
  }

  if (columnKey === "hfNo" && isParentRow(row)) {
    const parentIndex = findParentRowIndex(row)
    await tableEdit("hfNo", row, parentIndex >= 0 ? parentIndex : undefined, column)
    return
  }

  if (columnKey === "baseMaterial") {
    if (isParentRow(row)) {
      await handleParentBaseMaterialClick(row)
    }
    return
  }

  if (
    isParentRow(row) &&
    ["wpsNo", "recWpq", "deStatus"].includes(columnKey)
  ) {
    const parentIndex = findParentRowIndex(row)
    await tableEdit(columnKey, row, parentIndex >= 0 ? parentIndex : undefined, column)
    return
  }

  if (
    isParentRow(row) &&
    ["weldProcess", "hcMaterial", "ndtReq"].includes(columnKey)
  ) {
    const parentIndex = findParentRowIndex(row)
    await tableEdit(columnKey, row, parentIndex >= 0 ? parentIndex : undefined, column)
    return
  }

  const leftPanelColumns = new Set([
    "hfNo",
    "baseMaterial",
    "hcMaterial",
    "weldProcess",
    "ndtReq",
    "wpsNo",
    "recWpq",
    "deStatus",
  ])
  if (!leftPanelColumns.has(columnKey)) {
    dismissLeftHfNoPanel()
  }

  setActiveRow(row)
  selectChildRow.value = []
  await syncWeldMethodOptionsByParentRow(row)
  syncRightPanelForParentRow(row)
}

async function scrollTo(columnData) {
  if (!columnData?.columnCode) return

  const tableInstance = customTableRef.value?.getTableRef?.()
  tableInstance?.doLayout?.()

  await nextTick()

  const tableEl = tableInstance?.$el
  const scrollWrap =
    tableEl?.querySelector?.(".el-table__body-wrapper .el-scrollbar__wrap") ||
    tableEl?.querySelector?.(".el-scrollbar__wrap")
  if (!scrollWrap) return

  let distance = 0
  if (columnData.columnCode == "recWpq") {
    distance = 720
  } else {
    distance = 570
  }

  // 滚到最右侧
  setTimeout(() => {
    scrollWrap.scrollTo({
      left: distance,
      behavior: "smooth",
    })
  }, 100)
}

const RIGHT_PANEL_CELL_FIELDS = new Set(["wpsNo", "recWpq", "deStatus"])

/** 工艺规程/推荐焊工资质展示与编辑均取母行数据 */
function getRightPanelFieldRow(row) {
  if (!row) return row
  if (isParentRow(row)) return getParentRowFromTable(row) || row
  return findParentRowByChild(row) || row
}

/** 是否显示工艺规程/推荐焊工资质绿色编辑框（子行点击时母行+所点子行与点母行一致） */
function isRightPanelCellEditActive(field, row) {
  if (!field || !row) return false
  if (row.editField === field) return true
  if (!RIGHT_PANEL_CELL_FIELDS.has(field) || isParentRow(row)) return false

  const parentRow = findParentRowByChild(row)
  if (!parentRow || parentRow.editField !== field) return false

  const { name, index, childId, anchorRowKey } = editRowType.value
  const parentIndex = findParentRowIndex(parentRow)
  if (name !== field || index !== parentIndex || String(childId ?? "")) {
    return false
  }
  if (anchorRowKey) {
    return getActiveRowKey(row) === anchorRowKey
  }
  return false
}

function isActiveTableEdit(val, rowIndex, childRow) {
  if (rowIndex === undefined || rowIndex < 0) return false
  const { name, index, childId } = editRowType.value
  if (name !== val || index !== rowIndex) return false
  const targetChildId = childRow ? String(childRow?.id ?? "") : ""
  if (String(childId ?? "") !== targetChildId) return false

  const parentRow = tableData.value[rowIndex]
  if (!parentRow) return false
  if (childRow) {
    const matchedChild = parentRow.children?.find(
      item => String(item?.id ?? "") === targetChildId,
    )
    return matchedChild?.editField === val
  }
  if (val === "hfNo") {
    const editingRow = getEditingHfNoRow()
    return Boolean(editingRow && isSameParentRow(editingRow, parentRow))
  }
  return parentRow.editField === val
}

//点击单元格
const PARENT_LEVEL_EDIT_FIELDS = new Set(["hfNo", "weldProcess", "hcMaterial", "ndtReq"])

const tableEdit = async (val, row, idx, col) => {
  if (!ensureNodeListEditable(false)) {
    setActiveRow(row)
    return
  }

  if (isParentRow(row)) {
    if (PARENT_LEVEL_EDIT_FIELDS.has(val) && !validateRowOperable(row, { forParentField: true })) {
      setActiveRow(row)
      return
    }
  } else if (!RIGHT_PANEL_REV_STATUS_FIELDS.has(val) && !validateRowOperable(row)) {
    setActiveRow(row)
    return
  }

  editRow.value = row
  contextMenuVisible.value = false

  let parentRow
  let rowIndex
  let childRow = null

  if (!isParentRow(row)) {
    if (["wpsNo", "recWpq", "deStatus"].includes(val)) {
      parentRow = findParentRowByChild(row)
      rowIndex = parentRow ? findParentRowIndex(parentRow) : -1
      if (!parentRow || rowIndex < 0) {
        ElMessage.warning("未找到当前编辑行")
        return
      }
      await syncParentRowSelection(parentRow)
      expandParentOutlineRow(parentRow)
      setActiveRow(parentRow)
      await syncWeldMethodOptionsByParentRow(parentRow)
    } else if (val === "baseMaterial") {
      childRow = row
      parentRow = findParentRowByChild(row)
      rowIndex = parentRow ? findParentRowIndex(parentRow) : -1
      if (!parentRow || rowIndex < 0) {
        ElMessage.warning("未找到当前编辑行")
        return
      }
      await syncChildRowSelection(childRow)
    } else {
      await handleChildRowClick(row)
      return
    }
  } else {
    if (val === "baseMaterial") {
      await handleParentBaseMaterialClick(row, idx)
      return
    }
    const resolved = resolveParentRowFromClick(row, idx)
    if (resolved) {
      rowIndex = resolved.parentIndex
      parentRow = resolved.row
    } else {
      rowIndex = findParentRowIndex(row)
      parentRow = rowIndex >= 0 ? tableData.value[rowIndex] : getParentRowFromTable(row)
    }
    if (parentRow) {
      setActiveRow(parentRow)
    } else {
      setActiveRow(row)
    }
  }

  editRow.value = childRow || parentRow || row

  const contextRow =
    ["wpsNo", "recWpq", "deStatus"].includes(val) && parentRow
      ? parentRow
      : childRow || parentRow || row

  if (isActiveTableEdit(val, rowIndex, childRow)) {
    if (RIGHT_PANEL_CELL_FIELDS.has(val)) {
      hideLeftPanel()
      emits("handleClickWps", {
        open: true,
        activeVal: RIGHT_PANEL_FIELD_MAP[val],
        rowData: contextRow,
        columnData: col,
      })
      const openedRightPanelFromChild =
        RIGHT_PANEL_CELL_FIELDS.has(val) && !isParentRow(row)
      await focusCellInputForField(val, {
        scrollIntoView: openedRightPanelFromChild,
        anchorRowKey: openedRightPanelFromChild ? getActiveRowKey(row) : "",
      })
      return
    }
    if (TAB_EDIT_FIELD_ORDER.includes(val)) {
      await focusCellInputForField(val)
    }
    return
  }

  const shouldOpenRightPanel = ["wpsNo", "recWpq", "deStatus"].includes(val)
  if (!shouldOpenRightPanel) {
    emits("handleClickWps", { open: false, rowData: contextRow })
  }

  // 单元格切换时重置母材牌号和规格的选中状态，避免沿用上一次选择结果。
  selectBaseModel.value = ""
  selectbaseType.value = ""
  selectBaseMaterial.value = []
  clearOptionSelections()
  clearHcMaterialDrafts()
  clearWeldProcessDrafts()

  if (["weldProcess", "hcMaterial"].includes(val) && hasWpsNoValue(contextRow)) {
    ElMessage.warning("当前行已存在工艺规程，焊接方法和焊接材料不能编辑")
    return
  }

  if (val === "wpsNo" && !validateWpsOperationRevStatus(contextRow, "操作")) {
    return
  }

  if (val === "recWpq" && !validateRecWpqOperationRevStatus(contextRow)) {
    return
  }

  promoteTempRow(parentRow || row)

  if (val !== "hfNo") {
    clearHfNoEditStateOnly()
  }

  if (val === "hfNo") {
    const resolvedHfNo = resolveParentRowFromClick(parentRow || row, rowIndex)
    if (!resolvedHfNo) {
      ElMessage.warning("未找到当前编辑行")
      return
    }
    rowIndex = resolvedHfNo.parentIndex
    parentRow = resolvedHfNo.row
    showLeftPanel(1)
    setHfNoDrafts(parentRow?.hfNo ?? "", { updateTags: true })
    expandParentOutlineRow(parentRow)
  } else if (val === "baseMaterial") {
    await awaitPointerReleaseGate()
    showLeftPanel(2)
    await nextTick()
    const materials = normalizeBaseMaterialFieldValue(childRow?.baseMaterial ?? row[val])
    selectBaseMaterial.value = [...materials]
    clearBaseMaterialDrafts()
    await getBaseMaterial()
    syncBaseSpecsByGrade(selectBaseModel.value)
  } else if (getOptionCellConfig(val)) {
    if (val === "weldProcess") {
      editRowType.value = {
        ...editRowType.value,
        name: "weldProcess",
      }
    }
    await awaitPointerReleaseGate()
    showLeftPanel(2)
    await nextTick()
    if (val === "hcMaterial") {
      clearHcMaterialDrafts()
    }
    if (val === "weldProcess") {
      clearWeldProcessDrafts()
    }
    await openOptionCellEditor(val, contextRow)
  } else if (val === "wpsNo" || val === "recWpq" || val === "deStatus") {
    // 工艺规程&推荐焊工资格
    hideLeftPanel()
    collapsed.value = false
    emits("handleClickWps", {
      open: true,
      activeVal: RIGHT_PANEL_FIELD_MAP[val],
      rowData: contextRow,
      columnData: col,
    })
  }
  tableData.value.forEach(item => {
    item.editField = ""
    if (Array.isArray(item?.children)) {
      item.children.forEach(childItem => {
        childItem.editField = ""
      })
    }
  })
  if (rowIndex === -1) {
    ElMessage.warning("未找到当前编辑行")
    return
  }
  const openedRightPanelFromChild =
    RIGHT_PANEL_CELL_FIELDS.has(val) && !isParentRow(row)

  editRowType.value = {
    name: val,
    index: rowIndex,
    childId: childRow ? String(childRow.id ?? "") : "",
    anchorRowKey: openedRightPanelFromChild ? getActiveRowKey(row) : "",
  }

  if (childRow) {
    childRow.editField = val
  } else {
    tableData.value[rowIndex].editField = val
  }

  if (val === "hfNo" && parentRow) {
    setActiveRow(parentRow)
  }

  if (TAB_EDIT_FIELD_ORDER.includes(val)) {
    await focusCellInputForField(val, {
      scrollIntoView: openedRightPanelFromChild,
      anchorRowKey: openedRightPanelFromChild ? getActiveRowKey(row) : "",
    })
    if (val === "baseMaterial") {
      markSuppressParentHfNoPointer()
    }
  }
}

// 表格列的右击功能
const contextMenuVisible = ref(false)
const menuTop = ref(0)
const menuLeft = ref(0)
const currentCellData = reactive({
  row: null,
  column: null,
  cellValue: "",
  columnProperty: "",
})
const isContextParentRow = computed(() => isParentRow(currentCellData.row))
const copiedContextRow = ref(null)
let copiedContextField = ""
let colProperty = "" // 单元格对应的字段属性
const cloneCellValue = value => JSON.parse(JSON.stringify(toRaw(value)))

const CONTEXT_PASTE_FIELDS = ["baseMaterial", "weldProcess", "hcMaterial", "ndtReq"]
const canContextCopy = computed(() =>
  CONTEXT_PASTE_FIELDS.includes(currentCellData.columnProperty),
)
const canContextPaste = computed(
  () => canContextCopy.value && !isContextParentRow.value,
)
const canUpgradeContextChild = computed(() => {
  const row = currentCellData.row
  return Boolean(row) && !isParentRow(row) && isRowIssued(row)
})
const ROW_ASSIGN_EXCLUDE_FIELDS = new Set(["hfNo", "revStatus", "deStatus"])
const ROW_PASTE_COPY_FIELDS = [
  "baseMaterial",
  "weldProcess",
  "hcMaterial",
  "wpsNo",
  "pqrNo",
  "recWpq",
  "ndtReq",
  "NCR_MARK",
]

/** 复制整行时母行不带的字段（接头编号不在 ROW_PASTE_COPY_FIELDS；母材为子行汇总） */
const PARENT_ROW_COPY_SKIP_FIELDS = new Set(["baseMaterial"])

function pickRowPasteFieldValues(row = {}, { isParentRow: fromParent = false } = {}) {
  const picked = {}
  ROW_PASTE_COPY_FIELDS.forEach(field => {
    if (fromParent && PARENT_ROW_COPY_SKIP_FIELDS.has(field)) {
      picked[field] = normalizeFamilyFieldValue(field, [])
      return
    }
    picked[field] = normalizeFamilyFieldValue(field, row?.[field])
  })
  return picked
}

function buildCopiedParentRowSnapshot(row, { includeChildren = true } = {}) {
  const parentRow = resolveContextPasteParentRow(row)
  if (!parentRow) return null

  const children = Array.isArray(parentRow.children) ? parentRow.children : []
  return {
    parent: pickRowPasteFieldValues(parentRow, { isParentRow: true }),
    children: includeChildren
      ? children.map(child => pickRowPasteFieldValues(child))
      : [],
  }
}

function getContextColumnProperty(column) {
  return String(column?.property ?? column?.columnCode ?? "").trim()
}

function resolveContextPasteParentRow(row) {
  if (!row) return null
  if (isParentRow(row)) {
    return getParentRowFromTable(row) || row
  }
  return findParentRowByChild(row)
}

function hasCopiedRowSnapshot(snapshot) {
  if (!snapshot?.parent) return false

  const hasFieldData = target =>
    ROW_PASTE_COPY_FIELDS.some(field => {
      const value = target?.[field]
      if (Array.isArray(value)) return value.length > 0
      return String(value ?? "").trim().length > 0
    })

  if (hasFieldData(snapshot.parent)) return true
  return (Array.isArray(snapshot.children) ? snapshot.children : []).some(hasFieldData)
}

function createPastedChildRowFromSnapshot(childSnapshot = {}, parentId, index) {
  const child = {
    id: `${parentId}_child_${index + 1}_${Date.now()}_${Math.random()
      .toString(16)
      .slice(2, 6)}`,
    hfNo: "",
    revStatus: "",
    deStatus: "0",
    gNo: "",
    editField: "",
    baseMaterial: [],
    weldProcess: [],
    hcMaterial: [],
    wpsNo: "",
    pqrNo: "",
    recWpq: [],
    ndtReq: [],
    NCR_MARK: "",
  }

  ROW_PASTE_COPY_FIELDS.forEach(field => {
    child[field] = cloneSnapshotValue(
      childSnapshot?.[field] ?? normalizeFamilyFieldValue(field, child[field]),
    )
  })
  child.__originFields = buildRowFieldSnapshot(child)
  return child
}

function createPastedParentRowFromSnapshot(snapshot) {
  const parentId = `new_${Date.now()}_${Math.random().toString(16).slice(2, 8)}`
  const newRow = {
    ...createEmptyParentRow(),
    id: parentId,
    __rowUid: `row_${Date.now()}_${Math.random().toString(16).slice(2, 8)}`,
    __isParentRow: true,
    editField: "",
  }

  ROW_PASTE_COPY_FIELDS.forEach(field => {
    newRow[field] = cloneSnapshotValue(
      snapshot?.parent?.[field] ?? normalizeFamilyFieldValue(field, newRow[field]),
    )
  })

  if (Array.isArray(snapshot?.children) && snapshot.children.length) {
    newRow.children = snapshot.children.map((childSnapshot, index) =>
      createPastedChildRowFromSnapshot(childSnapshot, parentId, index),
    )
  }

  refreshParentBaseMaterialAggregate(newRow)
  newRow.__originFields = buildRowFieldSnapshot(newRow)
  return newRow
}

async function insertCopiedParentRowFromSnapshot(snapshot, insertIndex) {
  clearHfNoEditStateOnly()
  editRowType.value = {
    name: "",
    index: -1,
    childId: "",
  }
  const newRow = createPastedParentRowFromSnapshot(snapshot)
  tableData.value.splice(insertIndex, 0, newRow)
  recalcOutlineNos()
  await activateInsertedRow(newRow, insertIndex)
  if (Array.isArray(newRow.children) && newRow.children.length) {
    expandParentOutlineRow(newRow)
  }
  return { newRow, insertIndex }
}

async function insertCopiedParentRowAtEnd(snapshot) {
  return insertCopiedParentRowFromSnapshot(snapshot, tableData.value.length)
}

function resolveContextPasteTargetParentRow(targetRow) {
  if (!targetRow) return null
  if (isParentRow(targetRow)) {
    const parentIndex = findParentRowIndex(targetRow)
    if (parentIndex < 0) return null
    return {
      parentIndex,
      parentRow: tableData.value[parentIndex],
    }
  }

  const parentRow = findParentRowByChild(targetRow)
  if (!parentRow) return null
  const parentIndex = findParentRowIndex(parentRow)
  if (parentIndex < 0) return null
  const childRow = tableData.value[parentIndex]?.children?.find(child =>
    isSameChildRow(child, targetRow),
  )
  if (!childRow) return null
  return {
    parentIndex,
    parentRow: tableData.value[parentIndex],
    childRow,
  }
}

function getCopiedFieldValueForChild(snapshot, field, childRow, parentRow) {
  const children = Array.isArray(parentRow?.children) ? parentRow.children : []
  const childIndex = children.findIndex(item => isSameChildRow(item, childRow))
  if (
    childIndex >= 0 &&
    Array.isArray(snapshot?.children) &&
    snapshot.children[childIndex] &&
    snapshot.children[childIndex][field] !== undefined
  ) {
    return snapshot.children[childIndex][field]
  }
  return snapshot?.parent?.[field]
}

function applyContextPasteFieldValue(targetRow, property, value) {
  const nextValue = normalizeFamilyFieldValue(property, value)
  targetRow[property] = cloneSnapshotValue(nextValue)
  return targetRow[property]
}
function removeChildHfNoFromParent(parentRow, childRow) {
  const parentTags = uniqTags(parseHfTags(parentRow?.hfNo))
  const childTags = uniqTags(parseHfTags(childRow?.hfNo))
  if (parentTags.length && childTags.length) {
    const childTagSet = new Set(childTags)
    const remainingTags = parentTags.filter(tag => !childTagSet.has(tag))
    parentRow.hfNo = formatHfNoFromExpandedTags(remainingTags)
    return
  }

  const childHfNo = String(childRow?.hfNo ?? "").trim()
  const parts = String(parentRow?.hfNo ?? "")
    .split(/[，,]/)
    .map(item => item.trim())
    .filter(part => part && part !== childHfNo)
  parentRow.hfNo = parts.join(",")
}

function rollbackPromotedIssuedChild(snapshot, newParent) {
  const newIndex = tableData.value.findIndex(row => row === newParent)
  if (newIndex >= 0) {
    tableData.value.splice(newIndex, 1)
  }

  if (snapshot.removedParent) {
    tableData.value.splice(snapshot.parentIndex, 0, snapshot.parentRow)
    return
  }

  snapshot.parentRow.children = snapshot.originalChildren
  snapshot.parentRow.hfNo = snapshot.originalHfNo
  snapshot.parentRow.baseMaterial = snapshot.originalBaseMaterial
  snapshot.parentRow.__hfChanged = snapshot.originalHfChanged
}

// 已下发子行先抽成独立母行，再按原升级流程提交。
function detachIssuedChildAsParent(childRow) {
  const parentRow = findParentRowByChild(childRow)
  if (!parentRow) return null

  const parentIndex = tableData.value.findIndex(
    row => row === parentRow || isSameParentRow(row, parentRow),
  )
  if (parentIndex < 0) return null

  const sourceChildren = Array.isArray(parentRow.children) ? parentRow.children : []
  const childIndex = sourceChildren.findIndex(child => isSameChildRow(child, childRow))
  if (childIndex < 0) return null

  const removedChild = sourceChildren[childIndex]
  const remainingChildren = sourceChildren.filter((_, index) => index !== childIndex)
  const snapshot = {
    parentIndex,
    parentRow,
    removedParent: remainingChildren.length === 0,
    originalChildren: [...sourceChildren],
    originalHfNo: parentRow.hfNo,
    originalBaseMaterial: cloneSnapshotValue(parentRow.baseMaterial),
    originalHfChanged: parentRow.__hfChanged,
  }

  if (remainingChildren.length) {
    parentRow.children = remainingChildren
    removeChildHfNoFromParent(parentRow, removedChild)
    refreshParentBaseMaterialAggregate(parentRow)
    markParentHfChanged(parentRow, true)
  } else {
    tableData.value.splice(parentIndex, 1)
  }

  const newParent = {
    ...createEmptyParentRow(),
    hfNo: String(removedChild.hfNo ?? "").trim(),
    revStatus: removedChild.revStatus ?? "",
    deStatus: removedChild.deStatus ?? "",
    NCR_MARK: removedChild.NCR_MARK ?? "",
    children: [removedChild],
  }
  applyFamilyFieldValues(
    newParent,
    removedChild,
    FAMILY_SYNC_FIELDS.filter(field => field !== "baseMaterial"),
  )
  refreshParentBaseMaterialAggregate(newParent)
  newParent.__originFields = buildRowFieldSnapshot(newParent)

  const insertIndex = remainingChildren.length ? parentIndex + 1 : parentIndex
  tableData.value.splice(insertIndex, 0, newParent)
  return { parent: newParent, child: removedChild, snapshot }
}

async function upgradeIssuedChildRow(childRow) {
  if (!ensureNodeListEditable()) return
  if (!childRow || isParentRow(childRow) || !isRowIssued(childRow)) {
    ElMessage.warning("只有已下发的子行可以升级")
    return
  }
  if (!String(childRow.hfNo ?? "").trim()) {
    ElMessage.warning("当前子行没有接头编号，无法升级")
    return
  }
  if (!findParentRowByChild(childRow)) {
    ElMessage.warning("未找到该子行所属母行")
    return
  }

  const requestData = buildVersionStatusRequestData([
    {
      hfNo: childRow.hfNo,
      revStatus: childRow.revStatus,
    },
  ])
  const canContinue = await confirmWeldUpgradePrecheck(requestData)
  if (!canContinue) return

  const promoted = detachIssuedChildAsParent(childRow)
  if (!promoted) {
    ElMessage.warning("未能将该子行转为母行")
    return
  }

  await nextTick()
  expandParentOutlineRow(promoted.parent)
  await syncParentRowSelection(promoted.parent)

  const rollbackIfUnsaved = () => {
    rollbackPromotedIssuedChild(promoted.snapshot, promoted.parent)
  }

  try {
    const res = await upgradeNodeVersionStatus(requestData)
    if (res?.code != 200) {
      rollbackIfUnsaved()
      ElMessage.error(res?.msg || "升级失败")
      return
    }

    const resultData = res?.data?.data ?? res?.data ?? {}
    const result = String(resultData?.result ?? "")
      .trim()
      .toUpperCase()
    if (result !== "OK") {
      rollbackIfUnsaved()
      ElMessage.error(resultData?.msg || "升级失败")
      return
    }

    const okData = Array.isArray(resultData?.okData) ? resultData.okData : []
    applyChildRevStatusUpdates(okData)
    triggerTableDataRevision()

    const tableBeforeSave = tableData.value
    const saved = await persistNodeListBeforeAction({
      actionText: "保存",
      showSuccessMessage: false,
      validateLocalRows: false,
      validateRows: [promoted.child],
      validationActionText: "升级",
    })
    if (!saved) {
      if (tableData.value === tableBeforeSave) {
        ElMessage.error("升级已完成，但保存失败")
      }
      return
    }

    await syncParentRowSelection(promoted.parent)
    ElMessage.success("升级成功")
  } catch (error) {
    rollbackIfUnsaved()
    ElMessage.error("升级失败")
  }
}

// 单元格右击事件
const handleCellContextMenu = (row, column, cell, event) => {
  event?.preventDefault?.()
  event?.stopPropagation?.()

  if (!ensureNodeListEditable(false)) {
    contextMenuVisible.value = false
    return
  }

  console.log("列右击", row, column, cell, event)
  setActiveRow(row)

  // 2. 记录当前选中的单元格信息
  currentCellData.row = row
  currentCellData.column = column
  colProperty = getContextColumnProperty(column)
  currentCellData.columnProperty = colProperty
  currentCellData.cellValue = row[colProperty]

  // 3. 计算菜单位置 (基于鼠标点击位置)
  // 注意：如果表格有滚动条，可能需要考虑 offset
  menuLeft.value = event.clientX
  menuTop.value = event.clientY

  // 4. 显示菜单：可复制列，或已下发子行的升级
  contextMenuVisible.value = canContextCopy.value || canUpgradeContextChild.value
}
const closeMenu = () => {
  contextMenuVisible.value = false
}

// 复制粘贴功能
const handleAction = async action => {
  if (!ensureNodeListEditable()) {
    closeMenu()
    return
  }

  console.log(`执行操作: ${action}`, currentCellData.value)

  if (action === "upgrade") {
    const row = currentCellData.row
    closeMenu()
    await upgradeIssuedChildRow(row)
    return
  }

  if (action === "copy") {
    if (ROW_ASSIGN_EXCLUDE_FIELDS.has(colProperty)) {
      closeMenu()
      return
    }

    const snapshot = buildCopiedParentRowSnapshot(currentCellData.row, {
      includeChildren: !isParentRow(currentCellData.row),
    })
    if (!hasCopiedRowSnapshot(snapshot)) {
      ElMessage.warning("当前行没有可复制的数据")
      closeMenu()
      return
    }

    if (isParentRow(currentCellData.row)) {
      await insertCopiedParentRowAtEnd(snapshot)
      ElMessage.success("复制成功，已在末尾新增一行")
      closeMenu()
      return
    }

    copiedContextRow.value = snapshot
    copiedContextField = colProperty
    ElMessage.success("复制成功")
    closeMenu()
    return
  } else if (action === "paste") {
    if (ROW_ASSIGN_EXCLUDE_FIELDS.has(colProperty)) {
      closeMenu()
      return
    }

    if (isParentRow(currentCellData.row)) {
      closeMenu()
      return
    }

    if (!hasCopiedRowSnapshot(copiedContextRow.value)) {
      ElMessage.warning("没有可粘贴的内容，请先复制")
      closeMenu()
      return
    }

    const resolvedTarget = resolveContextPasteTargetParentRow(currentCellData.row)
    if (!resolvedTarget?.parentRow) {
      ElMessage.warning("未找到粘贴目标行")
      closeMenu()
      return
    }

    const { parentRow, childRow } = resolvedTarget

    if (!childRow || isParentRow(currentCellData.row)) {
      ElMessage.warning("请粘贴到子行单元格")
      closeMenu()
      return
    }

    if (!validateRowOperable(childRow)) {
      closeMenu()
      return
    }

    if (copiedContextField !== colProperty) {
      ElMessage.warning("只能粘贴到同类型的单元格")
      closeMenu()
      return
    }

    const pasteSourceValue = getCopiedFieldValueForChild(
      copiedContextRow.value,
      colProperty,
      childRow,
      parentRow,
    )
    const pastedValue = applyContextPasteFieldValue(
      childRow,
      colProperty,
      pasteSourceValue,
    )
    if (FAMILY_SYNC_FIELDS.includes(colProperty)) {
      if (colProperty === "baseMaterial") {
        refreshParentBaseMaterialAggregate(parentRow)
      } else {
        syncNodeFamilyFields(childRow)
      }
    }

    if (colProperty === "baseMaterial") {
      selectBaseMaterial.value = pastedValue
    } else if (getOptionCellConfig(colProperty)) {
      getOptionCellConfig(colProperty).selectedRef.value = cloneCellValue(pastedValue)
    }

    currentCellData.cellValue = pastedValue
    ElMessage.success("粘贴成功")
  }

  closeMenu()
}

//表格列改变
const handleCellUpdate = (row, column, value) => { }

//表格排序
const handleSortChange = sortInfo => { }

//双击已选中编号去为确定
const handleTagDbClick = async tag => {
  if (!ensureNodeListEditable()) return

  const selectedParent = ensureSelectedParentRowForSidebarAction()
  if (!selectedParent) return
  const context = resolveHfNoEditContext(selectedParent)
  if (!context) {
    ElMessage.warning("请先选择数据")
    return
  }
  const { index, name, row } = context

  const currentTags = uniqTags(parseHfTags(row.hfNo))
  if (!currentTags.includes(tag)) return
  const nextTags = currentTags.filter(val => val !== tag)
  const currentChildren = Array.isArray(row.children) ? [...row.children] : []
  const nextChildren = currentChildren.filter(
    child => String(child?.hfNo ?? "").trim() !== String(tag).trim(),
  )
  const deleteRows = collectRemovedChildDeleteData(currentChildren, [tag])
  if (!nextTags.length && isPersistedParentId(row.id)) {
    appendDeleteRequestItems(deleteRows, [row])
  }
  const deleteSuccess = await syncDeleteNodeRows(deleteRows)
  if (!deleteSuccess) {
    ElMessage.error("删除接口同步失败")
    return
  }

  removeCodesFromUnTags(nextTags)
  restoreCodesToUnTags([tag])

  if (!nextTags.length) {
    tableData.value.splice(index, 1)
    recalcOutlineNos()
    editRowType.value = {
      ...editRowType.value,
      index: -1,
      childId: "",
    }
    clearHfNoDrafts()
    return
  }

  const formattedHfNo = formatHfNoFromExpandedTags(nextTags)
  setHfNoDrafts(formattedHfNo, { updateTags: true })
  tableData.value[index][name] = formattedHfNo
  if (currentChildren.length) {
    tableData.value[index].children = nextChildren.length ? nextChildren : null
  } else if (nextTags.length) {
    splitParentToChildren(index, name, nextTags)
  } else {
    tableData.value[index].children = null
  }
  markParentHfChanged(tableData.value[index], true)
}

//双击未确定添加到编号内从未确定删除本数据
const handleDoubleClick = row => {
  if (!ensureNodeListEditable()) return

  const selectedParent = ensureSelectedParentRowForSidebarAction()
  if (!selectedParent) return
  const tagName = String(row?.hfNo ?? row?.name ?? row ?? "").trim()
  if (!tagName) return

  const context = resolveHfNoEditContext(selectedParent)
  if (!context) {
    ElMessage.warning("请先选择数据")
    return
  }
  const { index, name } = context

  if (!selectTags.value.includes(tagName)) {
    selectTags.value.push(tagName)
  }
  removeCodesFromUnTags([tagName])

  const formattedHfNo = formatHfNoFromExpandedTags(selectTags.value)
  tableData.value[index][name] = formattedHfNo
  setHfNoDrafts(formattedHfNo, { updateTags: true })
  splitParentToChildren(index, name, selectTags.value)
  markParentHfChanged(tableData.value[index], true)
}

const handleDeleteUndetermined = async row => {
  const hfNo = String(row?.hfNo ?? row?.name ?? "").trim()
  if (!hfNo) {
    ElMessage.warning("接头编号不能为空")
    return
  }

  try {
    await ElMessageBox.confirm(`确认删除待选接头编号 ${hfNo} ？`, "提示", {
      type: "warning",
      confirmButtonText: "删除",
      cancelButtonText: "取消",
    })
  } catch {
    return
  }

  try {
    await GYHJXM013_G37_post({
      LH: LH.value || "",
      hfNo,
    })
    consumedUnTagMap.delete(hfNo)
    unTags.value = unTags.value
      .map(group => ({
        ...group,
        codeArr: (group.codeArr || []).filter(item => getUnTagCodeName(item) !== hfNo),
      }))
      .filter(group => (group.codeArr || []).length > 0)
    ElMessage.success("删除成功")
  } catch (error) {
    console.error("删除待选接头编号失败:", error)
  }
}

// 获取接头编号未确定项
async function getUnTags() {
  const { data } = await getHfNoUnTags({
    LH: LH.value,
  })
  unTags.value = Array.isArray(data) ? data : []
}

//#region 表格crud
//-------------------------header操作方法-------------------------/
//新增空行数据
const createEmptyParentRow = () => ({
  id: `new_${Date.now()}_${Math.random().toString(16).slice(2, 8)}`,
  __rowUid: `row_${Date.now()}_${Math.random().toString(16).slice(2, 8)}`,
  __isParentRow: true,
  __isTempRow: true,
  __hfChanged: false,
  gNo: "*",
  hfNo: "",
  baseMaterial: [],
  weldProcess: [],
  hcMaterial: [],
  wpsNo: "",
  pqrNo: "",
  recWpq: [],
  ndtReq: [],
  __originFields: {
    baseMaterial: [],
    weldProcess: [],
    hcMaterial: [],
    recWpq: [],
    ndtReq: [],
  },
  revStatus: "",
  deStatus: "",
  NCR_MARK: "",
  editField: "",
  __outlineNo: "*",
})

// 设置临时行（新建行）的标记，并重新计算序号
const promoteTempRow = row => {
  if (!row?.__isTempRow) return
  // if (true) {
  //   row.gNo = "*"
  //   row.__outlineNo = "*"
  //   return
  // } else {
  row.__isTempRow = false
  recalcOutlineNos()
  // }
}

const activateInsertedRow = async (row, index) => {
  isActivatingInsertedRow.value = true
  try {
    selectBaseMaterial.value = []
    selectHcMaterial.value = []
    selectNdtReq.value = []
    selectChildRow.value = []
    await tableEdit("hfNo", row, index)
    selectRow.value = [row]
    setActiveRow(row)
    await nextTick()
    customTableRef.value?.clearSelection?.()
    customTableRef.value?.toggleRowSelection?.(row, true)
    customTableRef.value?.setCurrentRow?.(row)
    customTableRef.value?.getTableRef?.()?.doLayout?.()
    await nextTick()
  } finally {
    isActivatingInsertedRow.value = false
  }
}

const addTableList = () => {
  if (!ensureNodeListEditable()) return

  const newRow = createEmptyParentRow()
  tableData.value.push(newRow)
  activateInsertedRow(newRow, tableData.value.length - 1)
}

// 在当前激活行下方新增行；复选框仅用于状态流转/删除，不参与新增定位。
const addTableListBelowSelected = async () => {
  if (!ensureNodeListEditable()) return

  const activeRow = findRowByActiveKey()
  const activeParentRow =
    activeRow && (isParentRow(activeRow) ? activeRow : findParentRowByChild(activeRow))
  const selectedIndex = tableData.value.findIndex(
    item => item === activeParentRow || String(item?.id) === String(activeParentRow?.id),
  )
  const insertIndex = selectedIndex === -1 ? tableData.value.length : selectedIndex + 1
  const newRow = createEmptyParentRow()
  tableData.value.splice(insertIndex, 0, newRow)
  await activateInsertedRow(newRow, insertIndex)
}

const getSelectedNodeRows = () => {
  let selectedParents = Array.isArray(selectRow.value)
    ? selectRow.value.filter(item => item && isParentRow(item))
    : []
  const selectedChildrenFromRow = Array.isArray(selectRow.value)
    ? selectRow.value.filter(item => item && !isParentRow(item))
    : []
  const selectedChildren = Array.isArray(selectChildRow.value)
    ? selectChildRow.value.filter(item => item && !isParentRow(item))
    : []

  if (selectedParents.length) {
    return {
      parentRows: [...new Set(selectedParents)],
      childRows: [...new Set(selectedChildrenFromRow)],
    }
  }

  const mergedChildren = [...new Set([...selectedChildrenFromRow, ...selectedChildren])]

  if (mergedChildren.length) {
    const selectedChildIds = new Set(mergedChildren.map(item => String(item?.id ?? "")))
    selectedParents = selectedParents.filter(
      parentRow =>
        !Array.isArray(parentRow?.children) ||
        !parentRow.children.some(child => selectedChildIds.has(String(child?.id ?? ""))),
    )
  }

  return {
    parentRows: [...new Set(selectedParents)],
    childRows: [...new Set(mergedChildren)],
  }
}

//删除
const deleteRow = async () => {
  if (!ensureNodeListEditable()) return

  const { parentRows, childRows } = getSelectedNodeRows()
  if (!parentRows.length && !childRows.length) {
    return ElMessage.warning("无选中数据")
  }
  console.log("删除选中的子行数据", childRows)

  const getDeleteKey = row => row?.id ?? row?.gNo ?? row?.gNo
  const isReviewedOrApprovedDeleteRow = row => {
    const suffix = String(normalizeRevStatusForRequest(row?.revStatus)).trim().slice(-1)
    return ["3", "4"].includes(suffix)
  }
  const deleteParentKeys = new Set(parentRows.map(item => getDeleteKey(item)))
  const deleteChildKeys = new Set(childRows.map(item => getDeleteKey(item)))
  const emptiedParentKeys = new Set()
  const affectedParentKeys = new Set([
    ...parentRows.map(item => getDeleteKey(item)),
    ...tableData.value
      .filter(
        item =>
          Array.isArray(item.children) &&
          item.children.some(child => deleteChildKeys.has(getDeleteKey(child))),
      )
      .map(item => getDeleteKey(item)),
  ])
  const currentEditRow = tableData.value[editRowType.value.index]
  const currentEditRowKey = currentEditRow ? getDeleteKey(currentEditRow) : null
  const currentEditField = editRowType.value.name
  const deleteTargetRows = [
    ...parentRows.flatMap(parentRow =>
      Array.isArray(parentRow?.children) ? parentRow.children : [parentRow],
    ),
    ...childRows,
  ]
  const issuedDeleteRows = deleteTargetRows.filter(isRowIssued)
  if (issuedDeleteRows.length) {
    return ElMessage.warning("已下发数据不能删除")
  }
  const hasReviewedOrApprovedRows = deleteTargetRows.some(isReviewedOrApprovedDeleteRow)
  const confirmMessage = hasReviewedOrApprovedRows
    ? "当前所选行中存在已审核/已批准的接头，确认删除吗"
    : "确认删除选中数据？"

  try {
    await ElMessageBox.confirm(confirmMessage, "删除确认", {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning",
    })
  } catch (error) {
    return
  }

  const applyDeleteRowsToTable = async () => {
    tableData.value = tableData.value
      .filter(item => isParentRow(item))
      .filter(item => !deleteParentKeys.has(getDeleteKey(item)))
      .map(item => {
        if (!Array.isArray(item.children) || item.children.length === 0) {
          return item
        }

        const nextChildren = item.children.filter(
          child => !deleteChildKeys.has(getDeleteKey(child)),
        )

        const hadChildrenRemoved = nextChildren.length !== item.children.length

        if (!hadChildrenRemoved) {
          return item
        }

        if (!nextChildren.length) {
          emptiedParentKeys.add(getDeleteKey(item))
          return null
        }

        const removedHfNos = new Set(
          item.children
            .filter(child => deleteChildKeys.has(getDeleteKey(child)))
            .map(child => String(child?.hfNo ?? "").trim())
            .filter(Boolean),
        )
        const remainingTags = uniqTags(parseHfTags(item.hfNo)).filter(
          tag => !removedHfNos.has(String(tag).trim()),
        )

        return {
          ...item,
          hfNo: formatHfNoFromExpandedTags(remainingTags),
          children: nextChildren.length ? nextChildren : null,
        }
      })
      .filter(Boolean)

    tableData.value.forEach(item => {
      if (affectedParentKeys.has(getDeleteKey(item))) {
        markParentHfChanged(item, true)
      }
    })
    selectRow.value = []
    selectChildRow.value = []
    resetChildSelectionGuard()
    setActiveRow(null)
    await nextTick()
    customTableRef.value?.clearSelection?.()
    recalcOutlineNos()

    if (currentEditField === "hfNo" && currentEditRowKey) {
      if (
        deleteParentKeys.has(currentEditRowKey) ||
        emptiedParentKeys.has(currentEditRowKey)
      ) {
        clearHfNoDrafts()
        editRowType.value = {
          ...editRowType.value,
          index: -1,
          childId: "",
        }
      } else {
        const nextIndex = tableData.value.findIndex(
          item => getDeleteKey(item) === currentEditRowKey,
        )

        if (nextIndex > -1 && affectedParentKeys.has(currentEditRowKey)) {
          const nextRow = tableData.value[nextIndex]

          editRowType.value = {
            ...editRowType.value,
            index: nextIndex,
            childId: "",
          }
          setHfNoDrafts(nextRow?.hfNo ?? "", { updateTags: true })
        }
      }
    } else {
      clearHandlerData()
    }

    await getUnTags()
  }

  const deleteRequestRows = appendDeleteRequestItems(
    [],
    collectDeleteApiRowsFromSelection(parentRows, childRows),
  )

  if (!deleteRequestRows.length) {
    await applyDeleteRowsToTable()
    ElMessage.success("删除成功")
    return
  }

  try {
    const res = await deleteNodeRows({
      userId: String(userStore.id ?? "").trim(),
      LH: LH.value,
      data: deleteRequestRows,
    })

    if (res?.code !== 200) {
      ElMessage.error(res?.msg || "删除失败")
      return
    }

    await applyDeleteRowsToTable()
    ElMessage.success("删除成功")
  } catch (error) {
    ElMessage.error("删除失败")
  }
}

// 重置数据
function clearHandlerData() {
  hideLeftPanel()
  setActiveRow(null)
  clearHfNoDrafts()
  clearBaseMaterialDrafts()
  clearHcMaterialDrafts()
  clearWeldProcessDrafts()
  hjactive.value = []
  selectBaseMaterial.value = []
  selectHcMaterial.value = []
  selectNdtReq.value = []
  selectRow.value = []
  selectChildRow.value = []
  resetChildSelectionGuard()
  customTableRef.value?.clearSelection?.()
  // unTags.value = [];
  editRowType.value = {
    name: "",
    index: -1,
    childId: "",
  }
  tableData.value.forEach(item => {
    // 重置选中框
    item.editField = ""
    // 重置G行背景色
    item.__hfChanged = false
  })
}

const SEARCHABLE_FIELDS = [
  "hfNo",
  "baseMaterial",
  "weldProcess",
  "hcMaterial",
  "wpsNo",
  // "pqrNo",
  "recWpq",
  "ndtReq",
]
const REQUIRED_LOCAL_ROW_FIELDS = [
  { field: "hfNo", label: "接头编号" },
  { field: "baseMaterial", label: "母材" },
  { field: "weldProcess", label: "焊接方法" },
  { field: "hcMaterial", label: "焊接材料" },
  { field: "wpsNo", label: "工艺规程" },
  // { field: "pqrNo", label: "工艺评定" },
  { field: "recWpq", label: "推荐焊工资格" },
  { field: "ndtReq", label: "无损检测要求" },
]

function getSearchableFieldText(value) {
  if (Array.isArray(value)) {
    return value.join(",")
  }
  return String(value ?? "")
}

function matchesNodeSearch(row, keyword) {
  const normalizedKeyword = String(keyword ?? "")
    .trim()
    .toLowerCase()
  if (!normalizedKeyword) return true

  return SEARCHABLE_FIELDS.some(field =>
    getSearchableFieldText(row?.[field]).toLowerCase().includes(normalizedKeyword),
  )
}

// 规范化接口父子行数据，保证无损检测要求初次加载时按固定顺序展示。
function normalizeNodeListRow(item = {}) {
  const parentBaseMaterial = normalizeBaseMaterialFieldValue(item?.baseMaterial)

  const children = Array.isArray(item?.children)
    ? item.children.map(child => {
      const childBaseMaterial = normalizeBaseMaterialFieldValue(child?.baseMaterial)

      return {
        ...child,
        baseMaterial: childBaseMaterial,
        weldProcess: normalizeArrayFieldValue(child?.weldProcess),
        hcMaterial: normalizeArrayFieldValue(child?.hcMaterial),
        ndtReq: normalizeNdtReqValue(child?.ndtReq),
        recWpq: normalizeRecWpqValue(child?.recWpq),
        __originFields: buildRowFieldSnapshot({
          ...child,
          baseMaterial: childBaseMaterial,
        }),
      }
    })
    : item.children

  const aggregatedBaseMaterial = Array.isArray(children) && children.length
    ? aggregateParentBaseMaterialFromChildren(children)
    : ""

  return {
    ...item,
    baseMaterial: aggregatedBaseMaterial
      ? [aggregatedBaseMaterial]
      : parentBaseMaterial,
    weldProcess: normalizeArrayFieldValue(item?.weldProcess),
    hcMaterial: normalizeArrayFieldValue(item?.hcMaterial),
    ndtReq: normalizeNdtReqValue(item?.ndtReq),
    recWpq: normalizeRecWpqValue(item?.recWpq),
    __originFields: buildRowFieldSnapshot(item),
    children,
    __hfChanged: Boolean(item?.hfChanged),
  }
}

// 判断接口返回行与当前页面行是否为同一条数据。
function isSameNodeListRow(targetRow, sourceRow) {
  const targetId = String(targetRow?.id ?? "").trim()
  const sourceId = String(sourceRow?.id ?? "").trim()
  const targetLH = String(targetRow?.LH ?? "").trim()
  const sourceLH = String(sourceRow?.LH ?? "").trim()
  const targetHfNo = String(targetRow?.hfNo ?? "").trim()
  const sourceHfNo = String(sourceRow?.hfNo ?? "").trim()
  const isSameLH = !targetLH || !sourceLH || targetLH === sourceLH

  return Boolean(
    (targetId && sourceId && targetId === sourceId) ||
    (isSameLH && targetHfNo && sourceHfNo && targetHfNo === sourceHfNo),
  )
}

// 将保存成功返回字段同步到页面。
function applySaveOkDataUpdates(okData = []) {
  if (!Array.isArray(okData) || !okData.length) return

  okData.forEach(item => {
    const payloadHfNo = String(item?.hfNo ?? "").trim()
    if (!payloadHfNo || !Object.prototype.hasOwnProperty.call(item, "revStatus")) {
      return
    }

    for (const parentRow of tableData.value || []) {
      const childRows = Array.isArray(parentRow?.children) ? parentRow.children : []
      const targetChildRow = childRows.find(
        child => String(child?.hfNo ?? "").trim() === payloadHfNo,
      )
      if (targetChildRow) {
        targetChildRow.revStatus = item.revStatus
        return
      }

      if (String(parentRow?.hfNo ?? "").trim() === payloadHfNo) {
        parentRow.revStatus = item.revStatus
        return
      }
    }
  })
}

// 将保存校验失败返回的整行数据覆盖到页面。
function applySaveCkNgDataUpdates(ckNgData = []) {
  if (!Array.isArray(ckNgData) || !ckNgData.length) return

  ckNgData.forEach(item => {
    const normalizedItem = normalizeNodeListRow(item)

    for (const parentRow of tableData.value || []) {
      if (isSameNodeListRow(parentRow, normalizedItem)) {
        Object.assign(parentRow, normalizedItem)
        return
      }

      const childRows = Array.isArray(parentRow?.children) ? parentRow.children : []
      const targetChildRow = childRows.find(child =>
        isSameNodeListRow(child, normalizedItem),
      )
      if (!targetChildRow) continue

      Object.assign(targetChildRow, normalizedItem)
      return
    }
  })
}

function filterNodeListBySearch(rows = [], searchValue = "") {
  const keyword = String(searchValue ?? "").trim()
  if (!keyword) {
    return rows
  }

  return rows.reduce((result, item) => {
    const parentMatched = matchesNodeSearch(item, keyword)
    const children = Array.isArray(item?.children) ? item.children : []
    const matchedChildren = children.filter(child => matchesNodeSearch(child, keyword))

    if (!parentMatched && !matchedChildren.length) {
      return result
    }

    result.push({
      ...item,
      children: parentMatched
        ? item.children
        : matchedChildren.length
          ? matchedChildren
          : null,
    })
    return result
  }, [])
}

function isFieldEmptyValue(value) {
  if (Array.isArray(value)) {
    return value.length === 0
  }
  return !String(value ?? "").trim()
}

function getRowsMissingRequiredFields(rows = null) {
  const invalidRows = []

  const collectMissingFields = row => {
    if (!row) return
    const missingFields = REQUIRED_LOCAL_ROW_FIELDS.filter(({ field }) =>
      isFieldEmptyValue(row?.[field]),
    )
    if (missingFields.length) {
      invalidRows.push({
        row,
        missingFields,
      })
    }
  }

  if (Array.isArray(rows)) {
    rows.forEach(row => {
      collectMissingFields(row)
    })
    return invalidRows
  }

  tableData.value.forEach(parentRow => {
    collectMissingFields(parentRow)

    const children = Array.isArray(parentRow?.children) ? parentRow.children : []
    children.forEach(childRow => {
      collectMissingFields(childRow)
    })
  })

  return invalidRows
}

function validateLocalRowsBeforeApi(actionText = "提交", rows = null) {
  const invalidRows = getRowsMissingRequiredFields(rows)
  console.log(invalidRows, "invalidRows")

  if (!invalidRows.length) {
    return true
  }

  // const firstInvalid = invalidRows[0];
  // const rowText =
  //   String(firstInvalid?.row?.hfNo ?? "").trim() ||
  //   String(firstInvalid?.row?.gNo ?? "").trim() ||
  //   "新增行";
  // const fieldText = firstInvalid.missingFields
  //   .map((item) => item.label)
  //   .join("、");
  // ElMessage.warning(`${rowText}的${fieldText}不能为空，无法${actionText}`);
  ElMessage.warning(`单元行数据存在未填写项，无法${actionText}`)
  return false
}

async function getList(searchValue = "") {
  const { data } = await getNodeList({
    LH: LH.value,
  })
  const nextRows = filterNodeListBySearch(
    Array.isArray(data) ? data : [],
    searchValue || props.currentSearchText,
  )
  tableData.value = nextRows.map(item => normalizeNodeListRow(item))
  await nextTick()
  recalcOutlineNos()
  clearHandlerData()
}

// 刷新节点清单主表和未确定接头编号列表，供父级刷新按钮统一调用。
async function refreshNodeList(searchValue = "") {
  hideLeftPanel()
  await getList(searchValue)
  await getUnTags()
}

// 定额计算保存成功后刷新接头列表，并恢复当前高亮行。
async function refreshJointListAfterQuota() {
  const activeKeySnapshot = activeRowKey.value
  await getList()
  await restoreActiveRow(activeKeySnapshot)
}

const buildSaveTableData = (rows = []) =>
  JSON.parse(JSON.stringify(rows)).map(row => {
    if (isNewParentRowId(row.id)) {
      row.id = ""
    }
    row.revStatus = normalizeRevStatusForRequest(row.revStatus)

    delete row.__isLocalHfCreated
    delete row.__isTempRow

    if (Array.isArray(row.children) && row.children.length) {
      row.children = row.children.map(child => {
        if (isNewChildRowId(child.id)) {
          child.id = ""
        }
        child.revStatus = normalizeRevStatusForRequest(child.revStatus)
        delete child.__isLocalHfCreated
        delete child.__isTempRow
        return child
      })
    }

    return row
  })

// 解析保存接口返回，并按状态同步页面与提示信息。
async function handleSaveResponse(res, actionText, showSuccessMessage) {
  const responseData = res?.data ?? {}
  const resultData = responseData?.data ?? responseData
  const result = String(resultData?.result ?? "")
    .trim()
    .toUpperCase()
  const okData = Array.isArray(resultData?.okData) ? resultData.okData : []
  // const ckNgData = Array.isArray(resultData?.ckNgData) ? resultData.ckNgData : []
  const tipMessage =
    resultData?.msg || responseData?.msg || res?.msg || `${actionText}失败`

  if (result === "CKNG") {
    // 保存校验失败时不使用接口返回的ckNgData覆盖页面，直接重新拉取列表保持服务端最新状态。
    await getList()
    ElMessage.warning(tipMessage)
    return false
  }

  if (result === "OK") {
    markSavedRowsFromOkData(okData)
    applySaveOkDataUpdates(okData)
    clearLocalCreatedFlags(tableData.value)
    await restoreActiveRow(activeRowKey.value)
    if (showSuccessMessage) {
      ElMessage.success(responseData?.msg || `${actionText}成功`)
    }
    return true
  }

  applySaveOkDataUpdates(okData)
  await restoreActiveRow(activeRowKey.value)

  ElMessage.error(tipMessage)
  return false
}

const persistNodeListBeforeAction = async ({
  actionText = "保存",
  showSuccessMessage = true,
  validateLocalRows = true,
  validateRows = null,
  validationActionText = actionText,
} = {}) => {
  if (
    validateLocalRows &&
    !validateLocalRowsBeforeApi(validationActionText, validateRows)
  ) {
    return false
  }

  try {
    if (!(await flushActiveEditorToTableData())) return false
    const payload = {
      userId: String(userStore.id ?? "").trim(),
      LH: LH.value,
      tableData: buildSaveTableData(tableData.value),
    }
    const res = await saveNodeList(payload)

    if (res?.code !== 200) {
      const responseData = res?.data ?? {}
      ElMessage.error(res?.msg || responseData?.msg || `${actionText}失败`)
      return false
    }

    return await handleSaveResponse(res, actionText, showSuccessMessage)
  } catch (error) {
    ElMessage.error(`${actionText}失败`)
    return false
  }
}

// 保存
const saveData = async ({ emitSaved = true } = {}) => {
  if (!ensureNodeListEditable()) return false

  const selectionSnapshot = getSelectionRestoreSnapshot()
  const saved = await persistNodeListBeforeAction({
    actionText: "保存",
    showSuccessMessage: true,
    validateLocalRows: false,
  })
  if (!saved) {
    return false
  }
  clearHandlerData()
  // 保存只清编辑态，不丢复选框状态，避免视觉勾选与后续提交读取的数据不一致。
  await restoreSelectionFromSnapshot(selectionSnapshot)
  if (selectionSnapshot.activeHfNo) {
    const activeRows = getNodeRowsByHfNos([selectionSnapshot.activeHfNo])
    if (activeRows[0]) {
      setActiveRow(activeRows[0])
    }
  }
  getUnTags()
  if (emitSaved) {
    emits("nodeListSaved")
  }
  return true
  // to-do 取用接口返回数据，okData和ckNgData
  // tableData.value = tableData.value.map(item => {

  // })
  // setLineVersionStatus('save');
}

function normalizeWeldProcessFieldValue(value) {
  if (Array.isArray(value)) {
    return value
      .flatMap(item => normalizeWeldProcessFieldValue(item))
      .map(item => String(item ?? "").trim())
      .filter(Boolean)
  }

  if (typeof value === "string") {
    return value
      .split(/[,，+]/)
      .map(item => item.trim())
      .filter(Boolean)
  }

  if (value === null || value === undefined || value === "") {
    return []
  }

  return [String(value).trim()].filter(Boolean)
}

function resolveWpsApplyParentRow(row) {
  if (!row) return null
  if (isParentRow(row)) return getParentRowFromTable(row) || row
  return findParentRowByChild(row) || row
}

function getWpsApplyFamilyRows(row) {
  const parentRow = resolveWpsApplyParentRow(row)
  if (!parentRow) return []

  if (isParentRow(parentRow) && Array.isArray(parentRow.children) && parentRow.children.length) {
    return [parentRow, ...parentRow.children]
  }

  return [parentRow]
}

function applyWpsRowToNodeRow(row, wpsRow, wpsNo) {
  const nextWeldProcess = normalizeWeldProcessFieldValue(wpsRow?.weldProcess)
  const nextHcMaterial = normalizeArrayFieldValue(wpsRow?.hcMaterial)
  const nextPqrNo = String(wpsRow?.pqrNo ?? "").trim()
  const nextWpsNo = String(wpsNo ?? "").trim()
  const nextImageUrl = String(wpsRow?.imageUrl ?? "").trim()
  const nextBaseMaterial = normalizeBaseMaterialFieldValue(wpsRow?.baseMaterial)

  const payload = {
    weldProcess: nextWeldProcess,
    hcMaterial: nextHcMaterial,
    pqrNo: nextPqrNo,
    wpsNo: nextWpsNo,
    imageUrl: nextImageUrl,
  }

  const familyRows = getWpsApplyFamilyRows(row)
  if (!familyRows.length) return

  const parentRow = resolveWpsApplyParentRow(row)
  if (parentRow) {
    parentRow.baseMaterial = nextBaseMaterial
  }

  familyRows.forEach(member => {
    member.weldProcess = cloneSnapshotValue(payload.weldProcess)
    member.hcMaterial = cloneSnapshotValue(payload.hcMaterial)
    member.pqrNo = payload.pqrNo
    member.wpsNo = payload.wpsNo
    member.imageUrl = payload.imageUrl
  })

  if (parentRow && isParentRow(parentRow)) {
    refreshParentBaseMaterialAggregate(parentRow)
  }
}

// 填充选中的WPS行数据到当前行及其子行
const fillSelectedWpsToJoint = async ({ rowId, targetRow, wpsRow, wpsNo }) => {
  if (!ensureNodeListEditable()) return false

  const targetId = rowId ?? targetRow?.id
  const nextWpsNo = String(wpsNo ?? "").trim()
  const nextWpsRow = wpsRow ? { ...wpsRow } : null
  console.log("to-do", wpsRow, "wpsRow选择项数据,带入表格中覆盖对应值******")

  if (!targetId || !nextWpsNo || !nextWpsRow) {
    ElMessage.warning("缺少wps行或WPS编号")
    return false
  }

  const row = findNodeRowById(targetId)
  if (!row) {
    ElMessage.warning("未找到对应接头编号行")
    return false
  }

  const parentRow = resolveWpsApplyParentRow(row)

  if (!validateWpsOperationRevStatus(parentRow || row, "增改")) {
    return false
  }

  const activeKeySnapshot = activeRowKey.value || getActiveRowKey(parentRow || row)

  applyWpsRowToNodeRow(row, nextWpsRow, nextWpsNo)
  await restoreActiveRow(activeKeySnapshot)
  // ElMessage.success("工艺规程已填入接头")
  const saved = await saveData({ emitSaved: false })
  return saved ? parentRow || row : false
}

// 清空当前行及其子行的工艺规程、工艺评定与预览图。
function clearNodeWpsField(row) {
  const familyRows = getWpsApplyFamilyRows(row)
  if (!familyRows.length) return

  familyRows.forEach(member => {
    member.wpsNo = ""
    member.pqrNo = ""
    member.imageUrl = ""
  })
}

// 删除当前接头上的工艺规程，并同步页面显示。
async function handleCloseWpsNo(row) {
  if (!ensureNodeListEditable()) return false

  const currentWpsNo = String(row?.wpsNo ?? "").trim()
  if (!currentWpsNo) {
    ElMessage.warning("当前工艺规程为空")
    return false
  }

  const rawRow = findNodeRowById(row?.id) || row
  const targetRow = resolveWpsApplyParentRow(rawRow) || rawRow
  if (!targetRow) {
    ElMessage.warning("未找到对应接头行")
    return false
  }

  if (!validateWpsOperationRevStatus(targetRow, "删除")) {
    return false
  }

  const activeKeySnapshot = activeRowKey.value || getActiveRowKey(targetRow)

  clearNodeWpsField(targetRow)
  syncNodeFamilyFields(targetRow)
  await restoreActiveRow(activeKeySnapshot)

  const saved = await saveData({ emitSaved: false })
  if (!saved) {
    ElMessage.error("工艺规程删除后保存失败")
    return false
  }

  ElMessage.success("工艺规程已删除")
  return true
}

// 组装版本状态流转接口请求体。
function buildVersionStatusRequestData(rows = []) {
  return {
    userId: String(userStore.id ?? "").trim(),
    reviewerId: "", // 待审核人ID 多选逗号隔开  当前版本为空
    LH: LH.value,
    data: rows.map(item => ({
      hfNo: String(item?.hfNo ?? "").trim(),
      revStatus: normalizeRevStatusForRequest(item?.revStatus),
    })),
  }
}

async function confirmReviewWpsUpgrade(message = "") {
  try {
    await ElMessageBox.confirm(
      message || "WPS 已升级，请确认是否继续审批",
      "审批确认",
      {
        confirmButtonText: "继续操作",
        cancelButtonText: "返回修改WPS",
        type: "warning",
        distinguishCancelAndClose: true,
      },
    )
    return true
  } catch {
    return false
  }
}

function extractWeldUpgradePrecheckPayload(res) {
  const payload = res?.data?.data ?? res?.data ?? {}
  const checkType = Number(payload?.type ?? payload?.data?.type ?? res?.type)

  return {
    checkType,
    msg: String(payload?.msg ?? payload?.data?.msg ?? "").trim(),
  }
}

async function confirmWeldUpgradePrecheck(requestData) {
  const res = await GYHJXM013_G36_post(requestData)
  if (res?.code != 200) {
    ElMessage.error(res?.msg || "升级前校验失败")
    return false
  }

  const { checkType, msg } = extractWeldUpgradePrecheckPayload(res)
  if (checkType === 1) {
    const confirmed = await weldUpgradeRef.value?.open?.(msg)
    return Boolean(confirmed)
  }

  return true
}

// 批准下发接口G06使用独立入参：只传LH和接头编号数组。
function buildApproveVersionStatusRequestData(rows = []) {
  return {
    LH: LH.value,
    reviewerId: "", // 待审核人ID 多选逗号隔开  当前版本为空
    data: rows.map(item => String(item?.hfNo ?? "").trim()).filter(Boolean),
  }
}

const fillSelectedQualificationsToJoint = async ({ targetRow, qualificationItem }) => {
  if (!ensureNodeListEditable()) return false

  const nextItem = String(qualificationItem ?? "").trim()

  if (!nextItem) {
    ElMessage.warning("缺少资质项")
    return false
  }

  const row = findNodeRowById(targetRow?.id)
  if (!row) {
    ElMessage.warning("未找到对应接头行")
    return false
  }

  const parentRow = resolveWpsApplyParentRow(row) || getRightPanelFieldRow(row) || row
  if (!validateRecWpqOperationRevStatus(parentRow)) {
    return false
  }

  const nextRecWpq = [...new Set([...normalizeRecWpqValue(row.recWpq), nextItem])]
  const activeKeySnapshot = activeRowKey.value || getActiveRowKey(row)

  // 资质选择参考WPS填入接头：只更新前端当前行，保存时再统一提交。
  row.recWpq = nextRecWpq
  syncNodeFamilyFields(row)
  await restoreActiveRow(activeKeySnapshot)
  ElMessage.success("推荐焊工资格已填入接头")
  return true
}

const removeSelectedQualificationFromJoint = async ({ targetRow, qualificationItem }) => {
  if (!ensureNodeListEditable()) return false

  const removeItem = String(qualificationItem ?? "").trim()

  if (!removeItem) {
    ElMessage.warning("缺少资质项")
    return false
  }

  const row = findNodeRowById(targetRow?.id)
  if (!row) {
    ElMessage.warning("未找到对应接头行")
    return false
  }

  const parentRow = resolveWpsApplyParentRow(row) || getRightPanelFieldRow(row) || row
  if (!validateRecWpqOperationRevStatus(parentRow)) {
    return false
  }

  const nextRecWpq = normalizeRecWpqValue(row.recWpq).filter(item => item !== removeItem)
  const activeKeySnapshot = activeRowKey.value || getActiveRowKey(row)

  // 取消选择同样只更新前端当前行，避免选择按钮触发G09接口。
  row.recWpq = nextRecWpq
  syncNodeFamilyFields(row)
  await restoreActiveRow(activeKeySnapshot)
  ElMessage.success("推荐焊工资格已移除")
  return true
}

// 定额计算的结果保存到页面：只更新当前行及其子行的定额状态显示
const saveQuotaResultToJoint = async ({ targetRow, deStatus }) => {
  if (!ensureNodeListEditable()) return false

  const targetId = targetRow?.id
  const nextStatus = String(deStatus ?? "1").trim()

  if (!targetId) {
    ElMessage.warning("缺少接头行")
    return false
  }

  const row = findNodeRowById(targetId)
  if (!row) {
    ElMessage.warning("未找到对应接头行")
    return false
  }

  row.deStatus = nextStatus
  if (Array.isArray(row.children) && row.children.length) {
    row.children.forEach(child => {
      child.deStatus = nextStatus
    })
  }

  await restoreActiveRow(activeRowKey.value || getActiveRowKey(row))
  ElMessage.success("定额状态已更新")
  return true
}

// 汇总版本流转目标行：父行会展开成子行，直接勾选子行只处理勾选子行。
const getSelectedRowsForVersionAction = () => {
  let { parentRows, childRows } = getSelectedNodeRows()

  if (!parentRows.length && !childRows.length) {
    const activeRow = findRowByActiveKey()
    if (activeRow && isParentRow(activeRow)) {
      parentRows = [activeRow]
    } else if (activeRow && !isParentRow(activeRow)) {
      childRows = [activeRow]
    }
  }

  const restrictParentChildrenByChildStatus =
    childRows.length > 0 && Boolean(childSelectionRevStatusKey.value)
  const parentChildRows = parentRows.flatMap(parentRow => {
    const children = Array.isArray(parentRow?.children) ? parentRow.children : []
    if (!restrictParentChildrenByChildStatus) {
      return children
    }
    return children.filter(
      child => getRevStatusSelectionGroupKey(child) === childSelectionRevStatusKey.value,
    )
  })

  return {
    parentRows: [...new Set(parentRows)],
    childRows: [...new Set(childRows)],
    targetChildRows: [...new Set([...parentChildRows, ...childRows])],
  }
}

const getChildRowIdentity = row => ({
  id: String(row?.id ?? "").trim(),
  hfNo: String(row?.hfNo ?? "").trim(),
})

const isSameChildRow = (localRow, payloadRow) => {
  const localIdentity = getChildRowIdentity(localRow)
  const payloadIdentity = getChildRowIdentity(payloadRow)

  return Boolean(
    (localIdentity.id && payloadIdentity.id && localIdentity.id === payloadIdentity.id) ||
    (localIdentity.hfNo &&
      payloadIdentity.hfNo &&
      localIdentity.hfNo === payloadIdentity.hfNo),
  )
}

// 批准下发成功后，将末位 3 推进到 4（下发）。
function getNextRevStatusAfterApprove(revStatus = "") {
  const normalized = normalizeRevStatusForRequest(revStatus)
  if (!normalized) return "0.4"

  const lastDigit = normalized.slice(-1)
  if (lastDigit === "3") {
    return `${normalized.slice(0, -1)}4`
  }
  return normalized
}

function findLocalNodeRowByHfNo(hfNo = "") {
  const targetHfNo = String(hfNo ?? "").trim()
  if (!targetHfNo) return null

  for (const parentRow of tableData.value || []) {
    if (String(parentRow?.hfNo ?? "").trim() === targetHfNo) {
      return { row: parentRow, parentRow, isParent: true }
    }

    const childRows = Array.isArray(parentRow?.children) ? parentRow.children : []
    const matchedChildRow = childRows.find(
      child => String(child?.hfNo ?? "").trim() === targetHfNo,
    )
    if (matchedChildRow) {
      return { row: matchedChildRow, parentRow, isParent: false }
    }
  }

  return null
}

function applyRevStatusToLocalRow(localRow, nextRevStatus = "") {
  if (!localRow) return

  const resolvedRevStatus =
    String(nextRevStatus ?? "").trim() ||
    getNextRevStatusAfterApprove(localRow?.revStatus)

  if (resolvedRevStatus) {
    localRow.revStatus = normalizeRevStatusForRequest(resolvedRevStatus)
  }
}

// 根据接口返回的版本状态更新页面对应行的版本状态显示。
const applyChildRevStatusUpdates = (rows = []) => {
  if (!Array.isArray(rows) || !rows.length) return

  rows.forEach(payloadRow => {
    if (!payloadRow || !Object.prototype.hasOwnProperty.call(payloadRow, "revStatus")) {
      return
    }

    const payloadHfNo = String(payloadRow?.hfNo ?? "").trim()

    for (const parentRow of tableData.value || []) {
      const childRows = Array.isArray(parentRow?.children) ? parentRow.children : []
      const matchedChildRow = childRows.find(child => {
        if (payloadHfNo) {
          return String(child?.hfNo ?? "").trim() === payloadHfNo
        }
        return isSameChildRow(child, payloadRow)
      })
      if (!matchedChildRow) continue

      matchedChildRow.revStatus = payloadRow.revStatus
      break
    }
  })
}

// 批准下发接口返回 originalHfNo；为空时按本次提交子行同步 revStatus。
const applyApproveRevStatusUpdates = (rows = [], submittedRows = []) => {
  const submittedHfNoSet = new Set(
    (Array.isArray(submittedRows) ? submittedRows : [])
      .map(item => String(item?.hfNo ?? "").trim())
      .filter(Boolean),
  )
  const updatedRowKeys = new Set()

  const markUpdated = localRow => {
    const rowKey = String(localRow?.id ?? localRow?.hfNo ?? "").trim()
    if (rowKey) {
      updatedRowKeys.add(rowKey)
    }
  }

  const updateMatchedRow = (localRow, nextRevStatus = "") => {
    applyRevStatusToLocalRow(localRow, nextRevStatus)
    markUpdated(localRow)
  }

  const updateParentSubmittedChildren = (parentRow, nextRevStatus = "") => {
    const childRows = Array.isArray(parentRow?.children) ? parentRow.children : []
    childRows.forEach(childRow => {
      const childHfNo = String(childRow?.hfNo ?? "").trim()
      if (!childHfNo) return
      if (submittedHfNoSet.size && !submittedHfNoSet.has(childHfNo)) return
      updateMatchedRow(childRow, nextRevStatus)
    })
  }

  const applyToSubmittedRows = (nextRevStatus = "") => {
    ;(Array.isArray(submittedRows) ? submittedRows : []).forEach(item => {
      const localRow = item?.row ?? findLocalNodeRowByHfNo(item?.hfNo)?.row
      if (!localRow) return

      const rowKey = String(localRow?.id ?? localRow?.hfNo ?? "").trim()
      if (updatedRowKeys.has(rowKey)) return

      updateMatchedRow(localRow, nextRevStatus)
    })
  }

  ;(Array.isArray(rows) ? rows : []).forEach(item => {
    const matchKeys = [
      String(item?.originalHfNo ?? "").trim(),
      String(item?.hfNo ?? "").trim(),
    ].filter(Boolean)
    const nextRevStatus = Object.prototype.hasOwnProperty.call(item, "revStatus")
      ? normalizeRevStatusForRequest(item.revStatus)
      : ""
    const shouldApplyToSubmitted =
      item?.success !== false && (nextRevStatus || !matchKeys.length)

    // G06 常见返回：originalHfNo 为 null，仅带 revStatus
    if (!matchKeys.length) {
      if (shouldApplyToSubmitted) {
        applyToSubmittedRows(nextRevStatus)
      }
      return
    }

    let matched = false
    for (const matchKey of matchKeys) {
      const localMatch = findLocalNodeRowByHfNo(matchKey)
      if (!localMatch?.row) continue

      if (localMatch.isParent) {
        updateParentSubmittedChildren(localMatch.parentRow, nextRevStatus)
      } else {
        updateMatchedRow(localMatch.row, nextRevStatus)
      }
      matched = true
      break
    }

    if (matched) return

    for (const parentRow of tableData.value || []) {
      const parentHfNo = String(parentRow?.hfNo ?? "").trim()
      if (!matchKeys.includes(parentHfNo)) continue

      updateParentSubmittedChildren(parentRow, nextRevStatus)
      break
    }
  })

  if (!updatedRowKeys.size && submittedRows.length) {
    applyToSubmittedRows("")
  }
}

function triggerTableDataRevision() {
  tableDataRevision.value += 1
}

function extractApproveResponsePayload(res) {
  const payload = res?.data ?? {}
  if (Array.isArray(payload)) {
    return { approveRows: payload, okData: [] }
  }

  const nestedData = payload?.data
  const okData = Array.isArray(payload?.okData)
    ? payload.okData
    : Array.isArray(nestedData?.okData)
      ? nestedData.okData
      : []

  const approveRows = Array.isArray(nestedData)
    ? nestedData
    : Array.isArray(payload?.rows)
      ? payload.rows
      : Array.isArray(payload?.list)
        ? payload.list
        : []

  return { approveRows, okData }
}

// 处理批准下发返回结构
async function handleApproveVersionStatusResponse(
  res,
  activeKeySnapshot,
  selectionKeysSnapshot,
  submittedRows = [],
) {
  const { approveRows, okData } = extractApproveResponsePayload(res)

  // 兼容 G05 同款 okData 返回
  applyChildRevStatusUpdates(okData)
  applyApproveRevStatusUpdates(approveRows, submittedRows)

  const resultMessages = approveRows
    .map(item => {
      const hfNo = String(item?.originalHfNo ?? item?.hfNo ?? "").trim()
      const message = String(item?.message ?? "").trim()
      if (hfNo && message) return `${hfNo}：${message}`
      return message || hfNo
    })
    .filter(Boolean)
  const failedMessages = resultMessages.filter(message => message.includes("失败"))

  triggerTableDataRevision()

  await restoreActiveRow(activeKeySnapshot)
  await restoreSelectionByKeys(selectionKeysSnapshot)

  if (failedMessages.length) {
    ElMessage.warning(failedMessages.slice(0, 3).join("；"))
    return true
  }

  if (resultMessages.length) {
    ElMessage.success(resultMessages.slice(0, 3).join("；"))
    return true
  }

  ElMessage.success(res?.msg || "批准下发成功")
  return true
}

// 修改版本状态，子行开放勾选框可以单独提交、审批...
// 所以会存在G行下的子级不同版本状态，前端操作按钮不能拦截判断版本状态
async function setLineVersionStatus(type) {
  if (!ensureNodeListEditable()) return false

  // submit时需为1或5
  // review时需为2
  // approve时需为3
  // reject时需为2、3
  // update时需为4，升级接口会把 Rev.X.Y 的 X 升到下一版
  // 若最后一位非数字或类型不匹配，返回false。
  const canOperateRevStatus = (revStatus = "") => {
    const lastDigit = String(normalizeRevStatusForRequest(revStatus))
      .trim()
      .slice(-1)
    if (!/\d/.test(lastDigit)) return false
    if (type === "submit") return ["1", "5"].includes(lastDigit)
    if (type === "review") return lastDigit === "2"
    if (type === "approve") return lastDigit === "3"
    if (type === "reject") return ["2", "3"].includes(lastDigit)
    if (type === "update") return lastDigit === "4"
    return false
  }

  const { parentRows: selectedParents, targetChildRows } =
    getSelectedRowsForVersionAction()
  if (!selectedParents.length && !targetChildRows.length) {
    ElMessage.warning("请先选择数据")
    return false
  }

  const parentRowsWithoutChildren = selectedParents.filter(
    parentRow => !Array.isArray(parentRow?.children) || !parentRow.children.length,
  )
  if (parentRowsWithoutChildren.length) {
    ElMessage.warning("当前选中的父行没有可修改的子行数据")
    return false
  }

  let uniqueTargetRows = [...new Set(targetChildRows)]
  console.log("目标行数据", uniqueTargetRows,type)

  if (type === "submit") {
    const missingWpsRow = uniqueTargetRows.find(childRow => {
      const wpsRow = getRightPanelFieldRow(childRow) || childRow
      return !hasWpsNoValue(wpsRow)
    })
    if (missingWpsRow) {
      ElMessage.warning(
        `${missingWpsRow.hfNo || "当前行"}未填写工艺规程，无法提交`,
      )
      return false
    }
  }

  if (type === "approve") {
    const parentChildren = selectedParents.flatMap(parentRow =>
      Array.isArray(parentRow?.children) ? parentRow.children : [],
    )
    uniqueTargetRows = [...new Set([...parentChildren, ...uniqueTargetRows])]

    const getApproveStatusSuffix = row =>
      String(normalizeRevStatusForRequest(row?.revStatus)).trim().slice(-1)
    const getApproveRowLabel = row => String(row?.hfNo ?? "").trim() || "未编号行"
    const joinApproveRowLabels = rows =>
      rows.map(row => getApproveRowLabel(row)).join("、")

    const approvableRows = uniqueTargetRows.filter(childRow =>
      canOperateRevStatus(childRow.revStatus),
    )
    const skippedRows = uniqueTargetRows.filter(
      childRow => !canOperateRevStatus(childRow.revStatus),
    )
    const unauditedRows = skippedRows.filter(
      row => getApproveStatusSuffix(row) !== "4",
    )
    const issuedRows = skippedRows.filter(row => getApproveStatusSuffix(row) === "4")
    const skipMessages = [
      unauditedRows.length
        ? `未审核无法下发：${joinApproveRowLabels(unauditedRows)}`
        : "",
      issuedRows.length
        ? `已下发无法再次下发：${joinApproveRowLabels(issuedRows)}`
        : "",
    ].filter(Boolean)
    const skipText = skipMessages.join("；")

    if (!approvableRows.length) {
      ElMessage.warning(skipText || "请选择版本状态为已审核的数据下发")
      return false
    }

    if (skippedRows.length) {
      try {
        await ElMessageBox.confirm(
          `${skipText}。是否仅下发版本状态为已审核的数据？`,
          "下发确认",
          {
            confirmButtonText: "是",
            cancelButtonText: "否",
            type: "warning",
          },
        )
      } catch {
        return false
      }
      uniqueTargetRows = approvableRows
    }
  }


  if (type === "refresh") {
    console.log("刷新11111111111111111111111", type)

  }





  // 升级必须在保存接口前校验末位为4，避免非批准状态数据触发无意义保存。
  if (type === "update") {
    const invalidChildRow = uniqueTargetRows.find(
      childRow => !canOperateRevStatus(childRow.revStatus),
    )
    if (invalidChildRow) {
      ElMessage.warning(`${invalidChildRow.hfNo || "S行"}当前版本状态不允许执行升级`)
      return false
    }
  }

  const changedRows = []
  uniqueTargetRows.forEach(childRow => {
    changedRows.push({
      row: childRow,
      id: childRow.id,
      hfNo: childRow.hfNo,
      revStatus: childRow.revStatus,
    })
  })
  if (!changedRows.length) {
    ElMessage.warning("当前选中数据没有可变更的版本状态")
    return false
  }

  const actionApiMap = {
    submit: submitNodeVersionStatus,
    review: reviewNodeVersionStatus,
    approve: approveNodeVersionStatus,
    reject: rejectNodeVersionStatus,
    update: upgradeNodeVersionStatus,
  }
  const actionTextMap = {
    submit: "提交",
    review: "审批",
    approve: "批准下发",
    reject: "驳回",
    update: "升级",
    delete: "删除",
  }
  const activeKeySnapshot = activeRowKey.value
  const selectionKeysSnapshot = getCurrentSelectionKeys()

  try {
    const actionApi = actionApiMap[type]
    if (!actionApi) {
      ElMessage.error("未找到对应的状态变更接口")
      return false
    }

    const requestData = buildVersionStatusRequestData(changedRows)
    if (type === "update") {
      const canContinue = await confirmWeldUpgradePrecheck(requestData)
      if (!canContinue) return false
    }

    const saveSuccess = await persistNodeListBeforeAction({
      actionText: "保存",
      showSuccessMessage: false,
      validateLocalRows: false,
      validateRows: uniqueTargetRows,
      validationActionText: actionTextMap[type] || "操作",
    })
    console.log("saveSuccess", saveSuccess)

    if (!saveSuccess) {
      return false
    }
    await restoreSelectionByKeys(selectionKeysSnapshot)

    console.log(actionApiMap, "???****", actionApi)

    const res = await actionApi(requestData)
    console.log("提交、审批。。。。。", res)

    if (res?.code != 200) {
      ElMessage.error(res?.msg || `${actionTextMap[type] || "操作"}失败`)
      return false
    }

    // 处理批准下发返回
    if (type === "approve") {
      return await handleApproveVersionStatusResponse(
        res,
        activeKeySnapshot,
        selectionKeysSnapshot,
        changedRows,
      )
    }

    let resultRes = res
    let resultData = resultRes?.data?.data ?? resultRes?.data ?? {}
    let result = String(resultData?.result ?? "")
      .trim()
      .toUpperCase()

    if (type === "review" && result === "CKNG") {
      const confirmed = await confirmReviewWpsUpgrade(resultData?.msg)
      if (!confirmed) return false

      resultRes = await reviewNodeVersionStatus({
        ...requestData,
        type: true,
      })
      if (resultRes?.code != 200) {
        ElMessage.error(resultRes?.msg)
        return false
      }
      resultData = resultRes?.data?.data ?? resultRes?.data ?? {}
      result = String(resultData?.result ?? "")
        .trim()
        .toUpperCase()
    }

    const okData = Array.isArray(resultData?.okData) ? resultData.okData : []
    const ckNgData = Array.isArray(resultData?.ckNgData) ? resultData.ckNgData : []

    applyChildRevStatusUpdates(okData)
    applyChildRevStatusUpdates(ckNgData)
    triggerTableDataRevision()

    await restoreActiveRow(activeKeySnapshot)
    await restoreSelectionByKeys(selectionKeysSnapshot)

    if (result === "OK") {
      ElMessage.success(`${actionTextMap[type] || "操作"}成功`)
      return true
    }

    ElMessage.error(resultData?.msg || `${actionTextMap[type] || "操作"}失败`)
    return false
  } catch (error) {
    // ElMessage.error(`${actionTextMap[type] || "操作"}失败`)
    return false
  }
}
//#endregion

//暴露方法给父组件新增
defineExpose({
  addTableList,
  addTableListBelowSelected,
  deleteRow,
  getList,
  refreshNodeList,
  refreshJointListAfterQuota,
  saveData,
  fillSelectedWpsToJoint,
  fillSelectedQualificationsToJoint,
  removeSelectedQualificationFromJoint,
  saveQuotaResultToJoint,
  setLineVersionStatus,
  showGridIcon,
  scrollTo,
})

function reloadNodeListByRoute() {
  LH.value = getProjectLH(route)
  collapsed.value = true
  resetOptionsFetchCache()

  if (!LH.value) {
    tableData.value = []
    clearHandlerData()
    return
  }

  getList()
  getUnTags()
  getBaseMaterial(true)
  getHcMaterialOptions(true)
  getNdtList(true)
}

watch(
  () => `${route.query?.projectNodeId ?? ""}|${route.query?.orderNumber ?? ""}`,
  () => {
    if (!getProjectLH(route)) return
    reloadNodeListByRoute()
  },
)


onMounted(() => {
  // 获取数据
  reloadNodeListByRoute()
  getColumns()
  getHfAllTagsList()
})


//获取接头所有数据
const getHfAllTagsList = async () => {
  if (!LH.value) return

  const { data } = await getHfAllTags({
    LH: LH.value,
  })

  unALLTags.value = Array.isArray(data) ? data : []
}
const getColumns = async () => {
  let res = await columnsList()
  if (res.code == 200) {
    columns.value = mergeColumns(res.data, columnsData)
  }
}
// function mergeColumns(remoteColumns,columnsData) {
//   const merged = remoteColumns.map(col => {
//     // 找到本地对应的列
//     const local = columnsData.find(item => item.columnCode === col.columnCode)
//     if (!local) return col

//     // 合并：优先后端字段，本地只覆盖 slot 相关
//     return {
//       ...col,
//       slot: local.slot ?? col.slot,
//       headerSlot: local.headerSlot ?? col.headerSlot,
//       columnStatic: local.columnStatic ?? col.columnStatic,
//     }
//   })

//   // 过滤掉 columnState=0（隐藏列）
//   let list = merged.filter(item => item.columnState === 1)

//   return list
// }


// 查看pqr
const lookPQR = async (row) => {
  // let params = {
  //   LH: LH.value,
  //   hfNo: row.hfNo
  // }
  // let res = await GYHJXM013_G18_get(params)
  // if (res.code == 200) {
  //   let list = res.data.map(val => {
  //     if (!val) {
  //       return {
  //         name: '',
  //         url: ''
  //       }
  //     }
  //     const fileName = val.split('/').pop()
  //     const prefix = fileName.split('_')[0]

  //     return {
  //       name: prefix,
  //       url: import.meta.env.VITE_APP_BASE_API + val
  //     }
  //   })
  //   PQRList.value = list
  // }
  pqrRef.value.open(LH.value,row.hfNo)

}
</script>
<style scoped lang="scss" src="./index.scss"></style>
<style lang="scss">
.el-popper.is-dark {
  background: #3f444d !important;
  border: 1px solid #3f444d !important;
  color: #fff;
}

.el-popper.is-dark .el-popper__arrow:before {
  background: #3f444d !important;
  border: 1px solid #3f444d !important;
}

/* CustomTableE 把行高写死为 54px，且 el-table .cell 默认 nowrap，必须用非 scoped 规则才能压过 */
.node-table .el-table__body tr:has(.hf-no-display-cell),
.node-table .el-table__body tr:has(.comma-break-line),
.node-table .el-table__body tr:has(.base-material-preview) {
  height: auto !important;
}

.node-table .el-table__body tr:has(.hf-no-display-cell) > td.el-table__cell,
.node-table .el-table__body tr:has(.comma-break-line) > td.el-table__cell,
.node-table .el-table__body tr:has(.base-material-preview) > td.el-table__cell {
  height: auto !important;
  vertical-align: middle;
}

.node-table .ndt-req-lines {
  display: flex !important;
  flex-direction: column !important;
  flex-wrap: nowrap !important;
  align-items: flex-start !important;
  justify-content: flex-start !important;
  width: 100% !important;
  min-width: 0 !important;
  white-space: normal !important;
  word-break: normal !important;
}

.node-table .ndt-req-lines .base-material-line,
.node-table .ndt-req-lines .base-material-preview-item {
  display: block !important;
  flex: 0 0 auto !important;
  width: 100% !important;
  max-width: 100% !important;
  white-space: normal !important;
  word-break: break-word !important;
  overflow-wrap: anywhere !important;
  line-height: 22px !important;
}

.node-table .comma-break-line {
  display: block !important;
  width: 100% !important;
  line-height: 22px !important;
  white-space: normal !important;
  word-break: break-all !important;
  height: auto !important;
}

.node-table .el-table__body td.el-table__cell .cell:has(.hf-no-display-cell),
.node-table .el-table__body td.el-table__cell .cell:has(.base-material-preview),
.node-table .el-table__body td.el-table__cell .cell:has(.comma-break-line) {
  display: block !important;
  height: auto !important;
  max-height: none !important;
  min-width: 0 !important;
  overflow: visible !important;
  white-space: normal !important;
  text-overflow: clip !important;
  word-break: break-all !important;
  overflow-wrap: anywhere !important;
}

.node-table .el-table__body td.el-table__cell .cell:has(.hf-no-display-cell) {
  display: block !important;
  height: auto !important;
  max-height: none !important;
  min-width: 0 !important;
  max-width: 100% !important;
  overflow: visible !important;
  white-space: normal !important;
  text-overflow: clip !important;
  word-break: normal !important;
  overflow-wrap: normal !important;
}

.node-table .el-table__body td.el-table__cell .cell:has(.hf-no-display-cell) .hf-no-display-cell,
.node-table .el-table__body td.el-table__cell .cell:has(.hf-no-display-cell) .hf-no-flow {
  display: flex !important;
  flex-wrap: wrap !important;
  align-items: flex-start !important;
  align-content: flex-start !important;
  width: 100% !important;
  max-width: 100% !important;
  min-width: 0 !important;
  white-space: normal !important;
  word-break: normal !important;
  overflow-wrap: normal !important;
  height: auto !important;
}

.node-table .el-table__body td.el-table__cell .cell:has(.hf-no-display-cell) .hf-no-piece {
  display: inline-block !important;
  flex: 0 0 auto !important;
  width: auto !important;
  max-width: 100% !important;
  white-space: nowrap !important;
  word-break: keep-all !important;
  overflow-wrap: normal !important;
  height: auto !important;
}


.remark_text{
  border-radius: 10px;
    background: #3f444d;
    box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset, 4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset, -4px -4px 10px 0px rgba(59, 68, 81, 0.5), 6px 6px 10px 0px rgba(0, 0, 0, 0.5);
    padding: 15px;
    overflow: auto;
    scrollbar-width: none;
}

</style>
