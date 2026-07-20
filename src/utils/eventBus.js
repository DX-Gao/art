import mitt from 'mitt'

// 创建事件总线实例
const eventBus = mitt()

// 定义事件名称常量，方便维护和使用
export const EVENT_NAMES = {
  REFRESH_PROJECT_TREE: 'refreshProjectTree'
}

export default eventBus 