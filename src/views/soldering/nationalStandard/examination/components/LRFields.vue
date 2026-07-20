<template>
  <div class="examination-module">
    <!-- 顶部工具栏 -->
    <div class="header-style mt5">
      <div class="inner-card">
        <div class="icon-container">
          <!-- 新增按钮 -->
          <div class="icon-item" @click="handleAdd()" title="新增">
            <img src="@/assets/left_icons/add.svg" alt="Add" />
          </div>
          <!-- 保存按钮（仅在右侧面板打开时可用） -->
          <div
            class="icon-item"
            :class="{ disabled: !showRightPanel }"
            title="保存"
            @click="submitForm()"
          >
            <img src="@/assets/left_icons/file.svg" alt="file" />
          </div>
          <!-- 删除按钮 -->
          <div class="icon-item" @click="handleDelete()" title="删除">
            <img src="@/assets/left_icons/delete.svg" alt="delete" />
          </div>
          <!-- 刷新按钮 -->
          <div class="icon-item" @click="handleRefresh()" title="刷新">
            <img src="@/assets/header_icons/refresh.svg" alt="refresh" />
          </div>
        </div>
      </div>

      <!-- 考试标准标签页 -->
      <examinationStandardTabs />

      <!-- 搜索区域 -->
      <div class="search">
        <el-input
          v-model="data.queryParams.searchValue"
          maxlength="200"
          @input="handleSearch()"
          class="search-input"
          clearable
        >
          <template #prefix>
            <el-icon class="search-icon">
              <search />
            </el-icon>
          </template>
        </el-input>
        <!-- <el-button
          class="btn-style"
          style="width: 95px; margin-left: 10px"
          @click="handleSearch()"
        >
          搜索
        </el-button> -->
      </div>
    </div>

    <!-- 栅栏布局组件：左侧表格 + 右侧表单 -->
    <GridLayout
      ref="gridLayoutRef"
      v-model:showRightPanel="showRightPanel"
      :showGridIcon="showGridIcon"
      :defaultRightPanelWidth="33"
      storageKey="roleRightPanelWidth"
      @panel-toggle="handlePanelToggle"
    >
      <!-- 左侧面板：数据表格 -->
      <template #left-panel>
        <div class="table-container" ref="tableContainerRef">
          <CustomTable
            ref="customTableRef"
            table-key="examination-LR"
            :data="tableData"
            :columns="tableColumns"
            :loading="loading"
            :table-row-class-name="''"
            :showSelection="false"
            :showSearchIcons="false"
            :showTotalCount="false"
            :showSelectionColumn="false"
            @row-click="handleRowlClick"
          />
        </div>
      </template>

      <!-- 右侧面板：编辑表单 -->
      <template #right-panel>
        <!-- 标题：显示资质全称 -->
        <div class="title">
          {{ qualificationFullName }}
        </div>

        <div class="right-content">
          <el-form ref="noticeRef" :model="form" :rules="rules" label-width="140px">
            <el-row>
              <!-- 考试标准 -->
              <el-col :span="24">
                <el-form-item label="考试标准" prop="hjzzBz">
                  <el-select
                    v-model="form.hjzzBz"
                    filterable
                    allow-create
                    default-first-option
                    style="width: 100%"
                  >
                    <el-option
                      v-for="item in examinationStandardsList"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>

              <!-- 焊接方法（多选） -->
              <el-col :span="24">
                <el-form-item label="焊接方法" prop="weldMethodL">
                  <el-select
                    v-model="form.weldMethodL"
                    @change="weldchange"
                    multiple
                    placeholder="请选择焊接方法（可多选）"
                    style="width: 100%"
                  >
                    <el-option
                      v-for="item in weldingMethodList"
                      :key="item"
                      :label="item"
                      :value="item"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <template v-if="form.hjzzBz === 'ASME IX'">
                <template
                  v-for="(method, index) in form.weldMethodList"
                  :key="`${index}`"
                >
                  <template v-if="isSimpleMethod(method.weldMethod) === 1">
                    <div style="font-size: 16px; line-height: 30px">
                      焊接方法：{{ method.weldMethod }}
                    </div>
                    <!-- 母材类型 -->
                    <el-col :span="24"
                      ><el-form-item label="母材类型"
                        ><el-select
                          v-model="method.baseMetalType"
                          filterable
                          allow-create
                          default-first-option
                          placeholder="请选择母材类型"
                          style="width: 100%"
                          ><el-option
                            v-for="opt in basematerialTypeList"
                            :key="opt"
                            :label="opt"
                            :value="opt" /></el-select></el-form-item
                    ></el-col>
                    <el-col :span="24"
                      ><el-form-item label="接头型式"
                        ><el-select
                          v-model="method.jointType"
                          filterable
                          allow-create
                          default-first-option
                          placeholder="请选择接头型式"
                          style="width: 100%"
                          ><el-option
                            v-for="opt in connectionTypeList"
                            :key="opt"
                            :label="opt"
                            :value="opt" /></el-select></el-form-item
                    ></el-col>
                    <el-col :span="24"
                      ><el-form-item label="母材组别"
                        ><el-select
                          v-model="method.baseMetalGroup"
                          filterable
                          clearable
                          allow-create
                          multiple
                          placeholder="请选择母材组别"
                          style="width: 100%"
                          ><el-option
                            v-for="opt in basematerialGroupList"
                            :key="opt"
                            :label="opt"
                            :value="opt" /></el-select></el-form-item
                    ></el-col>
                    <el-col :span="24">
                      <el-row>
                        <el-col :span="12">
                          <el-form-item label="外径(D)"
                            ><el-input
                              v-model="method.outerDiameter"
                              style="width: 96%"
                          /></el-form-item>
                        </el-col>
                        <el-col :span="12">
                          <el-form-item label="接头金属厚度(T)"
                            ><el-input
                              v-model="method.weldMetalThickness"
                              style="width: 96%"
                          /></el-form-item>
                        </el-col>
                      </el-row>
                    </el-col>
                    <el-col :span="24"
                      ><el-form-item label="填充金属类别"
                        ><el-select
                          v-model="method.fillerMetalCategory"
                          filterable
                          allow-create
                          default-first-option
                          placeholder="请选择填充金属类别"
                          style="width: 100%"
                          ><el-option
                            v-for="opt in fillerMetalCategoryList"
                            :key="opt"
                            :label="opt"
                            :value="opt" /></el-select></el-form-item
                    ></el-col>
                    <el-col :span="24"
                      ><el-form-item label="试件位置"
                        ><el-select
                          v-model="method.testPosition"
                          filterable
                          allow-create
                          default-first-option
                          placeholder="请选择试件位置"
                          style="width: 100%"
                          ><el-option
                            v-for="opt in testPositionList"
                            :key="opt"
                            :label="opt"
                            :value="opt" /></el-select></el-form-item
                    ></el-col>
                    <el-col :span="24"
                      ><el-form-item label="衬垫"
                        ><el-checkbox v-model="method.backing"
                          >衬垫</el-checkbox
                        ></el-form-item
                      ></el-col
                    >
                    <el-col :span="24"
                      ><el-form-item label="保护气体"
                        ><el-checkbox v-model="method.shieldingGas"
                          >被保护气体</el-checkbox
                        ></el-form-item
                      ></el-col
                    >
                  </template>
                </template>

                <template
                  v-for="(method, index) in form.weldMethodList"
                  :key="`${index}`"
                >
                  <template v-if="isSimpleMethod(method.weldMethod) === 2">
                    <div style="font-size: 16px; line-height: 30px">
                      焊接方法：{{ method.weldMethod }}
                    </div>
                    <el-col :span="24"
                      ><el-form-item label="试件位置"
                        ><el-select
                          v-model="method.testPosition"
                          filterable
                          allow-create
                          default-first-option
                          placeholder="请选择试件位置"
                          style="width: 100%"
                          ><el-option
                            v-for="opt in testPositionList"
                            :key="opt"
                            :label="opt"
                            :value="opt" /></el-select></el-form-item
                    ></el-col>
                    <el-col :span="24"
                      ><el-form-item label="衬垫"
                        ><el-checkbox v-model="method.backing"
                          >衬垫</el-checkbox
                        ></el-form-item
                      ></el-col
                    >
                    <el-col :span="24"
                      ><el-form-item label="单道多"
                        ><el-select
                          v-model="method.singleMultiPass"
                          filterable
                          allow-create
                          default-first-option
                          placeholder="请选择单道多"
                          style="width: 100%"
                          ><el-option
                            v-for="opt in singleMultiList"
                            :key="opt"
                            :label="opt"
                            :value="opt" /></el-select></el-form-item
                    ></el-col>
                  </template>
                </template>

                <template
                  v-for="(method, index) in form.weldMethodList"
                  :key="`${index}`"
                >
                  <template v-if="isSimpleMethod(method.weldMethod) === 3">
                    <el-col :span="24" style="margin: 4px 0 2px 0; color: #fff"
                      >焊接方法代号：{{ method.method }}</el-col
                    >
                    <el-col :span="24"
                      ><el-form-item label="填充金属"
                        ><el-select
                          v-model="method.fillerMetal"
                          filterable
                          allow-create
                          default-first-option
                          placeholder="请选择填充金属"
                          style="width: 100%"
                          ><el-option
                            v-for="opt in fillerMetalList"
                            :key="opt.value"
                            :label="opt.label"
                            :value="opt.value" /></el-select></el-form-item
                    ></el-col>
                  </template>
                </template>

                <el-col :span="24"
                  ><el-form-item label="应用范围"
                    ><el-select
                      v-model="form.applicationScope"
                      filterable
                      allow-create
                      default-first-option
                      placeholder="请选择应用范围"
                      style="width: 100%"
                      ><el-option
                        v-for="opt in applicationScopeList"
                        :key="opt.value"
                        :label="opt.label"
                        :value="opt.value" /></el-select></el-form-item
                ></el-col>

                <template v-if="form.applicationScope">
                  <template v-if="form.applicationScope === '堆焊'">
                    <el-col :span="24"
                      ><el-form-item label="堆焊类型"
                        ><el-select
                          v-model="form.overlayType"
                          filterable
                          allow-create
                          default-first-option
                          placeholder="请选择堆焊类型"
                          style="width: 100%"
                          ><el-option
                            v-for="opt in overlayTypeList"
                            :key="opt"
                            :label="opt"
                            :value="opt" /></el-select></el-form-item
                    ></el-col>
                    <el-col :span="24"
                      ><el-form-item label="母材厚度"
                        ><el-input-number
                          v-model="form.baseMetalThickness"
                          :precision="2"
                          :step="0.01"
                          :min="0"
                          style="width: 100%" /></el-form-item
                    ></el-col>
                    <el-col :span="24"
                      ><el-form-item label="堆焊厚度"
                        ><el-input-number
                          v-model="form.overlayThickness"
                          :precision="2"
                          :step="0.01"
                          :min="0"
                          style="width: 100%" /></el-form-item
                    ></el-col>
                  </template>
                  <template v-else-if="form.applicationScope === '管子与管板'">
                    <el-col :span="24"
                      ><el-form-item label="孔桥尺寸"
                        ><el-input-number
                          v-model="form.holeBridgeSize"
                          :precision="2"
                          :step="0.01"
                          :min="0"
                          style="width: 100%" /></el-form-item
                    ></el-col>
                    <el-col :span="24"
                      ><el-form-item label="坡口深度"
                        ><el-input-number
                          v-model="form.grooveDepth"
                          :precision="2"
                          :step="0.01"
                          :min="0"
                          style="width: 100%" /></el-form-item
                    ></el-col>
                    <el-col :span="24"
                      ><el-form-item label="坡口角度"
                        ><el-input-number
                          v-model="form.grooveAngle"
                          :precision="2"
                          :step="0.01"
                          :min="0"
                          style="width: 100%" /></el-form-item
                    ></el-col>
                    <el-col :span="24"
                      ><el-form-item label="接头结构"
                        ><el-input
                          v-model="form.jointStructure"
                          placeholder="请输入接头结构" /></el-form-item
                    ></el-col>
                    <el-col :span="24"
                      ><el-form-item label="管径"
                        ><el-input-number
                          v-model="form.pipeDiameter"
                          :precision="2"
                          :step="0.01"
                          :min="0"
                          style="width: 100%" /></el-form-item
                    ></el-col>
                    <el-col :span="24"
                      ><el-form-item label="管子厚度"
                        ><el-input-number
                          v-model="form.pipeThickness"
                          :precision="2"
                          :step="0.01"
                          :min="0"
                          style="width: 100%" /></el-form-item
                    ></el-col>
                    <el-col :span="24"
                      ><el-form-item label="预置金属"
                        ><el-select
                          v-model="form.preformedMetal"
                          filterable
                          allow-create
                          default-first-option
                          placeholder="请选择预置金属"
                          style="width: 100%"
                          ><el-option
                            v-for="opt in presetMetalList"
                            :key="opt"
                            :label="opt"
                            :value="opt" /></el-select></el-form-item
                    ></el-col>
                    <el-col :span="24"
                      ><el-form-item label="电流"
                        ><el-input-number
                          v-model="form.currentValue"
                          :precision="2"
                          :step="0.01"
                          :min="0"
                          style="width: 100%" /></el-form-item
                    ></el-col>
                  </template>
                </template>
              </template>
              <template v-else-if="form.hjzzBz === 'NK-430'">
                <template
                  v-for="(method, index) in form.weldMethodList"
                  :key="`${index}`"
                >
                  <div style="font-size: 16px; line-height: 30px">
                    焊接方法：{{ method.weldMethod }}
                  </div>

                  <el-col :span="24"
                    ><el-form-item label="母材类型"
                      ><el-select
                        v-model="method.baseMetalType"
                        filterable
                        allow-create
                        default-first-option
                        placeholder="请选择母材类型"
                        style="width: 100%"
                        ><el-option
                          v-for="opt in basematerialTypeList"
                          :key="opt"
                          :label="opt"
                          :value="opt" /></el-select></el-form-item
                  ></el-col>
                  <el-col :span="24"
                    ><el-form-item label="接头型式"
                      ><el-select
                        v-model="method.jointType"
                        filterable
                        allow-create
                        default-first-option
                        placeholder="请选择接头型式"
                        style="width: 100%"
                        ><el-option
                          v-for="opt in connectionTypeList"
                          :key="opt"
                          :label="opt"
                          :value="opt" /></el-select></el-form-item
                  ></el-col>
                  <el-col :span="24"
                    ><el-form-item label="母材组别"
                      ><el-select
                        v-model="method.baseMetalGroup"
                        filterable
                        clearable
                        allow-create
                        multiple
                        placeholder="请选择母材组别"
                        style="width: 100%"
                        ><el-option
                          v-for="opt in basematerialGroupList"
                          :key="opt"
                          :label="opt"
                          :value="opt" /></el-select></el-form-item
                  ></el-col>
                  <el-col :span="24">
                    <el-row>
                      <el-col :span="12">
                        <el-form-item label="外径(D)"
                          ><el-input-number
                            v-model="method.outerDiameter"
                            :precision="2"
                            :step="0.01"
                            :min="0"
                            style="width: 96%"
                        /></el-form-item>
                      </el-col>
                      <el-col :span="12">
                        <el-form-item label="接头金属厚度(T)"
                          ><el-input-number
                            v-model="method.weldMetalThickness"
                            :precision="2"
                            :step="0.01"
                            :min="0"
                            style="width: 96%"
                        /></el-form-item>
                      </el-col>
                    </el-row>
                  </el-col>
                  <el-col :span="24"
                    ><el-form-item label="试件位置"
                      ><el-select
                        v-model="method.testPosition"
                        filterable
                        allow-create
                        default-first-option
                        placeholder="请选择试件位置"
                        style="width: 100%"
                        ><el-option
                          v-for="opt in testPositionList"
                          :key="opt"
                          :label="opt"
                          :value="opt" /></el-select></el-form-item
                  ></el-col>
                  <!-- 接头细节（多选） -->
                  <el-col :span="24">
                    <el-form-item
                      label="接头细节"
                      :prop="`weldingMethods.${index}.weldDetail`"
                    >
                      <el-select
                        v-model="method.weldDetail"
                        multiple
                        placeholder="请选择接头细节"
                        style="width: 100%"
                      >
                        <el-option
                          v-for="item in weldDetailCodeList"
                          :key="item"
                          :label="item"
                          :value="item"
                        />
                      </el-select>
                    </el-form-item>
                  </el-col>
                </template>
              </template>
              <!-- 动态渲染每个焊接方法的配置项 -->
              <template
                v-else
                v-for="(method, index) in form.weldMethodList"
                :key="`${index}`"
              >
                <div style="font-size: 16px; line-height: 30px">
                  焊接方法：{{ method.weldMethod }}
                </div>

                <!-- B-3区：简化表单（-M/-A类型）或完整表单 -->
                <template v-if="isSimpleMethod(method.weldMethod) === 2">
                  <!-- 简化表单：试件位置 + 接头细节 -->
                  <el-col :span="24">
                    <el-form-item
                      label="试件位置"
                      :prop="`weldMethodList.${index}.testPosition`"
                    >
                      <el-select
                        v-model="method.testPosition"
                        filterable
                        allow-create
                        default-first-option
                        placeholder
                        style="width: 100%"
                      >
                        <el-option
                          v-for="item in specimenPositionList"
                          :key="item"
                          :label="item"
                          :value="item"
                        />
                      </el-select>
                    </el-form-item>
                  </el-col>

                  <el-col :span="24">
                    <el-form-item
                      label="接头细节"
                      :prop="`weldMethodList.${index}.weldDetail`"
                    >
                      <el-select
                        v-model="method.weldDetail"
                        multiple
                        placeholder="请选择接头细节"
                        style="width: 100%"
                      >
                        <el-option
                          v-for="item in weldDetailCodeList"
                          :key="item"
                          :label="item"
                          :value="item"
                        />
                      </el-select>
                    </el-form-item>
                  </el-col>
                </template>
                <template v-else-if="isSimpleMethod(method.weldMethod) === 3">
                  <!-- 简化表单：试件位置 + 接头细节 -->
                  <el-col :span="24">
                    <el-form-item
                      label="接头细节"
                      :prop="`weldMethodList.${index}.weldDetail`"
                    >
                      <el-select
                        v-model="method.weldDetail"
                        multiple
                        placeholder="请选择接头细节"
                        style="width: 100%"
                      >
                        <el-option
                          v-for="item in weldDetailCodeList"
                          :key="item"
                          :label="item"
                          :value="item"
                        />
                      </el-select>
                    </el-form-item>
                  </el-col>
                </template>
                <!-- 完整表单：所有字段 -->
                <template v-else>
                  <!-- 母材类型 -->
                  <el-col :span="24">
                    <el-form-item
                      label="母材类型"
                      :prop="`weldMethodList.${index}.baseMetalType`"
                    >
                      <el-select
                        v-model="method.baseMetalType"
                        filterable
                        allow-create
                        default-first-option
                        placeholder
                        style="width: 100%"
                      >
                        <el-option
                          v-for="item in basematerialTypeList"
                          :key="item"
                          :label="item"
                          :value="item"
                        />
                      </el-select>
                    </el-form-item>
                  </el-col>

                  <!-- 接头型式 -->
                  <el-col :span="24">
                    <el-form-item
                      label="接头型式"
                      :prop="`weldMethodList.${index}.jointType`"
                    >
                      <el-select
                        v-model="method.jointType"
                        filterable
                        allow-create
                        default-first-option
                        placeholder
                        style="width: 100%"
                      >
                        <el-option
                          v-for="item in connectionTypeList"
                          :key="item"
                          :label="item"
                          :value="item"
                        />
                      </el-select>
                    </el-form-item>
                  </el-col>

                  <!-- 金属材料代号（多选） -->
                  <el-col :span="24">
                    <el-form-item
                      label="金属材料代号"
                      :prop="`weldingMethods.${index}.metalMaterialCode`"
                    >
                      <el-select
                        v-model="method.metalMaterialCode"
                        multiple
                        placeholder="请选择金属材料代号"
                        style="width: 100%"
                      >
                        <el-option
                          v-for="item in metalmaterialCodeList"
                          :key="item"
                          :label="item"
                          :value="item"
                        />
                      </el-select>
                    </el-form-item>
                  </el-col>

                  <!-- 试件位置 -->
                  <el-col :span="24">
                    <el-form-item
                      label="试件位置"
                      :prop="`weldingMethods.${index}.testPosition`"
                    >
                      <el-select
                        v-model="method.testPosition"
                        filterable
                        allow-create
                        default-first-option
                        placeholder
                        style="width: 100%"
                      >
                        <el-option
                          v-for="item in specimenPositionList"
                          :key="item"
                          :label="item"
                          :value="item"
                        />
                      </el-select>
                    </el-form-item>
                  </el-col>

                  <!-- 接头金属厚度 -->
                  <el-col :span="24">
                    <el-row>
                      <el-col :span="12">
                        <el-form-item
                          label="接头金属厚度（T）"
                          :prop="`weldingMethods.${index}.weldMetalThickness`"
                        >
                          <el-input-number
                            v-model="method.weldMetalThickness"
                            :precision="2"
                            :step="0.01"
                            :min="0"
                            style="width: 100%"
                          />
                        </el-form-item>
                      </el-col>
                      <el-col :span="12">
                        <el-form-item
                          label="外径（D）"
                          :prop="`weldingMethods.${index}.outerDiameter`"
                        >
                          <el-input-number
                            v-model="method.outerDiameter"
                            :precision="2"
                            :step="0.01"
                            :min="0"
                            style="width: 100%"
                          />
                        </el-form-item>
                      </el-col>
                    </el-row>
                  </el-col>

                  <!-- 填充金属类别（多选） -->
                  <el-col :span="24">
                    <el-form-item
                      label="填充金属类别"
                      :prop="`weldingMethods.${index}.fillerMetalCategoryCode`"
                    >
                      <el-select
                        v-model="method.fillerMetalCategoryCode"
                        multiple
                        placeholder="请选择填充金属类别"
                        style="width: 100%"
                      >
                        <el-option
                          v-for="item in fillerMetalCategory"
                          :key="item"
                          :label="item"
                          :value="item"
                        />
                      </el-select>
                    </el-form-item>
                  </el-col>

                  <!-- 接头细节（多选） -->
                  <el-col :span="24">
                    <el-form-item
                      label="接头细节"
                      :prop="`weldingMethods.${index}.weldDetail`"
                    >
                      <el-select
                        v-model="method.weldDetail"
                        multiple
                        placeholder="请选择接头细节"
                        style="width: 100%"
                      >
                        <el-option
                          v-for="item in weldDetailCodeList"
                          :key="item"
                          :label="item"
                          :value="item"
                        />
                      </el-select>
                    </el-form-item>
                  </el-col>
                </template>
              </template>
            </el-row>
          </el-form>
        </div>
      </template>
    </GridLayout>

    <!-- 进度条组件 -->
    <ProgressBar ref="progressBar" />
  </div>
</template>

<script setup>
import {
  computed,
  getCurrentInstance,
  nextTick,
  onMounted,
  reactive,
  ref,
  toRefs,
} from "vue"
import { ElMessage } from "element-plus"
import ProgressBar from "@/components/ProgressBar/index.vue"
import examinationStandardTabs from "./examinationStandardTabs.vue"
import CustomTable from "@/components/CustomTableE/index.vue"
import GridLayout from "@/components/GridLayout/index.vue"
import { mergeColumns } from '@/utils/columnUtil'
// API接口导入
import {
  Test_G01_post,
  Test_G02_post,
  Test_G03_get,
  Test_G04_post,
  Test_G06_get,
  Test_G10_get,
  Test_G11_get,
  Test_G12_get,
  Test_G09_get,
} from "@/api/GYHJZC003/test.js"

const { proxy } = getCurrentInstance()

// ==================== 响应式数据 ====================

// 当前搜索文本
const currentSearchText = ref("")
// 加载状态
const loading = ref(false)

// 组件引用
const pageHeaderRef = ref(null)
const progressBar = ref(null)
const customTableRef = ref(null)
const gridLayoutRef = ref(null)
const noticeRef = ref(null)

// 右侧面板显示状态
const showRightPanel = ref(false)
// 网格图标显示状态
const showGridIcon = ref(true)

// 模块名称常量
const moduleName = "LR"

// ==================== 表单数据 ====================

const data = reactive({
  // 表单对象
  form: {
    hjzzName: "", // 考试项名称
    isAdd: true, // 是否为新增模式
    cpBz: moduleName, // 产品标准（固定为LR）
    hjzzBz: "", // 焊接作业标准
    weldMethodL: [], // 焊接方法列表（数组）
    weldMethodList: [], // 焊接方法详细配置列表
    applicationScopeList: [], // 应用范围列表
  },
  // 查询参数
  queryParams: {
    pageNum: 1,
    pageSize: 50,
    searchValue: "",
    type: "LR",
    listWhere: "0",
  },
  // 表单验证规则
  rules: {
    hjzzBz: [{ required: true, message: "请选择考试标准", trigger: "change" }],
    weldMethodL: [{ required: true, message: "请选择焊接方法", trigger: "change" }],
  },
})

const { queryParams, form, rules } = toRefs(data)

// 初始表单快照（用于重置）
const initialForm = JSON.parse(JSON.stringify(data.form))

// ==================== 接头细节分组 ====================

const processRequirementGroup = {
  M: ["04", "05", "19", "20", "06", "07", "08", "09"], // -M类型
  A: ["21", "22"], // -A类型
  normal: ["01", "02", "03", "10", "11", "12", "13", "14", "15", "16"], // 普通类型
}

/**
 * 根据焊接方法获取对应的工艺操作要素代码
 * @param {string} method - 焊接方法
 * @returns {string[]} 工艺操作要素代码数组
 */
const getCodesByMethod = method => {
  const text = String(method || "")
  if (text.includes("-M")) {
    return processRequirementGroup.M
  } else if (text.includes("-A")) {
    return processRequirementGroup.A
  }
  return processRequirementGroup.normal
}

/**
 * 获取工艺操作要素选项（每个焊接方法独立展示）
 * @param {string} method - 焊接方法
 * @returns {Array} 选项数组
 */
function getProcessRequirementOptions(method) {
  return getCodesByMethod(method).map(code => ({ label: code, value: code }))
}

/**
 * 判断是否为简化方法（-M或-A类型）
 * @param {string} method - 焊接方法
 * @returns {boolean}
 */
function isSimpleMethod(method) {
  if (form.value.hjzzBz === "ISO 14732" || form.value.hjzzBz === "ASME IX") {
    const text = String(method || "")
    if (text.includes("-M")) {
      return 2
    } else if (text.includes("-A")) {
      return 3
    }
    return 1
  } else {
    return 1
  }
}

// ==================== 焊接方法变化处理 ====================

/**
 * 焊接方法选择变化时的处理函数
 * 动态生成对应数量的配置项
 * @param {Array} newValue - 新选择的焊接方法数组
 */
const weldchange = newValue => {
  const methods = Array.isArray(newValue) ? newValue : []
  const oldList = Array.isArray(form.value.weldMethodList)
    ? form.value.weldMethodList
    : []
  const oldMap = new Map(oldList.map(x => [x.weldMethod, x]))

  form.value.weldMethodList = methods.map(method => {
    return (
      oldMap.get(method) || {
        method,
        weldMethod: newValue[newValue.length - 1],
        baseMetalType: "",
        jointType: "",
        metalMaterialCode: [],
        outerDiameter: null,
        weldMetalThickness: null,
        fillerMetalCategoryCode: [],
        testPosition: "",
        weldDetail: [],
      }
    )
  })
}

// ==================== 下拉选项数据 ====================

const examinationStandardsList = ref([
  { label: "NK-430", value: "NK-430" },
  { label: "ISO 9606-1", value: "ISO 9606-1" },
  { label: "ISO 14732", value: "ISO 14732" },
  { label: "ASME IX", value: "ASME IX" },
])
const weldingMethodList = ref([]) // 焊接方法列表
const basematerialTypeList = ref([]) // 母材类型列表
const connectionTypeList = ref([]) // 接头型式列表
const metalmaterialCodeList = ref([]) // 金属材料代号列表
const specimenPositionList = ref([]) // 试件位置列表
const processRequirementsList = ref([]) // 工艺要求列表
const fillerMetalCategory = ref([]) // 填充金属类别列表
const weldDetailCodeList = ref([]) //接头细节
const basematerialGroupList = ref([])
const fillerMetalCategoryList = ref([])
const testPositionList = ref([]) // 试件位置列表
const singleMultiList = ref([]) // 单道多列表
const overlayTypeList = ref([]) // 堆焊类型列表
const presetMetalList = ref([]) // 预置金属列表
const fillerMetalCategoryCodeList = ref([]) // 填充金属类别代号列表
const applicationScopeList = ref([
  { label: "空（默认）", value: "" },
  { label: "堆焊", value: "堆焊" },
  { label: "管子与管板", value: "管子与管板" },
])
const fillerMetalList = ref([
  { label: "有", value: "有" },
  { label: "无", value: "无" },
])
// ==================== 表单数据 ====================
function encodePad(v) {
  return v ? "WB" : "WOB"
}
function encodeGas(v) {
  return v ? "WG" : "WOG"
}
function encodeAutoFiller(v) {
  return v === "有" ? "WFM" : "WOFM"
}
// ==================== 表格数据 ====================

const tableData = ref([])

// 表格列配置
const tableColumns = ref([
  {
    columnCode: "hjzzName",
    columnName: "考试项",
    columnWidth: 320,
    prop: "hjzzName",
    showOverflowTooltip: true,
  },
  {
    columnCode: "cpBz",
    columnName: "分类",
    columnWidth: 100,
    prop: "cpBz",
  },
  { columnCode: "hjzzBz", columnName: "考试标准", columnWidth: 160, prop: "hjzzBz" },
  {
    columnCode: "weldMethod",
    columnName: "焊接方法",
    columnWidth: 220,
    prop: "weldMethod",
  },
  {
    columnCode: "baseMetalType",
    columnName: "母材类型",
    columnWidth: 120,
    prop: "baseMetalType",
  },
  {
    columnCode: "baseMetalGroup",
    columnName: "母材组别",
    columnWidth: 120,
    prop: "baseMetalGroup",
  },
  {
    columnCode: "jointType",
    columnName: "接头型式",
    columnWidth: 120,
    prop: "jointType",
  },
  {
    columnCode: "outerDiameter",
    columnName: "管径",
    columnWidth: 100,
    prop: "outerDiameter",
  },
  {
    columnCode: "weldMetalThickness",
    columnName: "填充金属尺寸",
    columnWidth: 100,
    prop: "weldMetalThickness",
  },
  {
    columnCode: "testPosition",
    columnName: "焊接位置",
    columnWidth: 120,
    prop: "testPosition",
  },
  {
    columnCode: "weldDetail",
    columnName: "接头细节",
    columnWidth: 120,
    prop: "weldDetail",
  },
  { columnCode: "backing", columnName: "衬垫", columnWidth: 100, prop: "backing" },
  {
    columnCode: "shieldingGas",
    columnName: "保护气体",
    columnWidth: 110,
    prop: "shieldingGas",
  },
  {
    columnCode: "singleMultiPass",
    columnName: "单多道",
    columnWidth: 100,
    prop: "singleMultiPass",
  },
  {
    columnCode: "applicationScope",
    columnName: "应用范围",
    columnWidth: 120,
    prop: "applicationScope",
  },
  {
    columnCode: "overlayType",
    columnName: "堆焊类型",
    columnWidth: 120,
    prop: "overlayType",
  },
  {
    columnCode: "baseMetalThickness",
    columnName: "母材厚度",
    columnWidth: 120,
    prop: "baseMetalThickness",
  },
  {
    columnCode: "overlayThickness",
    columnName: "堆焊厚度",
    columnWidth: 120,
    prop: "overlayThickness",
  },
  {
    columnCode: "holeBridgeSize",
    columnName: "孔桥尺寸",
    columnWidth: 120,
    prop: "holeBridgeSize",
  },
  {
    columnCode: "grooveDepth",
    columnName: "坡口深度",
    columnWidth: 120,
    prop: "grooveDepth",
  },
  {
    columnCode: "grooveAngle",
    columnName: "坡口角度",
    columnWidth: 120,
    prop: "grooveAngle",
  },
  {
    columnCode: "jointStructure",
    columnName: "接头结构",
    columnWidth: 120,
    prop: "jointStructure",
  },
  {
    columnCode: "pipeDiameter",
    columnName: "管径",
    columnWidth: 100,
    prop: "pipeDiameter",
  },
  {
    columnCode: "pipeThickness",
    columnName: "管子厚度",
    columnWidth: 120,
    prop: "pipeThickness",
  },
  {
    columnCode: "preformedMetal",
    columnName: "预置金属",
    columnWidth: 120,
    prop: "preformedMetal",
  },
  {
    columnCode: "currentValue",
    columnName: "电流",
    columnWidth: 100,
    prop: "currentValue",
  },
])

// ==================== 业务函数 ====================

/**
 * 根据ID获取考试项目详情
 * @param {Object} row - 表格行数据
 */
async function TestG03get(row) {
  const res = await Test_G03_get({ hjzzId: row.hjzzId, hjzzBz: row.hjzzBz })
  if (res.data) {
    form.value = res.data
    form.value.isAdd = false
    // 字符串转数组 - 焊接方法
    form.value.weldMethodL = row.weldMethodList || []
    // 转换嵌套的 weldMethodList 中的数组字段
    if (Array.isArray(form.value.weldMethodList)) {
      form.value.weldMethodList.forEach(method => {
        // 金属材料代号：逗号分隔字符串转数组
        method.metalMaterialCode =
          typeof method.metalMaterialCode === "string" && method.metalMaterialCode
            ? method.metalMaterialCode.split(",").filter(Boolean)
            : Array.isArray(method.metalMaterialCode)
            ? method.metalMaterialCode
            : []

        // 填充金属类别：逗号分隔字符串转数组
        method.fillerMetalCategoryCode =
          typeof method.fillerMetalCategoryCode === "string" &&
          method.fillerMetalCategoryCode
            ? method.fillerMetalCategoryCode.split(",").filter(Boolean)
            : Array.isArray(method.fillerMetalCategoryCode)
            ? method.fillerMetalCategoryCode
            : []

        // 接头细节：逗号分隔字符串转数组
        method.weldDetail =
          typeof method.weldDetail === "string" && method.weldDetail
            ? method.weldDetail.split(",").filter(Boolean)
            : Array.isArray(method.weldDetail)
            ? method.weldDetail
            : []
        // 字符串转布尔值 - 衬垫
        if (method.backing !== undefined && method.backing !== null) {
          method.backing =
            method.backing === true || method.backing === "true" || method.backing === "1"
        }

        // 字符串转布尔值 - 保护气体
        if (method.shieldingGas !== undefined && method.shieldingGas !== null) {
          method.shieldingGas =
            method.shieldingGas === true ||
            method.shieldingGas === "true" ||
            method.ieldingGas === "1"
        }

        // 母材组别
        method.baseMetalGroup =
          typeof method.baseMetalGroup === "string" && method.baseMetalGroup
            ? method.baseMetalGroup.split(",").filter(Boolean)
            : Array.isArray(method.baseMetalGroup)
            ? method.baseMetalGroup
            : []
      })
    }
  }
}

/**
 * 获取LR数据列表
 */
async function getList() {
  loading.value = true
  try {
    const res = await Test_G02_post(data.queryParams)
    if (res.code === 200) {
      tableData.value = res.data
    }
  } catch {
    tableData.value = []
  } finally {
    loading.value = false
  }
}

/**
 * 构建考试项名称
 * 格式：每条数据内部用"-"连接，多条数据用"|"分割
 * @param {Object} payload - 包含weldMethodList的对象
 * @returns {string} 拼接后的考试项名称
 */
function buildExaminationItem(payload) {
  if (!Array.isArray(payload.weldMethodList) || payload.weldMethodList.length === 0) {
    return ""
  }

  const items = payload.weldMethodList.map(method => {
    let parts = [
      method.weldMethod || "",
      method.baseMetalType || "",
      method.jointType || "",
      Array.isArray(method.metalMaterialCode)
        ? method.metalMaterialCode.join(",")
        : method.metalMaterialCode || "",
      method.outerDiameter != null && method.outerDiameter !== ""
        ? `D${method.outerDiameter}`
        : "",
      method.weldMetalThickness != null && method.weldMetalThickness !== ""
        ? `t${method.weldMetalThickness}`
        : "",
      Array.isArray(method.fillerMetalCategoryCode)
        ? method.fillerMetalCategoryCode.join(",")
        : method.fillerMetalCategoryCode || "",
      method.testPosition || "",
      Array.isArray(method.weldDetail)
        ? method.weldDetail.join(",")
        : method.weldDetail || "",
    ].filter(Boolean)
    if (payload.hjzzBz === "ASME IX") {
      parts = [
        method.hjzzBz || "",
        method.weldMethod || "",
        method.baseMetalType || "",
        method.jointType || "",
        method.baseMetalGroup || "",
        Array.isArray(method.metalMaterialCode)
          ? method.metalMaterialCode.join(",")
          : method.metalMaterialCode || "",
        method.outerDiameter != null && method.outerDiameter !== ""
          ? `D${method.outerDiameter}`
          : "",
        method.weldMetalThickness != null && method.weldMetalThickness !== ""
          ? `t${method.weldMetalThickness}`
          : "",
        Array.isArray(method.fillerMetalCategoryCode)
          ? method.fillerMetalCategoryCode.join(",")
          : method.fillerMetalCategoryCode || "",
        method.testPosition || "",
        encodePad(method.backing),
        encodeGas(method.shieldingGas),
        method.singleMultiPass || "",
        Array.isArray(method.weldProcessOperationElement)
          ? method.weldProcessOperationElement.join(",")
          : method.weldProcessOperationElement || "",
      ].filter(Boolean)
    }
    return parts.join("-")
  })

  // 更新表单中的考试项名称
  form.value.hjzzName = items.filter(Boolean).join(" | ")
  return items.filter(Boolean).join(" | ")
}

// 计算属性：资质拼接全称
const qualificationFullName = computed(() => buildExaminationItem(form.value) || "—")

// ==================== 事件处理函数 ====================

/**
 * 新增/重置表单
 */
function handleAdd() {
  form.value = JSON.parse(JSON.stringify(initialForm))
  form.value.hjzzId = null
  nextTick(() => noticeRef.value?.clearValidate?.())

  // 确保右侧面板是展开状态
  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }
}

/**
 * 面板打开/关闭回调
 * @param {boolean} isOpen - 面板是否打开
 */
function handlePanelToggle(isOpen) {
  showRightPanel.value = isOpen
}

/**
 * 提交表单
 */
async function submitForm() {
  try {
    const record = {
      ...form.value,
      // 数组转字符串
      weldMethodL: Array.isArray(form.value.weldMethodL)
        ? form.value.weldMethodL.join(" | ")
        : "",
      // 嵌套数组也需要转换
      weldMethodList: form.value.weldMethodList.map(method => ({
        ...method,
        metalMaterialCode: Array.isArray(method.metalMaterialCode)
          ? method.metalMaterialCode.join(",")
          : "",
        fillerMetalCategoryCode: Array.isArray(method.fillerMetalCategoryCode)
          ? method.fillerMetalCategoryCode.join(",")
          : "",
        weldDetail: Array.isArray(method.weldDetail) ? method.weldDetail.join(",") : "",
        weldMethodL: Array.isArray(form.value.weldMethodL)
          ? form.value.weldMethodL.join(" | ")
          : "",
        baseMetalGroup: Array.isArray(method.baseMetalGroup)
          ? method.baseMetalGroup.join(",")
          : "",
        weldProcessOperationElement: Array.isArray(method.weldProcessOperationElement)
          ? method.weldProcessOperationElement.join(",")
          : "",
      })),
    }

    const res = await Test_G04_post(record)
    if (res.code === 200) {
      form.value.hjzzId = res.data
       form.value.isAdd = false
      ElMessage.success("操作成功")
    }
    await getList()
  } catch {
    ElMessage.error("操作失败")
  }
}

/**
 * 删除数据
 * @param {Object} row - 表格行数据
 */
function handleDelete(row) {
  const hjzzId = form.value?.hjzzId ?? form.value.hjzzId ?? null
  if (hjzzId == null) {
    ElMessage.warning("请先选择一条数据")
    return
  }

  proxy.$modal
    .confirm("是否确认删除数据项？")
    .then(async function () {
      await Test_G06_get({ hjzzIds: hjzzId })
      await getList()
      proxy.$modal.msgSuccess("删除成功")
      if (form.value.hjzzId === hjzzId) handleAdd()
    })
    .catch(() => {})
}

/**
 * 搜索处理
 */
const handleSearch = () => {
  data.queryParams.pageNum = 1
  getList()
}

/**
 * 刷新处理
 */
function handleRefresh() {
  data.queryParams.searchValue = ""
  data.queryParams.pageNum = 1
  data.queryParams.pageSize = 50

  if (showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }
  getList()
}

/**
 * 获取下拉分类数据
 */
async function loadLRClassification() {
  const res = await Test_G01_post()
  const resmc = await Test_G10_get({ cpBz: "LR" })
  const resjt = await Test_G11_get({ cpBz: "LR" })
  const resWelding = await Test_G12_get()
  basematerialTypeList.value = resmc.data ?? []
  connectionTypeList.value = resjt.data ?? []
  weldingMethodList.value = resWelding.data ?? []
  metalmaterialCodeList.value = res.data.fieldData?.["金属材料代号"] ?? []
  specimenPositionList.value = res.data.fieldData?.["试件位置"] ?? []
  fillerMetalCategory.value = res.data.fieldData?.["填充金属类别"] ?? []
  weldDetailCodeList.value = res.data.fieldData?.["接头细节"] ?? []
  basematerialGroupList.value = res.data.fieldData?.["母材组别"] ?? []
  testPositionList.value = res.data.fieldData?.["试件位置"] ?? []
  fillerMetalCategoryList.value = res.data.fieldData?.["填充金属类别"] ?? []
  fillerMetalCategoryCodeList.value = res.data.fieldData?.["填充金属类别代号"] ?? []
  singleMultiList.value = res.data.fieldData?.["单道多"] ?? ["单道", "多道"]
  overlayTypeList.value = res.data.fieldData?.["堆焊类型"] ?? []
  presetMetalList.value = res.data.fieldData?.["预置金属"] ?? []
}

/**
 * 表格行点击处理
 * @param {Object} row - 行数据
 * @param {number} rowIndex - 行索引
 */
function handleRowlClick(row, rowIndex) {
  TestG03get(row)

  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel()
  }
}

// ==================== 生命周期 ====================

onMounted(() => {
  getColumns()
  form.value.cpBz = moduleName
  // 获取下拉分类数据后加载列表
  loadLRClassification().finally(() => getList())
})


const getColumns = async () => {
  let params = {
    billName: 'exam-LR',
  }
  let res = await Test_G09_get(params)
  if(res.code == 200){
    tableColumns.value = mergeColumns(res.data, tableColumns.value)
  }else{
    tableColumns.value
  }
}
</script>

<style scoped lang="scss">
// 表单项标签禁用指针事件
:deep(.el-form-item__label) {
  pointer-events: none;
}

// 顶部工具栏样式
.header-style {
  height: 48px;
  padding: 6px;
  background-color: #3f444d;
  border-radius: 8px;
  box-shadow: -6px -6px 18px 0 rgba(59, 68, 81, 0.75), 4px 4px 18px 0 rgba(0, 0, 0, 0.75);
  margin-bottom: 6px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  align-content: center;

  .btn-style {
    background-color: #3f444d;
    border-color: transparent;
    color: #ffffff;
    border-radius: 8px;
    box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
      -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75), 2px 2px 4px 0px rgba(0, 0, 0, 0.75);
    padding: 6px 20px;
    height: 36px;
    cursor: pointer;
  }

  .btn-style.disabled {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
  }
}

// 内部卡片容器
.inner-card {
  background-color: #3f444d;
  height: 36px;
  border-radius: 8px;
  padding: 4px 6px 4px 6px;
  box-shadow: -2px -2px 10px 0px rgba(0, 18, 45, 0.35) inset,
    2px 2px 10px 0px rgba(0, 18, 45, 0.35) inset,
    -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
    4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset;
  width: auto;
  display: inline-flex;

  .icon-container {
    display: flex;
    gap: 6px;
    align-items: center;
    height: 100%;
  }
}

// 图标项样式
.icon-item {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 30px;
  height: 30px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
  color: #ffffff;

  .el-icon {
    font-size: 18px;
  }

  img {
    width: 24px;
    height: 24px;
  }

  &:hover:not(.disabled) {
    background-color: rgba(255, 255, 255, 0.1);
  }

  &.active:not(.disabled) {
    background-color: rgba(248, 182, 45, 0.2);
    box-shadow: -1px -1px 4px 0px rgba(225, 246, 255, 0.3) inset,
      1px 1px 4px 0px rgba(0, 18, 45, 0.8) inset;
  }

  &.active:not(.disabled) .el-icon {
    color: #febf3b;
  }

  &.disabled {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;

    &:hover {
      background-color: transparent;
    }
  }

  // 置灰效果
  &.disabled img {
    filter: grayscale(100%) brightness(0.6);
    opacity: 0.6;
  }

  &.grayscale img {
    filter: grayscale(100%);
    opacity: 0.6;
  }
}

// 搜索区域样式
.search {
  flex: 1;
  max-width: 300px;
  display: flex;
  margin-left: 10px;

  :deep(.el-input__wrapper) {
    background-color: #ccd4db;
    border: none;
    border-radius: 8px;
    box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
      2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset;
    padding: 0 12px;
    height: 36px;
  }

  :deep(.el-input__inner) {
    color: #333333;
    height: 36px;
    font-size: 14px;

    &::placeholder {
      color: rgba(0, 0, 0, 0.4);
    }
  }

  :deep(.search-icon) {
    color: rgba(0, 0, 0, 0.5);
  }
}

// 主容器样式
.examination-module {
  margin: 0;
  padding: 4px;
  // height: calc(100vh - 123px);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background-color: #272f38;
  border-radius: 8px;
}

// 表格容器
.table-container {
  flex: 1;
  min-height: 0;
  overflow: hidden;
}

// 右侧内容区
.right-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  border-radius: 10px;
}

// 标题样式
.title {
  font-size: 16px;
  font-weight: 500;
  text-align: center;
  line-height: 25px;
  border-radius: 10px;
  background: #3f444d;
  box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
    4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset, -4px -4px 10px 0px rgba(59, 68, 81, 0.5),
    6px 6px 10px 0px rgba(0, 0, 0, 0.5);
  padding: 15px;
  margin-bottom: 5px;
}

// 表单操作区
.form-actions {
  display: flex;
  justify-content: center;
  gap: 10px;
  width: 100%;
  padding: 5px;
}
</style>
