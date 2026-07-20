<template>
    <div class="pdf-viewer-container">
      <!-- 工具栏 -->
      <div class="toolbar">
        <button 
          class="btn" 
          @click="goToFirstPage" 
          :disabled="currentPage === 1"
          title="第一页"
        >
          <i class="fa fa-step-backward"></i>
        </button>
        <button 
          class="btn" 
          @click="prevPage" 
          :disabled="currentPage === 1"
          title="上一页"
        >
          <i class="fa fa-backward"></i>
        </button>
        
        <div class="page-info">
          <input 
            type="number" 
            v-model="currentPage" 
            :min="1" 
            :max="totalPages"
            @keydown.enter="validatePageInput"
            class="page-input"
          >
          <span> / {{ totalPages }}</span>
        </div>
        
        <button 
          class="btn" 
          @click="nextPage" 
          :disabled="currentPage === totalPages"
          title="下一页"
        >
          <i class="fa fa-forward"></i>
        </button>
        <button 
          class="btn" 
          @click="goToLastPage" 
          :disabled="currentPage === totalPages"
          title="最后一页"
        >
          <i class="fa fa-step-forward"></i>
        </button>
        
        <div class="separator"></div>
        
        <button 
          class="btn" 
          @click="zoomOut"
          title="缩小"
        >
          <i class="fa fa-search-minus"></i>
        </button>
        <span class="zoom-level">{{ scale * 100 }}%</span>
        <button 
          class="btn" 
          @click="zoomIn"
          title="放大"
        >
          <i class="fa fa-search-plus"></i>
        </button>
        <button 
          class="btn" 
          @click="resetZoom"
          title="原始大小"
        >
          <i class="fa fa-expand"></i>
        </button>
        
        <div class="separator"></div>
        
        <button 
          class="btn" 
          @click="toggleFullscreen"
          title="全屏"
        >
          <i class="fa fa-arrows-alt"></i>
        </button>
      </div>
      
      <!-- PDF容器 -->
      <div class="pdf-container" ref="pdfContainer">
        <vue-pdf-embed 
          :source="pdfUrl"
          :scale="scale"
          :page="currentPage"
          @page-loaded="handlePageLoaded"
          @error="handlePdfError"
        />
      </div>
      
      <!-- 加载状态 -->
      <div v-if="loading" class="loading-overlay">
        <div class="spinner"></div>
        <p>正在加载PDF...</p>
      </div>
      
      <!-- 错误提示 -->
      <div v-if="error" class="error-message">
        <p>{{ errorMessage }}</p>
        <button @click="reloadPdf">重试</button>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, watch, onMounted, onUnmounted } from 'vue'
  import VuePdfEmbed from 'vue-pdf-embed'
  
  // 组件属性
  const props = defineProps({
    pdfUrl: {
      type: String,
      required: true
    },
    initialScale: {
      type: Number,
      default: 1.0
    },
    initialPage: {
      type: Number,
      default: 1
    }
  })
  
  // 响应式状态
  const currentPage = ref(props.initialPage)
  const totalPages = ref(0)
  const scale = ref(props.initialScale)
  const loading = ref(true)
  const error = ref(false)
  const errorMessage = ref('')
  const isFullscreen = ref(false)
  const pdfContainer = ref(null)
  
  // 监听PDF URL变化，重新加载PDF
  watch(() => props.pdfUrl, (newUrl) => {
    loadPdf(newUrl)
  })
  
  // 页面加载完成时初始化
  onMounted(() => {
    loadPdf(props.pdfUrl)
    document.addEventListener('fullscreenchange', handleFullscreenChange)
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange)
    document.addEventListener('mozfullscreenchange', handleFullscreenChange)
    document.addEventListener('MSFullscreenChange', handleFullscreenChange)
  })
  
  // 组件卸载时清理
  onUnmounted(() => {
    document.removeEventListener('fullscreenchange', handleFullscreenChange)
    document.removeEventListener('webkitfullscreenchange', handleFullscreenChange)
    document.removeEventListener('mozfullscreenchange', handleFullscreenChange)
    document.removeEventListener('MSFullscreenChange', handleFullscreenChange)
  })
  
  // 加载PDF
  const loadPdf = (url) => {
    loading.value = true
    error.value = false
    
    // 模拟异步加载
    setTimeout(() => {
      // 实际应用中这里不需要setTimeout，直接加载PDF
      loading.value = false
    }, 800)
  }
  
  // 处理页面加载事件
  const handlePageLoaded = (pages) => {
    totalPages.value = pages
    loading.value = false
    
    // 确保当前页面在有效范围内
    if (currentPage.value > totalPages.value) {
      currentPage.value = totalPages.value
    }
  }
  
  // 处理PDF加载错误
  const handlePdfError = (err) => {
    console.error('PDF加载错误:', err)
    loading.value = false
    error.value = true
    errorMessage.value = err.message || '无法加载PDF文件'
  }
  
  // 重新加载PDF
  const reloadPdf = () => {
    loadPdf(props.pdfUrl)
  }
  
  // 页面导航
  const prevPage = () => {
    if (currentPage.value > 1) {
      currentPage.value--
    }
  }
  
  const nextPage = () => {
    if (currentPage.value < totalPages.value) {
      currentPage.value++
    }
  }
  
  const goToFirstPage = () => {
    currentPage.value = 1
  }
  
  const goToLastPage = () => {
    currentPage.value = totalPages.value
  }
  
  // 验证页码输入
  const validatePageInput = () => {
    if (currentPage.value < 1) {
      currentPage.value = 1
    } else if (currentPage.value > totalPages.value) {
      currentPage.value = totalPages.value
    }
  }
  
  // 缩放控制
  const zoomIn = () => {
    scale.value = Math.min(scale.value + 0.1, 2.0)
  }
  
  const zoomOut = () => {
    scale.value = Math.max(scale.value - 0.1, 0.5)
  }
  
  const resetZoom = () => {
    scale.value = 1.0
  }
  
  // 全屏控制
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      pdfContainer.value.requestFullscreen().catch(err => {
        console.error(`全屏错误: ${err.message}`)
      })
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen()
      }
    }
  }
  
  // 处理全屏状态变化
  const handleFullscreenChange = () => {
    isFullscreen.value = !!document.fullscreenElement
  }
  </script>
  
  <style scoped>
  .pdf-viewer-container {
    display: flex;
    flex-direction: column;
    height: 100%;
    min-height: 500px;
    border: 1px solid #ddd;
    border-radius: 4px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
  
  .toolbar {
    display: flex;
    align-items: center;
    background-color: #f5f5f5;
    padding: 8px 12px;
    border-bottom: 1px solid #ddd;
    user-select: none;
  }
  
  .btn {
    background-color: transparent;
    border: none;
    padding: 6px 8px;
    margin: 0 2px;
    cursor: pointer;
    border-radius: 4px;
    transition: background-color 0.2s;
    color: #333;
  }
  
  .btn:hover {
    background-color: #e0e0e0;
  }
  
  .btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  
  .separator {
    height: 20px;
    width: 1px;
    background-color: #ddd;
    margin: 0 8px;
  }
  
  .page-info {
    display: flex;
    align-items: center;
    margin: 0 4px;
  }
  
  .page-input {
    width: 40px;
    margin: 0 4px;
    text-align: center;
    border: 1px solid #ddd;
    border-radius: 4px;
    padding: 2px;
  }
  
  .zoom-level {
    margin: 0 4px;
    min-width: 40px;
    text-align: center;
  }
  
  .pdf-container {
    flex: 1;
    position: relative;
    overflow: auto;
    background-color: #f9f9f9;
  }
  
  .vue-pdf-embed {
    display: flex;
    justify-content: center;
    padding: 16px;
  }
  
  .loading-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background-color: rgba(255, 255, 255, 0.8);
    z-index: 10;
  }
  
  .spinner {
    width: 40px;
    height: 40px;
    border: 4px solid #f3f3f3;
    border-top: 4px solid #3498db;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin-bottom: 16px;
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  
  .error-message {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background-color: rgba(255, 255, 255, 0.9);
    z-index: 10;
    padding: 16px;
    text-align: center;
  }
  
  .error-message p {
    margin-bottom: 16px;
    color: #d9534f;
  }
  
  .error-message button {
    background-color: #3498db;
    color: white;
    border: none;
    padding: 8px 16px;
    border-radius: 4px;
    cursor: pointer;
    transition: background-color 0.2s;
  }
  
  .error-message button:hover {
    background-color: #2980b9;
  }
  
  /* 全屏模式样式 */
  .pdf-container:-webkit-full-screen {
    width: 100%;
    height: 100%;
    background-color: black;
  }
  
  .pdf-container:-moz-full-screen {
    width: 100%;
    height: 100%;
    background-color: black;
  }
  
  .pdf-container:-ms-fullscreen {
    width: 100%;
    height: 100%;
    background-color: black;
  }
  
  .pdf-container:fullscreen {
    width: 100%;
    height: 100%;
    background-color: black;
  }
  
  .pdf-container:fullscreen .vue-pdf-embed {
    padding: 0;
  }
  </style>
  