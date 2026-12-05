<template>
  <div class="login">
    <!-- 顶部黄色线条 SVG -->
    <div class="top-line">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="1920"
        height="105"
        viewBox="0 0 1920 105"
        fill="none"
      >
        <g filter="url(#filter0_ii_33_1356)">
          <path
            d="M457.707 95.719C459.707 93.4364 456.363 91.5858 454.707 91.5858H-5.77234C-8.05518 91.5858 -9.90576 93.4364 -9.90576 95.719C-9.90576 98.002 -8.05518 99.853 -5.77246 99.853H456.707C458.363 99.853 459.707 98.002 459.707 95.719Z"
            fill="#F4C05A"
          />
          <path
            d="M507.974 0.891602C506.643 0.891602 504.869 0.891602 503.977 0.891602L452.616 91.5858C451.692 91.5858 452.065 91.5858 453.443 91.5858C454.773 99.853 456.547 99.853 457.44 99.853L508.801 9.15832C509.725 9.15832 509.352 9.15832 507.974 0.891602Z"
            fill="#F4C05A"
          />
          <path
            d="M1930.09 5.02496C1930.09 2.74217 1928.24 0.891602 1925.96 0.891602L507.243 0.891602C505.586 0.891602 504.243 2.74217 504.243 5.02496C504.243 7.30775 505.586 9.15832 507.243 9.15832H1925.96C1928.24 9.15832 1930.09 7.30775 1930.09 5.02496Z"
            fill="#F4C05A"
          />
        </g>
        <defs>
          <filter
            id="filter0_ii_33_1356"
            x="-9.90576"
            y="-0.108398"
            width="1940"
            height="105.961"
            filterUnits="userSpaceOnUse"
            color-interpolation-filters="sRGB"
          >
            <feFlood flood-opacity="0" result="BackgroundImageFix" />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="BackgroundImageFix"
              result="shape"
            />
            <feColorMatrix
              in="SourceAlpha"
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
              result="hardAlpha"
            />
            <feOffset dy="-1" />
            <feGaussianBlur stdDeviation="1" />
            <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.176471 0 0 0 0 0.168627 0 0 0 0 0.101961 0 0 0 0.3 0"
            />
            <feBlend mode="normal" in2="shape" result="effect1_innerShadow_33_1356" />
            <feColorMatrix
              in="SourceAlpha"
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
              result="hardAlpha"
            />
            <feOffset dy="1" />
            <feGaussianBlur stdDeviation="1" />
            <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.175081 0 0 0 0 0.167957 0 0 0 0 0.103835 0 0 0 0.8 0"
            />
            <feBlend
              mode="normal"
              in2="effect1_innerShadow_33_1356"
              result="effect2_innerShadow_33_1356"
            />
          </filter>
        </defs>
      </svg>
    </div>
    <!-- 左上角公司logo -->
    <div class="company-logo">
      <img
        v-if="companyInfo.companyLogo"
        :src="companyInfo.companyLogo"
        class="company-logo-img"
      />
      <div class="logo-text">
        <div class="logo-title">{{ companyInfo.companyName }}</div>
        <div class="logo-subtitle">{{ companyInfo.companyNameEn }}</div>
      </div>
    </div>
    <!-- <div class="company-logo">
      <img src="@/assets/logo/hg_logo.png" class="company-logo-img" />
    </div> -->

    <!-- 主内容区 -->
    <div class="main-container">
      <div v-if="loginStatus == 1" class="loginStatus">
        <div style="text-align: center">
          <div style="font-size: 40px; font-weight: 700; margin-top: 40px">
            {{ titleName }}
          </div>
          <div style="margin-top: 80px">
            <img src="@/assets/logo/group.png" />
          </div>
          <div style="margin-top: 140px">
            <div>
              <ProgressBar class="progress-bar" ref="progressBar" />
            </div>
            <div style="font-size: 32px; font-weight: 500; margin-top: 40px">
              页面加载中，请耐心等待
            </div>
          </div>
        </div>
      </div>
      <div v-else>
        <div style="width: 100%">
          <div class="system-title">{{ $t("login.name") }}</div>
        </div>
        <div class="login-container">
          <!-- 左侧区域 -->
          <div class="left-section">
            <!-- 系统标题 -->
            <!-- <div class="system-title">{{ $t("login.name") }}</div> -->

            <!-- 菜单区域 -->
            <div class="menu-container">
              <div
                v-for="(item, i) in filteredMenuList"
                :key="item.route"
                class="menu-item"
                :class="{ 'no-permission': !hasPermission(item) }"
                @click="handleSelect(i,item)"
              >
                <!-- {{ hasPermission(item) }} -->
                <div class="menu-indicator"></div>
                <div class="menu-content">
                  <div class="menu-icon">
                    <img :src="item.icon" alt="" />
                  </div>
                  <div class="menu-title">
                    <!-- {{ item.meta }} -->
                    {{ currentLang === "en" ? item.nameEn : item.name }}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 右侧登录区域 -->
          <div class="right-section">
            <div class="login-panel">
              <div
                style="
                  display: flex;
                  justify-content: center;
                  align-items: center;
                  margin-bottom: 10px;
                "
              >
                <div style="font-size: 24px; font-weight: 500">{{ $t("login.loginName") }}</div>
                <div style="margin-left: 30px">
                  <el-dropdown @command="handleCommand" trigger="click">
                    <span>
                      <span
                        style="
                          margin-left: 5px;
                          font-size: 16px;
                          font-style: normal;
                          font-weight: 400;
                        "
                        >{{ currentLangText }}</span
                      >
                      <el-icon><CaretBottom /></el-icon>
                    </span>
                    <template #dropdown>
                      <el-dropdown-menu>
                        <el-dropdown-item
                          command="zh-CN"
                          :disabled="currentLang === 'zh-CN'"
                        >
                          {{t("login.chineseName")}}
                        </el-dropdown-item>
                        <el-dropdown-item command="en" :disabled="currentLang === 'en'">
                          English
                        </el-dropdown-item>
                      </el-dropdown-menu>
                    </template>
                  </el-dropdown>
                </div>
              </div>
              <el-form
                v-if="!isLogin"
                ref="loginFormRef"
                :model="loginForm"
                :rules="loginRules"
                class="login-form"
              >
                <div class="input-label">
                  <span class="label-icon">
                    <img :src="menLoginIcon" :alt="$t('login.username')" />
                  </span>
                  <span class="label-text">{{ $t("login.username") }}</span>
                </div>
                <el-form-item prop="username" v-if="logintType == '1'">
                  <el-input
                    v-model="loginForm.username"
                    ref="inputNameRef"
                    type="text"
                    auto-complete="off"
                    @keydown="courierNumberEnterDown"
                    @keyup="courierNumberEnterUp"
                    @blur="handleUsernameBlur"
                    :placeholder="t('login.usernameInput')"
                  >
                    <!-- <template #prefix>
                  <img :src="menLoginIcon" class="input-icon" alt="用户" />
                </template> -->
                  </el-input>
                </el-form-item>

                <div class="input-label">
                  <span class="label-icon">
                    <img :src="frameLoginIcon" :alt="$t('login.password')" />
                  </span>
                  <span class="label-text">{{ $t("login.password") }}</span>
                </div>
                <el-form-item prop="password" v-if="logintType == '1'">
                  <!-- <el-input
                v-model="loginForm.password"
                type="password"
                auto-complete="off"
                show-passwor="true"
                placeholder="请输入密码"
              >
                <template #prefix>
                  <img :src="frameLoginIcon" class="input-icon" alt="密码" />
                </template>
              </el-input> -->
                  <el-input
                    v-model="loginForm.password"
                    :type="passwordVisible ? 'text' : 'password'"
                    auto-complete="off"
                    :placeholder="t('login.passwordInput')"
                  >
                    <template #suffix>
                      <span class="password-toggle">
                        <el-icon @click="togglePasswordVisibility" v-if="passwordVisible"
                          ><View
                        /></el-icon>
                        <el-icon @click="togglePasswordVisibility" v-else
                          ><Hide
                        /></el-icon>
                        <!-- <img
                      :src="passwordVisible ? eyeOpenIcon : eyeCloseIcon"
                      class="eye-icon"
                      alt="切换密码可见性"
                    /> -->
                      </span>
                    </template>
                  </el-input>
                </el-form-item>

                <div class="input-label">
                  <span class="label-icon">
                    <img :src="jueseLoginIcon" :alt="$t('login.role')" />
                  </span>
                  <span class="label-text">{{ $t("login.role") }}</span>
                </div>
                <el-form-item prop="roleId" v-if="logintType == '1'">
                  <el-select
                    v-model="loginForm.roleId"
                    :placeholder="t('login.roleChoose')"

                    :disabled="!loginForm.username || loginForm.username === 'admin'"
                  >
                    <!-- <template #prefix>
                  <img :src="jueseLoginIcon" class="input-icon" alt="角色" />
                </template> -->
                    <el-option
                      v-for="role in roleOptions"
                      :key="role.roleId"
                      :label="role.roleName"
                      :value="role.roleId"
                    ></el-option>
                  </el-select>
                </el-form-item>

                <el-form-item prop="userCode" v-if="logintType == '2'">
                  <el-input
                    ref="userCodeRef"
                    v-model="loginForm.userCode"
                    type="password"
                    auto-complete="off"
                    placeholder="工号"
                  >
                    <template #prefix>
                      <svg-icon icon-class="user" class="el-input__icon input-icon" />
                    </template>
                  </el-input>
                </el-form-item>

                <el-form-item class="checkbox-item">
                  <el-checkbox v-model="loginForm.rememberMe">{{
                    $t("login.remember")
                  }}</el-checkbox>
                </el-form-item>

                <el-form-item>
                  <el-button
                    :loading="loading"
                    type="primary"
                    class="login-btn"
                    @click="handleLogin"
                  >
                    <span v-if="!loading">{{ $t("login.login") }}</span>
                    <span v-else>{{ $t("login.logining") }}</span>
                  </el-button>
                </el-form-item>
              </el-form>

              <!-- 登录成功后显示用户信息 -->
              <div v-if="isLogin" class="user-info">
                <div class="user-avatar-container">
                  <el-image
                    :src="avatarUrl"
                    class="user-avatar"
                    @error="handleAvatarError"
                  />
                  <div class="welcome-info">
                    <span class="user-name">
                      <span class="label-icona">
                        <img :src="jueseLoginIcon" :alt="$t('login.role')" />
                      </span>
                      {{ name }}
                    </span>
                    <span class="welcome-suffix">{{ $t("login.welcome") }}</span>
                  </div>
                </div>
                <el-button type="primary" class="logout-btn" @click="logout">{{
                  $t("login.logout")
                }}</el-button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部技术支持信息 -->
    <!-- <div class="footer-info">本系统由工艺部数智工艺室提供技术支持8567/7514</div> -->
    <div class="footer-info" v-if="loginStatus != 1">
      {{ $t("login.company") }}
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch, nextTick } from "vue"
import useUserStore from "@/store/modules/user"
import { useRouter, useRoute } from "vue-router"
import { ElMessage, ElMessageBox, ElLoading } from "element-plus"
import { getCodeImg, getRoleInfo, getIsExpired } from "@/api/login"
import Cookies from "js-cookie"
import { encrypt, decrypt } from "@/utils/jsencrypt"
import request from "@/utils/request"
import { getRouters } from "@/api/menu"
import { extractRouterList, parseTopMenusFromRouters } from "@/utils/topMenu"
import { getToken } from "@/utils/auth"
import usePermissionStore from "@/store/modules/permission"
import useAppStore from "@/store/modules/app"

import { basicCompany } from "@/api/system/basiconfiguration"
import ProgressBar from "@/components/ProgressBar1/index.vue"

// 导入实际存在的图标
import iconQuality from "../assets/logo/quality.png"
import iconSystem from "../assets/logo/system.png"
import { useI18n } from "vue-i18n"

const titleName = ref("");
const { t } = useI18n()

const { locale } = useI18n()

const currentLangText = computed(() => {
  return currentLang.value === "zh-CN" ? t("login.chineseName") : "English"
})

const handleCommand = async command => {
  locale.value = command
  localStorage.setItem("ruoyi-lang", command)

  // 重新加载页面以应用 Element Plus 语言更改
  window.location.reload()
}
// 定义不存在的图标为常量，使用已存在的图标
const iconProduction = iconSystem
const iconWeldMaterial = iconSystem
const iconIntegrated = iconSystem
const progressBar = ref(null)

// 导入SVG图标
import menLoginIcon from "@/assets/icons/header/men_login.svg"
import frameLoginIcon from "@/assets/icons/header/frame_login.svg"
import jueseLoginIcon from "@/assets/icons/header/juese_login.svg"
import noPermissionIcon from "@/assets/images/homesetting.png"
import defaultAvatar from "@/assets/images/default-avatar.jpg"

const userStore = useUserStore()
const router = useRouter()
const route = useRoute()
const permissionStore = usePermissionStore()
const appStore = useAppStore()

const loginStatus = ref("2")

// 公司信息相关变量
const companyInfo = ref({
  companyName: "苏州利玛特能源装备有限公司",
  companyNameEn: "Suzhou Lmart Energy Equipment Co., Ltd.",
  companyLogo: new URL('@/assets/logo/lmt.png', import.meta.url).href,
})

const currentLang = ref(
  localStorage.getItem("ruoyi-lang") ? localStorage.getItem("ruoyi-lang") : "zh-CN",
)

// 获取公司基本信息
async function getCompanyInfo() {
  try {
    const res = await basicCompany("1")
    if (res && res.data) {
      console.log("获取到公司信息:", res.data)

      // 获取环境变量中的API基础路径
      const baseApi = import.meta.env.VITE_APP_BASE_API || ""

      // 更新公司信息
      companyInfo.value = {
        companyName: res.data.companyName || "苏州利玛特能源装备有限公司",
        companyNameEn: res.data.companyEn || "Suzhou Lmart Energy Equipment Co., Ltd.",
        companyLogo: res.data.logoPath ? baseApi + res.data.logoPath : "",
      }

      console.log("Logo完整路径:", companyInfo.value.companyLogo)
    }
  } catch (error) {
    console.error("获取公司信息失败:", error)
    // 出错时使用默认值
  }
}

// 工具方法 - 判断是否有菜单权限
function hasPermission(menuItem) {
  // 判断菜单项是否有权限
  return menuItem.hasPermission === true
}

const codeUrl = ref("")
const loginForm = reactive({
  selectValue: "1",
  userCode: "",
  username: "",
  password: "",
  rememberMe: false,
  code: "",
  uuid: "",
  roleId: "",
})
// "roleChoose":"请选择角色",
//     "passwordInput":"请输入密码",
//     "usernameInput":"请输入账号",
//     "codeInput":"请输入验证码"
const loginRules = reactive({
  username: [{ required: true, trigger: "blur", message: t("login.usernameInput") }],
  password: [{ required: true, trigger: "blur", message: t("login.passwordInput") }],
  roleId: [{ required: true, trigger: "change", message: t("login.roleChoose") }],
  code: [{ required: true, trigger: "change", message: t("login.codeInput") }],
})
const loading = ref(false)
const captchaEnabled = ref(true)
const register = ref(false)
const logintType = ref("1")
const redirect = ref(undefined)
const nickName = ref("")
const roleOptions = ref([])
// const menuList = ref([
//   {
//     name: "工艺管理",
//     icon: iconSystem,
//     route: "/system/user",
//     path: "/workshop",
//     hasPermission: false,
//   },
//   {
//     name: "系统管理",
//     icon: iconSystem,
//     route: "/project/list",
//     path: "/tool",
//     hasPermission: false,
//   },
// ])
const menuList = ref([
  {
    name: "工艺工程",
    nameEn:"Process Management",
    icon: iconSystem,
    route: "/system/user",
    path: "/workshop",
    hasPermission: false,
  },
  {
    name: "生产制造",
    nameEn:"Production & Manufacturing",
    icon: iconSystem,
    route: "/weldMaterial/hancaikuguanli",
    path: "/produces",
    hasPermission: false,
  },
  {
    name: "质量管理",
    nameEn:"Quality Management",
    icon: iconQuality,
    route: "/qualityManage/processCheck/checkNotice",
    path: "/qualitys",
    hasPermission: false,
  },
  {
    name: "制造资源",
    nameEn:"Manufacturing Resources",
    icon: iconSystem,
    route: "/general/user",
    path: "/general",
    hasPermission: false,
  },
  {
    name: "设备管理",
    nameEn:"Equipment Management",
    icon: iconSystem,
    route: "/system/role",
    path: "/system",
    hasPermission: false,
  },
  {
    name: "系统管理",
    nameEn:"System Management",
    icon: iconSystem,
    route: "/project/list",
    path: "/tool",
    hasPermission: false,
  },
])
const menuData = ref({})
const keyDownTime = ref(null)
const keyUpTime = ref(null)
const roleId = ref(null)

const loginFormRef = ref(null)
const inputNameRef = ref(null)
const userCodeRef = ref(null)

// 标记当前用户头像是否加载失败。
const avatarLoadFailed = ref(false)
// 用户头像为空或加载失败时显示默认头像。
const avatarUrl = computed(() =>
  avatarLoadFailed.value || !userStore.avatar ? defaultAvatar : userStore.avatar,
)
const name = computed(() => userStore.nickName)
const isLogin = computed(() => !!name.value)

// 用户头像地址变化后重新尝试加载新头像。
watch(
  () => userStore.avatar,
  () => {
    avatarLoadFailed.value = false
  },
)

watch(
  () => loginForm.selectValue,
  newVal => {
    if (newVal === "2") {
      nextTick(() => {
        userCodeRef.value?.focus()
      })
    }
  },
)

watch(
  () => route.query,
  newQuery => {
    redirect.value = newQuery?.redirect
  },
  { immediate: true },
)

function changeLoginType(value) {
  if (value == "1") {
    logintType.value = "1"
    loginForm.code = ""
    nextTick(() => inputNameRef.value?.focus())
  } else if (value == "2") {
    logintType.value = "2"
    loginForm.username = ""
    loginForm.password = ""
    nextTick(() => userCodeRef.value?.focus())
    console.log(loginForm.username)
  }
}

// 账号输入框失去焦点
async function handleUsernameBlur() {
  if (!loginForm.username) return
  await fetchRoleOptions()
}

// 监听用户名变化
watch(
  () => loginForm.username,
  async newVal => {
    if (newVal === "admin") {
      // 先获取角色列表
      await fetchRoleOptions()
      // 找到超级管理员角色ID并设置
      const adminRole = roleOptions.value.find(role => role.roleName === "超级管理员")
      if (adminRole) {
        loginForm.roleId = adminRole.roleId
      }
    } else if (newVal) {
      if (getToken()) {
        const lastRoleId = localStorage.getItem("lastSelectedRoleId")
        loginForm.roleId = lastRoleId || loginForm.roleId || ""
      } else {
        loginForm.roleId = ""
      }
    }
  },
  { immediate: true },
)

// 点击角色选择框
async function handleRoleSelectClick() {
  if (loginForm.username) {
    // 每次点击角色选择框都请求最新的角色信息
    await fetchRoleOptions()
  }
}

// 监听角色选择变化，存储到本地缓存
watch(
  () => loginForm.roleId,
  newVal => {
    if (newVal) {
      localStorage.setItem("lastSelectedRoleId", newVal)
    }
  },
)

// 获取角色选项
let fetchRoleOptionsTask = null
let fetchRoleOptionsKey = ""

async function fetchRoleOptions() {
  if (!loginForm.username) return

  const requestKey = loginForm.username
  if (fetchRoleOptionsTask && fetchRoleOptionsKey === requestKey) {
    return fetchRoleOptionsTask
  }

  fetchRoleOptionsKey = requestKey
  fetchRoleOptionsTask = (async () => {
    loading.value = true
    try {
      // 获取上次选择的角色ID
      const lastRoleId = localStorage.getItem("lastSelectedRoleId")
      const res = await getRoleInfo({
        userName: loginForm.username,
        roleId: lastRoleId || "", // 添加缓存的角色ID
      })

      if (res && res.data && Array.isArray(res.data)) {
        // 过滤出flag为true的角色
        const filteredRoles = res.data.filter(role => role.flag === true)

        // 确保每个角色对象都包含roleId和roleName
        roleOptions.value = filteredRoles.map(role => ({
          roleId: role.roleId,
          roleName: role.roleName || `角色${role.roleId}`,
        }))
        if (roleOptions.value.length > 0) {
          loginForm.roleId = roleOptions.value[0].roleId
        }

        if (loginForm.username === "admin") {
          // admin用户找到超级管理员角色
          const adminRole = roleOptions.value.find(role => role.roleName === "超级管理员")
          if (adminRole) {
            loginForm.roleId = adminRole.roleId
          }
        } else if (filteredRoles.length === 1) {
          loginForm.roleId = filteredRoles[0].roleId
        } else if (lastRoleId && loginForm.username !== "admin") {
          console.log("33")
          // 如果有上次选择的角色ID，尝试预选
          const exists = filteredRoles.some(role => role.roleId === lastRoleId)
          if (exists) {
            // loginForm.roleId = lastRoleId
          }
        }
      } else {
        roleOptions.value = []
        ElMessage.warning("未找到可用角色")
      }
    } catch (error) {
      console.error("获取角色信息失败:", error)
      // ElMessage.error('获取角色信息失败');
      roleOptions.value = []
    } finally {
      loading.value = false
      fetchRoleOptionsTask = null
    }
  })()

  return fetchRoleOptionsTask
}

async function getCode() {
  try {
    const res = await getCodeImg()
    captchaEnabled.value = res.captchaEnabled === undefined ? true : res.captchaEnabled
    if (captchaEnabled.value) {
      codeUrl.value = "data:image/gif;base64," + res.img
      loginForm.uuid = res.uuid
    }
  } catch (error) {
    console.error("Failed to get code:", error)
  }
}

function getCookie() {
  const username = Cookies.get("username")
  const password = Cookies.get("password")
  const rememberMe = Cookies.get("rememberMe")
  loginForm.username = username === undefined ? loginForm.username : username
  loginForm.password = password === undefined ? loginForm.password : decrypt(password)
  loginForm.rememberMe = rememberMe === undefined ? false : Boolean(rememberMe)
}

const isExpired = async () => {
  return await getIsExpired({
    userName: loginForm.username,
  })
}

async function handleLogin() {
  const valid = await loginFormRef.value?.validate().catch(() => false)
  if (valid) {
    loading.value = true
    if (loginForm.rememberMe) {
      Cookies.set("username", loginForm.username, { expires: 30 })
      Cookies.set("password", encrypt(loginForm.password), { expires: 30 })
      Cookies.set("rememberMe", loginForm.rememberMe, { expires: 30 })
    } else {
      Cookies.remove("username")
      Cookies.remove("password")
      Cookies.remove("rememberMe")
    }

    try {
      const data = await isExpired()
      if (data.code == 200) {
        // 直接使用已选择的角色ID进行登录
        await userStore.login({
          ...loginForm,
          roleId: loginForm.roleId,
        })

        await userStore.getInfo().then(({ user: resInfo }) => {
          nickName.value = resInfo.nickName
          localStorage.setItem("userId", resInfo.userId)
        })
        /** 供生产页用同一账号密码自动登录焊工，退出系统时清除 */
        localStorage.setItem("HJSysLoginAccount", JSON.stringify({
          username: loginForm.username,
          password: encrypt(loginForm.password),
        }))
        localStorage.removeItem("HJSkipWelderAutoLogin")
        await getMenuData(loginForm.roleId)
        loading.value = false
      }
    } catch (error) {
      console.error("Login failed:", error)
      loading.value = false
      if (captchaEnabled.value) {
        // getCode();
      }
    }
  }
}

async function logout() {
  try {
    await ElMessageBox.confirm(t("logout.message"), t("logout.title"), {
      confirmButtonText: t("logout.confirm"),
      cancelButtonText: t("logout.cancel"),
      type: "warning",
    })
    await userStore.logOut().then(() => {
      location.href = "/index"
    })
  } catch (error) {
    if (error !== "cancel") {
      console.error("Logout failed:", error)
    }
  }
}

// 创建固定的6个菜单项，保持默认菜单结构
const defaultMenus = ref([
  {
    name: "工艺管理",
    icon: iconSystem,
    route: "/system/user",
    path: "/workshop",
    hasPermission: false,
  },
  /* {
    name: "生产制造",
    icon: iconSystem,
    route: "/weldMaterial/hancaikuguanli",
    path: "/produces",
    hasPermission: false,
  },
  {
    name: "质量管理",
    icon: iconQuality,
    route: "/qualityManage/processCheck/checkNotice",
    path: "/qualitys",
    hasPermission: false,
  },
  {
    name: "制造资源",
    icon: iconSystem,
    route: "/general/user",
    path: "/general",
    hasPermission: false,
  },
  {
    name: "设备管理",
    icon: iconSystem,
    route: "/system/role",
    path: "/system",
    hasPermission: false,
  },*/
  {
    name: "系统管理",
    icon: iconSystem,
    route: "/project/list",
    path: "/tool",
    hasPermission: false,
  },
])

// 计算属性：过滤后的菜单列表（只显示有权限的菜单）
const filteredMenuList = computed(() => {
  // return menuList.value.filter((menu) => menu.hasPermission === true);
  return menuList.value
})

function resolveLoginMenuIcon(metaIcon) {
  switch (metaIcon) {
    case "quality":
      return iconQuality
    case "system":
    case "production":
    case "project":
    case "weldMaterial":
    case "integrated":
    default:
      return iconSystem
  }
}

function resolveCurrentRoleId(preferred) {
  return (
    preferred ||
    loginForm.roleId ||
    roleId.value ||
    localStorage.getItem("lastSelectedRoleId") ||
    ""
  )
}

async function getMenuData(currentRoleId) {
  const loadingInstance = ElLoading.service({
    lock: true,
    text: "获取菜单中...",
  })
  try {
    const roleKey = resolveCurrentRoleId(currentRoleId)
    if (roleKey && !loginForm.roleId) {
      loginForm.roleId = roleKey
    }
    const res = await getRouters(roleKey)
    menuData.value = res

    const routerList = extractRouterList(res)
    if (!routerList.length) {
      console.warn("菜单数据为空，使用默认菜单:", res)
      menuList.value = defaultMenus.value
      return
    }

    try {
      const topMenus = parseTopMenusFromRouters(routerList, {
        resolveIcon: resolveLoginMenuIcon,
      })
      menuList.value = topMenus.length > 0 ? topMenus : defaultMenus.value
    } catch (menuError) {
      console.error("处理菜单数据时出错:", menuError)
      menuList.value = defaultMenus.value
    }
  } catch (error) {
    console.error("Failed to get menu data:", error)
    menuList.value = defaultMenus.value
  } finally {
    loadingInstance.close()
  }
}

// 修改handleSelect方法，使用菜单索引而不是固定的数字
async function handleSelect(index,item) {
  titleName.value = item.name
  if (isLogin.value) {
    loginStatus.value = "1"
    await nextTick()
    progressBar.value?.start()

    try {
      if (!permissionStore.routes || permissionStore.routes.length === 0) {
        // 确保使用缓存的角色ID来生成路由
        const lastRoleId = localStorage.getItem("lastSelectedRoleId")
        await permissionStore.generateRoutes(lastRoleId)
      }

      const selectedMenu = filteredMenuList.value[index]
      console.log("选中的菜单项:", selectedMenu)

      appStore.setActiveModule(selectedMenu.path)

      let targetRoute = selectedMenu.route

      if (
        targetRoute === "/noRedirect" &&
        selectedMenu.children &&
        selectedMenu.children.length > 0
      ) {
        const findValidRoute = items => {
          for (const item of items) {
            if (item.path && item.path !== "noRedirect") {
              if (item.component) {
                return `/${item.component}`
              } else if (item.children && item.children.length > 0) {
                const childRoute = findValidRoute(item.children)
                if (childRoute) return childRoute
              }
            }
          }
          return null
        }

        const validRoute = findValidRoute(selectedMenu.children)
        if (validRoute) {
          targetRoute = validRoute
          console.log("找到有效子路由:", targetRoute)
        } else {
          targetRoute = "/system/user"
          console.log("未找到有效子路由，使用默认路由:", targetRoute)
        }
      }

      const baseUrl = window.location.origin
      // 使用选中菜单的名称作为标题，而不是固定的"DWS-项目工程"
      const menuTitle_gy =
        currentLang.value === "en" ? selectedMenu.nameEn : selectedMenu.name
      console.log("当前menuTitle_gy:", menuTitle_gy)
      if (selectedMenu.name.indexOf("生产") > -1) {
        localStorage.setItem("menuTitlesc", menuTitle_gy)
      } else if (selectedMenu.name.indexOf("质量") > -1) {
        localStorage.setItem("menuTitleqc", menuTitle_gy)
      } else if (selectedMenu.name.indexOf("制造") > -1) {
        localStorage.setItem("menuTitlehck", menuTitle_gy)
      } else if (selectedMenu.name.indexOf("设备") > -1) {
        localStorage.setItem("menuTitle", menuTitle_gy)
      }else{
        localStorage.setItem("menuTitle_gy", menuTitle_gy)
      }
      let fullUrl = `${baseUrl}${targetRoute}?title=${encodeURIComponent(
        menuTitle_gy,
      )}&targetMenu=${selectedMenu.path}`
      console.log("在新标签页打开:", fullUrl,selectedMenu.path)

      if (selectedMenu.path === '/soldering') {
        targetRoute = '/index'
        fullUrl =  `${baseUrl}${targetRoute}`
      }

      if (selectedMenu.path === '/produces') {
        targetRoute = '/produces/produces/production/business/SCHJYW001'
        fullUrl =  `${baseUrl}${targetRoute}`
      }

       let list = JSON.parse(userStore.rolesList)
      const hasCheckRole = list.some(item => item.roleKey == 'Non-destructiveCheck')


      if (selectedMenu.path === '/quality' && hasCheckRole) {
        targetRoute = '/quality/quality/lossless/resource/WSGL002'
        fullUrl =  `${baseUrl}${targetRoute}`
      }

      if (selectedMenu.path === '/quality' && !hasCheckRole) {
        targetRoute = '/quality/quality/processInspection/business/GCJYW002'
        fullUrl =  `${baseUrl}${targetRoute}`
      }




      const newTabLink = document.createElement("a")
      newTabLink.href = fullUrl
      newTabLink.target = "_blank"
      newTabLink.rel = "noopener noreferrer"
      document.body.appendChild(newTabLink)
      newTabLink.click()
      document.body.removeChild(newTabLink)
    } catch (error) {
      console.error("Navigation error:", error)
      ElMessage.error("导航出错，请刷新页面重试")
    } finally {
      setTimeout(() => {
        progressBar.value?.complete()
        loginStatus.value = "2"
      }, 800)
    }
  }
}

function courierNumberEnterDown(e) {
  keyDownTime.value = new Date().getTime()
}

async function courierNumberEnterUp(e) {
  keyUpTime.value = new Date().getTime()
  if (keyUpTime.value - (keyDownTime.value ?? keyUpTime.value) < 30) {
    console.log("扫码Enter")
    let data = {
      selectValue: "2",
      username: "",
      password: "",
      rememberMe: false,
      code: "",
      uuid: loginForm.uuid,
      userCode: loginForm.username,
    }
    loading.value = true
    try {
      // 先获取角色信息，传入工号
      const roleRes = await getRoleInfo({
        userCode: loginForm.username,
      })
      console.log("登录参数:", roleRes)
      if (
        !roleRes ||
        !roleRes.data ||
        !Array.isArray(roleRes.data) ||
        roleRes.data.length === 0
      ) {
        ElMessage.error("获取角色信息失败或无可用角色")
        loading.value = false
        return
      }

      // 显示角色选择弹窗
      const confirmed = await showRoleSelectionDialog(roleRes.data)
      if (!confirmed) {
        loading.value = false
        return
      }

      // 选择角色后再进行登录
      await userStore.login({
        ...data,
        roleId: roleId.value,
      })

      await userStore.getInfo().then(({ user: resInfo }) => {
        nickName.value = resInfo.nickName
        localStorage.setItem("userId", resInfo.userId)
      })
      /** 供生产页用同一账号密码自动登录焊工，退出系统时清除 */
      localStorage.setItem("HJSysLoginAccount", JSON.stringify({
        username: loginForm.username,
        password: encrypt(loginForm.password),
      }))
      localStorage.removeItem("HJSkipWelderAutoLogin")

      await getMenuData(roleId.value)
      loading.value = false
    } catch (error) {
      console.error("Scan Login failed:", error)
      loading.value = false
      if (captchaEnabled.value) {
        //  getCode();
      }
    }
  } else {
    console.log("直接Enter")

  }
}

// 密码可见性状态
const passwordVisible = ref(false)

// 切换密码可见性
const togglePasswordVisibility = () => {
  passwordVisible.value = !passwordVisible.value
}

/**
 * 用户头像加载失败时切换为默认头像。
 */
function handleAvatarError() {
  avatarLoadFailed.value = true
}

onMounted(async () => {
  document.title = "DWS-登录"

  // 获取公司信息
  await getCompanyInfo()

  // 读取保存的cookie信息
  getCookie()

  const lastRoleId = localStorage.getItem("lastSelectedRoleId")
  if (lastRoleId && !loginForm.roleId) {
    loginForm.roleId = lastRoleId
  }

  if (getToken()) {
    loading.value = true
    try {
      await userStore.getInfo().then(({ user: resInfo }) => {
        nickName.value = resInfo.nickName
        localStorage.setItem("userId", resInfo.userId)
      })
      await getMenuData(resolveCurrentRoleId(lastRoleId))
    } catch (error) {
      console.error("Failed to get user info:", error)
    } finally {
      loading.value = false
    }
  }

  // 如果已经有用户名，自动获取角色列表
  if (loginForm.username) {
    await fetchRoleOptions()
  }

  nextTick(() => {
    inputNameRef.value?.focus()
  })
})
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
.login {
  min-height: 100vh;
  height: auto;
  width: 100%;
  background-image: url("@/assets/logo/logoBg.png");
  background-size: cover;
  background-position: center;
  position: relative;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  overflow-x: hidden;
  background-color: #2d2d2d;
  justify-content: space-between;
}

.top-line {
  position: absolute;
  top: 6px;
  left: 0;
  width: 100%;
  z-index: 5;
}

.company-logo {
  position: absolute;
  top: 2px;
  left: 4px;
  width: 492px;
  height: 89px;
  background-image: url("@/assets/logo/logo_leftlogin.png");
  background-size: 100% 100%;
  background-repeat: no-repeat;
  display: flex;
  align-items: center;
  padding-left: 25px;
  z-index: 10;

  .company-logo-img {
    width: auto;
    // max-height: 90%;
    height: 60px;
    // margin-right: 20px;
    object-fit: contain;
  }
  .logo-text {
    font-size: 20px;
    line-height: 30px;
    margin-left: 5px;
    .logo-subtitle {
      font-size: 14px;
    }
  }
}

.main-container {
  // display: flex;
  width: 100%;
  padding-top: 120px;
  // flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  box-sizing: border-box;
  max-width: 100%;
  margin-left: 0 !important;
  padding-left: 100px;
  // align-items: center;
}
.login-container {
  display: flex;
  flex: 1;
  align-items: center;
}

.left-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 30px;
  padding-top: 20px !important;
}

.system-title {
  margin-top: 50px;
  font-size: 28px; /* 减小系统标题字体 */
  color: #fff;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  font-weight: 500;
  // text-align: center;
  margin-bottom: 40px;
  letter-spacing: 5px;
  margin-left: 312px;
}

.menu-container {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: repeat(3, auto); /* 改为自动高度 */
  gap: 30px; /* 减少间距 */
  width: 100%;
  max-width: 700px;
  margin-bottom: 20px;
}

.menu-item {
  border-radius: 8px;
  background: #3f444d;
  box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
    4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset, -4px -4px 10px 0px rgba(59, 68, 81, 0.5),
    6px 6px 10px 0px rgba(0, 0, 0, 0.5);
  height: 125px !important; /* 固定高度为135px */
  width: 312px !important;
  display: flex;
  cursor: pointer;
  transition: all 0.3s ease;
  align-items: center;

  &.no-permission {
    border-radius: 8px;
    background: #94a0b8;
    box-shadow: -6px -6px 18px 0px rgba(59, 68, 81, 0.75),
      4px 4px 18px 0px rgba(0, 0, 0, 0.75);
    cursor: not-allowed;

    .menu-title,
    .menu-icon {
      color: #c0c0c0;
    }

    .menu-indicator {
      border-radius: 10px;
      background: linear-gradient(135deg, #a6a7a7 14.64%, #868787 99.5%);
      box-shadow: 0px 3px 5px 0px rgba(0, 0, 0, 0.4), 0px 1px 0px 0px #fff inset;
    }
  }

  .menu-indicator {
    width: 10px;
    border-radius: 100px;
    background: linear-gradient(135deg, #ffc958 14.64%, #e0a62d 99.5%);
    box-shadow: 0px 3px 5px 0px rgba(0, 0, 0, 0.4), 0px 1px 0px 0px #fff inset;
    height: 70% !important;
    margin-left: 30px;
  }

  .menu-content {
    flex: 1;
    display: flex;
    align-items: center;
    padding: 0 15px;
  }

  .menu-icon {
    width: 70px;
    height: 70px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 20px;
    margin-left: 20px;
    img {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
    }
  }

  .menu-title {
    color: #fff;
    font-size: 20px;
    font-weight: 500;
    letter-spacing: 2px;
    word-break: keep-all;
  overflow-wrap: break-word;
  white-space: normal;
  }
}

.right-section {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 30px;
}

.login-panel {
  width: 400px;
  border-radius: 30px;
  background: #3f444d;
  box-shadow: -4px 6px 4px 0px rgba(255, 255, 255, 0.25) inset,
    4px -4px 4px 0px rgba(0, 0, 0, 0.25) inset, -4px -4px 10px 0px rgba(59, 68, 81, 0.5),
    6px 6px 10px 0px rgba(0, 0, 0, 0.5);
  padding: 35px 40px;
  min-height: auto; /* 移除固定高度限制 */
}

.input-label {
  display: flex;
  align-items: center;
  margin-bottom: 5px;
  color: white;
  font-size: 16px;

  .label-icon {
    width: 20px;
    height: 20px;
    margin-right: 10px;
    display: flex;
    align-items: center;
    justify-content: center;

    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  }

  .label-text {
    font-weight: 500;
  }
}

.login-form {
  width: 100%;

  .el-form-item {
    margin-bottom: 15px;
    margin-top: 0;
    padding: 0;

    // 减少表单项内部空间
    :deep(.el-form-item__content) {
      line-height: normal;
    }
  }

  :deep(.el-input) {
    height: 40px;
    line-height: 40px;
  }

  :deep(.el-input__wrapper) {
    border-radius: 8px;
    background: #ffffff;
    box-shadow: none !important;
    border: none;
    padding: 0 12px;
    height: 40px;
    width: 340px;
    line-height: 40px;
  }

  :deep(.el-input__inner) {
    color: #333;
    height: 40px;
    line-height: 40px;

    &::placeholder {
      color: rgba(0, 0, 0, 0.4);
    }
  }

  :deep(.el-input__prefix) {
    display: flex;
    align-items: center;
    height: 100%;
    left: 10px;
  }

  :deep(.el-select) {
    width: 100%;
    height: 40px;
    line-height: 40px;

    .el-select__wrapper {
      border-radius: 8px;
      background: #ffffff;
      box-shadow: none !important;
      padding: 0 12px;
      height: 40px;
      width: 320px;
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

  // 下拉菜单样式修改
  :deep(.el-select-dropdown) {
    background-color: #ffffff;
    border: none;
    border-radius: 8px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  }

  :deep(.el-select-dropdown__item) {
    height: 34px;
    line-height: 34px;
  }

  :deep(.el-select-dropdown__item.selected) {
    color: #146ab6;
    font-weight: bold;
    background-color: #f5f7fa;
  }

  .input-icon {
    width: 20px;
    height: 20px;
    margin-right: 8px;
  }

  .checkbox-item {
    margin-top: 5px;

    :deep(.el-checkbox__inner) {
      background-color: transparent;
      border-color: #1890ff;
      border-radius: 3px;
    }

    :deep(.el-checkbox__input.is-checked .el-checkbox__inner) {
      background-color: #1890ff;
      border-color: #1890ff;
    }

    :deep(.el-checkbox__label) {
      color: #fff;
      font-size: 14px;
    }
  }

  .login-btn {
    width: 100%;
    border-radius: 8px;
    background: linear-gradient(90deg, #146ab6 0%, #0a619b 100%);
    box-shadow: 0px 3px 5px 0px rgba(0, 0, 0, 0.4), 0px 1px 0px 0px #fff inset;
    border: none;
    height: 40px;
    font-size: 16px;
    font-weight: 600;
    margin-top: 10px;

    &:hover {
      opacity: 0.9;
    }
  }
}

// 用户信息样式
.user-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 20px 0;
  height: 350px; /* 确保登录前后高度一致 */
}

.user-avatar-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 40px;
}

.user-avatar {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  // border: 3px solid #146AB6;
  // box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  margin-bottom: 30px;
  box-shadow: -2px 2px 4px 0px rgba(255, 255, 255, 0.45) inset,
    2px -2px 4px 0px rgba(0, 0, 0, 0.35) inset, -2px -2px 6px 0px rgba(59, 68, 81, 0.75),
    4px 4px 6px 0px rgba(0, 0, 0, 0.75);
}

.welcome-info {
  display: flex;
  flex-direction: column;
  align-items: center;

  .welcome-prefix {
    font-size: 14px;
    color: #fff;
  }

  .user-name {
    font-size: 20px;
    // color: #146AB6;
    // font-weight: 600;
    margin: 5px 0;
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    justify-content: center;

    .label-icona {
      width: 17px;
      height: 17px;
      margin-right: 10px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      line-height: 1;

      img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
    }
  }

  .welcome-suffix {
    font-size: 16px;
    color: #fff;
    letter-spacing: 1px;
  }
}

.logout-btn {
  border-radius: 8px;
  background: linear-gradient(90deg, #146ab6 0%, #0a619b 100%);
  box-shadow: 0px 3px 5px 0px rgba(0, 0, 0, 0.4), 0px 1px 0px 0px #fff inset;
  color: #fff;
  border: none;
  width: 280px;
  height: 40px;
  font-size: 16px;
  font-weight: 600;

  &:hover {
    opacity: 0.9;
  }
}

// 底部技术支持信息
.footer-info {
  text-align: center;
  padding: 15px 0;
  font-size: 17px;
  z-index: 10;
  position: relative;
  width: 100%;
  margin-bottom: 40px;
  font-weight: 600;
  background: linear-gradient(to bottom, #cacaca, #6c6b6c);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: 1px;
}

// 响应式调整
@media (max-width: 1200px) {
  .main-container {
    flex-direction: column;
    padding-top: 120px;
  }

  .left-section,
  .right-section {
    flex: none;
    width: 100%;
    padding: 20px;
  }

  .menu-container {
    max-width: 700px;
  }
}

@media (max-width: 768px) {
  .menu-container {
    grid-template-columns: 1fr;
    grid-template-rows: repeat(6, 1fr);
    max-width: 300px;
  }

  .login-panel {
    width: 100%;
    max-width: 350px;
  }
}
.loginStatus {
  display: flex;
  align-content: center;
  align-items: center;
  justify-content: center;
  justify-self: center;
}
.progress-bar {
}
</style>
