/**
 * 合并列配置：后端列配置 + 前端本地slot/固定列配置
 * @param {Array} remoteColumns - 后端返回的列
 * @param {Array} localColumns - 前端本地定义的列（含slot、headerSlot、columnStatic）
 * @returns 合并后并过滤隐藏列的最终表格列
 */
export function mergeColumns(remoteColumns = [], localColumns = []) {
  if (!remoteColumns.length) return []

  const merged = remoteColumns.map(col => {
    const local = localColumns.find(item => item.columnCode === col.columnCode)
    if (!local) return col

    return {
      ...col,
      slot: local.slot ?? col.slot,
      headerSlot: local.headerSlot ?? col.headerSlot,
      columnStatic: local.columnStatic ?? col.columnStatic,
      filterable: local.filterable ?? col.filterable,
      showOverflowTooltip: local.showOverflowTooltip ?? col.showOverflowTooltip,
      align: local.align ?? col.align,
    }
  })

  // 只保留显示的列（columnState = 1）
  return merged.filter(item => item.columnState === 1)
}
