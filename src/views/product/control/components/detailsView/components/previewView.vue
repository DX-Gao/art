<template>
    <el-dialog
      v-model="imgVisible"
      :title="mode[typeName]"
      width="40%"
      @close="handleCloseDialog"
      style="background-color: #1d1e1f"
    >
    <div class="banner" v-if="typeName=='orderNo'">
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

      <div class="content" v-else>
        <div class="imgList"  >
            <img :src="f12" alt="">
        </div>
      </div>

    </el-dialog>
</template>
<script setup>

import { ref, computed, onMounted, reactive,defineEmits } from "vue";
import f12 from "@/assets/node/12.jpeg";
import one from "@/assets/node/1.png";
import two from "@/assets/node/2.png";
import three from "@/assets/node/3.jpg";
import four from "@/assets/node/4.png";
const imgVisible = ref(false)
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
const mode = ref({
    orderNo:"接头总图",
    detailsNo:"接头细节图",
    wps:"查看",
})
const typeName = ref('orderNo')
const detailsData = ref(null)

const open = (type,row)=>{
    imgVisible.value = true
    typeName.value = type
    detailsData.value = row
}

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





// 关闭弹窗
const handleCloseDialog = ()=>{
    imgVisible.value = false

}

defineExpose({
    open

});

</script>

<style lang="scss" scoped>
.content{
    height: 70vh;

    overflow: auto;
}
.imgList{
    width: 100%;
    margin-bottom: 10px;
    img{
        width: 100%;
    }
}

.banner {
    position: relative;

    // 自定义箭头样式
    .custom-arrow {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      width: 40px;
      height: 171px;
      // border-radius: 50%;
      // background-color: rgba(31, 45, 61, 0.7);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      z-index: 10;
      transition: all 0.3s ease;

      img {
        width: 100%;
        height: 100%;
      }

      &:hover {
        // background-color: rgba(31, 45, 61, 0.9);
        // transform: translateY(-50%) scale(1.1);
      }

      &-left {
        left: 0px;
      }

      &-right {
        right: 0px;
      }
    }

    // 隐藏默认箭头
    :deep(.el-carousel) {
      .el-carousel__arrow {
        display: none !important;
      }
    }
  }
</style>
