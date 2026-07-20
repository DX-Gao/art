// 缓存上一次激活的DOM，保证同一时间只有一组父子标签高亮
let lastActiveDom = null

// API导入（延迟加载，避免循环依赖）
let getFieldTipInfo = null
let saveFieldTipInfoList = null

async function loadApi() {
  if (!getFieldTipInfo || !saveFieldTipInfoList) {
    const api = await import('@/api/nationalStandard/index.js')
    getFieldTipInfo = api.getFieldTipInfo
    saveFieldTipInfoList = api.saveFieldTipInfoList
  }
}

/**
 * 强制设置字体颜色（可覆盖原有 !important 样式）
 * @param {HTMLElement} dom DOM节点
 * @param {string} color 颜色值
 */
function setFontColor(dom, color) {
  if (!dom) return
  dom.style.setProperty('color', color, 'important')
  // 父下所有子元素同步变色
  dom.querySelectorAll('*').forEach(el => {
    el.style.setProperty('color', color, 'important')
  })
}

/**
 * 清除行内强制颜色，恢复原有样式
 * @param {HTMLElement} dom DOM节点
 */
function resetFontColor(dom) {
  if (!dom) return
  dom.style.removeProperty('color')
  dom.querySelectorAll('*').forEach(el => {
    el.style.removeProperty('color')
  })
}

/**
 * 右键弹出气泡输入框（带字段提示功能）
 * @param {Event} e 右键事件对象
 * @param {HTMLElement} targetDom 触发右键的DOM元素
 * @param {Function} confirmCallback 确认回调，参数：输入值、当前DOM
 * @param {String} placeholder 输入框占位提示文字
 * @param {String} activeColor 高亮颜色，默认red
 * @param {Object} options 配置选项
 * @param {String} options.moduleName 模块名称
 * @param {String} options.fieldName 字段名称
 * @param {Boolean} options.enableAutoLoad 是否自动加载已有提示，默认true
 * @param {Boolean} options.enableAutoSave 是否自动保存，默认true
 */
export async function showRightBubbleInput(
  e,
  targetDom,
  confirmCallback,
  placeholder = '请输入内容',
  activeColor = 'red',
  options = {}
) {
  const {
    moduleName = 'PQR_GB',
    fieldName = '',
    enableAutoLoad = true,
    enableAutoSave = true
  } = options
  e.preventDefault()

  // 加载API模块
  await loadApi()
  // 销毁旧气泡、清除上一次高亮
  const oldBubble = document.querySelector('.bubble-input-wrap')
  if (oldBubble) oldBubble.remove()
  if (lastActiveDom) {
    resetFontColor(lastActiveDom)
  }

  // 仅当前DOM及所有子元素强制变红
  setFontColor(targetDom, activeColor)
  lastActiveDom = targetDom

  // 获取标签位置
  const rect = targetDom.getBoundingClientRect()
  const bubbleWidth = 220
  const screenWidth = window.innerWidth
  
  // 智能判断气泡位置：如果右侧空间不足，则显示在左侧
  const rightSpace = screenWidth - rect.right
  const showOnLeft = rightSpace < bubbleWidth + 40 // 40px为安全边距
  
  // 气泡位置：默认在标签右侧+20px，如果空间不足则在左侧-20px
  const bubbleLeft = showOnLeft ? (rect.left - bubbleWidth - 20) : (rect.right + 20)
  const bubbleTop = rect.top - 20

  // 标签连接点坐标（连接线起点）
  const tagPointX = showOnLeft ? rect.left : rect.right
  const tagPointY = rect.top
  // 气泡连接点坐标（连接线终点）
  const bubblePointX = showOnLeft ? (bubbleLeft + bubbleWidth) : bubbleLeft
  const bubblePointY = bubbleTop

  // 外层全屏遮罩容器，点击遮罩关闭气泡
  const bubbleWrap = document.createElement('div')
  bubbleWrap.className = 'bubble-input-wrap'
  Object.assign(bubbleWrap.style, {
    position: 'fixed',
    left: '0px',
    top: '0px',
    width: '100vw',
    height: '100vh',
    zIndex: '9999',
    background: 'transparent',
    pointerEvents: 'none'  // 允许右键事件穿透遮罩层
  })

  bubbleWrap.innerHTML = `
    <!-- SVG连接线 不拦截点击 -->
    <svg width="100vw" height="100vh" style="position:absolute;left:0;top:0;pointer-events:none;">
      <line
        x1="${tagPointX}"
        y1="${tagPointY}"
        x2="${bubblePointX}"
        y2="${bubblePointY}"
        stroke="#ff0000"
        stroke-width="1.5"
      />
    </svg>

    <!-- 气泡弹窗面板 -->
    <div class="bubble-panel" style="
      position:absolute;
      left:${bubbleLeft}px;
      top:${bubbleTop}px;
      width:${bubbleWidth}px;
      background:#fff;
      border:1px solid #e5e7eb;
      border-radius:6px;
      padding:10px;
      box-shadow:0 2px 12px rgba(0,0,0,0.12);
      box-sizing:border-box;
      pointer-events:auto;
      display:flex;
      flex-direction:row;
    ">
      <!-- 左侧输入区域 -->
      <div style="flex:1;padding-right:8px;">
        <textarea class="bubble-input" placeholder="请输入您的标注内容" rows="4" style="
          width:100%;
          box-sizing:border-box;
          padding:6px 8px;
          border:1px solid #ddd;
          border-radius:4px;
          outline:none;
          font-size:13px;
          resize:none;
        ">${placeholder}</textarea>
      </div>
      <!-- 右侧按钮区域 -->
      <div style="display:flex;flex-direction:column;justify-content:space-between;align-items:center;min-width:32px;">
        <button class="confirm-btn" style="
          width:28px;
          height:28px;
          display:flex;
          align-items:center;
          justify-content:center;
          font-size:16px;
          border:1px solid #52c41a;
          background:#fff;
          color:#52c41a;
          border-radius:50%;
          cursor:pointer;
          transition:all 0.2s;
          margin-top:4px;
        " title="确认">✓</button>
        <button class="cancel-btn" style="
          width:28px;
          height:28px;
          display:flex;
          align-items:center;
          justify-content:center;
          font-size:16px;
          border:1px solid #ff4d4f;
          background:#fff;
          color:#ff4d4f;
          border-radius:50%;
          cursor:pointer;
          transition:all 0.2s;
          margin-bottom:4px;
        " title="取消">✕</button>
      </div>
    </div>
  `

  document.body.appendChild(bubbleWrap)

  const inputEl = bubbleWrap.querySelector('.bubble-input')
  const cancelBtn = bubbleWrap.querySelector('.cancel-btn')
  const confirmBtn = bubbleWrap.querySelector('.confirm-btn')
  const panel = bubbleWrap.querySelector('.bubble-panel')
  inputEl.focus()

  // 自动加载已有提示信息
  if (enableAutoLoad && fieldName) {
    setTimeout(async () => {
      try {
        const res = await getFieldTipInfo({ moduleName, fieldName })
        if (res.code === 200 && res.data?.tipContent) {
          inputEl.value = res.data.tipContent
          inputEl.moduleId = res.data.moduleId
          inputEl.focus()
        }
      } catch (error) {
        console.error('获取提示信息失败:', error)
      }
    }, 100)
  }

  // 添加按钮悬停效果
  cancelBtn.addEventListener('mouseenter', () => {
    cancelBtn.style.background = '#ff4d4f'
    cancelBtn.style.color = '#fff'
  })
  cancelBtn.addEventListener('mouseleave', () => {
    cancelBtn.style.background = '#fff'
    cancelBtn.style.color = '#ff4d4f'
  })

  confirmBtn.addEventListener('mouseenter', () => {
    confirmBtn.style.background = '#52c41a'
    confirmBtn.style.color = '#fff'
  })
  confirmBtn.addEventListener('mouseleave', () => {
    confirmBtn.style.background = '#fff'
    confirmBtn.style.color = '#52c41a'
  })

  // 关闭气泡恢复样式
  function closeBubble() {
    bubbleWrap.remove()
    resetFontColor(targetDom)
    lastActiveDom = null
    document.removeEventListener('click', handleGlobalClick)
  }

  // 点击气泡面板外部关闭（通过全局点击事件）
  const handleGlobalClick = (ev) => {
    if (!panel.contains(ev.target)) {
      closeBubble()
    }
  }
  // 延迟添加监听，避免立即触发
  setTimeout(() => {
    document.addEventListener('click', handleGlobalClick)
  }, 0)
  cancelBtn.addEventListener('click', closeBubble)

  confirmBtn.addEventListener('click', async () => {
    const val = inputEl.value.trim()

    // 自动保存提示信息
    if (enableAutoSave && fieldName) {
      try {
        await saveFieldTipInfoList({
          moduleName,
          fieldName,
          moduleId:inputEl.moduleId,
          tipContent: val
        })
        // 通过全局事件通知保存成功
        window.dispatchEvent(new CustomEvent('tipSaved', {
          detail: { success: true, fieldName, value: val }
        }))
      } catch (error) {
        console.error('保存失败:', error)
        window.dispatchEvent(new CustomEvent('tipSaved', {
          detail: { success: false, error }
        }))
      }
    }

    confirmCallback && confirmCallback(val, targetDom)
    closeBubble()
  })

  // 回车确认
  inputEl.addEventListener('keydown', async (ev) => {
    if (ev.key === 'Enter' && !ev.shiftKey) {
      ev.preventDefault()
      const val = inputEl.value.trim()

      // 自动保存提示信息
      if (enableAutoSave && fieldName) {
        try {
          await saveFieldTipInfoList({
            moduleName,
            fieldName,
            moduleId:inputEl.moduleId,
            tipContent: val
          })
          window.dispatchEvent(new CustomEvent('tipSaved', {
            detail: { success: true, fieldName, value: val }
          }))
        } catch (error) {
          console.error('保存失败:', error)
          window.dispatchEvent(new CustomEvent('tipSaved', {
            detail: { success: false, error }
          }))
        }
      }

      confirmCallback && confirmCallback(val, targetDom)
      closeBubble()
    }
  })
}
