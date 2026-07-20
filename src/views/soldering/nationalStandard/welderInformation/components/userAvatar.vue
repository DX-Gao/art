<template>

  <div class="user-info-head" @click="editCropper()">
    <el-image v-if="options.img" :src="url+options.img"  fit="fill" />
    <div v-else class="photo-placeholder">
      <el-icon :size="40"><Plus /></el-icon>
      <span>上传照片</span>
    </div>
    <el-dialog
      :title="title"
      v-model="open"
      width="800px"
      append-to-body
      @opened="modalOpened"
      @close="closeDialog"
    >
      <el-row>
        <el-col :xs="24" :md="12" :style="{ height: '350px' }">
          <vue-cropper
            ref="cropper"
            :img="options.img"
            :info="true"
            :autoCrop="options.autoCrop"
            :autoCropWidth="options.autoCropWidth"
            :autoCropHeight="options.autoCropHeight"
            :fixedBox="options.fixedBox"
            :outputType="options.outputType"
            @realTime="realTime"
            v-if="visible"
          />
        </el-col>
        <el-col :xs="24" :md="12" :style="{ height: '350px' }">
          <div class="avatar-upload-previews">
            <img :src="options.previews.url" :style="options.previews.img" />
          </div>
        </el-col>
      </el-row>
      <br />
      <el-row>
        <el-col :lg="2" :md="2">
          <el-upload
            action="#"
            :http-request="requestUpload"
            :show-file-list="false"
            :before-upload="beforeUpload"
          >
            <el-button>
              {{ $t("user.change") }}
              <el-icon class="el-icon--right"><Upload /></el-icon>
            </el-button>
          </el-upload>
        </el-col>
        <el-col :lg="{ span: 1, offset: 2 }" :md="2">
          <el-button icon="Plus" @click="changeScale(1)"></el-button>
        </el-col>
        <el-col :lg="{ span: 1, offset: 1 }" :md="2">
          <el-button icon="Minus" @click="changeScale(-1)"></el-button>
        </el-col>
        <el-col :lg="{ span: 1, offset: 1 }" :md="2">
          <el-button icon="RefreshLeft" @click="rotateLeft()"></el-button>
        </el-col>
        <el-col :lg="{ span: 1, offset: 1 }" :md="2">
          <el-button icon="RefreshRight" @click="rotateRight()"></el-button>
        </el-col>
        <el-col :lg="{ span: 2, offset: 6 }" :md="2">
          <el-button type="primary" @click="uploadImg()">{{
            $t("user.submit")
          }}</el-button>
        </el-col>
      </el-row>
    </el-dialog>
  </div>
</template>

<script setup>
import "vue-cropper/dist/index.css";
import { VueCropper } from "vue-cropper";
import { upload } from "@/api/GYHJZC003/index.js";
import { useI18n } from "vue-i18n";
const { t } = useI18n();

const { proxy } = getCurrentInstance();
const revimg = ref("");
const open = ref(false);
const visible = ref(false);
const title = ref(t("user.updateAvatar"));
const url = import.meta.env.VITE_APP_BASE_API;
const props = defineProps({
  pathUrl: {
    type:String,
    default:"",
  },
})
const emit = defineEmits([
  "uploadok"
]);
//图片裁剪数据
const options = reactive({
  img:props.pathUrl, // 裁剪图片的地址
  autoCrop: true, // 是否默认生成截图框
  autoCropWidth: 177, // 默认生成截图框宽度
  autoCropHeight: 210, // 默认生成截图框高度
  fixedBox: true, // 固定截图框大小 不允许改变
  outputType: "png", // 默认生成截图为PNG格式
  filename: "hgzz", // 文件名称
  previews: {}, //预览数据
});

/** 编辑头像 */
function editCropper() {
  open.value = true;
}

/** 打开弹出层结束时的回调 */
function modalOpened() {
  visible.value = true;
}

/** 覆盖默认上传行为 */
function requestUpload() {}

/** 向左旋转 */
function rotateLeft() {
  proxy.$refs.cropper.rotateLeft();
}

/** 向右旋转 */
function rotateRight() {
  proxy.$refs.cropper.rotateRight();
}

/** 图片缩放 */
function changeScale(num) {
  num = num || 1;
  proxy.$refs.cropper.changeScale(num);
}

/** 上传预处理 */
function beforeUpload(file) {
  if (file.type.indexOf("image/") == -1) {
    proxy.$modal.msgError(t("upload.error"));
  } else {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      options.img = reader.result;
      options.filename = file.name;
    };
  }
}

/** 上传图片 */
function uploadImg() {
  proxy.$refs.cropper.getCropBlob((data) => {
    let formData = new FormData();
    formData.append("file", data, options.filename);
    formData.append("pathName", "hgzz");
    upload(formData).then((response) => {
      open.value = false;
      revimg.value = response.fileName;
      emit("uploadok",response)
      proxy.$modal.msgSuccess(t("personal.success"));
      visible.value = false;
    });
  });
}

/** 实时预览 */
function realTime(data) {
  options.previews = data;
}
function openshow(data){
  options.img = data;
}
watch(() => props.pathUrl, (newVal) => {
  options.img = newVal;
}, { immediate: true });
/** 关闭窗口 */
function closeDialog() {
  options.img = props.pathUrl;
  options.visible = false;
}
// 暴露方法
defineExpose({
  openshow
})
</script>

<style lang="scss" scoped>
/*.user-info-head {
  position: relative;
  display: inline-block;
  height: 120px;
}*/
.avatar-upload-previews{
  position: absolute;
  top: 50%;
  transform: translate(50%, -50%);
  width: 177px;
  height: 210px;
  box-shadow: 0 0 4px #ccc;
  overflow: hidden;
}
.user-info-head {
  width: 120px;
  height: 160px;
  border: 2px dashed #8a9bb0;
  border-radius: 8px;
  background-color: rgba(255, 255, 255, 0.1);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  img{
    width: 100%;
    height:auto;
  }
  &:hover {
    border-color: #469cd5;
    background-color: rgba(255, 255, 255, 0.15);
  }

  .photo-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 6px;
  }

  .photo-placeholder {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    color: #8a9bb0;

    span {
      font-size: 12px;
    }
  }
}
.photo-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: #8a9bb0;

  span {
    font-size: 12px;
  }
}
/*.user-info-head:hover:after {
  content: "+";
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  color: #eee;
  background: rgba(0, 0, 0, 0.5);
  font-size: 24px;
  font-style: normal;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  cursor: pointer;
  line-height: 110px;
}*/
</style>
