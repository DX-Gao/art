<template>
  <div
    id="gantt"
    ref="ganttRef"
    style="
      height: calc(100vh - 240px);
      width: 100%;
      overflow-x: scroll;
      border-radius: 8px;
    "
  ></div>

  <!--右键菜单(默认隐藏)-->
  <div
    v-show="showContextMenu"
    class="custom-context-menu"
    :style="{ left: menuPosition.left, top: menuPosition.top }"
  >
    <div
      class="menu-item"
      v-if="contextMenuData?.isFixed === '1'"
      @click="handleFixed('0')"
    >
      取消固定节点
    </div>
    <div class="menu-item" v-else @click="handleFixed('1')">固定节点</div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, onUnmounted } from "vue";
import { gantt } from "dhtmlx-gantt";
import "dhtmlx-gantt/codebase/dhtmlxgantt.css";
import { updateGantt, getGantt, updateFixed } from "@/api/plan/masterplan";
import { formatDate } from "@/utils/dateTimeFormat.js";
import { ElMessage } from "element-plus";

const props = defineProps({
  // 选中行
  checkRow: {
    type: Object,
    default: () => ({}),
  },
});
let isInitializing = true;

const ganttRef = ref();
const dataList = ref([]);
const ganttList = ref([]);
const maxStartDate = ref("");
const maxEndDate = ref("");

const shouldSelect = ref(true);

// 甘特图右键菜单默认不显示
const showContextMenu = ref(false);
// 右键菜单初始位置隐藏
const menuPosition = ref({
  left: "-999px",
  top: "-999px",
});
// 右键菜单选中当前任务id
const contextMenuId = ref(null);
// 右键菜单选中当前任务行数据
const contextMenuData = ref(null);

// 监控contextMenuId改变响应的事件
watch(contextMenuId, (newId, oldId) => {
  if (newId) {
    // 当contextMenuId改变时，获取对应的任务数据
    const taskData = ganttList.value.find((item) => item.id == newId);
    if (taskData) {
      contextMenuData.value = taskData;
      console.log("任务数据：", taskData);
    } else {
      // 当contextMenuId为空时，清空contextMenuData
      contextMenuData.value = null;
    }
  } else {
    // 当contextMenuId为空时，清空contextMenuData
    contextMenuData.value = null;
  }
});

const getGanttList = async () => {
  ganttList.value = [];
  const data = {
    billNumber: props.checkRow.billNumber,
    orderNumber: props.checkRow.orderNumber,
  };
  const res = await getGantt(data);
  if (res.code == 200) {
    dataList.value = res.data;
    if (dataList.value.length > 0) {
      dataList.value.forEach((ele) => {
        if (ele.planLevel == 1) {
          ele.partNumber = ele.partNumber;
        } else if (ele.planLevel == 2) {
          ele.partNumber = "&nbsp;&nbsp;" + ele.partNumber;
        } else if (ele.planLevel == 3) {
          ele.partNumber = "&nbsp;&nbsp;&nbsp;&nbsp;" + ele.partNumber;
        }
        // ele.type = "project";
        // ele.render = "split";
        // ele.id = ele.partId;
        // ele.parent = 0;
        // ele.duration = 1;
        maxStartDate.value = ele.maxStartDate;
        maxEndDate.value = ele.maxEndDate;
        if (ele.partId) {
          const data1 = {
            text: ele.partNumber + "/" + ele.partName,
            // partName: ele.partName,
            // partNumber: ele.partNumber,
            id: ele.partId,
            // partId: ele.partId,
            start_date: ele.startTime,
            // end_date: ele.endTime,
            progress: ele.progress,
            duration: ele.duration,
            type: "project",
            render: "split",
            open: true,
            parent: 0,
            componentEndDate: ele.componentEndDate,
            isFixed: ele.isFixed,
          };
          ganttList.value.push(data1);
          if (ele.children && ele.children.length > 0) {
            ele.children.forEach((item) => {
              if (item.nodeUniqueCode) {
                const datas = {
                  text: item.seq + " " + item.nodeName,
                  parent: ele.partId,
                  // partName: item.nodeName,
                  // partNumber: "",
                  id: item.nodeUniqueCode,
                  start_date: item.planStartTime,
                  // end_date: item.planEndTime,
                  progress: item.progress,
                  duration: item.duration,
                  open: true,
                  componentEndDate: ele.componentEndDate,
                  isFixed: item.isFixed,
                };
                ganttList.value.push(datas);
              }
            });
          }
        }
      });
    }
  }
};

onMounted(async () => {
  isInitializing = true;
  initGantt();
  //添加taba栏
  gantt.config.columns = [
    {
      name: "text",
      label: "件号/件名称",
      align: "center",
      width: 200,
      editable: false,
    },
    {
      name: "start_date",
      label: "时间",
      align: "center",
      width: 120,
      editable: false,
      template: function (obj) {
        // 格式化日期（使用内置格式函数）
        const start = gantt.templates.task_date(obj.start_date);
        const end = gantt.templates.task_date(obj.end_date);
        return `${start} - ${end}`;
      },
    },
    {
      name: "duration",
      label: "天",
      align: "center",
      width: 50,
      editable: false,
    },
  ];
  await getGanttList();
  initConfig();
  await nextTick();
  if (ganttRef.value) {
    gantt.clearAll();

    // console.log("mounted 1111111111111111111");
    // 使用更可靠的事件监听方式
    gantt.attachEvent("onGanttReady", function () {
      // console.log("mounted 2222222222");
      setTimeout(selectFirstTask, 200);
    });
    gantt.init(ganttRef.value);
    gantt.parse({
      data: ganttList.value,
      silent: true,
    });
  }
  isInitializing = false;
});

let lastTaskData = null;
let updateDebounce = null;
let isUpdating = false;
gantt.attachEvent("onAfterTaskUpdate", async function (id, task) {
  // 初始化时，不需要更新
  if (isInitializing) {
    console.log("初始化阶段，跳过任务更新");
    return;
  }

  // 检查任务数据是否有效
  if (!task || !task.start_date || !task.end_date) {
    console.log("任务数据无效，跳过更新");
    return;
  }

  // 如果数据相同，则不需要更新
  if (JSON.stringify(task) == JSON.stringify(lastTaskData)) {
    return;
  }

  // 检查当前任务是否属于当前选中的计划
  const currentTasks = ganttList.value.map((item) => item.id);
  if (!currentTasks.includes(task.id)) {
    console.log("任务不属于当前计划，跳过更新");
    return;
  }

  // console.log(task, "task1111111111");
  console.log(props.checkRow.orderNumber, "props.checkRow.orderNumber");
  lastTaskData = { ...task };

  clearTimeout(updateDebounce);
  updateDebounce = setTimeout(async () => {
    if (isUpdating) return;

    isUpdating = true;
    try {
      await updateGantts(task);
    } finally {
      isUpdating = false;
    }
  }, 500); // 500ms防抖延迟
});

const loading = ref(false);
const updateGantts = async (task) => {
  // console.log("更新任务11111111111", loading.value);
  if (loading.value) return;
  // console.log("更新任务2222222222", loading.value);
  loading.value = true;
  // 计算前一天 甘特图结束日期会+1天
  const yesterday = getPreviousDay(task.end_date);
  // console.log(task, "task.componentEndDate");
  const componentEndDate = parseCompactDate(task.componentEndDate);
  // console.log(yesterday, componentEndDate);
  if (isBefore(yesterday, componentEndDate)) {
    ElMessage.error("节点结束时间晚于主计划交期");
  }
  // componentEndDate主计划交期 lastNodeEndDate比较结束时间
  const data = {
    planStartDate: formatDate(task.start_date),
    billNumber: props.checkRow.billNumber,
    orderNumber: props.checkRow.orderNumber,
    nodeId: task.id,
    planEndDate: formatDate(yesterday),
  };
  try {
    const res = await updateGantt(data);
    if (res.code == 200) {
      console.log("更新甘特图");
      loading.value = false;
    } else {
      console.log("更新甘特图失败");
    }
  } catch (error) {
    console.error("更新甘特图失败:", error);
    // proxy.$message.error("更新甘特图失败: " + error.message);
  } finally {
    // 此时不允许更新甘特图至第一行
    shouldSelect.value = false;
    await getGanttList();
    // 获取当前水平滚动位置
    const scrollLeft = gantt.getScrollState().x;
    // 获取垂直滚动位置
    const scrollTop = gantt.getScrollState().y;
    console.log("滚动位置：", scrollLeft, scrollTop);
    // 刷新甘特图
    gantt.clearAll();
    gantt.parse({
      data: ganttList.value,
      links: [],
    });
    gantt.render(); // 显式调用渲染
    // 滚动到指定位置
    if (scrollLeft && scrollTop) {
      gantt.scrollTo(scrollLeft, scrollTop);
    }
    console.log("更新甘特图结束1111");
    shouldSelect.value = true;
    loading.value = false;
  }
};
function isBefore(date1, date2) {
  return new Date(date1) > new Date(date2);
}

function parseCompactDate(dateStr) {
  // console.log(dateStr, "dateStr");
  if (!/^\d{8}$/.test(dateStr)) {
    throw new Error("日期格式必须为YYYYMMDD");
  }

  const year = parseInt(dateStr.substring(0, 4));
  const month = parseInt(dateStr.substring(4, 6)) - 1; // 月份从0开始
  const day = parseInt(dateStr.substring(6, 8));

  return new Date(year, month, day);
}

const getPreviousDay = (dateInput) => {
  // 解析输入日期
  // console.log(dateInput, "dateInput1111111");
  const date =
    typeof dateInput === "string"
      ? new Date(dateInput)
      : new Date(dateInput.getTime());
  if (isNaN(date.getTime())) {
    throw new Error("无效的日期输入");
  }
  // console.log(date, "date 11111111");
  // 创建新日期对象并减去一天
  const previousDay = new Date(date);
  previousDay.setDate(previousDay.getDate() - 1);
  // console.log(previousDay, "previousDay 111111111");
  return previousDay;
};
// 自动调整时间范围
function adjustTimeScale() {
  const tasks = gantt.getTasks();
  let minDate = new Date(gantt.getState().min_date);
  let maxDate = new Date(gantt.getState().max_date);

  tasks.forEach((task) => {
    const start = new Date(task.start_date);
    const end = new Date(task.end_date);
    if (start < minDate) minDate = start;
    if (end > maxDate) maxDate = end;
  });

  gantt.config.start_date = new Date(minDate.setMonth(minDate.getMonth() - 30));
  gantt.config.end_date = new Date(maxDate.setMonth(maxDate.getMonth() + 30));

  gantt.render();
}

// adjustTimeScale();

const initConfig = () => {
  gantt.plugins({
    auto_scheduling: true,
  });

  // gantt.config.layout = {
  //   css: "gantt_container",
  //   rows: [
  //     {
  //       cols: [
  //         { view: "grid", scrollX: "scrollHor", scrollY: "scrollVer" },
  //         { view: "timeline", scrollX: "scrollHor", scrollY: "scrollVer" },
  //         { view: "scrollbar", id: "scrollVer" },
  //       ],
  //     },
  //     { view: "scrollbar", id: "scrollHor" }, // 确保这行存在
  //   ],
  // };
  // 设置可见时间范围
  let startYear = new Date(maxStartDate.value).getFullYear();
  let startMon = new Date(maxStartDate.value).getMonth();
  let startDay = new Date(maxStartDate.value).getDate();
  let endYear = new Date(maxEndDate.value).getFullYear();
  let endMon = new Date(maxEndDate.value).getMonth();
  let endDay = new Date(maxEndDate.value).getDate();
  gantt.config.start_date = new Date(startYear, startMon, startDay); // 2023-01-01
  gantt.config.end_date = new Date(endYear, endMon, endDay); // 2023-12-31

  // 可滚动
  gantt.config.autosize = false;
  // 启用水平滚动功能
  gantt.config.show_tasks_outside_timescale = true; // 显示时间范围外的任务
  gantt.config.scroll_on_load = false; // 禁用加载时自动滚动
  // gantt.config.scrollbar = true; // 明确启用滚动条
  gantt.config.fit_tasks = false; // 避免自动压缩任务宽度
  // gantt.config.grid_elastic_columns = false; // 关闭弹性列（强制显示滚动条）
  // 扩大可拖动区域 - 修改这里
  // const oneDay = 24 * 60 * 60 * 1000; // 一天的毫秒数
  // gantt.config.drag_area = {
  //   before_start: 30 * oneDay, // 开始时间前允许拖动30天
  //   after_end: 30 * oneDay, // 结束时间后允许拖动30天
  // };
  // console.log("Drag area set to:", gantt.config.drag_area);
  // // gantt.config.auto_types = true;
  // gantt.config.auto_scheduling = true;
  // gantt.config.auto_scheduling_compatibility = true;
  gantt.locale.labels.section_split = "Display";
  gantt.config.lightbox.project_sections = [
    {
      name: "description",
      height: 70,
      map_to: "text",
      type: "textarea",
      focus: true,
    },
    {
      name: "split",
      type: "checkbox",
      map_to: "render",
      options: [{ key: "split", label: "Split Task" }],
    },
    { name: "time", type: "duration", readonly: true, map_to: "auto" },
  ];
  gantt.config.min_column_width = 25;
  gantt.config.duration_unit = "day";
  gantt.config.scale_height = 55;
  gantt.config.row_height = 48;
  gantt.config.xml_date = "%Y-%m-%d";
  gantt.templates.tooltip_date_format = gantt.date.date_to_str("%Y-%m-%d");
  // gantt.config.work_time = true;
  // 显示任务区域
  // gantt.showDate(ganttList.value[0].start_date);

  // gantt.config.scroll_size = 20; // 设置滚动条大小
  // gantt.config.scrollable = true; // 启用滚动
  // gantt.config.auto_scroll = true; // 启用自动滚动

  gantt.config.scales = [
    {
      unit: "month",
      step: 1,
      format: function (date) {
        // 显示年份和汉字月份（如：2023年一月）
        const year = date.getFullYear();
        const month = date.getMonth();
        const nowYear = new Date().getFullYear();
        let title;
        const monthNames = [
          "一月",
          "二月",
          "三月",
          "四月",
          "五月",
          "六月",
          "七月",
          "八月",
          "九月",
          "十月",
          "十一月",
          "十二月",
        ];
        if (year == nowYear) {
          title = monthNames[month];
        } else {
          title = year + "年 " + "&nbsp" + "&nbsp" + monthNames[month];
        }
        return title;
      },
    },
    // {unit: "week", step: 1, format: weekScaleTemplate},
    { unit: "day", step: 1, format: "%d" },
  ];
  // 日期格式化（可选）
  gantt.templates.task_date = function (date) {
    return gantt.date.date_to_str("%m-%d")(date);
  };

  // 根据isFixed属性设置任务条颜色
  gantt.templates.task_class = function (start, end, task) {
    if (task.id) {
      const data = ganttList.value.find((item) => item.id === task.id);
      if (data.isFixed === "1") {
        return "fixed-task";
      }
    }
    return "";
  };

  // 用户右键点击任务条时触发
  gantt.attachEvent("onContextMenu", async (id, linkId, e) => {
    // 首先屏蔽浏览器的右键功能
    e.preventDefault();
    if (id) {
      // 更新菜单位置
      menuPosition.value = {
        left: `${e.clientX}px`,
        top: `${e.clientY}px`,
      };
      contextMenuId.value = id;
      // 显示菜单
      showContextMenu.value = true;

      // 添加全局点击监听关闭菜单
      const closeMenu = (e) => {
        if (!e.target.closest(".gantt-context-menu")) {
          showContextMenu.value = false;
          document.removeEventListener("click", closeMenu);
        }
      };
      document.addEventListener("click", closeMenu);
    }
    return false;
  });

  // 监听拖拽事件
  gantt.attachEvent("onAfterTaskDrag", (id, mode, e) => {
    console.log("onAfterTaskDrag", id, mode, e);
    return true;
  });
};

const initGantt = () => {
  gantt.i18n.setLocale({
    date: {
      month_full: [
        "一月",
        "二月",
        "三月",
        "四月",
        "五月",
        "六月",
        "七月",
        "八月",
        "九月",
        "十月",
        "十一月",
        "十二月",
      ],
      month_short: [
        "1月",
        "2月",
        "3月",
        "4月",
        "5月",
        "6月",
        "7月",
        "8月",
        "9月",
        "10月",
        "11月",
        "12月",
      ],
      day_full: [
        "星期日",
        "星期一",
        "星期二",
        "星期三",
        "星期四",
        "星期五",
        "星期六",
      ],
      day_short: ["日", "一", "二", "三", "四", "五", "六"],
    },
    labels: {
      new_task: "新建任务",
      icon_save: "保存",
      icon_cancel: "取消",
      icon_details: "详情",
      icon_edit: "编辑",
      icon_delete: "删除",
      confirm_closing: "",
      confirm_deleting: "确定删除任务吗？",
      section_description: "描述",
      section_time: "时间范围",
      section_type: "类型",
      column_text: "任务名称",
      column_start_date: "开始时间",
      column_duration: "持续时间",
      column_add: "",
      link: "关联",
      confirm_link_deleting: "将被删除",
      link_start: " (开始)",
      link_end: " (结束)",
      minutes: "分钟",
      hours: "小时",
      days: "天",
      weeks: "周",
      months: "月",
      years: "年",
      button_ok: "确定",
      button_cancel: "取消",
      form_label: "任务名称",
      form_duration: "持续时间",
      form_description: "描述",
      form_type: "类型",
      form_progress: "进度",
      form_start_date: "开始日期",
      form_end_date: "结束日期",
    },
  });
};
// 选择第一个任务
const selectFirstTask = () => {
  // 如果不应当选中，直接返回
  if (!shouldSelect.value) {
    return;
  }
  // 使用更可靠的方法选择第一个任务
  if (ganttList.value && ganttList.value.length > 0) {
    // 找到第一个根级任务（parent为0的任务）
    const firstRootTask = ganttList.value.find((task) => task.parent === 0);

    if (firstRootTask) {
      // 使用setTimeout确保在DOM更新后执行
      setTimeout(() => {
        try {
          gantt.selectTask(firstRootTask.id);
          gantt.showTask(firstRootTask.id);
          // console.log("成功选中第一个任务:", firstRootTask.id);
        } catch (error) {
          console.error("选中任务失败:", error);
        }
      }, 100);
    } else {
      // 如果没有根级任务，选择列表中的第一个任务
      setTimeout(() => {
        try {
          gantt.selectTask(ganttList.value[0].id);
          gantt.showTask(ganttList.value[0].id);
          // console.log("成功选中第一个任务:", ganttList.value[0].id);
        } catch (error) {
          console.error("选中任务失败:", error);
        }
      }, 100);
    }
  } else {
    console.log("没有任务可供选择");
  }
};

// 组件卸载时清理事件监听器
onUnmounted(() => {
  // 清除防抖定时器
  if (updateDebounce) {
    clearTimeout(updateDebounce);
  }

  // 移除甘特图事件监听器
  gantt.detachAllEvents();
});

// 选中变化 重新加载甘特图
watch(
  () => props.checkRow.planId,
  () => {
    isInitializing = true;
    // 清除之前的防抖定时器
    if (updateDebounce) {
      clearTimeout(updateDebounce);
      updateDebounce = null;
    }
    getGanttList().then(() => {
      // gantt.init(ganttRef.value);
      gantt.clearAll();
      initConfig();
      gantt.init(ganttRef.value);
      gantt.parse({
        data: ganttList.value,
        links: [],
      });
      // 使用onGanttReady事件确保在甘特图完全准备好后选中任务
      // gantt.attachEvent("onGanttReady", function () {
      //   setTimeout(selectFirstTask, 200);
      //   // 只执行一次
      //   gantt.detachEvent("onGanttReady");
      // });
      // 使用更可靠的事件监听方式
      // console.log("watch 1111111111111111111");
      const checkRenderComplete = () => {
        if (gantt.isTaskExists(ganttList.value[0]?.id)) {
          // console.log("watch 222222222222222");
          selectFirstTask();
          isInitializing = false;
        } else {
          // 如果任务尚未渲染完成，继续检查
          setTimeout(checkRenderComplete, 50);
        }
      };

      // 开始检查渲染状态
      setTimeout(checkRenderComplete, 100);
      // 数据加载完成后延迟设置 isInitializing 为 false
      // setTimeout(() => {
      //   isInitializing = false;
      // }, 300); // 给足够的时间确保甘特图渲染完成
    });
    loading.value = false;
  },
  { deep: true }
);

// 点击固定节点/取消固定节点响应的事件
const handleFixed = async (isFixed) => {
  if (isFixed) {
    // 调用固定/取消固定节点接口
    console.log("点击固定节点/取消固定节点响应的事件");
    try {
      const params = {
        nodeId: contextMenuId.value,
        isFixed: isFixed,
      };
      const res = await updateFixed(params);
      if (res.code === 200) {
        // 刷新列表
        await getGanttList();
        ElMessage.success("固定节点成功！");
      }
    } catch (error) {
      console.error(error);
    }
  }
};
</script>

<style scoped>
#gantt {
  width: 300px;
}

:deep(.gantt_scale_cell) {
  width: 30px;
}
:deep(.gantt_layout_cell) {
  border-radius: 8px;
  overflow: auto !important;
}

:deep(.gantt_grid_scale) {
  border-top-left-radius: 8px;
  background-color: #3f444d;
  color: #ffffff;
  border: none !important;
  text-align: left !important;
  box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
    -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
    2px 2px 4px 0px rgba(0, 0, 0, 0.75);
}
:deep(.gantt_tree_content) {
  text-align: left !important;
}
:deep(.gantt_task_scale) {
  border-top-right-radius: 8px;
  background-color: #3f444d;
  color: #ffffff;
  border: #3f444d 1px solid;
  border: none !important;
  font-size: 14px;
  box-shadow: -2px 2px 2px 0px rgba(255, 255, 255, 0.25) inset,
    -2px -2px 8.2px 0px rgba(59, 68, 81, 0.75),
    2px 2px 4px 0px rgba(0, 0, 0, 0.75);
}
:deep(.gantt_task_content) {
  font-size: 14px;
  /* text-align: left !important; */
  text-align: center !important;
  z-index: 10;
  pointer-events: auto;
  /* margin-left: 7px; */
}
:deep(#gantt_container) {
  width: 100%;
  border: 1px solid #ddd;
}

/* 隐藏所有任务条上的控制点 */
:deep(.gantt_link_point) {
  display: none !important;
}

/* 隐藏任务栏上的悬浮小圆圈 */
:deep(.gantt_task_line .gantt_task_progress_drag) {
  display: none !important;
}

:deep(.gantt_task_line),
:deep(.gantt_bar_task),
:deep(.gantt_split_child) {
  border-radius: 20px;
  /* padding: 0 3px 0 3px; */
}

:deep(.gantt_scale_line .gantt_scale_cell) {
  color: #469cd5;
}
:deep(.gantt_grid_head_cell) {
  color: #469cd5;
}

:deep(.gantt_container) {
  overflow: hidden !important;
}

:deep(.gantt_layout_content) {
  overflow: auto !important;
}

:deep(.gantt_hor_scroll) {
  overflow-x: auto !important;
  height: 12px !important;
}

:deep(.gantt_container ::-webkit-scrollbar) {
  height: 12px !important;
  width: 12px !important;
}

.gantt_task_content {
  z-index: 10;
  pointer-events: auto;
}

:deep(.gantt_task_line) {
  margin-right: 5px; /* 增加任务间间距 */
}
:deep(.gantt_grid_head_cell) {
  font-size: 14px;
}
:deep(.gantt_cell) {
  font-size: 14px;
}

.custom-context-menu {
  position: fixed;
  z-index: 99999;
  background: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  border-radius: 4px;
  padding: 5px 0;
  overflow: hidden;
  min-width: 150px;

  .menu-item {
    padding: 10px 15px;
    cursor: pointer;
    color: #272f38;
    transition: background-color 0.2s;

    &:hover {
      background-color: #f5f5f5;
      color: #00558d;
    }
  }
}

/* 固定节点的绿色样式 */
:deep(.fixed-task) {
  background-color: #febf3b !important;
  border-color: #febf3b !important;
}
</style>
