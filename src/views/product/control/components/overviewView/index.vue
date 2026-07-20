<template>
    <div class="right-panel-container">
        <div class="right-hearder">
            <div class="banner" ref="bannerRef">
            <el-carousel
                trigger="click"
                ref="carouse"
                :key="carouselKey"
                @change="handleCarouselChange"
                height="324px"
                style="border-radius: 8px"
                arrow="never"
            >
                <el-carousel-item
                style="border-radius: 8px"
                v-for="fit in fits"
                :key="fit.id"
                >
                <el-image
                    :src="fit.url"
                    style="width: 100%; height: 100%"
                />
                </el-carousel-item>
            </el-carousel>

            <!-- 自定义左右箭头 -->
            <div class="custom-arrow custom-arrow-left" @click="prevSlide">
                <img src="@/assets/tab/arrow-left.png" alt="Previous" />
            </div>
            <div class="custom-arrow custom-arrow-right" @click="nextSlide">
                <img src="@/assets/tab/arrow-right.png" alt="Next" />
            </div>
            </div>
            <div class="card">
            <div class="title" style="margin-left: 6px">热处理卡工艺</div>
            <div class="content">
                <div v-for="item in 10" class="rechuli">
                <img src="@/assets/tab/rechuli.png" />
                <div>HT0689278</div>
                </div>
            </div>
            <div class="tab-container" style="margin-left: 6px">
                <div
                v-for="item in tabList"
                class="tab-item"
                :class="{ active: item.value === activeCard }"
                @click="changeTab(item)"
                >
                {{ item.name }}
                </div>
            </div>
            <div>
                <CustomTableE
                :showSelectionColumn="false"
                :data="dialogData"
                :columns="dialogColumns"
                height="125px"
                >
                </CustomTableE>
            </div>
            </div>
        </div>
        <!-- <el-divider /> -->
        <div class="right-bottom">
            <div v-for="item in dataList" class="tableItem">
            <div class="title">
                <div class="name">{{ item.name }}</div>
                <div>
                <el-progress
                    color="#1890FF"
                    :show-text="true"
                    :percentage="50"
                    :format="() => `${item.complete}/${item.total}`"
                >
                </el-progress>
                <!-- <span>{{ item.complete }}/{{ item.total }}</span> -->
                </div>
            </div>
            <div class="content">
                <div v-for="ele in item.children" class="gezi">
                <div
                    class="gezi-title"
                    :class="{ isGreen: ele?.isGreen == 1 }"
                >
                    {{ ele.name }}
                </div>
                <div class="gezi-content">
                    <div class="left">
                    <div
                        v-for="ele1 in ele.children"
                        class="gezi-item"
                        :style="{
                        backgroundColor: getStatusColor(ele1.status),
                        }"
                    >
                        {{ ele1.name }}
                        <div v-if="ele.status == 6">!</div>
                        <div v-if="ele.status == 7">!!</div>
                    </div>
                    </div>
                    <div
                    class="right"
                    :style="{
                        backgroundColor: getBackgroundColor(ele.wusunStatus),
                    }"
                    >
                    <div v-if="ele.wusunStatus == 3">!</div>
                    <div v-if="ele.wusunStatus == 4">!!</div>
                    </div>
                </div>
                </div>
            </div>
            </div>
        </div>
    </div>
</template>
<script setup>
import { ref, computed, onMounted, reactive } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import CustomTableE from "@/components/CustomTableL/index.vue";

// 导入SVG图标
import one from "@/assets/node/1.png";
import two from "@/assets/node/2.png";
import three from "@/assets/node/3.jpg";
import four from "@/assets/node/4.png";
const activeCard = ref("1");
const tabList = ref([
  {
    id: 1,
    name: "设计参考",
    value: "1",
  },
  {
    id: 2,
    name: "焊口统计",
    value: "2",
  },
  {
    id: 3,
    name: "工时统计",
    value: "3",
  },
  {
    id: 4,
    name: "质量统计",
    value: "4",
  },
]);
const dialogData = ref([
  {
    orderNumber: "1",
    billNumber: "过热蒸汽",
    componentName: "150<T≤200",
    fujian: "1.6<P<2.5",
    quzheng: "30",
    youxiao: "20",
  },
  {
    orderNumber: "1",
    billNumber: "高温热水",
    componentName: "150<T≤200",
    fujian: "1.6<P<2.5",
    quzheng: "20",
    youxiao: "18",
  },
]);
const dataList = ref([
  {
    name: "A",
    id: "1",
    total: "20",
    complete: "8",
    children: [
      {
        name: "A1",
        id: "11",
        status: "1",
        wusunStatus: "3",
        children: [
          {
            name: "1",
            status: "1",
          },
          {
            name: "2",
            status: "2",
          },
        ],
      },
      {
        name: "A2",
        id: "11",
        status: "1",
        wusunStatus: "1",
        children: [
          {
            name: "1",
            status: "3",
          },
          {
            name: "2",
            status: "4",
          },
          {
            name: "3",
            status: "5",
          },
        ],
      },
      {
        name: "A3",
        id: "11",
        status: "1",
        wusunStatus: "4",
        children: [
          {
            name: "1",
            status: "6",
          },
          {
            name: "2",
            status: "7",
          },
          {
            name: "3",
            status: "3",
          },
          {
            name: "4",
            status: "5",
          },
        ],
      },
      {
        name: "A11",
        id: "11",
        status: "1",
        wusunStatus: "3",
        children: [
          {
            name: "1",
            status: "1",
          },
          {
            name: "2",
            status: "2",
          },
        ],
      },
      {
        name: "A20",
        id: "11",
        status: "1",
        wusunStatus: "1",
        children: [
          {
            name: "1",
            status: "3",
          },
          {
            name: "2",
            status: "4",
          },
          {
            name: "3",
            status: "5",
          },
        ],
      },
      {
        name: "A3",
        id: "11",
        status: "1",
        wusunStatus: "4",
        children: [
          {
            name: "1",
            status: "6",
          },
          {
            name: "2",
            status: "7",
          },
          {
            name: "3",
            status: "3",
          },
          {
            name: "4",
            status: "5",
          },
        ],
      },
      {
        name: "A1",
        id: "11",
        status: "1",
        wusunStatus: "3",
        children: [
          {
            name: "1",
            status: "1",
          },
          {
            name: "2",
            status: "2",
          },
        ],
      },
      {
        name: "A2",
        id: "11",
        status: "1",
        wusunStatus: "1",
        children: [
          {
            name: "1",
            status: "3",
          },
          {
            name: "2",
            status: "4",
          },
          {
            name: "3",
            status: "5",
          },
        ],
      },
      {
        name: "A3",
        id: "11",
        status: "1",
        wusunStatus: "4",
        children: [
          {
            name: "1",
            status: "6",
          },
          {
            name: "2",
            status: "7",
          },
          {
            name: "3",
            status: "3",
          },
          {
            name: "4",
            status: "5",
          },
        ],
      },
      {
        name: "A1",
        id: "11",
        status: "1",
        wusunStatus: "3",
        children: [
          {
            name: "1",
            status: "1",
          },
          {
            name: "2",
            status: "2",
          },
        ],
      },
      {
        name: "A2",
        id: "11",
        status: "1",
        wusunStatus: "1",
        children: [
          {
            name: "1",
            status: "3",
          },
          {
            name: "2",
            status: "4",
          },
          {
            name: "3",
            status: "5",
          },
        ],
      },
      {
        name: "A3",
        id: "11",
        status: "1",
        wusunStatus: "4",
        children: [
          {
            name: "1",
            status: "6",
          },
          {
            name: "2",
            status: "7",
          },
          {
            name: "3",
            status: "3",
          },
          {
            name: "4",
            status: "5",
          },
        ],
      },
      {
        name: "A1",
        id: "11",
        status: "1",
        wusunStatus: "3",
        children: [
          {
            name: "1",
            status: "1",
          },
          {
            name: "2",
            status: "2",
          },
        ],
      },
      {
        name: "A2",
        id: "11",
        status: "1",
        wusunStatus: "1",
        children: [
          {
            name: "1",
            status: "3",
          },
          {
            name: "2",
            status: "4",
          },
          {
            name: "3",
            status: "5",
          },
        ],
      },
      {
        name: "A3",
        id: "11",
        status: "1",
        wusunStatus: "4",
        children: [
          {
            name: "1",
            status: "6",
          },
          {
            name: "2",
            status: "7",
          },
          {
            name: "3",
            status: "3",
          },
          {
            name: "4",
            status: "5",
          },
        ],
      },
      {
        name: "A1",
        id: "11",
        status: "1",
        wusunStatus: "3",
        children: [
          {
            name: "1",
            status: "1",
          },
          {
            name: "2",
            status: "2",
          },
        ],
      },
      {
        name: "A2",
        id: "11",
        status: "1",
        wusunStatus: "1",
        children: [
          {
            name: "1",
            status: "3",
          },
          {
            name: "2",
            status: "4",
          },
          {
            name: "3",
            status: "5",
          },
        ],
      },
      {
        name: "A3",
        id: "11",
        status: "1",
        wusunStatus: "4",
        children: [
          {
            name: "1",
            status: "6",
          },
          {
            name: "2",
            status: "7",
          },
          {
            name: "3",
            status: "3",
          },
          {
            name: "4",
            status: "5",
          },
        ],
      },
      {
        name: "A1",
        id: "11",
        status: "1",
        wusunStatus: "3",
        children: [
          {
            name: "1",
            status: "1",
          },
          {
            name: "2",
            status: "2",
          },
        ],
      },
      {
        name: "A2",
        id: "11",
        status: "1",
        wusunStatus: "1",
        children: [
          {
            name: "1",
            status: "3",
          },
          {
            name: "2",
            status: "4",
          },
          {
            name: "3",
            status: "5",
          },
        ],
      },
      {
        name: "A3",
        id: "11",
        status: "1",
        wusunStatus: "4",
        children: [
          {
            name: "1",
            status: "6",
          },
          {
            name: "2",
            status: "7",
          },
          {
            name: "3",
            status: "3",
          },
          {
            name: "4",
            status: "5",
          },
        ],
      },
      {
        name: "A1",
        id: "11",
        status: "1",
        wusunStatus: "3",
        children: [
          {
            name: "1",
            status: "1",
          },
          {
            name: "2",
            status: "2",
          },
        ],
      },
      {
        name: "A2",
        id: "11",
        status: "1",
        wusunStatus: "1",
        children: [
          {
            name: "1",
            status: "3",
          },
          {
            name: "2",
            status: "4",
          },
          {
            name: "3",
            status: "5",
          },
        ],
      },
      {
        name: "A3",
        id: "11",
        status: "1",
        wusunStatus: "4",
        children: [
          {
            name: "1",
            status: "6",
          },
          {
            name: "2",
            status: "7",
          },
          {
            name: "3",
            status: "3",
          },
          {
            name: "4",
            status: "5",
          },
        ],
      },
    ],
  },
  {
    name: "B",
    id: "1",
    total: "20",
    complete: "8",
    children: [
      {
        name: "B1",
        id: "11",
        status: "1",
        wusunStatus: "3",
        children: [
          {
            name: "1",
            status: "2",
          },
          {
            name: "2",
            status: "2",
          },
        ],
      },
      {
        name: "B2",
        id: "11",
        status: "1",
        wusunStatus: "2",
        children: [
          {
            name: "1",
            status: "3",
          },
          {
            name: "2",
            status: "4",
          },
          {
            name: "3",
            status: "3",
          },
        ],
      },
      {
        name: "B3",
        id: "11",
        status: "1",
        wusunStatus: "4",
        children: [
          {
            name: "1",
            status: "3",
          },
          {
            name: "2",
            status: "3",
          },
          {
            name: "3",
            status: "4",
          },
          {
            name: "4",
            status: "5",
          },
        ],
      },
    ],
  },
  {
    name: "C",
    id: "1",
    total: "20",
    complete: "8",
    children: [
      {
        name: "C1",
        id: "11",
        status: "1",
        isGreen: "1",
        wusunStatus: "2",
        children: [
          {
            name: "1",
            status: "5",
          },
          {
            name: "2",
            status: "5",
          },
        ],
      },
      {
        name: "C2",
        id: "11",
        status: "1",
        isGreen: "1",
        wusunStatus: "2",
        children: [
          {
            name: "1",
            status: "5",
          },
          {
            name: "2",
            status: "5",
          },
          {
            name: "3",
            status: "5",
          },
        ],
      },
      {
        name: "C3",
        id: "11",
        status: "1",
        wusunStatus: "1",
        children: [
          {
            name: "1",
            status: "0",
          },
          {
            name: "2",
            status: "0",
          },
          {
            name: "3",
            status: "1",
          },
          {
            name: "4",
            status: "1",
          },
        ],
      },
    ],
  },
  {
    name: "D",
    id: "1",
    total: "20",
    complete: "8",
    children: [
      {
        name: "D1",
        id: "11",
        status: "1",
        wusunStatus: "3",
        children: [
          {
            name: "1",
            status: "2",
          },
          {
            name: "2",
            status: "2",
          },
        ],
      },
      {
        name: "D2",
        id: "11",
        status: "1",
        wusunStatus: "2",
        children: [
          {
            name: "1",
            status: "3",
          },
          {
            name: "2",
            status: "4",
          },
          {
            name: "3",
            status: "3",
          },
        ],
      },
      {
        name: "D3",
        id: "11",
        status: "1",
        wusunStatus: "4",
        children: [
          {
            name: "1",
            status: "3",
          },
          {
            name: "2",
            status: "3",
          },
          {
            name: "3",
            status: "4",
          },
          {
            name: "4",
            status: "5",
          },
        ],
      },
    ],
  },
  {
    name: "E",
    id: "1",
    total: "20",
    complete: "8",
    children: [
      {
        name: "E1",
        id: "11",
        status: "1",
        wusunStatus: "2",
        children: [
          {
            name: "1",
            status: "3",
          },
          {
            name: "2",
            status: "5",
          },
        ],
      },
      {
        name: "E2",
        id: "11",
        status: "1",
        wusunStatus: "1",
        children: [
          {
            name: "1",
            status: "0",
          },
          {
            name: "2",
            status: "2",
          },
          {
            name: "3",
            status: "1",
          },
        ],
      },
      {
        name: "E3",
        id: "11",
        status: "1",
        wusunStatus: "1",
        children: [
          {
            name: "1",
            status: "0",
          },
          {
            name: "2",
            status: "0",
          },
          {
            name: "3",
            status: "1",
          },
          {
            name: "4",
            status: "1",
          },
        ],
      },
    ],
  },
  {
    name: "E",
    id: "1",
    total: "20",
    complete: "8",
    children: [
      {
        name: "A1",
        id: "11",
        status: "1",
        wusunStatus: "3",
        children: [
          {
            name: "1",
            status: "2",
          },
          {
            name: "2",
            status: "2",
          },
        ],
      },
      {
        name: "A2",
        id: "11",
        status: "1",
        wusunStatus: "2",
        children: [
          {
            name: "1",
            status: "3",
          },
          {
            name: "2",
            status: "4",
          },
          {
            name: "3",
            status: "3",
          },
        ],
      },
      {
        name: "A3",
        id: "11",
        status: "1",
        wusunStatus: "4",
        children: [
          {
            name: "1",
            status: "3",
          },
          {
            name: "2",
            status: "3",
          },
          {
            name: "3",
            status: "4",
          },
          {
            name: "4",
            status: "5",
          },
        ],
      },
    ],
  },
  {
    name: "C",
    id: "1",
    total: "20",
    complete: "8",
    children: [
      {
        name: "A1",
        id: "11",
        status: "1",
        wusunStatus: "2",
        children: [
          {
            name: "1",
            status: "3",
          },
          {
            name: "2",
            status: "5",
          },
        ],
      },
      {
        name: "A2",
        id: "11",
        status: "1",
        wusunStatus: "1",
        children: [
          {
            name: "1",
            status: "0",
          },
          {
            name: "2",
            status: "2",
          },
          {
            name: "3",
            status: "1",
          },
        ],
      },
      {
        name: "A3",
        id: "11",
        status: "1",
        wusunStatus: "1",
        children: [
          {
            name: "1",
            status: "0",
          },
          {
            name: "2",
            status: "0",
          },
          {
            name: "3",
            status: "1",
          },
          {
            name: "4",
            status: "1",
          },
        ],
      },
    ],
  },
]);


const dialogColumns = ref([
  {
    label: "序号",
    prop: "orderNumber",
    width: 80,
  },
  {
    label: "热介质名称",
    prop: "billNumber",
    width: 120,
    readonly: true,
  },
  {
    label: "温度",
    prop: "componentName",
    width: 120,
    readonly: true,
  },
  {
    label: "压力",
    prop: "fujian",
    width: 120,
  },
  {
    label: "固定焊口",
    prop: "quzheng",
    width: 120,
  },
  {
    label: "转动焊口",
    prop: "youxiao",
    width: 120,
  },
]);

const fits = reactive([
  {
    id: 1,
    url: one,
  },
  {
    id: 2,
    url: two,
  },
  {
    id: 3,
    url: three,
  },
  {
    id: 4,
    url: four,
  },
]);
// 添加获取背景颜色的函数
const getBackgroundColor = (status) => {
  switch (status) {
    case "1":
      return "#ffffff"; // 白色 - 未完成状态
    case "2":
      return "#1BB64E"; // 绿色 - 已合格完成状态
    case "3":
      return "#FFCB9D"; // 橙色 - 异常
    case "4":
      return "#E45050"; // 红色 - NCR异常
    default:
      return "#ffffff"; // 默认白色J
  }
};

// getStatusColor
const getStatusColor = (status) => {
  switch (status) {
    case "1":
      return "#ffffff"; // 白色 - 未开始
    case "2":
      return "#FFCB9D"; // 橙色 - 焊接种
    case "3":
      return "#FFCB9D"; // 橙色 - 焊妥
    case "4":
      return "#86C3E8"; // 蓝色 - 已报检
    case "5":
      return "#1BB64E"; // 绿色 - 已报检
    case "6":
      return "#FFCB9D"; // 橙色 - 已报检
    case "7":
      return "#E45050"; // 红色 - 已报检
    default:
      return "#ffffff"; // 默认白色J
  }
};
// 添加响应式变量来跟踪当前激活的图片索引
const activeImageIndex = ref(0);
// 轮播图切换时调用
const handleCarouselChange = (index) => {
  activeImageIndex.value = index;
};

// 轮播图引用
const carouse = ref(null);

// 上一张
const prevSlide = () => {
  if (carouse.value) {
    carouse.value.prev();
  }
};

// 下一张
const nextSlide = () => {
  if (carouse.value) {
    carouse.value.next();
  }
};

const changeTab = (item) => {
  activeCard.value = item.value;
};


</script>


<style lang="scss" scoped src="./index.scss"></style>