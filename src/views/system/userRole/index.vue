<template>
  <div class="department-container">
    <!-- 使用栅栏布局组件 -->
    <GridLayout
      ref="gridLayoutRef"
      v-model:showRightPanel="showRightPanel"
      :showGridIcon="showGridIcon"
      :defaultRightPanelWidth="33"
      storageKey="roleRightPanelWidth"
      @panel-toggle="handlePanelToggle"
    >
      <!-- 左侧面板内容 -->
      <template #left-panel>
        <!-- 页面头部 -->
        <div class="header-container">
          <PageHeader
            ref="pageHeaderRef"
            :search-input-value="currentSearchText"
            :searchPlaceholder="$t('role.searchPlaceholder')"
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
          />
        </div>

        <!-- 自定义表格 -->
        <div
          class="table-container"
          ref="tableContainerRef"
          @scroll="handleTableScroll"
        >
          <CustomTable
            ref="customTableRef"
            :data="tableData"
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
            <!-- 自定义操作列 -->
            <template #action="{ row }">
              <button
                v-if="row.roleId !== 1"
                class="action-button assign-button"
                @click.stop="handleAssignUser(row)"
              >
                {{ $t("role.assignUser") }}
              </button>
            </template>
          </CustomTable>
          <!-- 底部加载中状态 -->
          <div class="loading-more" v-show="isLoading">
            <span class="loading-icon"></span>
            <span>{{ $t("common.loading") }}</span>
          </div>
        </div>
      </template>

      <!-- 右侧面板内容 -->
      <template #right-panel>
        <div style="display: flex; gap: 5px">
          <h3
            @click="changeActiveTab('role')"
            class="panel-title"
            :class="{ active: activeTab === 'role' }"
          >
            {{ isAddMode ? $t("role.addRole") : $t("role.roleDetail") }}
          </h3>
          <h3
            :class="{ active: activeTab === 'data' }"
            @click="changeActiveTab('data')"
            class="panel-title"
          >
            数据权限
          </h3>
          <h3
            :class="{ active: activeTab === 'column' }"
            @click="changeActiveTab('column')"
            class="panel-title"
          >
            列权限
          </h3>
        </div>

        <div v-if="activeTab === 'role'" class="right-content">
          <div v-if="!roleDetail" class="info-placeholder">
            {{
              isAddMode ? $t("role.fillRoleInfo") : $t("role.selectRoleToView")
            }}
          </div>
          <div v-else class="role-detail">
            <div v-if="roleDetailLoading" class="loading-indicator">
              {{ $t("common.loading") }}
            </div>
            <div v-else class="detail-content">
              <!-- 直接显示编辑表单 -->
              <el-form
                :model="editForm"
                :rules="formRules"
                label-width="120px"
                ref="editFormRef"
                class="edit-form"
              >
                <div class="detail-section">
                  <!-- <div class="section-title">角色名称：</div> -->
                  <div class="section-value">
                    <el-form-item prop="roleName" :label="$t('role.roleName')">
                      <div class="input-wrapper">
                        <el-input
                          v-model="editForm.roleName"
                          :placeholder="$t('role.enterRoleName')"
                        />
                      </div>
                    </el-form-item>
                  </div>
                </div>
                <div class="detail-section">
                  <!-- <div class="section-title">权限字符：</div> -->
                  <div class="section-value">
                    <el-form-item
                      prop="roleKey"
                      :label="$t('role.permissionChar')"
                    >
                      <div class="input-wrapper">
                        <el-input
                          v-model="editForm.roleKey"
                          :placeholder="$t('role.enterPermissionChar')"
                        />
                      </div>
                    </el-form-item>
                  </div>
                </div>

                <div class="detail-section">
                  <!-- <div class="section-title">角色编码：</div> -->
                  <div class="section-value">
                    <el-form-item
                      prop="roleNumber"
                      :label="$t('role.roleCode')"
                    >
                      <div class="input-wrapper">
                        <el-input
                          v-model="editForm.roleNumber"
                          :placeholder="$t('role.enterRoleCode')"
                          maxlength="20"
                          show-word-limit
                          @input="handleRoleNumberInput"
                        />
                      </div>
                    </el-form-item>
                  </div>
                </div>

                <div class="detail-section">
                  <!-- <div class="section-title">公司名称：</div> -->
                  <div class="section-value">
                    <el-form-item
                      prop="dictType"
                      :label="$t('role.companyName')"
                    >
                      <div class="input-wrapper">
                        <el-select
                          v-model="editForm.companyId"
                          :placeholder="$t('role.selectCompany')"
                          @change="handleCompanyChange"
                        >
                          <el-option
                            v-for="item in companyOptions"
                            :key="item.companyId"
                            :label="item.companyName"
                            :value="item.companyId"
                          ></el-option>
                        </el-select>
                      </div>
                    </el-form-item>
                  </div>
                </div>

                <div class="detail-section">
                  <!-- <div class="section-title">菜单权限：</div> -->
                  <div class="section-value">
                    <el-form-item :label="$t('role.menuPermission')">
                      <div class="checkbox-group">
                        <el-checkbox
                          v-model="menuExpand"
                          @change="handleCheckedTreeExpand($event, 'menu')"
                          >{{ $t("role.expandCollapse") }}</el-checkbox
                        >
                        <el-checkbox
                          v-model="menuNodeAll"
                          @change="handleCheckedTreeNodeAll($event, 'menu')"
                          >{{ $t("role.selectAll") }}</el-checkbox
                        >
                        <el-checkbox
                          v-model="editForm.menuCheckStrictly"
                          @change="handleCheckedTreeConnect($event, 'menu')"
                          >{{ $t("role.parentChildLinkage") }}</el-checkbox
                        >
                      </div>

                      <el-tree
                        class="tree-border"
                        :data="menuOptions"
                        show-checkbox
                        ref="menuRef"
                        node-key="id"
                        :check-strictly="!editForm.menuCheckStrictly"
                        :empty-text="$t('role.loadingPleaseWait')"
                        :props="{ label: 'label', children: 'children' }"
                      ></el-tree>
                    </el-form-item>
                  </div>
                </div>
                <div class="detail-section">
                  <!-- <div class="section-title">备注：</div> -->
                  <div class="section-value">
                    <el-form-item prop="remark" :label="$t('role.remark')">
                      <div class="input-wrapper">
                        <el-input
                          v-model="editForm.remark"
                          type="textarea"
                          :placeholder="$t('role.enterRemark')"
                          :rows="3"
                        />
                      </div>
                    </el-form-item>
                  </div>
                </div>
              </el-form>
            </div>
          </div>
        </div>
        <div v-if="activeTab === 'data'" class="right-content">
          <div class="detail-content">
            <!-- 直接显示编辑表单 -->
            <el-form
              :model="dataForm"
              :rules="formRules"
              label-width="120px"
              ref="editFormRef"
              class="edit-form"
            >
              <div class="detail-section">
                <!-- <div class="section-title">角色名称：</div> -->
                <div class="section-value">
                  <el-form-item prop="roleName" :label="$t('role.roleName')">
                    <div class="input-wrapper">
                      <el-input
                        v-model="dataForm.roleName"
                        disabled
                        :placeholder="$t('role.enterRoleName')"
                      />
                    </div>
                  </el-form-item>
                </div>
              </div>
              <div class="detail-section">
                <!-- <div class="section-title">权限字符：</div> -->
                <div class="section-value">
                  <el-form-item
                    prop="roleKey"
                    :label="$t('role.permissionChar')"
                  >
                    <div class="input-wrapper">
                      <el-input
                        v-model="dataForm.roleKey"
                        disabled
                        :placeholder="$t('role.enterPermissionChar')"
                      />
                    </div>
                  </el-form-item>
                </div>
              </div>

              <div class="detail-section">
                <!-- <div class="section-title">角色编码：</div> -->
                <div class="section-value">
                  <el-form-item prop="roleNumber" :label="$t('role.roleCode')">
                    <div class="input-wrapper">
                      <el-input
                        v-model="dataForm.roleNumber"
                        :placeholder="$t('role.enterRoleCode')"
                        maxlength="20"
                        show-word-limit
                        disabled
                        @input="handleRoleNumberInput"
                      />
                    </div>
                  </el-form-item>
                </div>
              </div>

              <div class="detail-section">
                <!-- <div class="section-title">数据权限：</div> -->
                <div class="section-value">
                  <el-form-item prop="dictType" label="数据权限">
                    <div class="input-wrapper">
                      <el-select
                        v-model="dataForm.roluCode"
                        :placeholder="$t('role.selectCompany')"
                        @change="handleDataChange"
                      >
                        <el-option
                          v-for="item in dataList"
                          :key="item.roluCode"
                          :label="item.roluName"
                          :value="item.roluCode"
                        ></el-option>
                      </el-select>
                    </div>
                  </el-form-item>
                </div>
              </div>

              <div v-if="dataForm.roluCode == 'R00006'" class="detail-section">
                <!-- <div class="section-title">数据权限：</div> -->
                <div class="section-value">
                  <el-form-item label="菜单数据权限">
                    <div class="checkbox-group">
                      <el-checkbox
                        v-model="dataExpand"
                        @change="handleCheckedTreeExpand($event, 'data')"
                        >{{ $t("role.expandCollapse") }}</el-checkbox
                      >
                      <el-checkbox
                        v-model="dataNodeAll"
                        @change="handleCheckedTreeNodeAll($event, 'data')"
                        >{{ $t("role.selectAll") }}</el-checkbox
                      >
                      <el-checkbox
                        v-model="dataForm.menuCheckStrictly"
                        @change="handleCheckedTreeConnect($event, 'data')"
                        >{{ $t("role.parentChildLinkage") }}</el-checkbox
                      >
                    </div>
                    <!-- <el-tree
                      class="tree-border"
                      :data="menuOptions"
                      show-checkbox
                      ref="menuRef"
                      node-key="id"
                      :check-strictly="!editForm.menuCheckStrictly"
                      :empty-text="$t('role.loadingPleaseWait')"
                      :props="{ label: 'label', children: 'children' }"
                    ></el-tree> -->

                    <el-tree
                      class="tree-border"
                      :data="dataOptions"
                      show-checkbox
                      ref="dataRef"
                      node-key="id"
                      :check-strictly="!dataForm.menuCheckStrictly"
                      :empty-text="$t('role.loadingPleaseWait')"
                      :props="{ label: 'label', children: 'children' }"
                      @check="handleTreeCheck"
                    >
                      <template #default="{ node, data }">
                        <div class="tree-node-content">
                          <span class="node-label">{{ node.label }}</span>
                          <div class="permission-radios">
                            <el-radio-group
                              v-model="data.ruleType"
                              size="small"
                              @change="
                                handlePermissionChange(data, node, $event)
                              "
                            >
                              <el-radio :value="0" class="permission-radio"
                                >可读</el-radio
                              >
                              <el-radio :value="1" class="permission-radio"
                                >可写</el-radio
                              >
                            </el-radio-group>
                          </div>
                        </div>
                      </template>
                    </el-tree>
                  </el-form-item>
                </div>
              </div>
            </el-form>
          </div>
        </div>
        <div v-if="activeTab === 'column'" class="right-content">
          <div class="detail-content">
            <!-- 直接显示编辑表单 -->
            <el-form
              :model="columnForm"
              :rules="formRules"
              label-width="120px"
              ref="editFormRef"
              class="edit-form"
            >
              <div class="detail-section">
                <!-- <div class="section-title">角色名称：</div> -->
                <div class="section-value">
                  <el-form-item prop="roleName" :label="$t('role.roleName')">
                    <div class="input-wrapper">
                      <el-input
                        v-model="columnForm.roleName"
                        disabled
                        :placeholder="$t('role.enterRoleName')"
                      />
                    </div>
                  </el-form-item>
                </div>
              </div>
              <div class="detail-section">
                <!-- <div class="section-title">权限字符：</div> -->
                <div class="section-value">
                  <el-form-item
                    prop="roleKey"
                    :label="$t('role.permissionChar')"
                  >
                    <div class="input-wrapper">
                      <el-input
                        v-model="columnForm.roleKey"
                        disabled
                        :placeholder="$t('role.enterPermissionChar')"
                      />
                    </div>
                  </el-form-item>
                </div>
              </div>

              <div class="detail-section">
                <!-- <div class="section-title">角色编码：</div> -->
                <div class="section-value">
                  <el-form-item prop="roleNumber" :label="$t('role.roleCode')">
                    <div class="input-wrapper">
                      <el-input
                        v-model="columnForm.roleNumber"
                        :placeholder="$t('role.enterRoleCode')"
                        maxlength="20"
                        disabled
                        show-word-limit
                        @input="handleRoleNumberInput"
                      />
                    </div>
                  </el-form-item>
                </div>
              </div>

              <div class="detail-section">
                <!-- <div class="section-title">列权限：</div> -->
                <div class="section-value">
                  <el-form-item label="列权限">
                    <div class="checkbox-group">
                      <el-checkbox
                        v-model="columnExpand"
                        @change="handleCheckedTreeExpand($event, 'column')"
                        >{{ $t("role.expandCollapse") }}</el-checkbox
                      >
                      <el-checkbox
                        v-model="columnNodeAll"
                        @change="handleCheckedTreeNodeAll($event, 'column')"
                        >{{ $t("role.selectAll") }}</el-checkbox
                      >
                      <el-checkbox
                        v-model="columnForm.menuCheckStrictly"
                        @change="handleCheckedTreeConnect($event, 'column')"
                        >{{ $t("role.parentChildLinkage") }}</el-checkbox
                      >
                    </div>
                    <el-tree
                      class="tree-border"
                      :data="columnOptions"
                      show-checkbox
                      ref="columnRef"
                      node-key="id"
                      :check-strictly="!columnForm.menuCheckStrictly"
                      :empty-text="$t('role.loadingPleaseWait')"
                      :props="{ label: 'label', children: 'children' }"
                    ></el-tree>
                  </el-form-item>
                </div>
              </div>
            </el-form>
          </div>
        </div>
      </template>
    </GridLayout>

    <!-- 进度条 -->
    <ProgressBar ref="progressBar" />

    <!-- 数据权限对话框 -->
    <el-dialog
      :title="title"
      v-model="openDataScope"
      width="500px"
      append-to-body
      class="dark-dialog"
    >
      <el-form :model="dataScopeForm" label-width="80px">
        <el-form-item :label="$t('role.roleName')">
          <el-input v-model="dataScopeForm.roleName" :disabled="true" />
        </el-form-item>
        <el-form-item :label="$t('role.permissionChar')">
          <el-input v-model="dataScopeForm.roleKey" :disabled="true" />
        </el-form-item>
        <el-form-item :label="$t('role.permissionScope')">
          <el-select
            v-model="dataScopeForm.dataScope"
            @change="dataScopeSelectChange"
          >
            <el-option
              v-for="item in dataScopeOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item
          :label="$t('role.dataPermission')"
          v-show="dataScopeForm.dataScope == 2"
        >
          <div class="checkbox-group">
            <el-checkbox
              v-model="deptExpand"
              @change="handleCheckedTreeExpand($event, 'dept')"
              >{{ $t("role.expandCollapse") }}</el-checkbox
            >
            <el-checkbox
              v-model="deptNodeAll"
              @change="handleCheckedTreeNodeAll($event, 'dept')"
              >{{ $t("role.selectAll") }}</el-checkbox
            >
            <el-checkbox
              v-model="dataScopeForm.deptCheckStrictly"
              @change="handleCheckedTreeConnect($event, 'dept')"
              >{{ $t("role.parentChildLinkage") }}</el-checkbox
            >
          </div>
          <el-tree
            class="tree-border"
            :data="deptOptions"
            show-checkbox
            default-expand-all
            ref="deptRef"
            node-key="id"
            :check-strictly="!dataScopeForm.deptCheckStrictly"
            :empty-text="$t('role.loadingPleaseWait')"
            :props="{ label: 'label', children: 'children' }"
          ></el-tree>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitDataScope">{{
            $t("common.confirm")
          }}</el-button>
          <el-button @click="cancelDataScope">{{
            $t("common.cancel")
          }}</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from "vue";
import PageHeader from "@/components/PageHeader/index.vue";
import CustomTable from "@/components/CustomTable/index.vue";
import ProgressBar from "@/components/ProgressBar/index.vue";
import GridLayout from "@/components/GridLayout/index.vue";
import {
  listRole,
  delRole,
  addRole,
  updateRole,
  getDataSelectList,
  getDataTreeList,
  getColumTreeList,
  saveDataTreeList,
  saveColumTreeList,
} from "@/api/system/userRole";
import { ElMessage, ElMessageBox } from "element-plus";
import { onBeforeMount } from "vue";
import { treeselect } from "@/api/system/menu";
import { useRouter } from "vue-router";
import { branchOfficeList } from "@/api/system/company";
import { useI18n } from "vue-i18n";
const { t } = useI18n();

// 路由
const router = useRouter();

// 组件引用
const pageHeaderRef = ref(null);
const progressBar = ref(null);
const customTableRef = ref(null);
const editFormRef = ref(null);
const menuRef = ref(null);
const dataRef = ref(null);
const deptRef = ref(null);
const columnRef = ref(null);
const gridLayoutRef = ref(null);

// 数据状态
const tableData = ref([]);
const loading = ref(false);
const isAddMode = ref(false);
const showRightPanel = ref(false);
const showGridIcon = ref(true);
const roleDetail = ref(null);
const roleDetailLoading = ref(false);
const currentRoleId = ref(null);
const selectedRows = ref([]);
const currentRowIndex = ref(-1);
const isLoading = ref(false);
const hasMoreData = ref(true);
const menuExpand = ref(false); // 角色展开
const menuNodeAll = ref(false); // 角色全选
const dataExpand = ref(false); // 数据展开
const dataNodeAll = ref(false); // 数据全选
const columnExpand = ref(false); // 列展开
const columnNodeAll = ref(false); // 列全选
const deptExpand = ref(false);
const deptNodeAll = ref(false);
const openDataScope = ref(false);
const title = ref("");
const activeTab = ref("role");

// 表单数据
const editForm = ref({
  roleId: null,
  roleName: "",
  roleKey: "",
  roleNumber: "",
  roleSort: 0,
  status: "0",
  menuIds: [],
  columnMenuIds: [],
  deptIds: [],
  remark: "",
  companyId: "",
  menuCheckStrictly: true,
  deptCheckStrictly: true,
});

const dataScopeForm = ref({
  roleId: null,
  roleName: "",
  roleKey: "",
  dataScope: "",
  deptIds: [],
  deptCheckStrictly: true,
});

// 下拉选项
const statusOptions = ref([
  { label: t("common.normal"), value: "0" },
  { label: t("common.disabled"), value: "1" },
]);

const dataScopeOptions = ref([
  { label: t("role.allDataPermission"), value: "1" },
  { label: t("role.customDataPermission"), value: "2" },
  { label: t("role.departmentDataPermission"), value: "3" },
  { label: t("role.departmentAndSubDataPermission"), value: "4" },
  { label: t("role.personalDataPermission"), value: "5" },
]);

const menuOptions = ref([]);
const deptOptions = ref([]);

// 表单验证规则
const formRules = {
  roleName: [
    { required: true, message: t("role.roleNameRequired"), trigger: "blur" },
  ],
  roleKey: [
    {
      required: true,
      message: t("role.permissionCharRequired"),
      trigger: "blur",
    },
  ],
  roleNumber: [
    // {
    //   pattern: /^\d+$/,
    //   message: t("role.roleCodeDigitsOnly"),
    //   trigger: "blur",
    // },
  ],
};

// 表格列配置
const tableColumns = ref([
  {
    prop: "roleNumber",
    label: t("role.roleCode"),
    width: 120,
    editable: true,
    sortable: true,
    filterable: true,
    labelShow:false,
  },
  {
    prop: "roleName",
    label: t("role.roleName"),
    minWidth: 120,
    editable: true,
    sortable: true,
    filterable: true,
  },
  {
    prop: "roleKey",
    label: t("role.permissionChar"),
    minWidth: 120,
    editable: true,
    sortable: true,
    filterable: true,
  },
  {
    prop: "companyName",
    label: t("role.companyName"),
    width: 160,
    sortable: true,
    filterable: true,
  },
  { prop: "createTime", label: t("role.createTime"), minWidth: 150 },
  { prop: "remark", label: t("role.remark"), minWidth: 200, editable: true },
  { type: "action", label: t("common.operation"), width: 120, slot: "action" },
]);

// 分页参数
const pagination = ref({
  pageNum: 1,
  pageSize: 20,
  total: 0,
});

// 查询参数
const queryParams = ref({
  roleName: "",
  pageNum: 1,
  pageSize: 20,
});

const dataForm = ref({
  roleName: "",
  roleKey: "",
  roleNumber: "",
  menuCheckStrictly: true,
  roluCode: "",
  roleId: "",
  dataIds: [],
});

const columnOptions = ref([]); // 列权限 树形数据

const columnForm = ref({
  roleName: "",
  roleKey: "",
  roleNumber: "",
  menuCheckStrictly: true,
  roluCode: "",
  roleId: "",
  columnIds: [],
});

// 当前搜索文本
const currentSearchText = ref("");
// 生命周期钩子
onMounted(() => {
  getList();
  getBranchOfficeList();
  getDataList();
});

// 获取数据权限下拉框列表
const dataList = ref([]);
const getDataList = async () => {
  const res = await getDataSelectList();
  if (res.code == 200) {
    dataList.value = res.data;
  }
};

// 获取列权限树形数据
const getColumnTreeList = async () => {
  const data = {
    roleId: editForm.value.roleId,
    companyId: editForm.value.companyId,
  };
  const res = await getColumTreeList(data);
  if (res.code == 200) {
    columnOptions.value = res.data;
    // 设置菜单树选中状态
    nextTick(() => {
      console.log(
        "columnOptions.value:",
        columnRef.value,
        editForm.value.columnMenuIds
      );
      if (columnRef.value && editForm.value.columnMenuIds) {
        columnForm.value.menuCheckStrictly = false;
        nextTick(() => {
          columnRef.value.setCheckedKeys(editForm.value.columnMenuIds);
          nextTick(() => {
            dataForm.value.menuCheckStrictly = true;
          });
        });
      }
    });
  }
};

const companyOptions = ref([]);
// 获取分公司列表（用于下拉选择）
const getBranchOfficeList = async () => {
  try {
    progressBar.value?.start();

    const params = {
      pageNum: 1,
      pageSize: 100,
    };

    const res = await branchOfficeList(params);

    if (res && res.code === 200) {
      companyOptions.value = res.rows || [];
      console.log("获取分公司选项成功:", companyOptions.value);
    } else {
      console.error("获取分公司选项失败:", res.msg || "未知错误");
      companyOptions.value = [];
    }
  } catch (error) {
    console.error("获取分公司选项异常:", error);
    companyOptions.value = [];
  } finally {
    progressBar.value?.complete();
  }
};
// 获取角色列表
const getList = async () => {
  try {
    // loading.value = true
    progressBar.value?.start();

    const res = await listRole(queryParams.value);

    if (res.code === 200) {
      tableData.value = res.rows;
      pagination.value.total = res.total;
    }
  } catch (error) {
    console.error("获取角色列表失败:", error);
  } finally {
    // loading.value = false
    progressBar.value?.complete();
  }
};

let menuTreeRequestId = 0;

// 获取菜单树。后发起的请求返回时，丢弃更早的结果，避免串到别的角色上。
const getMenuTreeselect = async (id) => {
  const requestId = ++menuTreeRequestId;
  const res = await treeselect({
    companyId: id,
  });
  if (requestId !== menuTreeRequestId) return false;
  menuOptions.value = Array.isArray(res.data) ? res.data : [];
  await nextTick();
  return true;
};

const collectMenuNodeIds = (nodes, idMap = new Map()) => {
  if (!Array.isArray(nodes)) return idMap;
  nodes.forEach((node) => {
    if (node && node.id !== undefined && node.id !== null) {
      idMap.set(String(node.id), node.id);
    }
    if (Array.isArray(node?.children) && node.children.length) {
      collectMenuNodeIds(node.children, idMap);
    }
  });
  return idMap;
};

// 只勾 menuIds 里的节点。第三个参数 false 表示不向下连选，半选父节点不会把子菜单全部勾上。
const applyMenuCheckedKeys = (menuIds) => {
  const idMap = collectMenuNodeIds(menuOptions.value);
  const keys = (Array.isArray(menuIds) ? menuIds : [])
    .map((id) => idMap.get(String(id)))
    .filter((id) => id !== undefined);

  nextTick(() => {
    if (!menuRef.value) return;
    menuRef.value.setCheckedKeys([]);
    keys.forEach((id) => {
      menuRef.value.setChecked(id, true, false);
    });
  });
};

// 处理搜索
const handleSearch = (value) => {
  currentSearchText.value = value || "";
  queryParams.value.roleName = currentSearchText.value; // Assign to roleName
  queryParams.value.pageNum = 1; // Reset page number
  hasMoreData.value = true;
  getList();
};

// 处理清空
const handleClear = () => {
  currentSearchText.value = "";
  queryParams.value.pageNum = 1;
  queryParams.value.roleName = ""; // Ensure text search criteria is cleared
  hasMoreData.value = true;
  getList();
};

// 处理图标点击
const handleIconClick = (icon) => {
  if (icon === "add") {
    handleAdd();
  } else if (icon === "delete") {
    handleDelete();
  } else if (icon === "refresh") {
    handleRefresh();
  } else if (icon === "file") {
    // 处理保存操作（编辑或新增）
    saveRole();
  }
};
// 原始未排序数据，用于保存API返回的原始数据
const originalTableData = ref([]);

// 全局样式注入
// const injectGlobalStyle = () => {
//   const styleEl = document.createElement("style");
//   styleEl.innerHTML = `
//     /* 弹框样式 */
//     .el-overlay-dialog .dark-dialog.el-dialog {
//       background-color: #272F38 !important;
//       border-radius: 8px !important;
//       overflow: hidden !important;
//     }
//     .el-overlay-dialog .dark-dialog .el-dialog__header {
//       background-color: #3F444D !important;
//       border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
//       padding: 15px 20px !important;
//       margin: 0 !important;
//     }
//     .el-overlay-dialog .dark-dialog .el-dialog__title {
//       color: #F4F4F4 !important;
//       font-size: 18px !important;
//       font-weight: 500 !important;
//     }
//     .el-overlay-dialog .dark-dialog .el-dialog__body {
//       background-color: #272F38 !important;
//       color: #F4F4F4 !important;
//       padding: 30px 20px !important;
//     }
//     .el-overlay-dialog .dark-dialog .el-dialog__footer {
//       background-color: #272F38 !important;
//       padding: 0 20px 20px !important;
//     }

//     /* 下拉选择框样式 */
//     .el-overlay-dialog .dark-dialog .el-select {
//       width: 100% !important;
//     }
//     .el-overlay-dialog .dark-dialog .el-select .el-input__wrapper {
//       background-color: #CCD4DB !important;
//       border: none !important;
//       border-radius: 8px !important;
//       box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
//                   2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset !important;
//       padding: 0 12px !important;
//     }
//   `;
//   document.head.appendChild(styleEl);
//   return styleEl;
// };

// let styleElement = null;

// onBeforeMount(() => {
//   styleElement = injectGlobalStyle();
// });

// 新增角色
const handleAdd = () => {
  isAddMode.value = true;

  // 打开右侧面板 - 使用GridLayout的toggleRightPanel方法
  if (!showRightPanel.value && gridLayoutRef.value) {
    console.log("新增模式：调用GridLayout的toggleRightPanel方法显示右侧面板");
    gridLayoutRef.value.toggleRightPanel();
  }

  editForm.value = {
    roleId: null,
    roleName: "",
    roleKey: "",
    roleNumber: "",
    roleSort: 0,
    status: "0",
    menuIds: [],
    deptIds: [],
    remark: "",
    menuCheckStrictly: true,
    deptCheckStrictly: true,
    companyId: "",
  };

  roleDetail.value = {};
  currentRowIndex.value = -1;
  currentRoleId.value = null;

  if (customTableRef.value) {
    customTableRef.value.clearSelection();
  }

  nextTick(() => {
    if (menuRef.value) {
      menuRef.value.setCheckedKeys([]);
    }
  });
};

// 在 handleDataChange 中初始化权限数据
const initPermissionData = () => {
  // 为没有设置权限的节点设置默认权限
  const setDefaultPermission = (nodes) => {
    if (nodes && nodes.length > 0) {
      nodes.forEach((node) => {
        // 只对还没有设置权限的节点设置默认值为空
        if (node.ruleType === undefined || node.ruleType === null) {
          node.ruleType = null; // 默认为空
        }
        if (node.children) {
          setDefaultPermission(node.children);
        }
      });
    }
  };
  setDefaultPermission(dataOptions.value);
};

const dataOptions = ref([]);

const getDataTree = async () => {
  const data = {
    roleId: dataForm.value.roleId,
    companyId: editForm.value.companyId,
  };
  const res = await getDataTreeList(data);
  if (res.code == 200) {
    dataOptions.value = res.data;
    initPermissionData();

    // 设置菜单树选中状态
    nextTick(() => {
      if (dataRef.value && editForm.value.menuIds) {
        dataForm.value.menuCheckStrictly = false;
        nextTick(() => {
          dataRef.value.setCheckedKeys(editForm.value.menuIds);
          nextTick(() => {
            dataForm.value.menuCheckStrictly = true;
          });
        });
      }
    });
  }
};
const handleDataChange = async () => {
  if (dataForm.value.roluCode == "R00006") {
    getDataTree();
  }
};
// 删除角色
const handleDelete = async () => {
  // 检查是否有选中的行
  if (selectedRows.value.length === 0) {
    ElMessage.warning(t("role.invalidSelectedRoleIds"));
    return;
  }

  // 获取选中行的roleId数组
  const roleIds = selectedRows.value.map((row) => row.roleId);
  console.log("选中的角色ID:", roleIds);

  // 检查roleIds是否有效
  if (roleIds.length === 0) {
    ElMessage.error(t("role.invalidSelectedRoleIds"));
    return;
  }

  try {
    // 添加确认对话框
    // await ElMessageBox.confirm(
    //   `确认删除已选中的${roleIds.length}个角色吗？`,
    //   '提示',
    //   {
    //     confirmButtonText: '确定',
    //     cancelButtonText: '取消',
    //     type: 'warning',
    //   }
    // );

    progressBar.value?.start();

    // 调用角色删除接口，传递roleIds数组
    const res = await delRole({ roleIds: roleIds });

    if (res && res.code === 200) {
      ElMessage.success(res.data);

      // 重置选中状态
      selectedRows.value = [];
      currentRowIndex.value = -1;
      currentRoleId.value = null;
      roleDetail.value = null;

      // 重置表格组件的选中状态
      if (customTableRef.value) {
        customTableRef.value.clearSelection();
      }

      // 关闭右侧面板
      // showRightPanel.value = false;

      // 刷新列表
      getList();
    } else {
      ElMessage.error(res?.msg || t("common.deleteFailed"));
    }
  } catch (error) {
    console.error("删除异常:", error);
    // 如果是用户取消操作，不显示错误消息
    if (error !== "cancel") {
      // ElMessage.error('删除失败，请重试');
    }
  } finally {
    progressBar.value?.complete();
  }
};

// 刷新
const handleRefresh = () => {
  currentSearchText.value = "";
  queryParams.value = {
    roleName: "",
    pageNum: 1,
    pageSize: 20,
  };

  hasMoreData.value = true;
  currentRowIndex.value = -1;
  currentRoleId.value = null;
  roleDetail.value = null;

  if (customTableRef.value) {
    customTableRef.value.clearSelection();
  }

  // 关闭右侧面板
  if (showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }

  isAddMode.value = false;
  getList();
};
// const handleRowClick = (row, rowIndex) => {
//   isAddMode.value = false;
//   currentRowIndex.value = rowIndex;
//   currentRoleId.value = row.roleId;

//   // 使用深拷贝确保数据独立性
//   roleDetail.value = JSON.parse(JSON.stringify(row));
//   editForm.value = {
//     ...JSON.parse(JSON.stringify(row)), // 深拷贝 row
//     menuCheckStrictly: true, // 始终默认开启父子联动
//   };

//   // 设置菜单树选中状态
//   nextTick(() => {
//     if (menuRef.value && row.menuIds) {
//       // 临时禁用父子联动，确保只有menuIds中的菜单项被选中
//       editForm.value.menuCheckStrictly = false;
//       // 等待DOM更新
//       nextTick(() => {
//         // 设置选中状态
//         menuRef.value.setCheckedKeys(row.menuIds);
//         // 恢复父子联动设置
//         nextTick(() => {
//           editForm.value.menuCheckStrictly = true;
//         });
//       });
//     }
//   });

//   // 如果右侧面板未显示，则显示它
//   if (!showRightPanel.value && gridLayoutRef.value) {
//     console.log("调用GridLayout的toggleRightPanel方法显示右侧面板");
//     gridLayoutRef.value.toggleRightPanel();
//   }
// };

// 修改 handleTreeCheck 方法，处理选中/取消父节点时子节点的行为
const handleTreeCheck = (currentData, checkedInfo) => {
  // currentData 是当前节点的数据
  // checkedInfo 包含 checkedNodes 和 checkedKeys 等信息
  const checkedKeys = checkedInfo.checkedKeys || dataRef.value.getCheckedKeys();

  // 判断是选中还是取消选中
  const isChecked = checkedKeys.includes(currentData.id);

  // 查找当前节点是否是父节点（是否有子节点）
  const isParentNode = currentData.children && currentData.children.length > 0;

  console.log("44444444444", currentData, currentData.ruleType);
  if (isParentNode) {
    if (isChecked) {
      // 选中父节点时，设置所有子节点为可写并选中
      const children = getAllChildren(currentData);
      children.forEach((child) => {
        // 设置子节点权限为可写
        if (!child.ruleType) {
          child.ruleType = 1;
          // 确保第一次点击单选按钮能正常工作
          nextTick(() => {
            handlePermissionChange(child, { childNodes: [] }, 1);
          });
        }

        // 选中子节点
        nextTick(() => {
          dataRef.value.setChecked(child.id, true, false);
        });
      });
      currentData.ruleType = 1;

      // 确保第一次点击单选按钮能正常工作
      nextTick(() => {
        handlePermissionChange(
          currentData,
          { childNodes: currentData.children },
          null
        );
      });
    } else {
      // 取消父节点时，取消所有子节点选中状态，并重置权限值为空
      const children = getAllChildren(currentData);
      children.forEach((child) => {
        // 重置子节点权限为默认值（空）
        child.ruleType = null;
        nextTick(() => {
          handlePermissionChange(
            currentData,
            { childNodes: currentData.children },
            null
          );
        });
        // 取消子节点选中
        nextTick(() => {
          dataRef.value.setChecked(child.id, false, false);
        });
      });

      // 重置父节点自身的权限值为空
      currentData.ruleType = null;
    }
  } else {
    // 如果是子节点，只处理当前节点的权限值
    if (isChecked) {
      // 选中子节点时，如果还没有权限值，则设置为可写
      if (!currentData.ruleType) {
        currentData.ruleType = 1;
        nextTick(() => {
          handlePermissionChange(currentData, { childNodes: [] }, 1);
        });
      }
    } else {
      // 取消选中子节点时，重置权限值为空
      currentData.ruleType = null;
      nextTick(() => {
        handlePermissionChange(currentData, { childNodes: [] }, null);
      });
    }
  }

  // 强制更新树的显示以确保权限值正确显示
  nextTick(() => {
    dataRef.value.setCheckedKeys(checkedKeys);
  });
  // 如果右侧面板未显示，则显示它
  if (!showRightPanel.value && gridLayoutRef.value) {
    console.log("调用GridLayout的toggleRightPanel方法显示右侧面板");
    gridLayoutRef.value.toggleRightPanel();
  }
};

// 获取所有选中的节点数据（包含权限信息）
const getCheckedDataWithPermission = () => {
  const checkedNodes = dataRef.value.getCheckedNodes();
  return checkedNodes.map((node) => ({
    menuId: node.id,
    menuName: node.label,
    ruleType: node.ruleType, // 默认为空
  }));
};

// 获取列所有选中的节点数据（包含权限信息）
const getCheckedColumnPermission = () => {
  const checkedNodes = columnRef.value.getCheckedNodes();
  return checkedNodes.map((node) => ({
    columnMenuId: node.id,
    columnCode: node.columnCode,
    treeType: node.treeType, // 默认为空
    tableName: node.tableName,
    menuName: node.label,
    billName: node.billName,
  }));
};

// 设置子节点权限类型和选中状态
const setChildrenRuleType = (children, ruleType, setChecked = false) => {
  children.forEach((child) => {
    // 设置子节点权限类型与父节点一致
    child.ruleType = ruleType;

    // 如果需要设置选中状态
    if (setChecked && dataRef.value) {
      dataRef.value.setChecked(child.id, true, false);
    }

    // 递归处理更深层的子节点
    if (child.children && child.children.length > 0) {
      setChildrenRuleType(child.children, ruleType, setChecked);
    }
  });
};

// 修改 handlePermissionChange 方法，处理权限类型变更
const handlePermissionChange = (data, node, ruleType) => {
  console.log("fffffff");
  data.ruleType = ruleType;
  // 如果是父节点，同步所有子节点的权限类型
  if (node.childNodes && node.childNodes.length > 0) {
    const children = getAllChildren(data);
    children.forEach((child) => {
      child.ruleType = ruleType;
    });

    // 强制更新树的显示
    nextTick(() => {
      dataRef.value.setCheckedKeys(dataRef.value.getCheckedKeys());
    });
  }
  // 子节点变更不影响父节点（这是默认行为，无需特殊处理）
};

// 递归获取所有子节点（保持不变，但确保正确性）
const getAllChildren = (data) => {
  const children = [];

  function traverse(node) {
    if (node.children && node.children.length > 0) {
      node.children.forEach((child) => {
        children.push(child);
        traverse(child);
      });
    }
  }

  traverse(data);
  return children;
};

const handleCompanyChange = async () => {
  const loaded = await getMenuTreeselect(editForm.value.companyId);
  if (loaded) {
    applyMenuCheckedKeys(editForm.value.menuIds);
  }
};

// 修改handleRowClick方法，初始化权限数据
const handleRowClick = async (row, rowIndex) => {
  isAddMode.value = false;
  currentRowIndex.value = rowIndex;
  currentRoleId.value = row.roleId;

  // 使用深拷贝确保数据独立性
  roleDetail.value = JSON.parse(JSON.stringify(row));
  editForm.value = {
    ...JSON.parse(JSON.stringify(row)),
    menuCheckStrictly: true,
  };
  // 数据权限进行赋值
  dataForm.value.roleId = row.roleId;
  dataForm.value.roleName = row.roleName;
  dataForm.value.roleKey = row.roleKey;
  dataForm.value.roleNumber = row.roleNumber;
  dataForm.value.companyId = row.companyId;
  dataForm.value.menuCheckStrictly = true;

  // 列权限进行赋值
  columnForm.value.roleId = row.roleId;
  columnForm.value.roleName = row.roleName;
  columnForm.value.roleKey = row.roleKey;
  columnForm.value.roleNumber = row.roleNumber;
  columnForm.value.menuCheckStrictly = true;
  if (dataForm.value.roluCode == "R00006") {
    getDataTree();
  }

  getColumnTreeList();

  if (!showRightPanel.value && gridLayoutRef.value) {
    gridLayoutRef.value.toggleRightPanel();
  }

  const loaded = await getMenuTreeselect(row.companyId);
  if (loaded && currentRoleId.value === row.roleId) {
    applyMenuCheckedKeys(row.menuIds);
  }
};

// 保存角色
const saveRole = async () => {
  try {
    if (activeTab.value === "role") {
      // 确保表单引用存在
      if (!editFormRef.value) {
        throw new Error("表单引用未初始化");
      }

      await editFormRef.value.validate();

      progressBar.value?.start();

      // 获取完全选中的节点和半选中的节点
      const checkedKeys = menuRef.value?.getCheckedKeys() || [];
      const halfCheckedKeys = menuRef.value?.getHalfCheckedKeys() || [];

      // 合并两种节点ID
      editForm.value.menuIds = [...checkedKeys];

      // 将半选中节点添加到选中节点数组中
      editForm.value.menuIds.push(...halfCheckedKeys);

      let res;
      if (isAddMode.value) {
        res = await addRole(editForm.value);
      } else {
        res = await updateRole(editForm.value);
      }

      if (res.code === 200) {
        ElMessage.success("保存成功");
        getList();

        // 使用GridLayout组件的方法关闭右侧面板
        // if (showRightPanel.value && gridLayoutRef.value) {
        //   gridLayoutRef.value.toggleRightPanel()
        // }

        // 重置相关状态
        isAddMode.value = false;
        currentRowIndex.value = -1;
        currentRoleId.value = null;
        roleDetail.value = null;

        if (customTableRef.value) {
          customTableRef.value.clearSelection();
        }
      }
    } else if (activeTab.value === "data") {
      // 数据权限保存逻辑
      if (dataRef.value) {
        // 获取选中的节点和权限信息
        const permissionData = getCheckedDataWithPermission();

        // 获取选中节点的ID列表
        const checkedKeys = dataRef.value.getCheckedKeys();

        // 构造要发送到后端的数据结构
        const dataPermissionData = {
          roleId: dataForm.value.roleId,
          companyId: dataForm.value.companyId,
          roluCode: dataForm.value.roluCode,
          // dataPermissions: permissionData, // 包含权限类型信息
          // dataIds: checkedKeys, // 选中的节点ID列表
        };

        if (dataForm.value.roluCode == "R00006") {
          dataPermissionData.menuList = permissionData;
        }

        // 调用保存数据权限的API（需要根据实际API调整）
        const res = await saveDataTreeList(dataPermissionData);

        // 处理保存结果
        if (res.code === 200) {
          ElMessage.success("数据权限保存成功");
          getList();
        } else {
          ElMessage.error(res.msg || "数据权限保存失败");
        }

        console.log("数据权限数据:", dataPermissionData);
        // ElMessage.success("数据权限保存成功");
      }
    } else if (activeTab.value === "column") {
      if (columnRef.value) {
        const permissionData = getCheckedColumnPermission();
        // 构造要发送到后端的数据结构
        const dataPermissionData = {
          roleId: editForm.value.roleId,
          companyId: editForm.value.companyId,
          menuList: permissionData.filter((ele) => ele.treeType == 1),
          // dataPermissions: permissionData, // 包含权限类型信息
          // dataIds: checkedKeys, // 选中的节点ID列表
        };
        // 调用保存数据权限的API（需要根据实际API调整）
        const res = await saveColumTreeList(dataPermissionData);
        // 处理保存结果
        if (res.code === 200) {
          ElMessage.success("列权限保存成功");
          getList();
        } else {
          ElMessage.error(res.msg || "列权限保存失败");
        }
      }
    }
  } catch (error) {
    console.error("保存失败:", error);
    if (error.message !== "表单引用未初始化") {
    }
  } finally {
    progressBar.value?.complete();
  }
};

const changeActiveTab = (tabName) => {
  activeTab.value = tabName;
  // 当切换tab时，根据当前角色详情设置树形结构的勾选状态
  if (roleDetail.value && currentRoleId.value) {
    nextTick(() => {
      if (tabName === "role" && editForm.value.menuIds) {
        applyMenuCheckedKeys(editForm.value.menuIds);
      } else if (
        tabName === "data" &&
        dataRef.value &&
        editForm.value.menuIds
      ) {
        // 设置数据权限tab的树形勾选状态
        dataForm.value.menuCheckStrictly = false;
        nextTick(() => {
          dataRef.value.setCheckedKeys(editForm.value.menuIds);
          nextTick(() => {
            dataForm.value.menuCheckStrictly = true;
          });
        });
      } else if (
        tabName === "column" &&
        columnRef.value &&
        editForm.value.columnMenuIds
      ) {
        console.log("columnRef.value11111111:", columnRef.value);
        // 设置列权限tab的树形勾选状态
        columnForm.value.menuCheckStrictly = false;
        nextTick(() => {
          columnRef.value.setCheckedKeys(editForm.value.columnMenuIds);
          nextTick(() => {
            columnForm.value.menuCheckStrictly = true;
          });
        });
      }
    });
  }
};
// 处理面板切换事件
const handlePanelToggle = (isOpen) => {
  showRightPanel.value = isOpen;

  // 如果关闭右侧面板，重置新增模式
  if (!isOpen) {
    isAddMode.value = false;
  }

  // 如果打开右侧面板且不是新增模式，才加载数据
  if (isOpen && !isAddMode.value) {
    if (currentRoleId.value) {
      // 如果已经有选中的角色ID，设置相应的表单数据
      if (roleDetail.value) {
        editForm.value = {
          ...JSON.parse(JSON.stringify(roleDetail.value)),
          menuCheckStrictly: true,
        };

        applyMenuCheckedKeys(roleDetail.value.menuIds);
      }
    } else if (tableData.value.length > 0) {
      // 如果没有选中行但有数据，默认选中当前显示的第一行
      const firstRow = tableData.value[0];
      if (firstRow && firstRow.roleId) {
        currentRowIndex.value = 0;
        currentRoleId.value = firstRow.roleId;

        // 使用深拷贝确保数据独立性
        roleDetail.value = JSON.parse(JSON.stringify(firstRow));
        editForm.value = {
          ...JSON.parse(JSON.stringify(firstRow)),
          menuCheckStrictly: true,
        };

        applyMenuCheckedKeys(firstRow.menuIds);
      }
    }
  }
};
// 处理表格选择变化
const handleSelectionChange = (selection) => {
  console.log("选中行:", selection);
  selectedRows.value = selection;
};

// 处理表格列顺序变化
const handleColumnChange = (newColumns) => {
  console.log("列顺序变化:", newColumns);
  // 更新表格列配置
  tableColumns.value = newColumns;
};

// 处理分页变化
const handleSizeChange = (size) => {
  progressBar.value?.start();
  queryParams.value.pageSize = size;
};

const handleCurrentChange = (page) => {
  progressBar.value?.start();
  queryParams.value.pageNum = page;
};
// 处理菜单树展开/折叠
const handleCheckedTreeExpand = (value, type) => {
  if (type === "menu") {
    const treeList = menuOptions.value;
    for (let i = 0; i < treeList.length; i++) {
      menuRef.value.store.nodesMap[treeList[i].id].expanded = value;
    }
  } else if (type === "dept") {
    const treeList = deptOptions.value;
    for (let i = 0; i < treeList.length; i++) {
      deptRef.value.store.nodesMap[treeList[i].id].expanded = value;
    }
  } else if (type === "data") {
    const treeList = dataOptions.value;
    for (let i = 0; i < treeList.length; i++) {
      dataRef.value.store.nodesMap[treeList[i].id].expanded = value;
    }
  } else if (type === "column") {
    const treeList = columnOptions.value;
    for (let i = 0; i < treeList.length; i++) {
      columnRef.value.store.nodesMap[treeList[i].id].expanded = value;
    }
  }
};

// 处理菜单树全选/全不选
const handleCheckedTreeNodeAll = (value, type) => {
  if (type === "menu") {
    menuRef.value.setCheckedNodes(value ? menuOptions.value : []);
  } else if (type === "dept") {
    deptRef.value.setCheckedNodes(value ? deptOptions.value : []);
  } else if (type === "data") {
    // dataRef.value.setCheckedNodes(value ? dataOptions.value : []);
    if (value) {
      // 全选时，选中所有节点并设置为可写
      dataRef.value.setCheckedNodes(dataOptions.value);

      // 遍历所有节点，设置权限为可写
      const setAllNodesWritable = (nodes) => {
        if (nodes && nodes.length > 0) {
          nodes.forEach((node) => {
            if (!node.ruleType) {
              node.ruleType = "1"; // 设置为可写
            }
            if (node.children && node.children.length > 0) {
              setAllNodesWritable(node.children);
            }
          });
        }
      };

      setAllNodesWritable(dataOptions.value);

      // 强制更新树的显示
      nextTick(() => {
        const checkedKeys = dataRef.value.getCheckedKeys();
        dataRef.value.setCheckedKeys(checkedKeys);
      });
    } else {
      // 取消全选时，取消所有节点选中状态并重置权限为空
      dataRef.value.setCheckedNodes([]);

      // 遍历所有节点，重置权限为空
      const resetAllNodesPermission = (nodes) => {
        if (nodes && nodes.length > 0) {
          nodes.forEach((node) => {
            node.ruleType = null; // 重置为空
            if (node.children && node.children.length > 0) {
              resetAllNodesPermission(node.children);
            }
          });
        }
      };

      resetAllNodesPermission(dataOptions.value);

      // 强制更新树的显示
      nextTick(() => {
        dataRef.value.setCheckedKeys([]);
      });
    }
  } else if (type === "column") {
  }
};

// 处理菜单树父子联动
const handleCheckedTreeConnect = (value, type) => {
  if (type === "menu") {
    editForm.value.menuCheckStrictly = !!value;
  } else if (type === "dept") {
    dataScopeForm.value.deptCheckStrictly = !!value;
  } else if (type === "data") {
    dataForm.value.menuCheckStrictly = !!value;
  } else if (type === "column") {
  }
};

// 处理排序变化 - 前端排序实现
const handleSortChange = (sortInfo) => {
  console.log("排序变化:", sortInfo);
  const { prop, order } = sortInfo;

  if (!originalTableData.value.length) {
    return;
  }

  if (!prop || !order) {
    // 如果没有排序列或排序方向，恢复原始数据顺序
    tableData.value = [...originalTableData.value];
    return;
  }

  // 创建数据副本进行排序
  const sortedData = [...originalTableData.value];

  // 根据属性和顺序排序数据
  sortedData.sort((a, b) => {
    let valueA = a[prop];
    let valueB = b[prop];

    // 处理可能的空值
    valueA = valueA === null || valueA === undefined ? "" : valueA;
    valueB = valueB === null || valueB === undefined ? "" : valueB;

    // 字符串类型的比较
    if (typeof valueA === "string" && typeof valueB === "string") {
      if (order === "ascending") {
        return valueA.localeCompare(valueB);
      }
      return valueB.localeCompare(valueA);
    }
    // 数字类型的比较
    else if (typeof valueA === "number" && typeof valueB === "number") {
      if (order === "ascending") {
        return valueA - valueB;
      }
      return valueB - valueA;
    }
    // 日期类型的比较
    else if (prop.includes("Time") || prop.includes("Date")) {
      const dateA = valueA ? new Date(valueA).getTime() : 0;
      const dateB = valueB ? new Date(valueB).getTime() : 0;

      if (order === "ascending") {
        return dateA - dateB;
      }
      return dateB - dateA;
    }
    // 默认比较
    else {
      if (order === "ascending") {
        return valueA > valueB ? 1 : -1;
      }
      return valueA < valueB ? 1 : -1;
    }
  });

  // 更新排序后的数据
  tableData.value = sortedData;
};

// 处理表格滚动
const handleTableScroll = (event) => {
  const { scrollTop, scrollHeight, clientHeight } = event.target;

  // 当滚动到底部或接近底部时
  if (scrollTop + clientHeight >= scrollHeight - 30) {
    // 如果还有更多数据且不在加载中，则加载更多
    if (hasMoreData.value && !isLoading.value) {
      console.log("加载更多数据...");
    }
  }
};

// 处理角色编码输入，确保只能输入数字
const handleRoleNumberInput = (value) => {
  // 如果输入的不是数字，则替换为空
  editForm.value.roleNumber = value.replace(/\D/g, "");
};

// 处理单元格编辑更新
const handleCellUpdate = async (updateData) => {
  // 获取更新数据
  const { row, prop, newValue } = updateData;

  // 先更新本地数据
  row[prop] = newValue;

  // 如果是可编辑字段，直接调用保存API
  if (
    prop === "roleName" ||
    prop === "roleKey" ||
    prop === "roleNumber" ||
    prop === "remark"
  ) {
    try {
      // 显示进度条
      progressBar.value?.start();

      // 创建完整的更新对象，包含所有必要字段
      const updateRoleData = {
        roleId: row.roleId,
        roleName: row.roleName,
        roleKey: row.roleKey,
        roleNumber: row.roleNumber || "",
        roleSort: row.roleSort || 0,
        status: row.status || "0",
        remark: row.remark || "",
        menuIds: row.menuIds || [],
      };

      console.log("准备更新角色:", updateRoleData);

      // 调用更新API
      const res = await updateRole(updateRoleData);

      if (res.code === 200) {
        ElMessage.success("更新成功");

        // 更新本地表格数据
        const index = tableData.value.findIndex(
          (item) => item.roleId === row.roleId
        );
        if (index !== -1) {
          tableData.value[index][prop] = newValue;
        }

        // 如果当前正在查看该角色的详情，刷新详情
        if (currentRoleId.value === row.roleId) {
          // 更新编辑表单中的数据
          editForm.value[prop] = newValue;
        }

        // 关闭右侧面板
        if (showRightPanel.value && gridLayoutRef.value) {
          gridLayoutRef.value.toggleRightPanel();
        }

        // 可选：完全刷新列表（一般不需要，因为已经更新了本地数据）
        // getList();
      } else {
        ElMessage.error(res.msg || "更新失败");

        // 更新失败时恢复原值（可选）
        // const index = tableData.value.findIndex(item => item.roleId === row.roleId);
        // if (index !== -1) {
        //   tableData.value[index][prop] = updateData.oldValue;
        // }
      }
    } catch (error) {
      console.error("表格编辑更新失败:", error);
      ElMessage.error("更新失败，请重试");
    } finally {
      progressBar.value?.complete();
    }
  } else if (prop === "menuIds") {
    // 如果是菜单权限字段的特殊处理
    try {
      progressBar.value?.start();

      // 获取当前半选中节点
      const halfCheckedKeys = menuRef.value?.getHalfCheckedKeys() || [];

      // 创建更新对象
      const updateRoleData = {
        roleId: row.roleId,
        menuIds: [...newValue, ...halfCheckedKeys],
      };

      console.log("准备更新角色菜单权限:", updateRoleData);

      // 调用更新API
      const res = await updateRole(updateRoleData);

      if (res.code === 200) {
        ElMessage.success("菜单权限更新成功");

        // 关闭右侧面板
        if (showRightPanel.value && gridLayoutRef.value) {
          gridLayoutRef.value.toggleRightPanel();
        }
      } else {
        ElMessage.error(res.msg || "菜单权限更新失败");
      }
    } catch (error) {
      console.error("菜单权限更新失败:", error);
      ElMessage.error("更新失败，请重试");
    } finally {
      progressBar.value?.complete();
    }
  }
};

// 处理分配用户
const handleAssignUser = (row) => {
  // 跳转到分配用户页面，使用正确的路由路径
  router.push({
    path: `/system/role-auther/user/${row.roleId}`,
  });
};
</script>

<style lang="scss" scoped>
.department-container {
  padding: 10px;
  background-color: #272f38;
  border-radius: 8px;
  height: calc(100vh - 123px); /* 调整为视口高度减去外部padding */
  box-sizing: border-box;
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin: 0;

  /* 确保整个应用容器也有正确的高度 */
  :deep(#app) {
    height: 100vh;
    overflow: hidden;
  }

  /* 添加以确保内容区域充满容器 */
  :deep(.grid-layout-container) {
    width: 100%;
    height: 100%;
  }

  /* 左侧面板内部样式 */
  :deep(.left-panel) {
    display: flex;
    flex-direction: column;
    overflow: hidden;

    /* 页眉容器，用于放置PageHeader和栅栏图标 */
    .header-container {
      position: relative;
      display: flex;
      align-items: center;
      width: 100%;
      flex-shrink: 0; /* 防止头部被压缩 */
    }

    /* 表格容器 */
    .table-container {
      flex: 1;
      overflow: auto; /* 修改为auto允许滚动 */
      position: relative;
      min-height: 0; /* 确保flex子项可以缩小 */

      /* 隐藏滚动条但保留滚动功能 */
      scrollbar-width: none; /* Firefox */
      -ms-overflow-style: none; /* IE/Edge */
      &::-webkit-scrollbar {
        display: none; /* Chrome/Safari/Opera */
      }

      /* 底部加载中状态 */
      .loading-more {
        padding: 15px 0;
        text-align: center;
        color: rgba(255, 255, 255, 0.7);
        font-size: 14px;
        background-color: transparent;
        position: sticky;
        bottom: 0;
        left: 0;
        right: 0;
        display: flex;
        align-items: center;
        justify-content: center;

        .loading-icon {
          display: inline-block;
          width: 16px;
          height: 16px;
          margin-right: 8px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: #febf3b;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      }
    }
  }

  /* 右侧面板内部样式 */
  :deep(.right-panel) {
    background: #272f38;
    border-radius: 8px;
    box-shadow: -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
      2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
      -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
    padding: 10px;

    .panel-title {
      display: flex;
      width: 100px;
      height: 35px;
      padding: 10px 16px;
      justify-content: center;
      align-items: center;
      border-radius: 8px;
      // background: #469cd5;
      // box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
      //   -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
      //   2px 2px 4px 0px rgba(0, 0, 0, 0.75);
      background-color: #3f444d;
      color: #ffffff;
      box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
        -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
        2px 2px 4px 0px rgba(0, 0, 0, 0.75);

      // color: #272f38;
      margin: 0 0 6px 0;
      font-size: 14px;
      list-style: 35px;
    }
    .active {
      background: #469cd5 !important;
      color: #272f38 !important;
    }

    .right-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      border-radius: 10px;
      background: #3f444d;
      box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
        4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
        -4px -4px 10px 0px rgba(59, 68, 81, 0.5),
        6px 6px 10px 0px rgba(0, 0, 0, 0.5);
      padding: 15px;
      overflow: hidden;
      height: calc(100% - 45px); /* 减去标题高度 */
      max-height: calc(100% - 45px);
      position: relative;

      .info-placeholder {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        color: rgba(255, 255, 255, 0.5);
        font-size: 14px;
        text-align: center;
        padding: 20px;
        background-color: rgba(0, 0, 0, 0.1);
        border-radius: 8px;
        overflow: auto;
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

        .loading-indicator {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255, 255, 255, 0.7);
        }

        .detail-content {
          padding: 10px;
          overflow-y: auto; /* 添加垂直滚动 */
          scrollbar-width: none; /* Firefox */
          -ms-overflow-style: none; /* IE/Edge */
          max-height: 100%; /* 限制最大高度 */
          height: auto; /* 自动高度 */

          &::-webkit-scrollbar {
            display: none; /* Chrome/Safari/Opera */
          }

          .detail-section {
            // margin-bottom: 20px;
            display: flex;
            flex-direction: column;

            .section-title {
              color: rgba(255, 255, 255, 0.8);
              font-size: 16px;
              font-weight: 500;
              // margin-bottom: 8px;
              display: block;
              width: 100%;
              border-bottom: 1px solid rgba(255, 255, 255, 0.1);
              // padding-bottom: 4px;
            }

            .section-value {
              color: #f4f4f4;
              font-size: 14px;
              border-radius: 4px;
              // padding: 8px 10px;
              min-height: 36px;
              word-break: break-all;

              /* 添加新的输入包装样式 */
              .input-wrapper {
                display: flex;
                padding: 4px !important;
                flex-direction: column;
                justify-content: center;
                align-items: stretch; /* 确保子元素填充宽度 */
                border-radius: 8px !important;
                background: #272f38 !important;
                box-shadow: 4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
                  -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
                  2px 2px 10px 0px rgba(0, 18, 45, 0.35) inset,
                  -2px -2px 10px 0px rgba(0, 18, 45, 0.35) inset !important;
                border: none !important;
                width: 100% !important; /* 确保占据全部可用空间 */

                /* 确保子元素能完全填充容器 */
                :deep(.el-select),
                :deep(.el-textarea) {
                  width: 100% !important;
                }

                /* 确保表单项内容也是100%宽度 */
                :deep(.el-form-item__content) {
                  width: 100% !important;
                }

                /* 强制子元素宽度为100% */
                > * {
                  width: 100% !important;
                  max-width: 100% !important;
                }
              }

              /* 编辑模式样式 */
              :deep(.el-form-item) {
                margin-bottom: 0;

                .el-form-item__content {
                  margin-left: 0 !important;
                }
              }
            }
          }

          /* 编辑按钮区域 */
          .detail-actions {
            display: flex;
            justify-content: flex-end;
            margin-top: 10px;
            gap: 10px;

            .el-button {
              height: 36px;
              font-size: 14px;
              border-radius: 8px;
            }

            .save-btn {
              background-color: #febf3b;
              border-color: transparent;
              color: #333333;
              box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
                4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset;

              &:hover {
                background-color: #ffc954;
              }

              &:active {
                background-color: #e5a82c;
                box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.15) inset,
                  4px -4px 4px 0px rgba(0, 0, 0, 0.35) inset;
              }

              &.is-loading {
                background-color: #e5a82c;
                opacity: 0.8;
              }
            }
          }

          /* 编辑表单样式 */
          .edit-form {
            width: 100%;
          }
        }
      }
    }
  }
}

/* 自定义样式覆盖，隐藏PageHeader右侧图标 */
.custom-header {
  flex: 1;

  :deep(.right-icons) {
    display: none !important;
  }

  /* 自定义搜索按钮样式，降低悬浮高度和减少阴影 */
  :deep(.search-btn) {
    border-radius: 8px;
    background: #3f444d;
    box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
      -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
      2px 2px 4px 0px rgba(0, 0, 0, 0.75);

    &:hover {
      transform: translateY(1px);
      background: #454a52;
    }

    &:active {
      background-color: #333a44;
      box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.15) inset,
        -1px -1px 4px 0px rgba(59, 68, 81, 0.5),
        1px 1px 2px 0px rgba(0, 0, 0, 0.5);
    }
  }
}

/* 树形控件相关样式 */
:deep(.tree-border) {
  margin-top: 5px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: #272f38 none;
  border-radius: 8px;
  padding: 10px;
  width: 100%;
  box-shadow: 4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
    -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
    2px 2px 10px 0px rgba(0, 18, 45, 0.35) inset,
    -2px -2px 10px 0px rgba(0, 18, 45, 0.35) inset;
  max-height: 400px;
  overflow-y: auto;
  scrollbar-width: thin;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: rgba(255, 255, 255, 0.2);
    border-radius: 3px;
  }

  &::-webkit-scrollbar-track {
    background-color: rgba(0, 0, 0, 0.1);
    border-radius: 3px;
  }
}

:deep(.el-tree) {
  background: transparent;
  color: #f4f4f4;

  .el-tree-node__content {
    height: 32px;
    background: transparent;

    &:hover {
      background-color: rgba(254, 191, 59, 0.1);
    }
  }

  .el-tree-node.is-current > .el-tree-node__content {
    background-color: rgba(254, 191, 59, 0.2);
    color: #febf3b;
  }

  .el-tree-node__expand-icon {
    color: rgba(255, 255, 255, 0.7);

    &.is-leaf {
      color: transparent;
    }
  }

  .el-tree-node__label {
    color: #f4f4f4;
  }
}

/* 复选框样式 */
:deep(.el-checkbox) {
  height: 32px;
  line-height: 32px;
  margin-right: 10px;

  .el-checkbox__input {
    height: 16px;
    width: 16px;

    .el-checkbox__inner {
      background-color: rgba(255, 255, 255, 0.12);
      border: 1px solid rgba(255, 255, 255, 0.3);
      border-radius: 2px;
      height: 16px;
      width: 16px;

      &:hover {
        border-color: #febf3b;
      }
    }

    &.is-checked {
      .el-checkbox__inner {
        background-color: #febf3b;
        border-color: #febf3b;
      }
    }

    &.is-indeterminate {
      .el-checkbox__inner {
        background-color: rgba(254, 191, 59, 0.5);
        border-color: #febf3b;
      }
    }
  }

  .el-checkbox__label {
    color: rgba(255, 255, 255, 0.8);
    font-size: 14px;
    padding-left: 6px;
  }
}

:deep(.el-tree-node__content > .el-checkbox) {
  margin-right: 8px;
}

/* 输入框和文本域样式调整 */
:deep(.el-form-item) {
  margin-bottom: 15px;

  .el-form-item__content {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: stretch;
    border-radius: 8px !important;
    background: #272f38 !important;
    box-shadow: 4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
      -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
      2px 2px 10px 0px rgba(0, 18, 45, 0.35) inset !important;
    border: none !important;
    width: 100% !important;

    /* 确保子元素能完全填充容器 */
    .el-select,
    .el-textarea {
      width: 100% !important;
    }

    /* 强制子元素宽度为100% */
    > * {
      width: 100% !important;
      max-width: 100% !important;
    }
  }
}

:deep(.el-input__wrapper) {
  background-color: #ccd4db !important;
  border: none !important;
  border-radius: 8px !important;
  box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
    2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset !important;
  padding: 0 12px !important;

  &.is-focus {
    box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
      2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset, 0 0 0 1px #febf3b !important;
  }
}

:deep(.el-input__inner) {
  height: 36px !important;
  color: #333333 !important;
  font-size: 14px !important;

  &::placeholder {
    color: rgba(0, 0, 0, 0.4) !important;
  }
}

:deep(.el-textarea__inner) {
  background-color: #ccd4db !important;
  border: none !important;
  border-radius: 8px !important;
  box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
    2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset !important;
  padding: 10px 12px !important;
  resize: none !important;
  min-height: 100px !important;
  color: #333333 !important;
  font-size: 14px !important;

  &:focus {
    box-shadow: -2px -2px 5px 0px rgba(255, 255, 255, 0.5) inset,
      2px 2px 5px 0px rgba(0, 0, 0, 0.2) inset, 0 0 0 1px #febf3b !important;
  }

  &::placeholder {
    color: rgba(0, 0, 0, 0.4) !important;
  }
}

:deep(.el-select) {
  width: 100%;
  height: 40px;
  line-height: 40px;

  .el-select__wrapper {
    border-radius: 8px;
    background-color: #ccd4db !important;
    box-shadow: none !important;
    padding: 0 12px;
    height: 40px;
    line-height: 40px;
  }

  .el-input__inner {
    color: #333;
    height: 40px;
    line-height: 40px;
  }
  .el-select__placeholder {
    color: rgb(87, 87, 87);
  }

  .el-input__suffix {
    right: 10px;
  }
}

:deep(.el-select-dropdown) {
  background-color: #3f444d !important;
  border: 1px solid rgba(255, 255, 255, 0.1) !important;
  border-radius: 8px !important;

  .el-select-dropdown__item {
    color: rgba(255, 255, 255, 0.8) !important;

    &.hover,
    &:hover {
      background-color: rgba(254, 191, 59, 0.2) !important;
    }

    &.selected {
      background-color: rgba(254, 191, 59, 0.3) !important;
      color: #febf3b !important;
    }
  }
}

:deep(.dialog-footer) {
  display: flex !important;
  justify-content: flex-end !important;
  gap: 10px !important;

  .el-button {
    margin-left: 0 !important;
    height: 36px !important;
    padding: 0 20px !important;
    font-size: 14px !important;
    border-radius: 8px !important;
  }

  .cancel-btn {
    background-color: #3f444d !important;
    border-color: transparent !important;
    color: #f4f4f4 !important;
    box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
      4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset !important;
  }

  .save-btn {
    background-color: #febf3b !important;
    color: #333333 !important;
    border-color: transparent !important;
    box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
      4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset !important;
  }
}

/* 数字输入框特有样式 */
:deep(.el-input-number) {
  width: 100% !important;

  .el-input-number__decrease,
  .el-input-number__increase {
    background-color: rgba(0, 0, 0, 0.2) !important;
    color: #f4f4f4 !important;
    border: none !important;

    &:hover {
      background-color: rgba(254, 191, 59, 0.2) !important;
      color: #febf3b !important;
    }
  }
}

/* 复选框组样式 */
:deep(.checkbox-group) {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 8px;
  padding: 4px 0;
  background-color: rgba(0, 0, 0, 0.1);
  border-radius: 6px;
  padding: 6px 8px;
}

/* 操作按钮样式 */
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

/* 暗色主题弹框样式 */
:deep(.el-overlay-dialog .dark-dialog.el-dialog) {
  background-color: #272f38 !important;
  border-radius: 8px !important;
  box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
    4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
  overflow: hidden !important;

  .el-dialog__header {
    background-color: #3f444d !important;
    padding: 15px 20px !important;
    margin-right: 0 !important;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
    border-radius: 8px 8px 0 0 !important;

    .el-dialog__title {
      color: #f4f4f4 !important;
      font-size: 18px !important;
      font-weight: 500 !important;
    }

    .el-dialog__headerbtn {
      top: 15px !important;

      .el-dialog__close {
        color: rgba(255, 255, 255, 0.7) !important;

        &:hover {
          color: #febf3b !important;
        }
      }
    }
  }

  .el-dialog__body {
    padding: 20px !important;
    color: #f4f4f4 !important;
    background-color: #272f38 !important;
  }

  .dialog-content {
    padding: 0 !important;
  }

  .el-dialog__footer {
    padding: 10px 20px 20px !important;
    border-top: none !important;
    background-color: #272f38 !important;
  }
}

:deep(.form-container) {
  display: flex;
  flex-direction: column;
  gap: 20px;

  .el-form-item {
    margin-bottom: 0;
  }

  .el-form-item__error {
    color: #ff6b6b;
    font-size: 12px;
    padding-top: 4px;
  }
}

:deep(.form-field) {
  display: flex;
  align-items: flex-start;
  margin-bottom: 20px;

  .field-label {
    width: 110px;
    padding-top: 8px;
    color: rgba(255, 255, 255, 0.8);
    font-size: 14px;
    text-align: right;
    padding-right: 12px;
    flex-shrink: 0;
    line-height: 20px;
    white-space: nowrap;
  }

  .field-content {
    flex: 1;
  }
}
:deep(.el-form-item--default) {
  margin-bottom: 8px !important;
}

.tree-node-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding-right: 10px;
}

.node-label {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.permission-radios {
  margin-left: 10px;
  display: flex;
  align-items: center;
}

.permission-radio {
  margin-right: 10px;
  font-size: 12px;
  height: auto;
}

:deep(.el-radio-group) {
  display: flex;
  align-items: center;
}

:deep(.el-radio) {
  margin-right: 10px;
  height: auto;

  .el-radio__input {
    .el-radio__inner {
      width: 14px;
      height: 14px;

      &::after {
        width: 8px;
        height: 8px;
      }
    }
  }

  .el-radio__label {
    font-size: 12px;
    padding-left: 5px;
    color: #f4f4f4;
  }
}

:deep(.el-radio.is-checked) {
  .el-radio__label {
    color: #febf3b;
  }
}
</style>
