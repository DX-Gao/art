import store from '@/store'
import defaultSettings from '@/settings'
import useSettingsStore from '@/store/modules/settings'

/**
 * 动态修改标题
 * @param {string} customPrefix - 自定义标题前缀，如果提供则忽略默认前缀
 */
export function useDynamicTitle(customPrefix) {
  const settingsStore = useSettingsStore();
  
  // 如果提供了自定义前缀，则使用它
  if (customPrefix) {
    document.title = customPrefix;
    return;
  }
  
  // 否则使用默认标题逻辑
  if (settingsStore.dynamicTitle) {
    document.title = settingsStore.title + ' - ' + defaultSettings.title;
  } else {
    document.title = defaultSettings.title;
  }
}