<template>
  <div class="app-container">
    <el-row :gutter="20">
      <el-col :span="6" :xs="24">
        <div
          style="
            border-radius: 10px;
            /* background: #3f444d;
            box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
              4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
              -4px -4px 10px 0px rgba(59, 68, 81, 0.5),
              6px 6px 10px 0px rgba(0, 0, 0, 0.5);
            padding: 15px; */
          "
        >
          <div
            class="panel-detail"
            style="background-color: #3f444d; box-shadow: none"
          >
            <el-card class="box-card">
              <template v-slot:header>
                <div class="clearfix">
                  <span>{{ $t("personal.info") }}</span>
                </div>
              </template>
              <div>
                <div class="text-center">
                  <userAvatar />
                </div>
                <ul class="list-group list-group-striped">
                  <li class="list-group-item">
                    <svg-icon icon-class="user" />{{ $t("personal.userName") }}
                    <div class="pull-right">{{ state.user.userName }}</div>
                  </li>
                  <li class="list-group-item">
                    <svg-icon icon-class="phone" />{{
                      $t("personal.phonenumber")
                    }}
                    <div class="pull-right">{{ state.user.phonenumber }}</div>
                  </li>
                  <li class="list-group-item">
                    <svg-icon icon-class="email" />{{ $t("personal.email") }}
                    <div class="pull-right">{{ state.user.email }}</div>
                  </li>
                  <li class="list-group-item">
                    <svg-icon icon-class="tree" />{{ $t("personal.dept") }}
                    <div class="pull-right" v-if="state.user.dept">
                      {{ state.user.dept.deptName }} / {{ state.postGroup }}
                    </div>
                  </li>
                  <li class="list-group-item">
                    <svg-icon icon-class="peoples" />{{
                      $t("personal.roleGroup")
                    }}
                    <div class="pull-right">{{ state.roleGroup }}</div>
                  </li>
                  <li class="list-group-item">
                    <svg-icon icon-class="date" />{{
                      $t("personal.createTime")
                    }}
                    <div class="pull-right">{{ state.user.createTime }}</div>
                  </li>
                </ul>
              </div>
            </el-card>
          </div>
        </div>
      </el-col>
      <el-col :span="18" :xs="24">
        <el-card class="box-card">
          <template v-slot:header>
            <div class="clearfix">
              <span>{{ $t("personal.basic") }}</span>
            </div>
          </template>
          <el-tabs v-model="activeTab">
            <el-tab-pane :label="t('personal.basic')" name="userinfo">
              <userInfo :user="state.user" />
            </el-tab-pane>
            <el-tab-pane :label="t('personal.changPassword')" name="resetPwd">
              <resetPwd />
            </el-tab-pane>
          </el-tabs>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup name="Profile">
import userAvatar from "./userAvatar";
import userInfo from "./userInfo";
import resetPwd from "./resetPwd";
import { getUserProfile } from "@/api/system/user";
import { useI18n } from "vue-i18n";
const { t } = useI18n();

const activeTab = ref("userinfo");
const state = reactive({
  user: {},
  roleGroup: {},
  postGroup: {},
});

function getUser() {
  getUserProfile().then((response) => {
    state.user = response.data;
    state.roleGroup = response.roleGroup;
    state.postGroup = response.postGroup;
  });
}

getUser();
</script>
<style scoped>
.box-card {
  background-color: #3f444d;
  box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
    4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset,
    -4px -4px 10px 0px rgba(59, 68, 81, 0.5),
    6px 6px 10px 0px rgba(0, 0, 0, 0.5);
  border-radius: 10px;

  :deep(.el-card__header) {
    padding: 12px 20px;
    border-bottom: 1px solid #2c3038;
  }

  :deep(.el-card__body) {
    padding: 20px;
  }
  :deep(.el-input__wrapper) {
    border: 0.3px solid #d3d5d7;
  }
  :deep(.el-radio__inner) {
    border: 0.3px solid #d3d5d7;
  }
}
</style>
