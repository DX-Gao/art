<template>
    <div class="app-container">
      <div class="TYPE-container" style="height: calc(100vh - 127px)">
        <!-- 使用栅栏布局组件 -->
        <GridLayout
            ref="gridLayoutRef"
            v-model:showRightPanel="showRightPanel"
            :showGridIcon="showGridIcon"
            :defaultRightPanelWidth="33"
            :storageKey="TYPERightPanelWidth"
            @panel-toggle="handlePanelToggle"
        >
          <!-- 左侧面板内容 -->
          <template #left-panel>
            <!-- 页面头部 -->
            <div class="header-container">
              <PageHeader
                  ref="pageHeaderRef"
                  :searchPlaceholder="`请输入搜索内容`"
                  :showSearchBox="true"
                  :showAddIcon="true"
                  :showDeleteIcon="true"
                  :showFileIcon="true"
                  :showSearchIcon="false"
                  :showRefreshIcon="true"
                  :showImport="false"
                  :showExport="false"
                  :showPrint="false"
                  :defaultActiveIcon="'add'"
                  @search="handleSearch"
                  @icon-click="handleIconClick"
                  @clear="handleClear"
                  class="custom-header"
              >
                <template #after-search-button>
                  <div style="display: flex; align-items: center; margin-left: 8px;">
                    <el-button 
                      type="primary" 
                      class="preset-shift-btn" 
                      @click="handlePresetShiftClick"
                    >预置班次</el-button>
                    <div style="display: flex; align-items: center;" class="history-version-checkbox-container">
                      <el-checkbox label="历史版本" v-model="showHistoryCheckbox"></el-checkbox>
                    </div>
                  </div>
                </template>
              </PageHeader>
            </div>
  
            <!-- 自定义表格 -->
            <div class="table-container" ref="tableContainerRef" @scroll="handleTableScroll">
              <CustomTable
                  ref="customTableRef"
                  :data="TYPEList"
                  :columns="tableColumns"
                  :loading="loading"
                  height="100%"
                  :showSelection="true"
                  :showTotalCount="true"
                  @selection-change="handleSelectionChange"
                  @column-change="handleColumnChange"
                  @row-click="handleRowClick"
                  @cell-update="handleCellUpdate"
                  @sort-change="handleSortChange"
              >
              </CustomTable>
              <!-- 底部加载中状态 -->
              <div class="loading-more" v-show="isLoading">
                <span class="loading-icon"></span>
                <span>加载中...</span>
              </div>
            </div>
          </template>
  
          <!-- 右侧面板内容 -->
          <template #right-panel>
            <h3 class="panel-title">{{ isAddMode ? `新增班制` : `班制详情` }}</h3>
            <div class="right-content">
              <div v-if="!TYPEDetail && !isAddMode" class="info-placeholder">
                请选择一条记录查看详细信息
              </div>
              <div v-else class="role-detail">
              <div v-if="TYPEDetailLoading" class="loading-indicator">
              加载中...
            </div>
              <div v-else class="detail-content" style="padding: 10px">
  
                <div>
                  <!-- 编辑表单 -->
                  <el-form :model="editForm" :rules="formRules" ref="editFormRef" class="edit-form">
                    <div class="detail-section">
                      <div class="section-title">班制类型：</div>
                      <div class="section-value">
                        <el-form-item prop="shiftTypeName">
                          <div class="input-wrapper">
                            <el-select v-model="editForm.shiftTypeName" placeholder="请选择班制类型" style="width: 100%;">
                              <el-option
                                v-for="item in vd_team_config"
                                :key="item.value"
                                :label="item.label"
                                :value="item.label">
                              </el-option>
                            </el-select>
                          </div>
                        </el-form-item>
                      </div>
                    </div>
                    <div class="detail-section">
                      <div class="section-title">班制日期选择：</div>
                      <div class="section-value">
                        <el-form-item prop="effectiveDateRange">
                          <div class="input-wrapper">
                            <el-date-picker
                              v-model="editForm.effectiveDateRange"
                              type="datetimerange"
                              range-separator="至"
                              start-placeholder="开始日期时间"
                              end-placeholder="结束日期时间"
                              value-format="YYYY-MM-DD HH:mm:ss"
                              style="width: 100%;"
                            />
                          </div>
                        </el-form-item>
                      </div>
                    </div>
                    <div class="detail-section">
                      <div class="section-title">派工时间选择：</div>
                      <div class="section-value">
                        <el-form-item prop="dispatchTimeRange">
                          <div class="input-wrapper">
                            <el-time-picker
                              v-model="editForm.dispatchTimeRange"
                              is-range
                              range-separator="至"
                              start-placeholder="派工开始时间"
                              end-placeholder="派工截止时间"
                              format="HH:mm"
                              value-format="HH:mm"
                              style="width: 100%;"
                            />
                          </div>
                        </el-form-item>
                      </div>
                    </div>
                    <div class="detail-section">
                      <div class="section-title">上下班时间选择：</div>
                      <div class="section-value">
                        <el-form-item prop="onDutyTimeRange">
                          <div class="input-wrapper">
                            <el-time-picker
                              v-model="editForm.onDutyTimeRange"
                              is-range
                              range-separator="至"
                              start-placeholder="上班时间"
                              end-placeholder="下班时间"
                              value-format="HH:mm"
                              format="HH:mm"
                              style="width: 100%;"
                            />
                          </div>
                        </el-form-item>
                      </div>
                    </div>
                    <div class="detail-section">
                      <div class="section-title">备注：</div>
                      <div class="section-value">
                        <el-form-item prop="remark">
                          <div class="input-wrapper">
                            <el-input 
                              v-model="editForm.remark" 
                              type="textarea"
                              :rows="3"
                              placeholder="请输入关于该班制的附加说明信息" 
                            />
                          </div>
                        </el-form-item>
                      </div>
                    </div>
                  </el-form>
                </div>
              </div>
              </div>
            </div>
          </template>
        </GridLayout>
  
        <!-- 进度条 -->
        <ProgressBar ref="progressBar" />
      </div>
    </div>
  </template>
  
  <script setup>
    import { ref, onMounted, watch } from 'vue'
    import PageHeader from '@/components/PageHeader/index.vue'
    import CustomTable from '@/components/CustomTable/index.vue'
    import ProgressBar from '@/components/ProgressBar/index.vue'
    import GridLayout from '@/components/GridLayout/index.vue'
    import { listTYPE, getTYPE, delTYPE, addTYPE, updateTYPE,Prearrangedshifts } from '@/api/workshop/TYPE'
    import { ElMessage } from 'element-plus'
    import { useRouter } from 'vue-router'
    import { formatYYYYMMDD, formatHHMM, parseToYYYYMMDD, parseToHHMM } from '@/utils/dateTimeFormat'
  
    // 路由
    const router = useRouter()
  
    // 组件引用
    const pageHeaderRef = ref(null)
    const progressBar = ref(null)
    const customTableRef = ref(null)
    const editFormRef = ref(null)
    const gridLayoutRef = ref(null)
  
    // 数据状态
    const TYPEList = ref([])
    const loading = ref(false)
    const isAddMode = ref(false)
    const showRightPanel = ref(false)
    const showGridIcon = ref(true)
    const TYPEDetail = ref(null)
    const TYPEDetailLoading = ref(false)
    const currentTYPEId = ref(null)
    const selectedRows = ref([])
    const currentRowIndex = ref(-1)
    const isLoading = ref(false)
    const hasMoreData = ref(true)
  
    // 新增：历史版本复选框状态
    const showHistoryCheckbox = ref(false);
  
    // 表单数据
    const editForm = ref({
                        shiftTypeIid: null,
                        shiftTypeName: null,
                        effectiveDateRange: [null, null],
                        onDutyTimeRange: [null, null],
                        dispatchTimeRange: [null, null],
                        remark: null,
                        operator: null,
                        operateTime: null,
    })
  
    const { proxy } = getCurrentInstance();
    const { vd_team_config} = proxy.useDict("vd_team_config",);
    // 班制类型选项
    const shiftTypeOptions = ref([
      { value: '正常班', label: '正常班' },
      { value: '白班', label: '白班' },
      { value: '夜班', label: '夜班' },
      { value: '倒班', label: '倒班' }
    ])
  
    // 自定义校验函数：上班时间必须晚于或等于派工开始时间 (原 validateOnDutyTime)
    const validateOnDutyStartVsDispatchStart = (rule, value, callback) => {
      const onDutyStartTimeRaw = value ? value[0] : null;
      const dispatchStartTimeRaw = editForm.value.dispatchTimeRange ? editForm.value.dispatchTimeRange[0] : null;

      if (onDutyStartTimeRaw === null || dispatchStartTimeRaw === null) {
        callback(); 
        return;
      }
      const onDutyStartDate = new Date(`1970-01-01T${onDutyStartTimeRaw}`);
      const dispatchStartDate = new Date(`1970-01-01T${dispatchStartTimeRaw}`);

      if (isNaN(onDutyStartDate.getTime()) || isNaN(dispatchStartDate.getTime())) {
        callback(new Error('相关时间值无法解析用于比较'));
        return;
      }

      if (onDutyStartDate.getTime() < dispatchStartDate.getTime()) { 
        callback(new Error('上班时间必须晚于或等于派工开始时间'));
      } else {
        callback();
      }
    };

    const validateOnDutyEndVsDispatchEnd = (rule, value, callback) => {
      const onDutyEndTimeRaw = value ? value[1] : null;
      const dispatchEndTimeRaw = editForm.value.dispatchTimeRange ? editForm.value.dispatchTimeRange[1] : null;

      if (onDutyEndTimeRaw === null || dispatchEndTimeRaw === null) {
        callback(); 
        return;
      }
      
      // Assume dispatchEndTimeRaw is validated by its own rules
      const onDutyEndDate = new Date(`1970-01-01T${onDutyEndTimeRaw}`);
      const dispatchEndDate = new Date(`1970-01-01T${dispatchEndTimeRaw}`);

      if (isNaN(onDutyEndDate.getTime()) || isNaN(dispatchEndDate.getTime())) {
        callback(new Error('相关时间值无法解析用于比较'));
        return;
      }

      if (onDutyEndDate.getTime() >= dispatchEndDate.getTime()) { 
        callback(new Error('下班时间必须早于或等于派工截止时间'));
      } else {
        callback();
      }
    };
  
    // 表单验证规则
    const formRules = ref({
      shiftTypeName: [
        { required: true, message: '班制类型不能为空', trigger: 'change' }
      ],
      effectiveDateRange: [
        { type: 'array', required: true, message: '班制有效期不能为空', trigger: 'change' },
        { validator: (rule, value, callback) => {
            if (!value || !value[0] || !value[1]) {
                 callback(new Error('班制有效期不能为空'));
            } else if (new Date(value[0]) >= new Date(value[1])) {
                callback(new Error('有效期结束日期时间必须晚于开始日期时间'));
            } else {
                callback();
            }
        }, trigger: 'change'}
      ],
      dispatchTimeRange: [
        { type: 'array', required: true, message: '派工时间范围不能为空', trigger: 'change' },
        { // Validator for end > start, assumes format is already checked by the previous validator
          validator: (rule, value, callback) => {
            if (value && value[0] && value[1]) { // Proceed only if both values are present
                // Format is assumed to be correct due to the preceding validator.
                const [start, end] = value;
                const timeToMinutes = (timeStr) => {
                    // This check is still useful in case of unexpected nulls despite outer check
                    if (!timeStr || !timeStr.includes(':')) return 0; 
                    const parts = timeStr.split(':');
                    return parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
                };
                if (timeToMinutes(start) >= timeToMinutes(end)) {
                     callback(new Error('派工截止时间必须晚于派工开始时间'));
                } else {
                    callback();
                }
            } else {
                callback(); // If not both values present, let 'required' or format rule handle emptiness/partial state.
            }
          }, 
          trigger: 'change'
        }
      ],
      onDutyTimeRange: [
        { type: 'array', required: true, message: '上下班时间范围不能为空', trigger: 'change' },
        { validator: (rule, value, callback) => { 
            if (!value || !value[0] || !value[1]) {
                callback(new Error('上下班时间范围不能为空'));
            } else {
                const [start, end] = value;
                const timeToMinutes = (timeStr) => {
                    if (!timeStr || !timeStr.includes(':')) return 0;
                    const parts = timeStr.split(':');
                    return parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
                };
                if (timeToMinutes(start) >= timeToMinutes(end)) {
                     callback(new Error('下班时间必须晚于上班时间'));
                } else {
                    callback(); 
                }
            }
        }, trigger: 'change'},
        { validator: validateOnDutyStartVsDispatchStart, trigger: 'change' }, 
        { validator: validateOnDutyEndVsDispatchEnd, trigger: 'change' } 
      ],
      remark: [
         { max: 500, message: '备注不能超过500个字符', trigger: 'blur' }
      ]
    });
  
    // 表格列配置
    const tableColumns = ref([
              { 
                prop: 'effectiveFrom', 
                label: '班制有效期始', 
                align: 'center',
                width: 160,
                formatter: (row, column, cellValue) => {
                  return formatYYYYMMDD(cellValue) || '—'
                }
              },
              { 
                prop: 'effectiveTo', 
                label: '班制有效期至', 
                align: 'center',
                width: 160,
                formatter: (row, column, cellValue) => {
                  return formatYYYYMMDD(cellValue) || '—'
                }
              },
              { prop: 'shiftTypeName', label: '班制类型', width: 120 ,align: 'center'},
              { 
                prop: 'startTime', 
                label: '上班时间', 
                align: 'center',
                width: 120,
                formatter: (row, column, cellValue) => {
                  return formatHHMM(cellValue) || '—'
                }
              },
              { 
                prop: 'endTime', 
                label: '下班时间', 
                align: 'center',
                width: 120,
                formatter: (row, column, cellValue) => {
                  return formatHHMM(cellValue) || '—'
                }
              },
              { 
                prop: 'dispatchStart', 
                label: '派工开始时间', 
                align: 'center',
                width: 120,
                formatter: (row, column, cellValue) => {
                  return formatHHMM(cellValue) || '—'
                }
              },
              { 
                prop: 'dispatchEnd', 
                label: '派工截止时间', 
                align: 'center',
                width: 120,
                formatter: (row, column, cellValue) => {
                  return formatHHMM(cellValue) || '—'
                }
              },
              { prop: 'remark', label: '备注', minWidth: 180,editable: true },
              { prop: 'updateBy', label: '操作人', maxWidth: 40 },
              { prop: 'updateTime', label: '操作时间', maxWidth: 180,contentMode: 'ellipsis' }
    ])
  
    // 分页参数
    const pagination = ref({
      pageNum: 1,
      pageSize: 20,
      total: 0
    })
  
    // 查询参数
    const queryParams = ref({
      pageNum: 1,
      pageSize: 20,
      searchValue: null,
      showHistory: false
    })
  
    // 新增：监听历史版本复选框变化
    watch(showHistoryCheckbox, (newValue) => {
      queryParams.value.showHistory = newValue;
      queryParams.value.pageNum = 1; // 重置到第一页
      getList();
    });
  
    // 生命周期钩子
    onMounted(() => {
      // 首次加载时，确保 isPredefined 为 false，showHistory 从复选框状态初始化
      queryParams.value.showHistory = showHistoryCheckbox.value;
      getList()
    })
  
    // 获取VD_TEAM_SHIFT_TYPE列表
    const getList = async () => {
      try {
        progressBar.value?.start()
        const res = await listTYPE(queryParams.value)
  
        if (res.code === 200) {
                TYPEList.value = res.rows.map(item => ({
            ...item,
            id: item.id
          }))
          pagination.value.total = res.total
        }
      } catch (error) {
        console.error('获取VD_TEAM_SHIFT_TYPE列表失败:', error)
      } finally {
        progressBar.value?.complete()
      }
    }
  
    // 新增：处理预置班次按钮点击
    const handlePresetShiftClick = async () => {
      try {
        progressBar.value?.start();
        const res = await Prearrangedshifts(); // 调用新的接口
        if (res.code === 200) {
          ElMessage.success('预置班次成功');
          queryParams.value.pageNum = 1; // 重置到第一页
          getList(); // 刷新列表
        } else {
          ElMessage.error(res?.msg || '预置班次失败');
        }
      } catch (error) {
        console.error('预置班次操作失败:', error);
        ElMessage.error('预置班次操作失败，请重试');
      } finally {
        progressBar.value?.complete();
      }
    };
  
    // 处理搜索
    const handleSearch = (value) => {
      queryParams.value.searchValue = value || null;
      queryParams.value.pageNum = 1;
      hasMoreData.value = true;
      getList();
    }
  
    // 处理清空
    const handleClear = () => {
      queryParams.value.searchValue = null;
      queryParams.value.pageNum = 1;
      hasMoreData.value = true;
      getList();
    }
  
    // 处理图标点击
    const handleIconClick = (icon) => {
      if (icon === 'add') {
        handleAdd()
      } else if (icon === 'delete') {
        handleDelete()
      } else if (icon === 'refresh') {
        handleRefresh()
      } else if (icon === 'file') {
        saveTYPE()
      }
    }
  
    // 新增VD_TEAM_SHIFT_TYPE
    const handleAdd = () => {
      isAddMode.value = true
  
      if (!showRightPanel.value && gridLayoutRef.value) {
        gridLayoutRef.value.toggleRightPanel()
      }
  
      editForm.value = {
                          shiftTypeIid: null,
                          shiftTypeName: null,
                          effectiveDateRange: [null, null],
                          onDutyTimeRange: [null, null],
                          dispatchTimeRange: [null, null],
                          remark: null,
                          operator: null,
                          operateTime: null,
      };
  
      TYPEDetail.value = {};
      currentRowIndex.value = -1
      currentTYPEId.value = null
  
      if (customTableRef.value) {
        customTableRef.value.clearSelection()
      }
      if (editFormRef.value) {
        editFormRef.value.resetFields();
      }
    }
  
    // 删除VD_TEAM_SHIFT_TYPE
    const handleDelete = async () => {
      if (selectedRows.value.length === 0) {
        ElMessage.warning('请先勾选要删除的VD_TEAM_SHIFT_TYPE')
        return
      }
  
      // 修改：确保所有ID值都是字符串类型
      const shiftTypeIids = selectedRows.value.map(row => String(row.shiftTypeIid))
  
      try {
        progressBar.value?.start()
        const res = await delTYPE({ shiftTypeIids: shiftTypeIids })
  
        if (res && res.code === 200) {
          ElMessage.success('删除成功')
          selectedRows.value = []
          currentRowIndex.value = -1
          currentTYPEId.value = null
          TYPEDetail.value = null
  
          if (customTableRef.value) {
            customTableRef.value.clearSelection()
          }
  
          // showRightPanel.value = false
          getList()
        } else {
          ElMessage.error(res?.msg || '删除失败')
        }
      } catch (error) {
        console.error('删除异常:', error)
      } finally {
        progressBar.value?.complete()
      }
    }
  
    // 刷新
    const handleRefresh = () => {
      pageHeaderRef.value?.clearSearchInput();
      queryParams.value = {
        pageNum: 1,
        pageSize: 20,
        searchValue: null,
        showHistory: false  
      };
      showHistoryCheckbox.value = false; // Reset checkbox state
  
      hasMoreData.value = true;
      currentRowIndex.value = -1
      currentTYPEId.value = null
      TYPEDetail.value = null
  
      if (customTableRef.value) {
        customTableRef.value.clearSelection()
      }
  
      if (showRightPanel.value && gridLayoutRef.value) {
        gridLayoutRef.value.toggleRightPanel()
      }
  
      isAddMode.value = false
      getList()
    }
  
    // 处理行点击
    const handleRowClick = (row, rowIndex) => {
      isAddMode.value = false
      currentRowIndex.value = rowIndex
      currentTYPEId.value = row.shiftTypeIid
  
      TYPEDetail.value = JSON.parse(JSON.stringify(row));
      
      editForm.value = {
        shiftTypeIid: row.shiftTypeIid,
        shiftTypeName: row.shiftTypeName,
        effectiveDateRange: [
            row.effectiveFrom ? formatYYYYMMDD(row.effectiveFrom) + ' 00:00:00' : null,
            row.effectiveTo ? formatYYYYMMDD(row.effectiveTo) + ' 00:00:00' : null
        ],
        dispatchTimeRange: [
            row.dispatchStart ? formatHHMM(row.dispatchStart) : null,
            row.dispatchEnd ? formatHHMM(row.dispatchEnd) : null
        ],
        onDutyTimeRange: [
            row.startTime ? formatHHMM(row.startTime) : null,
            row.endTime ? formatHHMM(row.endTime) : null
        ],
        remark: row.remark,
        operator: row.operator,
        operateTime: row.operateTime,
      };
  
      if (!showRightPanel.value && gridLayoutRef.value) {
        gridLayoutRef.value.toggleRightPanel()
      }
      if (showRightPanel.value && editFormRef.value) {
         editFormRef.value.clearValidate(); 
      }
    }
  
    // 保存VD_TEAM_SHIFT_TYPE
    const saveTYPE = async () => {
      try {
        if (!editFormRef.value) {
          throw new Error('表单引用未初始化');
        }

        // Explicitly validate potentially problematic/dependent fields first
        if (editFormRef.value) {
            try {
                // Validate onDutyTimeRange as its rules depend on dispatchTimeRange
                await editFormRef.value.validateField('onDutyTimeRange');
            } catch (fieldError) {
                // fieldError will contain an array of validation failures if any.
                // The UI message is already displayed by validateField.
                // Stop progress bar and prevent further execution.
                if(progressBar.value) progressBar.value.complete(); 
                return; 
            }
        }
  
        // Proceed with full form validation
        await editFormRef.value.validate();
  
        progressBar.value?.start();
  
        const currentFormValues = editForm.value;
  
        const finalPayload = {
            shiftTypeIid: currentFormValues.shiftTypeIid,
            shiftTypeName: currentFormValues.shiftTypeName,
            effectiveFrom: currentFormValues.effectiveDateRange && currentFormValues.effectiveDateRange[0] 
                           ? parseToYYYYMMDD(currentFormValues.effectiveDateRange[0])
                           : null,
            effectiveTo: currentFormValues.effectiveDateRange && currentFormValues.effectiveDateRange[1]
                         ? parseToYYYYMMDD(currentFormValues.effectiveDateRange[1])
                         : null,
            startTime: currentFormValues.onDutyTimeRange && currentFormValues.onDutyTimeRange[0]
                       ? parseToHHMM(currentFormValues.onDutyTimeRange[0])
                       : null,
            endTime: currentFormValues.onDutyTimeRange && currentFormValues.onDutyTimeRange[1]
                     ? parseToHHMM(currentFormValues.onDutyTimeRange[1])
                     : null,
            dispatchStart: currentFormValues.dispatchTimeRange && currentFormValues.dispatchTimeRange[0]
                           ? parseToHHMM(currentFormValues.dispatchTimeRange[0])
                           : null,
            dispatchEnd: currentFormValues.dispatchTimeRange && currentFormValues.dispatchTimeRange[1]
                         ? parseToHHMM(currentFormValues.dispatchTimeRange[1])
                         : null,
            remark: currentFormValues.remark,
            operator: currentFormValues.operator, 
            operateTime: currentFormValues.operateTime 
        };

        let res
        if (isAddMode.value) {
          res = await addTYPE(finalPayload);
        } else {
          res = await updateTYPE(finalPayload);
        }
  
        if (res.code === 200) {
          ElMessage.success('保存成功')
          getList()
  
          if (showRightPanel.value && gridLayoutRef.value) {
            gridLayoutRef.value.toggleRightPanel()
          }
  
          isAddMode.value = false
          currentRowIndex.value = -1
          currentTYPEId.value = null
          TYPEDetail.value = null
  
          if (customTableRef.value) {
            customTableRef.value.clearSelection()
          }
        } else {
           ElMessage.error(res?.msg || '保存失败，请重试');
        }
      } catch (error) {
        console.error('保存操作失败:', error)
        if (error && error.message && error.message.includes('表单引用未初始化')) {
             ElMessage.error('表单未能正确加载，请刷新页面后重试。');
        } else {
             ElMessage.error('保存数据时发生错误，请稍后重试。');
        }
      } finally {
        progressBar.value?.complete()
      }
    }
  
    // 处理面板切换事件
    const handlePanelToggle = (isOpen) => {
      showRightPanel.value = isOpen
  
      if (!isOpen) {
        isAddMode.value = false
      } else { 
        if (isAddMode.value) {
            if(editFormRef.value) {
                // Ensure form is pristine for add mode if panel is re-opened
                editForm.value = { // Reset to ensure no stale data
                    shiftTypeIid: null, shiftTypeName: null, effectiveDateRange: [null, null],
                    onDutyTimeRange: [null, null], dispatchTimeRange: [null, null], remark: null,
                    operator: null, operateTime: null,
                };
                editFormRef.value.resetFields();
            }
        } else { 
            const currentData = TYPEDetail.value || TYPEList.value.find(item => item.shiftTypeIid === currentTYPEId.value);
            if (currentData) {
                 editForm.value = {
                    shiftTypeIid: currentData.shiftTypeIid,
                    shiftTypeName: currentData.shiftTypeName,
                    effectiveDateRange: [
                        currentData.effectiveFrom ? formatYYYYMMDD(currentData.effectiveFrom) + ' 00:00:00' : null,
                        currentData.effectiveTo ? formatYYYYMMDD(currentData.effectiveTo) + ' 00:00:00' : null
                    ],
                    dispatchTimeRange: [
                        currentData.dispatchStart ? formatHHMM(currentData.dispatchStart) : null,
                        currentData.dispatchEnd ? formatHHMM(currentData.dispatchEnd) : null
                    ],
                    onDutyTimeRange: [
                        currentData.startTime ? formatHHMM(currentData.startTime) : null,
                        currentData.endTime ? formatHHMM(currentData.endTime) : null
                    ],
                    remark: currentData.remark,
                    operator: currentData.operator,
                    operateTime: currentData.operateTime,
                };
            } else if (TYPEList.value.length > 0 && !currentTYPEId.value) { 
              const firstRow = TYPEList.value[0];
              if (firstRow && firstRow.shiftTypeIid) {
                handleRowClick(firstRow, 0); 
              }
            }
            if(editFormRef.value) editFormRef.value.clearValidate();
        }
      }
    }
  
    // 处理表格选择变化
    const handleSelectionChange = (selection) => {
      selectedRows.value = selection
    }
  
    // 处理表格列顺序变化
    const handleColumnChange = (newColumns) => {
      tableColumns.value = newColumns
    }
  
    // 处理排序变化
    const handleSortChange = (sortInfo) => {
      const { prop, order } = sortInfo
  
      if (!prop || !order) {
        return
      }
  
            TYPEList.value.sort((a, b) => {
        let valueA = a[prop]
        let valueB = b[prop]
  
        valueA = valueA === null || valueA === undefined ? '' : valueA
        valueB = valueB === null || valueB === undefined ? '' : valueB
  
        if (typeof valueA === 'string' && typeof valueB === 'string') {
          if (order === 'ascending') {
            return valueA.localeCompare(valueB)
          }
          return valueB.localeCompare(valueA)
        }
        else if (typeof valueA === 'number' && typeof valueB === 'number') {
          if (order === 'ascending') {
            return valueA - valueB
          }
          return valueB - valueA
        }
        else if (prop.includes('Time') || prop.includes('Date')) {
          const dateA = valueA ? new Date(valueA).getTime() : 0
          const dateB = valueB ? new Date(valueB).getTime() : 0
  
          if (order === 'ascending') {
            return dateA - dateB
          }
          return dateB - dateA
        }
        else {
          if (order === 'ascending') {
            return valueA > valueB ? 1 : -1
          }
          return valueA < valueB ? 1 : -1
        }
      })
    }
  
    // 处理表格滚动
    const handleTableScroll = (event) => {
      const { scrollTop, scrollHeight, clientHeight } = event.target
  
      if (scrollTop + clientHeight >= scrollHeight - 30) {
        if (hasMoreData.value && !isLoading.value) {
          console.log('加载更多数据...')
        }
      }
    }
  
    // 处理单元格编辑更新
    const handleCellUpdate = async (updateData) => {
      const { row, prop, newValue } = updateData
      row[prop] = newValue
  
      try {
        progressBar.value?.start()
  
        const updateData = {
                shiftTypeIid: row.shiftTypeIid,
          [prop]: newValue
        }
  
        const res = await updateTYPE(updateData)
  
        if (res.code === 200) {
          ElMessage.success('更新成功')
  
          if (currentTYPEId.value === row.shiftTypeIid) {
            editForm.value[prop] = newValue
          }
  
          if (showRightPanel.value && gridLayoutRef.value) {
            gridLayoutRef.value.toggleRightPanel()
          }
        }
      } catch (error) {
        console.error('表格编辑更新失败:', error)
        ElMessage.error('更新失败，请重试')
      } finally {
        progressBar.value?.complete()
      }
    }
  
    // 添加 watch 用于交叉验证 (确保在 <script setup> 内)
    watch(() => editForm.value.dispatchTimeRange, (newValue) => {
      if (newValue && editFormRef.value && showRightPanel.value) { 
        editFormRef.value.validateField('onDutyTimeRange', () => {});
      }
    }, { deep: true });
  
  </script>
  
  <style lang="scss" scoped>
    @import '@/styles/panel-form.scss';
  
    .app-container {
      margin: 0px 10px 10px 10px;
      padding: 10px;
      border-radius: 8px;
      background-color: #272F38;
      position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      right: 0;
      display: flex;
      flex-direction: column;
      overflow: hidden;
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
      background: #272F38;
      border-radius: 8px;
      box-shadow: -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset, 2px 2px 10px 0px rgba(0, 18, 45, 0.80) inset, -2px -2px 10px 0px rgba(225, 246, 255, 0.30) inset;
      padding: 10px;
            .el-date-editor .el-range-input {
      color: #333 !important;
      }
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
      color: #00558D;
      cursor: pointer;
      font-size: 14px;
      padding: 4px 8px;
      border-radius: 4px;
      transition: all 0.3s ease;
  
      &:hover {
        color: #FEBF3B;
        background-color: rgba(254, 191, 59, 0.1);
      }
  
      &.assign-button {
        display: inline-block;
        white-space: nowrap;
      }
    }

    .history-version-checkbox-container {
      :deep(.el-checkbox__label) {
        color: #FFFFFF !important; // 确保文字在暗色背景下可见
      }
      :deep(.el-checkbox__input.is-checked+.el-checkbox__label) {
        color: #409EFF !important; // Element Plus 默认选中颜色，如果需要统一，也可以改为 #FFFFFF
      }
    }

    .preset-shift-btn {
      background-color: #3F444D;
      border-color: transparent;
      color: #ffffff;
      margin-right: 8px; // 保留或根据需要调整
      border-radius: 8px;
      box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset, -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75), 2px 2px 4px 0px rgba(0, 0, 0, 0.75);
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
        box-shadow: 
          -2px 2px 2px 0px rgba(255, 255, 255, 0.15) inset, 
          -1px -1px 4px 0px rgba(59, 68, 81, 0.5), 
          1px 1px 2px 0px rgba(0, 0, 0, 0.5);
      }
    }

    /* 
    .preset-shift-btn-active {
      background-color: #2b303a;
      border-color: transparent;
      color: #d9d9d9;
      transform: translateY(1px);
      box-shadow: 
        0px 0px 4px 2px rgba(0, 0, 0, 0.3) inset,
        -1px -1px 1px 0px rgba(255, 255, 255, 0.05) inset;
      text-shadow: 0px 1px 2px rgba(0, 0, 0, 0.5);
    }
    */
  </style>