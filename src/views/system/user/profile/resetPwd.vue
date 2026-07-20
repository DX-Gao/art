<template>
  <el-form ref="pwdRef" :model="user" :rules="rules" label-width="150px">
    <el-form-item :label="$t('personal.oldPassword')" prop="oldPassword">
      <el-input
        v-model="user.oldPassword"
        :placeholder="$t('personal.oldPrompt')"
        type="password"
        show-password
      />
    </el-form-item>
    <el-form-item :label="$t('personal.newPassword')" prop="newPassword">
      <el-input
        v-model="user.newPassword"
        :placeholder="$t('personal.newPrompt')"
        type="password"
        show-password
      />
    </el-form-item>
    <el-form-item :label="$t('personal.surePassword')" prop="confirmPassword">
      <el-input
        v-model="user.confirmPassword"
        :placeholder="$t('personal.newPrompt')"
        type="password"
        show-password
      />
    </el-form-item>
    <el-form-item>
      <el-button type="primary" @click="submit">{{
        $t("personal.save")
      }}</el-button>
      <el-button type="danger" @click="close">{{
        $t("personal.close")
      }}</el-button>
    </el-form-item>
  </el-form>
</template>

<script setup>
import { updateUserPwd } from "@/api/system/user";

const { proxy } = getCurrentInstance();
import { useI18n } from "vue-i18n";
const { t } = useI18n();

const user = reactive({
  oldPassword: undefined,
  newPassword: undefined,
  confirmPassword: undefined,
});

const equalToPassword = (rule, value, callback) => {
  if (user.newPassword !== value) {
    callback(new Error(t("personal.prompt")));
  } else {
    callback();
  }
};

const rules = ref({
  oldPassword: [
    { required: true, message: t("personal.oldPrompt"), trigger: "blur" },
  ],
  newPassword: [
    { required: true, message: t("personal.newPrompt"), trigger: "blur" },
    { min: 6, max: 20, message: t("personal.prompt1"), trigger: "blur" },
    {
      pattern: /^[^<>"'|\\]+$/,
      message: t("personal.prompt2") + "< > \" ' \\\ |",
      trigger: "blur",
    },
  ],
  confirmPassword: [
    { required: true, message: t("personal.surePrompt"), trigger: "blur" },
    { required: true, validator: equalToPassword, trigger: "blur" },
  ],
});

/** 提交按钮 */
function submit() {
  proxy.$refs.pwdRef.validate((valid) => {
    if (valid) {
      updateUserPwd(user.oldPassword, user.newPassword).then((response) => {
        proxy.$modal.msgSuccess(t("personal.success"));
      });
    }
  });
}

/** 关闭按钮 */
function close() {
  proxy.$tab.closePage();
}
</script>
