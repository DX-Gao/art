import { viteMockServe } from 'vite-plugin-mock'

export default function createMock(env, isBuild = false) {
  const { VITE_APP_USE_MOCK, VITE_APP_USE_MOCK_IN_DEV } = env
  const enableMock = VITE_APP_USE_MOCK === 'true'
  const enableMockInDev = VITE_APP_USE_MOCK_IN_DEV === 'true'

  return viteMockServe({
    mockPath: 'mock', // 设置模拟数据的存储文件夹，如果不是index.js需要写明完整路径
    localEnabled: !isBuild && (enableMock || enableMockInDev), // 设置开发环境是否启用mock功能
    prodEnabled: false, // 设置打包是否启用 mock 功能
    supportTs: false, // 是否读取ts文件模块，设置为true时不能读取js文件
    watchFiles: true, // 否监视mockPath文件夹内文件的修改
    logger: true, // 是否在控制台显示请求日志
  })
}
