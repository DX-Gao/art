// 存储键名前缀
const STORAGE_PREFIX = 'ruoyi-table-columns-'

/**
 * 获取存储的列配置
 * @param {string} tableKey 表格唯一标识
 * @returns {Array} 列配置数组
 */
export const getStoredColumns = (tableKey) => {
  try {
    const stored = localStorage.getItem(`table-columns-${tableKey}`)
    return stored ? JSON.parse(stored) : null
  } catch (e) {
    console.error('获取存储的列配置失败:', e)
    return null
  }
}

/**
 * 保存列配置
 * @param {string} tableKey 表格唯一标识
 * @param {Array} columns 列配置数组
 */
export const saveColumns = (tableKey, columns) => {
  try {
    localStorage.setItem(`table-columns-${tableKey}`, JSON.stringify(columns))
  } catch (e) {
    console.error('保存列配置失败:', e)
  }
}

/**
 * 清除列配置
 * @param {string} tableKey 表格唯一标识
 */
export const clearColumns = (tableKey) => {
  try {
    localStorage.removeItem(`table-columns-${tableKey}`)
  } catch (e) {
    console.error('清除列配置失败:', e)
  }
}

/**
 * 应用列顺序
 * @param {Array} originalColumns 原始列配置
 * @param {Array} storedColumnOrder 存储的列顺序
 * @returns {Array} 重新排序后的列配置
 */
// export const applyColumnOrder = (originalColumns, storedColumnProps) => {
//   if (!storedColumnProps || !Array.isArray(storedColumnProps) || storedColumnProps.length === 0) {
//     return [...originalColumns];
//   }

//   //   console.log(originalColumns,storedColumnProps,'55555555');
//   // 根据存储的顺序重新排列列
//   const orderedColumns = storedColumnProps
//     .map(item => originalColumns.find(col => col.prop === item.prop))
//     .filter(col => col !== undefined);

//   // 获取剩余未在存储中找到的列
//   const storedProps = storedColumnProps.map(item => item.prop);
//   const remainingColumns = originalColumns.filter(
//     col => !storedProps.includes(col.prop)
//   );
//    console.log(orderedColumns,remainingColumns,'6666666');

//   return [...orderedColumns, ...remainingColumns]
// }

export const applyColumnOrder = (originalColumns, storedColumnProps) => {
  if (!storedColumnProps || !Array.isArray(storedColumnProps) || storedColumnProps.length === 0) {
    return [...originalColumns];
  }

  // 根据存储的顺序重新排列列，并合并存储的属性
  const orderedColumns = storedColumnProps
    .map(storedItem => {
      // 查找原始列
      const originalCol = originalColumns.find(col => col.prop === storedItem.prop);
      if (originalCol) {
        // 合并属性：优先使用存储的属性值（如width），其他使用原始值
        return { ...originalCol, ...storedItem };
      }
      return originalCol;
    })
    .filter(col => col !== undefined);

  // 获取剩余未在存储中找到的列
  const storedProps = storedColumnProps.map(item => item.prop);
  const remainingColumns = originalColumns.filter(
    col => !storedProps.includes(col.prop)
  );

  return [...orderedColumns, ...remainingColumns]
}