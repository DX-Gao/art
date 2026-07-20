import { createI18n } from 'vue-i18n';
import { ElMessage } from 'element-plus';
import elementZhCN from 'element-plus/dist/locale/zh-cn.mjs';
import elementEn from 'element-plus/dist/locale/en.mjs';

// 导入自定义语言包
import zhCN from './lang/zh-CN.json';
import en from './lang/en.json';

const messages = {
  'zh-CN': {
    ...zhCN,
    // Element Plus 中文语言包
    el: elementZhCN.el
  },
  'en': {
    ...en,
    // Element Plus 英文语言包
    el: elementEn.el
  }
}

// Element Plus 语言映射
const elementLocaleMap = {
  'zh-CN': elementZhCN,
  'en': elementEn
}

// 获取语言设置
const getLocale = () => {
  const cacheLang = localStorage.getItem('ruoyi-lang')
  if (cacheLang) {
    return cacheLang
  }

  const browserLang = navigator.language || 'zh-CN'
  if (browserLang.includes('zh')) {
    return 'zh-CN'
  } else {
    return 'en'
  }
}

const currentLocale = getLocale()

const i18n = createI18n({
  legacy: false,
  locale: currentLocale,
  fallbackLocale: 'zh-CN',
  messages
})

// 获取当前 Element Plus 语言配置
export const getElementLocale = () => {
  return elementLocaleMap[i18n.global.locale.value] || elementZhCN
}

export default i18n