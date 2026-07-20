<template>
  <div class="container">
    <!-- 自定义表格 -->
    <div class="table-wrapper" style="overflow: hidden" ref="tableContainerRef">
      <el-table
        ref="tableRef"
        :data="singleRow"
        style="width: 100%; margin-bottom: 20px"
        row-key="id"
        :row-style="{ height: '54px' }"
        :header-row-style="{ height: '50px' }"
        highlight-current-row
        v-if="activeTab === '0'"
        :key="tableKey"
        class="main-table"
        resizable
        border
        :cell-style="{ borderColor: 'transparent', textAlign: 'left' }"
        table-layout="auto"
        max-height="100%"
      >
        <el-table-column
          v-for="column in tableColumns"
          :key="column.index"
          :prop="column.prop"
          :label="column.label"
          :class="{ 'auto-width-column': column.autoWidth }"
          :width="column.width"
          :min-width="column.minWidth"
          resizable
        >
          <template #header="scope">
            <div class="header-with-hint" style="cursor: move">
              {{ scope.column.label }}
            </div>
            <div class="drag-hint-icon"></div>
          </template>
          <template #default="scope">
            <!--C区如果是核心组件进度列-->
            <div
              v-if="column.prop === 'planStatus'"
              class="progress"
              @click="openTable"
            >
              <div
                v-for="(item, indexs) in scope.row.coreProgresss"
                :key="indexs"
                class="progress-list"
              >
                <div
                  class="progress-list-item"
                  :style="{ width: item.width ? item.width : 'auto' }"
                >
                  <div
                    class="progress-bar"
                    :style="{
                      width:
                        item.partProgressValue * 100
                          ? item.partProgressValue * 100 + '%'
                          : 0,
                      background: colorList[indexs],
                      opacity: 0.5,
                    }"
                  ></div>
                  <div class="progress-text">{{ item.partDesc }}</div>
                </div>
                <div class="progress-desc">
                  <!-- {{ item.partProgressValue * 100 }}% -->
                  {{ item.completedProcesses }}/{{ item.totalProcesses }}
                </div>
              </div>
            </div>
            <div v-else-if="column.prop === 'partName'" class="part-name">
              <span>查看</span>
            </div>
            <div
              class="progress-cell"
              :style="{ '--progress': scope.row.totalProcessses }"
              v-else-if="column.prop === 'billNumber'"
            >
              {{ scope.row.orderNumber }} <br />{{ scope.row.billNumber }}
              <br />{{ scope.row.projectName }}
            </div>
          </template>
        </el-table-column>
      </el-table>
      <div class="node-table">
        <div class="node-table-left" style="height: 100%">
          <!-- D区 -->
          <el-table
            ref="childTableRef"
            :data="childTableData"
            style="width: 100%; margin-bottom: 20px"
            row-key="partStructureIid"
            :row-style="{ height: '54px' }"
            :header-row-style="{ height: '50px' }"
            highlight-current-row
            table-layout="auto"
            @cell-click="handleCellClick"
            @row-click="handleRowClick"
            :tree-props="{
              children: 'childList',
              hasChildren: (row) => row.hasChild === '1',
            }"
            :row-class-name="rowClassName"
            :cell-style="{
              borderColor: 'transparent',
              borderRight: 'none',
              borderBottom: '2px solid #333',
            }"
            max-height="calc(100vh - 350px)"
            @row-dblclick="handleRowDblclick"
          >
            <!--序号列:index="indexMethod"-->
            <el-table-column
              type="index"
              label="序"
              width="80"
              fixed="left"
              align="center"
              class-name="index-column"
            >
              <template #default="{ $index, row }">
                <div
                  class="index-cell"
                  :class="{ 'has-children': row.hasChild === '1' }"
                >
                  {{ computeIndex($index) }}
                </div>
              </template>
              <template #header="scope">
                <div
                  class="header-with-hint"
                  style="cursor: move; text-align: center"
                >
                  {{ scope.column.label }}
                </div>
                <div class="drag-hint-icon"></div>
              </template>
            </el-table-column>
            <el-table-column
              v-for="(column, index) in childTableColumns"
              :key="index"
              :prop="column.prop"
              :label="column.label"
              :width="column.width"
              :fixed="column.fixed"
              resizable
              :align="column.prop === 'orderNumber' ? 'right' : 'left'"
              :class="{ 'auto-width-column': column.autoWidth }"
              :min-width="column.minWidth"
              :class-name="column.className"
            >
              <template #default="scope">
                <!--如果是件号列-->
                <div
                  v-if="column.prop === 'partNumber'"
                  style="display: flex; justify-content: space-between"
                >
                  <div>{{ scope.row.partNumber }}</div>
                  <el-button
                    type="primary"
                    v-if="scope.$index === 0"
                    @click="handleShowChange(scope.row)"
                    >查看</el-button
                  >
                  <div v-if="scope.$index !== 0" style="font-size: 14px">
                    [{{ scope.row.procSpare }}]
                  </div>
                </div>
                <!--如果是件名称图号列-->
                <div v-if="column.prop === 'partDrawing'">
                  <div
                    :style="{
                      textAlign: isChinese(scope.row.drawingNumber)
                        ? 'center'
                        : 'left',
                    }"
                  >
                    {{ scope.row.partDescription }}
                    <br />
                    <el-button
                      link
                      type="primary"
                      style="text-decoration: underline"
                      @click="getTokenAndOpenViewer(scope.row.drawingNumber)"
                      >{{ scope.row.drawingNumber }}</el-button
                    >
                  </div>
                </div>
                <!--如果是节点工序进度列-->
                <div v-if="column.prop === 'planStatus'" class="node">
                  <div class="tag-container">
                    <div
                      v-for="(item, indexs) in scope.row.nodeList"
                      :key="indexs"
                      style="
                        display: flex;
                        align-items: center;
                        position: relative;
                      "
                    >
                      <!--如果节点样式是3 外部工序 胶囊样式-->
                      <div v-if="item.blockType === '3'">
                        <div
                          class="capsule-list progress-cell"
                          @dblclick="
                            handleNodeDbClick(
                              scope.row,
                              item.procIid,
                              item.nodeIid
                            )
                          "
                        >
                          <!--胶囊左半圆状态 0 未发出，1 部分发出， 2 全部发出-->
                          <div
                            class="capsule-list-left"
                            :style="{
                              background: capsuleColor(
                                item.blockStatus,
                                'left'
                              ),
                            }"
                          ></div>
                          <div
                            class="capsule-list-middle"
                            :style="{
                              background: capsuleColor(
                                item.blockStatus,
                                'middle'
                              ),
                            }"
                          >
                            {{ item.abbrev }}
                          </div>
                          <!--胶囊右半圆状态 0 未发出，1 部分领， 2 全部领-->
                          <div
                            class="capsule-list-right"
                            :style="{
                              background: capsuleColor(
                                item.blockStatus,
                                'right'
                              ),
                            }"
                          ></div>
                        </div>
                      </div>
                      <!--如果节点样式是1 节点 跑道样式-->
                      <div v-if="item.blockType === '1'">
                        <div
                          :class="['node-list', 'node-item']"
                          :style="{
                            'background-color':
                              nodeColor(item.blockStatus) + ' !important',
                            position: 'relative',
                            zIndex: 1,
                          }"
                          @dblclick="
                            handleNodeDbClick(
                              scope.row,
                              item.procIid,
                              item.nodeIid
                            )
                          "
                        >
                          <!-- 进度蒙版 -->
                          <div
                            v-if="
                              item.blockProgress > 0 && item.blockStatus === 1
                            "
                            :style="{
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              height: '100%',
                              'border-radius':
                                item.blockProgress >= 100
                                  ? '20px'
                                  : '20px 0 0 20px',
                              width: item.blockProgress + '%',
                              'background-color': 'rgba(14, 134, 209, 0.4)',
                              'z-index': 2,
                              'max-width': '100%',
                            }"
                          ></div>
                          <div>{{ item.abbrev }}</div>
                        </div>
                      </div>
                      <!--如果节点样式是2 内部工序 方框样式-->
                      <div v-if="item.blockType === '2'">
                        <div
                          :class="['order-list', 'node-item-block']"
                          :style="{
                            'background-color':
                              nodeColor(item.blockStatus) + ' !important',
                            position: 'relative',
                            zIndex: 1,
                          }"
                          @dblclick="
                            handleNodeDbClick(
                              scope.row,
                              item.procIid,
                              item.nodeIid
                            )
                          "
                        >
                          <!-- 进度蒙版 -->
                          <div
                            v-if="
                              item.blockProgress > 0 && item.blockStatus === 1
                            "
                            :style="{
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              height: '100%',
                              width: item.blockProgress + '%',
                              'background-color': 'rgba(14, 134, 209, 0.4)',
                              'z-index': 2,
                              'max-width': '100%',
                            }"
                          ></div>
                          <div :style="{ 'z-index': 3 }">
                            {{ item.abbrev }}
                          </div>
                        </div>
                      </div>
                      <!-- <div
                        class="arrow"
                        v-if="indexs < scope.row.nodeList.length - 1"
                      >
                        →
                      </div> -->
                      <el-icon
                        v-if="indexs < scope.row.nodeList.length - 1"
                        color="#94A0BB"
                        style="margin-left: 4px"
                        :size="18"
                      >
                        <Right />
                      </el-icon>
                    </div>
                  </div>
                </div>
                <!-- 零件备注列 -->
                <div
                  v-if="column.prop === 'remark'"
                  style="
                    display: flex;
                    align-items: center;
                    width: 100%;
                    position: relative;
                    min-height: 32px;
                  "
                >
                  <span
                    style="
                      flex: 1;
                      white-space: nowrap;
                      overflow: hidden;
                      text-overflow: ellipsis;
                      padding-right: 30px;
                    "
                  >
                    {{ scope.row.remark }}
                  </span>
                  <el-icon
                    style="
                      position: absolute;
                      right: 0;
                      top: 50%;
                      transform: translateY(-50%);
                      cursor: pointer;
                    "
                    @click="handleEdit(scope.row, '零组件')"
                  >
                    <Edit />
                  </el-icon>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </div>

        <!-- F区 -->
        <div class="node-table-right">
          <el-table
            :data="rightChildTableData"
            :show-header="false"
            style="width: 100%; overflow-x: auto"
            max-height="calc(100vh - 350px)"
          >
            <el-table-column
              prop="partsName"
              label="件号+件名称"
              show-overflow-tooltip
              class-name="parts-name-column"
            >
              <template #default="scope">
                <div
                  class="no-wrap parts-name-column-list f14"
                  :style="{
                    background: scope.row.materialStatus ? '#bcd5b9' : '#fff',
                    textAlign: 'left',
                  }"
                >
                  {{ scope.row.partsName }}
                </div>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>
    </div>
    <!-- 底部抽屉 -->
    <el-drawer
      v-model="drawer"
      size="80%"
      :direction="direction"
      :append-to-body="false"
      :style="{ width: drawerWidth }"
      :show-close="false"
      @close="handleDrawerClose"
    >
      <div
        class="drawer-container"
        style="
          display: flex;
          flex-direction: column;
          height: 100%;
          overflow: hidden;
        "
      >
        <div style="flex-shrink: 0; color: #333; margin-bottom: 10px">
          <span style="margin-right: 10px"
            >清单号：{{ selectRow?.billNumber }}</span
          >
          <span style="margin-right: 10px"
            >令号：{{ selectRow?.orderNumber }}</span
          >
          <span style="margin-right: 10px"
            >部件名：{{ singleRow[0].componentName }}</span
          >
          <span style="margin-right: 10px"
            >项目名：{{ singleRow[0].projectName }}</span
          >
          <span style="margin-right: 10px"
            >件号：{{ selectRow?.partNumber }}</span
          >
          <span style="margin-right: 10px"
            >件名称：{{ selectRow?.partDescription }}</span
          >
          <!-- {{ selectRow }} -->
        </div>

        <!-- E1区域 -->
        <div
          class="pro-list-node"
          v-if="proListNode.length > 0"
          style="flex-shrink: 0"
        >
          <div
            v-for="(item, index) in proListNode"
            :key="index"
            class="pro-list-node-item"
          >
            <div
              :class="[
                'pro-list-node-item-title',
                {
                  'blue-box':
                    activeId === item.nodeIid || activeId === item.procIid,
                  'black-box':
                    activeId !== item.nodeIid && activeId !== item.procIid,
                },
              ]"
              @click="handleClickNode(item.nodeIid, item.procIid)"
              :ref="`${item.brev}Ref`"
            >
              {{ item.abbrev }}
            </div>
            <div
              class="arrow"
              style="margin-right: 4px"
              v-if="index < proListNode.length - 1"
            >
              &mdash;&mdash;&mdash;
            </div>
          </div>
        </div>

        <!-- E2区域 -->
        <div class="table-wrapper" style="flex-grow: 1; overflow: hidden">
          、
          <!-- max-height="calc(100vh - 400px)" -->
          <el-table
            ref="processTableRef"
            :data="processTableList"
            style="width: 100%; height: calc(100% - 100px)"
            row-key="id"
            :row-style="{ height: '54px' }"
            :header-row-style="{ height: '50px' }"
            :header-cell-style="{ textAlign: 'center' }"
            highlight-current-row
            class="node-table-bottom"
            :cell-style="{
              borderColor: 'transparent',
              borderRight: 'none',
              borderBottom: '2px solid #333',
              textAlign: 'left',
            }"
            @row-contextmenu="handleRightClickOperation"
            resizable
          >
            <el-table-column
              v-for="(column, index) in processTableColumns"
              :key="index"
              :prop="column.prop"
              :label="column.label"
              :width="column.width"
              resizable
              show-overflow-tooltip
              class-name="custom-table-tooltip"
            >
              <template #default="scope">
                <!--如果是序号列-->
                <div
                  v-if="column.prop === 'procSeq'"
                  style="padding-left: 15px"
                >
                  {{ scope.row.procSeq }}
                </div>
                <!-- 类别 -->
                <div v-if="column.prop === 'procType'">
                  {{ getDeliveryDate(scope.row.procType) }}
                </div>
                <!-- 接头描述 -->
                <div
                  v-if="column.prop === 'weldDescription'"
                  style="
                    display: flex;
                    position: relative;
                    align-items: center;
                    width: 100%;
                    padding-right: 30px;
                    min-height: 32px;
                  "
                >
                  <!--接头描述文本-->
                  <div
                    class="no-wrap"
                    :title="scope.row.weldDescription"
                    style="
                      flex: 1;
                      overflow: hidden;
                      white-space: nowrap;
                      text-overflow: ellipsis;
                      padding-right: 8px;
                    "
                    v-if="scope.row.weldDescription"
                  >
                    {{
                      scope.row.weldDescription.length > 10
                        ? scope.row.weldDescription.slice(0, 10) + "..."
                        : scope.row.weldDescription
                    }}
                  </div>
                  <!-- 当没有描述文本时，添加占位空间 -->
                  <div v-else style="flex: 1"></div>
                  <!-- ICON按钮 -->
                  <el-button
                    v-if="scope.row.procType !== '0'"
                    icon="Plus"
                    size="small"
                    style="
                      position: absolute;
                      right: 0;
                      top: 50%;
                      transform: translateY(-50%);
                      width: 24px;
                      height: 24px;
                      padding: 0;
                      z-index: 1;
                      border: 1px solid;
                    "
                    type="primary"
                    @click="handleAddHf(scope.row)"
                  />
                </div>
                <!-- 工序 -->
                <div
                  v-else-if="column.prop === 'procAbbrev'"
                  :style="{ background: nodeColorN(scope.row.procState) }"
                  class="process-column-cell"
                  style="display: flex; align-items: center; gap: 8px"
                >
                  <el-tag v-if="scope.row.procCustomFlag === '1'" type="primary"
                    >外</el-tag
                  >
                  <div>{{ scope.row.procAbbrev }}</div>
                </div>
                <!-- 生成操作 -->
                <div v-if="column.prop === 'billNumber'" style="display: flex">
                  <el-button
                    v-if="scope.row.status === 0"
                    type="primary"
                    class="button-primary"
                    @click.stop="changeActive(scope.row)"
                    >激活</el-button
                  >
                  <el-button
                    v-else-if="scope.row.status === 1"
                    type="info"
                    disabled
                    style="
                      background-color: #f4f4f5;
                      color: #909399;
                      border: 1px solid #d3d4d6;
                      width: 80px;
                    "
                    >不可激活</el-button
                  >
                  <el-button
                    v-else-if="scope.row.status === 2"
                    type="info"
                    disabled
                    style="
                      background-color: #f4f4f5;
                      color: #909399;
                      border: 1px solid #d3d4d6;
                      width: 80px;
                    "
                    >已激活</el-button
                  >
                </div>
                <!-- 指定设备 -->
                <div v-else-if="column.prop === 'procEquip'">
                  <el-select
                    v-model="scope.row.procEquip"
                    placeholder="请选择设备"
                    size="large"
                    style="width: 240px"
                    @change="handleSelectChange(scope.row)"
                  >
                    <el-option
                      v-for="dict in sys_device_type"
                      :key="dict.value"
                      :label="dict.label"
                      :value="dict.label"
                    />
                  </el-select>
                </div>
                <!-- 备注 -->
                <div
                  v-if="column.prop === 'remark'"
                  style="
                    display: flex;
                    position: relative;
                    align-items: center;
                    width: 100%;
                    padding-right: 30px;
                    min-height: 32px;
                  "
                >
                  <div
                    class="no-wrap"
                    :title="scope.row.remark"
                    style="
                      flex: 1;
                      overflow: hidden;
                      white-space: nowrap;
                      text-overflow: ellipsis;
                      padding-right: 8px;
                    "
                    v-if="scope.row.remark"
                  >
                    {{ scope.row.remark }}
                  </div>

                  <!-- 当没有描述文本时，添加占位空间 -->
                  <div v-else style="flex: 1"></div>

                  <el-icon
                    size="small"
                    style="
                      cursor: pointer;
                      position: absolute;
                      right: 0;
                      top: 50%;
                      transform: translateY(-50%);
                      padding: 0;
                      z-index: 1;
                    "
                    @click="handleEdit(scope.row, '工序')"
                  >
                    <Edit />
                  </el-icon>
                </div>
                <!--状态-->
                <div v-if="column.prop === 'procState'">
                  <div v-if="scope.row.procState === '0'">未开始</div>
                  <div v-if="scope.row.procState === '1'">已执行</div>
                  <div v-if="scope.row.procState === '2'">完成</div>
                  <div v-if="scope.row.procState === '5'">关闭</div>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>

      <!-- <div class="drawer-content">

      </div> -->
    </el-drawer>
    <!-- 右键菜单操作 -->
    <div
      v-show="showContextOperate"
      class="context-menu"
      id="context-menu"
      :style="{
        top: contextMenuPosition.y - 80 + 'px',
        left: contextMenuPosition.x + 'px',
      }"
    >
      <div class="context-menu-item" @click="changeProcessStatus('addTop')">
        添加工序-在前一行
      </div>
      <div class="context-menu-item" @click="changeProcessStatus('addNext')">
        添加工序-在下一行
      </div>
      <div
        :class="[
          'context-menu-item',
          rightMenuData.procAddFlag === '1' ? '' : 'disabled',
        ]"
        @click="
          rightMenuData.procAddFlag === '1' &&
            deleteProcess(rightMenuData.procAddFlag)
        "
      >
        删除工序
      </div>
      <div
        :class="[
          'context-menu-item',
          rightMenuData.procCustomFlag === '0' && rightMenuData.status === 0
            ? ''
            : 'disabled',
        ]"
        @click="
          rightMenuData.procCustomFlag === '0' &&
            rightMenuData.status === 0 &&
            changeProcessStatus('out', rightMenuData.procCustomFlag)
        "
      >
        设置委外发出
      </div>
      <div
        :class="[
          'context-menu-item',
          rightMenuData.procCustomFlag === '1' ? '' : 'disabled',
        ]"
        @click="
          rightMenuData.procCustomFlag === '1' &&
            changeProcessStatus('revokeOut', rightMenuData.procCustomFlag)
        "
      >
        撤销委外发出
      </div>
      <div
        :class="[
          'context-menu-item',
          rightMenuData.procCustomFlag === '1' &&
          rightMenuData.procState !== '5' &&
          rightMenuData.outSourcingNotifyFlag === '0'
            ? ''
            : 'disabled',
        ]"
        @click="
          rightMenuData.procCustomFlag === '1' &&
            rightMenuData.procState !== '5' &&
            rightMenuData.outSourcingNotifyFlag === '0' &&
            outNotice(rightMenuData.procCustomFlag)
        "
      >
        委外通知
      </div>
      <!--强制关闭需弹框确认-->
      <div
        :class="[
          'context-menu-item',
          rightMenuData.procState === '5' || rightMenuData.procState === '2'
            ? 'disabled'
            : '',
        ]"
        @click="
          rightMenuData.procState !== '5' &&
            rightMenuData.procState !== '2' &&
            constraintClose()
        "
      >
        强制关闭
      </div>
    </div>
    <!-- 委外工序弹框 -->
    <el-dialog
      v-model="dialogVisible"
      title="委外工序"
      width="80%"
      header-class="out-dialog"
      draggable
      align-center
      :style="{ top: '-3vh' }"
      style="height: 830px; overflow-y: auto"
    >
      <div class="dialog-container">
        <!-- 当前任务 -->
        <div class="mb10" style="color: #333; font-size: 16px">当前任务</div>
        <el-table
          :data="selectProcessRow"
          style="width: 100%; margin-bottom: 20px"
          row-key="id"
          :row-style="{ height: '54px' }"
          :header-row-style="{ height: '50px' }"
          :header-cell-style="{ textAlign: 'center' }"
          class="table-wait"
          :cell-style="{ borderColor: 'transparent', textAlign: 'left' }"
        >
          <el-table-column
            v-for="(column, index) in outSourceColums"
            :key="index"
            :prop="column.prop"
            :label="column.label"
            :width="column.width"
            resizable
          >
            <template #default="scope">
              <!-- 类别 -->
              <div v-if="column.prop === 'procType'">
                {{ getDeliveryDate(scope.row.procType) }}
              </div>
            </template>
          </el-table-column>
        </el-table>
        <!-- 待选工序列表 -->
        <div class="mt10 mb10" style="color: #333; font-size: 16px">
          待选工序列表
        </div>
        <el-table
          :data="waitList"
          style="width: 100%; margin-bottom: 20px"
          row-key="id"
          :row-style="{ height: '54px' }"
          :header-row-style="{ height: '50px' }"
          :header-cell-style="{ textAlign: 'center' }"
          class="table-wait"
          :cell-style="{ borderColor: 'transparent', textAlign: 'left' }"
          height="250px"
        >
          <el-table-column
            v-for="(column, index) in outSourceColums"
            :key="index"
            :prop="column.prop"
            :label="column.label"
            :width="column.width"
            resizable
          />
          <el-table-column label="操作" width="100px">
            <template #default="{ row }">
              <el-button
                link
                type="primary"
                @click="handleSelectOut(row, '待选工序列表')"
              >
                {{ row.isCheck ? "取消选择" : "选择" }}
              </el-button>
            </template>
          </el-table-column>
        </el-table>
        <!-- 已选工序列表 -->
        <div class="mt10" style="color: #333; font-size: 16px">
          已选工序列表
        </div>
        <el-table
          :data="selectOutList"
          style="width: 100%; margin-bottom: 20px"
          row-key="id"
          :row-style="{ height: '54px' }"
          :header-row-style="{ height: '50px' }"
          :header-cell-style="{ textAlign: 'center' }"
          class="table-selected mt20"
          height="160px"
          :cell-style="{ borderColor: 'transparent', textAlign: 'left' }"
        >
          <el-table-column
            v-for="(column, index) in outSourceColums"
            :key="index"
            :prop="column.prop"
            :label="column.label"
            :width="column.width"
            resizable
          />

          <el-table-column label="操作" width="100px">
            <template #default="{ row }">
              <el-button
                link
                type="primary"
                @click="handleSelectOut(row, '已选工序列表')"
              >
                {{
                  row.isCheck === undefined
                    ? ""
                    : row.isCheck === false
                    ? "选择"
                    : "取消选择"
                }}
              </el-button>
            </template>
          </el-table-column>
        </el-table>
        <!-- 临时委外对象下拉框 -->
        <div
          style="
            margin-top: 16px;
            display: flex;
            align-items: center;
            gap: 12px;
            font-size: 16px;
            color: #606266;
            white-space: nowrap;
          "
        >
          <div>临时委外对象：</div>
          <el-select
            placeholder="请选择临时委外对象"
            style="width: 300px !important"
            clearable
            v-model="outSourcingWorkshop"
          >
            <el-option
              v-for="dict in vd_temporary_outsourcing"
              :key="dict.id"
              :label="dict.label"
              :value="dict.label"
            />
          </el-select>
        </div>
      </div>
      <template #footer>
        <div class="dialog-footer" style="text-align: center">
          <el-button
            @click="dialogVisible = false"
            style="color: #333; margin-right: 16px"
            >取消</el-button
          >
          <el-button type="primary" @click="setOut">确认</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 添加一行弹框 -->
    <el-dialog
      v-model="addDialogVisible"
      title="添加工序"
      width="35%"
      @close="handleCloseProcessDialog"
      draggable
      align-center
    >
      <el-form
        :model="editForm"
        :rules="formRules"
        ref="processRuleFormRef"
        label-position="right"
        label-width="auto"
        class="demo-editForm"
      >
        <el-form-item label="工序简称：" prop="procAbbrev">
          <!-- @change="handleProcAbbrevChange"-->
          <el-select
            v-model="editForm.procAbbrev"
            placeholder="请选择工序简称"
            style="width: auto"
            filterable
            allow-create
          >
            <el-option
              v-for="item in gxjcList"
              :key="item.procIid"
              :label="item.procAbbrev"
              :value="item.procAbbrev"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="工序描述：" prop="procDesc">
          <el-input
            placeholder="请输入工序描述"
            v-model="editForm.procDesc"
            type="textarea"
            :rows="4"
          />
        </el-form-item>
        <el-form-item label="工序类型：" prop="procType">
          <el-select
            v-model="editForm.procType"
            placeholder="请选择工序类型"
            style="width: auto"
          >
            <el-option label="普通" value="0" />
            <el-option label="焊接" value="1" />
            <el-option label="焊临" value="2" />
            <el-option label="无损" value="3" />
          </el-select>
        </el-form-item>
        <el-form-item label="工种：" prop="procTrade">
          <el-select
            v-model="editForm.procTrade"
            placeholder="请选择工种"
            style="width: auto"
          >
            <el-option
              v-for="dict in jobList"
              :key="dict.jobCode"
              :label="dict.jobName"
              :value="dict.jobName"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="班组：" prop="procTeam">
          <el-select
            v-model="editForm.procTeam"
            placeholder="请选择班组"
            style="width: auto"
          >
            <el-option
              v-for="item in workTeamList"
              :key="item.teamId"
              :label="item.teamName"
              :value="item.teamName"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="设备：" prop="procEquip">
          <el-select
            v-model="editForm.procEquip"
            placeholder="请选择设备"
            style="width: auto"
          >
            <el-option
              v-for="dict in sys_device_type"
              :key="dict.value"
              :label="dict.label"
              :value="dict.label"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="工时定额：" prop="gsde">
          <el-input
            placeholder="请输入工时定额"
            v-model="editForm.procStandardHours"
          />
        </el-form-item>
        <el-form-item label="所属车间：" prop="workShop">
          <el-select
            v-model="editForm.procSetWorkshopId"
            placeholder="请选择所属车间"
            style="width: auto"
          >
            <el-option
              v-for="item in workshopList"
              :key="item.workshopId"
              :label="item.workshopId"
              :value="item.workshopId"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="是否返修：" prop="procRepairFlag">
          <span style="color: black; margin-right: 10px; font-size: 16px"
            >否</span
          >
          <el-switch
            v-model="editForm.procRepairFlag"
            active-value="1"
            inactive-value="0"
          />
          <span style="color: black; margin-left: 10px; font-size: 16px"
            >是</span
          >
        </el-form-item>
        <el-form-item label="备注：" prop="remark">
          <el-input
            placeholder="请输入备注"
            v-model="editForm.remark"
            type="textarea"
            :rows="4"
          />
        </el-form-item>
        <!--下面的字段是不显示的-->
        <el-form-item label="工序是否自定义添加" v-if="false">
          <el-input v-model="editForm.procAddFlag"></el-input>
        </el-form-item>
        <el-form-item label="工序序号" v-if="false">
          <el-input v-model="editForm.procSeq"></el-input>
        </el-form-item>
        <el-form-item label="清单号" v-if="false">
          <el-input v-model="editForm.billNumber"></el-input>
        </el-form-item>
        <el-form-item label="令号" v-if="false">
          <el-input v-model="editForm.orderNumber"></el-input>
        </el-form-item>
        <el-form-item label="件IID" v-if="false">
          <el-input v-model="editForm.partIid"></el-input>
        </el-form-item>
        <el-form-item label="节点IID" v-if="false">
          <el-input v-model="editForm.nodeIid"></el-input>
        </el-form-item>
        <el-form-item label="模块IID" v-if="false">
          <el-input v-model="editForm.moduleIid"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer" style="text-align: center">
          <el-button
            @click="handleCloseProcessDialog"
            style="color: #333; margin-right: 16px"
            >取消
          </el-button>
          <el-button type="primary" @click="saveProcess">确认</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 添加接头弹出界面 -->
    <el-dialog
      v-model="addHfDialogVisible"
      width="1000px"
      draggable
      align-center
      :before-close="closeHf"
    >
      <!-- 自定义 header 内容 -->
      <template #header>
        <div class="header-row">
          <h2 class="title">添加接头</h2>
          <el-button type="primary" @click="syncWelding"
            >同步最新接头工艺</el-button
          >
          <div class="search-controls">
            <el-input
              placeholder="检索接头编号"
              v-model="setHfbh"
              class="search-input"
            />
            <el-button
              type="primary"
              class="search-btn"
              style="margin-left: 8px"
              @click="handleSearch"
            >
              检索
            </el-button>
          </div>
        </div>
      </template>
      <el-table
        :data="hfList"
        style="width: 100%; margin-bottom: 20px"
        row-key="id"
        :header-row-style="{ height: '50px' }"
        :header-cell-style="{ textAlign: 'center' }"
        class="table-selected mt20"
        :cell-style="{ borderColor: 'transparent', textAlign: 'left' }"
        :row-class-name="tableRowClassName"
        max-height="270"
      >
        <el-table-column
          v-for="column in visibleColumns"
          :key="column.prop"
          :prop="column.prop"
          :label="column.label"
          :width="column.width"
          resizable
        >
          <template #default="{ scope, $index }">
            <!--如果是序号列-->
            <div v-if="column.prop === 'id'" style="padding-left: 10px">
              {{ $index + 1 }}
            </div>
          </template>
        </el-table-column>

        <el-table-column label="操作" width="80px">
          <template #default="{ row, $index }">
            <el-button
              v-if="!row.isCheck"
              link
              type="primary"
              @click="handleSelectHf(row, $index)"
            >
              选择
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <h2 style="color: black; margin-top: 16px">已选接头</h2>
      <div style="height: 230px">
        <el-table
          :data="selectHfList"
          style="width: 100%; margin-bottom: 20px"
          row-key="id"
          :header-row-style="{ height: '50px' }"
          :header-cell-style="{ textAlign: 'center' }"
          class="table-selected mt20"
          :cell-style="{ borderColor: 'transparent', textAlign: 'left' }"
          max-height="210"
        >
          <el-table-column
            v-for="column in visibleColumns"
            :key="column.prop"
            :prop="column.prop"
            :label="column.label"
            :width="column.width"
            resizable
          >
            <template #default="{ row, $index }">
              <!--如果是序号列-->
              <div v-if="column.prop === 'id'" style="padding-left: 10px">
                {{ $index + 1 }}
              </div>
              <!--如果是焊接方法列-->
              <div v-if="column.prop === 'weldMethod'" class="weld-method-cell">
                {{ row.weldMethod }}
              </div>
              <!--焊接工艺卡编号 -->
              <div
                v-if="column.prop === 'weldWPSNum'"
                style="padding-left: 10px"
              >
                <el-select
                  :disabled="!row.isCancel"
                  v-model="row.weldWPSNumCheck"
                  @change="handleWPSNumChanged(row)"
                >
                  <el-option
                    v-for="item in row.weldWPSNums"
                    :key="item"
                    :label="item"
                    :value="item"
                  ></el-option>
                </el-select>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="80px">
            <template #default="{ row, $index }">
              <el-button
                link
                v-if="row.isCheck && row.isCancel"
                type="primary"
                @click="handleCancelHf(row, $index)"
              >
                取消选择
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <template #footer>
        <div class="dialog-footer" style="text-align: center">
          <el-button @click="closeHf" style="color: #333; margin-right: 16px"
            >取消
          </el-button>
          <el-button type="primary" @click="handleConfirmHf">确认</el-button>
        </div>
      </template>
    </el-dialog>
    <!--备注的弹窗-->
    <el-dialog
      v-model="addRemarkDialogVisible"
      :style="{ width: '629px', top: '30vh' }"
      style="
        background-color: #fff;
        border-radius: 10px;
        padding: 24px 16px;
        gap: 24px;
        color: #333;
      "
      align-center
      draggable
    >
      <template #header>
        <div class="custom-dialog-header">
          <span style="color: #333; font-size: 18px; font-weight: 500"
            >添加备注</span
          >
        </div>
      </template>
      <el-input
        placeholder="请输入备注"
        style="color: #333"
        v-model="moduleRemarks"
        type="textarea"
        :rows="4"
        class="custom-textarea"
      />
      <template #footer>
        <el-button
          @click="addRemarkDialogVisible = false"
          style="margin-right: 16px; color: #333"
        >
          取消
        </el-button>
        <el-button type="primary" @click="handleEditRemark"> 确定 </el-button>
      </template>
    </el-dialog>

    <!-- OA更改记录查看弹窗 -->
    <el-dialog
      title="更改记录"
      v-model="oaDialogVisible"
      width="80%"
      top="5vh"
      :append-to-body="true"
      :close-on-click-modal="false"
      custom-class="change-log-dialog"
      style="background-color: #1d1e1f"
      destroy-on-close
    >
      <div class="dialog-info-section" v-if="selectedRow">
        <div class="info-row">
          <div class="info-item">
            <span class="info-label">令号:</span>
            <span class="info-value">{{ selectedRow.orderNumber }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">清单号:</span>
            <span class="info-value">{{ selectedRow.billNumber }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">部件名称:</span>
            <span class="info-value">{{
              props.singleRow[0].componentName
            }}</span>
          </div>
          <div class="info-item">
            <el-button type="primary" @click="handleExport">导出</el-button>
          </div>
        </div>
      </div>
      <!--tab切换-->
      <!--@click="handleOaTabChange(item.value)"-->
      <div style="display: flex; align-items: center; margin-bottom: 4px">
        <div
          v-for="item in dialogTabList"
          :key="item.value"
          class="tab-item"
          :class="{ active: activeOaDialogTab === item.value }"
          @click="handleOaTabChange(item.value)"
        >
          {{ item.name }}
        </div>
      </div>

      <div class="tab-content-wrapper change-record-container">
        <div class="table-wrapper">
          <!-- 工艺更改 -->
          <CustomTableN
            v-if="activeOaDialogTab == 'process'"
            :data="processChangesData"
            :columns="processChangeColumns"
            :height="'60vh'"
            :show-selection="false"
            :border="true"
            :stripe="true"
            :highlight-current-row="true"
            v-loading="loading.process"
          />
          <!-- 设计更改 -->
          <CustomTableN
            v-if="activeOaDialogTab == 'design'"
            :data="designChangesData"
            :columns="designColumns"
            :height="'60vh'"
            :show-selection="false"
            :border="true"
            :stripe="true"
            :highlight-current-row="true"
            v-loading="loading.design"
          />
          <!-- 材料代用 -->
          <CustomTableN
            v-if="activeOaDialogTab == 'material'"
            :data="materialSubstitutionData"
            :columns="materialColumns"
            :height="'60vh'"
            :show-selection="false"
            :border="true"
            :stripe="true"
            :highlight-current-row="true"
            v-loading="loading.material"
          />
          <!-- NCR -->
          <CustomTableN
            v-if="activeOaDialogTab == 'ncr'"
            :data="ncrData"
            :columns="ncrColumns"
            :height="'60vh'"
            :show-selection="false"
            :border="true"
            :stripe="true"
            :highlight-current-row="true"
            v-loading="loading.ncr"
          />
          <!-- 辅机设计更改 -->
          <CustomTableN
            v-if="activeOaDialogTab == 'auxiliary'"
            :data="auxiliaryMachineData"
            :columns="auxiliaryColumns"
            :height="'60vh'"
            :show-selection="false"
            :border="true"
            :stripe="true"
            :highlight-current-row="true"
            v-loading="loading.auxiliary"
          />
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick, TriggerOpTypes } from "vue";
import { ElMessage, valueEquals } from "element-plus";
import { ElMessageBox } from "element-plus";
import { useRouter } from "vue-router";
import { toRaw } from "vue";
import Sortable from "sortablejs";
import { computed } from "vue";
import { getList } from "@/api/workshop/workshopInformation.js";
import { queryListTeam } from "@/api/workshop/teamInfo.js";
import CustomTableN from "@/views/productionplan/teamhomeworkplan/CustomTableN.vue";
import {
  queryPartProgressList,
  getProcessListData,
  updateComponentRemark,
  addNewProcess,
  delAddProcess,
  setProcessOutSourcing,
  cancelProcessOutSourcing,
  notifyOutSourcing,
  forceCloseProcess,
  activeGenerateTask,
  updateProgress,
  getProdBasic,
  getWeldingList,
  addWeldingSewing,
  getJobList,
  getWeldingSewingDetail,
  checkWeldingSewing,
  syncWeldingSewing,
  getWeldMethodAndMaterial,
} from "@/api/productionplan/taskGeneration";

import {
  listOaViewProcessChanges,
  listOaViewDesignChanges,
  listOaViewMaterialSubstitution,
  listOaViewNcrBill,
  listOaViewAuxiliaryMachineChanges,
  exportOaViewList,
} from "@/api/materials/materialScheduli";
import dayjs from "dayjs";
import useUserStore from "@/store/modules/user";
const { proxy } = getCurrentInstance();

const props = defineProps({
  singleRow: {
    type: Array,
    default: () => [],
  },
  drawerWidth: {
    type: String,
    default: "100%",
  },
  onLoadData: {
    type: Function,
    default: null,
  },
  /**
   * 滤镜选中值
   */
  selectValues: {
    type: Array,
    default: () => [],
  },
  /**
   * 进度条
   */
  progressBarRef: {
    type: Object,
  },
});

const emit = defineEmits(["unfold-drawer"]);
// 路由
const router = useRouter();

// 数据状态
const tableRef = ref(null);
const tableKey = ref(0);
const drawer = ref(false);
const direction = ref("btt");
const proListNode = ref([]);
const activeId = ref(null);
const dialogVisible = ref(false);
const rightChildTableData = ref([]);
const expandedRows = ref([]);
const rightMenuData = ref({});
const selectedList = ref([]); // 已选工序列表
const waitList = ref([]); // 待选工序列表
const addDialogVisible = ref(false);
const processRuleFormRef = ref(null);
const addLocation = ref(null);
const addHfDialogVisible = ref(false); //是否弹出接头描述界面
const addRemarkDialogVisible = ref(false); // 是否弹出drawer的备注界面
const moduleRemarks = ref(null); // 默认是否弹出drawer的备注为空
const childTableRef = ref(null);
const childTableData = ref([]); // D区表格数据
const processTableRef = ref(null);
const hfSelectRow = ref(null); // 用于储存添加接头时选中的行
const selectedRow = ref(null);
const colorList = [
  "#A41ACA",
  "#A1D1FF",
  "#FF5B5B",
  "#1AD0CA",
  "#1bb64e",
  "#0e86d1",
  "#7ccfff",
  "#A41ACA",
  "#A1D1FF",
  "#FF5B5B",
  "#1AD0CA",
  "#1bb64e",
  "#0e86d1",
  "#7ccfff",
  "#A41ACA",
  "#A1D1FF",
  "#FF5B5B",
  "#1AD0CA",
  "#1bb64e",
  "#0e86d1",
  "#7ccfff",
];
// 添加计算索引的方法
const computeIndex = (index) => {
  return index + 1;
};
const isLzjRemark = ref(true); // 用于判断是否修改的是零件组件的备注
const Iid = ref(null); // 储存更新备注的id
// 引入数据字典
const { sys_device_type } = proxy.useDict("sys_device_type"); //设备类型
const { vd_temporary_outsourcing } = proxy.useDict("vd_temporary_outsourcing"); //临时委外
const workshopList = ref([]); // 车间列表
const selectProcessRow = ref([]); //选中工序
const selectOutList = ref([]); //选中的委外工序列表
const outSourcingWorkshop = ref(null); //临时委外对象
const editGx = ref(false); // 用于判断是否需要更新D区
const partListNo = ref(null); // 选中的清单号
const lhDm = ref(null); //选中的令号
const setHfbh = ref(null);
const gxIid = ref(null); // 选中的工序id
const jobList = ref([]); //工种列表
const isDblNode = ref(false);
// 更改弹窗是否显示
const oaDialogVisible = ref(false);
// 判断是否为中文的函数
const isChinese = (text) => {
  if (!text) return false;
  // 使用正则表达式判断是否包含中文字符
  return /[\u4e00-\u9fa5]/.test(text);
};
const dblParams = ref({});
// 表单数据
const editForm = ref({
  // 表单显示字段
  procAbbrev: "", // 工序简称 (对应 gxjc)
  procDesc: "", // 工序描述 (对应 gxms)
  procType: "", // 工序类型 (对应 gxlx, 值: "0"-普通, "1"-焊接, "2"-焊临, "3"-无损)
  procTrade: "", // 工种 (对应 gz)
  procTeam: "", // 班组 (对应 workTeam)
  procEquip: "", // 设备 (对应 shebei)
  procSetWorkshopId: "06", // 所属车间 (默认值: "6")
  procStandardHours: "", // 工时定额
  procRepairFlag: "0", // 是否返修 (开关值: "1"-是, "0"-否)
  remark: "", // 备注

  // 隐藏字段 (v-if="false")
  procAddFlag: "1", // 工序是否自定义添加
  procSeq: "", // 工序序号
  billNumber: "", // 清单号
  orderNumber: "", // 令号
  partIid: "", // 件IID
  nodeIid: "", // 节点IID
  moduleIid: "", // 模块IID
  onOrDown: "", //上或者下0为上1为下
});

// 工序简称列表
const gxjcList = ref([]);
// 班组列表
const workTeamList = ref([]);
const activeOaDialogTab = ref("process");
// 弹框tab切换
const dialogTabList = ref([
  { name: "工艺更改", value: "process" },
  { name: "设计更改", value: "design" },
  { name: "材料代用", value: "material" },
  { name: "NCR", value: "ncr" },
  { name: "辅机设计更改", value: "auxiliary" },
]);

watch(
  () => props.selectValues,
  (newVal, oldVal) => {
    console.log("筛选值发生变化:", oldVal, "->", newVal);

    // 当筛选值变化时，重新加载数据
    if (newVal !== oldVal) {
      loadData();
    }
  }
);

// 表单验证规则
const formRules = {
  procAbbrev: [
    {
      required: true,
      message: "工序简称不可为空！",
      trigger: ["blur", "change"],
    },
  ],
  procDesc: [
    { required: true, message: "工序描述不可为空！", trigger: "blur" },
    { max: 200, message: "工序描述长度不可大于200字符！", trigger: "blur" },
  ],
  procType: [
    { required: true, message: "工序类型不可为空！", trigger: "change" },
  ],
  procTrade: [
    { required: true, message: "工种不可为空！", trigger: ["blur", "change"] },
  ],
  procTeam: [{ required: true, message: "班组不可为空！", trigger: "change" }],
  gsde: [
    {
      validator: (rule, value, callback) => {
        // 允许为空
        if (value === "" || value === null || value === undefined) {
          callback();
          return;
        }

        // 检查是否为有效数字
        if (isNaN(Number(value))) {
          callback(new Error("工时定额必须为数字！"));
          return;
        }

        const numValue = Number(value);

        // 检查是否小于0
        if (numValue < 0) {
          callback(new Error("工时定额不可小于0！"));
          return;
        }

        // 检查小数位数
        if (!/^\d+(\.\d{0,2})?$/.test(value)) {
          callback(new Error("工时定额最多只能有两位小数！"));
          return;
        }

        callback();
      },
      trigger: ["blur", "change"],
    },
  ],
  workshop: [
    { required: true, message: "所属车间不可为空！", trigger: "change" },
  ],
  remark: [{ max: 200, message: "备注长度不可大于200字符！", trigger: "blur" }],
};

const processTableList = ref([]);
// 表格列配置
const tableColumns = ref([
  {
    prop: "billNumber",
    label: "项目信息",
    width: 300,
    minWidth: 300,
    fixed: "left",
  },
  {
    prop: "planStatus",
    label: "核心组件进度",
    autoWidth: true,
    resizable: true,
    minWidth: 500,
  },
  { prop: "componentName", label: "部件名称", width: 200 },
  { prop: "tonnage", label: "吨位", width: 150 },
  { prop: "deliveryDate", label: "SAP交期", width: 150 },
  { prop: "mplanDue", label: "主计划交期", width: 150 },
  { prop: "prodRemarks", label: "备注", width: 200 },
]);
// 子组件列
const childTableColumns = ref([
  { prop: "partNumber", label: "件号", width: 200, fixed: "left" },
  { prop: "partDrawing", label: "件名称/图号", width: 210, fixed: "left" },
  {
    prop: "planStatus",
    label: "节点工序进度",
    autoWidth: true,
    width: "auto",
    minWidth: 800,
    resizable: true,
  },
  { prop: "remark", label: "零件备注", width: 130 },
]);
// 添加接头列
const hfColumns = ref([
  { prop: "id", label: "行号", width: 70, hidden: false },
  { prop: "weldSeamNum", label: "接头编号", width: 150, hidden: false },
  { prop: "quantity", label: "数量", width: 70, hidden: false },
  { prop: "weldMethod", label: "焊接方法", hidden: false },
  { prop: "weldWPSNum", label: "焊接工艺卡编号", hidden: false },
  { prop: "relationNum", label: "焊接关系号", hidden: true } /**此列隐藏 */,
]);

// 在 setup 中
const visibleColumns = computed(() =>
  hfColumns.value.filter((col) => col && !col.hidden)
);

// 接头列表
const hfList = ref([]);

// 已选接头列表
const selectHfList = ref([]);

// 工序列表列（过滤隐藏列）
const processTableColumns = computed(() =>
  processColumns.value.filter((col) => col && !col.hidden)
);

const processColumns = ref([
  { prop: "nodeIid", label: "模块", width: "", hidden: true },
  { prop: "procSeq", label: "序号", width: 80, hidden: false },
  { prop: "procAbbrev", label: "工序", width: 220, hidden: false },
  { prop: "billNumber", label: "生成操作", width: 130, hidden: false },
  { prop: "status", label: "是否可激活", width: "", hidden: true },
  { prop: "procCustomFlag", label: "是否委外", width: "", hidden: true },
  { prop: "procDesc", label: "工序内容描述", width: 380, hidden: false },
  { prop: "procType", label: "类别", width: 90, hidden: false },
  { prop: "weldDescription", label: "接头描述", width: 150, hidden: false },
  { prop: "procTrade", label: "工种", width: 180, hidden: false },
  { prop: "defaultTeam", label: "班组", width: 120, hidden: false },
  { prop: "procEquip", label: "指定设备", width: 120, hidden: false },
  { prop: "toolDescription", label: "工装描述", width: 180, hidden: false },
  { prop: "procAddFlag", label: "是否生产自定义工序", width: "", hidden: true },
  { prop: "procRepairFlag", label: "是否返修工序", width: "", hidden: true },
  { prop: "procIid", label: "工序唯一号IID", width: "", hidden: true },
  { prop: "remark", label: "备注", width: 150, hidden: false },
  { prop: "procState", label: "状态", width: "", hidden: false },
]);

// OA更改记录数据
const processChangesData = ref([]);
const designChangesData = ref([]);
const materialSubstitutionData = ref([]);
const ncrData = ref([]);
const auxiliaryMachineData = ref([]);

const loading = reactive({
  process: false,
  design: false,
  material: false,
  ncr: false,
  auxiliary: false,
});

// 工艺更改表格列配置
const processChangeColumns = ref([
  {
    label: "通知书编号",
    prop: "notificationNum",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "标题",
    prop: "title",
    width: 180,
    sortable: true,
    filterable: true,
  },
  {
    label: "更改原因",
    prop: "changeReason",
    width: 200,
    sortable: true,
    filterable: true,
  },
  {
    label: "零件图号",
    prop: "partId",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "零件名称",
    prop: "partName",
    width: 150,
    sortable: true,
    filterable: true,
  },
  {
    label: "部件名称",
    prop: "componentName",
    width: 150,
    sortable: true,
    filterable: true,
  },
  {
    label: "更改前工艺文件",
    prop: "processDocumentsBefore",
    width: 180,
    sortable: true,
    filterable: true,
  },
  {
    label: "更改后工艺文件",
    prop: "processDocumentsAfter",
    width: 400,
    sortable: true,
    filterable: true,
  },
  {
    label: "整改方法",
    prop: "rectificationMethods",
    width: 180,
    sortable: true,
    filterable: true,
  },
  {
    label: "编制人",
    prop: "prepared",
    width: 100,
    sortable: true,
    filterable: true,
  },
  {
    label: "创建日期",
    prop: "createDate",
    width: 120,
    sortable: true,
    filterable: true,
  },
  // { label: "流程状态", prop: "processStatus", width: 120 },
]);

// 设计更改表格列配置
const designColumns = ref([
  {
    label: "更改单号",
    prop: "productCode",
    width: 200,
    sortable: true,
    filterable: true,
  },
  {
    label: "标题",
    prop: "title",
    width: 180,
    sortable: true,
    filterable: true,
  },
  {
    label: "图号",
    prop: "drawNum",
    width: 200,
    sortable: true,
    filterable: true,
  },
  {
    label: "工程名称及令号",
    prop: "projectNameAndOrderNumber",
    width: 200,
    sortable: true,
    filterable: true,
  },
  {
    label: "设计者名称",
    prop: "designerName",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "有关分厂",
    prop: "regardingFactory",
    width: 200,
    sortable: true,
    filterable: true,
  },
  {
    label: "零件清单号",
    prop: "qdhSelect",
    width: 200,
    sortable: true,
    filterable: true,
  },
  {
    label: "创建日期",
    prop: "createDate",
    width: 200,
    sortable: true,
    filterable: true,
  },
  {
    label: "归档日期",
    prop: "filingDate",
    width: 200,
    sortable: true,
    filterable: true,
  },
  // { label: "流程状态", prop: "processStatus", width: 120 },
]);

// 材料代用表格列配置
const materialColumns = ref([
  {
    label: "代用单号",
    prop: "orderNum",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "项目名称",
    prop: "projectName",
    width: 180,
    sortable: true,
    filterable: true,
  },
  {
    label: "令号",
    prop: "productCode",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "被代替物料",
    prop: "replacedMaterial",
    width: 180,
    sortable: true,
    filterable: true,
  },
  {
    label: "替代物料",
    prop: "alternativeMaterial",
    width: 180,
    sortable: true,
    filterable: true,
  },
  {
    label: "代用数量",
    prop: "substituteQuantity",
    width: 100,
    sortable: true,
    filterable: true,
  },
  {
    label: "被代用部件名称",
    prop: "substituteComponentName",
    width: 180,
    sortable: true,
    filterable: true,
  },
  {
    label: "子工单部件名称",
    prop: "subworkOrderComponentName",
    width: 180,
    sortable: true,
    filterable: true,
  },
  {
    label: "原定额需求",
    prop: "originalQuotaDemand",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "车间",
    prop: "workshop",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "创建日期",
    prop: "createDate",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "归档日期",
    prop: "filingDate",
    width: 120,
    sortable: true,
    filterable: true,
  },
  // { label: "流程状态", prop: "processStatus", width: 120 },
]);

// NCR表格列配置
const ncrColumns = ref([
  {
    label: "编号",
    prop: "processId",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "标题",
    prop: "title",
    width: 180,
    sortable: true,
    filterable: true,
  },
  {
    label: "订货号",
    prop: "productCode",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "产品名称",
    prop: "productName",
    width: 150,
    sortable: true,
    filterable: true,
  },
  {
    label: "零件图号",
    prop: "partId",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "零件名称",
    prop: "partName",
    width: 150,
    sortable: true,
    filterable: true,
  },
  {
    label: "责任单位",
    prop: "businessUnit",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "不合格工序",
    prop: "unqualifiedProcess",
    width: 150,
    sortable: true,
    filterable: true,
  },
  {
    label: "不合格项原因分析",
    prop: "unqualifiedCauseAnalysis",
    width: 200,
    sortable: true,
    filterable: true,
  },
  {
    label: "创建日期",
    prop: "createDate",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "归档日期",
    prop: "filingDate",
    width: 120,
    sortable: true,
    filterable: true,
  },
  // { label: "流程状态", prop: "processStatus", width: 120 },
]);

// 辅机设计更改表格列配置
const auxiliaryColumns = ref([
  {
    label: "流程编号",
    prop: "processId",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "标题",
    prop: "title",
    width: 180,
    sortable: true,
    filterable: true,
  },
  {
    label: "图号",
    prop: "drawNum",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "令号选择",
    prop: "productCode",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "令号输入",
    prop: "productInput",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "清单号选择",
    prop: "qdhSelect",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "清单号输入",
    prop: "qdhInput",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "创建日期",
    prop: "createDate",
    width: 120,
    sortable: true,
    filterable: true,
  },
  {
    label: "归档日期",
    prop: "filingDate",
    width: 120,
    sortable: true,
    filterable: true,
  },
  { label: "管一分厂", prop: "guanyiFactory", width: 120 },
  { label: "管二分厂", prop: "guanerFactory", width: 120 },
  { label: "机加分厂", prop: "jijiaFactory", width: 120 },
  { label: "联箱分厂", prop: "lianxiangFactory", width: 120 },
  { label: "轻容分厂", prop: "qingrongFactory", width: 120 },
  { label: "燃烧器分厂", prop: "raoshaoqiFactory", width: 120 },
  { label: "水冷壁分厂", prop: "shuilengbiFactory", width: 120 },
  { label: "重容分厂", prop: "zhongrongFactory", width: 120 },
  { label: "生产处", prop: "productionDepartment", width: 120 },
  { label: "采购处", prop: "purchaseDepartment", width: 120 },
  { label: "质检处", prop: "qualityDepartment", width: 120 },
]);

const outSourceColums = ref([
  { prop: "id", label: "节点", width: 80 },
  { prop: "procSeq", label: "序号", width: 120 },
  { prop: "procAbbrev", label: "工序" },
  { prop: "procDesc", label: "工序内容描述" },
]);

const activeTab = ref("0");

// 动态设置drawer中的table高度
const tableHeight = ref();
const updateTableHeight = () => {
  const container = document.querySelector(".container");
  if (container) {
    const availableHeight =
      window.innerHeight - container.getBoundingClientRect().top - 40;
    tableHeight.value = `${Math.max(availableHeight, 300)}px`;
  }
};

// 生命周期钩子
onMounted(() => {
  initSortable();
  if (props.singleRow.length > 0) {
    // 注意这里：将所有行设置为展开状态以匹配 default-expand-all
    expandedRows.value = props.singleRow.map((item) => item.id);
    nextTick(() => {
      props.singleRow.forEach((row) => {
        if (childTableRef.value) {
          childTableRef.value.toggleRowExpansion(row, true);
        }
      });
    });
    tableRef.value.setCurrentRow(props.singleRow[0]);
    loadData();

    // 如果外部传入了 onLoadData 回调函数，则执行它
    if (props.onLoadData && typeof props.onLoadData === "function") {
      props.onLoadData();
    }
  } else {
    childTableData.value = [];
  }
  updateTableHeight();
  window.addEventListener("resize", updateTableHeight);
});

const loadData = async () => {
  partListNo.value = props.singleRow[0].billNumber;
  lhDm.value = props.singleRow[0].orderNumber;
  await getManufactureProgressList();
};

defineExpose({
  loadData,
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", updateTableHeight);
});

// 节点颜色
const nodeColor = computed(() => (status) => {
  switch (status) {
    case "0":
      return "rgba(252, 254, 253)";
    case "1":
      return "rgba(254, 191, 59, 0.5)";
    case "2":
      return "rgba(27, 182, 78, 0.5)";
    case "5":
      return "rgba(27, 182, 78, 0.5)";
  }
});

// 节点颜色
const nodeColorN = computed(() => (status) => {
  switch (status) {
    case "0":
      return "rgba(252, 254, 253)";
    case "1":
      return "rgba(254, 191, 59, 0.5)";
    case "2":
      return "rgba(27, 182, 78, 0.5)";
    case "5":
      return "rgba(27, 182, 78, 0.5)";
  }
});

// 胶囊颜色
const capsuleColor = computed(() => (status, direction) => {
  if (status === "0" || status === "000") {
    // 0(未开始  整体白色) 	000
    return "rgba(252, 254, 253, 0.5)";
  } else if (status === "010") {
    // 010 状态(左半圆白色，中间方框黄色，右半圆白色)
    return direction === "left"
      ? "rgba(252, 254, 253, 0.5)" //左半圆白色
      : direction === "middle"
      ? "rgba(254, 191, 59, 0.5)" // 中间方框橙色
      : "rgba(252, 254, 253, 0.5)"; //右半圆白色
  } else if (status === "110") {
    /// 110状态（左半圆橙色，中间方框橙色，右半圆白色）
    return direction === "left"
      ? "rgba(254, 191, 59, 0.5)" // 左半圆橙色
      : direction === "middle"
      ? "rgba(254, 191, 59, 0.5)" // 中间方框橙色
      : "rgba(252, 254, 253, 0.5)"; // 右半圆白色
  } else if (status === "1" || status === "111") {
    /// 1或111状态（执行中整体橙色）
    return "rgba(254, 191, 59, 0.5)"; /// 全部橙色
  } else if (status === "210") {
    /// 210状态（左半圆绿色，中间方框橙色，右半圆白色）
    return direction === "left"
      ? "rgba(27, 182, 78, 0.5)" /// 左半圆绿色
      : direction === "middle"
      ? "rgba(254, 191, 59, 0.5)" /// 中间方框橙色
      : "rgba(252, 254, 253, 0.5)"; /// 右半圆白色
  } else if (status === "211") {
    /// 211状态（左半圆绿色， 中间方框橙色， 右半圆橙色）
    return direction === "left"
      ? "rgba(27, 182, 78, 0.5)" /// 左半圆绿色
      : direction === "middle"
      ? "rgba(254, 191, 59, 0.5)" /// 中间方框橙色
      : "rgba(254, 191, 59, 0.5)"; /// 右半圆橙色
  } else if (status === "5") {
    /// 5状态（全部完成，整体绿色）
    return "rgba(27, 182, 78, 0.5)";
  }
  // if (status === 0) {
  //   return "rgba(252, 254, 253, 0.5)"; // 白色背景，50%透明度
  // } else if (status === 1) {
  //   return direction === "left"
  //     ? "rgba(254, 191, 59, 0.5)" // 橙色左侧，50%透明度
  //     : direction === "right"
  //     ? "rgba(252, 254, 253, 0.5)" // 白色右侧，50%透明度
  //     : "rgba(252, 254, 253, 0.5)"; // 白色中间，50%透明度
  // } else if (status === 2) {
  //   return direction === "left"
  //     ? "rgba(254, 191, 59, 0.5)" // 橙色左侧，50%透明度
  //     : direction === "right"
  //     ? "rgba(254, 191, 59, 0.5)" // 橙色右侧，50%透明度
  //     : "rgba(252, 254, 253, 0.5)"; // 白色中间，50%透明度
  // } else if (status === 5) {
  //   return "rgba(27, 182, 78, 0.5)"; // 绿色背景，50%透明度
  // }
});
// 类别
const getDeliveryDate = computed(() => (value) => {
  switch (value) {
    case "0":
      return "普通";
    case "1":
      return "焊接";
    case "2":
      return "无损";
    case "3":
      return "焊临";
  }
});

// 右键菜单
const showContextOperate = ref(false);
const contextMenuPosition = ref({ x: 0, y: 0 });
const contextMenuRow = ref(null);
const contextMenuRowIndex = ref(null);

// 初始化拖拽
const initSortable = () => {
  // const el = tableRef.value?.$el.querySelectorAll('.el-table__header-wrapper tr')[0]
  const el = tableRef.value?.$el.querySelectorAll(
    ".el-table__body-header tr"
  )[0];
  if (!el) return;
  Sortable.create(el, {
    animation: 150, // 动画时长
    ghostClass: "sortable-ghost", // 拖拽时的样式
    onEnd: ({ oldIndex, newIndex }) => {
      // 列顺序发生变化时的处理
      // 调整实际列索引(因为展开列占了一个位置)
      const adjOldIndex = oldIndex > 0 ? oldIndex - 1 : oldIndex;
      const adjNewIndex = newIndex > 0 ? newIndex - 1 : newIndex;
      const currentRow = tableColumns.value[adjOldIndex];
      tableColumns.value.splice(adjOldIndex, 1);
      tableColumns.value.splice(adjNewIndex, 0, currentRow);
    },
  });
};

// 处理列表右键点击操作
const handleRightClickOperation = (row, column, event, index) => {
  event.preventDefault();
  rightMenuData.value = row;
  selectedList.value = [row];
  const rowIndex = row.index;
  // 设置右键菜单位置
  contextMenuPosition.value = {
    x: event.clientX,
    y:
      event.clientY + 250 > window.innerHeight
        ? window.innerHeight - 250
        : event.clientY,
  };
  // 记录当前右键点击的行
  contextMenuRow.value = toRaw(row);
  contextMenuRowIndex.value = rowIndex;
  // 显示右键菜单
  showContextOperate.value = true;
  // 使用 nextTick 确保 DOM 更新完成后再添加监听
  nextTick(() => {
    // 添加事件监听（使用捕获阶段）
    document.addEventListener("click", handleClickOutsideContextMenu1, true);
  });
};
// 点击外部区域关闭右键菜单
const handleClickOutsideContextMenu1 = (event) => {
  showContextOperate.value = false;
  document.removeEventListener("click", handleClickOutsideContextMenu1, true);
};

const openTable = () => {
  if (expandedRows.value.length === 0) {
    // 展开所有行
    expandedRows.value = props.singleRow.map((item) => item.id);
    nextTick(() => {
      props.singleRow.forEach((row) => {
        if (childTableRef.value) {
          childTableRef.value.toggleRowExpansion(row, true);
        }
      });
    });
  } else {
    // 收起所有行
    expandedRows.value = [];
    props.singleRow.forEach((row) => {
      if (childTableRef.value) {
        childTableRef.value.toggleRowExpansion(row, false);
      }
    });
  }
};

let clickTimer = null;
// 单元格点击事件
const handleCellClick = (row, column, cell, event) => {
  clearTimeout(clickTimer);

  clickTimer = setTimeout(() => {
    // 单击事件的逻辑
    // 构造rightChildTableData表格数据
    // 5.1 首先清空表单数据
    rightChildTableData.value = [];
    // 5.2 添加相关件第一行件号+相关件
    const partName = {
      partsName: row.partNumber + " 相关件",
    };
    rightChildTableData.value.push(partName);
    // 5.3 循环相关件列表
    row.relatedPartsJsons.forEach((item) => {
      const des = {
        partsName: item.partNumber + " " + item.partName,
        materialStatus: item.materialStatus,
      };
      rightChildTableData.value.push(des);
    });
  }, 250);
};

const selectRow = ref({});
// 双击某一行
const handleRowDblclick = async (row, column, event) => {
  console.log("双击事件触发", { row, column, event });

  // 完全阻止事件冒泡和默认行为
  if (event) {
    event.stopPropagation();
    event.preventDefault();
    event.stopImmediatePropagation(); // 新增：立即停止所有后续事件处理
  }

  clearTimeout(clickTimer);
  // 避免双击节点再次触发双击行
  selectRow.value = row;
  if (isDblNode.value) {
    isDblNode.value = false;
  } else {
    let params = null;
    // 如果节点串是空的
    if (!row.nodeList) {
      return;
    } else {
      let hasNode = false;
      // 如果子节点所有的都没有nodeIid
      row.nodeList.forEach((item) => {
        if (item.nodeIid) {
          hasNode = true;
        }
      });

      if (!hasNode) {
        // 如果是工序串
        proListNode.value = [];
        params = {
          partIid: row.partIid,
        };
        dblParams.value = params;
      } else {
        proListNode.value = row.nodeList;
        if (proListNode.value[0].nodeIid) {
          activeId.value = proListNode.value[0].nodeIid;
          params = {
            nodeIid: proListNode.value[0].nodeIid,
          };
          dblParams.value = params;
        } else {
          activeId.value = proListNode.value[0].procIid;
          params = {
            procIid: proListNode.value[0].procIid,
          };
          dblParams.value = params;
        }
      }
    }
    // 调用方法，获取工序
    await getProcessList(params);
    drawer.value = true;
  }
};

// 双击某个节点
const handleNodeDbClick = async (row, prociid, nodeiid) => {
  isDblNode.value = true;
  if (nodeiid) {
    // 如果nodeiid有值，则说明点击的是某个节点
    proListNode.value = row.nodeList;
    activeId.value = nodeiid;
    const params = {
      nodeIid: nodeiid,
    };
    dblParams.value = params;
    console.log(params);
    // 调用方法，获取工序
    await getProcessList(params);
  } else {
    // 如果nodeiid为空，判断点击的是工序节点
    proListNode.value = [];
    activeId.value = prociid;
    const params = {
      procIid: prociid,
    };
    dblParams.value = params;
    console.log(params);
    await getProcessList(params);
  }
  drawer.value = true;
};

// 同步最新接头工艺
const syncWelding = async () => {
  const data = {
    billNumber: hfSelectRow.value.billNumber,
  };
  const res = await syncWeldingSewing(data);
  if (res.code == 200) {
    ElMessage.success("同步最新接头工艺成功！");
  } else {
    ElMessage.error("同步最新接头工艺失败！");
  }
};

// 右键菜单
const changeProcessStatus = async (status, value) => {
  // 判断类型
  if (status === "out") {
    // “委外”操作
    // 过滤processTableList中index大于当前选中项index的项目，作为待选工序， 默认为未选择
    waitList.value = processTableList.value
      .filter((item) => {
        return item.index > rightMenuData.value.index;
      })
      .map((item) => ({
        ...item,
        isCheck: false,
      }));
    console.log(rightMenuData.value);
    // 获取选中工序
    // 首先清空数据
    selectProcessRow.value = [];
    selectProcessRow.value.push(rightMenuData.value);
    // 给委外的数组传值
    selectOutList.value = [];
    selectOutList.value.push(rightMenuData.value);
    // 打开委外工序弹窗
    dialogVisible.value = true;
  } else if (status === "revokeOut") {
    // 撤销委外
    ElMessageBox.confirm("是否确定要撤销此委外工序不进行委外？", "提示", {
      confirmButtonText: "是",
      cancelButtonText: "否",
      type: "warning",
    })
      .then(async () => {
        // 如果选择是
        // 准备数据
        const params = {
          status: rightMenuData.value.status,
          procState: rightMenuData.value.procState,
          procCustomFlag: rightMenuData.value.procCustomFlag,
          procIid: rightMenuData.value.procIid,
        };

        const res = await cancelProcessOutSourcing(params);
        if (res.code === 200) {
          ElMessage.success("撤销委外发出成功！");
          // 根据工序id更新工序信息
          await updateByProcIid(rightMenuData.value.procIid);
        } else {
          let errorMsg = "撤销委外发出失败！错误：" + res.msg;
          ElMessage.error(errorMsg);
        }
      })
      .catch(() => {});
  } else if (status === "addTop" || status === "addNext") {
    // “添加工序”操作，右键的数据：rightMenuData.value
    await loadGxjc();
    await getJob();
    // 参考工序iid
    editForm.value.procIid = rightMenuData.value.procIid;
    // 计算工序序号
    editForm.value.procSeq = rightMenuData.value.procSeq;
    // 准备其他数据
    // 清单号
    editForm.value.billNumber = rightMenuData.value.billNumber;
    // 令号
    editForm.value.orderNumber = rightMenuData.value.orderNumber;
    // 件Iid
    editForm.value.partIid = rightMenuData.value.partIid;
    // 节点Iid
    editForm.value.nodeIid = rightMenuData.value.nodeIid;
    // 在上一行建节点，还是下一行
    if (status === "addTop") {
      editForm.value.onOrDown = "0";
    } else {
      editForm.value.onOrDown = "1";
    }
    console.log(editForm.value);
    // 挂载车间列表数据
    await getWorkshopList();
    // 挂载班组列表数据
    await getWorkteamList();
    addDialogVisible.value = true;
    addLocation.value = status;
  }
};

// 激活
const changeActive = async (row) => {
  row.isActive = 2;
  try {
    const params = {
      procIid: row.procIid,
      status: row.status,
      procState: row.procState,
      procCustomFlag: row.procCustomFlag,
    };
    const res = await activeGenerateTask(params);
    if (res.code === 200) {
      ElMessage.success("生成任务成功");
      // 根据procIid更新工序数据
      await updateByProcIid(row.procIid);
    } else {
      let errorMsg = "任务生成失败！错误：" + res.msg;
      console.log(res.msg);
      ElMessage.error(errorMsg);
    }
  } catch (error) {
    console.error(error);
  }
};

// 点击委外工序弹窗的确认按钮
const setOut = async () => {
  if (!outSourcingWorkshop.value) {
    ElMessage.error("请选择临时委外对象后提交！");
    return;
  }

  let iids = [];
  selectOutList.value.forEach((item) => {
    iids.push(item.procIid);
  });
  const resultString = iids.join("|");

  let params = {
    status: rightMenuData.value.status,
    procState: rightMenuData.value.procState,
    procCustomFlag: rightMenuData.value.procCustomFlag,
    procIids: resultString,
    outSourcingWorkshop: outSourcingWorkshop.value,
  };

  console.log(params);

  try {
    props.progressBarRef?.start();
    const res = await setProcessOutSourcing(params);
    if (res.code === 200) {
      ElMessage.success("设置委外成功！");
      // 1. 在刷新
      const currentRowId = rightMenuData.value.procIid;
      // 2. 判断为需要更新D区
      editGx.value = true;
      let pat = null;
      console.log("dblParams.value", dblParams.value);

      await getProcessList(dblParams.value);
      // 4. 等待DOM更新
      await nextTick();
      // 5. 再刷新后的数据找到对应行
      if (processTableRef.value) {
        const tableData = processTableRef.value.data;
        const newRow = tableData.find((row) => row.id === currentRowId);
        if (newRow) {
          processTableRef.value.setCurrentRow(newRow);
        }
      }
      // 关闭窗体
      dialogVisible.value = false;
    } else {
      ElMessage.error("设置委外失败！", res.message);
    }
  } catch (error) {
    console.log(error);
  } finally {
    props.progressBarRef?.complete();
  }
};

// 新增保存工序
const saveProcess = () => {
  processRuleFormRef.value.validate(async (valid) => {
    if (valid) {
      console.log(editForm.value);
      // 校验数据通过，调用接口
      const res = await addNewProcess(editForm.value);
      if (res.code === 200) {
        ElMessage.success("新增工序成功！");
        let params = {};
        if (activeId.value) {
          // 刷新E2区
          params = {
            nodeIid: activeId.value,
          };
        } else {
          params = {
            partIid: rightMenuData.value.partIid,
          };
        }

        await getProcessList(params);
        // 关闭弹窗
        addDialogVisible.value = false;
        // 刷新数据
        editForm.value = {
          // 表单显示字段
          procAbbrev: "", // 工序简称 (对应 gxjc)
          procDesc: "", // 工序描述 (对应 gxms)
          procType: "", // 工序类型 (对应 gxlx, 值: "0"-普通, "1"-焊接, "2"-焊临, "3"-无损)
          procTrade: "", // 工种 (对应 gz)
          procTeam: "", // 班组 (对应 workTeam)
          procEquip: "", // 设备 (对应 shebei)
          procSetWorkshopId: "06", // 所属车间 (默认值: "6")
          procStandardHours: "", // 工时定额
          procRepairFlag: "0", // 是否返修 (开关值: "1"-是, "0"-否)
          remark: "", // 备注

          // 隐藏字段 (v-if="false")
          procAddFlag: "1", // 工序是否自定义添加
          procSeq: "", // 工序序号
          billNumber: "", // 清单号
          orderNumber: "", // 令号
          partIid: "", // 件IID
          nodeIid: "", // 节点IID
          moduleIid: "", // 模块IID
          onOrDown: "", //上或者下0为上1为下
        };
      }
    } else {
      console.log("error submit!!");
      return false;
    }
  });
};

// 删除工序
const deleteProcess = (value) => {
  if (value === 0) return;

  let delProcessStr =
    "是否确认删除工序，工序名为" + rightMenuData.value.procAbbrev + "？";

  ElMessageBox.confirm(delProcessStr, "警告", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  }).then(async () => {
    // 准备数据
    const params = {
      status: rightMenuData.value.status,
      procState: rightMenuData.value.procState,
      procCustomFlag: rightMenuData.value.procCustomFlag,
      procAddFlag: rightMenuData.value.procAddFlag,
      procIid: rightMenuData.value.procIid,
    };
    const res = await delAddProcess(params);
    if (res.code === 200) {
      ElMessage({
        type: "success",
        message: "删除工序成功！",
      });
      // 刷新工序列表，首行选中
      let pat = null;
      if (activeId.value) {
        // 刷新E2区
        pat = {
          nodeIid: activeId.value,
        };
      } else {
        pat = {
          partIid: rightMenuData.value.partIid,
        };
      }
      await getProcessList(pat);
    } else {
      ElMessage({
        type: "error",
        message: "删除工序失败！错误信息：" + res.error,
      });
    }
  });
};

// 强制关闭
const constraintClose = () => {
  // 打开提示框时动态修改样式
  ElMessageBox.prompt("是否确定要强制关闭工序?", "警告", {
    confirmButtonText: "是",
    cancelButtonText: "否",
    type: "warning",
    customClass: "custom-prompt-box",
    inputPlaceholder: "请输入强制关闭原因",
    inputValidator: (value) => {
      if (!value || value.trim() === "") {
        return "输入内容不能为空";
      }
      return true;
    },
  })
    .then(async ({ value }) => {
      const params = {
        procState: rightMenuData.value.procState,
        procIid: rightMenuData.value.procIid,
        closeReason: value,
      };
      const res = await forceCloseProcess(params);
      if (res.code === 200) {
        ElMessage.success("该工序已完成强制关闭！");
        // 调用方法更新该行状态
        await updateByProcIid(rightMenuData.value.procIid);
      } else {
        let errorMsg = "强制关闭失败！错误：" + res.msg;
        ElMessage.error(errorMsg);
      }
    })
    .catch(() => {
      ElMessage({
        type: "info",
        message: "操作已取消",
      });
    });
};

// 委外通知
const outNotice = (value) => {
  ElMessageBox.confirm("是否进行委外通知?", "警告", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  })
    .then(async () => {
      const params = {
        procState: rightMenuData.value.procState,
        procCustomFlag: rightMenuData.value.procCustomFlag,
        procIid: rightMenuData.value.procIid,
      };
      try {
        const res = await notifyOutSourcing(params);
        if (res.code === 200) {
          ElMessage.success("委外通知成功!");
          // 更新单条数据
          await updateByProcIid(rightMenuData.value.procIid);
        } else {
          let errorMsg = "委外通知失败！失败原因：" + res.msg;
          ElMessage.error(errorMsg);
        }
      } catch (error) {
        console.log(error);
      }
    })
    .catch(() => {
      ElMessage({
        type: "info",
        message: "已取消通知",
      });
    });
};

// 关闭弹框的回调
const handleCloseProcessDialog = () => {
  if (processRuleFormRef.value) {
    processRuleFormRef.value.resetFields();
  }
  // 刷新数据
  editForm.value = {
    // 表单显示字段
    procAbbrev: "", // 工序简称 (对应 gxjc)
    procDesc: "", // 工序描述 (对应 gxms)
    procType: "", // 工序类型 (对应 gxlx, 值: "0"-普通, "1"-焊接, "2"-焊临, "3"-无损)
    procTrade: "", // 工种 (对应 gz)
    procTeam: "", // 班组 (对应 workTeam)
    procEquip: "", // 设备 (对应 shebei)
    procSetWorkshopId: "06", // 所属车间 (默认值: "6")
    procStandardHours: "", // 工时定额
    procRepairFlag: "0", // 是否返修 (开关值: "1"-是, "0"-否)
    remark: "", // 备注

    // 隐藏字段 (v-if="false")
    procAddFlag: "1", // 工序是否自定义添加
    procSeq: "", // 工序序号
    billNumber: "", // 清单号
    orderNumber: "", // 令号
    partIid: "", // 件IID
    nodeIid: "", // 节点IID
    moduleIid: "", // 模块IID
    onOrDown: "", //上或者下0为上1为下
  };

  addDialogVisible.value = false;
};

// 点击接头描述的+按钮
const handleAddHf = async (row) => {
  try {
    // 首先获取已选接头列表
    console.log(row, "???");
    await getHfList(row.taskWeldSysDes);

    hfSelectRow.value = row;
    gxIid.value = row.procIid;
    const params = {
      billNumber: row.billNumber,
      orderNumber: row.orderNumber,
      procType: row.procType,
      procIid: row.procIid,
      // procIid:
      //   row.procIid !== undefined && row.nodeIid !== null ? row.nodeIid : "",
    };
    const res = await getWeldingList(params);
    if (res.code === 200) {
      hfList.value = res.rows.map((item, index) => ({
        ...item,
        id: index + 1, // 添加自增ID列，从1开始
      }));
    }

    if (selectHfList.value && selectHfList.value.length > 0) {
      const selectedIds = new Set(
        selectHfList.value.map((item) => item.weldSeamNum)
      );
      const filteredArray = hfList.value.filter(
        (item) => !selectedIds.has(item.weldSeamNum)
      );
      hfList.value = filteredArray;
      // 列表排序，已经选中的放在前面
      // hfList.value = [...hfList.value].sort((a, b) => {
      //   return (b.isCheck ? 1 : 0) - (a.isCheck ? 1 : 0);
      // });
    }
  } catch (error) {
    console.log(error);
  }
  addHfDialogVisible.value = true;
};

// 行点击事件处理
const handleRowClick = (row, column, event) => {
  // 阻止事件冒泡
  // 完全阻止事件冒泡和默认行为
  if (event) {
    event.stopPropagation();
    event.preventDefault();
    event.stopImmediatePropagation(); // 新增：立即停止所有后续事件处理
  }
};

// 根据taskWeldSysDes查询已有接头列表
const getHfList = async (value) => {
  if (!value) {
    return;
  }

  try {
    const params = { weldSysNum: value };
    const res = await getWeldingSewingDetail(params);
    if (res.code === 200) {
      selectHfList.value = res.data.map((item, index) => ({
        ...item,
        id: index + 1,
        isCheck: true,
      }));
    }
  } catch (error) {
    console.log(error);
  }
};

// 点击D区和E2区的备注的编辑按钮
const handleEdit = (row, value) => {
  moduleRemarks.value = row.remark;
  if (value === "零组件") {
    isLzjRemark.value = true;
    Iid.value = row.partStructureIid;
  } else if (value === "工序") {
    // 如果是工序备注
    isLzjRemark.value = false;
    Iid.value = row.procIid;
  }
  addRemarkDialogVisible.value = true;
};

// 点击弹窗的确定按钮，保存备注
const handleEditRemark = async () => {
  if (isLzjRemark.value) {
    // 如果是修改零组件备注
    // 调用接口修改数据
    const params = {
      iid: Iid.value,
      remark: moduleRemarks.value,
    };
    const res = await updateComponentRemark(params);
    if (res.code === 200) {
      ElMessage.success("修改零组件备注成功！");
      // 更新本条数据
      if (partListNo.value && lhDm.value) {
        const pData = {
          billNumber: partListNo.value,
          orderNumber: lhDm.value,
          partTypes: props.selectValues,
        };
        const resData = await queryPartProgressList(pData);
        if (resData.code === 200) {
          childTableData.value = resData.rows;
          // highlightByPartStructureIid(Iid.value);
        }
      }
      // 关闭弹窗
      addRemarkDialogVisible.value = false;
    } else {
      const errorMsg = "保存零组件备注失败！错误原因：" + res.msg;
      ElMessage.error(errorMsg);
    }
  } else {
    // 如果是工序备注
    // 调用接口修改数据
    const params = {
      procIid: Iid.value,
      remark: moduleRemarks.value,
    };
    const res = await updateProgress(params);
    if (res.code === 200) {
      ElMessage.success("更新工序备注完成!");
      // 根据工序id更新行数据
      await updateByProcIid(Iid.value);
      // 关闭弹窗
      addRemarkDialogVisible.value = false;
    } else {
      const errorMsg = "保存工序备注失败！错误原因：" + res.msg;
      ElMessage.error(errorMsg);
    }
  }
};

// 递归展开所有节点（包括子节点的子节点）
const expandAllRows = (rows) => {
  if (!childTableRef.value || !rows) return;

  rows.forEach((row) => {
    // 展开当前行
    childTableRef.value.toggleRowExpansion(row, true);

    // 如果有子节点，递归展开
    if (row.childList && row.childList.length > 0) {
      expandAllRows(row.childList);
    }
  });
};

// 根据清单号令号获取部件作业进度列表
const getManufactureProgressList = async () => {
  // 判断一下清单号是否为空
  if (!props.singleRow[0].billNumber) {
    return;
  }

  try {
    // 开启进度条
    props.progressBarRef?.start();
    const params = {
      billNumber: props.singleRow[0].billNumber,
      orderNumber: props.singleRow[0].orderNumber,
      partTypes: props.selectValues,
    };
    console.log("params", params);

    const res = await queryPartProgressList(params);
    if (res.code === 200) {
      childTableData.value = res.rows;

      const maxWidth = calculatePlanStatusMaxWidth(res.rows);
      updatePlanStatusColumnWidth(maxWidth);

      nextTick(() => {
        // 递归展开所有节点（包括子节点的子节点）
        expandAllRows(childTableData.value);

        // 强制重新计算表格布局
        if (childTableRef.value) {
          setTimeout(() => {
            childTableRef.value.doLayout();
          }, 100);
        }

        // 首行选中
        if (childTableData.value.length > 0 && childTableRef.value) {
          // 3. 确保表格刷新
          childTableRef.value.doLayout?.();
          // 4. 设置选中行
          childTableRef.value.setCurrentRow(childTableData.value[0]);
          // 5. 右边表格显示首行对应的内容
          // 构造rightChildTableData表格数据
          // 5.1 首先清空表单数据
          rightChildTableData.value = [];
          // 5.2 添加相关件第一行件号+相关件
          const partName = {
            partsName: childTableData.value[0].partNumber + " 相关件",
          };
          rightChildTableData.value.push(partName);
          // 5.3 循环相关件列表
          childTableData.value[0].relatedPartsJsons.forEach((item) => {
            const des = {
              partsName: item.partNumber + " " + item.partName,
              materialStatus: item.materialStatus,
            };
            rightChildTableData.value.push(des);
          });
        }
      });
    }
    // 给每个js一个hasColumns的属性
    console.log(childTableData);
  } catch (error) {
    console.error(error);
  } finally {
    // 关闭进度条
    props.progressBarRef?.complete();
  }
};

// 根据件id，节点id查询工序列表
const getProcessList = async (value) => {
  try {
    // 开启进度条
    props.progressBarRef?.start();
    console.log(value);
    const res = await getProcessListData(value);
    if (res.code === 200) {
      // 在获取数据后添加序号
      processTableList.value = res.data.map((item, index) => ({
        ...item,
        index: index + 1, // 添加序号字段
      }));
      nextTick(() => {
        if (processTableList.value.length > 0 && processTableRef.value) {
          processTableRef.value.doLayout();
          processTableRef.value.setCurrentRow(processTableList.value[0]);
        }
      });
    }
  } catch (error) {
    console.error(error);
  } finally {
    // 停止进度条
    props.progressBarRef?.complete();
  }
};

// 接头描述点击选择或者取消选择
const handleSelectHf = async (row, index) => {
  row.isCheck = true;
  // 将数据填充到下方已选接头列表中 并在列表中删除当前条
  if (row.weldWPSNums && row.weldWPSNums.length == 1) {
    row.weldWPSNumCheck = row.weldWPSNums[0];
  }
  // 清空数据中焊接方法列的值，将新值推入下方已选表格中
  let newRow = row;
  newRow.weldMethod = "";

  selectHfList.value.push(newRow);
  hfList.value.splice(index, 1);
  if (newRow.weldWPSNumCheck) {
    getWPSMethodAndQuant(newRow);
  }

  // 列表排序，已经选中的放在前面
  // hfList.value = [...hfList.value].sort((a, b) => {
  //   return (b.isCheck ? 1 : 0) - (a.isCheck ? 1 : 0);
  // });
};

const handleCancelHf = async (row, index) => {
  // 点击取消选择，首先查询数据库，是否可以取消
  let hfArray = [];
  hfArray.push(row.weldSeamNum);
  const params = {
    procType: hfSelectRow.value.procType,
    procIid: hfSelectRow.value.procIid,
    procAbbrev: hfSelectRow.value.procAbbrev,
    billNumber: hfSelectRow.value.billNumber,
    orderNumber: hfSelectRow.value.orderNumber,
    weldDetailList: hfArray,
  };

  const res = await checkWeldingSewing(params);
  if (res.code === 200) {
    // 点击取消选择，从选择的数组中取消这个id的接头
    row.isCheck = false;
    selectHfList.value = selectHfList.value.filter(
      (item) => item.weldSeamNum !== row.weldSeamNum
    );
    row.weldWPSNumCheck = "";
    hfList.value.push(row);
  } else if (res.code === 500) {
    const errorMsg = "接头" + row.weldSeamNum + "不允许取消！原因：" + res.msg;
    ElMessage.error(errorMsg);
  }
};

// 获取车间列表
const getWorkshopList = async () => {
  try {
    const res = await getList();
    if (res.code === 200) {
      workshopList.value = res.rows;
    }
  } catch (error) {
    console.error("获取车间列表失败:", error);
  }
};

// 获取班组信息列表
const getWorkteamList = async () => {
  try {
    const params = {
      teamName: "",
      teamCode: "",
      teamDesc: "",
    };
    const res = await queryListTeam(params);
    if (res.code === 200) {
      workTeamList.value = res.data;
    }
  } catch (error) {
    console.error("获取班组信息列表失败", error);
  }
};

// 已选工序列表取消选择
const handleSelectOut = (row, value) => {
  if (value === "待选工序列表") {
    row.isCheck = !row.isCheck; // 切换选中状态

    if (row.isCheck) {
      // 添加到已选列表
      selectOutList.value = [...selectOutList.value, row];
    } else {
      // 从已选列表移除
      selectOutList.value = selectOutList.value.filter(
        (item) => item.index !== row.index
      );
    }
  } else {
    // 取消选择
    row.isCheck = false;
    // 从已选列表移除
    selectOutList.value = selectOutList.value.filter(
      (item) => item.index !== row.index
    );
  }
};

// 根据procIid更新工序
const updateByProcIid = async (value) => {
  if (!value) return;

  const params = {
    procIid: value,
  };
  console.log("根据procIid更新工序", params);
  console.log("列表", processTableList.value);
  try {
    const res = await getProcessListData(params);
    if (res.code === 200) {
      const rowData = res.data;
      // 根据procIid更新工序
      const index = processTableList.value.findIndex(
        (item) => item.procIid === value
      );
      if (index !== -1) {
        // 1. 更新数组数据
        processTableList.value.splice(index, 1, rowData[0]);
        // 2. 使用 nextTick 确保 DOM 更新后设置当前行
        nextTick(() => {
          if (processTableRef.value) {
            processTableRef.value.setCurrentRow(rowData[0]);
          }
        });
        editGx.value = true;
      } else {
        console.warn(`未找到procIid为${value}的工序`);
      }
    }
  } catch (error) {
    console.error(error);
  }
};

// 点击E1区域的节点
const handleClickNode = async (nodeIid, procIid) => {
  if (nodeIid) {
    // 高亮节点
    activeId.value = nodeIid;
    // 根据nodeID查询工序列表
    const params = {
      nodeIid: nodeIid,
    };
    dblParams.value = params;
    await getProcessList(params);
  } else {
    // 高亮节点
    activeId.value = procIid;
    // 根据nodeID查询工序列表
    const params = {
      procIid: procIid,
    };
    dblParams.value = params;
    await getProcessList(params);
  }
};

// E区抽屉关闭事件
const handleDrawerClose = async () => {
  activeId.value = null;
  // 检查是否需要更新D区
  if (editGx.value) {
    try {
      // 调用接口更新D区，但不应该影响singleRow
      await getManufactureProgressList();
    } catch (error) {
      console.error("更新D区数据失败:", error);
    } finally {
      editGx.value = false; // 重置标志
    }
  }
};

// E2区 更新设备数据
const handleSelectChange = async (row) => {
  // 如果数据为空，则不处理
  if (!row) {
    return;
  }

  // 更新设备数据
  // selectShebeiValue
  const params = {
    procIid: row.procIid,
    procEquip: row.procEquip,
  };
  const res = await updateProgress(params);
  if (res.code === 200) {
    ElMessage.success("“更新工序指定设备完成!");
    await updateByProcIid(row.procIid);
  } else {
    const errorMsg = "更新设备信息失败！错误原因：" + res.msg;
    ElMessage.error(errorMsg);
  }
};

// 载入工序简称
const loadGxjc = async () => {
  try {
    const res = await getProdBasic();
    if (res.code === 200) {
      gxjcList.value = res.rows;
    }
  } catch (error) {
    ElMessage.error(error);
  }
};

// 选择工序简称的事件
const handleProcAbbrevChange = (selectedValue) => {
  // 获取选中项的相关信息
  const selectItem = gxjcList.value.find(
    (item) => item.procAbbrev === selectedValue
  );
  if (selectItem) {
    // 赋值默认班组和工种
    editForm.value.procTeam = selectItem.teamName;
    editForm.value.procTrade = selectItem.procTrade;
  }
};

// 点击添加接头界面的检索按钮
const handleSearch = async () => {
  const params = {
    searchValue: setHfbh.value,
    billNumber: partListNo.value,
    orderNumber: lhDm.value,
    procType: hfSelectRow.value.procType,
    procIid: hfSelectRow.value.procIid,
  };

  try {
    const res = await getWeldingList(params);
    if (res.code === 200) {
      hfList.value = res.rows.map((item, index) => ({
        ...item,
        id: index + 1, // 添加自增ID列，从1开始
      }));
      if (selectHfList.value && selectHfList.value.length > 0) {
        const selectedIds = new Set(
          selectHfList.value.map((item) => item.weldSeamNum)
        );
        const filteredArray = hfList.value.filter(
          (item) => !selectedIds.has(item.weldSeamNum)
        );
        hfList.value = filteredArray;
        // 列表排序，已经选中的放在前面
        // hfList.value = [...hfList.value].sort((a, b) => {
        //   return (b.isCheck ? 1 : 0) - (a.isCheck ? 1 : 0);
        // });
      }
    }
  } catch (error) {
    console.log(error);
  }
};

// 保存接头信息
const handleConfirmHf = async () => {
  if (!hfSelectRow.value) {
    ElMessage.error("未获取到工序ID，无法绑定！");
    return;
  }
  if (!selectHfList.value || selectHfList.value.length === 0) {
    ElMessage.error("已选接头别表为空！");
    return;
  }
  let flag = false;
  if (hfSelectRow.value.procType == "1" || hfSelectRow.value.procType == "3") {
    selectHfList.value.forEach((ele) => {
      if (ele.weldWPSNumCheck == "" || ele.weldWPSNumCheck == null) {
        flag = true;
      }
    });
  }

  if (flag) {
    ElMessage.error("工艺卡编号为空！");
    return;
  }

  try {
    // 提取 weldSeamNum 字段到 weldDetailList
    // const weldDetailList = selectHfList.value.map((item) => item.weldSeamNum);
    // 把selectHfList列表中的焊接方法转换一下，不传焊材信息
    // 把selectHfList列表中的焊接方法转换一下，不传焊材信息
    let weldDetailList = [];
    selectHfList.value.forEach((item) => {
      let weldMethod = item.weldMethod;
      if (weldMethod) {
        // 1.先按分号进行分割
        const parts = weldMethod.split(";");
        // 2. 提取每个部分的焊接方法名称（冒号前的部分）
        const methods = parts
          .map((part) => {
            // 按冒号分割，取第一部分（焊接方法名）
            const methodPart = part.split("：")[0]; // 注意这里是中文冒号
            return methodPart ? methodPart.trim() : "";
          })
          .filter((method) => method.length > 0); // 过滤掉空字符串

        // 创建一个新对象，保留原始对象不变
        const newItem = {
          ...item,
          weldMethod: methods.join(";"),
        };

        // 添加到 weldDetailList
        weldDetailList.push(newItem);
      }
    });
    console.log("weldDetailList", weldDetailList);
    const params = {
      procType: hfSelectRow.value.procType,
      procIid: hfSelectRow.value.procIid,
      procAbbrev: hfSelectRow.value.procAbbrev,
      billNumber: hfSelectRow.value.billNumber,
      orderNumber: hfSelectRow.value.orderNumber,
      selectedWeldList: weldDetailList,
    };

    const res = await addWeldingSewing(params);
    console.log(res);
    if (res.code === 200) {
      // 根据procIid更新工序内容
      await updateByProcIid(hfSelectRow.value.procIid);
      // selectHfList.value = [];
      // addHfDialogVisible.value = false;
      closeHf();
    } else {
      const errorMsg = res.code + "保存接头信息失败！错误原因：" + res.code;
      ElMessage.error(errorMsg);
    }
  } catch (error) {
    console.error(error);
  }
};

// 取消接头弹框
const closeHf = () => {
  hfList.value = [];
  selectHfList.value = [];
  addHfDialogVisible.value = false;
};

// 获取工种信息
const getJob = async () => {
  try {
    const res = await getJobList();
    if (res.code === 200) {
      jobList.value = res.rows;
    }
  } catch (error) {
    console.error(error);
  }
};

const rowClassName = ({ row }) => {
  const classes = [];
  if (row.hasChild === "1") classes.push("has-children");
  else classes.push("no-children", "index-align-fix");
  return classes.join(" ");
};

// 高亮指定partStructureIid的行（考虑树形结构）
const highlightByPartStructureIid = (partStructureIid) => {
  if (!childTableRef.value || !partStructureIid) return;

  // 平铺表格处理
  if (!childTableData.value[0]?.childList) {
    const targetRow = childTableData.value.find(
      (row) => row.partStructureIid === partStructureIid
    );
    if (targetRow) {
      childTableRef.value.setCurrentRow(targetRow);
    }
    return;
  }

  // 树形表格处理（使用DFS查找）
  const findAndHighlightRow = (data) => {
    for (const row of data) {
      if (row.partStructureIid === partStructureIid) {
        childTableRef.value.setCurrentRow(row);
        return true;
      }
      if (row.childList && row.childList.length > 0) {
        if (findAndHighlightRow(row.childList)) return true;
      }
    }
    return false;
  };

  // 展开父节点的辅助方法
  const expandParentNodes = (targetRow) => {
    let current = targetRow;
    while (current?.parent) {
      childTableRef.value.toggleRowExpansion(current.parent, true);
      current = current.parent;
    }
  };
  findAndHighlightRow(childTableData.value);
};

// 计算节点工序进度列的最大宽度
const calculatePlanStatusMaxWidth = (data) => {
  if (!data || data.length === 0) return 800; // 默认最小宽度

  let maxWidth = 0;

  // 递归遍历所有行数据
  const traverseRows = (rows) => {
    rows.forEach((row) => {
      if (row.nodeList && row.nodeList.length > 0) {
        // 计算当前行的节点宽度
        const rowWidth = calculateRowNodeWidth(row.nodeList);
        maxWidth = Math.max(maxWidth, rowWidth);
      }

      // 递归处理子行
      if (row.childList && row.childList.length > 0) {
        traverseRows(row.childList);
      }
    });
  };

  traverseRows(data);

  // 添加一些padding并确保最小宽度
  return Math.max(maxWidth + 30, 800);
};

// 计算单行节点列表的宽度
const calculateRowNodeWidth = (nodeList) => {
  if (!nodeList || nodeList.length === 0) return 0;

  let totalWidth = 0;
  nodeList.forEach((node) => {
    // 根据节点类型计算宽度
    if (node.blockType === "3") {
      // 胶囊样式节点 - 估算宽度
      const textWidth = getTextWidth(node.abbrev || "", "14px Arial");
      // 胶囊样式总宽度 = 左侧(20px) + 中间(文本宽度+padding) + 右侧(20px) + margin(10px)
      totalWidth += 20 + Math.max(textWidth, 90) + 20 + 12;
    } else if (node.blockType === "2") {
      // 方框样式节点 - 估算宽度
      const textWidth = getTextWidth(node.abbrev || "", "14px Arial");
      // 方框样式总宽度 = 文本宽度 + padding(10px*2) + margin(10px)
      totalWidth += Math.max(textWidth, 90) + 20 + 12;
    } else {
      // 默认样式节点
      const textWidth = getTextWidth(node.abbrev || "", "14px Arial");
      totalWidth += Math.max(textWidth, 90) + 20 + 12;
    }
  });

  return totalWidth;
};

// 获取文本宽度的辅助函数
const getTextWidth = (text, font) => {
  if (!text) return 0;

  // 创建临时span元素来测量文本宽度
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  context.font = font;
  const metrics = context.measureText(text);
  return metrics.width;
};

// 更新节点工序进度列的宽度
const updatePlanStatusColumnWidth = (width) => {
  const planStatusColumn = childTableColumns.value.find(
    (col) => col.prop === "planStatus"
  );
  if (planStatusColumn) {
    planStatusColumn.width = width;
    planStatusColumn.minWidth = Math.max(width, 800);
  }
};

// 点击查看变更按钮
const handleShowChange = async (row) => {
  selectedRow.value = row;
  oaDialogVisible.value = true;
  activeOaDialogTab.value = "process";

  await loadActiveTabData();
};

// 点击变更界面导出按钮响应的事件
const handleExport = async () => {
  try {
    let params = {
      tabFlag: "",
      productCode: selectedRow.value.orderNumber,
      qdhSelect: selectedRow.value.billNumber,
    };
    let filename =
      selectedRow.value.orderNumber +
      "_" +
      selectedRow.value.billNumber +
      ".xlsx";
    if (activeOaDialogTab.value === "process") {
      params.tabFlag = "1";
    } else if (activeOaDialogTab.value === "design") {
      params.tabFlag = "2";
    } else if (activeOaDialogTab.value === "material") {
      params.tabFlag = "3";
    } else if (activeOaDialogTab.value === "ncr") {
      params.tabFlag = "4";
    } else if (activeOaDialogTab.value === "auxiliary") {
      params.tabFlag = "5";
    }

    const res = await exportOaViewList(params);
    // 创建 Blob 对象
    const blob = new Blob([res], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const disposition = res.headers?.["content-disposition"];
    if (disposition) {
      const fileNameRegex = /filename[*]?=([^;]+)/i;
      const matches = fileNameRegex.exec(disposition);

      if (matches && matches[1]) {
        // 处理带编码的文件名（UTF-8 编码）
        const utf8FilenameRegex = /UTF-8''([\w%\-\.]+)/i;
        const defaultFilenameRegex = /filename="?([^"]+)"?/;

        let utf8Matches = disposition.match(utf8FilenameRegex);
        if (utf8Matches && utf8Matches[1]) {
          filename = decodeURIComponent(utf8Matches[1]);
        } else if (
          (utf8Matches = disposition.match(defaultFilenameRegex)) &&
          utf8Matches[1]
        ) {
          filename = utf8Matches[1];
        }
      }
    }

    // 创建下载链接并触发浏览器下载
    const downloadUrl = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(downloadUrl);
  } catch (error) {
    console.error("导出失败:", error);
    proxy.$message.error("导出失败：" + error.message);
  }
};

const handleOaTabChange = async (tabName) => {
  console.log("Tab changed to:", tabName);
  activeOaDialogTab.value = tabName;
  await loadActiveTabData();
};

const loadActiveTabData = async () => {
  if (!selectedRow.value) {
    console.warn("No row selected");
    return;
  }

  try {
    loading[activeOaDialogTab.value] = true;
    const params = {
      qdhSelect: selectedRow.value.billNumber,
      productCode: selectedRow.value.orderNumber,
      pageNum: 1,
      pageSize: 20,
    };

    console.log(
      "Loading data for tab:",
      activeOaDialogTab.value,
      "with params:",
      params
    );

    let response;
    switch (activeOaDialogTab.value) {
      case "process":
        response = await listOaViewProcessChanges(params);
        if (response && response.code === 200) {
          //processChangesData.value = response.data || [];
          // 对 processDocumentsAfter 字段进行处理，将 <br> 替换为换行符
          processChangesData.value = (response.data || []).map((item) => {
            return {
              ...item,
              processDocumentsAfter: item.processDocumentsAfter
                ? item.processDocumentsAfter.replace(/<br>/g, "\n")
                : item.processDocumentsAfter,
            };
          });
          console.log("Loaded process changes:", processChangesData.value);
        }
        break;
      case "design":
        response = await listOaViewDesignChanges(params);
        if (response && response.code === 200) {
          designChangesData.value = response.data || [];
          console.log("Loaded design changes:", designChangesData.value);
        }
        break;
      case "material":
        response = await listOaViewMaterialSubstitution(params);
        if (response && response.code === 200) {
          materialSubstitutionData.value = response.data || [];
          console.log(
            "Loaded material substitutions:",
            materialSubstitutionData.value
          );
        }
        break;
      case "ncr":
        response = await listOaViewNcrBill(params);
        if (response && response.code === 200) {
          ncrData.value = response.data || [];
          console.log("Loaded NCR data:", ncrData.value);
        }
        break;
      case "auxiliary":
        response = await listOaViewAuxiliaryMachineChanges(params);
        if (response && response.code === 200) {
          auxiliaryMachineData.value = response.data || [];
          console.log(
            "Loaded auxiliary machine changes:",
            auxiliaryMachineData.value
          );
        }
        break;
    }
  } catch (error) {
    console.error("加载数据失败:", error);
    proxy.$message.error("加载数据失败：" + error.message);
  } finally {
    loading[activeOaDialogTab.value] = false;
  }
};

async function getTokenAndOpenViewer(str) {
  try {
    // 获取token
    const tokenResponse = await fetch("/drawApi/Token/getToken");
    if (!tokenResponse.ok) {
      throw new Error(`HTTP error! status: ${tokenResponse.status}`);
    }
    const token = await tokenResponse.text();
    console.log("获取的token:", token);

    // 生成URL
    const now = dayjs().format("YY-MM-DD HH:mm");
    const url = `http://172.16.224.16:12345/drawingviewer/index?token=${token}&code=${str}&watermark=${
      useUserStore().name
    }      ${now}`;

    // 打开URL (浏览器环境)
    window.open(url, "_blank");

    // 如果是Node.js环境，可以使用:
    // require('open')(url);
  } catch (error) {
    console.error("Error:", error);
  }
}

// 添加接头界面焊接工艺卡编号改变的事件
const handleWPSNumChanged = (row) => {
  getWPSMethodAndQuant(row);
};

// 根据选中的焊接工艺卡编号获取焊接方法和焊材
const getWPSMethodAndQuant = async (row) => {
  if (!row.weldWPSNumCheck) {
    console.error("焊接工艺卡编号不得为空！");
    return;
  }
  try {
    const params = {
      billNumber: partListNo.value,
      orderNumber: lhDm.value,
      weldNum: row.weldSeamNum,
      weldWPSNum: row.weldWPSNumCheck,
    };
    const res = await getWeldMethodAndMaterial(params);
    if (res.code === 200) {
      let weldMethod = "";
      let hjffs = "";
      if (res.rows) {
        res.rows.forEach((item) => {
          if (item) {
            weldMethod = weldMethod
              ? weldMethod +
                "\n" +
                item.weldMethod +
                "：" +
                item.materialNum +
                ";"
              : item.weldMethod + "：" + item.materialNum + ";";
            hjffs = hjffs ? hjffs + ";" + item.weldMethod : item.weldMethod;
          }
        });
        row.weldMethod = weldMethod;
        row.hjff = hjffs;
      }
    }
  } catch (error) {
    console.error("获取焊接方法和焊材数量失败！", error);
  }
};

// 接头颜色
const tableRowClassName = ({ row, rowIndex }) => {
  if (row.isSuggestion && row.isSuggestion === "建议") {
    return "isSuggestion";
  } else if (row.isSuggestion && row.isSuggestion === "所有") {
    return "isNotSuggestion";
  }
  return "";
};
</script>

<style lang="scss" scoped>
@import "@/styles/panel-form.scss";
.sortable-ghost {
  opacity: 0.6;
  background-color: #f0f0f0 !important;
}
:deep(.el-table thead tr th:not(:last-child)) {
  border-right: none !important;
}
// 表格样式
.node-table {
  flex: 1;
  display: flex;
  overflow: hidden; /* 重要：防止内部溢出 */
  min-height: 0;

  /* 左侧表格容器 */
  .node-table-left {
    flex: 0 0 85%;
    display: flex;
    flex-direction: column;
    height: 100%;
    min-height: 0; /* 继承父容器高度限制 */
    overflow-x: auto !important;

    /* 实际表格元素 */
    :deep(.el-table) {
      width: max-content !important;
      min-width: 100% !important;

      /* 固定表头 */
      :deep(.el-table__header-wrapper) {
        overflow-x: visible !important;
        position: sticky;
        top: 0;
        z-index: 10;
      }

      /* 确保表格滚动容器正确 */
      :deep(.el-table__body-wrapper) {
        overflow-x: auto !important;
      }
    }

    :deep(.el-table__expand-icon) {
      position: absolute;
      top: 50%; /* 添加垂直居中定位 */
      left: 0; /* 添加水平居中定位 */
      transform: translateY(-50%); /* 确保完全居中 */
      display: flex !important;
      justify-content: flex-start;
      align-items: center;
      width: 24px;
      height: 24px;
      margin: 0 auto;
      cursor: pointer !important;

      // 方块背景
      &::before {
        content: "";
        position: absolute;
        width: 18px;
        height: 18px;
        background: #f3f3f3;
        border: 1px solid #c1c5cd;
        border-radius: 3px;
        box-shadow: 0px 1px 3px rgba(0, 0, 0, 0.1);
        z-index: 1;
        top: 50%; /* 添加垂直居中定位 */
        left: 50%; /* 添加水平居中定位 */
        transform: translate(-50%, -50%); /* 确保完全居中 */
      }

      // 加号图标
      &:not(.el-table__expand-icon--expanded)::after {
        content: "+";
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        color: #00558d;
        font-size: 16px;
        font-weight: bold;
        line-height: 1;
        z-index: 2;
        display: block;
      }

      // 减号图标
      &.el-table__expand-icon--expanded::after {
        content: "-";
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        color: #00558d;
        font-size: 16px;
        font-weight: bold;
        line-height: 1;
        z-index: 2;
      }

      &.no-children .el-table__expand-icon {
        display: none !important;
      }
    }

    /* 确保单元格内容不会与图标重叠 */
    :deep(.el-table__cell) {
      padding-left: 24px !important; /* 根据图标宽度调整 */
      position: relative;
    }

    :deep(.no-children) {
      .el-table__cell:first-child {
        padding-left: -6px !important; // 调整为合适的间距值
      }

      .cell {
        padding-left: -6px !important; // 移除单元格内容的额外内边距
      }
    }

    /* 确保文字紧贴图标 */
    :deep(.el-table__cell .cell) {
      text-align: left !important;
    }
  }

  // 标签容器
  .tag-container {
    display: flex !important;
    align-items: center !important;
    width: fit-content !important;
    min-width: 100% !important;
    overflow: visible !important;
  }

  // 节点项包装器
  .node-item-wrapper {
    display: flex;
    align-items: center;
    overflow: visible !important;
  }

  // 胶囊列表样式
  .capsule-list {
    flex-shrink: 0;
    min-width: fit-content;
    overflow: visible !important;
  }

  // 确保表格可以横向滚动（整个表格）
  :deep(.node-table-left .el-table) {
    overflow-x: auto !important;
  }

  // 确保表格内容区可以适应内容
  :deep(.node-table-left .el-table__body-wrapper) {
    overflow-x: visible !important;

    .el-table__cell[data-prop="planStatus"] {
      .cell {
        width: fit-content !important;
        min-width: 700px !important; // 与minWidth一致
        overflow-x: visible !important;
      }
    }
  }

  :deep(th.el-table__cell) {
    .cell {
      cursor: auto !important;
    }
  }

  /**右侧表格容器 */
  .node-table-right {
    flex: 0 0 15%; /* 不伸缩，固定15%宽度 */
    border: 1px solid;
    border-radius: 12px;
    margin-left: 10px;

    .el-table {
      :deep(.cell) {
        padding: 0px !important;
      }
    }

    :deep(.el-table--default .el-table__cell) {
      padding: 0px !important;
    }
  }
}
.el-table,
.node-table,
.node-table-bottom {
  // 表格阴影
  :deep(.el-table__row) {
    border-radius: 10px;
    box-shadow: 0px -2px 11px 0px rgba(0, 0, 0, 0.5) inset,
      0px 3px 30px 0px rgba(255, 255, 255, 0.5) inset,
      0px 3px 6px -1px rgba(0, 0, 0, 0.2);
  }
  :deep(.el-table__body-header) th,
  :deep(.el-table__header) th {
    box-shadow: 1px 16px 9px -9px rgba(255, 255, 255, 0.25) inset,
      1px -6px 13px -7px rgba(0, 0, 0, 0.25) inset,
      -4px 8px 10px 0px rgba(59, 68, 81, 0.5);
    overflow: hidden;
  }
  :deep(th.el-table__cell) {
    position: relative;
    &:first-child {
      border-top-left-radius: 18px;
    }
    &:last-child {
      border-top-right-radius: 18px;
    }
    &:nth-child(even) {
      background-color: #3f444d !important;
    }
    &:nth-child(odd) {
      background-color: #3f444d !important;
    }
    .cell {
      font-size: 16px !important;
      display: flex;
    }
  }
  :deep(.el-table__row) {
    background-color: #fff;
    .cell {
      font-size: 16px !important;
      color: #333 !important;
    }
  }
  :deep(td.el-table__cell) {
    &:first-child {
      border-top-left-radius: 8px;
      border-bottom-left-radius: 8px;
    }
    &:last-child {
      border-top-right-radius: 8px;
      border-bottom-right-radius: 8px;
    }
  }
  :deep(td) {
    text-align: center;
    vertical-align: middle;
  }
  :deep(.el-table__body tr:hover > td) {
    background-color: #98c9eb !important;
  }

  // 修复节点项样式
  .node {
    width: fit-content !important;
    min-width: 100% !important;
    white-space: nowrap !important;
    overflow-x: visible !important;
    display: block !important;
  }

  .node-item {
    display: inline-flex;
    min-width: fit-content;
    white-space: nowrap;
    padding: 10px 5px;
    border-radius: 20px;
    border-top: 2px solid #94a0bb !important;
    border-bottom: 2px solid #94a0bb !important;
    border-left: 2px solid #94a0bb !important;
    border-right: 2px solid #94a0bb !important;
    height: 40px;
    font-size: 14px;
    background-clip: padding-box;
    flex-shrink: 0; // 禁止节点项缩小
    min-width: fit-content; // 宽度适应内容
    position: relative; // 确保层级
    z-index: 1; // 避免被覆盖
    box-shadow: 2px 2px 9px 0px rgba(0, 18, 45, 0.5),
      -3px -3px 9px 0px rgba(225, 246, 255, 0.5);
    /* 移除默认背景色 */
    background: none !important;
    // 添加最小宽度为6个字符的样式
    min-width: 6em;
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .node-item-block {
    display: inline-flex;
    min-width: fit-content;
    white-space: nowrap;
    padding: 10px 5px;
    border-top: 2px solid #94a0bb !important;
    border-bottom: 2px solid #94a0bb !important;
    border-left: 2px solid #94a0bb !important;
    border-right: 2px solid #94a0bb !important;
    height: 40px;
    font-size: 14px;
    background-clip: padding-box;
    flex-shrink: 0; // 禁止节点项缩小
    min-width: fit-content; // 宽度适应内容
    position: relative; // 确保层级
    z-index: 1; // 避免被覆盖
    box-shadow: 2px 2px 9px 0px rgba(0, 18, 45, 0.5),
      -3px -3px 9px 0px rgba(225, 246, 255, 0.5);
    /* 移除默认背景色 */
    background: none !important;
    // 添加最小宽度为6个字符的样式
    min-width: 6em;
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  // 进度
  .progress {
    display: flex;
    align-items: center;
    width: fit-content;
    height: 40px; /* 设置高度 */
    position: relative;
    .order-list {
      border-radius: 3px;
    }
  }
  .part-name {
    span {
      color: #4242f8;
      cursor: pointer;
    }
  }
  // 表格阴影
  :deep(.el-table__row),
  :deep(.el-scrollbar__wrap) {
    border-radius: 10px;
  }
}
:deep(.el-table--fit) {
  margin-bottom: 0px !important;
}
.role-detail {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: auto; /* 确保可以滚动 */
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE/Edge */
  height: 100%; /* 确保有足够的高度 */
  max-height: 100%; /* 限制最大高度 */

  &::-webkit-scrollbar {
    display: none; /* Chrome/Safari/Opera */
  }
}
.loading-indicator {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.7);
}
/* 右侧面板内部样式 */
:deep(.right-panel) {
  background: #272f38;
  border-radius: 8px;
  box-shadow: -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
    2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
    -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
  padding: 10px;
}
.custom-header {
  flex: 1;

  :deep(.right-icons) {
    display: none !important;
  }
}
.action-button {
  background: none;
  border: none;
  color: #00558d;
  cursor: pointer;
  font-size: 14px;
  padding: 4px 8px;
  border-radius: 4px;
  transition: all 0.3s ease;

  &:hover {
    color: #febf3b;
    background-color: rgba(254, 191, 59, 0.1);
  }

  &.assign-button {
    display: inline-block;
    white-space: nowrap;
  }
}
.preset-shift-btn {
  background-color: #3f444d;
  border-color: transparent;
  color: #ffffff;
  margin-right: 8px; // 保留或根据需要调整
  border-radius: 8px;
  box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
    -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
    2px 2px 4px 0px rgba(0, 0, 0, 0.75);
  padding: 9px 20px;
  height: 36px;
  font-size: 14px;
  position: relative;
  transition: all 0.2s ease;

  &:hover {
    background-color: #4a4f58;
    border-color: transparent;
    color: #ffffff;
  }

  &:active {
    background-color: #333a44;
    box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.15) inset,
      -1px -1px 4px 0px rgba(59, 68, 81, 0.5),
      1px 1px 2px 0px rgba(0, 0, 0, 0.5);
  }
}
.tab-item {
  display: inline-block;
  width: 100px;
  height: 36px;
  line-height: 36px;
  text-align: center;
  cursor: pointer;
  color: #ffffff;
  font-size: 14px;
  border-radius: 8px;
  background-color: #3f444d;
  border-color: transparent;
  transition: all 0.3s ease;
  margin-right: 8px;

  &.active {
    background-color: #469cd5;
    box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
      -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
    color: #272f38;
    font-size: 14px;
    border-color: transparent;
  }
}
.PLAN-container {
  position: relative;
}
.data-statistics {
  display: flex;
  align-items: center;
  padding-left: 8px;
  border-radius: 8px;
  bottom: 0px;
  left: 0px;
  right: 10px;
  height: 48px;
  position: absolute;
  background-color: #333a44;
  width: 100%;
  box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
    -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
  .statistics-item {
    margin-right: 40px;
  }
}

:deep(.el-overlay) {
  position: absolute !important;
}

:deep(.el-drawer) {
  width: v-bind(drawerWidth) !important;
  position: absolute !important;
  bottom: 0;
  left: 0;
  max-width: 100%;
  transform: translateY(0) !important;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.3);
  background-color: #fcfefd !important;
}
/* 自定义拖动区域样式 */
.drag-hint-icon {
  position: absolute;
  right: 0;
  height: 22px;
  width: 3px;
  background: #8c8f94;
}

.tag-container {
  display: inline-flex !important;
  align-items: center !important;
  width: auto !important;
  min-width: 100% !important;
  overflow-x: visible !important;
}
.tag {
  padding: 4px 12px;
  background: #e0f7fa;
  border-radius: 16px;
  font-size: 14px;
  /* 以下任一属性都能实现宽度自适应 */
  display: inline-block;
  /* 或 */
  width: fit-content;
}
// 胶囊
.capsule-list {
  display: flex;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1); // 添加阴影
  transition: box-shadow 0.3s ease; // 可选：悬停动画
  min-width: 6em; // 添加最小宽度为6个字符

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15); // 悬停加深阴影
  }
  .capsule-list-left {
    width: 20px;
    border-radius: 20px 0 0 20px;
    border: 2px solid #94a0bb;
  }
  .capsule-list-right {
    width: 20px;
    border-radius: 0px 20px 20px 0px;
    border: 2px solid #94a0bb;
  }
  .capsule-list-middle {
    padding: 5px 0px;
    border-top: 2px solid #94a0bb;
    border-bottom: 2px solid #94a0bb;
    font-size: 14px;
  }
}
.arrow {
  color: #469cd5;
  margin-left: 4px;
}
.expand-indicator {
  display: inline-block;
  width: 24px;
  height: 24px;
  line-height: 24px;
  text-align: center;
  font-size: 16px;
  color: #333;
  cursor: pointer;
  border-radius: 50%;
  transition: all 0.2s ease;

  &:hover {
    background-color: #f0f0f0;
    transform: scale(1.1);
  }
}

// 确保表格行和单元格有明确的高度
:deep(.el-table__body) {
  tr {
    height: 54px; /* 与行高一致 */

    td {
      vertical-align: middle !important;
      height: 54px !important;
    }
  }
}

// 特别处理展开列
:deep(.el-table__expand-column) {
  .cell {
    display: flex !important;
    justify-content: center;
    align-items: center;
    height: 100% !important;
    padding: 0 !important;
  }
}

// 展开折叠按钮
.main-table {
  flex: 0 0 auto; /* 不伸缩 */
  min-height: 100px; /* 保持最小高度 */
}

:deep(.main-table .el-table__header th) {
  padding: 15px !important;
}

/* 确保表格行有足够高度 */
:deep(.el-table__body) {
  tr {
    height: 54px;

    td {
      vertical-align: middle;
      height: 54px;
      position: relative; /* 为绝对定位的子元素提供定位上下文 */
    }
  }
}

.progress-list {
  position: relative;
  cursor: pointer;
}
.progress-list-item {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: #f0f0f0;
  border-radius: 12px;
  overflow: hidden;
  white-space: nowrap;
  padding: 5px 12px;
  min-width: 85px;
  //min-width: max-content;
  width: max-content;
  box-sizing: content-box;
  margin-right: 10px;
  height: 40px;
}

.progress-bar {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  background-color: #ff4d4d;
  border-radius: 12px 0 0 12px;
  z-index: 1;
}

.progress-text {
  position: relative;
  z-index: 2;
  color: white;
  font-size: 14px;
  white-space: nowrap;
  color: #333;
}
.progress-desc {
  position: absolute;
  right: 14px;
  top: -6px;
  z-index: 999;
  width: min-content;
  min-width: 25px;
  padding: 0 2px;
  height: 14px;
  line-height: 14px;
  white-space: nowrap;
  background-color: #fff;
  border: 1px solid #8989af;
  text-align: center;
  font-size: 12px;
  box-sizing: border-box;
  font-family: monospace;
}
.main-table :deep(.cell) {
  overflow: unset;
}
.progress-cell {
  position: relative;
  padding: 0px 12px;
  background: linear-gradient(
    to right,
    rgba(27, 182, 78, 0.5) var(--progress),
    transparent var(--progress)
  );
  background-size: 100% 100%;
  background-repeat: no-repeat;
  border-radius: 4px;
  color: #333;
  z-index: 1;
  font-size: 12px;
  line-height: 20px;
}
.pro-list-node {
  display: flex;
  color: #333;
  .pro-list-node-item {
    display: flex;
    align-items: center;
  }
  .pro-list-node-item-title {
    padding: 8px 10px;
    white-space: nowrap;
    cursor: pointer;
  }
}
:deep(.el-drawer__header) {
  margin-bottom: 0px !important;
  padding: 0px !important;
}
.blue-box {
  border: 1px solid #febf3b; /* 橙色 */
}

.black-box {
  border: 1px solid #469cd5; /* 橙色 */
}
// 右键菜单样式
.context-menu {
  position: fixed;
  min-width: 150px;
  background: white;
  border-radius: 4px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  overflow: hidden;
  z-index: 30000;

  .context-menu-item {
    padding: 10px 15px;
    cursor: pointer;
    color: #272f38;
    transition: background-color 0.2s;
    white-space: nowrap;

    &:hover {
      background-color: #f5f5f5;
      color: #00558d;
    }
  }
  .disabled {
    cursor: not-allowed;
    color: #cfd0cf;
  }
}

.no-wrap {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
/* tooltip样式 */
:deep(.el-popper) {
  color: #333 !important;
}
:deep(.expand-none) {
  .el-table__expand-icon {
    display: none !important;
  }
}
:deep(.parts-name-column) {
  .el-tooltip {
    width: auto !important;
  }
  .parts-name-column-list {
    height: 100%;
    padding: 10px;
  }
}
.button-primary {
  background: #409eff;
  border: 1px solid #409eff;
}
.process-column-cell {
  padding: 5px;
  height: 100%;
}
.el-form {
  .el-input,
  .el-textarea {
    border-radius: 8px !important;
  }
  .el-form-item {
    margin-bottom: 18px;
    display: flex;
    align-items: center;
  }
  :deep(.el-form-item.is-error .el-input__wrapper),
  :deep(.el-form-item.is-error .el-textarea__inner) {
    box-shadow: 0 0 0 1px var(--el-color-danger) inset !important;
    border: none !important;
  }
  :deep(.el-input .el-input__wrapper),
  :deep(.el-textarea__inner) {
    border: 1px solid #c1c5cd !important;
  }
}
:deep(.el-form-item__label) {
  color: #333 !important;
}
:deep(.el-dialog__title) {
  color: #333 !important;
}
// 底部边框
:deep(.el-table__expanded-cell) {
  border-bottom: none !important;
}
.el-select,
.el-select.el-select--default {
  height: auto !important;
}

.no-wrap {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.header-row {
  margin-top: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  color: #000;

  .title {
    margin: 0;
    font-size: larger;
  }

  .search-controls {
    display: flex;
    align-items: center;
  }

  .search-input {
    width: 150px;
    border-color: #dcdfe6;
    border-width: 1px;
    border-style: solid;
    border-radius: 8px;
  }
}

.drawer-content {
  display: flex;
  flex-direction: column;
  height: 100%;
  margin-left: -10px;
  margin-right: -10px;
}

.tab-content-wrapper {
  border-radius: 0 0 8px 8px;
}

.change-record-container {
  .table-wrapper {
    :deep(.el-table) {
      background-color: #fcfefd !important;
      border-radius: 8px;
      box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
        -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
        2px 2px 4px 0px rgba(0, 0, 0, 0.75);
      overflow: hidden;

      .el-table__header-wrapper {
        .el-table__header {
          background-color: transparent !important;

          th {
            background-color: #eef0f3 !important;
            color: #272f38;
            font-weight: normal;
            border-bottom: none;

            &:hover {
              background-color: #f5f7fa !important;
            }
          }
        }
      }

      .el-table__body-wrapper {
        background-color: transparent !important;

        td {
          background-color: #fcfefd !important;
          color: #272f38;
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
        }

        tr:hover > td {
          background-color: #f5f7fa !important;
        }

        tr.current-row > td {
          background-color: #febf3b !important;
          color: #272f38 !important;
        }
      }

      .el-table__footer-wrapper {
        background-color: #eef0f3 !important;
        color: #272f38;
      }
    }
  }
}

.table-wrapper {
  flex: 0 0 100%;
  overflow: hidden;
  padding: 0;
  height: 100%;

  // 确保子元素可以滚动
  .node-table {
    height: 100%;
    overflow: hidden;
  }
}

:deep(.el-dialog) {
  background-color: #fff !important;
  border-radius: 10px !important;
  padding: 24px 16px !important;
  gap: 24px !important;
  opacity: 0.95 !important;
}

.el-dialog {
  .el-input,
  .el-textarea {
    border-radius: 8px !important;

    :deep(.el-input__wrapper),
    :deep(.el-textarea__inner) {
      border: 1px solid #c1c5cd !important;
      box-shadow: 0 0 0 1px #c1c5cd !important; // 确保边框颜色生效
    }
  }
}

:deep(.custom-prompt) {
  background-color: #fff !important;
}

:deep(.custom-prompt .el-message-box__content) {
  background-color: #fff !important;
}
:deep(.custom-prompt .el-message-box__wrapper) {
  background-color: #fff !important;
}
:deep(.custom-prompt .el-message-box__header),
:deep(.custom-prompt .el-message-box__btns) {
  background-color: #fff !important;
}

:deep(.index-column) {
  .cell {
    padding-left: 0 !important;
    text-align: center;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .index-cell {
    width: 100%;
    text-align: center;

    // 有子节点的行
    &.has-children {
      margin-left: -18px; // 抵消树形结构的缩进
    }
  }

  // 隐藏树形表格的默认缩进图标
  .el-table__indent {
    display: none !important;
  }
}

/* 添加以下样式 */
:deep(.el-table__expand-icon) {
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 1;
}

:deep(.el-table__expand-icon .el-icon) {
  display: block;
}

:deep(.el-table__indent) {
  display: none !important;
}

:deep(.el-table__cell) {
  padding-left: 0 !important;
  overflow: visible !important;
}

:deep(.el-table__cell .cell) {
  padding-left: 0 !important;
}

.index-cell {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
}

/* 修改为更高优先级的选择器 */
:deep(.node-table-left .no-children .el-table__cell:first-child) {
  padding-left: 8px !important;
}

/* 确保表格列容器不限制宽度 */
.el-table .auto-width-column {
  width: auto !important;
}

// 明确设置表格选中行的样式
:deep(.el-table__row--highlight) {
  background-color: #409eff !important; // Element UI默认蓝色
  td {
    background-color: #409eff !important;
  }
}

// 或者自定义选中颜色
:deep(.el-table) {
  .el-table__row--highlight {
    background-color: #ecf5ff !important; // 浅蓝色
    td {
      background-color: #ecf5ff !important;
    }
  }
}

// 确保当前选中行样式
:deep(.el-table__body) {
  tr.current-row {
    background-color: #ecf5ff !important;
    td {
      background-color: #ecf5ff !important;
    }
  }
}

:deep(.el-dialog.is-dragging) {
  position: fixed !important;
  top: 50px !important; /* 确保不会拖到顶部 */
}

.dialog-info-section {
  display: flex;
  flex-wrap: wrap;
  padding: 16px;
  margin-bottom: 20px;
  border-radius: 8px;
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.2);
  width: 100%;

  .info-row {
    display: flex;
    align-items: center;
    gap: 20px; // 项目之间的间距
    flex-wrap: nowrap; // 不换行
  }

  .info-item {
    display: flex;
    align-items: center;
    margin-right: 30px;
    margin-bottom: 10px;

    .info-label {
      color: #a8c5e0;
      margin-right: 8px;
      font-weight: 500;
    }

    .info-value {
      color: #ffffff;
      font-weight: 600;
      letter-spacing: 0.5px;
    }
  }
}
.weld-method-cell {
  white-space: pre-line;
}

// 悬浮黑色效果
/* 使用全局样式确保覆盖所有情况 */
:deep(.el-table) {
  .el-table__body tr:hover > td,
  .el-table__body tr.hover-row > td,
  .el-table__fixed .el-table__body tr:hover > td,
  .el-table__fixed .el-table__body tr.hover-row > td,
  .el-table__fixed-right .el-table__body tr:hover > td,
  .el-table__fixed-right .el-table__body tr.hover-row > td {
    background-color: #98c9eb !important;
    transition: none !important;
  }

  /* 确保所有td元素都有背景色 */
  .el-table__row {
    background-color: #fff !important;
  }
}

:deep(.el-table__row) {
  &.isSuggestion {
    background-color: rgb(255, 255, 255) !important;
  }
  &.isNotSuggestion {
    background-color: rgb(139, 139, 130) !important;
  }
}
</style>
