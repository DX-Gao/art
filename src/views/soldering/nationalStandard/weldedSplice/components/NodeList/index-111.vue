<template>
  <div style="display: flex; height: 100%">
    <!-- 接头编号选择区 -->
    <div class="main-left" v-if="!collapsed && EditActive === 1">
      <el-input
        v-model="textarea"
        class="search-area"
        :rows="3"
        type="textarea"
        placeholder="请输入接头编号"
        @keyup.enter="handleEnter"
      />
      <div class="number-btn">编号分解</div>
      <div class="tags-container">
        <div
          class="tags"
          v-for="(value, key) in selectTags"
          @click="handleTagDbClick(value)"
          :key="key"
        >
          {{ value }}
        </div>
      </div>
      <div class="number-btn">未确定项</div>
      <div class="undetermined">
        <div v-for="value in unTags" :key="value.id" class="tags-lists">
          <div
            v-for="val in value.codeArr"
            :key="`${value.id}-${val.name}`"
            class="tags-names"
            @click="handleDoubleClick(val)"
          >
            {{ val.name }}
          </div>
        </div>
      </div>
    </div>
    <!-- 母材/焊材/无损检测要求选择区 -->
    <div class="main-left main-base-left" v-if="!collapsed && EditActive === 2">
      <div style="display: flex">
        <el-input
          v-model="queryValue"
          class="search-input"
          placeholder="筛选信息"
        ></el-input>
        <el-button type="primary" class="search-btn" @click="searchInfo"
          >查询</el-button
        >
      </div>
      <div class="operation">
        <!-- 母材常用规格 -->
        <div v-if="!isEditHcMaterial && !isEditNdtReq" class="bar-box">
          <div
            v-for="item in BaseModel.specsTop"
            class="navrow"
            :class="{ navrowActive: item === selectbaseType }"
            :key="item"
            @dblclick="changeJtModel(item)"
          >
            {{ item }}
          </div>
        </div>
        <div class="right-box">
          <div class="title">已选</div>
          <!-- 焊材/无损检测要求已选区 -->
          <div v-if="isEditHcMaterial || isEditNdtReq" class="selected-used">
            <div
              v-for="(value, key) in currentSelectedOptionList"
              :key="key"
              class="navrow"
              @dblclick="removeCurrentOptionItem(value)"
            >
              {{ value }}
            </div>
          </div>
          <!-- 母材已选区 -->
          <div v-else class="selected-used">
            <div
              v-for="(value, key) in selectBaseMaterial"
              :key="key"
              class="navrow"
              @dblclick="delhanderbase(value)"
            >
              {{ value }}
            </div>
          </div>
          <div class="title">待选</div>
          <div class="commonly-used">
            <!-- 焊材/无损检测要求待选区 -->
            <template v-if="isEditHcMaterial || isEditNdtReq">
              <div
                v-for="(value, key) in currentOptionList"
                :key="key"
                class="navrow"
                :class="{
                  navrowActive: currentSelectedOptionList.includes(value),
                }"
                @dblclick="selectbase(value)"
              >
                {{ value }}
              </div>
            </template>
            <!-- 母材待选区 -->
            <template v-else>
              <div
                v-for="(value, key) in BaseModel.grade"
                :key="key"
                class="navrow"
                :class="{ navrowActive: selectBaseModel === value }"
                @dblclick="selectbase(value)"
              >
                {{ value }}
              </div>
            </template>
          </div>
        </div>
      </div>
      <!-- 母材不常用规格选择区 -->
      <div v-if="!isEditHcMaterial && !isEditNdtReq" class="less-commonly-used">
        <div
          v-for="item in BaseModel.specsRest"
          :key="item"
          class="tags"
          :class="{ navrowActive: item === selectbaseType }"
          @dblclick="changeJtModel(item)"
        >
          {{ item }}
        </div>
      </div>
    </div>
    <!-- 焊接方法选择区 -->
    <div class="main-left" v-if="!collapsed && EditActive === 3">
      <div class="hj-box">
        <div
          class="hj-card"
          :class="{ 'hj-active': hjactive.includes(item) }"
          v-for="(item, i) in hjList"
          :key="i"
          @dblclick="selectHj(item)"
        >
          {{ item }}
        </div>
      </div>
    </div>
    <div class="conent-box" :class="{ collapsed }">
      <div class="table-container" ref="tableContainerRef">
        <!--国标-->
        <CustomTable
          ref="customTableRef"
          :data="tableData"
          :columns="columns"
          :loading="loading"
          height="100%"
          table-key="welded_node_list"
          :showSelection="false"
          :showSearchIcons="false"
          :showTotalCount="false"
          :showSelectionColumn="true"
          :showIndex="true"
          :indxType="'gNo'"
          :selectable="(row) => isParentRow(row)"
          :row-class-name="tableRowClassName"
          :tree-props="{ children: 'children' }"
          @selection-change="handleSelectionChange"
          @column-change="handleColumnChange"
          @row-click="handleRowClick"
          @cell-update="handleCellUpdate"
          :showExpandColumn="false"
          @sort-change="handleSortChange"
          @cell-contextmenu="handleCellContextMenu"
          class="node-table"
        >
          <template #gNo_HEADER>
            <div
              class="outline-header"
              title="单击：全部展开/全部收起"
              @click.stop="toggleAllOutline"
              @mousedown.prevent
            >
              序
            </div>
          </template>
          <template #gNo="{ row }">
            <div class="outline-cell" @mousedown.prevent>
              <template v-if="isParentRow(row)">
                <span
                  class="outline-toggle"
                  @click.stop="toggleOutlineRow(row)"
                >
                  <span class="outline-no">{{
                    row.__outlineNo ?? row.gNo ?? ""
                  }}</span>
                  <span class="outline-pm">{{
                    hasOutlineChildren(row)
                      ? isOutlineExpanded(row)
                        ? "−"
                        : "+"
                      : ""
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
            <div v-if="row.editField == 'hfNo'">
              <div class="table-cell-content empty two-line">
                {{ row.hfNo }}
              </div>
            </div>
            <div
              class="table-cell-content base-material-cell"
              :class="{ empty: row.editField == 'hfNo' }"
              v-else
              @click.stop="tableEdit('hfNo', row, $index)"
            >
              <!-- <el-tooltip
                class="box-item"
                effect="dark"
                placement="bottom-start"
                :content="row.hfNo"
              > -->
              <span class="base-material-preview">
                {{ row.hfNo }}
              </span>
              <!-- </el-tooltip> -->
            </div>
          </template>
          <!-- 母材 -->
          <template #baseMaterial="{ row, $index }">
            <div v-if="row.editField == 'baseMaterial'">
              <div class="table-cell-content empty base-material-cell">
                <div
                  v-for="(value, key) in getBaseMaterialLineList(
                    row.baseMaterial,
                    row
                  )"
                  :key="key"
                  class="base-material-line"
                  :class="{
                    'field-changed-text': value.changed && isParentRow(row),
                  }"
                >
                  {{ value.text }}
                </div>
              </div>
            </div>
            <div
              class="table-cell-content"
              v-else
              @click.stop="tableEdit('baseMaterial', row, $index)"
            >
              <el-tooltip
                v-if="shouldShowBaseMaterialTooltip(row.baseMaterial)"
                class="box-item"
                effect="dark"
                placement="bottom-start"
              >
                <div class="base-material-preview">
                  <div
                    v-for="(value, key) in getPreviewBaseMaterialLineList(
                      row.baseMaterial,
                      row
                    )"
                    :key="`preview-${key}`"
                    class="base-material-preview-item"
                    :class="{
                      'field-changed-text': value.changed && isParentRow(row),
                    }"
                  >
                    {{ value.text }}
                  </div>
                  <div class="base-material-preview-item">...</div>
                </div>
                <template #content>
                  <div
                    v-for="(value, key) in getBaseMaterialLineList(
                      row.baseMaterial,
                      row
                    )"
                    :key="`tooltip-${key}`"
                    :class="{
                      'field-changed-text': value.changed && isParentRow(row),
                    }"
                  >
                    {{ value.text }}
                  </div>
                </template>
              </el-tooltip>
              <div v-else class="base-material-preview">
                <div
                  v-for="(value, key) in getPreviewBaseMaterialLineList(
                    row.baseMaterial,
                    row
                  )"
                  :key="`plain-${key}`"
                  class="base-material-preview-item"
                  :class="{
                    'field-changed-text': value.changed && isParentRow(row),
                  }"
                >
                  {{ value.text }}
                </div>
              </div>
            </div>
          </template>
          <!-- 焊接方法 -->
          <template #weldProcess="{ row, $index }">
            <div v-if="row.editField == 'weldProcess'">
              <div class="table-cell-content empty">
                <div
                  v-for="(value, key) in getWeldProcessLineList(
                    row.weldProcess,
                    row
                  )"
                  :key="key"
                  class="base-material-line"
                  :class="{
                    'field-changed-text': value.changed && isParentRow(row),
                  }"
                >
                  {{ value.text }}
                </div>
              </div>
            </div>
            <div
              class="table-cell-content"
              v-else
              @click.stop="tableEdit('weldProcess', row, $index)"
            >
              <el-tooltip
                v-if="shouldShowWeldProcessTooltip(row.weldProcess)"
                class="box-item"
                effect="dark"
                placement="bottom-start"
              >
                <div class="base-material-preview">
                  <div
                    v-for="(value, key) in getPreviewWeldProcessLineList(
                      row.weldProcess,
                      row
                    )"
                    :key="`weld-preview-${key}`"
                    class="base-material-preview-item"
                    :class="{
                      'field-changed-text': value.changed && isParentRow(row),
                    }"
                  >
                    {{ value.text }}
                  </div>
                  <div class="base-material-preview-item">...</div>
                </div>
                <template #content>
                  <div
                    v-for="(value, key) in getWeldProcessLineList(
                      row.weldProcess,
                      row
                    )"
                    :key="`weld-tooltip-${key}`"
                    :class="{
                      'field-changed-text': value.changed && isParentRow(row),
                    }"
                  >
                    {{ value.text }}
                  </div>
                </template>
              </el-tooltip>
              <div v-else class="base-material-preview">
                <div
                  v-for="(value, key) in getPreviewWeldProcessLineList(
                    row.weldProcess,
                    row
                  )"
                  :key="`weld-plain-${key}`"
                  class="base-material-preview-item"
                  :class="{
                    'field-changed-text': value.changed && isParentRow(row),
                  }"
                >
                  {{ value.text }}
                </div>
              </div>
            </div>
          </template>
          <!-- 焊接材料 -->
          <template #hcMaterial="{ row, $index }">
            <div v-if="row.editField == 'hcMaterial'">
              <div class="table-cell-content empty">
                <div
                  v-for="(value, key) in getHcMaterialLineList(
                    row.hcMaterial,
                    row
                  )"
                  :key="`hc-edit-${key}`"
                  class="base-material-line"
                  :class="{
                    'field-changed-text': value.changed && isParentRow(row),
                  }"
                >
                  {{ value.text }}
                </div>
              </div>
            </div>
            <div
              class="table-cell-content"
              v-else
              @click.stop="tableEdit('hcMaterial', row, $index)"
            >
              <el-tooltip
                v-if="shouldShowHcMaterialTooltip(row.hcMaterial)"
                class="box-item"
                effect="dark"
                placement="bottom-start"
              >
                <div class="base-material-preview">
                  <div
                    v-for="(value, key) in getPreviewHcMaterialLineList(
                      row.hcMaterial,
                      row
                    )"
                    :key="`hc-preview-${key}`"
                    class="base-material-preview-item"
                    :class="{
                      'field-changed-text': value.changed && isParentRow(row),
                    }"
                  >
                    {{ value.text }}
                  </div>
                  <div class="base-material-preview-item">...</div>
                </div>
                <template #content>
                  <div
                    v-for="(value, key) in getHcMaterialLineList(
                      row.hcMaterial,
                      row
                    )"
                    :key="`hc-tooltip-${key}`"
                    :class="{
                      'field-changed-text': value.changed && isParentRow(row),
                    }"
                  >
                    {{ value.text }}
                  </div>
                </template>
              </el-tooltip>
              <div v-else class="base-material-preview">
                <div
                  v-for="(value, key) in getPreviewHcMaterialLineList(
                    row.hcMaterial,
                    row
                  )"
                  :key="`hc-plain-${key}`"
                  class="base-material-preview-item"
                  :class="{
                    'field-changed-text': value.changed && isParentRow(row),
                  }"
                >
                  {{ value.text }}
                </div>
              </div>
            </div>
          </template>
          <!-- 工艺规程 -->
          <template #wpsNo="{ row, $index }">
            <div v-if="row.editField == 'wpsNo'">
              <div class="table-cell-content empty">
                {{ row.wpsNo }}
              </div>
            </div>
            <div
              class="table-cell-content"
              v-else
              @click.stop="tableEdit('wpsNo', row, $index)"
            >
              {{ row.wpsNo }}
            </div>
          </template>
          <!-- 推荐焊工资格 -->
          <template #recWpq="{ row, $index }">
            <div v-if="row.editField == 'recWpq'">
              <div class="table-cell-content empty">
                <div
                  v-for="(value, key) in getRecWpqLineList(row.recWpq, row)"
                  :key="`recwpq-edit-${key}`"
                  class="base-material-line"
                >
                  {{ value.text }}
                </div>
              </div>
            </div>
            <div
              class="table-cell-content"
              v-else
              @click.stop="tableEdit('recWpq', row, $index)"
            >
              <el-tooltip
                v-if="shouldShowRecWpqTooltip(row.recWpq)"
                class="box-item"
                effect="dark"
                placement="bottom-start"
              >
                <div class="base-material-preview">
                  <div
                    v-for="(value, key) in getPreviewRecWpqLineList(
                      row.recWpq,
                      row
                    )"
                    :key="`recwpq-preview-${key}`"
                    class="base-material-preview-item"
                  >
                    {{ value.text }}
                  </div>
                  <div class="base-material-preview-item">...</div>
                </div>
                <template #content>
                  <div
                    v-for="(value, key) in getRecWpqLineList(row.recWpq, row)"
                    :key="`recwpq-tooltip-${key}`"
                  >
                    {{ value.text }}
                  </div>
                </template>
              </el-tooltip>
              <div v-else class="base-material-preview">
                <div
                  v-for="(value, key) in getPreviewRecWpqLineList(
                    row.recWpq,
                    row
                  )"
                  :key="`recwpq-plain-${key}`"
                  class="base-material-preview-item"
                >
                  {{ value.text }}
                </div>
              </div>
            </div>
          </template>
          <!-- 无损检测要求 -->
          <template #ndtReq="{ row, $index }">
            <div v-if="row.editField == 'ndtReq'">
              <div class="table-cell-content empty">
                <div
                  v-for="(value, key) in getNdtReqLineList(row.ndtReq, row)"
                  :key="`ndt-edit-${key}`"
                  class="base-material-line"
                  :class="{
                    'field-changed-text': value.changed && isParentRow(row),
                  }"
                >
                  {{ value.text }}
                </div>
              </div>
            </div>
            <div
              class="table-cell-content"
              v-else
              @click.stop="tableEdit('ndtReq', row, $index)"
            >
              <el-tooltip
                v-if="shouldShowNdtReqTooltip(row.ndtReq)"
                class="box-item"
                effect="dark"
                placement="bottom-start"
              >
                <div class="base-material-preview">
                  <div
                    v-for="(value, key) in getPreviewNdtReqLineList(
                      row.ndtReq,
                      row
                    )"
                    :key="`ndt-preview-${key}`"
                    class="base-material-preview-item"
                    :class="{
                      'field-changed-text': value.changed && isParentRow(row),
                    }"
                  >
                    {{ value.text }}
                  </div>
                  <div class="base-material-preview-item">...</div>
                </div>
                <template #content>
                  <div
                    v-for="(value, key) in getNdtReqLineList(row.ndtReq, row)"
                    :key="`ndt-tooltip-${key}`"
                    :class="{
                      'field-changed-text': value.changed && isParentRow(row),
                    }"
                  >
                    {{ value.text }}
                  </div>
                </template>
              </el-tooltip>
              <div v-else class="base-material-preview">
                <div
                  v-for="(value, key) in getPreviewNdtReqLineList(
                    row.ndtReq,
                    row
                  )"
                  :key="`ndt-plain-${key}`"
                  class="base-material-preview-item"
                  :class="{
                    'field-changed-text': value.changed && isParentRow(row),
                  }"
                >
                  {{ value.text }}
                </div>
              </div>
            </div>
          </template>
          <!-- 版本状态 -->
          <template #revStatus="{ row }">
            <div
              v-if="isParentRow(row) && hasParentRevTags(row)"
              class="rev—status-type"
            >
              <span class="exception" :style="getParentRevTagStyle(row, '1')"
                >编
              </span>
              <span class="exception" :style="getParentRevTagStyle(row, '2')"
                >校</span
              >
              <span class="exception" :style="getParentRevTagStyle(row, '3')"
                >审</span
              >
              <span class="exception" :style="getParentRevTagStyle(row, '4')"
                >批</span
              >
            </div>
            <div v-else>{{ formatRevStatusDisplay(row.revStatus) }}</div>
          </template>
          <!-- 定额状态 -->
          <template #deStatus="{ row }">
            <span
              v-if="getDeStatusValue(row) == '0'"
              class="exception"
              style="
                border: 1px solid #b7eb8f;
                background: #fff7e6;
                color: #52c41a;
              "
              >未完
            </span>
            <span
              v-if="getDeStatusValue(row) == '1'"
              class="exception"
              style="
                border: 1px solid #ffd591;
                background: #f6ffed;
                color: #fa8c16;
              "
              >完成</span
            >
          </template>
        </CustomTable>
      </div>
      <!-- 自定义右键菜单 -->
      <div
        v-if="contextMenuVisible"
        class="custom-context-menu"
        :style="{ top: menuTop + 'px', left: menuLeft + 'px' }"
      >
        <ul>
          <li @click="handleAction('copy')">
            <el-text class="mx-1" type="primary">复制</el-text>
          </li>
          <li @click="handleAction('paste')">
            <el-text class="mx-1" type="success">粘贴</el-text>
          </li>
        </ul>
      </div>
      <!-- 底部C区 -->
      <div class="bottom-box" v-if="showBottom">
        <div class="bottom-box-left">
          <div
            v-for="(item, index) in bottomLeftStats"
            :key="item.key"
            class="left-card"
            :class="{
              'item-color1': index === 0,
              'item-color2': index === 1,
              'bottom-card-disabled': isBottomLeftCardDisabled(item),
            }"
            @dblclick="handleBottomLeftCardDblClick(item)"
          >
            <div
              v-for="material in item.materials"
              :key="`${item.key}-${material}`"
              class="left-card-item"
            >
              <span>{{ material }}</span>
              <span></span>
            </div>
          </div>
        </div>
        <div class="bottom-box-right">
          <div
            v-for="(item, index) in bottomRightStats"
            :key="`${item.key}-bottom-right`"
            class="right-card"
            :class="{
              'item-color1': index === 0,
              'item-color2': index === 1,
              'bottom-card-disabled': isBottomRightCardDisabled(item),
            }"
            @dblclick="handleBottomRightCardClick(item)"
          >
            <span>{{ item.summary }}</span>
            <span>{{ item.count }} 次</span>
          </div>
        </div>
      </div>
      <!-- 栅栏控制图标 - 绝对定位 -->
      <div v-if="showGridIcon" class="grid-control-icon" ref="gridControlRef">
        <img :src="resizeIcon" alt="栅栏布局" @click="handleControlClick" />
      </div>
    </div>
  </div>
</template>
<script setup name="NodeList">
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
} from "vue";
import { columns } from "./colums";
import { ElMessage, ElMessageBox } from "element-plus";
import CustomTable from "@/components/CustomTableE/index.vue";
import rightPanelIcon from "@/assets/images/rightpanel.png";
import {
  getNodeList,
  deleteNodeRows,
  saveNodeList,
  getHfNoUnTags,
  getBaseMaterialOptions,
  getWeldMethodOptions,
  getWeldMaterialOptions,
  getNdtReqOptions,
} from "@/api/GYHJXM013";

const props = defineProps({
  collapsed: {
    type: Boolean,
    default: false,
  },
  currentSearchText: {
    type: String,
    default: "",
  },
});

const collapsed = computed(() => props.collapsed);
const loading = ref(false);
const EditActive = ref(1); // 编辑状态1=版次，2=母材,3=焊接方法
const customTableRef = ref(null);
// 底部仅在母材/焊材编辑时展示（其余编辑不展示）
const showBottom = computed(() => !collapsed.value && EditActive.value === 2);
// 当前编辑行数据
const editRow = ref({});
const isParentRow = (row) => {
  if (row?.__isParentRow) return true;
  const n = Number(row?.gNo);
  return Number.isFinite(n) && Math.floor(n) === n;
};

// 获取定额状态值：父级取子级中的最小值
const getDeStatusValue = (row) => {
  if (!row) return row?.deStatus ?? "";

  // 如果是父级且有子级，取子级中 deStatus 的最小值
  if (isParentRow(row) && row?.children?.length) {
    const childStatuses = row.children.map(
      (child) => Number(child.deStatus) || 0
    );
    const minStatus = Math.min(...childStatuses);
    return String(minStatus);
  }

  // 否则返回自身的 deStatus
  return row.deStatus ?? "";
};

// 将子行 revStatus 映射成父行展示用的1编/2校/3审/4批状态。
// 规则：末位 5 视为 1，其余只保留 1/2/3/4。
const getRevTagStatus = (revStatus) => {
  const statusText = String(revStatus ?? "").trim();
  if (!statusText) return "";

  const lastChar = statusText.slice(-1);
  if (lastChar === "5") return "1";
  if (["1", "2", "3", "4"].includes(lastChar)) return lastChar;
  return "";
};

// 遍历父行所有子行的版本标签，并去重后返回数组。
const getParentRevTagList = (row) => {
  const statusList = [];
  if (!isParentRow(row) || !Array.isArray(row?.children)) {
    return statusList;
  }

  row.children.forEach((child) => {
    const status = getRevTagStatus(child?.revStatus);
    if (!status) return;
    if (statusList.includes(status)) return;

    statusList.push(status);
  });

  return statusList;
};

// 父行要不要显示版本状态四个标签
const hasParentRevTags = (row) => getParentRevTagList(row).length > 0;

const getParentRevTagStyle = (row, status) => {
  const active = getParentRevTagList(row).includes(status);
  return active
    ? {
        border: "1px solid #b7eb8f",
        background: "#f6ffed",
        color: "#52c41a",
      }
    : {
        border: "1px solid #d9d9d9",
        background: "#f5f5f5",
        color: "#8c8c8c",
      };
};

// 将子行版本状态转换成未确定项使用的版本号。
const getUnTagVersion = (revStatus = "") => {
  const match = String(revStatus ?? "")
    .trim()
    .match(/(?:Rev\.)?(\d+)\.(\d+)$/);

  if (!match) return "0.8";

  const [, major, minor] = match;
  return `${major}.${minor === "1" ? "8" : "9"}`;
};

const normalizeRecWpqValue = (value) => {
  if (Array.isArray(value)) {
    return value.map((item) => String(item ?? "").trim()).filter(Boolean);
  }

  return String(value ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
};

const formatRecWpqText = (value) => normalizeRecWpqValue(value).join(",");

// 统一子行版本状态展示，模板中固定使用 Rev 作为前缀。
const formatRevStatusDisplay = (revStatus = "") => {
  const normalized = String(revStatus ?? "").trim();
  if (!normalized) return "";
  return normalized.startsWith("Rev") ? normalized : `Rev.${normalized}`;
};

// 从未确定项中移除指定编号。
const removeCodesFromUnTags = (tagNames = []) => {
  if (!tagNames.length) return;
  unTags.value = unTags.value
    .map((group) => ({
      ...group,
      codeArr: (group.codeArr || []).filter(
        (item) => !tagNames.includes(String(item?.name ?? "").trim())
      ),
    }))
    .filter((group) => group.codeArr.length > 0);
};

// 序列：展开状态（仅父行）、序号重算、表头/行内展开收起
const outlineExpanded = ref(new Set());
const getOutlineRowKey = (row) => row?.id ?? row?.gNo ?? row;
const hasOutlineChildren = (row) =>
  Array.isArray(row?.children) && row.children.length > 0;
const isOutlineExpanded = (row) =>
  outlineExpanded.value.has(getOutlineRowKey(row));

const dataState = reactive({
  tableData: [], // 表格数据
  textarea: "",
  allTags: [], // 所有标签
  selectTags: [], //选中的标签
  unTags: [], //未选中的标签
  selectBaseModel: "", //选中的母材【牌号】
  selectbaseType: "", //选中的母材【规格】
  BaseModel: {
    grade: [],
    specs: [],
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
  }, //当前选中表格的节点
  selectRow: [], //复选框选中的行
  selectChildRow: [], // 子级选中的行
});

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
} = toRefs(dataState);

const outlineAllExpanded = computed(() => {
  const parents = (tableData.value || []).filter(
    (r) => isParentRow(r) && hasOutlineChildren(r)
  );
  if (parents.length === 0) return false;
  return parents.every((r) => outlineExpanded.value.has(getOutlineRowKey(r)));
});

const emits = defineEmits(["handleClickWps"]);

// 右侧抽屉
const showGridIcon = ref(true);
const resizeIcon = rightPanelIcon;
function handleControlClick() {
  showGridIcon.value = false;
  emits("handleClickWps", true);
}

// #region 母材、焊接方法、焊接材料改变值变色

// 保存原始值，后面对比变色
const cloneSnapshotValue = (value) => JSON.parse(JSON.stringify(toRaw(value)));

function buildRowFieldSnapshot(row = {}) {
  return {
    baseMaterial: cloneSnapshotValue(row?.baseMaterial || []),
    weldProcess: cloneSnapshotValue(row?.weldProcess || []),
    hcMaterial: cloneSnapshotValue(row?.hcMaterial || []),
    recWpq: cloneSnapshotValue(normalizeRecWpqValue(row?.recWpq)),
    ndtReq: cloneSnapshotValue(row?.ndtReq || []),
  };
}

const isParentFieldChanged = (row, field) => {
  if (!isParentRow(row)) return false;
  const originalValue = row?.__originFields?.[field];
  const currentValue = row?.[field];
  return (
    JSON.stringify(currentValue ?? "") !== JSON.stringify(originalValue ?? "")
  );
};

const isParentBaseMaterialItemChanged = (row, material) => {
  if (!isParentRow(row)) return false;
  const originalList = Array.isArray(row?.__originFields?.baseMaterial)
    ? row.__originFields.baseMaterial
    : [];
  const materialKey = String(material ?? "").trim();
  return !originalList.some(
    (item) => String(item ?? "").trim() === materialKey
  );
};

const isParentListItemChanged = (row, field, value) => {
  if (!isParentRow(row)) return false;
  const originalList = Array.isArray(row?.__originFields?.[field])
    ? row.__originFields[field]
    : [];
  const valueKey = String(value ?? "").trim();

  return !originalList.some((item) => String(item ?? "").trim() === valueKey);
};

// 格式化单条母材信息，统一输出为字符串文本。
const formatBaseMaterialText = (material = "") => {
  return String(material ?? "").trim();
};

// 将母材组合转换为按分号分隔的多行数据，便于列表和 tooltip 统一渲染。
const getBaseMaterialLineList = (materials = [], row = null) => {
  const materialList = Array.isArray(materials) ? materials : [];
  return materialList.map((material, index) => {
    const text = formatBaseMaterialText(material);
    if (!text) return null;

    return {
      text: `${text}${index === materialList.length - 1 ? "" : ";"}`,
      changed: row ? isParentBaseMaterialItemChanged(row, material) : false,
    };
  });
};

// 预览区只展示前三个母材组合，超出部分统一交给 tooltip 展示。
const getPreviewBaseMaterialLineList = (materials = [], row = null) => {
  return getBaseMaterialLineList(materials, row).slice(0, 3);
};

// 仅在母材组合数量超过三个时显示 tooltip，避免非溢出场景出现多余浮层。
const shouldShowBaseMaterialTooltip = (materials = []) => {
  return getBaseMaterialLineList(materials).length > 3;
};

// 数组型单元格统一转换为逐条展示的数据，供焊接方法、焊材、无损检测要求复用。
function getArrayFieldLineList(list = [], row = null, field = "") {
  const fieldList = list || [];

  return fieldList.map((item, index) => ({
    text: `${item}${index === fieldList.length - 1 ? "" : ";"}`,
    changed: row ? isParentListItemChanged(row, field, item) : false,
  }));
}

// 数组型单元格预览区统一截取前若干项，超出部分交给 tooltip 展示。
function getPreviewArrayFieldLineList(
  list = [],
  row = null,
  field = "",
  limit = 4
) {
  return getArrayFieldLineList(list, row, field).slice(0, limit);
}

// 数组型单元格超过指定数量后显示 tooltip，避免短内容出现多余浮层。
function shouldShowArrayFieldTooltip(list = [], field = "", limit = 4) {
  return getArrayFieldLineList(list, null, field).length > limit;
}

// 将焊接方法列表转换为逐条展示的数据，便于与母材保持一致的显示规则。
const getWeldProcessLineList = (list = [], row = null) => {
  return getArrayFieldLineList(list, row, "weldProcess");
};

// 焊接方法预览区只展示前三个组合。
const getPreviewWeldProcessLineList = (list = [], row = null) => {
  return getPreviewArrayFieldLineList(list, row, "weldProcess", 3);
};

// 仅在焊接方法组合数量超过三个时显示 tooltip。
const shouldShowWeldProcessTooltip = (list = []) => {
  return shouldShowArrayFieldTooltip(list, "weldProcess", 3);
};

const getRecWpqLineList = (list = [], row = null) => {
  return getArrayFieldLineList(normalizeRecWpqValue(list), row, "recWpq");
};

const getPreviewRecWpqLineList = (list = [], row = null) => {
  return getPreviewArrayFieldLineList(
    normalizeRecWpqValue(list),
    row,
    "recWpq",
    3
  );
};

const shouldShowRecWpqTooltip = (list = []) => {
  return shouldShowArrayFieldTooltip(normalizeRecWpqValue(list), "recWpq", 3);
};

const getHcMaterialLineList = (list = [], row = null) => {
  return getArrayFieldLineList(list, row, "hcMaterial");
};

const getPreviewHcMaterialLineList = (list = [], row = null) => {
  return getPreviewArrayFieldLineList(list, row, "hcMaterial", 4);
};

const shouldShowHcMaterialTooltip = (list = []) => {
  return shouldShowArrayFieldTooltip(list, "hcMaterial", 4);
};

// 无损检测要求按项拆成多行数据，展示逻辑与焊接材料保持一致。
function getNdtReqLineList(value = [], row = null) {
  return getArrayFieldLineList(value, row, "ndtReq");
}

// 无损检测要求预览区仅展示前四项，超出部分交给 tooltip。
function getPreviewNdtReqLineList(value = [], row = null) {
  return getPreviewArrayFieldLineList(value, row, "ndtReq", 4);
}

// 仅在无损检测要求超过四项时显示 tooltip，避免短内容出现多余浮层。
function shouldShowNdtReqTooltip(value = []) {
  return shouldShowArrayFieldTooltip(value, "ndtReq", 4);
}
//#endregion

const toggleOutlineRow = (row) => {
  if (!isParentRow(row) || !hasOutlineChildren(row)) return;
  const key = getOutlineRowKey(row);
  const next = !outlineExpanded.value.has(key);
  if (next) outlineExpanded.value.add(key);
  else outlineExpanded.value.delete(key);
  customTableRef.value?.toggleRowExpansion?.(row, next);
};

const setAllOutline = (expand) => {
  const parents = (tableData.value || []).filter(
    (r) => isParentRow(r) && hasOutlineChildren(r)
  );
  parents.forEach((r) => {
    const key = getOutlineRowKey(r);
    if (expand) outlineExpanded.value.add(key);
    else outlineExpanded.value.delete(key);
    customTableRef.value?.toggleRowExpansion?.(r, expand);
  });
};

const toggleAllOutline = () => {
  setAllOutline(!outlineAllExpanded.value);
};

const recalcOutlineNos = () => {
  let parentNo = 1;
  let childNo = 1;
  (tableData.value || []).forEach((row) => {
    if (isParentRow(row)) {
      if (row.__isTempRow) {
        row.gNo = "*";
        row.__outlineNo = "*";
        return;
      }

      row.gNo = parentNo;
      row.__outlineNo = parentNo;

      if (Array.isArray(row.children) && row.children.length > 0) {
        row.children.forEach((child) => {
          child.gNo = `${parentNo}.${childNo}`;
          childNo += 1;
        });
      }

      parentNo += 1;
    }
  });
};

watch(
  tableData,
  () => {
    recalcOutlineNos();
    const next = new Set();
    (tableData.value || []).forEach((r) => {
      if (
        isParentRow(r) &&
        hasOutlineChildren(r) &&
        outlineExpanded.value.has(getOutlineRowKey(r))
      ) {
        next.add(getOutlineRowKey(r));
      }
    });
    outlineExpanded.value = next;
  },
  { deep: true, immediate: true }
);

// 监听hfNo数据变化，更新textarea
watch(
  () => {
    const { index, name } = editRowType.value;
    // 仅当正在编辑hfNo字段且索引有效时返回hfNo值
    if (index !== undefined && name === "hfNo" && tableData.value[index]) {
      return tableData.value[index].hfNo;
    }
    return null;
  },
  (newVal) => {
    if (newVal !== null) {
      const sanitized = sanitizeHfInput(newVal);
      if (textarea.value !== sanitized) {
        textarea.value = sanitized;
      }
    }
  }
);

const sanitizeHfInput = (raw = "") => {
  return String(raw)
    .replace(/[^\u4e00-\u9fa5a-zA-Z0-9,+\-~，\r\n\s]/g, "")
    .replace(/[，,]+/g, ",");
};

watch(
  textarea,
  (newVal) => {
    const sanitized = sanitizeHfInput(newVal);
    if (sanitized !== newVal) {
      textarea.value = sanitized;
    }
  },
  { flush: "sync" }
);

const parseHfTags = (raw = "") => {
  return sanitizeHfInput(raw)
    .split(/[，,]/)
    .map((item) => item.trim())
    .filter(
      (id) => Boolean(id) && !isNewParentRowId(id) && !isNewChildRowId(id)
    )
    .flatMap((part) => expandRange(part))
    .map((item) => String(item).trim());
};

const uniqTags = (tags = []) => {
  const seen = new Set();
  return tags.filter((tag) => {
    const key = String(tag).trim();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

const hasParentHfChanged = (row) => Boolean(row?.hfChanged ?? row?.__hfChanged);
const markParentHfChanged = (row, changed = true) => {
  if (isParentRow(row)) {
    row.__hfChanged = changed;
  }
};
const isPersistedParentId = (id) => Boolean(id) && !isNewParentRowId(id);
const isPersistedChildId = (id) => Boolean(id) && !isNewChildRowId(id);

const collectRemovedChildIds = (children = [], removedTags = []) => {
  const removedSet = new Set(
    (removedTags || []).map((tag) => String(tag).trim())
  );
  return (children || [])
    .filter((child) => removedSet.has(String(child?.hfNo ?? "").trim()))
    .map((child) => child?.id)
    .filter((id) => isPersistedChildId(id));
};

const syncDeleteNodeRows = async (ids = []) => {
  const uniqIds = [...new Set(ids || [])];
  if (!uniqIds.length) return true;
  try {
    const res = await deleteNodeRows(uniqIds.join(","));
    return res?.code === 200;
  } catch (error) {
    return false;
  }
};

//回车添加分析
const handleEnter = async () => {
  const sanitizedTextarea = sanitizeHfInput(textarea.value);
  if (sanitizedTextarea !== textarea.value) {
    textarea.value = sanitizedTextarea;
  }
  const inputTags = uniqTags(parseHfTags(textarea.value));

  const { index, name } = editRowType.value;
  if (index === undefined || name !== "hfNo" || !tableData.value[index]) return;

  const currentRow = tableData.value[index];
  if (!isParentRow(currentRow)) return;

  const currentTags = uniqTags(parseHfTags(currentRow.hfNo));
  const currentChildrenBefore = Array.isArray(currentRow.children)
    ? [...currentRow.children]
    : [];
  const toAddTags = inputTags.filter((tag) => !currentTags.includes(tag));
  const removedTags = currentTags.filter((tag) => !inputTags.includes(tag));
  if (!inputTags.length && !currentTags.length) return;
  if (!toAddTags.length && !removedTags.length) {
    ElMessage.warning(`本行编号已存在：${inputTags.join("、")}`);
    return;
  }
  const deletedIdSet = new Set(
    collectRemovedChildIds(currentChildrenBefore, removedTags)
  );

  const conflictTags = new Set();
  tableData.value.forEach((row, rowIndex) => {
    if (rowIndex === index || !isParentRow(row)) return;
    const rowTags = uniqTags(parseHfTags(row.hfNo));
    toAddTags.forEach((tag) => {
      if (rowTags.includes(tag)) conflictTags.add(tag);
    });
  });

  if (conflictTags.size) {
    try {
      await ElMessageBox.confirm(
        `编号 ${[...conflictTags].join(
          "、"
        )} 在其他行已存在。确认后将从其他行移除并添加到当前行，是否继续？`,
        "编号冲突提醒",
        {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning",
        }
      );
    } catch (error) {
      return;
    }
  }

  const nextCurrentTags = inputTags;
  currentRow.hfNo = nextCurrentTags.join(",");
  if (nextCurrentTags.length > 1) {
    splitParentToChildren(index, name, nextCurrentTags);
  } else {
    currentRow.children = null;
  }
  if (toAddTags.length || removedTags.length) {
    markParentHfChanged(currentRow, true);
  }

  if (conflictTags.size) {
    const conflictSet = new Set(conflictTags);
    tableData.value.forEach((row, rowIndex) => {
      if (rowIndex === index || !isParentRow(row)) return;
      const rowChildrenBefore = Array.isArray(row.children)
        ? [...row.children]
        : [];
      const rowTags = uniqTags(parseHfTags(row.hfNo));
      const filteredTags = rowTags.filter((tag) => !conflictSet.has(tag));
      if (filteredTags.length === rowTags.length) return;
      const removedFromRow = rowTags.filter((tag) => conflictSet.has(tag));
      collectRemovedChildIds(rowChildrenBefore, removedFromRow).forEach((id) =>
        deletedIdSet.add(id)
      );

      row.hfNo = filteredTags.join(",");
      if (filteredTags.length > 1) {
        splitParentToChildren(rowIndex, "hfNo", filteredTags);
      } else {
        row.children = null;
      }
      markParentHfChanged(row, true);
    });
  }

  if (!nextCurrentTags.length) {
    if (isPersistedParentId(currentRow.id)) {
      deletedIdSet.add(currentRow.id);
    }
    tableData.value.splice(index, 1);
    recalcOutlineNos();
    editRowType.value = {
      ...editRowType.value,
      index: -1,
    };
    selectTags.value = [];
    textarea.value = "";
  }

  if (removedTags.length) {
    appendTagsToUnTags(removedTags);
  }
  if (nextCurrentTags.length) {
    removeCodesFromUnTags(nextCurrentTags);
  }

  const deleteSuccess = await syncDeleteNodeRows([...deletedIdSet]);
  if (!deleteSuccess) {
    ElMessage.error("删除接口同步失败");
  }

  if (nextCurrentTags.length) {
    selectTags.value = nextCurrentTags;
    textarea.value = nextCurrentTags.join(",");
  }
};

// 父行拆分成多个子行（不保留原子行，直接重新生成）
const splitParentToChildren = (
  parentIndex,
  fieldName,
  tags = selectTags.value
) => {
  const parentRow = tableData.value[parentIndex];
  const prevChildren = Array.isArray(parentRow.children)
    ? [...parentRow.children]
    : [];
  let newArr = [];
  const sourceTags = uniqTags(tags);
  sourceTags.forEach((item, index) => {
    const currentValue = String(item ?? "").trim();
    const childIndex = prevChildren.findIndex(
      (child) => String(child?.[fieldName] ?? "").trim() === currentValue
    );
    let val =
      childIndex > -1
        ? JSON.parse(JSON.stringify(prevChildren.splice(childIndex, 1)[0]))
        : JSON.parse(JSON.stringify(parentRow));

    if (childIndex === -1) {
      val.id = `${parentRow.id}_child_${index + 1}_${Date.now()}_${Math.random()
        .toString(16)
        .slice(2, 6)}`;
      val.revStatus = "Rev.0.1";
      val.deStatus = "0";
    }

    val[fieldName] = currentValue;
    delete val.children;
    delete val.__isParentRow;
    delete val.__isTempRow;
    delete val.__outlineNo;
    val.editField = "";
    val.gNo = "";
    newArr.push(val);
  });
  Object.assign(tableData.value[parentIndex], { children: newArr });
  recalcOutlineNos();
};

// 行样式：图一交替浅蓝/浅黄绿，父行 completed-row、子行 complated-s
const tableRowClassName = ({ row }) => {
  const isParent = isParentRow(row);
  const parentIndex = isParent
    ? tableData.value.findIndex((item) => item === row)
    : -1;
  const stripe =
    parentIndex >= 0 && parentIndex % 2 === 0 ? "stripe-odd" : "stripe-even";
  if (isParent && hasParentHfChanged(row)) {
    return isParent ? `${stripe} completed-row hf-changed` : "complated-s";
  }

  return isParent ? `${stripe} completed-row` : "complated-s";
};

// 展开范围数据（支持中文和字母前缀）
const expandRange = (str) => {
  const normalized = String(str ?? "").trim();

  // 支持类似 g-001~g-005 / G001-G005 / 管-01～管-03 的范围写法，
  // 前缀允许包含字母、中文以及连接符，展开后保留数字位数。
  const rangeMatch = normalized.match(
    /^([\u4e00-\u9fa5a-zA-Z-]*?[^\d])?(\d+)\s*[~～-]\s*([\u4e00-\u9fa5a-zA-Z-]*?[^\d])?(\d+)$/
  );

  if (rangeMatch) {
    const [, rawStartPrefix = "", startNum, rawEndPrefix = "", endNum] =
      rangeMatch;
    const startPrefix = rawStartPrefix.trim();
    const endPrefix = rawEndPrefix.trim();

    // 验证前后缀是否一致（忽略大小写）
    if (startPrefix.toLowerCase() !== endPrefix.toLowerCase()) {
      return [str]; // 前缀不一致，返回原值
    }

    const start = parseInt(startNum, 10);
    const end = parseInt(endNum, 10);

    // 验证数字范围
    if (isNaN(start) || isNaN(end) || start > end) {
      return [str]; // 无效范围，返回原值
    }

    // 限制最大展开数量，防止性能问题
    if (end - start > 1000) {
      console.warn("范围过大，已限制为 1000 项");
      return [str];
    }

    // 生成序列
    const width = Math.max(startNum.length, endNum.length);
    const result = [];
    for (let i = start; i <= end; i++) {
      result.push(`${startPrefix}${String(i).padStart(width, "0")}`);
    }

    return result;
  }

  // 纯数字范围（如 1-10）
  const numRangeMatch = normalized.match(/^(\d+)\s*-\s*(\d+)$/);
  if (numRangeMatch) {
    const start = parseInt(numRangeMatch[1], 10);
    const end = parseInt(numRangeMatch[2], 10);

    if (start <= end && end - start <= 1000) {
      const result = [];
      for (let i = start; i <= end; i++) {
        result.push(`${i}`);
      }
      return result;
    }
  }

  // 非范围数据，直接返回
  return [str];
};

//表格选中
const handleSelectionChange = (selection) => {
  selectRow.value = selection;
};
//表格列改变
const handleColumnChange = (columns) => {};

//表格行点击
const handleRowClick = (row) => {
  console.log("行点击", row);
  // if (!isParentRow(row)) { // 子行点击
  //   selectChildRow.value = row;
  // };
  selectRow.value = [row];
};

//点击单元格
const isEditHcMaterial = computed(
  () => editRowType.value.name === "hcMaterial"
);
const isEditNdtReq = computed(() => editRowType.value.name === "ndtReq");

function getOptionCellConfig(field = editRowType.value.name) {
  const optionCellConfigMap = {
    hcMaterial: {
      field: "hcMaterial",
      selectedRef: selectHcMaterial,
      optionsRef: hcMaterialList,
      fetchOptions: getHcMaterialOptions,
    },
    ndtReq: {
      field: "ndtReq",
      selectedRef: selectNdtReq,
      optionsRef: ndtList,
      fetchOptions: getNdtList,
    },
  };

  return optionCellConfigMap[field] || null;
}

const currentSelectedOptionList = computed(() => {
  const config = getOptionCellConfig();
  return config ? config.selectedRef.value : [];
});

const currentOptionList = computed(() => {
  const config = getOptionCellConfig();
  return config ? config.optionsRef.value : [];
});

function clearOptionSelections() {
  selectHcMaterial.value = [];
  selectNdtReq.value = [];
}

async function openOptionCellEditor(field, row) {
  const config = getOptionCellConfig(field);
  if (!config) return;

  queryValue.value = "";
  EditActive.value = 2;
  config.selectedRef.value = Array.isArray(row?.[field]) ? [...row[field]] : [];
  await config.fetchOptions();
}

const tableEdit = async (val, row, idx) => {
  editRow.value = row;
  contextMenuVisible.value = false;
  if (!isParentRow(row)) return;

  const shouldOpenRightPanel = ["wpsNo", "recWpq", "deStatus"].includes(val);
  if (!shouldOpenRightPanel) {
    emits("handleClickWps", { open: false });
  }

  // 单元格切换时重置母材牌号和规格的选中状态，避免沿用上一次选择结果。
  selectBaseModel.value = "";
  selectbaseType.value = "";
  selectBaseMaterial.value = [];
  clearOptionSelections();

  if (val === "hfNo") {
    promoteTempRow(row);
    EditActive.value = 1;
    textarea.value = row[val];
    if (row[val].trim()) {
      const arr = row[val].split(",");
      selectTags.value = arr;
    } else {
      selectTags.value = [];
    }
  } else if (val === "baseMaterial") {
    queryValue.value = "";
    EditActive.value = 2;
    selectBaseMaterial.value = row[val];
    getBaseMaterial();
  } else if (getOptionCellConfig(val)) {
    // 焊材&无损检测要求
    await openOptionCellEditor(val, row);
  } else if (val === "weldProcess") {
    // 焊接方法
    EditActive.value = 3;
    hjactive.value = [...row.weldProcess];
    await getWeldMethodList();
  } else if (val === "wpsNo" || val === "recWpq" || val === "deStatus") {
    // 工艺规程&推荐焊工资格
    EditActive.value = 0;
    collapsed.value = false;
    const panelMap = {
      wpsNo: "1",
      recWpq: "2",
      deStatus: "3",
    };
    emits("handleClickWps", {
      open: true,
      activeVal: panelMap[val],
    });
  }
  let index = "";
  tableData.value.forEach((item, i) => {
    item.editField = "";
    if (item.gNo === row.gNo) {
      index = i;
    }
  });
  editRowType.value = {
    name: val,
    index: index,
  };

  tableData.value[index].editField = val;
};

// 表格列的右击功能
const contextMenuVisible = ref(false);
const menuTop = ref(0);
const menuLeft = ref(0);
const currentCellData = reactive({ row: null, column: null, cellValue: "" });
const copiedContextCell = ref({ property: "", value: null });
let colProperty = ""; // 单元格对应的字段属性
const cloneCellValue = (value) => JSON.parse(JSON.stringify(toRaw(value)));
// 单元格右击事件
const handleCellContextMenu = (row, column, cell, event) => {
  console.log("列右击", row, column, cell, event);
  // 阻止浏览器默认右键菜单
  event.preventDefault();
  event.stopPropagation();

  // 2. 记录当前选中的单元格信息
  currentCellData.row = row;
  currentCellData.column = column;
  currentCellData.cellValue = row[column.property];
  colProperty = column.property;

  // 3. 计算菜单位置 (基于鼠标点击位置)
  // 注意：如果表格有滚动条，可能需要考虑 offset
  menuLeft.value = event.clientX;
  menuTop.value = event.clientY;

  // 4. 显示菜单
  contextMenuVisible.value = true;
};
const closeMenu = () => {
  contextMenuVisible.value = false;
};

const handleAction = (action) => {
  console.log(`执行操作: ${action}`, currentCellData.value);

  if (action === "copy") {
    copiedContextCell.value = {
      property: colProperty,
      value: cloneCellValue(currentCellData.cellValue),
    };
    ElMessage.success(`复制成功`);
    closeMenu();
    return;
  } else if (action === "paste") {
    const copiedValue = copiedContextCell.value.value;
    if (copiedValue === null || copiedValue === undefined) {
      ElMessage.warning("没有可粘贴的内容");
      closeMenu();
      return;
    }

    if (copiedContextCell.value.property !== colProperty) {
      ElMessage.warning("只能粘贴到同类型的单元格");
      closeMenu();
      return;
    }
    const { id } = currentCellData.row;
    const index = tableData.value.findIndex((item) => item.id == id);

    if (index === undefined || index < 0 || !tableData.value[index]) return;

    const pastedValue = cloneCellValue(copiedValue);
    tableData.value[index][colProperty] = pastedValue;

    if (colProperty === "baseMaterial") {
      selectBaseMaterial.value = pastedValue;
    } else if (getOptionCellConfig(colProperty)) {
      getOptionCellConfig(colProperty).selectedRef.value = pastedValue;
    }

    currentCellData.cellValue = pastedValue;
  }

  closeMenu();
};

//#region 母材操作逻辑

function searchInfo() {
  const config = getOptionCellConfig();
  if (config) {
    config.fetchOptions();
    return;
  }

  if (!isEditHcMaterial.value && !isEditNdtReq.value) {
    getBaseMaterial();
  }
}

const queryValue = ref("");
// 获取母材待选项数据
async function getBaseMaterial() {
  const { data } = await getBaseMaterialOptions({
    info: queryValue.value,
  });
  const grade = Array.isArray(data?.grade) ? data.grade : [];
  const specs = Array.isArray(data?.specs) ? data.specs : [];

  BaseModel.value = {
    ...(data || {}),
    grade,
    specs,
    specsTop: specs.slice(0, 15),
    specsRest: specs.slice(15),
  };
}

async function getWeldMethodList() {
  const { data } = await getWeldMethodOptions();
  hjList.value = Array.isArray(data) ? data : [];
}
// 收集父行数据用于母材组合统计。
const getParentTableRows = (rows = []) => {
  return (rows || []).filter((row) => isParentRow(row));
};

// 规范化单行母材组合，生成用于比对和展示的结构。
const normalizeBaseMaterialGroup = (baseMaterial = []) => {
  const materials = (Array.isArray(baseMaterial) ? baseMaterial : []).map(
    (item) => formatBaseMaterialText(item)
  );

  return {
    key: materials.join("||"),
    materials,
  };
};

// 统计表格中相同母材组合的出现次数。
const baseMaterialStats = computed(() => {
  const statsMap = new Map();

  getParentTableRows(tableData.value).forEach((row) => {
    const normalized = normalizeBaseMaterialGroup(row?.baseMaterial);
    if (!normalized.key) return;

    if (!statsMap.has(normalized.key)) {
      statsMap.set(normalized.key, {
        key: normalized.key,
        materials: normalized.materials,
        summary: normalized.materials.join(" / "),
        count: 0,
      });
    }

    statsMap.get(normalized.key).count += 1;
  });

  return Array.from(statsMap.values()).sort((a, b) => b.count - a.count);
});

// 拆分父行中的母材组合，统计单个母材项的出现次数。
const singleBaseMaterialStats = computed(() => {
  const statsMap = new Map();

  getParentTableRows(tableData.value).forEach((row) => {
    const normalized = normalizeBaseMaterialGroup(row?.baseMaterial);

    normalized.materials.forEach((material) => {
      const key = String(material ?? "").trim();
      if (!key.trim()) return;

      if (!statsMap.has(key)) {
        statsMap.set(key, {
          key,
          materials: [key],
          summary: key,
          count: 0,
        });
      }

      statsMap.get(key).count += 1;
    });
  });

  return Array.from(statsMap.values()).sort((a, b) => b.count - a.count);
});

const weldMaterialStats = computed(() => {
  const statsMap = new Map();

  getParentTableRows(tableData.value).forEach((row) => {
    const materials = Array.isArray(row?.hcMaterial) ? row.hcMaterial : [];
    if (!materials.length) return;

    const key = materials.join("||");
    if (!statsMap.has(key)) {
      statsMap.set(key, {
        key,
        materials,
        summary: materials.join(" / "),
        count: 0,
      });
    }

    statsMap.get(key).count += 1;
  });

  return Array.from(statsMap.values()).sort((a, b) => b.count - a.count);
});

const singleWeldMaterialStats = computed(() => {
  const statsMap = new Map();

  getParentTableRows(tableData.value).forEach((row) => {
    const materials = Array.isArray(row?.hcMaterial) ? row.hcMaterial : [];

    materials.forEach((material) => {
      const key = String(material ?? "").trim();
      if (!key) return;

      if (!statsMap.has(key)) {
        statsMap.set(key, {
          key,
          materials: [key],
          summary: key,
          count: 0,
        });
      }

      statsMap.get(key).count += 1;
    });
  });

  return Array.from(statsMap.values()).sort((a, b) => b.count - a.count);
});

// 规范化无损检测要求组合，便于底部统计区按组合汇总。
function normalizeNdtReqGroup(ndtReq = []) {
  const materials = Array.isArray(ndtReq) ? ndtReq : [];

  return {
    key: materials.join("||"),
    materials,
  };
}

// 统计表格中相同无损检测要求组合的出现次数。
const ndtReqStats = computed(() => {
  const statsMap = new Map();

  getParentTableRows(tableData.value).forEach((row) => {
    const normalized = normalizeNdtReqGroup(row?.ndtReq);
    if (!normalized.key) return;

    if (!statsMap.has(normalized.key)) {
      statsMap.set(normalized.key, {
        key: normalized.key,
        materials: normalized.materials,
        summary: normalized.materials.join(" / "),
        count: 0,
      });
    }

    statsMap.get(normalized.key).count += 1;
  });

  return Array.from(statsMap.values()).sort((a, b) => b.count - a.count);
});

// 拆分父行中的无损检测要求，统计单项出现次数。
const singleNdtReqStats = computed(() => {
  const statsMap = new Map();

  getParentTableRows(tableData.value).forEach((row) => {
    const normalized = normalizeNdtReqGroup(row?.ndtReq);

    normalized.materials.forEach((item) => {
      const key = String(item ?? "").trim();
      if (!key) return;

      if (!statsMap.has(key)) {
        statsMap.set(key, {
          key,
          materials: [key],
          summary: key,
          count: 0,
        });
      }

      statsMap.get(key).count += 1;
    });
  });

  return Array.from(statsMap.values()).sort((a, b) => b.count - a.count);
});

const bottomLeftStats = computed(() =>
  isEditHcMaterial.value
    ? weldMaterialStats.value
    : isEditNdtReq.value
    ? ndtReqStats.value
    : baseMaterialStats.value
);

const bottomRightStats = computed(() =>
  isEditHcMaterial.value
    ? singleWeldMaterialStats.value
    : isEditNdtReq.value
    ? singleNdtReqStats.value
    : singleBaseMaterialStats.value
);

const getBottomTargetRow = () => {
  const selectedParentRow = selectRow.value.find((row) => isParentRow(row));
  if (selectedParentRow) return selectedParentRow;

  const { index } = editRowType.value;
  if (index === undefined || index < 0) return null;
  return tableData.value[index] || null;
};

const getBottomTargetFieldList = () => {
  const config = getOptionCellConfig();
  const selectedList = config
    ? config.selectedRef.value
    : selectBaseMaterial.value;
  if (Array.isArray(selectedList) && selectedList.length) {
    return selectedList;
  }

  const targetRow = getBottomTargetRow();
  if (!targetRow) return [];

  if (config) {
    return Array.isArray(targetRow?.[config.field])
      ? targetRow[config.field]
      : [];
  }

  return Array.isArray(targetRow?.baseMaterial) ? targetRow.baseMaterial : [];
};

const isBottomLeftCardDisabled = (item) => {
  const currentList = getBottomTargetFieldList();
  const cardList = Array.isArray(item?.materials) ? item.materials : [];
  if (!currentList.length || !cardList.length) return false;

  const currentSet = new Set(
    currentList.map((material) => String(material ?? "").trim())
  );
  return cardList.every((material) =>
    currentSet.has(String(material ?? "").trim())
  );
};

const isBottomRightCardDisabled = (item) => {
  const currentList = getBottomTargetFieldList();
  const summary = String(item?.summary ?? "").trim();
  if (!currentList.length || !summary) return false;

  return currentList.some(
    (material) => String(material ?? "").trim() === summary
  );
};

// 点击底部右侧统计卡片后，快捷把该母材项加入已选区。
const handleQuickAddBaseMaterial = (item) => {
  const materialText = String(item?.summary ?? item ?? "").trim();
  if (!materialText) return;

  const exists = selectBaseMaterial.value.some(
    (material) => String(material ?? "").trim() === materialText
  );
  if (exists) return;

  selectBaseMaterial.value.push(materialText);

  const { index, name } = editRowType.value;
  if (index !== undefined && name) {
    tableData.value[index][name] = selectBaseMaterial.value;
  }
};

// 将待选项快捷加入当前数组型单元格，并同步回表格数据。
function handleQuickAddCurrentOption(item) {
  const config = getOptionCellConfig();
  if (!config) return;

  const materials = Array.isArray(item?.materials) ? item.materials : [];
  if (!materials.length) return;

  let changed = false;
  materials.forEach((itemText) => {
    const optionText = String(itemText ?? "").trim();
    if (!optionText) return;
    if (config.selectedRef.value.includes(optionText)) return;

    config.selectedRef.value.push(optionText);
    config.optionsRef.value = config.optionsRef.value.filter(
      (option) => String(option ?? "").trim() !== optionText
    );
    changed = true;
  });

  if (changed) {
    syncCurrentOptionToRow(config);
  }
}

const handleBottomLeftCardDblClick = (item) => {
  if (isBottomLeftCardDisabled(item)) return;

  if (getOptionCellConfig()) {
    handleQuickAddCurrentOption(item);
    return;
  }

  const materials = Array.isArray(item?.materials) ? item.materials : [];
  if (!materials.length) return;

  let changed = false;
  materials.forEach((material) => {
    const materialText = String(material ?? "").trim();
    if (!materialText) return;
    if (selectBaseMaterial.value.includes(materialText)) return;

    selectBaseMaterial.value.push(materialText);
    changed = true;
  });

  if (changed) {
    const { index, name } = editRowType.value;
    if (index !== undefined && name) {
      tableData.value[index][name] = selectBaseMaterial.value;
    }
  }
};

const handleBottomRightCardClick = (item) => {
  if (isBottomRightCardDisabled(item)) return;

  if (getOptionCellConfig()) {
    handleQuickAddCurrentOption(item);
    return;
  }

  handleQuickAddBaseMaterial(item);
};

// 将 specsTop 和 specsRest 回写为完整 specs，保持三个字段同步。
const syncBaseModelSpecs = () => {
  const specsTop = Array.isArray(BaseModel.value?.specsTop)
    ? BaseModel.value.specsTop
    : [];
  const specsRest = Array.isArray(BaseModel.value?.specsRest)
    ? BaseModel.value.specsRest
    : [];

  BaseModel.value.specs = [...specsTop, ...specsRest];
};

// 将删除出的规格优先插入顶部待选区，超出的顺延到剩余待选区。
const appendRemovedSpecToTopOptions = (material) => {
  const materialText = String(material ?? "").trim();
  const specName = materialText.split(/\s+/).slice(1).join(" ").trim();
  if (!specName) return;

  if (!Array.isArray(BaseModel.value.specsTop)) {
    BaseModel.value.specsTop = [];
  }
  if (!Array.isArray(BaseModel.value.specsRest)) {
    BaseModel.value.specsRest = [];
  }

  const existsInTop = BaseModel.value.specsTop.some(
    (item) => String(item ?? "").trim() === specName
  );
  const existsInRestIndex = BaseModel.value.specsRest.findIndex(
    (item) => String(item ?? "").trim() === specName
  );

  if (existsInTop) {
    syncBaseModelSpecs();
    return;
  }

  if (existsInRestIndex > -1) {
    BaseModel.value.specsRest.splice(existsInRestIndex, 1);
  }

  BaseModel.value.specsTop.unshift(specName);

  if (BaseModel.value.specsTop.length > 15) {
    const overflowSpec = BaseModel.value.specsTop.pop();
    if (overflowSpec) {
      BaseModel.value.specsRest.unshift(overflowSpec);
    }
  }

  syncBaseModelSpecs();
};

// 将删除的母材项拆分后回填到待选牌号和规格中。
const appendRemovedBaseMaterialToOptions = (material) => {
  const materialText = String(material ?? "").trim();
  const [gradeName] = materialText.split(/\s+/);

  if (!Array.isArray(BaseModel.value.grade)) {
    BaseModel.value.grade = [];
  }

  if (
    gradeName &&
    !BaseModel.value.grade.some(
      (item) => String(item ?? "").trim() === gradeName
    )
  ) {
    BaseModel.value.grade.push(gradeName);
  }

  appendRemovedSpecToTopOptions(material);
};

// 选择焊材、母材待选区
const selectbase = (val) => {
  if (getOptionCellConfig()) {
    addCurrentOptionItem(val);
    return;
  }

  selectBaseModel.value = val;
  selectbaseType.value = "";
};

//选择母材规格
const changeJtModel = (val) => {
  selectbaseType.value = val;
  if (!selectBaseModel.value) {
    return ElMessage.warning("请先选择母材牌号");
  }
  const newValue = `${selectBaseModel.value ?? ""} ${val ?? ""}`.trim();
  if (!newValue) return;

  // 检查是否已存在（纯文本相同视为重复）
  const isExist = selectBaseMaterial.value.some(
    (item) => String(item ?? "").trim() === newValue
  );

  if (isExist) {
    ElMessage.warning("当前所选信息已存在");
    return;
  }

  selectBaseMaterial.value.push(newValue);
  const { index, name } = editRowType.value;
  if (index !== undefined && name) {
    tableData.value[index][name] = selectBaseMaterial.value;
    if (isNewParentRowId(tableData.value[index].id)) {
      tableData.value[index].children.forEach((child) => {
        child[name] = [...selectBaseMaterial.value];
      });
    }
  }
};

//双击删除已选择的母材
const delhanderbase = (val) => {
  // 将删除的母材拆分后回填到待选牌号和规格中。
  // appendRemovedBaseMaterialToOptions(val);
  selectBaseMaterial.value = selectBaseMaterial.value.filter(
    (item) => String(item ?? "").trim() !== String(val ?? "").trim()
  );
  // 同步到 tableData
  const { index, name } = editRowType.value;
  if (index !== undefined && name) {
    tableData.value[index][name] = selectBaseMaterial.value;
  }
  clearBaseMaterialSelection();
};
// 清除当前选中状态
function clearBaseMaterialSelection() {
  selectbaseType.value = "";
  selectBaseModel.value = "";
}
//#endregion

// #region 焊接材料逻辑
const hcMaterialList = ref([]);
async function getHcMaterialOptions() {
  const { data } = await getWeldMaterialOptions({
    info: queryValue.value,
  });
  hcMaterialList.value = Array.isArray(data) ? data : [];
  removeSelectedCurrentOptionsFromList(getOptionCellConfig("hcMaterial"));
}

// 已选和待选共用删除入口，按当前编辑字段分发到对应逻辑。
function removeCurrentOptionItem(value) {
  removeCurrentOption(value);
}

// #endregion

// #region 无损检测要求逻辑

// 获取无损检测要求待选项
const ndtList = ref([]);
async function getNdtList() {
  const { data } = await getNdtReqOptions({
    info: queryValue.value,
  });
  ndtList.value = Array.isArray(data) ? data : [];
  removeSelectedCurrentOptionsFromList(getOptionCellConfig("ndtReq"));
}

// 将当前数组型单元格的已选数据同步回表格父行，便于后续按配置继续扩展。
function syncCurrentOptionToRow(config = getOptionCellConfig()) {
  if (!config) return;

  const { index, name } = editRowType.value;
  if (index === undefined || index < 0 || name !== config.field) return;
  if (!tableData.value[index]) return;

  tableData.value[index][name] = [...config.selectedRef.value];

  if (isNewParentRowId(tableData.value[index].id)) {
    tableData.value[index].children.forEach((child) => {
      child[name] = [...config.selectedRef.value];
    });
  }
}

// 已选中的数组型单元格内容从待选列表里批量剔除。
function removeSelectedCurrentOptionsFromList(config = getOptionCellConfig()) {
  if (!config) return;

  const selectedSet = new Set(
    config.selectedRef.value.map((item) => String(item ?? "").trim())
  );

  config.optionsRef.value = config.optionsRef.value.filter(
    (item) => !selectedSet.has(String(item ?? "").trim())
  );
}

// 双击待选项后加入当前数组型单元格，并同步待选区和表格数据。
function addCurrentOptionItem(value, config = getOptionCellConfig()) {
  if (!config) return;

  const optionText = String(value ?? "").trim();
  if (!optionText) return;

  if (!config.selectedRef.value.includes(optionText)) {
    config.selectedRef.value.push(optionText);
    config.optionsRef.value = config.optionsRef.value.filter(
      (item) => String(item ?? "").trim() !== optionText
    );
    syncCurrentOptionToRow(config);
  }
}

// 双击已选项后移除当前数组型单元格中的值，并回填到待选列表。
function removeCurrentOption(value, config = getOptionCellConfig()) {
  if (!config) return;

  const optionText = String(value ?? "").trim();
  if (!optionText) return;

  config.selectedRef.value = config.selectedRef.value.filter(
    (item) => String(item ?? "").trim() !== optionText
  );

  const exists = config.optionsRef.value.some(
    (item) => String(item ?? "").trim() === optionText
  );
  if (!exists) {
    config.optionsRef.value.unshift(optionText);
  }

  syncCurrentOptionToRow(config);
}
// #endregion

//表格列改变
const handleCellUpdate = (row, column, value) => {};

//表格排序
const handleSortChange = (sortInfo) => {};

//双击已选中编号去为确定
const handleTagDbClick = async (tag) => {
  console.log("双击标签", tag);
  const { index, name } = editRowType.value;
  if (index === undefined || name !== "hfNo" || !tableData.value[index]) return;
  const row = tableData.value[index];
  if (!isParentRow(row)) return;

  const currentTags = uniqTags(parseHfTags(row.hfNo));
  if (!currentTags.includes(tag)) return;
  const nextTags = currentTags.filter((val) => val !== tag);
  const deleteIds = collectRemovedChildIds(row.children || [], [tag]);
  if (!nextTags.length && isPersistedParentId(row.id)) {
    deleteIds.push(row.id);
  }
  const deleteSuccess = await syncDeleteNodeRows(deleteIds);
  if (!deleteSuccess) {
    ElMessage.error("删除接口同步失败");
    return;
  }

  const currentChild = (row.children || []).find(
    (child) => String(child?.hfNo ?? "").trim() === String(tag).trim()
  );
  appendTagsToUnTags([
    {
      name: tag,
      version: getUnTagVersion(currentChild?.revStatus ?? row?.revStatus),
    },
  ]);
  removeCodesFromUnTags(nextTags);

  if (!nextTags.length) {
    tableData.value.splice(index, 1);
    recalcOutlineNos();
    editRowType.value = {
      ...editRowType.value,
      index: -1,
    };
    selectTags.value = [];
    textarea.value = "";
    return;
  }

  selectTags.value = nextTags;
  textarea.value = nextTags.join(",");
  tableData.value[index][name] = nextTags.join(",");
  if (nextTags.length > 1) {
    splitParentToChildren(index, name, nextTags);
  } else {
    tableData.value[index].children = null;
  }
  markParentHfChanged(tableData.value[index], true);
};

//双击未确定添加到编号内从未确定删除本数据
const handleDoubleClick = (row) => {
  const tagName = String(row?.name ?? row ?? "").trim();
  if (!tagName) return;

  if (!selectTags.value.includes(tagName)) {
    selectTags.value.push(tagName);
  }
  removeCodesFromUnTags([tagName]);
  const { index, name } = editRowType.value;
  if (index !== undefined && name) {
    tableData.value[index][name] = selectTags.value.join(",");
  }
  splitParentToChildren(index, name);
};

// 添加编号标签到未确定项标签
const appendTagsToUnTags = (tags = []) => {
  tags.forEach((tag) => {
    const tagName = String(tag?.name ?? tag ?? "").trim();
    if (!tagName) return;

    const version = String(tag?.version ?? getUnTagVersion(tag?.revStatus));
    const firstLetter = tagName.charAt(0).toLowerCase();
    const targetArrayIndex = unTags.value.findIndex((group) =>
      (group.codeArr || []).some(
        (val) =>
          String(val?.name ?? "")
            .charAt(0)
            .toLowerCase() === firstLetter
      )
    );

    if (targetArrayIndex !== -1) {
      const exists = (unTags.value[targetArrayIndex].codeArr || []).some(
        (item) => String(item?.name ?? "").trim() === tagName
      );
      if (!exists) {
        unTags.value[targetArrayIndex].codeArr.push({
          name: tagName,
          version,
        });
      }
    } else {
      unTags.value.push({
        id: 0,
        codeArr: [
          {
            name: tagName,
            version,
          },
        ],
      });
    }
  });
};

// 获取接头编号未确定项
async function getUnTags() {
  const { data } = await getHfNoUnTags();
  unTags.value = data || [];
}

//选中焊接方法
const selectHj = (val) => {
  const weldName = String(val ?? "").trim();
  if (!weldName) return;

  const nameIndex = hjactive.value.findIndex((name) => name === weldName);
  if (nameIndex !== -1) {
    // 如果存在，则删除
    hjactive.value.splice(nameIndex, 1);
  } else {
    // 如果不存在，则添加
    hjactive.value.push(weldName);
  }

  const { index, name } = editRowType.value;
  if (index !== undefined && index > -1 && name === "weldProcess") {
    tableData.value[index][name] = [...hjactive.value];
    if (isNewParentRowId(tableData.value[index].id)) {
      tableData.value[index].children.forEach((child) => {
        child[name] = [...hjactive.value];
      });
    }
  }
};

//#region 表格crud
//-------------------------header操作方法-------------------------/
//新增空行数据
const createEmptyParentRow = () => ({
  id: `new_${Date.now()}_${Math.random().toString(16).slice(2, 8)}`,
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
});

const promoteTempRow = (row) => {
  if (!row?.__isTempRow) return;
  row.__isTempRow = false;
  recalcOutlineNos();
};

const activateInsertedRow = async (row, index) => {
  tableData.value.forEach((item) => {
    item.editField = "";
  });
  row.editField = "hfNo";
  editRowType.value = {
    name: "hfNo",
    index,
  };
  EditActive.value = 1;
  textarea.value = "";
  selectTags.value = [];
  selectBaseMaterial.value = [];
  selectHcMaterial.value = [];
  selectNdtReq.value = [];
  await nextTick();
  customTableRef.value?.setCurrentRow?.(row);
  customTableRef.value?.getTableRef?.()?.doLayout?.();
};

const addTableList = () => {
  tableData.value.push({
    gNo: tableData.value[tableData.value.length - 1].gNo + 1,
    hfNo: "",
    id: tableData.value[tableData.value.length - 1].gNo + 1,
  });
  tableData.value.map((item) => {
    item.editField = "";
  });
  tableData.value[tableData.value.length - 1].editField = "hfNo";
  editRowType.value = {
    name: "hfNo",
    index: tableData.value.length - 1,
  };
};

// 在选中行下方新增一行
const addTableListBelowSelected = async () => {
  const selectedRow = selectRow.value.find((item) => isParentRow(item));
  if (!selectedRow) {
    ElMessage.warning("请先选中一行数据");
    return;
  }

  const selectedIndex = tableData.value.findIndex(
    (item) => item.id === selectedRow.id
  );
  if (selectedIndex === -1) {
    ElMessage.warning("未找到选中行");
    return;
  }

  const newRow = createEmptyParentRow();
  tableData.value.splice(selectedIndex + 1, 0, newRow);
  await activateInsertedRow(newRow, selectedIndex + 1);
};

//删除
const deleteRow = async () => {
  if (!selectRow.value.length) return ElMessage.warning("无选中数据");
  const parentRows = selectRow.value.filter((item) => isParentRow(item));
  const childRows = selectRow.value.filter((item) => !isParentRow(item));
  console.log("选中的子行数据", childRows);

  const canDelChildRow = (row) => {
    const revStatus = String(row?.revStatus ?? "").trim();
    const match = revStatus.match(/(\d+)$/);
    if (!match) return false;
    return ["1", "5"].includes(match[1]);
  };
  const invalidChildRowFromParent = parentRows
    .flatMap((item) => (Array.isArray(item.children) ? item.children : []))
    .find((item) => !canDelChildRow(item));

  if (invalidChildRowFromParent) {
    ElMessage.warning(
      `${invalidChildRowFromParent.hfNo || "S行"}接头处于不可编辑状态，操作有误`
    );
    return;
  }

  const invalidChildRow = childRows.find((item) => !canDelChildRow(item));
  if (invalidChildRow) {
    ElMessage.warning(
      `${invalidChildRow.hfNo || "S行"}接头处于不可编辑状态，操作有误`
    );
    return;
  }
  const getDeleteKey = (row) => row?.id ?? row?.gNo ?? row?.gNo;
  const deleteParentKeys = new Set(
    parentRows.map((item) => getDeleteKey(item))
  );
  const deleteChildKeys = new Set(childRows.map((item) => getDeleteKey(item)));
  const affectedParentKeys = new Set([
    ...parentRows.map((item) => getDeleteKey(item)),
    ...tableData.value
      .filter(
        (item) =>
          Array.isArray(item.children) &&
          item.children.some((child) =>
            deleteChildKeys.has(getDeleteKey(child))
          )
      )
      .map((item) => getDeleteKey(item)),
  ]);
  const deletedChildTags = childRows.map((item) => item?.hfNo);
  const currentEditRow = tableData.value[editRowType.value.index];
  const currentEditRowKey = currentEditRow
    ? getDeleteKey(currentEditRow)
    : null;
  const currentEditField = editRowType.value.name;
  const ids = [...parentRows, ...childRows]
    .map((item) => item?.id)
    .filter(
      (id) => Boolean(id) && !isNewParentRowId(id) && !isNewChildRowId(id)
    )
    .join(",");

  if (ids) {
    const res = await deleteNodeRows(ids);
    console.log("删除接口返回===>", res);
    if (res.code === 200) {
      ElMessage.success("删除成功");
    } else {
      ElMessage.error("删除失败");
    }
  }

  tableData.value = tableData.value
    .filter((item) => isParentRow(item))
    .filter((item) => !deleteParentKeys.has(getDeleteKey(item)))
    .map((item) => {
      if (!Array.isArray(item.children) || item.children.length === 0) {
        return item;
      }

      const nextChildren = item.children.filter(
        (child) => !deleteChildKeys.has(getDeleteKey(child))
      );

      return {
        ...item,
        hfNo: nextChildren.map((child) => child.hfNo).join(","),
        children: nextChildren.length ? nextChildren : null,
      };
    });
  tableData.value.forEach((item) => {
    if (affectedParentKeys.has(getDeleteKey(item))) {
      markParentHfChanged(item, true);
    }
  });
  recalcOutlineNos();

  appendTagsToUnTags(deletedChildTags);

  if (currentEditField === "hfNo" && currentEditRowKey) {
    if (deleteParentKeys.has(currentEditRowKey)) {
      textarea.value = "";
      selectTags.value = [];
      editRowType.value = {
        ...editRowType.value,
        index: -1,
      };
      return;
    }

    const nextIndex = tableData.value.findIndex(
      (item) => getDeleteKey(item) === currentEditRowKey
    );

    if (nextIndex > -1 && affectedParentKeys.has(currentEditRowKey)) {
      const nextRow = tableData.value[nextIndex];
      const nextTags = String(nextRow?.hfNo ?? "")
        .split(",")
        .map((item) => item.trim());

      editRowType.value = {
        ...editRowType.value,
        index: nextIndex,
      };
      textarea.value = nextTags.join(",");
      selectTags.value = nextTags;
      removeCodesFromUnTags(nextTags);
    }
  }
};

// 重置数据
function clearHandlerData() {
  textarea.value = "";
  selectTags.value = [];
  hjactive.value = [];
  selectBaseMaterial.value = [];
  selectHcMaterial.value = [];
  selectNdtReq.value = [];
  // unTags.value = [];
  editRowType.value = {
    name: "",
    index: -1,
  };
  tableData.value.forEach((item) => {
    // 重置选中框
    item.editField = "";
    // 重置G行背景色
    item.__hfChanged = false;
  });
}

async function getList() {
  const { data } = await getNodeList({
    name: props.currentSearchText,
  });
  tableData.value = (data || []).map((item) => ({
    ...item,
    recWpq: normalizeRecWpqValue(item?.recWpq),
    __originFields: buildRowFieldSnapshot(item),
    children: Array.isArray(item?.children)
      ? item.children.map((child) => ({
          ...child,
          recWpq: normalizeRecWpqValue(child?.recWpq),
          __originFields: buildRowFieldSnapshot(child),
        }))
      : item.children,
    __hfChanged: Boolean(item?.hfChanged),
  }));
  await nextTick();
  recalcOutlineNos();
  clearHandlerData();
}

const isNewParentRowId = (id) => String(id ?? "").startsWith("new_");

const isNewChildRowId = (id) => String(id ?? "").includes("_child_");

const buildSaveTableData = (rows = []) =>
  JSON.parse(JSON.stringify(rows)).map((row) => {
    if (isNewParentRowId(row.id)) {
      row.id = "";
    }

    if (Array.isArray(row.children) && row.children.length) {
      row.children = row.children.map((child) => {
        if (isNewChildRowId(child.id)) {
          child.id = "";
        }
        return child;
      });
    }

    return row;
  });

// 保存
const saveData = async () => {
  const payload = buildSaveTableData(tableData.value);
  const { data } = await saveNodeList(payload);
  console.log("保存数据", data);
  ElMessage.success("保存成功");
  clearHandlerData();
  setLineVersionStatus();
};
// 修改版本状态
function setLineVersionStatus() {
  tableData.value.forEach((item) => {
    if (item?.children?.length) {
      item.children.forEach((child) => {
        if (child.revStatus.endsWith("1")) {
          child.revStatus = child.revStatus.replace(/1$/, "2");
        } else if (
          child.revStatus.endsWith("8") ||
          child.revStatus.endsWith("9")
        ) {
          child.revStatus = child.revStatus.replace(/8|9$/, "1");
        }
      });
    }
  });
}
//#endregion

//暴露方法给父组件新增
defineExpose({
  addTableList,
  addTableListBelowSelected,
  deleteRow,
  getList,
  saveData,
  showGridIcon,
});

onMounted(() => {
  // 获取数据
  getList();
  getUnTags();
  getBaseMaterial();
  getWeldMethodList();
  getHcMaterialOptions();
  getNdtList();
});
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
</style>
