import { defineConfig, presetUno } from 'unocss'

/**
 * UnoCSS：按需生成工具类（与 Tailwind 风格相近的 presetUno）
 * 文档：https://unocss.dev/
 */
export default defineConfig({
  presets: [
    presetUno(), // 原子类：flex、text-center、p-4、hover: 等
  ],
  // 可按需增加：presetAttributify、presetIcons、shortcuts、theme 等
})
