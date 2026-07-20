import { createApp } from 'vue'

import Cookies from 'js-cookie'

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import 'element-plus/theme-chalk/dark/css-vars.css'
import locale from 'element-plus/es/locale/lang/zh-cn'
import i18n, { getElementLocale } from './locales'

import '@/assets/styles/index.scss' // global css
import '@/assets/styles/global.scss'
import '@/styles/panel-form-global.css' // 表单面板全局样式
import '@/assets/styles/basic.scss'
import '@/styles/common.scss' // 页面公共样式

import App from './App'
import store from './store'
import router from './router'
import directive from './directive' // directive
import print from 'vue3-print-nb'

// 注册指令
import plugins from './plugins' // plugins
import { download } from '@/utils/request'
import { showRightBubbleInput } from './utils/tip.js'//气泡提醒
// svg图标
import 'virtual:svg-icons-register'
import SvgIcon from '@/components/SvgIcon'
import elementIcons from '@/components/SvgIcon/svgicon'

import './permission' // permission control

import { useDict } from '@/utils/dict'
import { getConfigKey } from '@/api/system/config'
import { parseTime, resetForm, addDateRange, handleTree, selectDictLabel, selectDictLabels } from '@/utils/ruoyi'

// 分页组件
import Pagination from '@/components/Pagination'
// 自定义表格工具组件
import RightToolbar from '@/components/RightToolbar'
// 富文本组件
import Editor from "@/components/Editor"
// 文件上传组件
import FileUpload from "@/components/FileUpload"
// 图片上传组件
import ImageUpload from "@/components/ImageUpload"
// 图片预览组件
import ImagePreview from "@/components/ImagePreview"
// 字典标签组件
import DictTag from '@/components/DictTag'

// 防止 Vue 在启动时生成生产提示
// app.config.productionTip = false

const app = createApp(App)

// 全局方法挂载
// 挂载到全局属性
app.config.globalProperties.$showRightBubble = showRightBubbleInput//气泡提醒
app.config.globalProperties.useDict = useDict
app.config.globalProperties.getConfigKey = getConfigKey
app.config.globalProperties.download = download
app.config.globalProperties.parseTime = parseTime
app.config.globalProperties.resetForm = resetForm
app.config.globalProperties.handleTree = handleTree
app.config.globalProperties.addDateRange = addDateRange
app.config.globalProperties.selectDictLabel = selectDictLabel
app.config.globalProperties.selectDictLabels = selectDictLabels

// 全局组件挂载
app.component('DictTag', DictTag)
app.component('Pagination', Pagination)
app.component('FileUpload', FileUpload)
app.component('ImageUpload', ImageUpload)
app.component('ImagePreview', ImagePreview)
app.component('RightToolbar', RightToolbar)
app.component('Editor', Editor)

// 全局过滤器设置
app.use(router)
app.use(store)
app.use(plugins)
app.use(elementIcons)
app.use(print);
app.component('svg-icon', SvgIcon);

directive(app)

// 使用element-plus 并且设置全局的大小
app.use(ElementPlus, {
  locale: locale,
  // 支持 large、default、small
  size: Cookies.get('size') || 'default'
})
app.use(i18n)

// 全局错误处理 - 过滤掉部分Vue内部错误
const originalConsoleError = console.error;
console.error = function(...args) {
  // 过滤掉Vue内部DOM操作引起的错误
  if (args[0] && typeof args[0] === 'string' && args[0].includes('nextSibling')) {
    console.warn('已过滤Vue内部DOM错误:', args[0]);
    return;
  }
  originalConsoleError.apply(console, args);
};

// 处理promise异常
window.addEventListener('unhandledrejection', event => {
  console.warn('Unhandled promise rejection:', event.reason);
  event.preventDefault(); // 防止默认处理
});

app.mount('#app')
