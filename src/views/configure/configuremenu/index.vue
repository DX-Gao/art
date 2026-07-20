@@ -1,2156 +0,0 @@
<template>
  <div class="app-container">
    <!-- 使用自定义PageHeader组件替换原有的搜索和按钮区域 -->
    <PageHeader
      ref="pageHeaderRef"
      :searchPlaceholder="$t('menu.searchPlaceholder')"
      @search="handleSearch"
      @icon-click="handleIconClick"
      @clear="handleClear"
      :showSearchBox="true"
      :showAddIcon="true"
      :showDeleteIcon="false"
      :showRefreshIcon="true"
      :showFileIcon="true"
      :showSearchIcon="false"
    />

    <!-- 添加进度条组件 -->
    <ProgressBar ref="progressBarRef" />

    <!-- 栅栏布局容器 -->
    <div class="grid-layout" :class="{ 'hide-right': !showRightPanel }">
      <!-- 左侧面板 -->
      <div class="left-panel">
        <div class="table-scroll-area">
          <CustomTable
            v-if="refreshTable"
            :loading="loading"
            :data="menuList"
            :columns="tableColumns"
            :showTotalCount="true"
            :rowKey="'menuId'"
            :treeProps="{ children: 'children', hasChildren: 'hasChildren' }"
            :defaultExpandAll="isExpandAll"
            @row-click="handleRowClick"
            ref="menuTableRef"
          >
            <!-- 使用插槽来自定义图标列 -->
            <template #icon="{ row }">
              <svg-icon :icon-class="row.icon" />
            </template>

            <!-- 使用插槽来回显中英文菜单列 -->
            <template #menuName="{ row }">
              <!-- {{ row.menuEnName }} -->
              {{ currentLang === "zh-CN" ? row.menuName : row.menuEnName }}
            </template>

            <!-- 使用插槽来自定义状态列 -->
            <template #status="{ row }">
              <dict-tag :options="sys_normal_disable" :value="row.status" />
            </template>

            <!-- 使用插槽来自定义创建时间列 -->
            <template #createTime="{ row }">
              <span>{{ parseTime(row.createTime) }}</span>
            </template>

            <!-- 使用插槽来自定义操作列 -->
            <template #action="{ row }">
              <div class="operation-buttons">
                <button
                  class="operation-btn"
                  @click.stop="handleUpdate(row)"
                  v-hasPermi="['system:menu:edit']"
                >
                  {{ $t("common.edit") }}
                </button>
                <button
                  class="operation-btn"
                  @click.stop="handleAdd(row)"
                  v-hasPermi="['system:menu:add']"
                >
                  {{ $t("common.add") }}
                </button>
                <button
                  class="operation-btn"
                  @click.stop="handleDelete(row)"
                  v-hasPermi="['system:menu:remove']"
                >
                  {{ $t("common.delete") }}
                </button>
              </div>
            </template>
          </CustomTable>
        </div>
      </div>

      <!-- 右侧面板 -->
      <div class="right-panel">
        <h3 class="panel-title">
          {{ isAddMode ? $t("menu.addMenu") : $t("menu.editMenu") }}
        </h3>
        <div class="right-content">
          <div v-if="!form.menuId && !isAddMode" class="info-placeholder">
            <!-- 请选择一个菜单项进行编辑或点击新增按钮 -->
            {{ $t("menu.selectOrAddTip") }}
          </div>
          <div v-else class="menu-form">
            <el-form
              ref="menuRef"
              :model="form"
              :rules="rules"
              label-width="100px"
            >
              <el-row>
                <el-col :span="24">
                  <el-form-item :label="$t('menu.parentMenu')">
                    <el-tree-select
                      v-model="form.parentId"
                      :data="menuOptions"
                      :props="getTreeSelectProps"
                      value-key="menuId"
                      :placeholder="$t('menu.selectParentMenu')"
                      check-strictly
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="24">
                  <el-form-item :label="$t('menu.menuType')" prop="menuType">
                    <el-radio-group v-model="form.menuType">
                      <el-radio value="M">{{ $t("menu.directory") }}</el-radio>
                      <el-radio value="C">{{ $t("menu.menu") }}</el-radio>
                      <el-radio value="F">{{ $t("menu.button") }}</el-radio>
                    </el-radio-group>
                  </el-form-item>
                </el-col>
                <!-- <el-col :span="24">
                  <el-form-item
                    prop="companyId"
                    :label="$t('role.companyName')"
                  >
                    <el-select
                      v-model="form.companyId"
                      :placeholder="$t('role.selectCompany')"
                    >
                      <el-option
                        v-for="item in companyOptions"
                        :key="item.companyId"
                        :label="item.companyName"
                        :value="item.companyId"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col> -->
                <el-col :span="12" v-if="form.menuType != 'F'">
                  <el-form-item :label="$t('menu.menuIcon')" prop="icon">
                    <el-popover
                      placement="bottom-start"
                      :width="540"
                      trigger="click"
                    >
                      <template #reference>
                        <el-input
                          v-model="form.icon"
                          :placeholder="$t('menu.clickSelectIcon')"
                          @blur="showSelectIcon"
                          readonly
                        >
                          <template #prefix>
                            <svg-icon
                              v-if="form.icon"
                              :icon-class="form.icon"
                              class="el-input__icon"
                              style="height: 32px; width: 16px"
                            />
                            <el-icon v-else style="height: 32px; width: 16px"
                              ><search
                            /></el-icon>
                          </template>
                        </el-input>
                      </template>
                      <icon-select
                        ref="iconSelectRef"
                        @selected="selected"
                        :active-icon="form.icon"
                      />
                    </el-popover>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item
                    :label="$t('menu.displayOrder')"
                    prop="orderNum"
                  >
                    <el-input-number
                      v-model="form.orderNum"
                      controls-position="right"
                      :min="0"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item :label="$t('menu.menuName')" prop="menuName">
                    <el-input
                      v-model="form.menuName"
                      :placeholder="$t('menu.enterMenuName')"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item
                    :label="$t('menu.englishName')"
                    prop="menuEnName"
                  >
                    <el-input
                      v-model="form.menuEnName"
                      :placeholder="$t('menu.enterEnglishName')"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="12" v-if="form.menuType == 'C'">
                  <el-form-item prop="routeName">
                    <template #label>
                      <span>
                        <el-tooltip
                          :content="$t('menu.routeNameTooltip')"
                          placement="top"
                        >
                          <el-icon><question-filled /></el-icon>
                        </el-tooltip>
                        {{ $t("menu.routeName") }}
                      </span>
                    </template>
                    <el-input
                      v-model="form.routeName"
                      :placeholder="$t('menu.enterRouteName')"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="12" v-if="form.menuType != 'F'">
                  <el-form-item>
                    <template #label>
                      <span>
                        <el-tooltip
                          :content="$t('menu.externalLinkTooltip')"
                          placement="top"
                          effect="light"
                        >
                          <el-icon><question-filled /></el-icon> </el-tooltip
                        >{{ $t("menu.isExternalLink") }}
                      </span>
                    </template>
                    <el-radio-group v-model="form.isFrame">
                      <el-radio value="0">{{ $t("menu.yes") }}</el-radio>
                      <el-radio value="1">{{ $t("menu.no") }}</el-radio>
                    </el-radio-group>
                  </el-form-item>
                </el-col>
                <el-col :span="12" v-if="form.menuType != 'F'">
                  <el-form-item prop="path">
                    <template #label>
                      <span>
                        <el-tooltip
                          :content="$t('menu.routeAddressTooltip')"
                          placement="top"
                          effect="light"
                        >
                          <el-icon><question-filled /></el-icon>
                        </el-tooltip>
                        {{ $t("menu.routeAddress") }}
                      </span>
                    </template>
                    <el-input
                      v-model="form.path"
                      :placeholder="$t('menu.enterRouteAddress')"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="12" v-if="form.menuType == 'C'">
                  <el-form-item prop="component">
                    <template #label>
                      <span>
                        <el-tooltip
                          :content="$t('menu.componentPathTooltip')"
                          placement="top"
                          effect="light"
                        >
                          <el-icon><question-filled /></el-icon>
                        </el-tooltip>
                        {{ $t("menu.componentPath") }}
                      </span>
                    </template>
                    <el-input
                      v-model="form.component"
                      :placeholder="$t('menu.enterComponentPath')"
                    />
                  </el-form-item>
                </el-col>

                <el-col :span="12" v-if="form.menuType != 'M'">
                  <el-form-item>
                    <el-input
                      v-model="form.perms"
                      :placeholder="$t('menu.enterPermission')"
                      maxlength="100"
                    />
                    <template #label>
                      <span>
                        <el-tooltip
                          :content="$t('menu.permissionTooltip')"
                          placement="top"
                          effect="light"
                        >
                          <el-icon><question-filled /></el-icon>
                        </el-tooltip>
                        {{ $t("menu.permissionChar") }}
                      </span>
                    </template>
                  </el-form-item>
                </el-col>
                <el-col :span="12" v-if="form.menuType == 'C'">
                  <el-form-item>
                    <el-input
                      v-model="form.query"
                      :placeholder="$t('menu.enterRouteParams')"
                      maxlength="255"
                    />
                    <template #label>
                      <span>
                        <el-tooltip
                          :content="$t('menu.routeParamsTooltip')"
                          placement="top"
                          effect="light"
                        >
                          <el-icon><question-filled /></el-icon>
                        </el-tooltip>
                        {{ $t("menu.routeParams") }}
                      </span>
                    </template>
                  </el-form-item>
                </el-col>
                <el-col :span="12" v-if="form.menuType == 'C'">
                  <el-form-item prop="pageType">
                    <template #label>
                      <span>
                        <!-- <el-tooltip
                          :content="$t('menu.routeNameTooltip')"
                          placement="top"
                        >
                          <el-icon><question-filled /></el-icon>
                        </el-tooltip> -->
                        页面类型
                      </span>
                    </template>
                    <!-- <el-input
                      v-model="form.routeName"
                      :placeholder="$t('menu.enterRouteName')"
                    /> -->
                    <el-select v-model="form.pageType" placeholder="请选择">
                      <el-option
                        v-for="item in pageTypeList"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="12" v-if="form.menuType == 'C'">
                  <el-form-item>
                    <template #label>
                      <span>
                        <el-tooltip
                          :content="$t('menu.cacheTooltip')"
                          placement="top"
                          effect="light"
                        >
                          <el-icon><question-filled /></el-icon>
                        </el-tooltip>
                        {{ $t("menu.isCache") }}
                      </span>
                    </template>
                    <el-radio-group v-model="form.isCache">
                      <el-radio value="0">{{ $t("menu.cache") }}</el-radio>
                      <el-radio value="1">{{ $t("menu.noCache") }}</el-radio>
                    </el-radio-group>
                  </el-form-item>
                </el-col>
                <el-col :span="12" v-if="form.menuType != 'F'">
                  <el-form-item>
                    <template #label>
                      <span>
                        <el-tooltip
                          :content="$t('menu.visibleStatusTooltip')"
                          placement="top"
                          effect="light"
                        >
                          <el-icon><question-filled /></el-icon>
                        </el-tooltip>
                        {{ $t("menu.visibleStatus") }}
                      </span>
                    </template>
                    <el-radio-group v-model="form.visible">
                      <el-radio
                        v-for="dict in sys_show_hide"
                        :key="dict.value"
                        :value="dict.value"
                        >{{ dict.label }}</el-radio
                      >
                    </el-radio-group>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item>
                    <template #label>
                      <span>
                        <el-tooltip
                          :content="$t('menu.menuStatusTooltip')"
                          placement="top"
                          effect="light"
                        >
                          <el-icon><question-filled /></el-icon>
                        </el-tooltip>
                        {{ $t("menu.menuStatus") }}
                      </span>
                    </template>
                    <el-radio-group v-model="form.status">
                      <el-radio
                        v-for="dict in sys_normal_disable"
                        :key="dict.value"
                        :value="dict.value"
                        >{{ dict.label }}</el-radio
                      >
                    </el-radio-group>
                  </el-form-item>
                </el-col>
              </el-row>
              <!-- 表单底部操作按钮 -->
              <!-- <div class="form-actions">
                         <el-button type="primary" @click="submitForm">保 存</el-button>
                         <el-button @click="cancelEdit">取 消</el-button>
                      </div> -->
            </el-form>
          </div>
        </div>
      </div>
    </div>

    <!-- 栅栏控制图标 - 绝对定位 -->
    <div
      v-if="showGridIcon"
      class="grid-control-icon"
      @click="toggleRightPanel"
    >
      <img src="@/assets/images/rightpanel.png" :alt="$t('menu.gridLayout')" />
    </div>
  </div>
</template>

<script setup name="Menu">
import {
  addMenu,
  delMenu,
  getMenu,
  listMenu,
  updateMenu,
} from "@/api/system/menu";
import SvgIcon from "@/components/SvgIcon";
import IconSelect from "@/components/IconSelect";
import PageHeader from "@/components/PageHeader";
// 引入进度条组件
import ProgressBar from "@/components/ProgressBar/index.vue";
// 引入自定义表格组件
import CustomTable from "@/components/CustomTable/index.vue";
import { branchOfficeList } from "@/api/system/company";

import { useI18n } from "vue-i18n";
const { t } = useI18n();

// 进度条引用
const progressBarRef = ref(null);
// 表格引用
const menuTableRef = ref(null);

const currentLang = ref(
  localStorage.getItem("ruoyi-lang")
    ? localStorage.getItem("ruoyi-lang")
    : "zh-CN"
);

const getTreeSelectProps = computed(() => {
  return {
    value: "menuId",
    label: currentLang.value === "zh-CN" ? "menuName" : "menuEnName",
    children: "children",
  };
});

const { proxy } = getCurrentInstance();
const { sys_show_hide, sys_normal_disable } = proxy.useDict(
  "sys_show_hide",
  "sys_normal_disable"
);

const menuList = ref([]);
const loading = ref(true);
const menuOptions = ref([]);
const isExpandAll = ref(false);
const refreshTable = ref(true);
const iconSelectRef = ref(null);
const pageHeaderRef = ref(null);

// 添加栅栏控制相关状态
const showRightPanel = ref(false); // 控制右侧面板显示/隐藏
const showGridIcon = ref(true); // 是否显示栅栏控制图标
const isAddMode = ref(false); // 是否处于新增模式

// 定义表格列配置
const tableColumns = ref([
  {
    prop: "menuName",
    label: t("menu.menuName"),
    width: 160,
    showOverflowTooltip: true,
    slot: "menuName",
  },
  {
    prop: "icon",
    label: t("menu.icon"),
    align: "center",
    width: 100,
    slot: "icon",
  },
  { prop: "orderNum", label: t("menu.order"), width: 60 },
  { prop: "perms", label: t("menu.permission"), showOverflowTooltip: true },
  {
    prop: "component",
    label: t("menu.componentPath"),
    showOverflowTooltip: true,
  },
  { prop: "status", label: t("menu.status"), width: 80, slot: "status" },
  {
    prop: "createTime",
    label: t("menu.createTime"),
    align: "center",
    width: 160,
    slot: "createTime",
  },
  {
    prop: "action",
    label: t("menu.operation"),
    align: "center",
    width: 210,
    slot: "action",
    fixed: "right",
  },
]);

const data = reactive({
  form: {},
  queryParams: {
    searchValue: undefined,
    visible: undefined,
  },
  rules: {
    menuName: [
      { required: true, message: t("menu.menuNameRequired"), trigger: "blur" },
    ],
    menuEnName: [
      {
        required: true,
        message: t("menu.englishNameRequired"),
        trigger: "blur",
      },
    ],
    orderNum: [
      { required: true, message: t("menu.orderRequired"), trigger: "blur" },
    ],
    path: [
      {
        required: true,
        message: t("menu.routeAddressRequired"),
        trigger: "blur",
      },
    ],
    pageType: [
      { required: true, message: "请选择页面类型", trigger: "change" },
    ],
  },
});

const pageTypeList = ref([
  { label: "低代码页面", value: "AUD" },
  { label: "普通页面", value: "COMMON" },
]);

const { queryParams, form, rules } = toRefs(data);

// 存储搜索值，便于组件间数据同步
const searchInputValue = ref("");

// 声明updateDialogStyles函数，使其在组件内部可用
let updateDialogStyles;

/** 查询菜单列表 */
function getList() {
  // 启动进度条
  if (progressBarRef.value) {
    progressBarRef.value.start();
  }

  loading.value = true;
  listMenu(queryParams.value)
    .then((response) => {
      menuList.value = proxy.handleTree(response.data, "menuId");
      loading.value = false;

      // 完成进度条
      if (progressBarRef.value) {
        progressBarRef.value.complete();
      }
    })
    .catch(() => {
      loading.value = false;
      // 请求失败也要完成进度条
      if (progressBarRef.value) {
        progressBarRef.value.complete();
      }
    });
}

/** 处理表格行点击事件 */
function handleRowClick(row) {
  console.log("选中行:", row);
  // 退出新增模式
  isAddMode.value = false;

  // 获取菜单详情
  getMenu(row.menuId).then((response) => {
    // 填充表单数据
    form.value = response.data;

    // 显示右侧面板
    showRightPanel.value = true;
  });
}

/** 处理PageHeader组件的搜索事件 */
function handleSearch(value) {
  searchInputValue.value = value;
  queryParams.value.searchValue = value;
  handleQuery();
}

/** 处理清空事件 */
function handleClear() {
  searchInputValue.value = "";
  queryParams.value.searchValue = undefined;
}

/** 处理PageHeader组件的图标点击事件 */
function handleIconClick(icon) {
  switch (icon) {
    case "add":
      handleAdd();
      break;
    case "delete":
      proxy.$modal.msgWarning(t("menu.selectToDelete"));
      break;
    case "refresh":
      // 重置查询参数然后获取列表，实现与原resetQuery相同的功能
      queryParams.value.searchValue = undefined;
      queryParams.value.status = undefined;
      searchInputValue.value = "";

      // 强制触发清空操作
      setTimeout(() => {
        const clearBtn = document.querySelector(
          ".page-header .el-input__clear"
        );
        if (clearBtn) {
          clearBtn.click();
        } else {
          // 如果找不到清除按钮，尝试重置输入框
          const input = document.querySelector(".page-header .el-input__inner");
          if (input) {
            input.value = "";
            input.dispatchEvent(new Event("input"));
          }
        }
      }, 0);

      getList();
      break;
    case "file":
      // 保存菜单信息
      submitForm();
      break;
    default:
      break;
  }
}

/** 查询菜单下拉树结构 */
function getTreeselect() {
  menuOptions.value = [];
  listMenu().then((response) => {
    const menu = {
      menuId: 0,
      menuName: "主类目",
      menuEnName: "Main category",
      children: [],
    };
    menu.children = proxy.handleTree(response.data, "menuId");
    menuOptions.value.push(menu);
  });
}

/** 取消编辑状态 */
function cancelEdit() {
  // 取消编辑，重置表单
  reset();
  // 关闭右侧面板
  showRightPanel.value = false;
  // 退出新增模式
  isAddMode.value = false;
}

/** 表单重置 */
function reset() {
  form.value = {
    menuId: undefined,
    parentId: 0,
    menuName: undefined,
    icon: undefined,
    menuType: "M",
    orderNum: undefined,
    isFrame: "1",
    isCache: "0",
    visible: "0",
    status: "0",
  };
  proxy.resetForm("menuRef");
}

/** 展示下拉图标 */
function showSelectIcon() {
  iconSelectRef.value.reset();
}

/** 选择图标 */
function selected(name) {
  form.value.icon = name;
}

/** 搜索按钮操作 */
function handleQuery() {
  getList();
}

/** 重置按钮操作 */
function resetQuery() {
  proxy.resetForm("queryRef");
  handleQuery();
}

/** 新增按钮操作 */
function handleAdd(row) {
  reset();
  getTreeselect();

  // 进入新增模式
  isAddMode.value = true;

  if (row != null && row.menuId) {
    form.value.parentId = row.menuId;
  } else {
    form.value.parentId = 0;
  }

  // 显示右侧面板
  showRightPanel.value = true;
}

/** 展开/折叠操作 */
function toggleExpandAll() {
  refreshTable.value = false;
  isExpandAll.value = !isExpandAll.value;
  nextTick(() => {
    refreshTable.value = true;
    // 如果表格已渲染，调用表格的展开/折叠方法
    if (menuTableRef.value) {
      if (isExpandAll.value) {
        menuTableRef.value.expandAll();
      } else {
        menuTableRef.value.collapseAll();
      }
    }
  });
}

/** 修改按钮操作 */
async function handleUpdate(row) {
  reset();
  await getTreeselect();

  // 退出新增模式
  isAddMode.value = false;

  getMenu(row.menuId).then((response) => {
    form.value = response.data;

    // 显示右侧面板
    showRightPanel.value = true;
  });
}

/** 切换右侧面板显示/隐藏 */
function toggleRightPanel() {
  showRightPanel.value = !showRightPanel.value;

  // 如果关闭右侧面板，重置表单状态
  if (!showRightPanel.value) {
    isAddMode.value = false;
    reset();
  }
}

/** 提交表单 */
function submitForm() {
  if (!proxy.$refs["menuRef"]) return;

  proxy.$refs["menuRef"].validate((valid) => {
    if (valid) {
      // 启动进度条
      if (progressBarRef.value) {
        progressBarRef.value.start();
      }

      if (form.value.menuId != undefined) {
        updateMenu(form.value)
          .then((response) => {
            proxy.$modal.msgSuccess(t("personal.success"));
            // 关闭右侧面板
            //  showRightPanel.value = false;
            // 重置表单
            reset();
            // 刷新列表
            getList();
          })
          .catch(() => {
            // 请求失败完成进度条
            if (progressBarRef.value) {
              progressBarRef.value.complete();
            }
          });
      } else {
        addMenu(form.value)
          .then((response) => {
            proxy.$modal.msgSuccess(t("menu.addSuccess"));
            // 关闭右侧面板
            //  showRightPanel.value = false;
            // 重置表单
            reset();
            // 退出新增模式
            isAddMode.value = false;
            // 刷新列表
            getList();
          })
          .catch(() => {
            // 请求失败完成进度条
            if (progressBarRef.value) {
              progressBarRef.value.complete();
            }
          });
      }
    }
  });
}

/** 删除按钮操作 */
function handleDelete(row) {
  // 启动进度条
  if (progressBarRef.value) {
    progressBarRef.value.start();
  }

  proxy.$modal
    // .confirm('是否确认删除名称为"' + row.menuName + '"的数据项?')
    .confirm(proxy.$t("menu.confirmDelete", [row.menuName]))
    .then(function () {
      return delMenu(row.menuId);
    })
    .then(() => {
      getList();
      proxy.$modal.msgSuccess(t("menu.deleteSuccess"));
    })
    .catch(() => {
      // 请求失败或取消时完成进度条
      if (progressBarRef.value) {
        progressBarRef.value.complete();
      }
    });
}
const companyOptions = ref([]);
// 获取分公司列表（用于下拉选择）
const getBranchOfficeList = async () => {
  try {
    progressBarRef.value?.start();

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
    progressBarRef.value?.complete();
  }
};

getList();
getBranchOfficeList();

// 使用JS方式强制修改Element Plus样式
// onMounted(() => {
//   // 直接插入样式表
//   const styleEl = document.createElement("style");
//   styleEl.setAttribute("type", "text/css");
//   styleEl.setAttribute("id", "custom-element-plus-styles");
//   styleEl.textContent = `
//      /* 弹窗强制覆盖 */
//      .el-dialog {
//        background-color: #3F444D !important;
//        border-radius: 12px !important;
//        overflow: hidden !important;
//        box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75), 4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
//      }

//      .el-dialog__header {
//        background-color: #3F444D !important;
//        padding: 16px 20px !important;
//        margin: 0 !important;
//        border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
//      }

//      .el-dialog__title {
//        color: #FFFFFF !important;
//        font-size: 18px !important;
//        font-weight: 500 !important;
//      }

//      .el-dialog__body {
//        background-color: #3F444D !important;
//        padding: 24px !important;
//        color: #FFFFFF !important;
//      }

//      .el-form-item__label {
//        color: #FFFFFF !important;
//        font-weight: 500 !important;
//      }

//      .el-dialog .el-input .el-input__wrapper {
//        background-color: #FCFEFD !important;
//        border-radius: 8px !important;
//        box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75), 4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
//        border: none !important;
//      }

//      .el-dialog .el-input .el-input__inner {
//        color: #3F444D !important;
//        height: 36px !important;
//      }

//      .el-dialog .el-input .el-input__wrapper.is-focus {
//        box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75), 4px 4px 18px 0px rgba(0, 0, 0, 0.75), 0 0 0 1px #00558D !important;
//      }

//      .el-dialog .el-radio .el-radio__inner {
//        width: 16px !important;
//        height: 16px !important;
//        border-radius: 4px !important;
//        background: #FCFEFD !important;
//        border-color: transparent !important;
//        box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.80) inset, -2px -2px 10px 0px rgba(225, 246, 255, 0.30) inset !important;
//      }

//      .el-dialog .el-radio .el-radio__input.is-checked .el-radio__inner {
//        background-color: #00558D !important;
//        border-color: transparent !important;
//        box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.80) inset, -2px -2px 10px 0px rgba(225, 246, 255, 0.30) inset !important;
//      }

//      .el-dialog .el-radio__label {
//        color: #FFFFFF !important;
//      }

//      .el-dialog .el-input-number {
//        width: 100% !important;
//      }

//      .el-dialog .el-input-number .el-input-number__decrease,
//      .el-dialog .el-input-number .el-input-number__increase {
//        background-color: #FCFEFD !important;
//        border-color: transparent !important;
//        color: #272F38 !important;
//        border-radius: 8px !important;
//        box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.80) inset, -2px -2px 10px 0px rgba(225, 246, 255, 0.30) inset !important;
//      }

//      .el-dialog .el-tree-select {
//        width: 100% !important;
//      }

//      .el-dialog .el-tree-select .el-select-v2__wrapper,
//      .el-dialog .el-tree-select .el-select__wrapper {
//        background-color: #FCFEFD !important;
//        border-radius: 8px !important;
//        box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75), 4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
//        border: none !important;
//      }

//      /* 强制直接针对下拉框的样式覆盖 */
//      .el-select__wrapper, .el-select .el-tooltip__trigger {
//        background-color: #FCFEFD !important;
//        border-radius: 8px !important;
//        box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75), 4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
//        border: none !important;
//      }

//      .el-select-dropdown {
//        background-color: #3F444D !important;
//        border-radius: 8px !important;
//        border: 1px solid #505965 !important;
//        box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75), 4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
//      }

//      .el-select-dropdown__item {
//        color: #FFFFFF !important;
//        height: 34px !important;
//        line-height: 34px !important;
//      }

//      .el-select-dropdown__item.selected {
//        background-color: #00558D !important;
//        color: #FFFFFF !important;
//      }

//      .el-select-dropdown__item:hover {
//        background-color: #505965 !important;
//      }
//    `;

//   // 移除旧样式（如果存在）
//   const oldStyle = document.getElementById("custom-element-plus-styles");
//   if (oldStyle) {
//     oldStyle.parentNode.removeChild(oldStyle);
//   }

//   // 添加到文档头部
//   document.head.appendChild(styleEl);

//   // 添加下拉框特定的监听
//   const selectObserver = new MutationObserver((mutations) => {
//     mutations.forEach((mutation) => {
//       if (mutation.addedNodes.length > 0) {
//         for (let i = 0; i < mutation.addedNodes.length; i++) {
//           const node = mutation.addedNodes[i];

//           // 检查是否为下拉菜单
//           if (
//             node.nodeType === 1 &&
//             (node.classList.contains("el-select-dropdown") ||
//               node.querySelector(".el-select-dropdown"))
//           ) {
//             const dropdown = node.classList.contains("el-select-dropdown")
//               ? node
//               : node.querySelector(".el-select-dropdown");

//             if (dropdown) {
//               dropdown.style.setProperty(
//                 "background-color",
//                 "#3F444D",
//                 "important"
//               );
//               dropdown.style.setProperty("border-radius", "8px", "important");
//               dropdown.style.setProperty(
//                 "border",
//                 "1px solid #505965",
//                 "important"
//               );
//               dropdown.style.setProperty(
//                 "box-shadow",
//                 "-6px -6px 18px 0px rgba(59, 68, 81, 0.75), 4px 4px 18px 0px rgba(0, 0, 0, 0.75)",
//                 "important"
//               );

//               // 下拉菜单项
//               dropdown
//                 .querySelectorAll(".el-select-dropdown__item")
//                 .forEach((item) => {
//                   item.style.setProperty("color", "#FFFFFF", "important");
//                   item.style.setProperty("height", "34px", "important");
//                   item.style.setProperty("line-height", "34px", "important");
//                   item.style.setProperty("padding", "0 20px", "important");
//                 });
//             }
//           }

//           // 检查下拉框输入
//           if (
//             node.nodeType === 1 &&
//             (node.classList.contains("el-select__wrapper") ||
//               node.classList.contains("el-tooltip__trigger") ||
//               node.querySelector(".el-select__wrapper") ||
//               node.querySelector(".el-tooltip__trigger"))
//           ) {
//             const selects = [];
//             if (
//               node.classList.contains("el-select__wrapper") ||
//               node.classList.contains("el-tooltip__trigger")
//             ) {
//               selects.push(node);
//             } else {
//               const selectWrappers = node.querySelectorAll(
//                 ".el-select__wrapper, .el-tooltip__trigger"
//               );
//               selectWrappers.forEach((wrapper) => selects.push(wrapper));
//             }

//             selects.forEach((select) => {
//               select.style.setProperty(
//                 "background-color",
//                 "#FCFEFD",
//                 "important"
//               );
//               select.style.setProperty("border-radius", "8px", "important");
//               select.style.setProperty(
//                 "box-shadow",
//                 "-6px -6px 18px 0px rgba(59, 68, 81, 0.75), 4px 4px 18px 0px rgba(0, 0, 0, 0.75)",
//                 "important"
//               );
//               select.style.setProperty("border", "none", "important");
//             });
//           }
//         }
//       }
//     });
//   });

//   // 监听对话框打开事件和下拉框渲染
//   selectObserver.observe(document.body, { childList: true, subtree: true });

//   // 强制修改对话框样式
//   updateDialogStyles = function () {
//     // 对话框样式
//     document.querySelectorAll(".el-dialog").forEach((dialog) => {
//       dialog.style.setProperty("background-color", "#3F444D", "important");
//       dialog.style.setProperty("border-radius", "12px", "important");
//       dialog.style.setProperty("overflow", "hidden", "important");
//       dialog.style.setProperty(
//         "box-shadow",
//         "-6px -6px 18px 0px rgba(59, 68, 81, 0.75), 4px 4px 18px 0px rgba(0, 0, 0, 0.75)",
//         "important"
//       );
//     });

//     // 对话框头部
//     document.querySelectorAll(".el-dialog__header").forEach((header) => {
//       header.style.setProperty("background-color", "#3F444D", "important");
//       header.style.setProperty("padding", "16px 20px", "important");
//       header.style.setProperty("margin", "0", "important");
//       header.style.setProperty(
//         "border-bottom",
//         "1px solid rgba(255, 255, 255, 0.1)",
//         "important"
//       );
//     });

//     // 对话框内容区
//     document.querySelectorAll(".el-dialog__body").forEach((body) => {
//       body.style.setProperty("background-color", "#3F444D", "important");
//       body.style.setProperty("color", "#FFFFFF", "important");
//     });

//     // 输入框样式
//     document
//       .querySelectorAll(".el-dialog .el-input .el-input__wrapper")
//       .forEach((input) => {
//         input.style.setProperty("background-color", "#FCFEFD", "important");
//         input.style.setProperty("border-radius", "8px", "important");
//         input.style.setProperty(
//           "box-shadow",
//           "-6px -6px 18px 0px rgba(59, 68, 81, 0.75), 4px 4px 18px 0px rgba(0, 0, 0, 0.75)",
//           "important"
//         );
//       });

//     // 单选按钮样式
//     document
//       .querySelectorAll(".el-dialog .el-radio .el-radio__inner")
//       .forEach((radio) => {
//         radio.style.setProperty("border-radius", "4px", "important");
//         radio.style.setProperty("background", "#FCFEFD", "important");
//         radio.style.setProperty("border-color", "transparent", "important");
//         radio.style.setProperty(
//           "box-shadow",
//           "2px 2px 10px 0px rgba(0, 18, 45, 0.80) inset, -2px -2px 10px 0px rgba(225, 246, 255, 0.30) inset",
//           "important"
//         );
//       });

//     // 选中的单选按钮
//     document
//       .querySelectorAll(
//         ".el-dialog .el-radio .el-radio__input.is-checked .el-radio__inner"
//       )
//       .forEach((radio) => {
//         radio.style.setProperty("background-color", "#00558D", "important");
//       });

//     // 下拉框样式 - 使用正确的选择器
//     document
//       .querySelectorAll(".el-select .el-select__wrapper")
//       .forEach((select) => {
//         select.style.setProperty("background-color", "#FCFEFD", "important");
//         select.style.setProperty("border-radius", "8px", "important");
//         select.style.setProperty(
//           "box-shadow",
//           "-6px -6px 18px 0px rgba(59, 68, 81, 0.75), 4px 4px 18px 0px rgba(0, 0, 0, 0.75)",
//           "important"
//         );
//         select.style.setProperty("border", "none", "important");
//       });

//     // 处理工具提示触发器(这是下拉框的另一个类名)
//     document
//       .querySelectorAll(".el-select .el-tooltip__trigger")
//       .forEach((select) => {
//         select.style.setProperty("background-color", "#FCFEFD", "important");
//         select.style.setProperty("border-radius", "8px", "important");
//         select.style.setProperty(
//           "box-shadow",
//           "-6px -6px 18px 0px rgba(59, 68, 81, 0.75), 4px 4px 18px 0px rgba(0, 0, 0, 0.75)",
//           "important"
//         );
//       });

//     // 下拉菜单本身
//     setTimeout(() => {
//       // 使用延时确保下拉菜单已经被渲染
//       document.querySelectorAll(".el-select-dropdown").forEach((dropdown) => {
//         dropdown.style.setProperty("background-color", "#3F444D", "important");
//         dropdown.style.setProperty("border-radius", "8px", "important");
//         dropdown.style.setProperty("border", "1px solid #505965", "important");
//         dropdown.style.setProperty(
//           "box-shadow",
//           "-6px -6px 18px 0px rgba(59, 68, 81, 0.75), 4px 4px 18px 0px rgba(0, 0, 0, 0.75)",
//           "important"
//         );

//         // 下拉菜单项
//         dropdown
//           .querySelectorAll(".el-select-dropdown__item")
//           .forEach((item) => {
//             item.style.setProperty("color", "#FFFFFF", "important");
//             item.style.setProperty("height", "34px", "important");
//             item.style.setProperty("line-height", "34px", "important");
//             item.style.setProperty("padding", "0 20px", "important");
//           });

//         // 已选中的项
//         dropdown
//           .querySelectorAll(".el-select-dropdown__item.selected")
//           .forEach((item) => {
//             item.style.setProperty("background-color", "#00558D", "important");
//             item.style.setProperty("color", "#FFFFFF", "important");
//             item.style.setProperty("font-weight", "bold", "important");
//           });
//       });
//     }, 100);
//   };

//   // 监听对话框打开事件
//   const observer = new MutationObserver((mutations) => {
//     mutations.forEach((mutation) => {
//       if (mutation.addedNodes.length > 0) {
//         updateDialogStyles();
//       }
//     });
//   });

//   // 监听下拉框聚焦事件，确保下拉菜单样式正确
//   const handleFocus = function (event) {
//     if (event.target.closest(".el-select")) {
//       // 针对下拉框本身
//       const selectWrapper = event.target
//         .closest(".el-select")
//         .querySelector(".el-select__wrapper, .el-tooltip__trigger");
//       if (selectWrapper) {
//         selectWrapper.style.setProperty(
//           "background-color",
//           "#FCFEFD",
//           "important"
//         );
//         selectWrapper.style.setProperty("border-radius", "8px", "important");
//         selectWrapper.style.setProperty(
//           "box-shadow",
//           "-6px -6px 18px 0px rgba(59, 68, 81, 0.75), 4px 4px 18px 0px rgba(0, 0, 0, 0.75)",
//           "important"
//         );
//       }

//       // 延时处理下拉菜单
//       setTimeout(() => {
//         document.querySelectorAll(".el-select-dropdown").forEach((dropdown) => {
//           dropdown.style.setProperty(
//             "background-color",
//             "#3F444D",
//             "important"
//           );
//           dropdown.style.setProperty("border-radius", "8px", "important");
//           dropdown.style.setProperty(
//             "border",
//             "1px solid #505965",
//             "important"
//           );
//           dropdown.style.setProperty(
//             "box-shadow",
//             "-6px -6px 18px 0px rgba(59, 68, 81, 0.75), 4px 4px 18px 0px rgba(0, 0, 0, 0.75)",
//             "important"
//           );

//           // 下拉菜单项
//           dropdown
//             .querySelectorAll(".el-select-dropdown__item")
//             .forEach((item) => {
//               item.style.setProperty("color", "#FFFFFF", "important");
//               item.style.setProperty("height", "34px", "important");
//               item.style.setProperty("line-height", "34px", "important");
//               item.style.setProperty("padding", "0 20px", "important");
//             });
//         });
//       }, 100);
//     }
//   };

//   // 监听下拉菜单显示事件
//   const handleClick = function (event) {
//     if (
//       event.target.closest(".el-select") ||
//       event.target.closest(".el-select__wrapper") ||
//       event.target.closest(".el-tooltip__trigger")
//     ) {
//       setTimeout(() => {
//         document.querySelectorAll(".el-select-dropdown").forEach((dropdown) => {
//           dropdown.style.setProperty(
//             "background-color",
//             "#3F444D",
//             "important"
//           );
//           dropdown.style.setProperty("border-radius", "8px", "important");
//           dropdown.style.setProperty(
//             "border",
//             "1px solid #505965",
//             "important"
//           );
//           dropdown.style.setProperty(
//             "box-shadow",
//             "-6px -6px 18px 0px rgba(59, 68, 81, 0.75), 4px 4px 18px 0px rgba(0, 0, 0, 0.75)",
//             "important"
//           );

//           // 下拉菜单项
//           dropdown
//             .querySelectorAll(".el-select-dropdown__item")
//             .forEach((item) => {
//               item.style.setProperty("color", "#FFFFFF", "important");
//               item.style.setProperty("height", "34px", "important");
//               item.style.setProperty("line-height", "34px", "important");
//               item.style.setProperty("padding", "0 20px", "important");
//             });
//         });
//       }, 100);
//     }
//   };

//   document.addEventListener("focus", handleFocus, true);
//   document.addEventListener("click", handleClick);

//   // 开始观察body元素变化
//   observer.observe(document.body, { childList: true, subtree: true });

//   // 初始运行一次
//   updateDialogStyles();

//   // 确保在组件卸载时停止观察
//   onUnmounted(() => {
//     observer.disconnect();
//     document.removeEventListener("focus", handleFocus, true);
//     document.removeEventListener("click", handleClick);
//   });
// });
</script>

<style lang="scss" scoped>
/* 可以根据需要添加自定义样式 */
.app-container {
  padding: 10px;
  height: calc(100vh - 123px);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;

  /* 栅栏布局相关样式 */
  .grid-layout {
    display: flex;
    flex: 1;
    //  gap: 10px;
    position: relative;
    transition: all 0.3s ease;
    min-height: 0;
    margin-top: 10px;
    overflow: hidden;

    /* 隐藏右侧面板时的样式 */
    &.hide-right {
      .right-panel {
        max-width: 0;
        flex: 0;
        padding: 0;
        margin: 0;
        opacity: 0;
        overflow: hidden;
        pointer-events: none; /* 禁用鼠标事件 */
      }

      .left-panel {
        flex: 1;
        width: 100%;
      }
    }

    /* 左侧面板 */
    .left-panel {
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      transition: all 0.3s ease;
      min-height: 0;
      background-color: #272f38;
      border-radius: 8px;
      box-shadow: -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
        2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
        -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
      padding: 10px;
    }

    /* 右侧面板 */
    .right-panel {
      flex: 0 0 33%;
      max-width: 33%;
      background: #272f38;
      border-radius: 8px;
      box-shadow: -4px 0px 10px 0px rgba(0, 8, 19, 0.35) inset,
        2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
        -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
      padding: 10px;
      transition: all 0.3s ease;
      min-height: 0;
      display: flex;
      flex-direction: column;
      overflow: hidden;

      .panel-title {
        display: flex;
        width: 140px;
        height: 35px;
        padding: 10px 16px;
        justify-content: center;
        align-items: center;
        border-radius: 8px;
        background: #469cd5;
        box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
          -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset;
        color: #272f38;
        margin: 0 0 6px 0;
        font-size: 14px;
        line-height: 35px;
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
        }

        .menu-form {
          flex: 1;
          overflow: auto;
          scrollbar-width: none; /* Firefox */
          -ms-overflow-style: none; /* IE/Edge */
          max-height: calc(100vh - 235px); /* 限制最大高度，防止内容溢出 */

          &::-webkit-scrollbar {
            display: none; /* Chrome/Safari/Opera */
          }

          /* 表单样式，适配右侧面板 */
          :deep(.el-form) {
            padding: 5px;
            height: 100%;
            overflow: hidden;
            display: flex;
            flex-direction: column;

            .el-form-item {
              margin-bottom: 15px;

              .el-form-item__label {
                color: #ffffff;
                font-weight: 500;
                font-size: 13px;
              }

              .el-input__wrapper,
              .el-textarea__wrapper {
                background-color: #fcfefd !important;
                border-radius: 8px !important;
                box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
                  4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
                border: none !important;
              }

              .el-input__inner,
              .el-textarea__inner {
                color: #3f444d !important;
              }
            }

            /* 树选择器样式 */
            .el-tree-select {
              width: 100% !important;

              .el-select__wrapper {
                background-color: #fcfefd !important;
                border-radius: 8px !important;
                box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
                  4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
                border: none !important;
              }
            }

            /* 单选按钮样式 */
            .el-radio-group {
              .el-radio {
                margin-right: 15px;
                margin-bottom: 8px;

                .el-radio__label {
                  color: #ffffff;
                  font-size: 13px;
                }

                .el-radio__inner {
                  width: 16px !important;
                  height: 16px !important;
                  border-radius: 4px !important;
                  background: #fcfefd !important;
                  border-color: transparent !important;
                  box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
                    -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
                }

                &.is-checked .el-radio__inner {
                  background-color: #00558d !important;
                }
              }
            }

            /* 数字输入框样式 */
            .el-input-number {
              width: 100%;

              .el-input-number__decrease,
              .el-input-number__increase {
                background-color: #fcfefd !important;
                border-color: transparent !important;
                color: #272f38 !important;
                border-radius: 8px !important;
                box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
                  -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;
              }
            }

            /* 表单操作按钮 */
            .form-actions {
              display: flex;
              justify-content: flex-end;
              margin-top: 20px;
              gap: 10px;
              margin-bottom: 5px;

              .el-button {
                height: 36px;
                font-size: 14px;

                &.el-button--primary {
                  background-color: #00558d;
                  border-color: #00558d;
                  color: #ffffff;
                  box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
                    4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset;

                  &:hover {
                    background-color: #006bb4;
                  }
                }

                &.el-button--default {
                  background-color: #3f444d;
                  border-color: #3f444d;
                  color: #ffffff;
                  box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
                    4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset;

                  &:hover {
                    background-color: #4a5058;
                  }
                }
              }
            }
          }
        }
      }
    }
  }

  /* 栅栏控制图标样式 */
  .grid-control-icon {
    position: absolute;
    right: 33.5%;
    top: 50%;
    transform: translateY(-50%);
    width: 36px;
    height: 120px;
    // background-color: #3F444D;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 100;
    transition: all 0.3s ease;

    img {
      width: 100%;
      height: 100%;
    }

    &.active {
      background-color: rgba(248, 182, 45, 0.1);
    }
  }

  /* 右侧面板隐藏时的图标样式 */
  .grid-layout.hide-right + .grid-control-icon {
    right: 10px;
  }

  /* 隐藏PageHeader右侧图标区域 */
  :deep(.page-header .search-section .right-icons) {
    display: none !important;
  }

  /* 自定义操作按钮样式 */
  :deep(.operation-buttons) {
    display: flex;
    justify-content: center;
    gap: 10px;
    width: 100%;
    padding: 5px;

    .operation-btn {
      background-color: white !important;
      color: #00558d;
      border: none;
      border-radius: 4px;
      padding: 4px 10px;
      cursor: pointer;
      font-size: 14px;
      margin: 0 2px;
    }
  }

  /* 自定义图标样式 */
  :deep(svg.icon) {
    color: #febf3b;
  }
}

.table-scroll-area {
  flex: 1;
  min-height: 0;
  overflow: auto;
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE/Edge */
}
.table-scroll-area::-webkit-scrollbar {
  display: none; /* Chrome/Safari/Opera */
}
</style>

<!-- 添加非scoped全局样式，确保覆盖Element Plus原始样式 -->
<!-- <style lang="scss" scoped>
.app-container {
  /* 覆盖Element Plus全局CSS变量，确保样式一致性 */
  :root {
    /* 输入框相关变量 */
    --el-input-bg-color: #fcfefd !important;
    --el-input-border-color: transparent !important;
    --el-input-border-radius: 8px !important;
    --el-input-hover-border-color: #00558d !important;
    --el-input-focus-border-color: #00558d !important;
    --el-input-text-color: #3f444d !important;
    --el-input-placeholder-color: #6d7282 !important;

    /* 单选框相关变量 */
    --el-radio-input-border-color: transparent !important;
    --el-radio-input-bg-color: #fcfefd !important;
    --el-radio-checked-icon-color: white !important;
    --el-radio-checked-bg-color: #00558d !important;
    --el-radio-input-border-radius: 4px !important;

    /* 下拉菜单相关变量 */
    --el-dropdown-menuItem-hover-color: #ffffff !important;
    --el-dropdown-menuItem-hover-fill: #505965 !important;
    --el-select-option-selected-bg: #00558d !important;

    /* 对话框相关变量 */
    --el-dialog-bg-color: #3f444d !important;
    --el-dialog-content-font-color: #ffffff !important;

    /* 下拉框相关变量 */
    --el-select-input-focus-border-color: #00558d !important;
    --el-select-dropdown-bg-color: #3f444d !important;
    --el-select-dropdown-item-hover-bg: #505965 !important;
    --el-select-dropdown-item-selected-bg: #00558d !important;
    --el-select-dropdown-item-selected-color: #ffffff !important;
    --el-select-dropdown-item-selected-font-weight: bold !important;
  }

  /* 弹窗全局样式强制覆盖 */
  .el-overlay {
    .el-dialog {
      background-color: #3f444d !important;
      border-radius: 12px !important;
      overflow: hidden !important;
      box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
        4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;

      /* 对话框头部 */
      .el-dialog__header {
        background-color: #3f444d !important;
        padding: 16px 20px !important;
        margin: 0 !important;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;

        .el-dialog__title {
          color: #ffffff !important;
          font-size: 18px !important;
          font-weight: 500 !important;
        }

        .el-dialog__headerbtn {
          top: 16px !important;
          right: 20px !important;

          .el-dialog__close {
            color: rgba(255, 255, 255, 0.7) !important;

            &:hover {
              color: #ffffff !important;
            }
          }
        }
      }

      /* 对话框内容区 */
      .el-dialog__body {
        background-color: #3f444d !important;
        padding: 24px !important;
        color: #ffffff !important;

        /* 表单项标签 */
        .el-form-item__label {
          color: #ffffff !important;
          font-weight: 500 !important;
        }

        /* 输入框样式强制覆盖 */
        .el-input {
          .el-input__wrapper {
            background-color: #fcfefd !important;
            border-radius: 8px !important;
            box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
              4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
            border: none !important;

            &.is-focus {
              box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
                4px 4px 18px 0px rgba(0, 0, 0, 0.75), 0 0 0 1px #00558d !important;
            }

            .el-input__inner {
              color: #3f444d !important;
              height: 36px !important;

              &::placeholder {
                color: #6d7282 !important;
              }
            }
          }
        }

        /* 数字输入框样式强制覆盖 */
        .el-input-number {
          width: 100% !important;

          .el-input-number__decrease,
          .el-input-number__increase {
            background-color: #fcfefd !important;
            border-color: transparent !important;
            color: #272f38 !important;
            border-radius: 8px !important;
            box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
              -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;

            &:hover {
              color: #00558d !important;
            }
          }

          .el-input__wrapper {
            padding-left: 0 !important;
            padding-right: 0 !important;
            background-color: #fcfefd !important;
            box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
              4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
          }
        }

        /* 单选按钮样式强制覆盖 */
        .el-radio {
          margin-right: 16px !important;

          .el-radio__input {
            .el-radio__inner {
              width: 16px !important;
              height: 16px !important;
              border-radius: 4px !important;
              background: #fcfefd !important;
              border-color: transparent !important;
              box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
                -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;

              &::after {
                width: 6px !important;
                height: 6px !important;
                background-color: transparent !important;
                border: 2px solid white !important;
                border-left: 0 !important;
                border-top: 0 !important;
                transform: translate(-50%, -60%) rotate(45deg) !important;
                opacity: 0 !important;
              }
            }

            &.is-checked {
              .el-radio__inner {
                background-color: #00558d !important;
                border-color: transparent !important;
                box-shadow: 2px 2px 10px 0px rgba(0, 18, 45, 0.8) inset,
                  -2px -2px 10px 0px rgba(225, 246, 255, 0.3) inset !important;

                &::after {
                  transform: translate(-50%, -60%) rotate(45deg) !important;
                  opacity: 1 !important;
                }
              }
            }
          }

          .el-radio__label {
            color: #ffffff !important;
          }
        }

        /* 树选择器样式强制覆盖 */
        .el-tree-select {
          width: 100% !important;

          .el-select-v2__wrapper,
          .el-select__wrapper {
            background-color: #fcfefd !important;
            border-radius: 8px !important;
            box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
              4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
            border: none !important;
          }
        }
      }

      /* 对话框底部 */
      .el-dialog__footer {
        background-color: #272f38 !important;
        padding: 16px 20px !important;
        border-top: 1px solid #3f444d !important;

        .dialog-footer {
          display: flex !important;
          justify-content: flex-end !important;
          gap: 12px !important;

          .el-button {
            border-radius: 4px !important;
            padding: 8px 20px !important;
            font-weight: 500 !important;

            /* 主要按钮样式 */
            &.el-button--primary {
              background-color: #00558d !important;
              border-color: #00558d !important;

              &:hover,
              &:focus {
                background-color: #0069ac !important;
                border-color: #0069ac !important;
              }
            }

            /* 默认按钮样式 */
            &.el-button--default {
              background-color: #3f444d !important;
              border-color: #3f444d !important;
              color: #ffffff !important;

              &:hover,
              &:focus {
                background-color: #4a5058 !important;
                border-color: #4a5058 !important;
              }
            }
          }
        }
      }
    }
  }

  /* 弹出框和下拉菜单样式覆盖 */
  .el-popper.is-pure,
  .el-select__popper,
  .el-select-dropdown {
    background-color: #3f444d !important;
    border: 1px solid #505965 !important;
    box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
      4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
    border-radius: 8px !important;
    padding: 6px 0 !important;
    margin-top: 12px !important;

    .el-select-dropdown__item {
      color: #ffffff !important;
      height: 34px !important;
      line-height: 34px !important;
      padding: 0 20px !important;

      &:hover,
      &.hover {
        background-color: #505965 !important;
      }

      &.selected {
        background-color: #00558d !important;
        color: #ffffff !important;
        font-weight: bold !important;
      }
    }

    .el-scrollbar {
      background-color: transparent !important;

      .el-scrollbar__thumb {
        background-color: #505965 !important;
        border-radius: 10px !important;
      }
    }

    .el-tree {
      background-color: transparent !important;

      .el-tree-node__content {
        color: #ffffff !important;
        height: 34px !important;

        &:hover {
          background-color: #505965 !important;
        }
      }

      .el-tree-node.is-current > .el-tree-node__content {
        background-color: #00558d !important;
        color: #ffffff !important;
      }

      .el-tree-node__expand-icon {
        color: #ffffff !important;
      }
    }

    .el-popper__arrow::before {
      background: #3f444d !important;
      border-color: #505965 !important;
    }
  }

  /* 标准下拉选择框 */
  .el-select {
    width: 100% !important;

    .el-select__wrapper {
      background-color: #fcfefd !important;
      border-radius: 8px !important;
      box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
        4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
      border: none !important;

      &.is-focus {
        box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
          4px 4px 18px 0px rgba(0, 0, 0, 0.75), 0 0 0 1px #00558d !important;
      }

      .el-input__inner {
        color: #3f444d !important;
        height: 36px !important;

        &::placeholder {
          color: #6d7282 !important;
        }
      }

      .el-select__suffix {
        .el-icon {
          color: #3f444d !important;
        }
      }
    }
  }

  /* 工具提示样式 */
  .el-tooltip__trigger {
    &.el-select__wrapper {
      background-color: #fcfefd !important;
      border-radius: 8px !important;
      box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
        4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
    }
  }

  /* 强制直接覆盖下拉菜单和下拉框 */
  body {
    .el-select-dropdown {
      background-color: #3f444d !important;
      border: 1px solid #505965 !important;
      box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
        4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
      border-radius: 8px !important;
      padding: 6px 0 !important;
      margin-top: 12px !important;

      .el-scrollbar .el-select-dropdown__wrap {
        max-height: 274px !important;
      }

      .el-select-dropdown__item {
        color: #ffffff !important;
        height: 34px !important;
        line-height: 34px !important;
        padding: 0 20px !important;
        font-size: 14px !important;

        &:hover,
        &.hover {
          background-color: #505965 !important;
        }

        &.selected {
          background-color: #00558d !important;
          color: #ffffff !important;
          font-weight: bold !important;
        }
      }
    }

    .el-select .el-select__wrapper {
      background-color: #fcfefd !important;
      border-radius: 8px !important;
      box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
        4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;

      &.is-focus {
        box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
          4px 4px 18px 0px rgba(0, 0, 0, 0.75), 0 0 0 1px #00558d !important;
      }
    }

    .el-popper.el-select__popper {
      background-color: #3f444d !important;
    }

    /* 图标选择样式 */
    .el-popover {
      background-color: #3f444d !important;
      border: 1px solid #505965 !important;
      box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
        4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
      border-radius: 8px !important;

      .icon-select {
        .icon-list {
          .icon-item {
            &:hover {
              background-color: #505965 !important;
            }

            &.active {
              background-color: #00558d !important;
            }

            svg {
              color: #ffffff !important;
            }
          }
        }

        .el-input {
          .el-input__wrapper {
            background-color: #fcfefd !important;
            border-radius: 8px !important;
            box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
              4px 4px 18px 0px rgba(0, 0, 0, 0.75) !important;
            border: none !important;

            .el-input__inner {
              color: #3f444d !important;
            }
          }
        }
      }
    }
  }

  .tree-expand-cell {
    width: 53px !important;
  }
}
</style> -->
